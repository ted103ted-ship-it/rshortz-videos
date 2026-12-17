// GLITCH FILES · EP 11 — "Dryer 7"
// A "lost time" story of the kind r/Glitch_in_the_Matrix is known for, retold in our own words; names, place and details are ours.
import * as THREE from 'three';
import { Char, box, cyl, mat, glow, canvasTex, redraw, seg, smooth, lerp, clamp, rng, wp, rel, scrawl } from '../engine/lib.js';

function clockFace(h, m) {
  return (c, w) => {
    c.fillStyle = '#f6f1e4'; c.beginPath(); c.arc(w / 2, w / 2, w / 2 - 4, 0, 7); c.fill();
    c.lineWidth = 10; c.strokeStyle = '#2a2a2a'; c.stroke();
    c.fillStyle = '#222'; for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; c.fillRect(w / 2 + Math.sin(a) * w * .38 - 4, w / 2 - Math.cos(a) * w * .38 - 10, 8, 20); }
    const hand = (a, len, wd) => { c.save(); c.translate(w / 2, w / 2); c.rotate(a); c.fillStyle = '#1b1b1b'; c.fillRect(-wd / 2, -len, wd, len + 12); c.restore(); };
    hand((h % 12 + m / 60) / 12 * Math.PI * 2, w * .22, 12); hand(m / 60 * Math.PI * 2, w * .34, 8);
  };
}
function noteTex(c, w, h) {
  c.fillStyle = '#fbf6e2'; c.fillRect(0, 0, w, h);
  c.strokeStyle = 'rgba(80,120,200,.25)'; c.lineWidth = 2; for (let y = 60; y < h; y += 40) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
  scrawl(c, 'You fell asleep', 26, 96, 36, '#1b2a6b', 2); scrawl(c, 'again.', 26, 146, 36, '#1b2a6b', 5); scrawl(c, '— R.', 150, 214, 40, '#1b2a6b', 7);
}
// CCTV feed: mode 0 = folding with eyes closed, 1 = stops, looks up at the camera and smiles
function cctv(mode, t, sec) {
  return (c, w, h) => {
    c.fillStyle = '#2b2e2c'; c.fillRect(0, 0, w, h);
    // floor + back wall of dryers in high-angle perspective
    c.fillStyle = '#3d413d'; c.fillRect(0, h * .42, w, h * .58);
    c.fillStyle = '#4a4e4a'; for (let i = 0; i < 7; i++) { c.fillRect(20 + i * 66, 30, 58, 52); c.fillRect(20 + i * 66, 88, 58, 52); }
    c.fillStyle = '#222'; for (let i = 0; i < 7; i++) for (const y of [56, 114]) { c.beginPath(); c.arc(49 + i * 66, y, 17, 0, 7); c.fill(); }
    // table
    c.fillStyle = '#6a6e68'; c.beginPath(); c.moveTo(110, 250); c.lineTo(370, 250); c.lineTo(400, 300); c.lineTo(80, 300); c.closePath(); c.fill();
    // stacks
    c.fillStyle = '#7f847c'; for (let i = 0; i < 5; i++) c.fillRect(120 + i * 26, 262 - Math.min(i, 3) * 3, 22, 14 + Math.min(i, 3) * 3);
    // figure behind table
    const fx = 250, look = mode ? smooth(clamp(t)) : 0;
    c.fillStyle = '#8a8070'; c.fillRect(fx - 34, 182, 68, 72); // body
    const sw = mode ? 0 : Math.sin(sec * 5) * 14;
    c.fillRect(fx - 54, 214 + sw * .4, 22, 46); c.fillRect(fx + 32, 214 - sw * .4, 22, 46); // arms
    const hy = lerp(150, 140, look);
    c.fillStyle = '#9c8f7e'; c.fillRect(fx - 28, hy, 56, 52); // head
    c.fillStyle = '#1a1a1a'; c.fillRect(fx - 30, hy - 6, 60, 16); // hair
    if (!mode || t < .45) { c.fillRect(fx - 18, hy + 26, 12, 3); c.fillRect(fx + 6, hy + 26, 12, 3); } // eyes closed
    else { c.fillStyle = '#eee'; c.beginPath(); c.arc(fx - 12, hy + 26, 4.5, 0, 7); c.arc(fx + 12, hy + 26, 4.5, 0, 7); c.fill(); }
    if (mode && t > .65) { c.strokeStyle = '#111'; c.lineWidth = 3; c.beginPath(); c.arc(fx, hy + 34, 14, .15 * Math.PI, .85 * Math.PI); c.stroke(); }
    // grain + scanlines
    const r = rng((sec * 30) | 0);
    for (let i = 0; i < 900; i++) { c.fillStyle = r() > .5 ? 'rgba(255,255,255,.08)' : 'rgba(0,0,0,.12)'; c.fillRect(r() * w, r() * h, 2, 2); }
    c.fillStyle = 'rgba(0,0,0,.18)'; for (let y = 0; y < h; y += 4) c.fillRect(0, y, w, 1);
    c.fillStyle = '#e8e8e8'; c.font = '600 20px "Liberation Mono", monospace';
    const tot = mode ? 99 * 60 + 39 * 60 + Math.floor(t * 50) : 72 * 60 + Math.floor(sec * 7) % 3000;
    const hh = 1, mm = mode ? 39 : 12 + ((sec * 3) | 0) % 20, ss = (Math.floor(sec * 7)) % 60;
    c.fillText(`CAM 2   0${hh}:${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`, 16, h - 18);
    c.fillStyle = '#e33'; c.beginPath(); c.arc(w - 26, 24, 7, 0, 7); c.fill(); c.fillStyle = '#e8e8e8'; c.fillText('REC', w - 80, 31);
    void tot;
  };
}

