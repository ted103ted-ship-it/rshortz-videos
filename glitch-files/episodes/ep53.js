// GLITCH FILES · EP 53 — "Mute"
// A "the whole world went silent except me" story of the kind r/Glitch_in_the_Matrix is known for, retold in our own words; names, store and details are ours.
import * as THREE from 'three';
import { Char, box, mat, glow, canvasTex, redraw, smooth, lerp, seg, wp, cyl } from '../engine/lib.js';
import { buildShop } from './ep2.js';

const LINES = ['STOP TALKING.', "YOU'RE THE ONLY", 'THING IT CAN', 'STILL HEAR.'];
const noteFace = n => (c, w, h) => {
  c.fillStyle = '#1a1a1e'; c.fillRect(0, 0, w, h);
  c.fillStyle = '#f4f1e8'; c.fillRect(110, 0, 320, h);
  c.fillStyle = '#3a3a3a'; c.font = '700 22px "Liberation Mono", monospace'; c.textAlign = 'center';
  c.fillText('NITE OWL MART', 270, 70); c.font = '400 18px "Liberation Mono", monospace';
  c.fillText('#0447  02:11 AM', 270, 100); c.fillText('COFFEE LG ....... 2.19', 270, 140); c.fillText('TOTAL ........... 2.19', 270, 170);
  c.strokeStyle = '#999'; c.setLineDash([6, 6]); c.beginPath(); c.moveTo(130, 195); c.lineTo(410, 195); c.stroke(); c.setLineDash([]);
  c.fillStyle = '#1a2a8a'; c.font = 'italic 700 31px "Liberation Sans", sans-serif';
  const k = n * LINES.length;
  LINES.forEach((L, i) => { const f = Math.max(0, Math.min(1, k - i)); if (f <= 0) return; const s = L.slice(0, Math.ceil(L.length * f)); c.save(); c.translate(270, 290 + i * 62); c.rotate(-.04 + i * .015); c.fillText(s, 0, 0); c.restore(); });
  if (n >= 1) { c.strokeStyle = '#1a2a8a'; c.lineWidth = 4; c.beginPath(); c.moveTo(150, 316); c.lineTo(390, 310); c.stroke(); }
};

