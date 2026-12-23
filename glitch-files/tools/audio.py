"""Procedural score + ambience + SFX for a Glitch Files episode (no paid generation).

usage: python3 tools/audio.py out/ep1.meta.json out/ep1_bed.wav
Reads the cue sheet written by tools/render.mjs and writes a 48 kHz stereo bed.
Narration is mixed in later by tools/mux.py (it ducks this bed under the voice).
"""
import json, sys
import numpy as np
from scipy.signal import butter, sosfilt

SR = 48000
rs = np.random.default_rng(7)


def lp(x, f, o=2):
    return sosfilt(butter(o, f, 'low', fs=SR, output='sos'), x)


def hp(x, f, o=2):
    return sosfilt(butter(o, f, 'high', fs=SR, output='sos'), x)


def bp(x, a, b, o=2):
    return sosfilt(butter(o, [a, b], 'band', fs=SR, output='sos'), x)


def env(n, a=.01, r=.3, curve=4.0):
    t = np.arange(n) / SR
    e = np.minimum(1, t / max(a, 1e-4)) * np.exp(-curve * np.maximum(0, t - a) / max(r, 1e-4))
    return e


def tt(d):
    return np.arange(int(d * SR)) / SR


def noise(d):
    return rs.standard_normal(int(d * SR))


def brown(d):
    x = np.cumsum(noise(d)); x = hp(x, 15); return x / (np.abs(x).max() + 1e-9)


def note(f, d, harm=(1, .5, .25), dec=3.0):
    t = tt(d); s = sum(a * np.sin(2 * np.pi * f * (i + 1) * t) for i, a in enumerate(harm))
    return s * env(len(t), .004, d, dec)


def norm(x, peak=1.0):
    m = np.abs(x).max(); return x * (peak / m) if m > 0 else x