export function buildLaundromat() {
  const g = new THREE.Group(), ud = g.userData;
  const floorT = canvasTex(256, 256, (c, w, h) => { for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { c.fillStyle = (x + y) % 2 ? '#bfc4c2' : '#d9dcd8'; c.fillRect(x * 32, y * 32, 32, 32); } }, { repeat: [5, 4] });
  g.add(box(11, .1, 8, mat('#fff', { map: floorT, rough: .35, unique: true }), 0, -.05, -.5));
  const wall = mat('#cfe0dc'), trim = mat('#3c8a86', { rough: .5 });
  g.add(box(11, 3.4, .2, wall, 0, 1.7, -4.4)); g.add(box(11, .5, .22, trim, 0, .25, -4.38));
  for (const s of [-1, 1]) g.add(box(.2, 3.4, 8, wall, s * 5.4, 1.7, -.5));
  g.add(box(11, .15, 8, '#e6e8e4', 0, 3.45, -.5, { cast: false }));
  // front window to the night
  g.add(box(11, .8, .2, trim, 0, .4, 3.4)); g.add(box(11, .5, .2, wall, 0, 3.15, 3.4));
  const nightT = canvasTex(512, 256, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#04050c'); gr.addColorStop(1, '#111829'); c.fillStyle = gr; c.fillRect(0, 0, w, h); c.fillStyle = '#ffd08a'; c.fillRect(380, 150, 6, 60); c.fillStyle = 'rgba(255,210,140,.25)'; c.beginPath(); c.arc(383, 150, 30, 0, 7); c.fill(); });
  const out = new THREE.Mesh(new THREE.PlaneGeometry(14, 4), new THREE.MeshStandardMaterial({ map: nightT, emissive: '#fff', emissiveMap: nightT, emissiveIntensity: .7 })); out.position.set(0, 1.9, 5); out.rotation.y = Math.PI; g.add(out);
  // dryers: two stacked rows on the back wall, numbered 1..16
  const body = mat('#e9ebe8', { rough: .35, metal: .2 }), ring = mat('#9aa3a6', { metal: .8, rough: .25 }), glass = mat('#1c2328', { rough: .1, metal: .3 });
  ud.drums = [];
  let n = 1;
  for (const y of [1.95, .95]) for (let i = 0; i < 8; i++, n++) {
    const x = -3.85 + i * 1.1;
    g.add(box(1.0, .95, .8, body, x, y, -3.95));
    const r = cyl(.32, .06, ring, x, y - .05, -3.53, 24); r.rotation.x = Math.PI / 2; g.add(r);
    const gl = cyl(.26, .07, n === 7 ? mat('#ffb36a', { emissive: '#ff9a40', ei: .5, rough: .2, unique: true }) : glass, x, y - .05, -3.52, 24); gl.rotation.x = Math.PI / 2; g.add(gl);
    if (n === 7) ud.d7 = gl;
    const lt = canvasTex(64, 32, (c, w, h) => { c.fillStyle = '#20262a'; c.fillRect(0, 0, w, h); c.fillStyle = n === 7 ? '#ffcf6a' : '#d9e2e6'; c.font = '800 24px Inter'; c.textAlign = 'center'; c.fillText(String(n), w / 2, 25); });
    const lab = new THREE.Mesh(new THREE.PlaneGeometry(.26, .13), new THREE.MeshStandardMaterial({ map: lt, emissive: '#fff', emissiveMap: lt, emissiveIntensity: .35 })); lab.position.set(x + .3, y + .34, -3.545); g.add(lab);
  }
  ud.d7light = new THREE.PointLight('#ff9a40', 0, 2.5, 2); ud.d7light.position.set(-3.85 + 6 * 1.1, 1.9, -2.7); g.add(ud.d7light);
  // clock above the dryers
  ud.clockTex = canvasTex(256, 256, clockFace(10, 0));
  const clock = new THREE.Mesh(new THREE.CircleGeometry(.3, 40), new THREE.MeshStandardMaterial({ map: ud.clockTex, roughness: .5 })); clock.position.set(-.55, 2.86, -4.28); g.add(clock);
  ud.setClock = (h, m) => { const k = `${h}:${m}`; if (ud.clockK !== k) { ud.clockK = k; redraw(ud.clockTex, clockFace(h, m)); } };
  // folding table (top at y=.92), table spans z -1.65..-.75
  g.add(box(2.6, .07, .9, mat('#f2f0ea', { rough: .3 }), 0, .92, -1.2)); for (const x of [-1.2, 1.2]) for (const z of [-1.55, -.85]) g.add(cyl(.035, .9, mat('#9aa0a4', { metal: .8, rough: .3 }), x, .45, z));
  // folded stacks on the table
  ud.stacks = new THREE.Group(); g.add(ud.stacks);
  const cols = ['#4f6fa8', '#d9d4c8', '#a84f4f', '#3d3d44', '#8fa86f', '#e2b85a'];
  cols.forEach((c, i) => { for (let k = 0; k < 3 + (i % 3); k++) ud.stacks.add(box(.36, .06, .3, mat(c, { rough: .9 }), -.95 + i * .38, .985 + k * .062, -1.15 + (i % 2) * .05)); });
  // plastic chairs on the left wall
  for (const z of [-1.8, -.9, 0, .9]) { g.add(box(.5, .06, .5, mat('#e7a43a', { rough: .5 }), -4.95, .48, z)); g.add(box(.06, .5, .5, mat('#e7a43a', { rough: .5 }), -5.2, .75, z)); for (const dz of [-.2, .2]) g.add(cyl(.025, .46, mat('#888'), -4.95, .23, z + dz)); }
  // attendant counter + CCTV monitor on the right
  g.add(box(.8, 1.05, 2.2, mat('#3c8a86', { rough: .5 }), 4.4, .52, .4)); g.add(box(.9, .06, 2.3, mat('#efefe9', { rough: .3 }), 4.4, 1.08, .4));
  ud.mon = new THREE.Group(); ud.mon.position.set(4.35, 1.11, .5); g.add(ud.mon);
  ud.mon.add(box(.6, .44, .1, mat('#1c1d20', { rough: .5 }), 0, .32, 0)); ud.mon.add(box(.1, .12, .1, '#1c1d20', 0, .06, 0));
  ud.cctvTex = canvasTex(480, 360, cctv(0, 0, 0));
  ud.scr = new THREE.Mesh(new THREE.PlaneGeometry(.54, .4), new THREE.MeshStandardMaterial({ map: ud.cctvTex, emissive: '#fff', emissiveMap: ud.cctvTex, emissiveIntensity: .75 })); ud.scr.position.set(0, .32, .051); ud.mon.add(ud.scr);
  ud.setCCTV = (mode, t, sec) => { const k = `${mode}:${(t * 40) | 0}:${(sec * 10) | 0}`; if (ud.cctvK !== k) { ud.cctvK = k; redraw(ud.cctvTex, cctv(mode, t, sec)); } };
  // security camera in the corner
  const cam = new THREE.Group(); cam.position.set(-4.9, 3.1, -3.9); g.add(cam); cam.add(box(.12, .12, .12, '#d8d8d8', 0, .06, 0)); const cb = box(.18, .16, .34, '#e8e8e8', .08, -.08, .14); cb.rotation.set(-.4, .7, 0); cam.add(cb);
  ud.camLed = box(.03, .03, .02, glow('#ff3030', 2), .2, -.12, .29, { cast: false }); cam.add(ud.camLed);
  // mop (stands on its own) — group pivot at the floor
  ud.mop = new THREE.Group(); ud.mop.position.set(1.9, 0, .9); g.add(ud.mop);
  ud.mop.add(cyl(.025, 1.5, mat('#8a6a42'), 0, .85, 0)); const head = cyl(.13, .14, mat('#d8d2bd', { rough: 1 }), 0, .07, 0, 10); ud.mop.add(head);
  for (let i = 0; i < 10; i++) { const a = i / 10 * 7; ud.mop.add(box(.04, .12, .04, '#cfc8b0', Math.cos(a) * .12, .03, Math.sin(a) * .12)); }
  // lights: fluorescent panels kept dim to stay under the bloom
  for (const x of [-2.5, 0, 2.5]) for (const z of [-2.6, -.2]) g.add(box(1.3, .04, .3, glow('#eef6ff', .7), x, 3.36, z, { cast: false }));
  g.add(new THREE.HemisphereLight('#e8f2ff', '#5a5e5a', .9));
  const key = new THREE.DirectionalLight('#f3f8ff', 1.0); key.position.set(1.5, 6, 4); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); Object.assign(key.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7, near: 1, far: 20 }); g.add(key); g.add(key.target);
  for (const x of [-2.5, 2.5]) { const p = new THREE.PointLight('#eef4ff', 3, 7, 1.6); p.position.set(x, 3.0, -1.4); g.add(p); }
  return g;
}

