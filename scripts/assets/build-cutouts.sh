#!/usr/bin/env bash
# Rebuild the Storage / Enclosure / Rental product cut-outs from the deck.
#
#   scripts/assets/build-cutouts.sh "<path to Four Lines (1).pdf>" [work-dir]
#
# Steps: extract the embedded photos -> optional pre-crop -> Vision mask ->
# postprocess (fixes, speck removal, edge fades, crop) -> copy into
# public/images/<division>/cutouts/ and the originals into public/images/<division>/.
#
# Needs: macOS 14+ with Xcode or the Command Line Tools (swift), python3 with
# Pillow and numpy (pip3 install pillow numpy).
set -euo pipefail

PDF="${1:?usage: build-cutouts.sh <deck.pdf> [work-dir]}"
HERE="$(cd "$(dirname "$0")" && pwd)"
ROOT="${FOURLINES_ROOT:-$(cd "$HERE/../.." && pwd)}"  # FOURLINES_ROOT: write elsewhere (testing)
WORK="${2:-$(mktemp -d -t fourlines-cutouts)}"
LIST="$HERE/deck-photos.txt"
mkdir -p "$WORK/orig" "$WORK/src" "$WORK/masks" "$WORK/final"
echo "work dir: $WORK"

echo "== extract embedded photos"
swift "$HERE/extract-images.swift" "$PDF" "$WORK/orig" 12,13,15,17

echo "== pre-crop + mask"
cutout_args=()
while read -r src name crop; do
  [[ -z "${src:-}" || "$src" == \#* ]] && continue
  in="$WORK/orig/$src"
  if [[ -n "${crop:-}" ]]; then
    in="$WORK/src/$(basename "$name").png"
    python3 - "$WORK/orig/$src" "$in" "$crop" <<'PY'
import sys
from PIL import Image
src, dst, box = sys.argv[1], sys.argv[2], tuple(int(v) for v in sys.argv[3].split(","))
Image.open(src).convert("RGB").crop(box).save(dst)
PY
  fi
  cutout_args+=("$in" "$WORK/masks/$name.png")
done < "$LIST"
swift "$HERE/cutout.swift" "${cutout_args[@]}"

echo "== postprocess"
python3 "$HERE/postprocess.py" "$WORK/masks" "$WORK/final" "$LIST"

echo "== copy into public/images"
while read -r src name crop; do
  [[ -z "${src:-}" || "$src" == \#* ]] && continue
  division="${name%%/*}"
  mkdir -p "$ROOT/public/images/$division/cutouts"
  cp "$WORK/final/$name.png" "$ROOT/public/images/$division/cutouts/"
  python3 -c "import sys; from PIL import Image; Image.open(sys.argv[1]).convert('RGB').save(sys.argv[2], quality=90)" \
    "$WORK/orig/$src" "$ROOT/public/images/$name.jpg"
done < "$LIST"

echo "done. If 'pnpm dev' is running, clear its image cache: rm -rf .next/dev/cache/images"
