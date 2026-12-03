#!/bin/bash
# runs "$@" with ~/webroot served on 8123 (the server dies with the call)
python3 -m http.server 8123 -d ~/webroot >/dev/null 2>&1 &
S=$!; sleep 1; "$@"; kill $S