const ep = {
  key: 'ep53', brand: 'GLITCH FILES', tag: 'GLITCH FILES · EP 53', title: 'MUTE', tint: [1.0, 1.0, 1.03],
  speakers: { theo: { name: 'THEO', role: 'NARRATION', hi: '#9fd0ff' } },
  init(E) {
    const g = buildShop(E); E.sets.shop = g;
    // collect the back lights so they can go out row by row
    const ud = g.userData; ud.backGlows = []; ud.backLights = [];
    g.traverse(o => { if (o.isPointLight && o.position.z < -2) ud.backLights.push(o); if (o.isMesh && o.position.y > 3.3 && o.position.z < -2 && o.position.z > -2.6) ud.backGlows.push(o); });
    // two extra tube rows further back
    for (const z of [-3.7, -3.1]) for (const x of [-3, 0, 3]) { const t = box(1.6, .05, .16, glow('#eaffff', 1.5), x, 3.36, z, { cast: false }); g.add(t); t.userData.row = z; ud.backGlows.push(t); }
    for (const z of [-3.7]) { const l = new THREE.PointLight('#d8f2ff', 2.0, 8, 1.6); l.position.set(0, 3.0, z); g.add(l); ud.backLights.push(l); }
    ud.backLights.forEach(l => l.userData.i0 = l.intensity);
    ud.dark = new THREE.Mesh(new THREE.PlaneGeometry(10.6, 3.6), new THREE.MeshBasicMaterial({ color: '#000', transparent: true, opacity: .94, depthWrite: false })); ud.dark.position.set(0, 1.75, -4.25); g.add(ud.dark);
    const C = E.cast;
    C.theo = new Char({ name: 'theo', skin: '#d6a888', hair: '#5a3a22', hairStyle: 'short', top: '#4a6a4a', coat: '#2e3440', pants: '#2a2e3a', shoes: '#1a1a1a', beard: '#5a3a22' });
    C.clerk = new Char({ name: 'clerk', skin: '#8a5a3a', hair: '#141010', hairStyle: 'bun', top: '#e9e4d8', apron: '#8a2f3a', pants: '#2a2c33' });
    C.p1 = new Char({ name: 'p1', skin: '#f0c7a5', hair: '#a8582a', hairStyle: 'cap', cap: '#3a3a3a', top: '#3a5a8a', pants: '#2a2a3a' });
    C.p2 = new Char({ name: 'p2', skin: '#c89a78', hair: '#d8d8d8', hairStyle: 'short', top: '#8a6a3a', coat: '#5a4a3a', pants: '#3a3a3a' });
    const P = E.props;
    P.coffee = new THREE.Group(); P.coffee.add(cyl(.05, .16, mat('#f2efe6'), 0, .08, 0, 14)); P.coffee.add(cyl(.052, .03, mat('#3a2418'), 0, .17, 0, 14)); E.scene.add(P.coffee);
    P.can = cyl(.1, .28, mat('#c83a3a', { metal: .6, rough: .3 }), 0, 0, 0, 12); E.scene.add(P.can);
    P.slip = new THREE.Mesh(new THREE.PlaneGeometry(.09, .2), new THREE.MeshStandardMaterial({ color: '#f4f1e8', roughness: .9, side: THREE.DoubleSide })); E.scene.add(P.slip);
    P.pen = new THREE.Group(); P.pen.add(box(.014, .15, .014, '#1a3a8a', 0, .06, 0)); E.scene.add(P.pen);
    // insert: the receipt note
    const ins = new THREE.Group(); ins.position.set(0, 100, 0); E.scene.add(ins); E.sets.note = ins;
    P.noteTex = canvasTex(540, 960, noteFace(0)); P.noteN = 0;
    ins.add(new THREE.Mesh(new THREE.PlaneGeometry(.9, 1.6), new THREE.MeshBasicMaterial({ map: P.noteTex, color: '#e0e0e0' })));
    ins.add(new THREE.AmbientLight('#fff', 1));
  },
};

// ---------- staging ----------
const CLERK = { x: .3, z: -1.85, ry: 0 }, THEO = { x: .3, z: -.05, ry: Math.PI };
const P1 = { x: -4.2, z: .6, ry: -Math.PI / 2 }, P2 = { x: 3.9, z: -2.0, ry: Math.PI / 2 };
// dark: 0..1 how many light rows have gone out (back to front)
const shop = (S, o = {}) => {
  const ud = S.set.userData, P = S.p;
  if (!ud.backLights) return;
  ud.setClock(2, 11, (S.t * 2) % 60); ud.setDoor(0);
  const dk = o.dark || 0;
  ud.backGlows.forEach(m => { const z = m.userData.row ?? m.position.z; const thr = z < -3.5 ? .1 : z < -3 ? .4 : .7; m.visible = dk < thr; });
  ud.dark.visible = dk > 0; ud.dark.position.z = lerp(-4.25, -2.25, Math.min(1, dk / .8));
  ud.backLights.forEach(l => { const thr = l.position.z < -3.5 ? .1 : .7; l.intensity = dk < thr ? l.userData.i0 : 0; });
  P.coffee.position.set(.35, 1.06, -.78); P.coffee.visible = true;
  P.slip.visible = !!o.slip; P.pen.visible = !!o.pen;
  // extras
  S.c.p1.pose({ ...P1, t: S.t, expr: o.p1expr || 'neutral', armL: o.drop != null ? [-1.2 * (1 - o.drop), .1] : [-1.2, .1], head: [0, .1] });
  if (o.drop != null) { const k = o.drop; P.can.position.set(-4.45 + k * .1, lerp(1.25, .1, k * k), lerp(1.05, 1.45, k)); P.can.rotation.z = k * 1.4; } else { P.can.position.set(-4.85, 1.2, .6); P.can.rotation.z = 0; }
  S.c.p2.pose({ ...P2, t: S.t, expr: 'neutral', head: o.p2head || [0, 0] });
};
const clerk = (S, o = {}) => S.c.clerk.pose({ ...CLERK, t: S.t, expr: 'neutral', head: [0, .05], ...o });
const theo = (S, o = {}) => S.c.theo.pose({ ...THEO, t: S.t, expr: 'neutral', head: [0, .05], armR: [-.9, .1], ...o });
const W = [.03, 100, 1.55], NOTE = { p: [0, 100.06, 1.3], p2: [0, 100.0, 1.12], l: [0, 100.06, 0], l2: [0, 100.0, 0], fov: 56, ap: .0005 };
const TFACE = { p: [1.9, 1.75, -2.6], p2: [1.75, 1.75, -2.4], l: S => wp(S.c.theo.head, 0, .05, 0), fov: 36, ap: .004 };
const CFACE = { p: [-.9, 1.75, .9], p2: [-.75, 1.75, .75], l: S => wp(S.c.clerk.head, 0, .05, 0), fov: 36, ap: .004 };
const WIDE = { p: [-3.6, 2.6, 3.0], p2: [-3.2, 2.5, 2.7], l: [.6, 1.1, -1.4], fov: 50, ap: .001 };