# ---------------- SFX ----------------
def sfx(name, dur=None):
    if name == 'tick':
        x = np.concatenate([note(2400, .05, (1,), 60), np.zeros(int(.45 * SR)), note(2000, .05, (1,), 60)]); return x * .5
    if name == 'doors':
        a = note(659, .5, (1, .3), 5); b = note(523, .8, (1, .3), 4)
        hiss = bp(noise(.9), 1500, 7000) * env(int(.9 * SR), .05, .4, 3) * .35
        x = np.zeros(int(1.9 * SR)); x[:len(a)] += a * .5; x[int(.42 * SR):int(.42 * SR) + len(b)] += b * .5; x[int(1.0 * SR):int(1.0 * SR) + len(hiss)] += hiss
        return x
    if name == 'clink':  # a spoon tapping a ceramic mug
        t = tt(.9); s = sum(a * np.sin(2 * np.pi * f * t) * np.exp(-t * d) for f, a, d in [(2830, 1, 9), (4170, .6, 12), (6350, .35, 16), (1460, .25, 7)])
        return norm(s * env(len(t), .001, .85, 1.5) + bp(noise(.9), 3000, 9000) * env(len(t), .001, .01, 8) * .3, .6)
    if name == 'drawer':  # a kitchen drawer sliding open on runners
        d = .55; n = int(d * SR); rum = bp(noise(d), 180, 1400) * (.6 + .4 * np.abs(np.sin(tt(d) * 90)))
        return norm(rum * env(n, .04, .45, 2) + lp(noise(d), 400) * env(n, .5, .05, 1) * 0, .5)
    if name == 'knock':  # one knuckle knock on a wall: a short wooden thud
        t = tt(.35); body = np.sin(2 * np.pi * 170 * t) * env(len(t), .002, .07, 4) + .5 * np.sin(2 * np.pi * 95 * t) * env(len(t), .002, .1, 4)
        tap = lp(noise(.35), 1800) * env(len(t), .001, .02, 6)
        return norm(body + tap * .6, .8)
    if name == 'hit':
        t = tt(2.2); sub = np.sin(2 * np.pi * (55 * np.exp(-t * 1.5) + 28) * t) * env(len(t), .005, 2.0, 2.2)
        crack = lp(noise(2.2), 3000) * env(len(t), .002, .25, 8)
        return norm(sub * 1.0 + crack * .5, .95)
    if name == 'glitch':
        d = max(.15, dur or .4); n = int(d * SR); x = np.zeros(n); pos = 0
        while pos < n:
            seg = int(rs.uniform(.015, .07) * SR); kind = rs.integers(4)
            if kind == 0: s = noise(seg / SR)
            elif kind == 1: s = np.sign(np.sin(2 * np.pi * rs.uniform(200, 2400) * tt(seg / SR)))
            elif kind == 2: s = np.zeros(seg)
            else: s = np.sin(2 * np.pi * np.linspace(rs.uniform(300, 3000), rs.uniform(50, 500), seg).cumsum() / SR)
            step = rs.integers(1, 12); s = np.repeat(s[::step], step)[:seg]   # sample-and-hold crush
            s = np.pad(s, (0, max(0, seg - len(s))))[:seg]
            s = np.round(s * 6) / 6
            m = min(seg, n - pos); x[pos:pos + m] = s[:m] * rs.uniform(.3, .9); pos += seg
        return hp(x, 120) * .55
    if name == 'sting':
        t = tt(2.5); f0 = np.array([440, 466.2, 622.3, 659.3])
        s = sum(np.sin(2 * np.pi * f * (1 + .004 * np.sin(5 * t + i)) * t) for i, f in enumerate(f0))
        return lp(s, 3500) * env(len(t), .05, 2.3, 2.5) * .28
    if name == 'thunder':  # a distant rolling thunderclap
        d = 3.2; x = lp(brown(d), 180) * 2.2 + lp(noise(d), 500) * .4
        e = env(int(d * SR), .04, 2.9, 2.2) * (1 + .6 * np.sin(2 * np.pi * 1.3 * tt(d)) ** 2)
        return np.clip(x * e, -1, 1) * .7
    if name == 'scrape':  # a wooden chair leg dragged on floorboards
        d = .7; t = tt(d); f = 140 + 60 * np.sin(2 * np.pi * 9 * t)
        x = bp(noise(d), 300, 1800) * (.6 + .4 * np.sin(2 * np.pi * f * t)) + np.sin(2 * np.pi * f * t) * .15
        return x * env(int(d * SR), .05, .55, 2) * .7
    if name == 'tap':  # a wooden chess piece set down on a board
        d = .18; t = tt(d); x = np.sin(2 * np.pi * 1300 * t) * .5 + bp(noise(d), 1500, 5000) * .6
        return x * env(int(d * SR), .001, .12, 14) * .7
    if name == 'crackle':
        d = 1.6; x = bp(noise(d), 400, 3500) * (rs.random(int(d * SR)) < .02) * 4 + bp(noise(d), 300, 3000) * .2
        return np.clip(x, -1, 1) * env(int(d * SR), .02, 1.4, 1.5) * .5
    if name == 'brake':
        t = tt(2.4); f = 2200 + 500 * np.sin(t * 2.1)
        s = np.sin(2 * np.pi * np.cumsum(f) / SR) * .25 + bp(noise(2.4), 2000, 6000) * .2
        return s * np.minimum(1, t / .4) * np.exp(-np.maximum(0, t - 1.6) * 4) * .5
    if name == 'error':
        b = note(330, .12, (1, .3), 10); x = np.zeros(int(.35 * SR)); x[:len(b)] += b; x[int(.17 * SR):int(.17 * SR) + len(b)] += note(262, .12, (1, .3), 10); return x * .45
    if name == 'drone':
        t = tt(4); s = np.sin(2 * np.pi * 41.2 * t) + .5 * np.sin(2 * np.pi * 61.7 * t) + .3 * lp(noise(4), 200)
        return s * np.sin(np.pi * np.clip(t / 4, 0, 1)) * .55
    if name == 'paper':
        d = .7; x = bp(noise(d), 1500, 8000) * (np.abs(np.sin(tt(d) * 38)) > .6) * env(int(d * SR), .05, .5, 2); return x * .35
    if name == 'step':
        return lp(noise(.25), 300) * env(int(.25 * SR), .002, .12, 10) * 1.2
    if name == 'bell':
        t = tt(2.2); s = sum(a * np.sin(2 * np.pi * f * t) * np.exp(-t * d) for f, a, d in [(1870, 1, 2.2), (2950, .6, 3), (4400, .35, 4), (5900, .2, 6)])
        x = s.copy(); x[int(.11 * SR):] += s[:-int(.11 * SR)] * .7; return x * .22
    if name == 'register':
        x = np.concatenate([note(1800, .08, (1,), 30), np.zeros(int(.06 * SR)), note(1800, .08, (1,), 30), np.zeros(int(.25 * SR)), lp(noise(.25), 1500) * env(int(.25 * SR), .01, .2, 6)]); return x * .45
    if name == 'printer':
        d = 1.3; t = tt(d); x = (np.sin(2 * np.pi * 38 * t) > .7) * bp(noise(d), 1500, 6000) * 1.0 + bp(noise(d), 200, 900) * .15; return x * np.minimum(1, t / .05) * np.minimum(1, (d - t) / .1) * .35
    if name == 'coin':
        t = tt(1.4); s = sum(a * np.sin(2 * np.pi * f * t) * np.exp(-t * d) for f, a, d in [(3150, 1, 5), (4720, .6, 7), (6900, .4, 9)])
        x = s.copy(); x[int(.09 * SR):] += s[:-int(.09 * SR)] * .55; x[int(.16 * SR):] += s[:-int(.16 * SR)] * .3; return x * .25
    if name == 'buzz':
        d = 1.4; t = tt(d); s = np.sin(2 * np.pi * 165 * t) * (np.sin(2 * np.pi * 2.6 * t) > 0) + .3 * np.sign(np.sin(2 * np.pi * 165 * t)); return lp(s, 900) * (np.sin(2 * np.pi * 2.6 * t) > 0) * .4
    if name == 'whoosh':
        d = 1.0; t = tt(d); x = noise(d); out = np.zeros_like(x)
        for i in range(8):
            a, b = int(i * len(x) / 8), int((i + 1) * len(x) / 8); f = 300 + 3500 * np.sin(np.pi * (i + .5) / 8); out[a:b] = bp(x, f * .7, f * 1.3)[a:b]
        return out * np.sin(np.pi * t / d) * .5
    if name == 'cardoor':
        return (lp(noise(.4), 500) * env(int(.4 * SR), .003, .15, 9) * 1.3 + note(120, .4, (1, .5), 12) * .4)
    if name == 'seatbelt':
        x = np.concatenate([note(3000, .03, (1, .5), 80), np.zeros(int(.05 * SR)), note(2200, .04, (1, .5), 60)]); return x * .5
    if name == 'chips':
        d = .6; return bp(noise(d), 2500, 9000) * (rs.random(int(d * SR)) < .08) * 2.0 * env(int(d * SR), .02, .5, 2) * .4
    if name == 'riser':
        d = dur or 3.0; t = tt(d); f = 80 + 900 * (t / d) ** 2
        s = np.sin(2 * np.pi * np.cumsum(f) / SR) * .3 + hp(noise(d), 1000) * (t / d) ** 2 * .3
        return s * (t / d) ** 1.5 * .5
    if name == 'creak':  # an old door hinge: a slow, wavering groan
        d = 1.1; t = tt(d); f = 210 + 60 * np.sin(t * 5.5) + 40 * t; ph = 2 * np.pi * np.cumsum(f) / SR
        saw = (ph / (2 * np.pi)) % 1 * 2 - 1; grit = 1 + .5 * (np.sin(t * 2 * np.pi * 31) > .3)
        return norm(bp(saw * grit, 300, 2400) * env(len(t), .15, .35, 2), .45)
    if name == 'pen':
        d = .8; return bp(noise(d), 2000, 7000) * (np.sin(tt(d) * 60) > 0) * env(int(d * SR), .03, .6, 2) * .3
    raise KeyError(name)


