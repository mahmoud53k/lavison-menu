#!/bin/bash
set -euo pipefail

SCRIPT_DIR="$(cd -- "$(dirname -- "$0")" && pwd)"
OUTPUT_DIR="$SCRIPT_DIR/update-batches"
BATCH_ID="$(date '+%Y%m%d-%H%M%S')"
BATCH_NAME="lavison-menu-update-$BATCH_ID"
COUNTER=1

mkdir -p "$OUTPUT_DIR"
while [[ -e "$OUTPUT_DIR/$BATCH_NAME.zip" ]]; do
  BATCH_NAME="lavison-menu-update-$BATCH_ID-$COUNTER"
  COUNTER=$((COUNTER + 1))
done

python3 - "$OUTPUT_DIR" "$BATCH_NAME" <<'PY'
import json
import re
import sys
from datetime import datetime
from pathlib import Path

output_dir = Path(sys.argv[1])
current_batch = f"{sys.argv[2]}.zip"
files = {path.name for path in output_dir.glob("lavison-menu-update-*.zip")}
files.add(current_batch)
entries = []
for filename in sorted(files, reverse=True):
    match = re.search(r"(\d{8})-(\d{6})", filename)
    if not match:
        continue
    created = datetime.strptime("".join(match.groups()), "%Y%m%d%H%M%S")
    entries.append({"file": filename, "createdAt": created.isoformat(timespec="seconds")})

manifest = "window.LAVISON_UPDATE_BATCHES = " + json.dumps(entries, ensure_ascii=False, indent=2) + ";\n"
(output_dir / "manifest.js").write_text(manifest, encoding="utf-8")
PY

TEMP_ROOT="$(mktemp -d "${TMPDIR:-/tmp}/lavison-menu-update.XXXXXX")"
trap 'rm -rf "$TEMP_ROOT"' EXIT
PACKAGE_DIR="$TEMP_ROOT/$BATCH_NAME"
ZIP_PATH="$OUTPUT_DIR/$BATCH_NAME.zip"
mkdir -p "$PACKAGE_DIR"

cp "$SCRIPT_DIR/index.html" "$SCRIPT_DIR/styles.css" "$SCRIPT_DIR/app.js" "$PACKAGE_DIR/"
cp -R "$SCRIPT_DIR/assets" "$PACKAGE_DIR/"
mkdir -p "$PACKAGE_DIR/update-batches"
cp "$OUTPUT_DIR/manifest.js" "$PACKAGE_DIR/update-batches/manifest.js"

cat > "$PACKAGE_DIR/UPDATE-NOTES.txt" <<EOF
Lavison menu update batch: $BATCH_NAME

This ZIP contains a complete static website release. It is packaged into its
own folder so it can be unpacked alongside an existing release without
overwriting the old files.

The local preview can upload this release from its admin Update batches page.
The ZIP is extracted into a new version and switched into use only after
validation; previous versions remain available for rollback.

Online hosting needs its own upload endpoint and atomic release switch. This
ZIP alone cannot install itself on a remote host.
EOF

ditto -c -k --norsrc --keepParent "$PACKAGE_DIR" "$ZIP_PATH"
printf 'Created update batch:\n%s\n' "$ZIP_PATH"