const ep = {
  key: 'ep11', brand: 'GLITCH FILES', tag: 'GLITCH FILES · EP 11', title: 'DRYER 7', tint: [.98, 1.02, 1.0],
  speakers: { nia: { name: 'NIA', role: 'NARRATION', hi: '#9fe6d8' }, rudy: { name: 'RUDY', role: 'ATTENDANT', hi: '#ffcf5a', color: '#ffcf5a' } },
  init(E) {
    E.sets.laund = buildLaundromat();
    const C = E.cast;
    C.nia = new Char({ name: 'nia', skin: '#8d5a3b', hair: '#151010', hairStyle: 'curly', top: '#d9a441', pants: '#2e3550', shoes: '#f0f0f0' });
    C.rudy = new Char({ name: 'rudy', skin: '#e0b48f', hair: '#8a8a8a', hairStyle: 'flat', top: '#3f6e8c', pants: '#4a4a50', apron: '#2b3036', glasses: true });
    const P = E.props;
    P.note = new THREE.Mesh(new THREE.PlaneGeometry(.26, .2), new THREE.MeshStandardMaterial({ map: canvasTex(320, 246, noteTex), roughness: .9, side: THREE.DoubleSide }));
    P.note.rotation.x = -Math.PI / 2 + .02; P.note.rotation.z = .12; P.note.castShadow = true; E.scene.add(P.note);
    P.shirt = box(.36, .03, .3, mat('#d9d4c8', { rough: .9 })); E.scene.add(P.shirt);
  },
};

