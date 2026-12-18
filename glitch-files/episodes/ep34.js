// GLITCH FILES · EP 34 — "Car Six"
// A "the same stranger was waiting everywhere I went" story of the kind r/Glitch_in_the_Matrix is known for, retold in our own words; names, places and details are ours.
import * as THREE from 'three';
import { Char, box, cyl, mat, canvasTex, rrect, smooth, lerp, wp } from '../engine/lib.js';
import { buildSubway } from './ep1.js';

const knit = (c, w, h) => {
  c.fillStyle = '#9e1f24'; c.fillRect(0, 0, w, h);
  c.strokeStyle = '#7a1519'; c.lineWidth = 3;
  for (let y = 0; y < h; y += 18) for (let x = 0; x < w; x += 22) { c.beginPath(); c.moveTo(x, y); c.lineTo(x + 11, y + 14); c.lineTo(x + 22, y); c.stroke(); }
};
function scarfDraw(c, w, h) {
  c.fillStyle = '#0d0c0e'; c.fillRect(0, 0, w, h);
  c.save(); c.translate(70, 0); knit(c, w - 140, h); c.restore();
  c.fillStyle = '#efe9dc'; c.textAlign = 'center';
  c.font = '900 92px Courier New'; c.fillText('MARCUS', w / 2, 400);
  c.font = '900 70px Courier New'; c.fillText('DEC 19', w / 2, 540);
  c.fillStyle = '#c9a98a'; for (let i = 0; i < 9; i++) c.fillRect(90 + i * 42, h - 60, 8, 60);
}
function buildInsert() {
  const g = new THREE.Group();
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(.9, 1.6), new THREE.MeshBasicMaterial({ map: canvasTex(540, 960, scarfDraw) })); scr.position.set(0, 100, 0); g.add(scr);
  g.add(new THREE.AmbientLight('#ffffff', 1)); return g;
}

const ep = {
  key: 'ep34', brand: 'GLITCH FILES', tag: 'GLITCH FILES · EP 34', title: 'CAR SIX', tint: [.99, 1.0, 1.03],
  speakers: {
    marcus: { name: 'MARCUS', role: 'NARRATION', hi: '#9fd0ff' },
    ada: { name: 'THE KNITTER', role: 'CAR 6', hi: '#ff7a7a', color: '#ff7a7a' },
  },
  init(E) {
    E.sets.subway = buildSubway(E); E.sets.insert = buildInsert();
    E.sets.subway.traverse(o => { if (o.isPointLight) o.intensity *= .45; if (o.isHemisphereLight) o.intensity *= .6; if (o.isDirectionalLight) o.intensity *= .5; });
    const C = E.cast;
    C.marcus = new Char({ name: 'marcus', skin: '#a8714f', hair: '#1a1410', hairStyle: 'short', top: '#46505e', coat: '#2b2f38', pants: '#23262d', beard: '#1a1410' });
    C.ada = new Char({ name: 'ada', skin: '#ecc8aa', hair: '#cfcac4', hairStyle: 'bun', top: '#3f6a4e', coat: '#2f5a40', pants: '#2b2b30', glasses: true, brow: '#bdb7b0' });
    C.p1 = new Char({ name: 'p1', skin: '#f0c7a5', hair: '#b5652d', hairStyle: 'long', top: '#7a3f9a', pants: '#20222a' });
    C.p2 = new Char({ name: 'p2', skin: '#6e4a33', hair: '#0f0f0f', hairStyle: 'cap', cap: '#2a4a8a', top: '#9a8a6a', pants: '#2b2b30' });
    const P = E.props, sub = E.sets.subway;
    // end doors between cars
    P.ends = [];
    for (const s of [-1, 1]) {
      const d = new THREE.Group(); d.add(box(.06, 2.0, .9, mat('#9aa1aa', { rough: .4, metal: .4 }), 0, 1.0, 0)); d.add(box(.07, .6, .5, mat('#1c2630', { rough: .1 }), 0, 1.45, 0)); d.add(box(.09, .04, .2, '#d0d4da', -s * .03, 1.0, .3));
      d.position.set(s * 9.1, 0, 0); sub.add(d); P.ends.push(d);
    }
    // scarf + needles
    const red = mat('#9e1f24', { map: canvasTex(64, 256, knit), rough: .95, unique: true });
    P.scarf = new THREE.Group();
    P.scarfHang = box(.22, 1, .03, red, 0, -.5, 0); P.scarf.add(P.scarfHang);
    P.scarfLap = box(.24, .03, .3, red, 0, 0, -.12); P.scarf.add(P.scarfLap);
    P.scarfPool = box(.5, .05, .6, red, 0, 0, 0); P.scarf.add(P.scarfPool);
    const ndl = mat('#c9b07a', { rough: .5 });
    P.needles = new THREE.Group(); const n1 = cyl(.008, .32, ndl), n2 = cyl(.008, .32, ndl); n1.rotation.z = .9; n2.rotation.z = -.9; n1.position.x = -.06; n2.position.x = .06; P.needles.add(n1, n2);
    sub.add(P.scarf); sub.add(P.needles);
  },
};