# ---------------- ambience loops ----------------
def amb(name, d):
    t = tt(d)
    if name == 'train':
        r = lp(brown(d), 160) * 1.2 + bp(noise(d), 200, 900) * .05
        clack = np.zeros(len(t)); per = int(.92 * SR)
        k = lp(noise(.12), 900) * env(int(.12 * SR), .002, .06, 10)
        for p in range(0, len(t) - 2 * len(k) - int(.14 * SR), per):
            clack[p:p + len(k)] += k; clack[p + int(.14 * SR):p + int(.14 * SR) + len(k)] += k * .8
        return r * .55 + clack * .5
    if name == 'station':
        return lp(brown(d), 300) * .25 + bp(noise(d), 500, 3000) * .03 + np.sin(2 * np.pi * 120 * t) * .02
    if name == 'storm':  # steady rain on the windows, a low wind
        rain = bp(noise(d), 700, 7000) * .16 + (rs.random(len(t)) < .002) * bp(noise(d), 1500, 6000) * 1.5
        wind = lp(brown(d), 250) * .35 * (1 + .5 * np.sin(2 * np.pi * .13 * t))
        return rain + wind
    if name == 'room':  # a quiet house at night: low hum and a slow clock tick
        tick = np.zeros(len(t)); k = bp(noise(.03), 2000, 6000) * env(int(.03 * SR), .001, .02, 12)
        for p in range(0, len(t) - len(k), SR): tick[p:p + len(k)] += k * .25
        return lp(brown(d), 150) * .12 + np.sin(2 * np.pi * 60 * t) * .012 + tick
    if name == 'silence':
        return np.zeros(len(t))
    if name == 'shop':
        rain = bp(noise(d), 800, 6000) * .07 + (rs.random(len(t)) < .0006) * bp(noise(d), 1500, 5000) * 2.5
        return np.sin(2 * np.pi * 60 * t) * .05 + np.sin(2 * np.pi * 120 * t) * .02 + rain
    if name == 'car':
        return lp(brown(d), 120) * .8 + bp(noise(d), 300, 1200) * .08 + np.sin(2 * np.pi * 48 * t) * .05
    if name == 'road':
        return lp(brown(d), 400) * .5 + bp(noise(d), 600, 4000) * .06
    if name == 'gas':
        buzz = np.sign(np.sin(2 * np.pi * 120 * t)) * .015
        crick = np.sin(2 * np.pi * 4300 * t) * (np.sin(2 * np.pi * 18 * t) > .3) * (np.sin(2 * np.pi * .7 * t) > 0) * .025
        return lp(brown(d), 200) * .2 + lp(buzz, 2000) + crick
    raise KeyError(name)


