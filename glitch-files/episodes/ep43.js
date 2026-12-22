// GLITCH FILES · EP 43 — "Route Zero"
// A "a bus that isn't on any schedule stopped for me" story of the kind r/Glitch_in_the_Matrix is known for, retold in our own words; names, places and details are ours.
import * as THREE from 'three';
import { Char, box, cyl, mat, glow, canvasTex, redraw, speckle, smooth, lerp, seg, rng, wp } from '../engine/lib.js';

// ---------- the timetable ----------
const ttDraw = (extra) => (c, w, h) => {
  c.fillStyle = '#cfcbc0'; c.fillRect(0, 0, w, h);
  c.fillStyle = '#1a4a8a'; c.fillRect(0, 0, w, 120); c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = '900 52px Inter'; c.fillText('ELM & 9TH', w / 2, 62); c.font = '700 26px Inter'; c.fillText('STOP 3108 · WEEKNIGHTS', w / 2, 100);
  c.textAlign = 'left'; c.fillStyle = '#1a1d20';
  const rows = [['52', 'DOWNTOWN', '10:40 PM'], ['52', 'DOWNTOWN', '11:10 PM'], ['52', 'DOWNTOWN', '11:40 PM'], ['17', 'HARBOR', '11:55 PM'], ['52', 'DOWNTOWN', '12:10 AM']];
  rows.forEach(([r, d, t], i) => { const y = 200 + i * 86; c.fillStyle = '#1a4a8a'; c.fillRect(40, y - 44, 90, 60); c.fillStyle = '#fff'; c.font = '900 40px Inter'; c.textAlign = 'center'; c.fillText(r, 85, y); c.textAlign = 'left'; c.fillStyle = '#1a1d20'; c.font = '700 26px Inter'; c.fillText(d, 150, y); c.textAlign = 'right'; c.fillText(t, w - 40, y); c.textAlign = 'left'; c.fillStyle = '#c8c4bc'; c.fillRect(40, y + 28, w - 80, 3); });
  if (extra) { const y = 200 + 5 * 86; c.fillStyle = '#111'; c.fillRect(40, y - 44, 90, 60); c.fillStyle = '#fff'; c.font = '900 40px Inter'; c.textAlign = 'center'; c.fillText('0', 85, y); c.textAlign = 'left'; c.fillStyle = '#1a1d20'; c.font = '800 26px Inter'; c.fillText('MARGO', 150, y); c.textAlign = 'right'; c.fillText('DEC 24 · 11:52 PM', w - 40, y); }
  c.textAlign = 'center'; c.fillStyle = '#6a6e74'; c.font = '600 22px Inter'; c.fillText('Times are approximate. Have a safe ride.', w / 2, h - 40);
};
function buildInsert() {
  const g = new THREE.Group(); const t = canvasTex(540, 960, ttDraw(true)); g.userData.tex = t;
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(.9, 1.6), new THREE.MeshBasicMaterial({ map: t })); scr.position.set(0, 100, 0); g.add(scr);
  g.add(new THREE.AmbientLight('#ffffff', 1)); return g;
}
const INS = { p: [0, 100, 1.75], p2: [0, 99.97, 1.55], l: [0, 100, 0], l2: [0, 99.97, 0], fov: 56, ap: .0005 };
const ZOOM = (x, y, z = .95) => ({ p: [x, 100 + y, z], p2: [x, 100 + y, z - .12], l: [x, 100 + y, 0], fov: 56, ap: .0005 });