// ---------- staging ----------
const ADA = { x: 1.6, z: 1.18, ry: Math.PI };
const MARC = { x: 1.0, z: -1.18, ry: 0 };
const car = (S, n, o = {}) => {
  const U = S.set.userData; U.setMode('tunnel'); U.setDoors(0); U.setLed('CAR ' + n);
  S.p.ends.forEach((d, i) => { d.position.z = (o.door === i ? o.open || 0 : 0) * .85; });
  const len = o.scarf ?? 0;
  S.c.ada.pose({ ...ADA, sit: true, t: S.t, armR: [-1.15, -.35 + Math.sin(S.t * 7) * .06], armL: [-1.15, .35 - Math.sin(S.t * 7 + 1) * .06], head: [0, .05], expr: 'blank', noBlink: true, ...(o.ada || {}) });
  const P = S.p; P.scarf.visible = P.needles.visible = !o.noAda;
  if (o.noAda) S.c.ada.pose({ visible: false });
  P.scarf.position.set(ADA.x, .76, .82); P.scarfHang.scale.y = .2 + .56 * Math.min(1, len); P.scarfHang.position.y = -P.scarfHang.scale.y / 2;
  P.scarfPool.visible = len > 1; P.scarfPool.position.set(0, -.74, -.35); P.scarfPool.scale.set(1, 1, .4 + (len - 1) * .8);
  P.needles.position.set(ADA.x, .9, .75); P.needles.rotation.set(-.3, 0, Math.sin(S.t * 7) * .15);
  if (o.marcus !== false) S.c.marcus.pose({ ...MARC, sit: true, t: S.t, head: [0, .05], expr: 'neutral', ...(o.m || {}) });
  if (o.extras) { S.c.p1.pose({ x: -2.3, z: 1.18, ry: Math.PI, sit: true, t: S.t, head: [.25, .2] }); S.c.p2.pose({ x: -1.4, z: -1.18, ry: 0, sit: true, t: S.t, head: [-.1, .35] }); }
  else { S.c.p1.pose({ visible: false }); S.c.p2.pose({ visible: false }); }
};
const WIDE = { p: [-7.5, 1.9, 0], p2: [-4.5, 1.8, .2], l: [1.3, 1.1, 0], fov: 42, ap: .002 };
const ADAFACE = { p: S => wp(S.c.ada.head, -.5, .05, -2.7), p2: S => wp(S.c.ada.head, -.4, .05, -2.4), l: S => wp(S.c.ada.head, 0, -.1, 0), fov: 40, ap: .006 };
const MFACE = { p: S => wp(S.c.marcus.head, .45, .05, 2.3), p2: S => wp(S.c.marcus.head, .35, .05, 2.1), l: S => wp(S.c.marcus.head, 0, -.1, 0), fov: 40, ap: .006 };
const LAP = { p: [.5, 1.45, -.75], p2: [.65, 1.4, -.55], l: [1.6, .7, 1.0], fov: 46, ap: .006 };
const WALK_OUT = (n) => ({ set: 'subway', w: 1.3, act: (S, u) => { car(S, n, { marcus: false, door: 1, open: smooth((u - .6) * 3) }); S.c.marcus.pose({ x: lerp(2.5, 8.6, smooth(u)), z: 0, ry: Math.PI / 2, walk: S.t, t: S.t, expr: 'worried' }); }, cam: { p: [-2.5, 1.7, .3], p2: [-.5, 1.65, .2], l: [8.5, 1.2, 0], fov: 46, ap: .002 }, sfx: [[.1, 'step', .4], [.65, 'doors', .5]] });
const WALK_IN = (n, scarf) => ({ set: 'subway', w: 1.3, act: (S, u) => { car(S, n, { marcus: false, scarf, door: 0, open: 1 - smooth(u * 3) }); S.c.marcus.pose({ x: lerp(-8.6, -4.5, smooth(u)), z: 0, ry: Math.PI / 2, walk: S.t, t: S.t, expr: 'neutral', head: [u > .6 ? -.5 : 0, 0] }); }, cam: { p: [6.5, 1.7, -.4], p2: [5.5, 1.65, -.3], l: [-8, 1.2, 0], fov: 46, ap: .002 }, sfx: [[0, 'doors', .5]] });

