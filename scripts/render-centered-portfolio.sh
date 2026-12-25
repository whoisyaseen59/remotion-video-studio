#!/usr/bin/env bash
set -euo pipefail
ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
AUDIO="${1:?Supply an authorized soundtrack or the previous master, or - for silence}"
OUTPUT="${2:?Provide a new MP4 path}"
audio_args=(-f lavfi -i anullsrc=r=48000:cl=stereo)
if [[ "$AUDIO" != "-" ]]; then
  audio_args=(-i "$AUDIO")
fi
codec=(-c:a aac -b:a 192k)
if [[ "$AUDIO" != "-" && "$(ffprobe -v error -select_streams a:0 -show_entries stream=codec_name -of csv=p=0 "$AUDIO")" == aac ]]; then
  codec=(-c:a copy)
fi
node "$ROOT_DIR/scripts/portfolio-story.cjs" | ffmpeg -n -v error \
 -f rawvideo -pix_fmt rgba -s 1280x720 -framerate 24 -i pipe:0 "${audio_args[@]}" \
 -map 0:v -map 1:a:0 "${codec[@]}" -c:v libx264 -threads 6 -crf 16 -preset veryfast \
 -t 47.166667 -pix_fmt yuv420p -movflags +faststart "$OUTPUT"
ffmpeg -v error -xerror -i "$OUTPUT" -f null -
test "$(ffprobe -v error -select_streams v:0 -show_entries stream=nb_frames -of csv=p=0 "$OUTPUT")" = 1132
