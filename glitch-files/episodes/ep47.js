// GLITCH FILES · EP 47 — "Personal Effects"
// A "my own belongings were in a museum display, labeled as found over a hundred years ago" story of the kind r/Glitch_in_the_Matrix is known for, retold in our own words; names, museum and details are ours.
import * as THREE from 'three';
import { Char, box, cyl, mat, glow, canvasTex, smooth, lerp, wp } from '../engine/lib.js';

// ---------- museum set ----------
const paint = (seed) => (c, w, h) => {
  const pal = [['#3a4a6a', '#c8a050', '#e8dcc0'], ['#5a2a2a', '#d8b878', '#2a3a2a'], ['#2a4a3a', '#a8c0a0', '#e8e0c8']][seed % 3];
  c.fillStyle = pal[0]; c.fillRect(0, 0, w, h);
  c.fillStyle = pal[1]; c.beginPath(); c.arc(w * .62, h * .35, w * .16, 0, 7); c.fill();
  c.fillStyle = pal[2]; c.beginPath(); c.moveTo(0, h * .75); c.bezierCurveTo(w * .3, h * .55, w * .6, h * .9, w, h * .62); c.lineTo(w, h); c.lineTo(0, h); c.fill();
  c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(0, h * .85, w, h * .15);
};
function buildMuseum() {
  const g = new THREE.Group(), ud = g.userData;
  const wood = canvasTex(256, 256, (c, w, h) => { for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#6a4a30' : '#5e4028'; c.fillRect(0, i * 32, w, 32); c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(0, i * 32, w, 2); } }, { repeat: [5, 4] });
  g.add(box(11, .1, 8, mat('#fff', { map: wood, rough: .45, unique: true }), 0, -.05, -.5));
  const wall = mat('#2c3d38', { rough: .9 }), trim = mat('#c8b890', { rough: .5 });
  g.add(box(11, 3.6, .2, wall, 0, 1.8, -4.4)); for (const s of [-1, 1]) g.add(box(.2, 3.6, 8, wall, s * 5.4, 1.8, -.5));
  g.add(box(11, .12, .24, trim, 0, .06, -4.3)); g.add(box(11, .1, .24, trim, 0, 3.0, -4.3));
  g.add(box(11, .15, 8, '#1a1a1c', 0, 3.6, -.5, { cast: false }));
  // doorway on the back wall (right) with a lit corridor beyond
  g.add(box(1.4, 2.5, .05, glow('#e8d8b0', .5), 3.6, 1.25, -4.28, { cast: false }));
  // paintings with picture lights
  [[-3.2, 1.9, -4.28, 0, 1.6, 1.1, 0], [-.4, 1.95, -4.28, 0, 1.2, 1.5, 1], [-5.28, 1.9, -1.2, Math.PI / 2, 1.8, 1.2, 2], [5.28, 1.9, -.6, -Math.PI / 2, 1.4, 1.0, 3]].forEach(([x, y, z, ry, w, h, s]) => {
    const f = new THREE.Group(); f.position.set(x, y, z); f.rotation.y = ry; g.add(f);
    f.add(box(w + .16, h + .16, .06, mat('#a8843a', { metal: .6, rough: .35 })));
    const p = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: canvasTex(256, 192, paint(s)), roughness: .8 })); p.position.z = .035; f.add(p);
    f.add(box(.5, .05, .1, mat('#a8843a', { metal: .7, rough: .3 }), 0, h / 2 + .2, .12));
    const sp = new THREE.SpotLight('#ffe8c0', 6, 3, .7, .6, 1.5); sp.position.set(0, h / 2 + .3, .4); sp.target.position.set(0, 0, 0); f.add(sp); f.add(sp.target);
  });
  // the display case (front face toward +z)
  ud.case = new THREE.Group(); ud.case.position.set(0, 0, -1); g.add(ud.case);
  ud.case.add(box(1.5, .9, .9, mat('#1e1e22', { rough: .5 }), 0, .45, 0));
  ud.case.add(box(1.4, .04, .8, mat('#5a1a22', { rough: 1 }), 0, .92, 0));
  const glass = new THREE.Mesh(new THREE.BoxGeometry(1.5, .55, .9), new THREE.MeshStandardMaterial({ color: '#cfe6ff', transparent: true, opacity: .06, roughness: .05, depthWrite: false })); glass.position.y = 1.18; ud.case.add(glass);
  { const rim = mat('#c8b890', { metal: .5, rough: .3 }); for (const z of [-.45, .45]) ud.case.add(box(1.52, .025, .025, rim, 0, 1.46, z)); for (const x of [-.75, .75]) ud.case.add(box(.025, .025, .92, rim, x, 1.46, 0)); }
  // contents: pocket watch, keys, ring
  const brass = mat('#c8a050', { metal: .8, rough: .3 }), steel = mat('#b8bcc0', { metal: .8, rough: .3 });
  const watch = new THREE.Group(); watch.position.set(-.38, .97, .05); ud.case.add(watch);
  watch.add(cyl(.09, .03, brass, 0, 0, 0, 20)); watch.add(cyl(.075, .032, mat('#f0ead8'), 0, .002, 0, 20)); watch.add(box(.005, .034, .06, '#1a1a1a', 0, .003, -.02)); watch.add(box(.045, .034, .005, '#1a1a1a', .02, .003, 0));
  const keys = new THREE.Group(); keys.position.set(.05, .95, .0); ud.case.add(keys);
  keys.add(new THREE.Mesh(new THREE.TorusGeometry(.05, .008, 8, 18), steel).rotateX(Math.PI / 2));
  [[.07, .02, .3], [.06, -.03, -.4]].forEach(([x, z, r]) => { const k = box(.13, .012, .03, steel, x + .05, .005, z); k.rotation.y = r; keys.add(k); });
  keys.add(box(.07, .015, .05, mat('#c82a2a', { rough: .5 }), -.08, .006, .04));
  const ring = new THREE.Mesh(new THREE.TorusGeometry(.035, .01, 8, 18), brass); ring.rotation.x = Math.PI / 2; ring.position.set(.42, .95, .05); ud.case.add(ring);
  // placard on a slanted stand in front
  ud.case.add(box(.36, .22, .02, mat('#e8e2d0', { rough: .8 }), 0, 1.0, .5).rotateX(-.6));
  const csp = new THREE.SpotLight('#fff2dc', 9, 4, .45, .5, 1.4); csp.position.set(0, 3.3, -.8); csp.target.position.set(0, 1, -1); csp.castShadow = true; g.add(csp); g.add(csp.target);
  ud.caseSpot = csp;
  // rope stanchions + bench
  for (const x of [-1.1, 1.1]) { g.add(cyl(.04, .9, brass, x, .45, -.1)); g.add(cyl(.12, .04, brass, x, .02, -.1, 16)); }
  const rope = cyl(.025, 2.2, mat('#7a1a22', { rough: .9 }), 0, .82, -.1); rope.rotation.z = Math.PI / 2; g.add(rope);
  g.add(box(2.2, .1, .5, mat('#4a3020', { rough: .6 }), 0, .48, 2.0)); for (const x of [-.9, .9]) g.add(box(.1, .46, .45, '#2a2020', x, .23, 2.0));
  g.add(new THREE.HemisphereLight('#d8e0e8', '#3a3430', 1.0));
  const key = new THREE.DirectionalLight('#ffeedd', .55); key.position.set(-3, 7, 5); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); Object.assign(key.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7, near: 1, far: 20 }); g.add(key); g.add(key.target);
  for (const [x, z] of [[-2.8, .8], [2.8, .8], [0, -2.8]]) { const p = new THREE.PointLight('#ffe2c0', 4.5, 8, 1.5); p.position.set(x, 3.1, z); g.add(p); }
  return g;
}