// ---------- staging ----------
const L = S => S.set.userData;
const MONR = -2.12;
const NIA = { x: 0.15, z: -2.05, ry: 0 };
const RUDY = { x: 1.95, z: -.55 }; RUDY.ry = Math.atan2(NIA.x - RUDY.x, NIA.z - RUDY.z);
const nia = (S, o = {}) => S.c.nia.pose({ ...NIA, t: S.t, head: [0, .35], expr: 'neutral', ...o });
const rudy = (S, o = {}) => S.c.rudy.pose({ ...RUDY, t: S.t, expr: 'neutral', ...o });
const base = (S, o = {}) => {
  const U = L(S); U.setClock(...(o.clock || [1, 40])); U.mop.visible = o.mop ?? true; U.mop.rotation.set(0, 0, 0);
  U.stacks.visible = o.stacks ?? true; U.mon.rotation.y = o.mon ?? MONR;
  U.setCCTV(o.cctv ?? 0, o.ct ?? 0, S.t); U.d7light.intensity = o.d7 ?? .6; U.camLed.visible = Math.sin(S.t * 4) > 0;
  const n = S.p.note; n.visible = o.note ?? true; n.position.set(.15, 1.205, -1.12);
  S.p.shirt.visible = false;
};
const face = (ch, dx, dz, dy = -.3, fov = 36) => ({ p: S => rel(S.c[ch].head, S.c[ch], dx, dy, dz), p2: S => rel(S.c[ch].head, S.c[ch], dx * .7, dy + .05, dz - .4), l: S => wp(S.c[ch].head, 0, .2, 0), fov, ap: .004 });
const WIDE = { p: [.2, 1.9, 3.0], p2: [.2, 1.85, 2.4], l: [0, 1.3, -2.2], fov: 46, ap: .0015 };
const MON = { p: [3.63, 1.45, .06], p2: [3.84, 1.44, .19], l: [4.33, 1.43, .49], fov: 38, ap: .006 };

