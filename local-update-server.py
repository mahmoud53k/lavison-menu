#!/usr/bin/env python3
"""Local-only web server with staged ZIP releases and atomic rollback."""

from __future__ import annotations

import io
import json
import mimetypes
import re
import shutil
import stat
import tempfile
import threading
import zipfile
from datetime import datetime
from http.cookies import SimpleCookie
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path, PurePosixPath
from urllib.parse import unquote, urlsplit


ROOT = Path(__file__).resolve().parent
BATCHES = ROOT / "update-batches"
RELEASES = ROOT / "releases"
ACTIVE_FILE = ROOT / ".active-release"
PORT = 8000
LOCAL_ORIGIN = f"http://127.0.0.1:{PORT}"
MAX_UPLOAD_BYTES = 80 * 1024 * 1024
MAX_EXPANDED_BYTES = 240 * 1024 * 1024
MAX_ZIP_ENTRIES = 3000
SWITCH_LOCK = threading.Lock()


def current_active_id() -> str:
    try:
        release_id = ACTIVE_FILE.read_text(encoding="utf-8").strip()
    except OSError:
        return "source"
    if release_id == "source":
        return "source"
    if re.fullmatch(r"[A-Za-z0-9-]{1,90}", release_id) and (RELEASES / release_id / "release.json").is_file():
        return release_id
    return "source"


def site_root(release_id: str) -> Path:
    if release_id == "source":
        return ROOT
    candidate = (RELEASES / release_id).resolve()
    try:
        candidate.relative_to(RELEASES.resolve())
    except ValueError:
        return ROOT
    return candidate if (candidate / "index.html").is_file() else ROOT


def set_active_release(release_id: str) -> None:
    if release_id != "source" and not (RELEASES / release_id / "release.json").is_file():
        raise ValueError("That saved version is not available.")
    temp_file = ROOT / f".active-release-{threading.get_ident()}.tmp"
    with SWITCH_LOCK:
        temp_file.write_text(release_id, encoding="utf-8")
        temp_file.replace(ACTIVE_FILE)


def local_timestamp() -> str:
    return datetime.now().astimezone().isoformat(timespec="seconds")


def release_catalog() -> dict:
    active_id = current_active_id()
    entries = [{
        "id": "source",
        "name": "Original local version",
        "createdAt": "",
        "archive": "",
        "active": active_id == "source",
    }]
    if RELEASES.exists():
        for folder in RELEASES.iterdir():
            metadata_file = folder / "release.json"
            if not folder.is_dir() or folder.name.startswith(".") or not metadata_file.is_file():
                continue
            try:
                metadata = json.loads(metadata_file.read_text(encoding="utf-8"))
                if not re.fullmatch(r"[A-Za-z0-9-]{1,90}", str(metadata.get("id", ""))):
                    continue
                entries.append({
                    "id": metadata["id"],
                    "name": str(metadata.get("name") or metadata["id"]),
                    "createdAt": str(metadata.get("createdAt") or ""),
                    "archive": str(metadata.get("archive") or ""),
                    "active": metadata["id"] == active_id,
                })
            except (OSError, ValueError, KeyError, TypeError):
                continue
    known_archives = {entry["archive"] for entry in entries if entry.get("archive")}
    if BATCHES.exists():
        for archive in BATCHES.glob("lavison-menu-update-*.zip"):
            if archive.name in known_archives:
                continue
            try:
                created_at = datetime.fromtimestamp(archive.stat().st_mtime).astimezone().isoformat(timespec="seconds")
            except OSError:
                created_at = ""
            entries.append({
                "id": f"batch-{archive.stem}",
                "name": archive.stem,
                "createdAt": created_at,
                "archive": archive.name,
                "active": False,
                "batchOnly": True,
            })
    entries.sort(key=lambda item: item["createdAt"], reverse=True)
    entries.sort(key=lambda item: not item["active"])
    return {"activeRelease": active_id, "releases": entries}


def batch_catalog() -> list[dict]:
    batches = []
    if not BATCHES.exists():
        return batches
    active = current_active_id()
    active_metadata = {}
    if active != "source":
        try:
            active_metadata = json.loads((RELEASES / active / "release.json").read_text(encoding="utf-8"))
        except (OSError, ValueError):
            active_metadata = {}
    for archive in BATCHES.glob("*.zip"):
        try:
            created_at = datetime.fromtimestamp(archive.stat().st_mtime).astimezone().isoformat(timespec="seconds")
        except OSError:
            created_at = ""
        batches.append({
            "file": archive.name,
            "createdAt": created_at,
            "active": archive.name == active_metadata.get("archive"),
        })
    return sorted(batches, key=lambda item: item["file"], reverse=True)


