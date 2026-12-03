cd ~/nurseverse-v3 && npx expo export --platform web --output-dir dist >/tmp/export.log 2>&1 || tail -5 /tmp/export.log
(python3 -m http.server 8123 -d ~/webroot >/dev/null 2>&1 & echo $! > /tmp/srv.pid); sleep 1
"$@"
kill $(cat /tmp/srv.pid)