// ---------- a hollow city bus, front at +x, door on the +z side ----------
function buildBus() {
  const b = new THREE.Group(), ud = b.userData, L = 10, W = 2.5, H = 2.7, y0 = .35;
  const body = mat('#e6e2d6', { rough: .5 }), stripe = mat('#2a6a9a', { rough: .5 }), win = glow('#ffe9c0', .55);
  b.add(box(L, .12, W, mat('#3a3a3e'), 0, y0, 0)); b.add(box(L, .12, W, body, 0, y0 + H, 0));
  // left side (-z) full, right side (+z) with the front door gap x 3.4..4.5
  const side = (z, x0, x1) => { const m = (x0 + x1) / 2, l = x1 - x0; b.add(box(l, H, .08, body, m, y0 + H / 2, z)); b.add(box(l + .01, .25, .09, stripe, m, y0 + .9, z)); const w = new THREE.Mesh(new THREE.PlaneGeometry(l - .3, .9), win); w.position.set(m, y0 + 1.85, z + Math.sign(z) * .05); if (z < 0) w.rotation.y = Math.PI; b.add(w); };
  side(-W / 2, -L / 2, L / 2); side(W / 2, -L / 2, 3.4); side(W / 2, 4.5, L / 2);
  b.add(box(1.1, H - 2.3, .08, body, 3.95, y0 + 2.3 + (H - 2.3) / 2, W / 2));
  b.add(box(.08, H, W, body, -L / 2, y0 + H / 2, 0));
  b.add(box(.08, 1.1, W, body, L / 2, y0 + .55, 0)); b.add(box(.08, .45, W, body, L / 2, y0 + H - .22, 0));
  const ws = new THREE.Mesh(new THREE.PlaneGeometry(W - .2, 1.15), new THREE.MeshStandardMaterial({ color: '#203040', transparent: true, opacity: .35, roughness: .05 })); ws.position.set(L / 2 + .01, y0 + 1.7, 0); ws.rotation.y = Math.PI / 2; b.add(ws);
  // destination display
  ud.dispTex = canvasTex(256, 64, () => {});
  ud.setDisplay = txt => { if (ud.dispK === txt) return; ud.dispK = txt; redraw(ud.dispTex, (c, w, h) => { c.fillStyle = '#100800'; c.fillRect(0, 0, w, h); c.fillStyle = '#ffa020'; c.shadowColor = '#ffa020'; c.shadowBlur = 10; c.font = '900 48px monospace'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, w / 2, h / 2 + 3); }); };
  const dm = new THREE.MeshStandardMaterial({ map: ud.dispTex, emissive: '#fff', emissiveMap: ud.dispTex, emissiveIntensity: 1.4 });
  const d1 = new THREE.Mesh(new THREE.PlaneGeometry(1.8, .4), dm); d1.position.set(L / 2 + .05, y0 + H - .22, 0); d1.rotation.y = Math.PI / 2; b.add(d1);
  const d2 = new THREE.Mesh(new THREE.PlaneGeometry(1.2, .27), dm); d2.position.set(2.6, y0 + H - .2, W / 2 + .06); b.add(d2);
  // door leaves
  const dg = new THREE.MeshStandardMaterial({ color: '#2a3a48', transparent: true, opacity: .55, roughness: .1 });
  ud.doorA = box(.55, 2.2, .05, dg, 3.68, y0 + 1.15, W / 2 - .02); ud.doorB = box(.55, 2.2, .05, dg, 4.22, y0 + 1.15, W / 2 - .02); b.add(ud.doorA); b.add(ud.doorB);
  ud.setDoor = k => { ud.doorA.position.x = 3.68 - k * .45; ud.doorB.position.x = 4.22 + k * .45; ud.doorA.position.z = ud.doorB.position.z = W / 2 - .02 - k * .2; };
  // wheels, headlights, seats, driver seat, interior light
  for (const x of [-3.2, 3.2]) for (const z of [-1.2, 1.2]) { const wh = cyl(.45, .3, mat('#141414'), x, .45, z, 14); wh.rotation.x = Math.PI / 2; b.add(wh); }
  ud.heads = []; for (const z of [-.85, .85]) { const hl = box(.06, .18, .32, glow('#fff6d8', 3), L / 2 + .05, y0 + .7, z, { cast: false }); b.add(hl); ud.heads.push(hl); }
  const seatM = mat('#5a2a3a', { rough: .9 });
  for (let x = -4; x <= 2.2; x += 1.1) for (const z of [-.75, .75]) { b.add(box(.45, .45, .7, seatM, x, y0 + .45, z)); b.add(box(.1, .6, .7, seatM, x - .22, y0 + .9, z)); }
  b.add(box(.5, .45, .55, mat('#222'), 3.9, y0 + .45, -.6)); b.add(box(.1, .7, .55, mat('#222'), 3.65, y0 + 1.0, -.6));
  b.add(cyl(.22, .04, mat('#111'), 4.45, y0 + 1.15, -.6, 16).rotateZ(Math.PI / 2 - .5));
  ud.inLight = new THREE.PointLight('#ffe6c0', 2.4, 8, 1.6); ud.inLight.position.set(1.0, y0 + H - .3, 0); b.add(ud.inLight);
  ud.inLight2 = new THREE.PointLight('#ffe6c0', 1.4, 5, 1.6); ud.inLight2.position.set(3.8, y0 + H - .3, 0); b.add(ud.inLight2);
  ud.beam = new THREE.SpotLight('#fff2d0', 0, 40, .45, .5, 1.2); ud.beam.position.set(L / 2 + .2, y0 + .8, 0); ud.beam.target.position.set(L / 2 + 10, 0, 0); b.add(ud.beam); b.add(ud.beam.target);
  ud.DRIVER = [3.9, y0 + .2, -.6];
  return b;
}