def all_update_state() -> dict:
    state = release_catalog()
    state["batches"] = batch_catalog()
    return state


def validate_and_install(payload: bytes, original_name: str, *, use_existing_archive: bool = False) -> dict:
    if not payload or len(payload) > MAX_UPLOAD_BYTES:
        raise ValueError("The ZIP is empty or larger than 80 MB.")
    if not original_name.lower().endswith(".zip"):
        raise ValueError("Choose a .zip update file.")

    try:
        archive = zipfile.ZipFile(io.BytesIO(payload))
    except (zipfile.BadZipFile, OSError):
        raise ValueError("This file is not a valid ZIP archive.") from None

    with archive:
        infos = archive.infolist()
        if not infos or len(infos) > MAX_ZIP_ENTRIES:
            raise ValueError("The ZIP contains an unsupported number of files.")

        records = []
        normalized_files = set()
        expanded_size = 0
        for info in infos:
            name = info.filename.replace("\\", "/")
            path = PurePosixPath(name)
            if path.is_absolute() or any(part in ("", ".", "..") for part in path.parts):
                raise ValueError("The ZIP contains an unsafe file path.")
            mode = (info.external_attr >> 16) & 0xFFFF
            if stat.S_ISLNK(mode):
                raise ValueError("The ZIP contains a link instead of a regular file.")
            if info.file_size < 0 or info.file_size > MAX_EXPANDED_BYTES:
                raise ValueError("The ZIP contains a file that is too large.")
            expanded_size += info.file_size
            if expanded_size > MAX_EXPANDED_BYTES:
                raise ValueError("The uncompressed ZIP is too large.")
            if info.file_size and info.compress_size == 0:
                raise ValueError("The ZIP contains an invalid compressed file.")
            if info.compress_size and info.file_size / info.compress_size > 1000:
                raise ValueError("The ZIP compression ratio is too large.")
            if not info.is_dir():
                if name in normalized_files:
                    raise ValueError("The ZIP contains duplicate file names.")
                normalized_files.add(name)
            records.append((info, name))

        if "index.html" in normalized_files:
            prefix = ""
        else:
            roots = {name[:-len("index.html")] for name in normalized_files if name.endswith("/index.html")}
            if len(roots) != 1:
                raise ValueError("The ZIP must contain one website folder with index.html.")
            prefix = roots.pop()

        required = {prefix + "index.html", prefix + "styles.css", prefix + "app.js"}
        logos = {prefix + "assets/lavison-clinics.png", prefix + "assets/lavison-center.png"}
        if not required.issubset(normalized_files) or not logos.issubset(normalized_files):
            raise ValueError("This ZIP is missing required Lavison website files.")

        BATCHES.mkdir(parents=True, exist_ok=True)
        RELEASES.mkdir(parents=True, exist_ok=True)
        stem = Path(Path(original_name).name).stem
        base_id = re.sub(r"[^A-Za-z0-9-]+", "-", stem).strip("-")[:76] or "lavison-update"
        release_id = base_id
        counter = 2
        while (RELEASES / release_id).exists() or ((BATCHES / f"{release_id}.zip").exists() and not use_existing_archive):
            release_id = f"{base_id[:68]}-{counter}"
            counter += 1
        archive_name = f"{release_id}.zip"
        created_at = local_timestamp()
        archive_already_saved = (BATCHES / archive_name).is_file()
        staging = Path(tempfile.mkdtemp(prefix=".staging-", dir=RELEASES))
        final_dir = RELEASES / release_id
        stored_zip = BATCHES / archive_name
        try:
            for info, name in records:
                if info.is_dir() or not name.startswith(prefix):
                    continue
                relative = name[len(prefix):]
                if relative in ("index.html", "styles.css", "app.js"):
                    pass
                elif relative.startswith("assets/"):
                    pass
                else:
                    continue
                destination = (staging / relative).resolve()
                try:
                    destination.relative_to(staging.resolve())
                except ValueError:
                    raise ValueError("The ZIP contains an unsafe file path.") from None
                destination.parent.mkdir(parents=True, exist_ok=True)
                with archive.open(info) as source, destination.open("wb") as target:
                    shutil.copyfileobj(source, target)

            for relative in ("index.html", "styles.css", "app.js", "assets/lavison-clinics.png", "assets/lavison-center.png"):
                if not (staging / relative).is_file():
                    raise ValueError("The ZIP did not unpack into a complete website version.")

            metadata = {
                "id": release_id,
                "name": base_id,
                "createdAt": created_at,
                "archive": archive_name,
            }
            (staging / "release.json").write_text(json.dumps(metadata, indent=2), encoding="utf-8")
            staging.replace(final_dir)
            if not archive_already_saved:
                with stored_zip.open("xb") as saved_archive:
                    saved_archive.write(payload)
            set_active_release(release_id)
        except Exception:
            shutil.rmtree(staging, ignore_errors=True)
            if stored_zip.exists():
                stored_zip.unlink()
            if final_dir.exists() and current_active_id() != release_id:
                shutil.rmtree(final_dir, ignore_errors=True)
            raise

    return {"release": {"id": release_id, "name": base_id, "createdAt": created_at, "archive": archive_name}, "state": all_update_state()}


