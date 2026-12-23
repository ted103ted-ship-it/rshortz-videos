"""Generate narration for one episode with ElevenLabs (word-timed), without overspending.

usage:
  python3 tools/voice.py ep1 --voice maya=<voice_id> [--voice cust=<voice_id> ...] [--model eleven_multilingual_v2] [--dry-run]

- Reads the beat lines from out/<ep>.meta.json (written by every render).
- Checks the account's remaining characters FIRST and stops if the episode doesn't fit.
- Writes out/voice/<ep>_bNN.mp3 and episodes/<ep>.timings.json (word times relative to each line).
Then: node tools/render.mjs <ep>   (captions re-timed to the real speech)
      python3 tools/mux.py <ep>    (narration + ducked music/effects -> final mp4)
"""
import argparse, base64, json, os, re, sys, urllib.request

API = 'https://api.elevenlabs.io/v1'
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def call(path, body=None):
    req = urllib.request.Request(API + path, data=json.dumps(body).encode() if body else None,
                                 headers={'xi-api-key': os.environ.get('ELEVENLABS_API_KEY', 'proxy-injected'), 'content-type': 'application/json'},
                                 method='POST' if body else 'GET')
    with urllib.request.urlopen(req, timeout=120) as r:
        return json.load(r)


def spoken(text):
    return re.sub(r'["“”]', '', text)


def main():
    ap = argparse.ArgumentParser(); ap.add_argument('ep'); ap.add_argument('--voice', action='append', default=[])
    ap.add_argument('--model', default='eleven_v4'); ap.add_argument('--per-line', action='store_true'); ap.add_argument('--dry-run', action='store_true')
    a = ap.parse_args()
    voices = dict(v.split('=', 1) for v in a.voice)
    meta = json.load(open(os.path.join(ROOT, 'out', f'{a.ep}.meta.json')))
    beats = meta['beats']
    missing = sorted({b['spk'] for b in beats} - set(voices))
    if missing: sys.exit(f'no --voice given for speaker(s): {", ".join(missing)}')
    need = sum(len(spoken(b['text'])) for b in beats)
    sub = call('/user/subscription'); left = sub['character_limit'] - sub['character_count']
    print(f'{a.ep}: needs {need} characters; account has {left} left (resets {sub.get("next_character_count_reset_unix")})')
    if need > left: sys.exit('NOT ENOUGH CHARACTERS: nothing was generated.')
    if a.dry_run: return
    os.makedirs(os.path.join(ROOT, 'out', 'voice'), exist_ok=True)
    timings = [None] * len(beats)
    if a.per_line:
        groups = [[i] for i in range(len(beats))]
    else:
        # ONE continuous take per speaker (all of that speaker's lines read together, so the delivery flows
        # like a person telling a story), then cut back into lines at the pauses between them.
        groups = {}
        for i, b in enumerate(beats): groups.setdefault(b['spk'], []).append(i)
        groups = list(groups.values())
    import subprocess
    for g in groups:
        spk = beats[g[0]]['spk']
        texts = [spoken(beats[i]['text']) for i in g]
        full = '\n\n'.join(texts)
        body = {'text': full, 'model_id': a.model}
        # the neighbouring lines of OTHER speakers give a single line its context (tone, pacing)
        if len(g) == 1:
            i = g[0]
            if i > 0: body['previous_text'] = spoken(beats[i - 1]['text'])
            if i + 1 < len(beats): body['next_text'] = spoken(beats[i + 1]['text'])
        r = call(f'/text-to-speech/{voices[spk]}/with-timestamps?output_format=mp3_44100_128', body)
        tmp = os.path.join(ROOT, 'out', 'voice', f'{a.ep}_{spk}_take.mp3')
        open(tmp, 'wb').write(base64.b64decode(r['audio_base64']))
        al = r['alignment']; chars, st, en = al['characters'], al['character_start_times_seconds'], al['character_end_times_seconds']
        # locate each line's characters in the take
        pos, spans = 0, []
        joined = ''.join(chars)
        for t in texts:
            k = joined.find(t[:12], pos); k = pos if k < 0 else k
            spans.append((k, k + len(t))); pos = k + len(t)
        total = en[-1] + .3
        for j, i in enumerate(g):
            k0, k1 = spans[j]
            t0 = st[k0]; t1 = en[min(k1, len(en)) - 1]
            # cut halfway into the pauses on either side of the line
            c0 = 0 if j == 0 else (en[spans[j - 1][1] - 1] + t0) / 2
            c1 = total if j == len(g) - 1 else (t1 + st[spans[j + 1][0]]) / 2
            out = os.path.join(ROOT, 'out', 'voice', f'{a.ep}_b{i:02d}.mp3')
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', tmp, '-ss', f'{c0:.3f}', '-to', f'{c1:.3f}', '-c:a', 'libmp3lame', '-b:a', '128k', out], check=True)
            b = beats[i]; words, ci = [], k0
            for w in b['text'].split():
                core = spoken(w)
                while ci < len(chars) and chars[ci].isspace(): ci += 1
                s0 = st[min(ci, len(st) - 1)]; ci2 = min(len(chars), ci + len(core)); e0 = en[max(ci, ci2 - 1)] if ci2 > ci else s0 + .2
                words.append({'w': w, 's': round(s0 - c0, 3), 'e': round(e0 - c0, 3)}); ci = ci2
            timings[i] = {'rel': True, 'pad': .05, 'words': words}
            print(f'  line {i + 1}/{len(beats)} ok ({spk}, {c1 - c0:.1f}s)')
    json.dump(timings, open(os.path.join(ROOT, 'episodes', f'{a.ep}.timings.json'), 'w'), indent=1)
    print('wrote timings; now re-render and run tools/mux.py')


if __name__ == '__main__':
    main()
