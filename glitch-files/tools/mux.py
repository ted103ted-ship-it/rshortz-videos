"""Final mix: narration lines placed at their beat times, music/effects bed ducked under the voice.

usage: python3 tools/mux.py ep1        -> out/glitch-ep1_final.mp4
(without narration files it just muxes the bed: the 'silent cut')
"""
import json, os, subprocess, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ep = sys.argv[1]; O = lambda *p: os.path.join(ROOT, 'out', *p)
ENC = ['-c:v', 'libx264', '-preset', 'slow', '-crf', '21', '-maxrate', '6M', '-bufsize', '12M', '-pix_fmt', 'yuv420p', '-movflags', '+faststart']
meta = json.load(open(O(f'{ep}.meta.json')))
subprocess.run(['python3', os.path.join(ROOT, 'tools', 'audio.py'), O(f'{ep}.meta.json'), O(f'{ep}_bed.wav')], check=True)
lines = [(i, b) for i, b in enumerate(meta['beats']) if os.path.exists(O('voice', f'{ep}_b{i:02d}.mp3'))]
if not lines:
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', O(f'{ep}_video.mp4'), '-i', O(f'{ep}_bed.wav'), *ENC, '-c:a', 'aac', '-b:a', '256k', '-shortest', O(f'glitch-{ep}_silent-cut.mp4')], check=True)
    print('no narration found: wrote silent cut'); sys.exit()
inp = ['-i', O(f'{ep}_video.mp4'), '-i', O(f'{ep}_bed.wav')]; fl = []
for k, (i, b) in enumerate(lines):
    inp += ['-i', O('voice', f'{ep}_b{i:02d}.mp3')]
    ms = int(1000 * (b['audioStart'] if b.get('audioStart') is not None else b['start']))
    fl.append(f'[{k + 2}:a]aresample=48000,adelay={ms}|{ms},volume=1.0[v{k}]')
fl.append(''.join(f'[v{k}]' for k in range(len(lines))) + f'amix=inputs={len(lines)}:normalize=0,aformat=channel_layouts=stereo,apad=whole_dur={meta["duration"]:.3f},asplit=2[voice][key]')
fl.append('[1:a][key]sidechaincompress=threshold=0.03:ratio=6:attack=20:release=350[bed]')
fl.append('[bed][voice]amix=inputs=2:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11[a]')
subprocess.run(['ffmpeg', '-v', 'error', '-y', *inp, '-filter_complex', ';'.join(fl), '-map', '0:v', '-map', '[a]', *ENC, '-c:a', 'aac', '-b:a', '256k', '-ar', '48000', '-shortest', O(f'glitch-{ep}_final.mp4')], check=True)
print('wrote', O(f'glitch-{ep}_final.mp4'))