ep.beats = [
  { spk: 'theo', text: 'Two in the morning, I stopped at the corner store for a coffee. Rain outside, one clerk, two other night owls in the aisles.', flag: 'THURSDAY · 2:09 AM', hold: .4,
    shots: [
      { set: 'shop', w: 1.3, amb: 'shop', act: (S) => { shop(S); clerk(S); theo(S); }, cam: WIDE, fx: { fadeIn: .5 }, sfx: [[.3, 'register', .3]] },
      { set: 'shop', w: 1, act: (S) => { shop(S); clerk(S, { expr: 'happy' }); theo(S, { expr: 'happy' }); }, cam: TFACE },
    ] },
  { spk: 'theo', text: 'Then the sound stopped. All of it. The rain, the fridge hum, the radio. A guy in aisle two dropped a soda can, and it hit the floor without a sound.', hold: .5,
    shots: [
      { set: 'shop', w: 1, amb: 'silence', act: (S) => { shop(S); clerk(S); theo(S, { expr: 'suspicious', head: [.3, .05] }); }, cam: TFACE, fx: { hum: .3 } },
      { set: 'shop', w: 1.2, act: (S, u) => { shop(S, { drop: smooth(seg(u, .2, .55)), p1expr: 'worried' }); clerk(S); theo(S, { head: [.6, .1] }); }, cam: { p: [-2.2, 1.6, 3.7], p2: [-2.3, 1.55, 3.5], l: [-4.3, .9, .6], fov: 56, ap: .0015 } },
    ] },
  { spk: 'theo', text: "I said, hello? And my voice was the loudest thing I've ever heard. Like I was the only thing in the world still switched on.", hold: .5,
    shots: [
      { set: 'shop', w: 1, act: (S) => { shop(S, { drop: 1, p1expr: 'scared' }); clerk(S, { expr: 'worried' }); theo(S, { expr: 'worried', head: [0, .05] }); }, cam: TFACE, fx: { glitch: [[.1, .2, .4]] } },
      { set: 'shop', w: 1, act: (S) => { shop(S, { drop: 1, p1expr: 'scared', p2head: [-.6, 0] }); clerk(S, { expr: 'scared' }); theo(S, { expr: 'worried' }); }, cam: WIDE },
    ] },
  { spk: 'theo', text: 'The clerk was saying something back. Her mouth was moving, but nothing came out. She looked terrified. Then she grabbed a receipt and a pen.', hold: .4,
    shots: [
      { set: 'shop', w: 1.2, act: (S, u) => { shop(S, { drop: 1 }); const talk = Math.sin(S.t * 14) > 0; clerk(S, { expr: talk ? 'shocked' : 'scared', head: [0, .05] }); theo(S, { expr: 'worried' }); }, cam: CFACE },
      { set: 'shop', w: 1, act: (S, u) => { shop(S, { drop: 1, slip: true, pen: true }); const k = smooth(seg(u, .1, .6)); clerk(S, { expr: 'scared', armR: [lerp(-.3, -1.3, k), .1], lean: .2 * k, head: [0, .4 * k] }); const h = wp(S.c.clerk.handR); S.p.pen.position.set(h[0], h[1] - .02, h[2]); S.p.pen.rotation.set(.6, 0, 0); S.p.slip.position.set(.15, 1.065, -1.05); S.p.slip.rotation.set(-Math.PI / 2, 0, .1); theo(S, { expr: 'worried' }); }, cam: { p: [1.7, 2.3, -.3], p2: [1.6, 2.35, -.45], l: [.1, 1.2, -1.4], fov: 44, ap: .003 }, sfx: [[.4, 'pen', .3]] },
    ] },
  { spk: 'theo', text: "She wrote: stop talking. And underneath it: you're the only thing it can still hear.", hold: .7,
    shots: [
      { set: 'note', w: 1, act: (S, u) => { const P = S.p; const n = Math.round(smooth(seg(u, .05, .9)) * 40) / 40; if (P.noteN !== n) { P.noteN = n; redraw(P.noteTex, noteFace(n)); } }, cam: NOTE, sfx: [[.1, 'pen', .4], [.5, 'pen', .4]] },
    ] },
  { spk: 'theo', text: 'Then the lights at the back of the store went out. One row at a time. Coming toward the counter.', hold: .5,
    shots: [
      { set: 'shop', w: 1.4, act: (S, u) => { shop(S, { drop: 1, slip: true, dark: u * .8 }); clerk(S, { expr: 'scared', head: [.0, .1], ry: 0 }); theo(S, { expr: 'scared', head: [0, .25] }); }, cam: { p: [-1.7, 2.7, 1.8], p2: [-1.7, 2.8, 2.2], l: [-.3, 2.2, -4.0], fov: 52, ap: .0015, focus: 5 }, fx: { hum: .7 }, sfx: [[.1, 'buzz', .35], [.45, 'buzz', .35], [.8, 'buzz', .4]] },
    ] },
  { spk: 'theo', text: 'And in all that silence, I heard footsteps. Slow ones. Coming out of the dark aisle behind her. They were not mine.', hold: 1.6, tail: .6,
    shots: [
      { set: 'shop', w: 1.3, act: (S) => { shop(S, { drop: 1, slip: true, dark: .8 }); clerk(S, { expr: 'scared', head: [-.5, .05] }); theo(S, { expr: 'scared', noBlink: true }); }, cam: CFACE, fx: { hum: .9 }, sfx: [[.25, 'step', .5], [.5, 'step', .55], [.75, 'step', .6]] },
      { set: 'shop', w: 1.2, act: (S) => { shop(S, { drop: 1, slip: true, dark: .8 }); clerk(S, { expr: 'scared' }); theo(S, { expr: 'shocked', noBlink: true }); }, cam: TFACE, fx: { glitch: [[.55, .35, 1.0]] }, sfx: [[.2, 'step', .7], [.55, 'hit', .8], [.55, 'sting', .6]] },
    ] },
];
ep.end = { l1: 'THE WORLD WENT QUIET...', l3: 'OR STARTED LISTENING?', cta: 'Follow for Part 2 ↓', dur: 4.0 };
ep.upload = {
  title: 'Everything went silent… except me 🤫😨 #shorts',
  description: "2 a.m. at the corner store, every sound in the world just stopped. A can hit the floor without a noise. My voice was the only sound left.\nThe clerk couldn't make a sound, so she wrote on a receipt: STOP TALKING. You're the only thing it can still hear. Then the lights started going out. Part 2 coming.\n\n#r-shortz #glitchfiles #glitchinthematrix #creepy #scarystories #silence #storytime #unexplained #shorts",
  tags: 'r-shortz, glitchfiles, glitchinthematrix, creepy, scarystories, silence, storytime, unexplained, nightshift, animation, shorts, fyp',
};
export default ep;