// ---------- the stop ----------
function buildStop() {
  const g = new THREE.Group(), ud = g.userData;
  const asph = canvasTex(256, 256, speckle('#26272b', ['#202125', '#2e2f34', '#1b1c20'], 2200, 10), { repeat: [24, 12] });
  g.add(box(120, .1, 60, mat('#fff', { map: asph, rough: .8, unique: true }), 0, -.05, 0, { cast: false }));
  const skyT = canvasTex(64, 512, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#05060c'); gr.addColorStop(.7, '#121a2e'); gr.addColorStop(1, '#2a2a3a'); c.fillStyle = gr; c.fillRect(0, 0, w, h); });
  g.add(new THREE.Mesh(new THREE.SphereGeometry(140, 24, 16), new THREE.MeshBasicMaterial({ map: skyT, side: THREE.BackSide, fog: false })));
  // sidewalk + curb, road markings
  g.add(box(120, .16, 6, mat('#8a8884', { rough: .9 }), 0, .08, 6)); g.add(box(120, .18, .2, mat('#b8b4aa'), 0, .09, 3.0));
  g.add(box(120, .16, 4, mat('#8a8884', { rough: .9 }), 0, .08, -9));
  for (let x = -60; x < 60; x += 4) g.add(box(2, .02, .15, mat('#e8d060', { emissive: '#e8d060', ei: .15 }), x, .01, -2.2, { cast: false }));
  // buildings behind the stop and across the road
  const r = rng(43);
  const facade = (seed) => canvasTex(256, 256, (c, w, h) => { const q = rng(seed); c.fillStyle = '#1e1c22'; c.fillRect(0, 0, w, h); for (let y = 0; y < 5; y++) for (let x = 0; x < 5; x++) { c.fillStyle = q() < .3 ? '#f0c878' : '#0e0e14'; c.fillRect(14 + x * 48, 14 + y * 48, 30, 32); } });
  for (let x = -40; x < 40; x += 9) { const hgt = 7 + r() * 9; const t = facade((x + 99) | 0); const m = new THREE.MeshStandardMaterial({ map: t, emissive: '#fff', emissiveMap: t, emissiveIntensity: .45, roughness: .9 });
    const b1 = new THREE.Mesh(new THREE.BoxGeometry(8.6, hgt, 4), m); b1.position.set(x, hgt / 2, 11.5); g.add(b1);
    const h2 = 6 + r() * 12; const b2 = new THREE.Mesh(new THREE.BoxGeometry(8.6, h2, 4), m); b2.position.set(x + 3, h2 / 2, -13.5); g.add(b2); }
  // shelter
  const frame = mat('#3a3e44', { metal: .5, rough: .4 }), glass = new THREE.MeshStandardMaterial({ color: '#9ab4c8', transparent: true, opacity: .16, roughness: .05 });
  for (const x of [-2, 2]) for (const z of [4.3, 5.7]) g.add(box(.08, 2.5, .08, frame, x, 1.41, z));
  g.add(box(4.3, .1, 1.7, frame, 0, 2.7, 5.0));
  const back = new THREE.Mesh(new THREE.PlaneGeometry(4, 2.2), glass); back.position.set(0, 1.35, 5.7); g.add(back);
  for (const x of [-2, 2]) { const s = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 2.2), glass); s.position.set(x, 1.35, 5.0); s.rotation.y = Math.PI / 2; g.add(s); }
  g.add(box(3, .08, .45, mat('#5a4a3a'), 0, .62, 5.4)); for (const x of [-1.3, 1.3]) g.add(box(.08, .46, .4, frame, x, .39, 5.4));
  ud.ttTex = canvasTex(540, 960, ttDraw(false)); ud.ttExtra = false;
  const tt = new THREE.Mesh(new THREE.PlaneGeometry(.6, 1.06), new THREE.MeshStandardMaterial({ map: ud.ttTex, emissive: '#fff', emissiveMap: ud.ttTex, emissiveIntensity: .6 })); tt.position.set(1.94, 1.5, 5.0); tt.rotation.y = -Math.PI / 2; g.add(tt);
  ud.setTT = on => { if (ud.ttExtra === on) return; ud.ttExtra = on; redraw(ud.ttTex, ttDraw(on)); };
  const sl = new THREE.PointLight('#cfe0ff', 2.2, 6, 1.6); sl.position.set(0, 2.5, 4.9); g.add(sl); g.add(box(2.4, .04, .3, glow('#e8f2ff', 1.2), 0, 2.64, 5.0, { cast: false }));
  // street lamp
  g.add(cyl(.07, 5, mat('#2a2c30'), 6.5, 2.5, 3.5, 8)); g.add(box(1.2, .1, .3, mat('#2a2c30'), 6.0, 5.0, 3.5)); g.add(box(.6, .08, .3, glow('#ffd9a0', 2), 5.6, 4.93, 3.5, { cast: false }));
  const lamp = new THREE.PointLight('#ffcf90', 6, 14, 1.5); lamp.position.set(5.6, 4.6, 3.2); g.add(lamp);
  g.add(new THREE.HemisphereLight('#4a5a8a', '#1a1a22', .55));
  const moon = new THREE.DirectionalLight('#8aa0d8', .5); moon.position.set(-10, 20, 10); g.add(moon);
  ud.bus = buildBus(); ud.bus.position.set(-60, 0, 1.4); g.add(ud.bus);
  return g;
}