# ---------------- music ----------------
def music(dur, intensity_end):
    t = tt(dur); n = len(t)
    D = 73.42
    swell = .6 + .4 * np.sin(2 * np.pi * t / 11)
    drone = (np.sin(2 * np.pi * D * t) + .6 * np.sin(2 * np.pi * D * 1.003 * 1.5 * t) + .35 * np.sin(2 * np.pi * D * 2.006 * t)) * swell
    wind = bp(noise(dur), 300, 1400) * (.5 + .5 * np.sin(2 * np.pi * t / 7.3)) * .18
    pad = np.zeros(n)
    for f, ph in [(146.8, 0), (174.6, 2), (207.7, 4)]:            # D, F, Ab: diminished, unsettled
        pad += np.sin(2 * np.pi * f * t * (1 + .002 * np.sin(t * .4 + ph))) * (.5 + .5 * np.sin(2 * np.pi * t / 9 + ph))
    pad = lp(pad, 1200) * .22
    # music box motif
    box = np.zeros(n); scale = [587.3, 622.3, 698.5, 880, 932.3, 1174.7, 1244.5]
    pos = 1.5
    r2 = np.random.default_rng(11)
    while pos < dur - 1:
        f = scale[r2.integers(len(scale))]; s = note(f, 1.6, (1, .15, .05), 3.5) * .2
        i = int(pos * SR); box[i:i + len(s)] += s[:n - i]
        pos += r2.choice([.75, 1.5, 1.5, 2.25, 3.0])
    echo = np.zeros(n); dl = int(.33 * SR); echo[dl:] = box[:-dl] * .45; echo[2 * dl:] += box[:-2 * dl] * .2
    box = box + echo
    # heartbeat that builds
    hb = np.zeros(n); k = note(48, .35, (1, .3), 12) * 1.2
    prog = t / dur
    p = dur * .45
    while p < dur - .5:
        i = int(p * SR); a = (p / dur - .45) / .55
        hb[i:i + len(k)] += k[:n - i] * a; j = i + int(.28 * SR); hb[j:j + len(k)] += k[:n - j] * a * .7
        p += 1.05 - .35 * a
    # the recurring score now comes from assets/eerie_theme.wav (tools/theme.py), mixed in by tools/mux.py;
    # per episode we keep only the wind and the heartbeat that builds toward the cliffhanger
    m = wind + hb * .9
    m *= (.75 + .25 * prog * intensity_end)
    return m


