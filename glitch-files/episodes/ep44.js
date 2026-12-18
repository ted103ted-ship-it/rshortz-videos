// GLITCH FILES · EP 44 — "Wrong Door"
// A "I walked out of a shop and ended up in another state" story of the kind r/Glitch_in_the_Matrix is known for, retold in our own words; names, places and details are ours.
import * as THREE from 'three';
import { Char, box, mat, canvasTex, smooth, lerp, seg, wp } from '../engine/lib.js';
import { buildShop } from './ep2.js';
import { buildGas } from './ep3.js';

// ---------- phone insert ----------
const phoneDraw = (c, w, h) => {
  c.fillStyle = '#0c0f14'; c.fillRect(0, 0, w, h);
  c.fillStyle = '#e8eef4'; c.textAlign = 'center'; c.font = '300 120px Inter'; c.fillText('7:05', w / 2, 190); c.font = '600 30px Inter'; c.fillStyle = '#9aa6b4'; c.fillText('PM  ·  Wednesday', w / 2, 240);
  // map card
  const x0 = 40, y0 = 300, W = w - 80, H = 520;
  c.fillStyle = '#b9b09a'; c.fillRect(x0, y0, W, H);
  c.strokeStyle = '#d8d0bc'; c.lineWidth = 16; c.beginPath(); c.moveTo(x0, y0 + 300); c.lineTo(x0 + W, y0 + 260); c.moveTo(x0 + 250, y0); c.lineTo(x0 + 270, y0 + H); c.stroke();
  c.strokeStyle = '#d8c49a'; c.lineWidth = 6; c.beginPath(); c.moveTo(x0, y0 + 120); c.lineTo(x0 + W, y0 + 160); c.stroke();
  c.fillStyle = '#c8b890'; for (let i = 0; i < 26; i++) { c.beginPath(); c.arc(x0 + 20 + (i * 97) % (W - 40), y0 + 30 + (i * 61) % (H - 60), 4, 0, 7); c.fill(); }
  c.fillStyle = 'rgba(60,130,255,.25)'; c.beginPath(); c.arc(x0 + 262, y0 + 282, 46, 0, 7); c.fill(); c.fillStyle = '#3c82ff'; c.beginPath(); c.arc(x0 + 262, y0 + 282, 16, 0, 7); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 5; c.stroke();
  c.fillStyle = '#e8eef4'; c.font = '800 40px Inter'; c.fillText('DRY CREEK, NV', w / 2, y0 + H + 70);
  c.fillStyle = '#d43a3a'; c.font = '700 30px Inter'; c.fillText('1,104 mi from Home', w / 2, y0 + H + 115);
};
function buildInsert() {
  const g = new THREE.Group(); const t = canvasTex(540, 960, phoneDraw);
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(.9, 1.6), new THREE.MeshBasicMaterial({ map: t })); scr.position.set(0, 100, 0); g.add(scr);
  g.add(new THREE.AmbientLight('#ffffff', 1)); return g;
}
const INS = { p: [0, 100, 1.75], p2: [0, 99.97, 1.55], l: [0, 100, 0], l2: [0, 99.97, 0], fov: 56, ap: .0005 };
const ZOOM = (x, y, z = .95) => ({ p: [x, 100 + y, z], p2: [x, 100 + y, z - .12], l: [x, 100 + y, 0], fov: 56, ap: .0005 });