const ep = {
  key: 'ep43', brand: 'GLITCH FILES', tag: 'GLITCH FILES · EP 43', title: 'ROUTE ZERO', tint: [.99, 1.0, 1.03],
  speakers: {
    margo: { name: 'MARGO', role: 'NARRATION', hi: '#ffc0a0' },
    driver: { name: 'DRIVER', role: 'ROUTE 0', hi: '#ffa020', color: '#ffa020' },
  },
  init(E) {
    E.sets.stop = buildStop(); E.sets.insert = buildInsert();
    const C = E.cast;
    C.margo = new Char({ name: 'margo', skin: '#d8a888', hair: '#2a1a12', hairStyle: 'bun', top: '#4a6a8a', coat: '#7a3a2a', pants: '#2a2a30', shoes: '#1a1a1a' });
    C.driver = new Char({ name: 'driver', skin: '#e2b08c', hair: '#8a8a8a', hairStyle: 'cap', cap: '#1a2a4a', top: '#2a3a5a', pants: '#1a1a2a', beard: '#9a9a9a' });
  },
};

// ---------- staging ----------
const STOPX = -.6, MARGO = { x: 3.3, z: 4.1, ry: Math.PI };
const world = (S, o = {}) => {
  const u = S.set.userData, bus = u.bus, bu = bus.userData;
  u.setTT(!!o.tt);
  bus.visible = o.busX != null; if (!bus.visible) { S.c.driver.pose({ visible: false }); return; }
  bus.position.x = o.busX; bu.setDisplay(o.disp || '0'); bu.setDoor(o.door || 0); bu.beam.intensity = o.beam ?? 0;
  bu.inLight.intensity = o.inL ?? 2.4; bu.inLight2.intensity = (o.inL ?? 2.4) * .6;
  const d = bu.DRIVER; S.c.driver.pose({ visible: o.driver !== false, x: o.busX + d[0], y: d[1], z: 1.4 + d[2], ry: Math.PI / 2 + (o.dTurn ? -.45 : 0), sit: true, seatH: .45, t: S.t, armL: [-1.2, .1], armR: [-1.2, -.1], head: [o.dTurn ? -1.05 * o.dTurn : 0, 0], expr: o.dExpr || 'neutral', noBlink: !!o.dTurn });
};
const margo = (S, o = {}) => S.c.margo.pose({ ...MARGO, t: S.t, expr: 'neutral', head: [0, .05], ...o });
const arrive = u => lerp(-45, STOPX, 1 - Math.pow(1 - Math.min(1, u), 3));
const leave = u => STOPX + 40 * Math.pow(Math.max(0, u), 2);
const WIDE = { p: [9.5, 2.3, 9.4], p2: [8.8, 2.2, 9.0], l: [0, 1.2, 3.6], fov: 50, ap: .0008, focus: 9 };
const CURB = { p: [6.4, 1.6, 6.6], p2: [6.2, 1.6, 6.5], l: [-8, 1.4, 1.0], fov: 48, ap: .001, focus: 6 };
const MFACE = { p: [2.4, 1.65, 2.4], p2: [2.5, 1.65, 2.55], l: S => wp(S.c.margo.head, 0, -.1, 0), fov: 50, ap: .004, focus: 1.9 };
const MFACE2 = { p: [4.6, 1.7, 3.0], p2: [4.55, 1.7, 3.1], l: S => wp(S.c.margo.head, 0, -.3, 0), fov: 64, ap: .004, focus: 1.6 };
const DOORPOV = { p: [2.3, 1.9, 4.7], p2: [2.35, 1.88, 4.45], l: S => wp(S.c.driver.head, 0, -.05, 0), fov: 46, ap: .003, focus: 4 };