// ---------- inserts ----------
const caseDraw = (c, w, h) => {
  const gr = c.createRadialGradient(w / 2, h * .45, 40, w / 2, h * .45, w); gr.addColorStop(0, '#7a2a32'); gr.addColorStop(1, '#2a0a10'); c.fillStyle = gr; c.fillRect(0, 0, w, h);
  // pocket watch with a long scratch across the glass
  c.save(); c.translate(w / 2, 250); c.fillStyle = '#c8a050'; c.beginPath(); c.arc(0, 0, 130, 0, 7); c.fill(); c.fillStyle = '#f2ecd8'; c.beginPath(); c.arc(0, 0, 108, 0, 7); c.fill();
  c.fillStyle = '#2a2a2a'; c.font = '600 22px Georgia'; c.textAlign = 'center'; for (let i = 1; i <= 12; i++) { const a = i / 12 * Math.PI * 2 - Math.PI / 2; c.fillText(String(i), Math.cos(a) * 84, Math.sin(a) * 84 + 8); }
  c.strokeStyle = '#1a1a1a'; c.lineWidth = 5; c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -64); c.moveTo(0, 0); c.lineTo(44, 18); c.stroke();
  c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 3; c.beginPath(); c.moveTo(-88, -50); c.lineTo(70, 66); c.stroke();
  c.fillStyle = '#c8a050'; c.fillRect(-14, -160, 28, 32); c.restore();
  // keys with red tag
  c.save(); c.translate(170, 620); c.strokeStyle = '#c8ccd0'; c.lineWidth = 10; c.beginPath(); c.arc(0, 0, 46, 0, 7); c.stroke();
  c.fillStyle = '#c8ccd0'; c.save(); c.rotate(.5); c.fillRect(30, -12, 140, 24); c.fillRect(140, 12, 14, 18); c.restore(); c.save(); c.rotate(1.3); c.fillRect(30, -12, 120, 24); c.restore();
  c.fillStyle = '#c82a2a'; c.fillRect(-120, -30, 80, 56); c.fillStyle = '#fff'; c.font = '900 34px Inter'; c.textAlign = 'center'; c.fillText('14', -80, 10); c.restore();
  // ring
  c.strokeStyle = '#c8a050'; c.lineWidth = 16; c.beginPath(); c.arc(400, 640, 48, 0, 7); c.stroke();
  c.fillStyle = 'rgba(255,240,200,.15)'; c.fillRect(0, 0, w, 40);
  c.fillStyle = '#e8dcc0'; c.font = 'italic 600 28px Georgia'; c.textAlign = 'center'; c.fillText('Case 22', w / 2, 880);
};
const placDraw = (c, w, h) => {
  c.fillStyle = '#141414'; c.fillRect(0, 0, w, h);
  c.fillStyle = '#ece6d4'; c.fillRect(40, 230, w - 80, 500);
  c.fillStyle = '#2a2a2a'; c.textAlign = 'center'; c.font = '700 22px Georgia'; c.fillText('CASE 22', w / 2, 290);
  c.font = '900 40px Georgia'; c.fillText('Personal Effects of', w / 2, 360); c.fillText('an Unknown Traveler', w / 2, 410);
  c.font = 'italic 600 26px Georgia'; c.fillText('Recovered near Linden Crossing, 1894', w / 2, 470);
  c.font = '500 24px Georgia'; ['A pocket watch, its crystal deeply scratched.', 'A ring of keys of unknown manufacture.', 'A plain brass ring.'].forEach((t, i) => c.fillText(t, w / 2, 540 + i * 36));
  c.font = '700 24px Georgia'; c.fillText('The owner was never identified.', w / 2, 690);
};
function buildInsert() {
  const g = new THREE.Group();
  const a = new THREE.Mesh(new THREE.PlaneGeometry(.9, 1.6), new THREE.MeshBasicMaterial({ map: canvasTex(540, 960, caseDraw), color: '#d8d8d8' })); a.position.set(0, 100, 0); g.add(a);
  const b = new THREE.Mesh(new THREE.PlaneGeometry(.9, 1.6), new THREE.MeshBasicMaterial({ map: canvasTex(540, 960, placDraw), color: '#d8d8d8' })); b.position.set(10, 100, 0); g.add(b);
  g.add(new THREE.AmbientLight('#ffffff', 1)); return g;
}
const INS = (x0, x = 0, y = 0, z = 1.75, z2 = 1.55) => ({ p: [x0 + x, 100 + y, z], p2: [x0 + x, 99.97 + y, z2], l: [x0 + x, 100 + y, 0], l2: [x0 + x, 99.97 + y, 0], fov: 56, ap: .0005 });