const ep = {
  key: 'ep44', brand: 'GLITCH FILES', tag: 'GLITCH FILES · EP 44', title: 'WRONG DOOR', tint: [1.01, 1.0, 1.0],
  speakers: {
    nico: { name: 'NICO', role: 'NARRATION', hi: '#a0d8ff' },
    abe: { name: 'CLERK', role: '???', hi: '#ffb070', color: '#ffb070' },
  },
  init(E) {
    E.sets.shop = buildShop(E); E.sets.insert = buildInsert();
    const gas = buildGas(); E.sets.gas = gas; gas.userData.carB.visible = false;
    gas.children.forEach(m => { if (m.isMesh && Math.abs(m.position.z + 8.97) < .02 && m.material.emissiveIntensity > 1) { m.material = m.material.clone(); m.material.emissiveIntensity = .35; m.material.color.set('#4a4030'); } });
    const key = new THREE.PointLight('#ffd8b0', 1.2, 6, 1.6); key.position.set(.6, 2.4, -3.8); gas.add(key);
    const C = E.cast;
    C.nico = new Char({ name: 'nico', skin: '#c89a74', hair: '#1a1410', hairStyle: 'hood', hood: '#3a4a5a', top: '#3a4a5a', pants: '#2a2c33', shoes: '#e8e8e8' });
    C.abe = new Char({ name: 'abe', skin: '#c89070', hair: '#2a2a2a', hairStyle: 'short', top: '#e9e4d8', apron: '#2f4a7a', pants: '#2a2c33', glasses: true, beard: '#3a3a3a' });
    const P = E.props;
    P.cup = new THREE.Group(); P.cup.add(box(.08, .13, .08, mat('#f4efe4', { rough: .6 }))); P.cup.add(box(.085, .03, .085, mat('#3a2a1a'), 0, .07, 0)); P.cup.add(box(.082, .04, .082, mat('#8a4a2a'), 0, -.01, 0)); E.scene.add(P.cup);
  },
};

// ---------- staging ----------
const CLERK = { x: .3, z: -1.85, ry: 0 }, COUNTER = { x: .3, z: -.05, ry: Math.PI };
const cupIn = (S, who) => { const P = S.p, c = S.c[who]; P.cup.visible = true; if (P.cup.parent !== c.handR) c.hold(P.cup); P.cup.position.set(0, -.1, .05); P.cup.rotation.set(0, 0, 0); };
const shop = (S, o = {}) => { const u = S.set.userData; u.setDoor(o.door || 0); u.setClock(4, 2, (S.t * 2) % 60); S.c.abe.pose({ ...CLERK, t: S.t, expr: 'neutral', head: [0, .05], ...(o.abe || {}) }); };
const gas = (S, o = {}) => { S.c.abe.pose(o.abe ? { x: -.9, z: -8.4, ry: .45, t: S.t, expr: 'happy', ...o.abe } : { visible: false }); };
const nico = (S, o = {}) => { S.c.nico.pose({ ...COUNTER, t: S.t, expr: 'neutral', head: [0, .05], ...o }); if (o.cup !== false && o.visible !== false) cupIn(S, 'nico'); else S.p.cup.visible = false; };
const SWIDE = { p: [-3.4, 3.0, 2.9], p2: [-3.1, 2.9, 2.6], l: [1.5, .9, -1.2], fov: 54, ap: .001, focus: 5 };
const OUT = { x: .5, z: -6.0, ry: 0 };
const GWIDE = { p: [5.5, 2.6, 1.5], p2: [5.0, 2.5, 1.0], l: [0, 1.3, -8.2], fov: 50, ap: .001, focus: 9 };
const NFACE = { p: [1.1, 1.75, -4.4], p2: [1.05, 1.75, -4.55], l: S => wp(S.c.nico.head, 0, -.2, 0), fov: 52, ap: .004, focus: 1.7 };

