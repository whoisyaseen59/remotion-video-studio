#!/usr/bin/env bash
set -euo pipefail
root="$(cd "$(dirname "$0")/.." && pwd)"
dest="${1:-$root/output/portfolio-sections}"
mkdir -p "$dest"
cd "$root"
while read -r name frames; do
  if [[ -n "${2:-}" && "$2" != "$name" ]]; then continue; fi
  file="$dest/$name.mp4"
  node scripts/portfolio-story.cjs --section "$name" | ffmpeg -nostdin -v error -n -f rawvideo -pix_fmt rgba -s 1280x720 -framerate 24 -i pipe:0 -an -c:v libx264 -threads 4 -preset veryfast -crf 16 -pix_fmt yuv420p -movflags +faststart "$file"
  test "$(ffprobe -v error -select_streams v:0 -show_entries stream=nb_frames -of csv=p=0 "$file")" = "$frames"
  echo "Rendered $name ($frames frames)"
  done_one=1
done < <(node -e 'for(const s of require("./portfolio/sections.json")) console.log(s.name,s.frames)')
test "${done_one:-0}" = 1 || { echo 'Unknown section' >&2; exit 1; }