const ep = {
  key: 'ep47', brand: 'GLITCH FILES', tag: 'GLITCH FILES · EP 47', title: 'PERSONAL EFFECTS', tint: [1.02, 1.0, .98],
  speakers: {
    cal: { name: 'CAL', role: 'NARRATION', hi: '#ffd27a' },
    guard: { name: 'GUARD', role: 'MUSEUM', hi: '#9fd0ff', color: '#9fd0ff' },
  },
  init(E) {
    E.sets.museum = buildMuseum(); E.sets.insert = buildInsert();
    const C = E.cast;
    C.cal = new Char({ name: 'cal', skin: '#c89070', hair: '#2a1a12', hairStyle: 'short', beard: '#2a1a12', top: '#4a6a8a', coat: '#6a5a40', pants: '#2a2e3a', shoes: '#3a2a1a' });
    C.guard = new Char({ name: 'guard', skin: '#8a5a3a', hair: '#b8b4ae', hairStyle: 'short', top: '#1e2a44', coat: '#1e2a44', pants: '#1a1e2a', shoes: '#111', glasses: true, brow: '#b8b4ae' });
  },
};

// ---------- staging ----------
const CAL = { x: 0, z: .35, ry: Math.PI }, GPOST = { x: 3.6, z: -3.6, ry: -.6 }, GNEAR = { x: 1.9, z: .05 };
GNEAR.ry = Math.atan2(CAL.x - GNEAR.x, CAL.z - GNEAR.z);
const cal = (S, o = {}) => S.c.cal.pose({ ...CAL, t: S.t, expr: 'neutral', head: [0, .35], armL: [-.15, .1], armR: [-.15, -.1], ...o });
const guard = (S, o = {}) => S.c.guard.pose({ ...GPOST, t: S.t, expr: 'neutral', head: [0, .05], armL: [-.4, .25], armR: [-.4, -.25], ...o });
const WIDE = { p: [-3.4, 2.7, 3.1], p2: [-3.1, 2.6, 2.8], l: [.4, 1.0, -1.3], fov: 52, ap: .0015 };
const CFACE = { p: [.6, 2.0, -3.1], p2: [.55, 2.0, -2.95], l: S => wp(S.c.cal.head, 0, -.25, 0), fov: 34, ap: .004 };
const DOWN = { p: [-1.1, 2.0, -1.0], p2: [-1.0, 1.9, -1.0], l: [0, .97, -1.0], fov: 40, ap: .003 };
const GFACE = { p: [-.6, 1.85, -1.9], p2: [-.5, 1.85, -1.8], l: S => wp(S.c.guard.head, 0, -.2, 0), fov: 36, ap: .004 };
const TWO = { p: [3.6, 2.1, 2.6], p2: [3.4, 2.05, 2.4], l: [.8, 1.2, -.4], fov: 46, ap: .002 };

