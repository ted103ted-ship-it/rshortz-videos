"""Glitch Files background theme: one reusable, seamlessly looping eerie track (fully procedural, our own).

usage: python3 tools/theme.py            -> assets/eerie_theme.wav  (48 kHz stereo, 64 s loop)
tools/mux.py loops it under every episode at a low level and ducks it further under the narration.
Pieces: a low A drone that slowly breathes, a cold pad (A, C, E with a dissonant F that comes and goes),
a soft music-box motif every 8 s with a long echo tail, and a faint breathy wind.
"""
import os, wave
import numpy as np
from scipy.signal import butter, sosfilt

SR = 48000
LOOP = 64.0          # seconds; the motif repeats every 8 s, so it loops on a phrase boundary
XF = 4.0             # crossfade used to make the loop seamless
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
rs = np.random.default_rng(23)

lp = lambda x, f: sosfilt(butter(2, f, 'low', fs=SR, output='sos'), x)
bp = lambda x, a, b: sosfilt(butter(2, [a, b], 'band', fs=SR, output='sos'), x)


def bell(f, d=3.0):
    t = np.arange(int(d * SR)) / SR
    e = np.minimum(1, t / .004) * np.exp(-2.2 * t)
    return (np.sin(2 * np.pi * f * t) + .3 * np.sin(2 * np.pi * 2.01 * f * t) * np.exp(-3 * t) + .12 * np.sin(2 * np.pi * 3.98 * f * t) * np.exp(-6 * t)) * e


def build():
    D = LOOP + XF; t = np.arange(int(D * SR)) / SR; n = len(t)
    L = np.zeros(n); R = np.zeros(n)
    # 1. drone: A1 + slightly detuned E2, breathing over 16 s (4 breaths per loop -> periodic in LOOP)
    breath = .65 + .35 * np.sin(2 * np.pi * t / 16)
    drone = (np.sin(2 * np.pi * 55 * t) + .55 * np.sin(2 * np.pi * 82.6 * t) + .3 * np.sin(2 * np.pi * 110.2 * t)) * breath
    drone = lp(drone, 400) * .32
    L += drone; R += drone
    # 2. cold pad: A3 C4 E4 steady-ish, F4 (the "wrong" note) swells in and out every 32 s
    pad = np.zeros(n)
    for f, ph, depth in [(220.0, 0, .3), (261.6, 1.3, .3), (329.6, 2.6, .3)]:
        pad += np.sin(2 * np.pi * f * t + .8 * np.sin(2 * np.pi * t / 8 + ph)) * (1 - depth + depth * np.sin(2 * np.pi * t / 16 + ph))
    wrong = np.sin(2 * np.pi * 349.2 * t) * np.clip(np.sin(2 * np.pi * t / 32), 0, 1) ** 2 * .9
    pad = lp(pad + wrong, 900) * .09
    L += pad; R[240:] += pad[:-240]
    # 3. music-box motif: two 4-note phrases alternating every 8 s, echoed (ping-pong)
    phrases = [[659.3, 523.3, 493.9, 698.5], [659.3, 523.3, 440.0, 415.3]]
    box = np.zeros(n)
    for k, start in enumerate(np.arange(1.0, D, 8.0)):
        for j, f in enumerate(phrases[k % 2]):
            s = bell(f) * (.9 if j else 1.0); i = int((start + j * .62) * SR)
            if i < n: box[i:i + len(s)] += s[:n - i]
    box = lp(box, 3500) * .07
    eL = box.copy(); eR = np.zeros(n)
    for m, (d, g) in enumerate([(.41, .45), (.82, .3), (1.23, .2), (1.64, .12)]):
        di = int(d * SR); (eR if m % 2 == 0 else eL)[di:] += box[:-di] * g
    L += eL; R += eR
    # 4. faint breathy wind
    for ch in (L, R):
        w = bp(rs.standard_normal(n), 400, 2200) * (.5 + .5 * np.sin(2 * np.pi * t / 32 + rs.uniform(0, 6)))
        ch += w * .018
    # seamless loop: fold the extra XF seconds back over the start with an equal-power crossfade
    m = int(LOOP * SR); x = int(XF * SR); a = np.sin(np.linspace(0, np.pi / 2, x))
    out = []
    for ch in (L, R):
        y = ch[:m].copy(); y[:x] = y[:x] * a + ch[m:m + x] * np.cos(np.linspace(0, np.pi / 2, x)); out.append(y)
    S = np.stack(out)
    return S / np.abs(S).max() * .5


if __name__ == '__main__':
    S = build(); os.makedirs(os.path.join(ROOT, 'assets'), exist_ok=True)
    p = os.path.join(ROOT, 'assets', 'eerie_theme.wav')
    with wave.open(p, 'wb') as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((S.T * 32767).astype('<i2').tobytes())
    print('wrote', p, f'{S.shape[1] / SR:.1f}s')
