#!/bin/zsh
cd "${0:A:h}" || exit 1
PREVIEW_URL="http://127.0.0.1:8000"

if /usr/bin/curl --silent --fail "$PREVIEW_URL/__local/update-state" >/dev/null; then
  open "$PREVIEW_URL/?brand=clinics"
  exit 0
fi

python3 local-update-server.py &
SERVER_PID=$!
trap 'kill "$SERVER_PID" 2>/dev/null' EXIT INT TERM

for attempt in {1..40}; do
  if /usr/bin/curl --silent --fail "$PREVIEW_URL/__local/update-state" >/dev/null; then
    open "$PREVIEW_URL/?brand=clinics"
    wait "$SERVER_PID"
    exit $?
  fi
  sleep 0.25
done

echo "The local preview could not start. Close any other preview on port 8000 and try again."
exit 1
