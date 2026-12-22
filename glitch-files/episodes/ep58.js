// GLITCH FILES · EP 58 — "No Signal"
// A "the machines stopped seeing me" story of the kind r/Glitch_in_the_Matrix is known for, retold in our own words; names, store and details are ours.
import * as THREE from 'three';
import { Char, box, cyl, mat, glow, canvasTex, redraw, rrect, rng, smooth, lerp, seg, clamp, wp } from '../engine/lib.js';

// ---------- screens ----------
const K = { msg: null, items: 0 };      // self-checkout screen
const CC = { bagY: 0, bag: true, fig: 0, t: 0 }; // CCTV monitor
function drawKiosk(c, w, h) {
  c.fillStyle = '#c9d0d6'; c.fillRect(0, 0, w, h);
  c.fillStyle = '#1f6f4a'; c.fillRect(0, 0, w, 44); c.fillStyle = '#fff'; c.font = '700 22px Inter, Arial'; c.fillText('FRESHWAY  ·  Self Checkout', 14, 30);
  const names = ['Bananas', 'Oat milk', 'Coffee beans'];
  c.font = '500 19px Inter, Arial';
  for (let i = 0; i < K.items; i++) { c.fillStyle = '#222'; c.fillText(names[i], 20, 84 + i * 30); c.fillText(['$1.29', '$3.49', '$8.99'][i], w - 90, 84 + i * 30); }
  c.fillStyle = '#ccd2d8'; c.fillRect(14, 182, w - 28, 2);
  if (K.msg) { c.fillStyle = '#c8332b'; rrect(c, 14, 196, w - 28, 74, 10); c.fill(); c.fillStyle = '#fff'; c.font = '700 21px Inter, Arial'; c.fillText(K.msg[0], 28, 228); c.font = '500 17px Inter, Arial'; c.fillText(K.msg[1], 28, 254); }
}
function drawCCTV(c, w, h) {
  const r = rng((CC.t * 12) | 0);
  c.fillStyle = '#2b2f2e'; c.fillRect(0, 0, w, h);
  // floor in perspective
  c.strokeStyle = '#4a504d'; c.lineWidth = 2;
  for (let i = 0; i < 8; i++) { const y = 150 + i * i * 5.5; c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
  for (let i = -6; i <= 6; i++) { c.beginPath(); c.moveTo(w / 2 + i * 22, 150); c.lineTo(w / 2 + i * 90, h); c.stroke(); }
  c.fillStyle = '#3a3f3d'; c.fillRect(0, 0, w, 150);
  // the self-checkout and its scale
  c.fillStyle = '#5c625f'; c.fillRect(250, 150, 80, 110); c.fillStyle = '#8a918d'; c.fillRect(256, 126, 68, 30);
  c.fillStyle = '#6a706d'; c.fillRect(185, 200, 62, 14);
  // the bag: white, with nobody holding it
  if (CC.bag) { const by = 166 - CC.bagY; c.fillStyle = '#d8dcd8'; c.fillRect(195, by, 42, 36); c.fillStyle = '#b8bcb8'; c.fillRect(205, by - 10, 22, 10); }
  // the figure that stands where I am
  if (CC.fig > 0) {
    c.globalAlpha = CC.fig; c.fillStyle = '#0c0d0d';
    c.fillRect(150, 40, 46, 190); c.fillRect(140, 70, 66, 90); c.fillRect(156, 8, 34, 38);
    c.fillStyle = '#d8dcd8'; c.fillRect(162, 20, 6, 5); c.fillRect(178, 20, 6, 5);
    c.globalAlpha = 1;
  }
  // grain, scanlines, overlay text
  for (let i = 0; i < 900; i++) { c.fillStyle = `rgba(255,255,255,${r() * .12})`; c.fillRect(r() * w, r() * h, 2, 2); }
  c.fillStyle = 'rgba(0,0,0,.18)'; for (let y = 0; y < h; y += 4) c.fillRect(0, y, w, 2);
  c.fillStyle = '#e8ece8'; c.font = '600 16px monospace'; c.fillText('CAM 02  SELF CHECKOUT', 10, 22);
  const s = 9 * 60 + 14 + Math.floor(CC.t); c.fillText(`07:${String(Math.floor(s / 60) % 60).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`, w - 96, h - 12);
  c.fillStyle = '#e03a32'; c.beginPath(); c.arc(w - 20, 17, 6, 0, 7); c.fill();
}

const DOOR_W = 1.0;
function buildStore() {
  const g = new THREE.Group(), ud = g.userData, H = 3.3;
  const tileT = canvasTex(256, 256, (c, w, h) => { for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { c.fillStyle = (x + y) % 2 ? '#e6e4de' : '#d6d4cc'; c.fillRect(x * 64, y * 64, 64, 64); } }, { repeat: [4, 4] });
  g.add(box(8, .1, 8, mat('#fff', { map: tileT, rough: .3, unique: true }), 0, -.05, -4, { cast: false }));
  g.add(box(8, .1, 8, mat('#eceee9'), 0, H + .05, -4, { cast: false }));
  const wall = mat('#cfd8d2', { rough: .9 });
  g.add(box(.12, H, 8, wall, -4, H / 2, -4)); g.add(box(.12, H, 8, wall, 4, H / 2, -4)); g.add(box(8, H, .12, wall, 0, H / 2, -8));
  // front: glass wall with a sliding door pair in the middle (x -1..1)
  const glass = () => new THREE.MeshStandardMaterial({ color: '#bcd4dc', transparent: true, opacity: .22, roughness: .05, metalness: .2 });
  const frame = mat('#7c8488', { metal: .6, rough: .35 });
  for (const s of [-1, 1]) { const m = new THREE.Mesh(new THREE.BoxGeometry(3, 2.5, .04), glass()); m.position.set(s * 2.5, 1.25, 0); g.add(m); g.add(box(.08, 2.5, .1, frame, s * 1.04, 1.25, 0)); g.add(box(.08, 2.5, .1, frame, s * 3.96, 1.25, 0)); }
  g.add(box(8, H - 2.5, .14, wall, 0, 2.5 + (H - 2.5) / 2, 0)); g.add(box(8, .08, .14, frame, 0, 2.5, 0));
  ud.doors = [-1, 1].map(s => { const d = new THREE.Group(); g.add(d); const p = new THREE.Mesh(new THREE.BoxGeometry(DOOR_W, 2.42, .04), glass()); p.position.y = 1.21; d.add(p); d.add(box(DOOR_W, .06, .06, frame, 0, .03, 0)); d.add(box(.06, 2.42, .06, frame, -s * DOOR_W / 2, 1.21, 0)); d.position.set(s * DOOR_W / 2, 0, .1); d.userData.s = s; return d; });
  ud.setDoors = k => ud.doors.forEach(d => { d.position.x = d.userData.s * (DOOR_W / 2 + k * .95); });
  // motion sensor above the door, LED off unless it sees something
  g.add(box(.36, .1, .14, mat('#30343a'), 0, 2.62, .14));
  ud.led = new THREE.Mesh(new THREE.SphereGeometry(.022, 8, 6), new THREE.MeshStandardMaterial({ color: '#3a1010', emissive: '#ff2a1a', emissiveIntensity: 0 })); ud.led.position.set(.12, 2.58, .22); g.add(ud.led);
  ud.setLed = on => { ud.led.material.emissiveIntensity = on ? 3 : 0; };
  // entrance mats
  g.add(box(2.2, .02, 1.2, mat('#2a2c30', { rough: 1 }), 0, .01, -.8, { cast: false })); g.add(box(2.2, .02, 1.2, mat('#2a2c30', { rough: 1 }), 0, .01, .8, { cast: false }));
  // outside: sidewalk, parking lot, morning sky
  g.add(box(30, .1, 4, mat('#a8aaa6', { rough: .9 }), 0, -.06, 2.2, { cast: false })); g.add(box(40, .1, 30, mat('#3a3c40', { rough: .9 }), 0, -.12, 19, { cast: false }));
  for (let i = -5; i <= 5; i++) g.add(box(.1, .01, 4, mat('#e8e8e0'), i * 2.8, -.06, 8, { cast: false }));
  g.add(new THREE.Mesh(new THREE.SphereGeometry(120, 24, 16), new THREE.MeshBasicMaterial({ map: canvasTex(64, 512, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#5a7aa8'); gr.addColorStop(.45, '#c8d4e4'); gr.addColorStop(.52, '#f0d8c0'); gr.addColorStop(1, '#3a3c40'); c.fillStyle = gr; c.fillRect(0, 0, w, h); }), side: THREE.BackSide, fog: false })));
  // shelves at the back
  const r = rng(58), cols = ['#e74c3c', '#f1c40f', '#ecf0f1', '#3498db', '#2ecc71', '#e67e22'];
  for (const x of [-2.4, 0, 2.4]) { g.add(box(2, 1.9, .5, mat('#8a9096'), x, .95, -7.4)); for (let s = 0; s < 4; s++) for (let i = 0; i < 7; i++) g.add(box(.22, .3, .3, mat(cols[(r() * 6) | 0]), x - .8 + i * .27, .32 + s * .44, -7.1)); }
  // self-checkout (customer stands on its +z side) and its bagging scale on the left
  const K0 = ud.K = { x: 2.0, z: -3.2, top: 1.0 };
  g.add(box(.7, K0.top, .5, mat('#3a3f46', { rough: .5 }), K0.x, K0.top / 2, K0.z));
  g.add(box(.5, .02, .36, mat('#222', { metal: .3, rough: .2 }), K0.x, K0.top + .01, K0.z + .02));
  ud.scanGlow = box(.36, .004, .2, glow('#ff3a2a', .6), K0.x, K0.top + .022, K0.z + .02); g.add(ud.scanGlow);
  const stand = new THREE.Group(); stand.position.set(K0.x, K0.top, K0.z - .2); g.add(stand); stand.add(box(.06, .5, .06, mat('#2a2e34'), 0, .25, 0));
  const kt = ud.kioskTex = canvasTex(400, 300, drawKiosk);
  const ks = new THREE.Mesh(new THREE.PlaneGeometry(.5, .375), new THREE.MeshStandardMaterial({ map: kt, emissive: '#fff', emissiveMap: kt, emissiveIntensity: .18 })); ks.position.set(0, .62, .04); stand.add(ks); stand.add(box(.54, .41, .04, mat('#1a1c20'), 0, .62, .01)); ud.kioskScreen = ks;
  ud.scale = { x: K0.x - .75, z: K0.z, top: .85 };
  g.add(box(.6, ud.scale.top - .04, .45, mat('#3a3f46', { rough: .5 }), ud.scale.x, (ud.scale.top - .04) / 2, ud.scale.z)); g.add(box(.56, .04, .42, mat('#9aa0a6', { metal: .6, rough: .3 }), ud.scale.x, ud.scale.top - .02, ud.scale.z));
  ud.readTex = canvasTex(128, 48, (c, w, h) => { c.fillStyle = '#0a140c'; c.fillRect(0, 0, w, h); c.fillStyle = '#6aff8a'; c.font = '700 30px monospace'; c.fillText('0.00', 10, 36); c.font = '600 14px monospace'; c.fillText('lb', 96, 36); });
  { const rd = new THREE.Mesh(new THREE.PlaneGeometry(.16, .06), new THREE.MeshStandardMaterial({ map: ud.readTex, emissive: '#fff', emissiveMap: ud.readTex, emissiveIntensity: .6 })); rd.position.set(ud.scale.x, ud.scale.top - .14, ud.scale.z + .226); g.add(rd); }
  // CCTV camera in the corner and the public monitor on the left wall
  g.add(box(.14, .12, .28, mat('#e8e8e4'), 3.5, 3.0, -6.8));
  const mt = ud.cctvTex = canvasTex(400, 300, drawCCTV);
  const mon = new THREE.Group(); mon.position.set(-3.9, 2.25, -2.4); mon.rotation.y = Math.PI / 2; g.add(mon);
  mon.add(box(.95, .72, .08, mat('#111215'), 0, 0, 0));
  ud.monitor = new THREE.Mesh(new THREE.PlaneGeometry(.86, .645), new THREE.MeshStandardMaterial({ map: mt, emissive: '#fff', emissiveMap: mt, emissiveIntensity: .5 })); ud.monitor.position.z = .045; mon.add(ud.monitor);
  ud.monGroup = mon;
  // lights
  g.add(new THREE.HemisphereLight('#f0f6ff', '#5a5a54', .85));
  for (const [x, z] of [[-2, -2], [2, -2], [-2, -5.5], [2, -5.5]]) { g.add(box(.3, .04, 1.6, glow('#f2f7ff', .5), x, H - .03, z, { cast: false })); const p = new THREE.PointLight('#eef4ff', 3.2, 8, 1.6); p.position.set(x, H - .3, z); g.add(p); }
  const sun = new THREE.DirectionalLight('#ffe8d0', 1.2); sun.position.set(-6, 8, 12); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: 1, far: 40 }); g.add(sun);
  return g;
}

const ep = {
  key: 'ep58', brand: 'GLITCH FILES', tag: 'GLITCH FILES · EP 58', title: 'NO SIGNAL', tint: [1.0, 1.01, 1.02],
  speakers: { theo: { name: 'THEO', role: 'NARRATION', hi: '#ffd27a' } },
  init(E) {
    E.sets.store = buildStore();
    E.cast.theo = new Char({ name: 'theo', skin: '#b5835e', hair: '#2a1a10', hairStyle: 'short', top: '#4a5a3a', coat: '#4a5a3a', pants: '#2a2e38', shoes: '#3a2a20' });
    E.cast.ana = new Char({ name: 'ana', skin: '#e2b896', hair: '#b8863a', hairStyle: 'bun', top: '#b84a5a', pants: '#30343e', shoes: '#eee' });
    const P = E.props;
    P.bag = new THREE.Group(); P.bag.add(box(.3, .34, .18, mat('#f2f2ee', { rough: .9 }), 0, 0, 0)); for (const s of [-1, 1]) P.bag.add(box(.03, .1, .02, mat('#f2f2ee'), s * .08, .21, 0)); E.scene.add(P.bag);
    P.item = box(.1, .16, .07, mat('#7a4a2a', { rough: .6 }), 0, 0, 0); E.scene.add(P.item);
  },
};

// ---------- staging ----------
const BAG_H = .17;
const store = (S, o = {}) => {
  const ud = S.set.userData;
  ud.setDoors(o.doors || 0); ud.setLed(!!o.led);
  Object.assign(K, { msg: null, items: 0 }, o.k || {}); redraw(ud.kioskTex, drawKiosk);
  Object.assign(CC, { bagY: 0, bag: true, fig: 0 }, o.cc || {}, { t: S.t }); redraw(ud.cctvTex, drawCCTV);
  ud.scanGlow.material.emissiveIntensity = o.scan ? 2 : .6;
  S.c.ana.root.visible = false; S.p.item.visible = false;
  // the bag rests on the scale unless someone is holding it
  const sc = ud.scale; S.p.bag.position.set(sc.x, sc.top + BAG_H, sc.z); S.p.bag.rotation.set(0, .2, 0); S.p.bag.visible = o.bag !== false;
};
// o: x,z,ry, walk, wave 0..1, scan (hand over the scanner) , lift 0..1 (bag in his hand), head, expr
const theo = (S, o = {}) => {
  const C = S.c.theo, ud = S.set.userData;
  const base = { x: o.x ?? 2.0, z: o.z ?? -2.45, ry: o.ry ?? Math.PI, t: S.t, walk: o.walk ? S.t : undefined, expr: o.expr || 'neutral', head: o.head || [0, .1], noBlink: !!o.stare, lean: o.lean || 0 };
  let armR = o.armR, armL = o.armL;
  if (o.wave) { const w = Math.sin(S.t * 9); armR = [-2.6 + w * .25 * o.wave, -.3 - w * .2]; armL = [-2.4 - w * .25 * o.wave, .3 + w * .2]; }
  if (o.scan != null) {
    // hand passes just above the scanner glass: solve the arm angle from the shoulder height
    C.pose({ ...base, armR: [-1, -.2] }); const sy = C.shoulder('R')[1];
    const a = Math.acos(clamp((sy - (ud.K.top + .16)) / .64, -1, 1)) + Math.sin(o.scan * Math.PI * 2) * .06;
    armR = [-a, -.22];
  }
  C.pose({ ...base, armR, armL });
  if (o.scan != null) { const g = C.grip('R', .05); S.p.item.visible = true; S.p.item.position.set(g[0], Math.max(g[1], ud.K.top + .02 + .08), g[2]); S.p.item.rotation.set(0, .3, 0); }
};
// the reach that puts his right hand on the bag handles as it rests on the scale (he stands beside the scale)
const LIFT = { x: 1.62, z: -2.45 }; // right hand (world x = x - .37) lines up with the scale
const lift = (S, k) => {
  const C = S.c.theo, ud = S.set.userData, sc = ud.scale;
  const base = { x: LIFT.x, z: LIFT.z, ry: Math.PI, t: S.t, head: [0, .55 - k * .35], expr: k > .3 ? 'scared' : 'worried' };
  C.pose({ ...base, armR: [-1.3, -.05] }); const sy = C.shoulder('R')[1];
  const a0 = Math.acos(clamp((sy - (sc.top + 2 * BAG_H + .12)) / .64, -1, 1));
  C.pose({ ...base, armR: [-a0, -.05] }); const g0 = C.grip('R', .02);
  C.pose({ ...base, armR: [-(a0 + k * .55), -.05] }); const g = C.grip('R', .02);
  S.p.bag.position.set(sc.x + g[0] - g0[0], sc.top + BAG_H + g[1] - g0[1], sc.z + g[2] - g0[2]);
};
const ana = (S, z) => { const C = S.c.ana; C.pose({ x: .35, z, ry: Math.PI, walk: S.t, t: S.t, expr: 'neutral', head: [0, .05] }); };
const thead = (S, dy = .25) => wp(S.c.theo.head, 0, dy, 0);
const MON = { p: [-2.3, 2.1, -2.4], p2: [-2.5, 2.15, -2.4], l: [-3.9, 2.25, -2.4], fov: 50, ap: .002 };
const KSCREEN = { p: [2.0, 1.88, -2.68], p2: [2.0, 1.85, -2.78], l: [2.0, 1.6, -3.36], fov: 58, ap: .004 };
const SCALE = { p: [.3, 1.55, -1.9], p2: [.4, 1.5, -2.0], l: [1.25, .95, -3.1], fov: 36, ap: .004 };
const KIOSK = { p: [.55, 1.75, -1.9], p2: [.65, 1.7, -2.0], l: [1.8, 1.15, -2.95], fov: 44, ap: .002 };
const TFACE = { p: [.75, 1.85, -3.75], p2: [.8, 1.82, -3.6], l: thead, fov: 40, ap: .004 };

ep.beats = [
  { spk: 'theo', text: 'Monday, seven in the morning. I stopped at the grocery store on my way to work. I walked up to the front doors, and they didn\'t open.', flag: 'MONDAY · 7:04 AM', hold: .5,
    shots: [
      { set: 'store', w: 1.2, amb: 'road', act: (S, u) => { store(S); theo(S, { x: -.3, z: lerp(5, 1.0, smooth(seg(u, 0, .8))), walk: u < .8 }); }, cam: { p: [3.4, 1.9, 6.5], p2: [3.0, 1.8, 5.6], l: [-.3, 1.2, 1.2], fov: 46, ap: .0015 }, fx: { fadeIn: .5 }, sfx: [[.15, 'step', .2], [.35, 'step', .2], [.55, 'step', .2], [.75, 'step', .2]] },
      { set: 'store', w: 1, act: (S) => { store(S); theo(S, { x: -.55, z: 1.0, head: [0, -.05], expr: 'suspicious' }); }, cam: { p: [-.75, 1.75, -1.9], p2: [-.7, 1.72, -1.7], l: S => thead(S, .2), fov: 40, ap: .003 } },
      { set: 'store', w: .9, act: (S) => { store(S); theo(S, { x: -.3, z: 1.0, head: [0, -.5] }); }, cam: { p: [1.1, 1.25, 1.6], p2: [1.0, 1.3, 1.45], l: [.06, 2.6, .14], fov: 40, ap: .004 } },
    ] },
  { spk: 'theo', text: 'I stepped back and waved my arms at the sensor. Nothing. Then a woman walked up behind me, and the doors slid right open for her.', hold: .6,
    shots: [
      { set: 'store', w: 1.2, act: (S, u) => { store(S); theo(S, { x: -.3, z: 1.0 + .5 * smooth(seg(u, 0, .2)), wave: smooth(seg(u, .2, .35)), head: [0, -.4], expr: 'worried' }); }, cam: { p: [-2.6, 1.6, 4.2], p2: [-2.3, 1.55, 3.9], l: [-.2, 1.7, .8], fov: 46, ap: .002 } },
      { set: 'store', w: 1.3, act: (S, u) => { const z = lerp(5, -1.5, u); const near = z < 2.6; const k = smooth(clamp((2.6 - z) / .9)); store(S, { doors: near ? k : 0, led: near }); theo(S, { x: -.3, z: 1.5, head: [.5 * smooth(seg(u, 0, .4)), .0], expr: 'suspicious' }); S.c.ana.root.visible = true; ana(S, z); }, cam: { p: [2.6, 1.7, 4.6], p2: [2.2, 1.65, 4.2], l: [0, 1.2, .5], fov: 50, ap: .0015 }, sfx: [[.45, 'doors', .5]] },
      { set: 'store', w: .9, act: (S, u) => { store(S, { doors: 1 - smooth(seg(u, .55, 1)) }); theo(S, { x: -.3, z: lerp(.9, -1.0, smooth(seg(u, 0, .6))), walk: u < .6, head: [0, .05], expr: 'worried' }); }, cam: { p: [-.9, 1.75, -3.6], p2: [-.8, 1.72, -3.3], l: [-.3, 1.3, 0], fov: 46, ap: .002 } },
    ] },
  { spk: 'theo', text: 'At self checkout, every item beeped. But the screen kept saying, please place item in the bagging area. My bag was sitting right on the scale. It read zero.', hold: .6,
    shots: [
      { set: 'store', w: 1.2, act: (S, u) => { store(S, { k: { items: 1 + ((u * 2.2) | 0) }, scan: (u * 3) % 1 < .3 }); theo(S, { scan: u * 3, head: [0, .55] }); }, cam: KIOSK, sfx: [[.1, 'tick', .5], [.43, 'tick', .5], [.76, 'tick', .5]] },
      { set: 'store', w: 1.1, act: (S, u) => { store(S, { k: { items: 3, msg: u > .2 ? ['Please place item', 'in the bagging area'] : null } }); theo(S, { z: -2.15, head: [0, .45], expr: 'suspicious' }); }, cam: KSCREEN, sfx: [[.2, 'error', .4]] },
      { set: 'store', w: 1, act: (S) => { store(S, { k: { items: 3, msg: ['Please place item', 'in the bagging area'] } }); theo(S, { head: [.5, .55], expr: 'worried' }); }, cam: SCALE, sfx: [[.5, 'error', .35]] },
    ] },
  { spk: 'theo', text: 'Then I saw the security monitor by the door. Camera two. Self checkout. My bag was on the screen, but I wasn\'t. Nobody was standing there at all.', hold: .7,
    shots: [
      { set: 'store', w: 1, act: (S, u) => { store(S, { k: { items: 3, msg: ['Please place item', 'in the bagging area'] } }); theo(S, { head: [lerp(0, 1.0, smooth(seg(u, .1, .6))), lerp(.4, -.2, smooth(seg(u, .1, .6)))], expr: 'suspicious' }); }, cam: TFACE },
      { set: 'store', w: 1.4, act: (S) => { store(S); }, cam: MON, fx: { hum: .3 } },
      { set: 'store', w: .9, act: (S) => { store(S); theo(S, { head: [1.0, -.2], expr: 'scared', stare: true }); }, cam: { p: [.6, 1.8, -3.1], p2: [.5, 1.78, -3.0], l: S => thead(S, .2), fov: 40, ap: .003 } },
    ] },
  { spk: 'theo', text: 'I picked the bag up. On the monitor, it rose off the scale by itself. No hand. No me. I went straight for the doors. They stayed shut.', hold: .7,
    shots: [
      { set: 'store', w: 1, act: (S, u) => { store(S); lift(S, smooth(seg(u, .2, .75))); }, cam: { p: [.2, 1.45, -1.9], p2: [.3, 1.45, -2.0], l: [1.3, 1.15, -3.05], fov: 44, ap: .003 } },
      { set: 'store', w: 1.2, act: (S, u) => { store(S, { cc: { bagY: 70 * smooth(seg(u, .1, .6)) } }); }, cam: MON, fx: { hum: .5 } },
      { set: 'store', w: 1.1, act: (S, u) => { store(S, { bag: false }); theo(S, { x: -.55, z: lerp(-2.6, -.7, smooth(seg(u, 0, .6))), ry: 0, walk: u < .6, head: [0, .0], expr: 'scared', armR: [-.2, .05] }); }, cam: { p: [-.6, 1.75, 2.6], p2: [-.6, 1.7, 2.3], l: [-.55, 1.3, -1.0], fov: 42, ap: .002 }, sfx: [[.2, 'step', .25], [.4, 'step', .25]] },
    ] },
  { spk: 'theo', text: 'Then the doors slid open on their own. No one there. I looked back at the monitor. Someone was standing at the checkout, right where I had been. Looking up. Into the camera.', hold: 1.6, tail: .6,
    shots: [
      { set: 'store', w: 1.1, act: (S, u) => { store(S, { bag: false, doors: smooth(seg(u, .3, .7)), led: u > .25 }); theo(S, { x: -.55, z: -.7, ry: 0, head: [0, .05], expr: 'shocked', stare: true, lean: -.08 }); }, cam: { p: [.9, 1.6, -2.7], p2: [.8, 1.58, -2.45], l: [-.2, 1.3, .3], fov: 50, ap: .002 }, sfx: [[.3, 'doors', .55]], fx: { hum: .5 } },
      { set: 'store', w: 1.3, act: (S, u) => { store(S, { bag: false, doors: 1, led: true, cc: { bag: false, fig: smooth(seg(u, .2, .55)) } }); }, cam: { ...MON, p2: [-2.85, 2.2, -2.4] }, fx: { hum: .9, glitch: [[.25, .2, .5]] }, sfx: [[.3, 'riser', .5]] },
      { set: 'store', w: 1.1, act: (S) => { store(S, { bag: false, doors: 1, led: true }); theo(S, { x: -.55, z: -.7, ry: -.9, head: [-.4, -.15], expr: 'shocked', stare: true }); }, cam: { p: [-2.3, 1.7, -1.9], p2: [-2.15, 1.68, -1.75], l: S => thead(S, .2), fov: 40, ap: .004 }, fx: { glitch: [[.5, .35, 1.0]] }, sfx: [[.5, 'sting', .6]] },
    ] },
];
ep.end = { l1: "MACHINES CAN'T SEE ME...", l3: 'THEY SAW SOMETHING ELSE', cta: 'Follow for Part 2 ↓', dur: 4.0 };
ep.upload = {
  title: 'Automatic doors stopped seeing me… then the cameras did 😨 #shorts',
  description: "One morning the store's automatic doors wouldn't open for me. The self-checkout scale read zero with my bag on it. On the security monitor, my bag was floating with nobody holding it.\nThen the doors opened for no one… and the camera showed someone standing where I was. Part 2 coming.\n\n#r-shortz #glitchfiles #glitchinthematrix #creepy #scarystories #storytime #unexplained #paranormal #shorts",
  tags: 'r-shortz, glitchfiles, glitchinthematrix, creepy, scarystories, storytime, unexplained, paranormal, grocery, animation, shorts, fyp',
};
export default ep;
