# Glitch Files production baseline (set by ep65 REFILL)

The user chose ep65 as the quality bar for every episode from now on.

## Story
- About 70 s. One clear rule-breaking glitch that escalates in three beats.
- End on a **decision** card (`ep.end`: A) … / …OR / B) …, "Comment A or B"), not a "Part 2" tease.
- Retold, original names and places. Nothing with minors in danger, sexual content, drugs or real named people. Check PREMISES.md first and add the new premise line in the same commit.

## Voice and audio
- `tools/voice.py` with eleven_v4, one continuous take per speaker, human voices (no robotic narrators). Check that the number of timings equals the number of `spk:` lines.
- Never raise BED_GAIN or THEME_GAIN in mux.py.

## Characters
- Heads: `headScale .76` with `neck: true`, so heads are small and attached.
- No arm through the head (phone calls hold away from the face). No shaking arms.

## Objects and physics
- Held objects use `engine/hold.js` (`holder` / `pincher`). Paths are solved once up front with warm starts, never IK per frame, so nothing shakes.
- Placement pushes the object out of the hand and forearm boxes, so cups and pieces never go through a hand or table.
- Liquids are a flat top disc plus fill level, never stretched meshes.
- Seat characters within reach: about .3 upper arm + .385 to the fingertip.
- Call `C.root.updateMatrixWorld(true)` before reading any child's world matrix.

## Sets and cameras
- Rich, lived-in sets (several props per wall, window, lights, rugs, clutter).
- Cameras stay inside the walls, keep faces in frame with headroom, and nothing in the foreground blocks the subject.

## Quality checks before sending
1. Stills every 2 s, fix.
2. Stills on the in-between seconds, fix.
3. Final mp4: frames, duration, loudness and end card.
