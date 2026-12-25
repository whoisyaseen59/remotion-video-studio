#!/usr/bin/env bash
set -euo pipefail

# Rebuild the light portfolio opening/closing from clean layers.
# Usage: scripts/render-centered-portfolio.sh BASE_VIDEO OUTPUT_VIDEO
ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
BASE_VIDEO="${1:?Provide the base 47-second light portfolio video}"
OUTPUT_VIDEO="${2:?Provide the output MP4 path}"
TMP_DIR="$(mktemp -d)"
trap 'rm -rf "$TMP_DIR"' EXIT

cairosvg "$ROOT_DIR/public/yaseen-motion/hero-clean.svg" -o "$TMP_DIR/hero.png"
cairosvg "$ROOT_DIR/public/yaseen-motion/close-clean.svg" -o "$TMP_DIR/close.png"
convert "$ROOT_DIR/public/yaseen-motion/portrait-cutout.webp" -resize 650x650 "$TMP_DIR/portrait650.png"
convert "$ROOT_DIR/public/yaseen-motion/portrait-cutout.webp" -resize 600x600 "$TMP_DIR/portrait600.png"
convert "$TMP_DIR/close.png" "$TMP_DIR/portrait600.png" -geometry +340+0 -composite "$TMP_DIR/close-center.png"

ffmpeg -y -hide_banner -loglevel error -i "$BASE_VIDEO" \
  -loop 1 -framerate 24 -i "$TMP_DIR/hero.png" \
  -loop 1 -framerate 24 -i "$TMP_DIR/portrait650.png" \
  -loop 1 -framerate 24 -i "$TMP_DIR/close-center.png" \
  -filter_complex "[1:v]trim=end_frame=78,setpts=PTS-STARTPTS[bg];[2:v]trim=end_frame=78,setpts=PTS-STARTPTS,format=rgba,fade=t=in:st=0.25:d=0.7:alpha=1[p];[bg][p]overlay=x=315:y='55+60*max(0\\,1-t/1.2)':eval=frame,zoompan=z='1+on*0.00020':x='(iw-iw/zoom)/2':y='(ih-ih/zoom)/2':d=1:s=1280x720:fps=24[intro];[0:v]trim=start_frame=78:end_frame=1064,setpts=PTS-STARTPTS[mid];[3:v]trim=end_frame=69,zoompan=z='1.02-on*0.00028':x='(iw-iw/zoom)/2':y='(ih-ih/zoom)/2':d=1:s=1280x720:fps=24[end];[intro][mid][end]concat=n=3:v=1:a=0,format=yuv420p[v]" \
  -map '[v]' -map 0:a -c:v libx264 -preset veryfast -crf 18 \
  -pix_fmt yuv420p -c:a copy -shortest "$OUTPUT_VIDEO"

ffmpeg -v error -i "$OUTPUT_VIDEO" -f null -
