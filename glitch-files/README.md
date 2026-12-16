# Glitch Files (r-shortz)

Animated 9:16 creepy-story Shorts: someone tells us about the day reality skipped, and we show what they saw.
Blocky 3D characters, lit sets, moving cameras, depth of field, bloom, a glitch/grade shader, and Ep56-style
karaoke captions, rendered with three.js in headless Chromium and assembled with ffmpeg.

## Episodes
| Ep | Title | Source (retold in our own words, names/places/details changed) |
|----|-------|------|
| 1 | Thirty Minutes | r/Glitch_in_the_Matrix-style subway time slip |
| 2 | The Receipt | r/TalesFromRetail silent customer (background details left out) |
| 3 | Car Two | classic r/Glitch_in_the_Matrix "six friends, two cars, only five" |

## Pipeline
```
npm i                                   # three.js
node tools/render.mjs ep1 --scale 0.5 --debug 1 --still 3,10,20   # quick stills with shot labels
node tools/render.mjs ep1               # full 1080x1920 30fps video -> out/ep1_video.mp4 (+ out/ep1.meta.json)
python3 tools/mux.py ep1                # music/effects bed (tools/audio.py) + narration if present -> out/glitch-ep1_*.mp4
```
Adding the voice later (checks the ElevenLabs balance first and refuses if it doesn't fit):
```
python3 tools/voice.py ep1 --voice maya=<voice_id> --dry-run
python3 tools/voice.py ep1 --voice maya=<voice_id>
node tools/render.mjs ep1 && python3 tools/mux.py ep1   # captions re-timed to the real speech
```
Speakers: ep1 `maya`; ep2 `dev`, `cust`; ep3 `jonah`, `theo`, `unk`. Upload title/description/tags are in each episode's `ep.upload`.