ep.beats = [
  { spk: 'cal', text: "I had an hour to kill before a meeting, so I walked into the little history museum on Grant Street. Nobody there but me and one old guard.", flag: 'TUESDAY · 2:15 PM', hold: .2,
    shots: [
      { set: 'museum', w: 1.4, amb: 'shop', act: (S, u) => { const k = smooth(Math.min(1, u * 1.2)); cal(S, { x: lerp(-3.6, CAL.x, k), z: lerp(2.6, CAL.z, k), ry: k < .98 ? Math.atan2(3.6, -2.25) : CAL.ry, walk: k < .98 ? S.t : null, head: [0, .05] }); guard(S); }, cam: WIDE, fx: { fadeIn: .6 }, sfx: [[.2, 'step', .2], [.4, 'step', .2], [.6, 'step', .2]] },
    ] },
  { spk: 'cal', text: 'In the middle of the room there was one glass case, all by itself, under a spotlight.', hold: .2,
    shots: [
      { set: 'museum', w: 1, act: (S) => { cal(S); guard(S); }, cam: { p: [-1.6, 1.6, -2.6], p2: [-1.4, 1.6, -2.4], l: [0, 1.1, -1.0], fov: 44, ap: .003 } },
    ] },
  { spk: 'cal', text: "Inside was a pocket watch with a long scratch across the glass. A ring of keys with a red tag. A plain brass ring. My watch. My keys. My ring.", hold: .5,
    shots: [
      { set: 'museum', w: 1, act: (S) => { cal(S); guard(S); }, cam: DOWN },
      { set: 'insert', w: 1.2, act: () => {}, cam: INS(0, 0, .15, 1.6, 1.25), fx: { hum: .5 } },
      { set: 'museum', w: 1, act: (S, u) => { cal(S, { expr: u > .3 ? 'shocked' : 'worried' }); guard(S); }, cam: CFACE, fx: { glitch: [[.3, .2, .5]] }, sfx: [[.3, 'sting', .4]] },
    ] },
  { spk: 'cal', text: "I patted my pockets. Empty. I'd checked my watch in the parking lot, five minutes earlier. I know that scratch. I made it.", hold: .3,
    shots: [
      { set: 'museum', w: 1, act: (S) => { cal(S, { expr: 'scared', head: [0, .2], armL: [-.5, .5], armR: [-.5, -.5] }); guard(S); }, cam: TWO },
      { set: 'museum', w: 1, act: (S) => { cal(S, { expr: 'scared', head: [0, .4] }); guard(S); }, cam: CFACE, fx: { hum: .7 } },
    ] },
  { spk: 'cal', text: 'Then I read the little card in front of the case.', hold: .2,
    shots: [
      { set: 'museum', w: 1, act: (S) => { cal(S, { expr: 'worried', head: [0, .5] }); guard(S); }, cam: { p: [-1.3, 1.6, -.1], p2: [-1.2, 1.55, -.15], l: [0, 1.0, -.5], fov: 40, ap: .004 } },
    ] },
  { spk: 'cal', text: 'Personal effects of an unknown traveler. Recovered in eighteen ninety four. The owner was never identified.', hold: .6,
    shots: [
      { set: 'insert', w: 1, act: () => {}, cam: INS(10, 0, .05, 1.8, 1.6) },
      { set: 'insert', w: 1, act: () => {}, cam: INS(10, 0, -.2, 1.1, 1.0), fx: { hum: .9, glitch: [[.2, .2, .5]] }, sfx: [[.15, 'hit', .5]] },
    ] },
  { spk: 'cal', text: "I didn't hear the guard walk up. He was just suddenly next to me, looking at the case like he'd seen me do this before.", hold: .3,
    shots: [
      { set: 'museum', w: 1.2, act: (S, u) => { const k = smooth(u * 1.3); cal(S, { expr: 'scared' }); guard(S, { x: lerp(GPOST.x, GNEAR.x, k), z: lerp(GPOST.z, GNEAR.z, k), ry: k < .97 ? -.3 : GNEAR.ry, walk: k < .97 ? S.t : null }); }, cam: TWO },
    ] },
  { spk: 'guard', text: "You're early this time, son. Usually you don't come in until you're much older.", hold: .5,
    shots: [
      { set: 'museum', w: 1, act: (S) => { cal(S, { expr: 'scared', head: [.6, .1] }); guard(S, { ...GNEAR, expr: 'happy', head: [0, .1] }); }, cam: GFACE, fx: { hum: 1.0 } },
    ] },
  { spk: 'guard', text: "Keep the watch on you, though. Last time you lost it on the way back.", hold: 1.5, tail: .6,
    shots: [
      { set: 'museum', w: 1, act: (S) => { cal(S, { expr: 'shocked', head: [.6, .1], noBlink: true }); guard(S, { ...GNEAR, expr: 'blank', noBlink: true, head: [0, .1] }); }, cam: CFACE, fx: { hum: 1.1 } },
      { set: 'museum', w: 1.2, act: (S) => { cal(S, { expr: 'shocked', head: [.6, .1], noBlink: true }); guard(S, { ...GNEAR, expr: 'blank', noBlink: true }); S.set.userData.caseSpot.intensity = 9 * (1 + .6 * Math.sin(S.t * 30)); }, cam: { p: [-.05, 1.55, -2.4], p2: [-.05, 1.45, -1.9], l: [0, 1.0, -1.0], fov: 40, ap: .004 }, fx: { glitch: [[.55, .35, 1.0]] }, sfx: [[.55, 'hit', .8], [.55, 'sting', .6]] },
    ] },
];
ep.end = { l1: 'A COINCIDENCE...', l3: 'OR A ROUND TRIP?', cta: 'Follow for Part 2 ↓', dur: 4.0 };
ep.upload = {
  title: 'My watch and keys were in a museum case… labeled 1894 😨 #shorts',
  description: "I walked into a tiny history museum to kill an hour. In one glass case: my pocket watch with the scratch I made, my keys, my ring. My pockets were empty.\nThe card said: personal effects of an unknown traveler, recovered 1894. Then the old guard walked up and said: you're early this time, son. Part 2 coming.\n\n#r-shortz #glitchfiles #glitchinthematrix #creepy #scarystories #museum #timetravel #storytime #unexplained #shorts",
  tags: 'r-shortz, glitchfiles, glitchinthematrix, creepy, scarystories, museum, time travel, storytime, unexplained, animation, shorts, fyp',
};
export default ep;
