#!/bin/bash
# Re-render only the end card of an already-rendered episode and splice it onto out/epN_video.mp4, then re-mux.
# usage: tools/endfix.sh ep7
set -e
cd "$(dirname "$0")/.."
ep=$1
read START F0 < <(python3 -c "import json;m=json.load(open('out/$ep.meta.json'));print(m['endStart'], round(m['endStart']*30))")
node tools/render.mjs $ep --from $START --out out/${ep}_end.mp4
ffmpeg -loglevel error -y -i out/${ep}_video.mp4 -i out/${ep}_end.mp4 -filter_complex "[0:v]trim=end_frame=$F0,setpts=PTS-STARTPTS[a];[1:v]setpts=PTS-STARTPTS[b];[a][b]concat=n=2:v=1:a=0[v]" -map '[v]' -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -r 30 out/${ep}_video_fixed.mp4
mv out/${ep}_video_fixed.mp4 out/${ep}_video.mp4
python3 tools/mux.py $ep
