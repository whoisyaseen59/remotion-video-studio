#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
BASE_VIDEO="${1:?Supply the previous light centered larger MP4}"
OUTPUT_VIDEO="${2:?Supply a new output MP4 path}"
spec="$(ffprobe -v error -select_streams v:0 -show_entries stream=width,height,r_frame_rate,nb_frames -of csv=p=0 "$BASE_VIDEO")"
if [[ "$spec" != "1280,720,24/1,1129" ]]; then
  echo "Expected 1280x720, 24 fps, 1129 frames in the previous centered master. Got $spec" >&2
  exit 1
fi

# Replace both portrait scenes completely. Frame 78 contains the stale portrait.
node "$ROOT_DIR/scripts/portrait-motion.cjs" | ffmpeg -n -v error \
  -f rawvideo -pix_fmt rgba -s 1280x720 -framerate 24 -i pipe:0 -i "$BASE_VIDEO" \
  -filter_complex "[0:v]format=yuv420p,setsar=1,split=2[a][b];[a]trim=end_frame=79,setpts=N/(24*TB)[i];[1:v]trim=start_frame=79:end_frame=1062,crop=1280:716:0:4,scale=1280:720,setsar=1,setpts=N/(24*TB)[m];[b]trim=start_frame=79,setpts=N/(24*TB)[e];[i][m][e]concat=n=3:v=1:a=0[v]" \
  -map '[v]' -map 1:a -c:a copy -c:v libx264 -threads 6 -crf 16 -preset veryfast \
  -r 24 -pix_fmt yuv420p -movflags +faststart "$OUTPUT_VIDEO"

ffmpeg -v error -xerror -i "$OUTPUT_VIDEO" -f null -
