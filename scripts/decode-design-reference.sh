#!/bin/sh
# NurseVerse V3 — restore the original design-reference images.
# The 26 reference screenshots are stored as base64 text (*.b64) because
# the GitHub connector only transports UTF-8 text; the originals are
# byte-identical after decoding. Usage: sh scripts/decode-design-reference.sh
set -e
cd "$(dirname "$0")/../assets/design-reference"
for f in *.b64; do
  base64 -d "$f" > "${f%.b64}"
done
echo "Restored $(ls *.png *.jpg 2>/dev/null | wc -l) images in assets/design-reference/"