ep.beats = [
  { spk: 'marcus', text: 'Last train home. Car four. Same as always. Across from me, an old woman was knitting a red scarf.', flag: 'THURSDAY · 11:50 PM', hold: .2,
    shots: [
      { set: 'subway', w: 1.3, amb: 'train', act: (S) => { car(S, 4, { scarf: .3, extras: true }); }, cam: WIDE, fx: { fadeIn: .5 } },
      { set: 'subway', w: 1, act: (S) => { car(S, 4, { scarf: .3, extras: true }); }, cam: LAP, sfx: [[.2, 'tick', .25], [.6, 'tick', .25]] },
    ] },
  { spk: 'marcus', text: "She never looked down at it. Not once. She looked at me. The whole ride. Needles clicking.",
    shots: [
      { set: 'subway', w: 1, act: (S) => { car(S, 4, { scarf: .35, extras: true }); }, cam: ADAFACE, fx: { hum: .4 } },
      { set: 'subway', w: 1, act: (S) => { car(S, 4, { scarf: .35, extras: true, m: { expr: 'suspicious', head: [.2, 0] } }); }, cam: MFACE, sfx: [[.3, 'tick', .25]] },
    ] },
  { spk: 'marcus', text: "I told myself she was just a strange old lady. And the worst part was, she looked familiar. I just couldn't remember from where.",
    shots: [
      { set: 'subway', w: 1, act: (S) => { car(S, 4, { scarf: .4, extras: true, m: { expr: 'worried', head: [-.2, .1] } }); }, cam: MFACE },
      { set: 'subway', w: 1, act: (S) => { car(S, 4, { scarf: .45, extras: true }); }, cam: { ...WIDE, p: [-4.5, 1.8, -.3], p2: [-3.2, 1.75, -.2] }, fx: { hum: .5 } },
    ] },
  { spk: 'marcus', text: 'So I got up, and walked through the end door into car five.',
    shots: [WALK_OUT(4), WALK_IN(5, .6)] },
  { spk: 'marcus', text: 'She was already there. Same seat. Same scarf. Only now, it reached her ankles.',
    shots: [
      { set: 'subway', w: 1, act: (S) => { car(S, 5, { scarf: .8, marcus: false }); S.c.marcus.pose({ visible: false }); }, cam: { p: [-3.2, 1.7, -1.0], p2: [-2.8, 1.68, -.9], l: [1.6, 1.0, 1.1], fov: 42, ap: .003 }, fx: { glitch: [[.05, .3, .8]] }, sfx: [[.05, 'sting', .6]] },
      { set: 'subway', w: 1, act: (S) => { car(S, 5, { scarf: 1.0, marcus: false }); }, cam: LAP, fx: { hum: .6 } },
    ] },
  { spk: 'marcus', text: "Nobody had passed me. There's only one door between the cars.",
    shots: [{ set: 'subway', w: 1, act: (S) => { car(S, 5, { scarf: 1.0, marcus: false }); S.c.marcus.pose({ x: -4.2, z: 0, ry: Math.PI / 2, t: S.t, expr: 'scared', head: [.9, 0] }); }, cam: { p: [-1.5, 1.65, -.6], p2: [-1.8, 1.65, -.5], l: S => wp(S.c.marcus.head, 0, 0, 0), fov: 40, ap: .004 } }] },
  { spk: 'marcus', text: 'I looked back through the little window in the door. Car four was empty. Not one person.', hold: .3,
    shots: [{ set: 'subway', w: 1, act: (S) => { car(S, 5, { scarf: 1.0, marcus: false }); S.c.marcus.pose({ x: -6.2, z: .2, ry: -Math.PI / 2, t: S.t, expr: 'scared' }); }, cam: { p: [-3.2, 1.75, -.6], p2: [-3.6, 1.72, -.5], l: [-9.1, 1.45, 0], fov: 42, ap: .003 }, fx: { hum: .7 } }] },
  { spk: 'marcus', text: 'I kept going. Car six.',
    shots: [WALK_OUT(5), WALK_IN(6, 1.6)] },
  { spk: 'marcus', text: 'She was there. The scarf was piled on the floor around her shoes.', hold: .4,
    shots: [
      { set: 'subway', w: 1, act: (S) => { car(S, 6, { scarf: 1.8, marcus: false }); S.c.marcus.pose({ x: -1.6, z: 0, ry: Math.PI / 2, t: S.t, expr: 'scared', head: [-.5, .2] }); }, cam: LAP, fx: { hum: .8 }, sfx: [[.1, 'drone', .4]] },
    ] },
  { spk: 'ada', text: 'You always try the cars.', hold: .3,
    shots: [{ set: 'subway', w: 1, act: (S) => { car(S, 6, { scarf: 1.8, marcus: false, ada: { expr: 'neutral' } }); S.c.marcus.pose({ visible: false }); }, cam: ADAFACE, fx: { hum: 1.0 } }] },
  { spk: 'ada', text: 'Every night. And every night, it gets a little longer.',
    shots: [
      { set: 'subway', w: 1, act: (S) => { car(S, 6, { scarf: 1.8, marcus: false }); S.c.marcus.pose({ visible: false }); }, cam: { p: [.1, 1.5, -.95], p2: [.3, 1.48, -.85], l: [1.6, .95, 1.1], fov: 50, ap: .003 }, fx: { hum: 1.1 } },
    ] },
  { spk: 'marcus', text: 'She held up the end of it. Knitted in, in white letters, was my name. And a date. Tomorrow.', hold: 1.2, tail: .6,
    shots: [
      { set: 'subway', w: .8, act: (S) => { car(S, 6, { scarf: 1.8, marcus: false, ada: { armR: [-1.6, -.2], armL: [-1.6, .2] } }); S.c.marcus.pose({ visible: false }); }, cam: { p: [1.2, 1.45, -.6], p2: [1.3, 1.42, -.4], l: [1.6, 1.2, 1.0], fov: 44, ap: .004 } },
      { set: 'insert', w: 1.4, act: () => {}, cam: { p: [0, 100, 1.75], p2: [0, 99.95, 1.5], l: [0, 100, 0], l2: [0, 99.95, 0], fov: 56, ap: .0005 }, fx: { glitch: [[1.0, .35, 1.0]] }, sfx: [[.1, 'paper', .4], [1.0, 'hit', .8], [1.0, 'sting', .6]] },
    ] },
];
ep.end = { l1: 'A STRANGER...', l3: 'OR A LOOP WITH NO WAY OUT?', cta: 'Follow for Part 2 ↓', dur: 4.0 };
ep.upload = {
  title: 'The same woman was waiting in EVERY train car I walked into… 🧶 #shorts',
  description: "Last train home. An old woman across from me was knitting a red scarf and staring at me the whole ride.\nSo I moved to the next car. She was already there, and the scarf was longer. I moved again. Same thing.\nThen she told me I try this every night, and showed me what she'd knitted into the end. Part 2 coming.\n\n#r-shortz #glitchfiles #glitchinthematrix #creepy #scarystories #subway #timeloop #storytime #unexplained #shorts",
  tags: 'r-shortz, glitchfiles, glitchinthematrix, creepy, scarystories, subway, timeloop, storytime, unexplained, animation, shorts, fyp',
};
export default ep;
