// usage: node tools/render.mjs ep1 [--scale 0.5] [--fps 30] [--from s] [--to s] [--still t1,t2,...] [--out path]
import { createRequire } from 'module'; const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
import http from 'http'; import fs from 'fs'; import path from 'path'; import { spawn } from 'child_process';
const args = process.argv.slice(2); const ep = args[0];
const opt = k => { const i = args.indexOf('--' + k); return i >= 0 ? args[i + 1] : null; };
const scale = opt('scale') || '1', fps = opt('fps') || '30';
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const types = { '.js': 'text/javascript', '.html': 'text/html', '.json': 'application/json', '.otf': 'font/otf' };
const srv = http.createServer((q, s) => { const p = path.join(root, decodeURIComponent(q.url.split('?')[0])); fs.readFile(p, (e, d) => { if (e) { s.writeHead(404); return s.end(); } s.writeHead(200, { 'content-type': types[path.extname(p)] || 'application/octet-stream' }); s.end(d); }); });
await new Promise(r => srv.listen(0, r)); const port = srv.address().port;
const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const pg = await b.newPage({ viewport: { width: 400, height: 800 } });
pg.on('console', m => { const t = m.text(); if (!/GPU stall|GL Driver/.test(t)) console.log('[page]', t); });
pg.on('pageerror', e => console.log('[pageerror]', e.message));
await pg.goto(`http://localhost:${port}/index.html?ep=${ep}&scale=${scale}&fps=${fps}${opt('debug') ? '&debug=1' : ''}`);
await pg.waitForFunction('window.ready', null, { timeout: 120000 });
const info = await pg.evaluate('window.info');
const outDir = path.join(root, 'out'); fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, `${ep}.meta.json`), JSON.stringify(await pg.evaluate('window.meta()'), null, 1));
console.log(ep, JSON.stringify(info));
const dec = d => Buffer.from(d.split(',')[1], 'base64');
const still = opt('still');
if (still) {
  for (const s of still.split(',')) { const f = Math.round(parseFloat(s) * info.fps); fs.writeFileSync(path.join(outDir, `${ep}_still_${s}.jpg`), dec(await pg.evaluate(f => window.frame(f), f))); }
} else {
  const f0 = Math.round(parseFloat(opt('from') || '0') * info.fps), f1 = Math.min(info.frames, opt('to') ? Math.round(parseFloat(opt('to')) * info.fps) : info.frames);
  const out = opt('out') || path.join(outDir, `${ep}_video.mp4`);
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(info.fps), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', '-r', String(info.fps), out], { stdio: ['pipe', 'inherit', 'inherit'] });
  const t0 = Date.now();
  for (let f = f0; f < f1; f++) {
    const buf = dec(await pg.evaluate(f => window.frame(f), f));
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    if (f % 60 === 0) { const el = (Date.now() - t0) / 1000, done = f - f0 + 1; console.log(`frame ${f}/${f1} ${(el / done).toFixed(2)}s/f eta ${((f1 - f) * el / done / 60).toFixed(1)}m`); }
  }
  ff.stdin.end(); await new Promise(r => ff.on('close', r));
  console.log('wrote', out);
}
await b.close(); srv.close();