def place(buf, x, t, vol=1.0, pan=0.0):
    i = int(t * SR)
    if i >= buf.shape[1] or i < 0: return
    x = x[:buf.shape[1] - i] * vol
    buf[0, i:i + len(x)] += x * (1 - max(0, pan)); buf[1, i:i + len(x)] += x * (1 + min(0, pan))


def build(meta):
    dur = meta['duration'] + .3; n = int(dur * SR)
    L = np.zeros((2, n))
    end = meta['endStart']
    mus = music(dur, 1.0)
    fade = np.ones(n); fade[int((end - .1) * SR):] = .55; mus *= fade
    # stereo width for music: tiny delay on right
    L[0] += mus; L[1, 300:] += mus[:-300]
    # ambience segments, merged per name with crossfades
    for a in meta['amb']:
        pass
    segs = []
    for a in meta['amb']:
        if segs and segs[-1]['name'] == a['name'] and abs(segs[-1]['t1'] - a['t0']) < .05: segs[-1]['t1'] = a['t1']
        else: segs.append(dict(a))
    # an ambience persists until the next one starts
    for i, s in enumerate(segs):
        s['t1'] = segs[i + 1]['t0'] if i + 1 < len(segs) else end
    for s in segs:
        d = s['t1'] - s['t0'] + .6
        x = amb(s['name'], d); f = int(.3 * SR); e = np.ones(len(x)); e[:f] = np.linspace(0, 1, f); e[-f:] = np.linspace(1, 0, f)
        place(L, norm(x, .25) * e, max(0, s['t0'] - .3))
    for c in meta['cues']:
        x = sfx(c['name'], c.get('dur'))
        place(L, x, c['t'], c.get('vol', 1) * .9, pan=float(rs.uniform(-.25, .25)))
    # end sting
    place(L, sfx('hit'), end, .5)
    L = np.tanh(L * 1.1)
    L = L / (np.abs(L).max() + 1e-9) * .89
    return L


if __name__ == '__main__':
    meta = json.load(open(sys.argv[1]))
    L = build(meta)
    import wave
    with wave.open(sys.argv[2], 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((L.T * 32767).astype('<i2').tobytes())
    print('wrote', sys.argv[2], f'{L.shape[1] / SR:.1f}s')
