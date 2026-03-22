#!/usr/bin/env bash
# Process source PNGs from repo /images into website/public/images/*.webp
# Requires: ffmpeg, cwebp (brew install ffmpeg webp)
set -euo pipefail

WEBSITE="$(cd "$(dirname "$0")/.." && pwd)"
REPO="$(cd "$WEBSITE/.." && pwd)"
# Default: Gemini sources in repo archive (or pass a path to a folder with 8 Gemini_*.png files)
SRC="${1:-$REPO/archive/original-images}"
OUT="$WEBSITE/public/images"
TMP="$WEBSITE/scripts/.tmp-photos"

if [[ ! -d "$SRC" ]]; then
  echo "Source folder not found: $SRC" >&2
  exit 1
fi

mkdir -p "$OUT" "$TMP"

FILES=()
while IFS= read -r line; do FILES+=("$line"); done < <(find "$SRC" -maxdepth 1 -name 'Gemini_Generated_Image_*.png' | sort)

if [[ ${#FILES[@]} -lt 8 ]]; then
  echo "Expected 8 Gemini_*.png files in $SRC, found ${#FILES[@]}" >&2
  exit 1
fi

# 0..2 hero (16:10 → 1920×1200). Services: commercial, residential, specialized.
# Subject mapping (by sorted Gemini filename order): Fraser Valley landscape is NOT
# residential — it drives the “serving your community” strip; the wide panoramic is the OG hero.
HERO1="${FILES[0]}"
HERO2="${FILES[1]}"
HERO3="${FILES[2]}"
COM="${FILES[3]}"
RES="${FILES[7]}"
SPE="${FILES[5]}"
AREAS="${FILES[4]}"
OGBG="${FILES[6]}"

to_webp() {
  local png="$1"
  local webp="$2"
  cwebp -q 85 -m 6 -af -f 50 -sharp_yuv "$png" -o "$webp"
}

echo "Hero slides (16:10 → 1920×1200)…"
for i in 1 2 3; do
  var="HERO$i"
  src="${!var}"
  tmp="$TMP/hero-$i.png"
  ffmpeg -y -hide_banner -loglevel error -i "$src" -vf "scale=1920:1200:force_original_aspect_ratio=increase,crop=1920:1200" -frames:v 1 "$tmp"
  to_webp "$tmp" "$OUT/hero-$i.webp"
done

echo "Service banners (16:9 → 1920×1080)…"
for pair in "commercial:$COM" "residential:$RES" "specialized:$SPE"; do
  name="${pair%%:*}"
  src="${pair#*:}"
  tmp="$TMP/svc-$name.png"
  ffmpeg -y -hide_banner -loglevel error -i "$src" -vf "crop=iw:iw*9/16:0:(ih-iw*9/16)/2,scale=1920:1080" -frames:v 1 "$tmp"
  to_webp "$tmp" "$OUT/services-$name.webp"
done

echo "Areas strip…"
ffmpeg -y -hide_banner -loglevel error -i "$AREAS" -vf "scale=2048:-1" -frames:v 1 "$TMP/areas.png"
to_webp "$TMP/areas.png" "$OUT/areas-regional.webp"

echo "OG background (fill 1200×630)…"
ffmpeg -y -hide_banner -loglevel error -i "$OGBG" -vf "scale=1200:630:force_original_aspect_ratio=increase,crop=1200:630" -frames:v 1 "$TMP/og-bg.png"
ffmpeg -y -hide_banner -loglevel error -i "$TMP/og-bg.png" -q:v 3 "$OUT/og-bg.jpg"

rm -rf "$TMP"
echo "Done. Output: $OUT"
