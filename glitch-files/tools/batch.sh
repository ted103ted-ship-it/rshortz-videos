#!/bin/bash
# Render + mux several episodes, 3 at a time: tools/batch.sh ep1 ep2 ep3 ...
cd "$(dirname "$0")/.."
printf '%s\n' "$@" | xargs -P 3 -I{} bash -c 'node tools/render.mjs {} > out/{}_render.log 2>&1 && python3 tools/mux.py {} >> out/{}_render.log 2>&1 && echo DONE >> out/{}_render.log || echo FAILED >> out/{}_render.log'