ep.beats = [
  { spk: 'nia', text: 'I blinked in a laundromat at ten o\'clock at night. When my eyes opened again, the clock on the wall said one-forty.', flag: 'TUESDAY · 10:00 PM', hold: .2,
    shots: [
      { set: 'laund', w: 1, amb: 'shop', act: (S) => { base(S, { clock: [10, 0], stacks: false, note: false, mop: false, d7: 0 }); nia(S, { head: [0, .1] }); },
        cam: face('nia', .4, 2.7), fx: { fadeIn: .5 } },
      { set: 'laund', w: .8, act: (S, u) => { const late = u > .45; base(S, { clock: late ? [1, 40] : [10, 0], stacks: false, note: false, mop: false, d7: 0 }); },
        cam: { p: [-.55, 2.6, -2.9], p2: [-.55, 2.72, -3.3], l: [-.55, 2.86, -4.28], fov: 40, ap: .004 }, fx: { flash: [[.45, .12]], glitch: [[.42, .15, .8]] }, sfx: [[.45, 'glitch', .7]] },
      { set: 'laund', w: .9, act: (S) => { base(S, { stacks: false, note: false, mop: false }); nia(S, { head: [0, -.15], expr: 'shocked' }); },
        cam: face('nia', -.3, 2.2), sfx: [[.1, 'sting', .5]] },
    ] },
  { spk: 'nia', text: 'I was standing at the folding table. Every piece of my laundry was dry, folded and stacked. Perfectly. I do not fold like that.',
    shots: [
      { set: 'laund', w: 1.1, act: (S) => { base(S, { note: false, mop: false }); nia(S, { expr: 'worried', armL: [-.4, 0], armR: [-.4, 0] }); }, cam: WIDE },
      { set: 'laund', w: 1, act: (S) => { base(S, { note: false, mop: false }); nia(S, { expr: 'worried' }); },
        cam: { p: [-1.5, 1.7, .6], p2: [-1.1, 1.6, .3], l: [0, 1.25, -1.5], fov: 40, ap: .004 }, sfx: [[.2, 'paper', .3]] },
    ] },
  { spk: 'nia', text: 'On top of the pile was a note, in handwriting I didn\'t recognize. You fell asleep again. Signed, R.',
    shots: [
      { set: 'laund', w: 1, act: (S) => { base(S, { mop: false }); nia(S, { expr: 'worried', head: [0, .55] }); },
        cam: { p: [.16, 1.62, -.88], p2: [.16, 1.5, -.98], l: [.15, 1.2, -1.12], fov: 34, ap: .01 }, sfx: [[.15, 'paper', .5]] },
      { set: 'laund', w: .7, act: (S) => { base(S, { mop: false }); nia(S, { expr: 'scared', head: [0, .45] }); }, cam: face('nia', .25, 2.1) },
    ] },
  { spk: 'nia', text: 'Again. I had never been to this laundromat before tonight. And I don\'t know anyone whose name starts with R.',
    shots: [
      { set: 'laund', w: 1, act: (S, u) => { base(S, { mop: false }); nia(S, { expr: 'worried', head: [lerp(-.6, .6, smooth(u)), 0] }); },
        cam: { p: [-3.6, 1.6, 1.4], p2: [-3.0, 1.6, 1.0], l: [.1, 1.4, -2.0], fov: 38, ap: .002 } },
    ] },
  { spk: 'nia', text: 'That\'s when I noticed the mop. It was standing straight up in the middle of the floor. No bucket. Nothing holding it.',
    shots: [
      { set: 'laund', w: 1, act: (S) => { base(S); nia(S, { expr: 'scared', head: [.5, .25] }); }, cam: face('nia', -.35, 2.2) },
      { set: 'laund', w: 1.2, act: (S) => { base(S); const m = L(S).mop; m.rotation.z = Math.sin(S.t * 1.7) * .006; },
        cam: { p: [.5, 1.05, 3.1], p2: [.8, 1.0, 2.7], l: [1.9, .8, .9], fov: 44, ap: .004 }, fx: { hum: .7 }, sfx: [[.2, 'drone', .5]] },
    ] },
  { spk: 'nia', text: 'Then the attendant came out from the back room. His name tag said Rudy.',
    shots: [
      { set: 'laund', w: 1, act: (S, u) => { base(S); nia(S, { expr: 'scared', head: [.6, .2] }); const k = smooth(seg(u, 0, .85)); S.c.rudy.pose({ x: lerp(4.2, RUDY.x, k), z: lerp(-2.6, RUDY.z, k), ry: lerp(-.6, RUDY.ry, k), walk: k < 1 ? S.t : null, t: S.t, expr: 'neutral' }); },
        cam: WIDE, sfx: [[.1, 'doors', .4], [.4, 'step', .3], [.65, 'step', .3]] },
    ] },
  { spk: 'rudy', text: 'You\'re up. Good. You were folding for three hours, you know. Wouldn\'t stop. Wouldn\'t answer me.',
    shots: [
      { set: 'laund', w: 1, act: (S) => { base(S); nia(S, { expr: 'worried', head: [.7, .1] }); rudy(S, { expr: 'suspicious' }); }, cam: face('rudy', .3, 2.2) },
      { set: 'laund', w: .8, act: (S) => { base(S); nia(S, { expr: 'shocked', head: [.7, .1] }); rudy(S, { expr: 'neutral' }); }, cam: face('nia', .5, 2.2) },
    ] },
  { spk: 'nia', text: 'I told him that was impossible. So he walked to the counter and turned the security monitor around.',
    shots: [
      { set: 'laund', w: 1.2, act: (S, u) => { const k = smooth(seg(u, .3, .8)); base(S, { mon: lerp(-Math.PI / 2, MONR, k) }); nia(S, { expr: 'worried', head: [.7, .1] }); S.c.rudy.pose({ x: 3.8, z: 1.3, ry: 2.54, t: S.t, armR: [-1.2 * k, .3], expr: 'neutral' }); },
        cam: { p: [1.5, 1.75, -1.7], p2: [1.8, 1.7, -1.4], l: [4.1, 1.4, .5], fov: 40, ap: .003 }, sfx: [[.5, 'step', .3]] },
    ] },
  { spk: 'nia', text: 'And there I was, on the screen. Folding. Eyes closed. Shirt after shirt, without ever looking down.',
    shots: [
      { set: 'laund', w: 1.3, act: (S) => { base(S); }, cam: MON, fx: { hum: .6 } },
      { set: 'laund', w: .8, act: (S) => { base(S); nia(S, { expr: 'scared', head: [.9, .1] }); }, cam: face('nia', .5, 2.2) },
    ] },
  { spk: 'rudy', text: 'Watch this part.', hold: .4,
    shots: [{ set: 'laund', w: 1, act: (S) => { base(S); S.c.rudy.pose({ x: 3.8, z: 1.3, ry: -2.31, t: S.t, expr: 'suspicious' }); }, cam: face('rudy', -.2, 2.2) }] },
  { spk: 'nia', text: 'At one thirty-nine, the woman on the screen stopped folding. She turned. She looked straight up into the camera, and she smiled. I have never smiled like that in my life.', hold: 1.2, tail: .6,
    shots: [
      { set: 'laund', w: 1.7, act: (S, u) => { base(S, { cctv: 1, ct: seg(u, .05, .9) }); }, cam: { ...MON, fov: 32, fov2: 26 }, fx: { hum: 1.2, glitch: [[.92, .1, .7]] }, sfx: [[.6, 'drone', .6]] },
      { set: 'laund', w: .7, act: (S) => { base(S, { cctv: 1, ct: 1, d7: .7 + Math.sin(S.t * 30) * .25 }); }, cam: { p: [2.6, 1.8, -1.7], p2: [2.65, 1.83, -2.1], l: [2.75, 1.88, -3.52], fov: 40, ap: .004 }, fx: { glitch: [[.3, .4, 1.1]] }, sfx: [[.3, 'hit', .8]] },
      { set: 'laund', w: .8, act: (S) => { base(S, { cctv: 1, ct: 1 }); nia(S, { expr: 'shocked', head: [.9, -.1], noBlink: true }); }, cam: face('nia', .45, 2.0), fx: { glitch: [[.5, .4, 1.2]] }, sfx: [[.5, 'sting', .8]] },
    ] },
];
ep.end = { l1: 'LOST TIME...', l3: 'OR NOT HER AT ALL?', cta: 'Follow for Part 2 ↓', dur: 3.6 };
ep.upload = {
  title: 'I blinked at 10 PM and woke up at 1:40… with a note: "You fell asleep again" 🧺 #shorts',
  description: "One blink in a laundromat and three hours were gone. 🕙➡️🕐\nMy laundry was folded perfectly. A note on top said \"You fell asleep again. — R.\" I'd never been there before.\nThen the attendant showed me the security footage... 📹 Part 2 coming.\n\n#r-shortz #glitchfiles #glitchinthematrix #creepy #scarystories #losttime #laundromat #storytime #unexplained #animation #shorts #fyp",
  tags: 'r-shortz, glitchfiles, glitchinthematrix, creepy, scarystories, losttime, laundromat, storytime, unexplained, animation, shorts, fyp',
};
export default ep;