ep.beats = [
  { spk: 'nico', text: 'Four in the morning. Pouring rain. I ducked into the corner store by my apartment for a coffee, like I do every night before my shift.', flag: 'WEDNESDAY · 4:02 AM', hold: .2,
    shots: [
      { set: 'shop', w: 1.3, amb: 'shop', act: (S, u) => { shop(S, { door: u < .4 ? smooth(u * 4) * (1 - smooth((u - .2) * 5)) : 0 }); nico(S, { x: lerp(-2.9, COUNTER.x, smooth(u)), z: lerp(3.0, COUNTER.z, smooth(u)), ry: lerp(Math.PI * .75, Math.PI, u), walk: u < .9 ? S.t : null, cup: false }); }, cam: SWIDE, fx: { fadeIn: .6 }, sfx: [[.05, 'bell', .5], [.4, 'step', .2], [.7, 'step', .2]] },
      { set: 'shop', w: 1, act: (S) => { shop(S); nico(S, { cup: true, armR: [-.9, -.1] }); }, cam: { p: [2.2, 1.8, .6], p2: [2.0, 1.78, .5], l: [.4, 1.35, -1.2], fov: 46, ap: .003 }, sfx: [[.4, 'register', .4]] },
    ] },
  { spk: 'nico', text: 'Same clerk as always. Same nod. I pushed the door open, and stepped back out into the rain.', hold: .2,
    shots: [
      { set: 'shop', w: 1, act: (S) => { shop(S, { abe: { expr: 'happy' } }); nico(S, { visible: false }); }, cam: { p: [.7, 1.75, .9], p2: [.65, 1.75, .7], l: S => wp(S.c.abe.head, 0, .05, 0), fov: 46, ap: .004 } },
      { set: 'shop', w: 1.3, act: (S, u) => { const k = smooth(seg(u, 0, .85)); shop(S, { door: smooth(seg(u, .6, .9)) }); nico(S, { x: lerp(COUNTER.x, -3.0, k), z: lerp(COUNTER.z, 3.1, k), ry: -.82 + Math.PI * 0 + 0, walk: S.t, armR: [-.9, -.1] }); }, cam: { p: [1.6, 1.9, -.6], p2: [1.4, 1.88, -.5], l: [-3.3, 1.3, 3.3], fov: 50, ap: .002 }, sfx: [[.7, 'bell', .5]] },
    ] },
  { spk: 'nico', text: 'Except there was no rain.', hold: 1.2,
    shots: [
      { set: 'gas', w: 1, amb: 'gas', act: (S) => { gas(S); nico(S, { ...OUT, armR: [-.9, -.1], expr: 'shocked', head: [0, .15] }); }, cam: NFACE, fx: { glitch: [[.05, .25, .9]], hum: .5 }, sfx: [[.05, 'whoosh', .5], [.1, 'hit', .5]] },
    ] },
  { spk: 'nico', text: 'It was warm. The sky was orange. I was standing in front of a gas station I had never seen before, in the middle of nowhere.',
    shots: [
      { set: 'gas', w: 1.3, act: (S) => { gas(S); nico(S, { ...OUT, armR: [-.9, -.1], expr: 'shocked', head: [.5, .1] }); }, cam: GWIDE },
      { set: 'gas', w: 1, act: (S, u) => { gas(S); nico(S, { ...OUT, armR: [-.9, -.1], expr: 'worried', head: [lerp(-.6, .6, u), .15] }); }, cam: { p: [-1.4, 1.5, -4.2], p2: [-1.2, 1.5, -4.1], l: S => wp(S.c.nico.head, 0, -.3, 0), fov: 50, ap: .003 } },
    ] },
  { spk: 'nico', text: 'My phone said seven oh five p.m. And my location said Dry Creek, Nevada. Eleven hundred miles from home.', hold: .4,
    shots: [
      { set: 'insert', w: 1, act: () => {}, cam: INS, sfx: [[.1, 'buzz', .3]] },
      { set: 'insert', w: 1, act: () => {}, cam: ZOOM(0, -.45, 1.15), fx: { hum: .6 } },
    ] },
  { spk: 'nico', text: "I turned around to go back inside. But the door behind me wasn't my corner store anymore. It was the gas station's door.", hold: .5,
    shots: [
      { set: 'gas', w: 1, act: (S, u) => { gas(S); nico(S, { ...OUT, ry: lerp(0, Math.PI, smooth(seg(u, .1, .6))), armR: [-.9, -.1], expr: 'worried' }); }, cam: { p: [2.6, 1.9, -2.6], p2: [2.4, 1.85, -2.8], l: [0, 1.4, -8.8], fov: 50, ap: .002 } },
    ] },
  { spk: 'nico', text: 'And standing in the doorway was the clerk. My clerk. Same glasses. Same apron. He smiled and waved me in.', hold: .3,
    shots: [
      { set: 'gas', w: 1.2, act: (S, u) => { gas(S, { abe: { armR: u > .4 ? [-2.6 + Math.sin(S.t * 6) * .3, -.3] : [0, 0] } }); nico(S, { ...OUT, ry: Math.PI, armR: [-.9, -.1], expr: 'shocked' }); }, cam: { p: [2.4, 1.85, -4.6], p2: [2.3, 1.83, -4.8], l: S => wp(S.c.abe.head, 0, -.15, 0), fov: 46, ap: .003, focus: 2.6 }, fx: { hum: .7 } },
    ] },
  { spk: 'abe', text: "You're back early. Did you forget something?", hold: .5,
    shots: [
      { set: 'gas', w: 1, act: (S) => { gas(S, { abe: { expr: 'happy' } }); nico(S, { ...OUT, ry: Math.PI, armR: [-.9, -.1], expr: 'shocked' }); }, cam: { p: [-.1, 1.7, -6.9], p2: [-.15, 1.7, -7.05], l: S => wp(S.c.abe.head, 0, -.1, 0), fov: 48, ap: .004 }, fx: { hum: .8 } },
    ] },
  { spk: 'nico', text: "I told him I'd never been here in my life. His smile didn't move. Not even a little.", hold: .7,
    shots: [
      { set: 'gas', w: 1, act: (S) => { gas(S, { abe: { expr: 'happy', noBlink: true } }); nico(S, { ...OUT, ry: Math.PI, armR: [-.9, -.1], expr: 'scared' }); }, cam: { p: [1.0, 1.7, -7.4], p2: [.95, 1.7, -7.3], l: S => wp(S.c.nico.head, 0, -.3, 0), fov: 64, ap: .004 } },
    ] },
  { spk: 'abe', text: "That's what you said last time.", hold: 1.8, tail: .6,
    shots: [
      { set: 'gas', w: 1, act: (S) => { gas(S, { abe: { expr: 'blank', noBlink: true } }); nico(S, { ...OUT, ry: Math.PI, armR: [-.9, -.1], expr: 'scared', noBlink: true }); }, cam: { p: [-.2, 1.72, -7.0], p2: [-.3, 1.72, -7.25], l: S => wp(S.c.abe.head, 0, -.05, 0), fov: 44, ap: .004 }, fx: { hum: 1.0 } },
      { set: 'gas', w: 1.3, act: (S) => { gas(S, { abe: { expr: 'blank', noBlink: true } }); nico(S, { ...OUT, ry: Math.PI, armR: [-.9, -.1], expr: 'scared', noBlink: true }); }, cam: { p: [.2, 2.2, -2.0], p2: [.2, 4.5, 3.0], l: [-.2, 1.3, -7.3], l2: [-.2, 1.2, -7.6], fov: 48, ap: .001 }, fx: { glitch: [[.5, .3, 1.0]] }, sfx: [[.5, 'hit', .8], [.5, 'sting', .6]] },
    ] },
];
ep.end = { l1: 'A WRONG DOOR...', l3: 'OR A SHORTCUT THROUGH THE WORLD?', cta: 'Follow for Part 2 ↓', dur: 4.0 };
ep.upload = {
  title: 'I walked out of my corner store… and ended up 1,100 miles away 😨 #shorts',
  description: "4 AM, pouring rain, a quick coffee run at the corner store by my place. I pushed the door open and stepped out into a warm orange evening at a gas station in the middle of nowhere.\nMy phone said 7:05 PM, Dry Creek, Nevada. Then the clerk from my corner store waved me in and said: you're back early. Part 2 coming.\n\n#r-shortz #glitchfiles #glitchinthematrix #creepy #scarystories #teleport #storytime #unexplained #gasstation #shorts",
  tags: 'r-shortz, glitchfiles, glitchinthematrix, creepy, scarystories, teleport, storytime, unexplained, gas station, animation, shorts, fyp',
};
export default ep;