ep.beats = [
  { spk: 'margo', text: "The last bus home from my shift is the fifty two. It comes at eleven forty. I've taken it every night for three years.", flag: 'MONDAY · 11:38 PM', hold: .2,
    shots: [
      { set: 'stop', w: 1.3, amb: 'road', act: (S) => { world(S); margo(S, { head: [-.5, .05] }); }, cam: WIDE, fx: { fadeIn: .6 } },
      { set: 'stop', w: 1, act: (S) => { world(S); margo(S, { head: [-.6, .1], expr: 'neutral' }); }, cam: MFACE },
    ] },
  { spk: 'margo', text: 'That night, a different bus pulled in. No route number on the front. Just a zero. And it was completely empty.', hold: .2,
    shots: [
      { set: 'stop', w: 1.3, act: (S, u) => { world(S, { busX: arrive(u * 1.15), inL: 2.4 }); margo(S, { head: [-.6, .05], expr: 'suspicious' }); }, cam: CURB, sfx: [[.55, 'brake', .5]] },
      { set: 'stop', w: 1, act: (S) => { world(S, { busX: STOPX }); margo(S, { visible: false }); }, cam: { p: [6.6, 1.8, 3.2], p2: [6.5, 1.85, 3.0], l: [STOPX + 5, 2.8, 1.4], fov: 40, ap: .002 } },
      { set: 'stop', w: 1, act: (S) => { world(S, { busX: STOPX, driver: true }); margo(S, { visible: false }); }, cam: { p: [-3.5, 2.0, 4.2], p2: [-3.2, 2.0, 4.1], l: [STOPX + 1, 1.6, 1.4], fov: 50, ap: .002 } },
    ] },
  { spk: 'margo', text: 'The doors folded open. And the driver turned and looked at me, like he knew me.', hold: .3,
    shots: [
      { set: 'stop', w: 1, act: (S, u) => { world(S, { busX: STOPX, door: smooth(seg(u, .05, .5)) }); margo(S, { expr: 'worried' }); }, cam: { p: [5.6, 1.9, 5.8], p2: [5.4, 1.9, 5.6], l: [3.4, 1.4, 2.6], fov: 50, ap: .002 }, sfx: [[.08, 'doors', .5]] },
      { set: 'stop', w: 1, act: (S, u) => { world(S, { busX: STOPX, door: 1, dTurn: smooth(seg(u, .1, .6)) }); margo(S, { expr: 'worried' }); }, cam: DOORPOV, fx: { hum: .4 } },
    ] },
  { spk: 'driver', text: "Not tonight, Margo. You're early.", hold: .5,
    shots: [
      { set: 'stop', w: 1, act: (S) => { world(S, { busX: STOPX, door: 1, dTurn: 1, dExpr: 'blank' }); margo(S, { expr: 'worried' }); }, cam: { p: [3.55, 1.75, 2.9], p2: [3.5, 1.75, 2.75], l: S => wp(S.c.driver.head, 0, .05, 0), fov: 46, ap: .004 }, fx: { hum: .8 } },
    ] },
  { spk: 'margo', text: 'I never told him my name. Before I could say a word, the doors shut, and the bus pulled away. No engine. No sound at all.', hold: .3,
    shots: [
      { set: 'stop', w: 1, act: (S) => { world(S, { busX: STOPX, door: 1 }); margo(S, { expr: 'shocked' }); }, cam: MFACE2 },
      { set: 'stop', w: 1.3, act: (S, u) => { world(S, { busX: leave(seg(u, .25, 1)), door: 1 - smooth(seg(u, 0, .2)) }); margo(S, { expr: 'shocked', head: [lerp(0, .9, smooth(seg(u, .3, 1))), 0] }); }, cam: WIDE, sfx: [[.02, 'doors', .4]] },
    ] },
  { spk: 'margo', text: 'Two minutes later, the fifty two came, like always. Same driver. Same everything. I told myself I was just tired.',
    shots: [
      { set: 'stop', w: 1, act: (S, u) => { world(S, { busX: arrive(u * 1.3), disp: '52 DWNTN', inL: 2.4 }); margo(S, { head: [-.6, 0], expr: 'worried' }); }, cam: CURB, sfx: [[.1, 'whoosh', .3], [.6, 'brake', .4]] },
    ] },
  { spk: 'margo', text: 'The next night, I checked the timetable at the stop. There was a new line at the very bottom. Printed. Like it had always been there.', hold: .2,
    shots: [
      { set: 'stop', w: 1, act: (S) => { world(S, { tt: true }); margo(S, { x: 1.5, z: 4.3, ry: .56, expr: 'neutral' }); }, cam: { p: [-.6, 1.8, 4.6], p2: [-.4, 1.8, 4.65], l: [1.9, 1.45, 5.0], fov: 50, ap: .003, focus: 3 } },
      { set: 'insert', w: 1.2, act: () => {}, cam: INS },
    ] },
  { spk: 'margo', text: 'Route zero. My name. And a date six days away.', hold: .6,
    shots: [
      { set: 'insert', w: 1, act: () => {}, cam: ZOOM(0, -.33, 1.35), fx: { glitch: [[.4, .25, .7]], hum: .7 }, sfx: [[.4, 'sting', .5]] },
    ] },
  { spk: 'margo', text: "Tonight is the twenty fourth. It's eleven fifty one. And I can see headlights coming down the street.", flag: 'DECEMBER 24 · 11:51 PM', hold: 1.5, tail: .6,
    shots: [
      { set: 'stop', w: 1, act: (S) => { world(S, { tt: true }); margo(S, { head: [-.7, 0], expr: 'scared', noBlink: true }); }, cam: MFACE, fx: { hum: .9 } },
      { set: 'stop', w: 1.3, act: (S, u) => { world(S, { tt: true, busX: lerp(-55, -20, u), beam: 6, inL: 0, driver: false }); margo(S, { head: [-.7, 0], expr: 'scared', noBlink: true }); }, cam: CURB, fx: { glitch: [[.65, .3, 1.0]] }, sfx: [[.2, 'drone', .4], [.65, 'hit', .8], [.65, 'sting', .6]] },
    ] },
];
ep.end = { l1: 'A WRONG BUS...', l3: 'OR A RIDE THAT IS WAITING?', cta: 'Follow for Part 2 ↓', dur: 4.0 };
ep.upload = {
  title: 'A bus with route "0" stopped for me… and the driver knew my name 🚌 #shorts',
  description: "Every night I take the same late bus home. One night an empty bus pulled in with no route number, just a zero. The driver looked at me and said: not tonight, Margo, you are early.\nThe next night the stop timetable had a new line: Route 0. My name. A date six days away. Tonight is that night. Part 2 coming.\n\n#r-shortz #glitchfiles #glitchinthematrix #creepy #scarystories #bus #storytime #unexplained #liminal #shorts",
  tags: 'r-shortz, glitchfiles, glitchinthematrix, creepy, scarystories, bus, storytime, unexplained, liminal, animation, shorts, fyp',
};
export default ep;
