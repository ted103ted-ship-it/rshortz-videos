# Glitch Files: fixes to make before production restarts

The user's notes from 2026-12-23. Don't re-render any finished episode; apply these from the next episode on.

## Voices
- The narration sounds robotic, forced and unnatural: "a hard listen". Replace the narrator approach completely with something smoother and more human.
- Current setup: tools/voice.py, model eleven_multilingual_v2, stability .45, similarity .8, style .25, with each beat voiced as a separate request.
- To try: a newer, more expressive model; one continuous take per episode instead of beat-by-beat lines; different voices and settings. Make short samples and let the user pick before the next episode.

## Characters
- Heads are too big and seem to float off the body at times. Make heads smaller and better attached, with proper proportions.

## Clipping and physics (still happening)
- Answering a phone: the arm passes through the head.
- Picking up a cup: the cup passes through the hand.
- Putting a cup down: the cup sinks through the table.
- Liquid in a cup is distorted and doesn't render properly.

## Sets
- Backgrounds are too plain whatever the topic. Every set needs the environmental details that place would really have.
- Example from ep64's pool: towels, a floating raft and a proper lifeguard stand were all missing. Do the same for each location.

## Camera checks (found by Claude)
- Moving cameras must stay inside the room or pool. In ep64 at 21–23s, the underwater camera passed through the end wall.
- The stills must cover the end of every moving shot.