def activate_saved_archive(archive_name: str) -> dict:
    if not re.fullmatch(r"lavison-menu-update-\d{8}-\d{6}(?:-\d+)?\.zip", archive_name):
        raise ValueError("That saved ZIP name is not valid.")
    archive_path = BATCHES / archive_name
    if not archive_path.is_file():
        raise ValueError("That saved ZIP is no longer available.")
    for folder in RELEASES.iterdir():
        metadata_path = folder / "release.json"
        try:
            metadata = json.loads(metadata_path.read_text(encoding="utf-8"))
        except (OSError, ValueError):
            continue
        if metadata.get("archive") == archive_name:
            set_active_release(str(metadata.get("id", "")))
            return {"release": metadata, "state": all_update_state()}
    return validate_and_install(archive_path.read_bytes(), archive_name, use_existing_archive=True)


class LocalMenuHandler(BaseHTTPRequestHandler):
    server_version = "LavisonLocalPreview/1.0"

    def log_message(self, format: str, *args) -> None:
        print(f"{self.address_string()} - {format % args}")

    def send_bytes(self, status: int, body: bytes, content_type: str, extra_headers: dict | None = None) -> None:
        self.send_response(status)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        if extra_headers:
            for key, value in extra_headers.items():
                self.send_header(key, value)
        self.end_headers()
        self.wfile.write(body)

    def send_json(self, status: int, value: dict) -> None:
        self.send_bytes(status, json.dumps(value, ensure_ascii=False).encode("utf-8"), "application/json; charset=utf-8")

    def send_problem(self, status: int, message: str) -> None:
        self.send_json(status, {"error": message})

    def send_file(self, file_path: Path, *, cookie_id: str | None = None) -> None:
        try:
            body = file_path.read_bytes()
        except OSError:
            self.send_problem(404, "File not found.")
            return
        mime_type = mimetypes.guess_type(file_path.name)[0] or "application/octet-stream"
        headers = {}
        if cookie_id is not None:
            headers["Set-Cookie"] = f"lavison_release={cookie_id}; Path=/; SameSite=Lax"
        self.send_bytes(200, body, mime_type, headers)

    def release_for_request(self, parsed) -> str:
        if "refresh=1" in parsed.query.split("&"):
            return current_active_id()
        cookies = SimpleCookie()
        try:
            cookies.load(self.headers.get("Cookie", ""))
            pinned = cookies.get("lavison_release")
            if pinned:
                value = pinned.value
                if value == "source" or (re.fullmatch(r"[A-Za-z0-9-]{1,90}", value) and (RELEASES / value / "release.json").is_file()):
                    return value
        except Exception:
            pass
        return current_active_id()

    def do_GET(self) -> None:
        parsed = urlsplit(self.path)
        path = unquote(parsed.path)
        if path == "/__local/update-state":
            self.send_json(200, all_update_state())
            return
        if path == "/update-batches/manifest.js":
            state = all_update_state()
            batches = batch_catalog()
            script = (
                "window.LAVISON_UPDATE_BATCHES = " + json.dumps(batches, ensure_ascii=False) + ";\n"
                "window.LAVISON_RELEASE_STATE = " + json.dumps(state, ensure_ascii=False) + ";\n"
            )
            self.send_bytes(200, script.encode("utf-8"), "application/javascript; charset=utf-8")
            return
        if path.startswith("/update-batches/"):
            name = Path(path).name
            if name.endswith(".zip") and (BATCHES / name).is_file():
                self.send_file(BATCHES / name)
                return
            self.send_problem(404, "Update file not found.")
            return

        relative = "index.html" if path in ("", "/") else path.lstrip("/")
        parts = PurePosixPath(relative).parts
        if not parts or any(part in (".", "..") or part.startswith(".") for part in parts):
            self.send_problem(404, "Not found.")
            return
        allowed = relative in {"index.html", "app.js", "styles.css"} or (parts[0] == "assets" and len(parts) > 1)
        if not allowed:
            self.send_problem(404, "Not found.")
            return

        release_id = self.release_for_request(parsed)
        root = site_root(release_id)
        file_path = (root / Path(*parts)).resolve()
        try:
            file_path.relative_to(root.resolve())
        except ValueError:
            self.send_problem(404, "Not found.")
            return
        if not file_path.is_file():
            self.send_problem(404, "Not found.")
            return
        set_cookie = release_id if path in ("", "/", "/index.html") or "refresh=1" in parsed.query.split("&") else None
        self.send_file(file_path, cookie_id=set_cookie)

    def do_OPTIONS(self) -> None:
        if self.headers.get("Origin") != LOCAL_ORIGIN:
            self.send_problem(403, "Local requests only.")
            return
        self.send_response(204)
        self.send_header("Access-Control-Allow-Origin", LOCAL_ORIGIN)
        self.send_header("Access-Control-Allow-Methods", "POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type, X-Update-Filename, X-Lavison-Local-Update")
        self.send_header("Access-Control-Max-Age", "60")
        self.send_header("Content-Length", "0")
        self.end_headers()

    def allowed_local_action(self) -> bool:
        return self.headers.get("Origin") == LOCAL_ORIGIN and self.headers.get("X-Lavison-Local-Update") == "1"

    def read_request_body(self, limit: int) -> bytes:
        try:
            length = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            raise ValueError("The upload size could not be read.") from None
        if length <= 0 or length > limit:
            maximum_mb = max(1, limit // (1024 * 1024))
            raise ValueError(f"The upload must be smaller than {maximum_mb} MB.")
        body = self.rfile.read(length)
        if len(body) != length:
            raise ValueError("The upload ended before the complete file arrived.")
        return body

    def do_POST(self) -> None:
        if not self.allowed_local_action():
            self.send_problem(403, "Updates can only be managed from the local menu preview.")
            return
        if self.path == "/__local/upload-update":
            if self.headers.get("Content-Type", "").split(";", 1)[0].strip().lower() != "application/zip":
                self.send_problem(415, "Upload a ZIP file.")
                return
            try:
                payload = self.read_request_body(MAX_UPLOAD_BYTES)
                filename = unquote(self.headers.get("X-Update-Filename", "update.zip"))
                result = validate_and_install(payload, filename)
                self.send_json(201, result)
            except ValueError as error:
                self.send_problem(400, str(error))
            except Exception as error:
                print(f"Update upload failed: {error}")
                self.send_problem(500, "The new version could not be activated. The current version is still available.")
            return

        if self.path == "/__local/activate":
            try:
                body = self.read_request_body(16 * 1024)
                request_data = json.loads(body.decode("utf-8"))
                release_id = str(request_data.get("releaseId", ""))
                if release_id != "source" and not re.fullmatch(r"[A-Za-z0-9-]{1,90}", release_id):
                    raise ValueError("That saved version name is not valid.")
                set_active_release(release_id)
                self.send_json(200, {"state": all_update_state()})
            except (ValueError, json.JSONDecodeError) as error:
                self.send_problem(400, str(error))
            except Exception as error:
                print(f"Version restore failed: {error}")
                self.send_problem(500, "The saved version could not be restored.")
            return

        if self.path == "/__local/restore-archive":
            try:
                body = self.read_request_body(16 * 1024)
                request_data = json.loads(body.decode("utf-8"))
                archive_name = str(request_data.get("archive", ""))
                result = activate_saved_archive(archive_name)
                self.send_json(200, result)
            except (ValueError, json.JSONDecodeError) as error:
                self.send_problem(400, str(error))
            except Exception as error:
                print(f"Saved batch restore failed: {error}")
                self.send_problem(500, "The saved ZIP could not be restored. The current version is still available.")
            return

        self.send_problem(404, "Not found.")


def main() -> None:
    BATCHES.mkdir(parents=True, exist_ok=True)
    RELEASES.mkdir(parents=True, exist_ok=True)
    server = ThreadingHTTPServer(("127.0.0.1", PORT), LocalMenuHandler)
    print(f"Lavison local preview with ZIP upload: {LOCAL_ORIGIN}")
    print("Only this computer can connect. Close this window to stop the preview.")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
