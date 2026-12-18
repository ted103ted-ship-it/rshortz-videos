// GLITCH FILES · EP 46 — "Two R's"
// A "my hometown's name is spelled differently overnight and only I remember the old way" story of the kind r/Glitch_in_the_Matrix is known for, retold in our own words; names, town and details are ours.
import * as THREE from 'three';
import { Char, box, cyl, mat, canvasTex, smooth, lerp, wp, rel } from '../engine/lib.js';
import { buildDiner } from './ep4.js';

// ---------- inserts ----------
const matDraw = (c, w, h) => {
  c.fillStyle = '#f3ead2'; c.fillRect(0, 0, w, h);
  c.strokeStyle = '#2a6a64'; c.lineWidth = 10; c.strokeRect(22, 22, w - 44, h - 44); c.lineWidth = 3; c.strokeRect(38, 38, w - 76, h - 76);
  c.textAlign = 'center'; c.fillStyle = '#c8202f'; c.font = 'italic 900 54px Georgia'; c.fillText("Rosie's", w / 2, 130);
  c.fillStyle = '#2a6a64'; c.font = '700 26px Georgia'; c.fillText('~ WELCOME TO ~', w / 2, 230);
  c.fillStyle = '#1e2a40'; c.font = '900 64px Georgia'; c.fillText('HARLOW', w / 2, 310); c.fillText('FALLS', w / 2, 380);
  c.fillStyle = '#7a6a50'; c.font = 'italic 600 24px Georgia'; c.fillText('est. 1887  ·  pop. 4,210', w / 2, 425);
  // little cartoon map
  const x0 = 80, y0 = 470, W = w - 160, H = 330;
  c.fillStyle = '#dfe8c8'; c.fillRect(x0, y0, W, H); c.strokeStyle = '#9ab0c8'; c.lineWidth = 14; c.beginPath(); c.moveTo(x0, y0 + 60); c.bezierCurveTo(x0 + 150, y0 + 120, x0 + 200, y0 + 250, x0 + W, y0 + 300); c.stroke();
  c.strokeStyle = '#c8b890'; c.lineWidth = 6; c.beginPath(); c.moveTo(x0 + 40, y0 + H); c.lineTo(x0 + 220, y0); c.moveTo(x0, y0 + 200); c.lineTo(x0 + W, y0 + 170); c.stroke();
  c.fillStyle = '#c8202f'; c.beginPath(); c.arc(x0 + 160, y0 + 186, 10, 0, 7); c.fill(); c.font = '700 20px Georgia'; c.fillStyle = '#3a3020'; c.fillText("YOU ARE HERE", x0 + 160, y0 + 222);
  c.font = '700 18px Georgia'; c.fillText('THE FALLS', x0 + W - 80, y0 + 270);
  c.fillStyle = '#2a6a64'; c.font = '600 22px Georgia'; c.fillText('Open 6 AM · Breakfast all day', w / 2, 870);
};
const rcptDraw = (c, w, h) => {
  c.fillStyle = '#141414'; c.fillRect(0, 0, w, h);
  const x0 = 90, W = w - 180; c.fillStyle = '#f4f2ec'; c.fillRect(x0, 40, W, h - 80);
  c.fillStyle = '#2a2a2a'; c.textAlign = 'center'; c.font = '700 38px Courier New'; c.fillText("ROSIE'S DINER", w / 2, 120);
  c.font = '600 24px Courier New'; c.fillText('112 MILL ST', w / 2, 165); c.font = '700 34px Courier New'; c.fillText('HARROW FALLS', w / 2, 215);
  c.font = '500 22px Courier New'; c.fillText('SAT 12/12   9:14 AM', w / 2, 270); c.fillText('TABLE 4   SERVER: DOT', w / 2, 304);
  c.textAlign = 'left'; c.font = '500 24px Courier New'; const L = [['2 EGGS OVR EZ', '6.50'], ['RYE TOAST', '1.75'], ['COFFEE', '2.25']];
  L.forEach(([a, b], i) => { c.fillText(a, x0 + 26, 380 + i * 44); c.textAlign = 'right'; c.fillText(b, x0 + W - 26, 380 + i * 44); c.textAlign = 'left'; });
  c.fillText('- - - - - - - - - - - - -', x0 + 26, 520); c.font = '700 28px Courier New'; c.fillText('TOTAL', x0 + 26, 566); c.textAlign = 'right'; c.fillText('10.50', x0 + W - 26, 566);
  c.textAlign = 'center'; c.font = '500 22px Courier New'; c.fillText('THANK YOU! COME AGAIN', w / 2, 660); c.fillText('* * *', w / 2, 700);
  // the circled name
  c.strokeStyle = 'rgba(200,30,40,.0)'; c.lineWidth = 4; c.strokeRect(x0 + 40, 180, W - 80, 48);
};
function buildInsert() {
  const g = new THREE.Group();
  const a = new THREE.Mesh(new THREE.PlaneGeometry(.9, 1.6), new THREE.MeshBasicMaterial({ map: canvasTex(540, 960, matDraw), color: '#d8d8d8' })); a.position.set(0, 100, 0); g.add(a);
  const b = new THREE.Mesh(new THREE.PlaneGeometry(.9, 1.6), new THREE.MeshBasicMaterial({ map: canvasTex(540, 960, rcptDraw), color: '#d8d8d8' })); b.position.set(10, 100, 0); g.add(b);
  g.add(new THREE.AmbientLight('#ffffff', 1)); return g;
}
const INS = (x0, y = 0, z = 1.75, z2 = 1.55) => ({ p: [x0, 100 + y, z], p2: [x0, 99.97 + y, z2], l: [x0, 100 + y, 0], l2: [x0, 99.97 + y, 0], fov: 56, ap: .0005 });

const ep = {
  key: 'ep46', brand: 'GLITCH FILES', tag: 'GLITCH FILES · EP 46', title: "TWO R'S", tint: [1.03, 1, .97],
  speakers: {
    tess: { name: 'TESS', role: 'NARRATION', hi: '#ffb0c8' },
    dot: { name: 'DOT', role: 'WAITRESS', hi: '#8fe0d8', color: '#8fe0d8' },
  },
  init(E) {
    E.sets.diner = buildDiner(); E.sets.insert = buildInsert();
    const C = E.cast;
    C.tess = new Char({ name: 'tess', skin: '#efc8a8', hair: '#3a2418', hairStyle: 'bun', top: '#c86a3a', coat: '#5a4a3a', pants: '#2a2c36', shoes: '#3a2a1a' });
    C.dot = new Char({ name: 'dot', skin: '#d8a888', hair: '#e8e4dc', hairStyle: 'curly', top: '#8fd0c8', pants: '#8fd0c8', apron: '#ffffff', shoes: '#f4f4f4', glasses: true, brow: '#c8c4be' });
    C.man = new Char({ name: 'man', skin: '#c89a78', hair: '#2a2a2a', hairStyle: 'flat', top: '#3a3e48', coat: '#2a2c32', pants: '#2a2a30', shoes: '#1a1a1a' });
    const P = E.props;
    P.mat = new THREE.Mesh(new THREE.PlaneGeometry(.34, .6), new THREE.MeshStandardMaterial({ map: canvasTex(270, 480, matDraw), roughness: .9 })); P.mat.rotation.set(-Math.PI / 2, 0, Math.PI); E.scene.add(P.mat);
    P.rcpt = new THREE.Mesh(new THREE.PlaneGeometry(.1, .18), new THREE.MeshStandardMaterial({ map: canvasTex(270, 480, rcptDraw), roughness: .9, side: THREE.DoubleSide })); E.scene.add(P.rcpt);
    P.mug = new THREE.Group(); P.mug.add(cyl(.05, .11, mat('#f4f0e6', { rough: .3 }), 0, .055, 0, 14)); P.mug.add(cyl(.044, .01, mat('#3a2010'), 0, .105, 0, 14)); E.scene.add(P.mug);
    P.pad = box(.08, .11, .01, mat('#f4f4ea')); E.scene.add(P.pad);
  },
};

// ---------- staging ----------
const TESS = { x: 0, z: 1.0, ry: 0 }, DOT = { x: 1.0, z: 1.45, ry: -Math.PI / 2 }, MAN = { x: -2.7, z: -1.6, ry: .25 };
const room = (S, o = {}) => {
  const P = S.p;
  P.mat.visible = o.mat !== false; P.mat.position.set(0, .985, 1.45);
  P.mug.visible = true; P.mug.position.set(.42, .98, 1.4);
  P.rcpt.visible = !!o.rcpt; if (o.rcpt) { const v = wp(S.c.tess.handR); P.rcpt.position.set(v[0] - .05, v[1] + .1, v[2] + .06); P.rcpt.rotation.set(-.5, 0, 0); }
  S.c.man.pose({ ...MAN, sit: true, seatH: .72, t: S.t, expr: o.manLook ? 'blank' : 'neutral', noBlink: !!o.manLook, head: o.manLook ? [-.2, .05] : [0, .35], armL: [-1.2, .1], armR: [-1.2, -.2] });
  P.pad.visible = true; { const v = wp(S.c.man.handR); P.pad.position.set(v[0], v[1] + .04, v[2]); P.pad.rotation.set(-1.0, .25, 0); }
};
const tess = (S, o = {}) => S.c.tess.pose({ ...TESS, sit: true, seatH: .52, t: S.t, expr: 'neutral', armL: [-1.0, .1], armR: [-1.0, -.1], head: [0, .25], ...o });
const dot = (S, o = {}) => S.c.dot.pose({ ...DOT, t: S.t, expr: 'happy', head: [0, .15], armL: [-.2, .1], armR: [-.2, -.1], ...o });
const SIDE = { p: [1.7, 2.4, 3.1], p2: [1.6, 2.35, 3.0], l: [-.2, 1.05, 1.1], fov: 54, ap: .002 };
const TFACE = { p: [1.5, 1.7, 2.95], p2: [1.4, 1.7, 2.9], l: S => wp(S.c.tess.head, 0, -.15, 0), fov: 38, ap: .004 };
const DFACE = { p: [-1.4, 1.85, 2.7], p2: [-1.3, 1.85, 2.6], l: S => wp(S.c.dot.head, 0, -.15, 0), fov: 36, ap: .004 };
const TWO = { p: [3.4, 2.2, -.2], p2: [3.2, 2.15, -.1], l: [.4, 1.2, 1.3], fov: 48, ap: .002 };
const TABLE = { p: [1.3, 1.8, 2.95], p2: [1.25, 1.75, 2.9], l: S => wp(S.c.tess.head, 0, -.35, 0), fov: 44, ap: .004 };
const MANCAM = { p: [-1.0, 1.7, 1.0], p2: [-1.1, 1.7, .85], l: S => wp(S.c.man.head, 0, -.15, 0), fov: 32, ap: .004 };

ep.beats = [
  { spk: 'tess', text: "I grew up in a little town called Harrow Falls. Two R's. It's on my birth certificate, my license, the sign on the highway. I've written it ten thousand times.", flag: 'SUNDAY · 8:40 AM', hold: .2,
    shots: [
      { set: 'diner', w: 1.3, amb: 'shop', act: (S) => { room(S); tess(S); dot(S, { visible: false }); }, cam: SIDE, fx: { fadeIn: .6 } },
      { set: 'diner', w: 1, act: (S) => { room(S); tess(S, { head: [0, .05], expr: 'happy' }); dot(S, { visible: false }); }, cam: TFACE },
    ] },
  { spk: 'tess', text: "Sunday morning I sat in my usual booth at Rosie's, same as always. Dot brought my coffee and put down a new paper placemat.", hold: .2,
    shots: [
      { set: 'diner', w: 1.3, act: (S, u) => { const k = smooth(u * 1.4); room(S, { mat: u > .6 }); tess(S, { head: [.4, .15] }); dot(S, { x: lerp(2.2, DOT.x, k), z: lerp(-.9, DOT.z, k), ry: u < .7 ? -.8 : DOT.ry, walk: u < .7 ? S.t : null, armR: u > .55 && u < .75 ? [-1.3, -.1] : [-.2, -.1] }); }, cam: SIDE, sfx: [[.2, 'step', .2], [.4, 'step', .2], [.62, 'paper', .4]] },
    ] },
  { spk: 'tess', text: 'Welcome to Harlow Falls. With an L.', hold: .6,
    shots: [
      { set: 'insert', w: 1, act: () => {}, cam: INS(0) },
      { set: 'insert', w: 1, act: () => {}, cam: INS(0, .3, .95, .82), fx: { hum: .6, glitch: [[.15, .15, .4]] }, sfx: [[.1, 'sting', .35]] },
    ] },
  { spk: 'tess', text: 'I laughed and told her the print shop must have messed up. She just tilted her head at me.', hold: .2,
    shots: [
      { set: 'diner', w: 1, act: (S) => { room(S); tess(S, { expr: 'happy', head: [.5, .1] }); dot(S, { head: [0, .25] }); }, cam: TFACE },
    ] },
  { spk: 'dot', text: "Honey, it's been Harlow since before either of us was born. You feeling okay?", hold: .4,
    shots: [
      { set: 'diner', w: 1, act: (S) => { room(S); tess(S, { head: [.5, .1], expr: 'worried' }); dot(S, { head: [0, .25], expr: 'neutral' }); }, cam: DFACE },
    ] },
  { spk: 'tess', text: 'So I checked. The map on my phone. My emails. The license in my own wallet. Every one of them said Harlow. Like it had always been that way.', hold: .3,
    shots: [
      { set: 'diner', w: 1, act: (S) => { room(S); tess(S, { head: [0, .45], armL: [-1.3, .2], armR: [-1.3, -.2], expr: 'worried' }); dot(S, { visible: false }); }, cam: TABLE },
      { set: 'diner', w: 1, act: (S) => { room(S); tess(S, { head: [0, .3], armL: [-1.3, .2], armR: [-1.3, -.2], expr: 'scared' }); dot(S, { visible: false }); }, cam: SIDE, fx: { hum: .5 } },
    ] },
  { spk: 'tess', text: 'Then I found the receipt in my coat pocket. From this same diner. Yesterday morning.', hold: .3,
    shots: [
      { set: 'diner', w: 1, act: (S, u) => { room(S, { rcpt: u > .3 }); tess(S, { armR: u > .3 ? [-1.5, -.1] : [-.4, -.3], head: [0, .3], expr: 'worried' }); dot(S, { visible: false }); }, cam: TABLE, sfx: [[.3, 'paper', .5]] },
    ] },
  { spk: 'tess', text: "Harrow Falls. Two R's. Printed right there at the top.", hold: .6,
    shots: [
      { set: 'insert', w: 1, act: () => {}, cam: INS(10, .02, 1.75, 1.6) },
      { set: 'insert', w: 1, act: () => {}, cam: INS(10, .45, .85, .72), fx: { hum: .8, glitch: [[.2, .2, .6]] }, sfx: [[.15, 'hit', .5]] },
    ] },
  { spk: 'dot', text: "Put that away, sweetheart. Quick. They're still collecting those.", hold: .5,
    shots: [
      { set: 'diner', w: 1, act: (S) => { room(S, { rcpt: true }); tess(S, { armR: [-1.5, -.1], head: [.5, .1], expr: 'scared' }); dot(S, { head: [.2, .2], expr: 'blank', noBlink: true, lean: .2 }); }, cam: DFACE, fx: { hum: 1.0 } },
    ] },
  { spk: 'tess', text: 'Her eyes went over my shoulder. To the man at the counter. He had been watching me the whole time. And he was writing something down.', hold: 1.5, tail: .6,
    shots: [
      { set: 'diner', w: 1, act: (S) => { room(S, { rcpt: true }); tess(S, { armR: [-1.5, -.1], head: [-.9, .1], expr: 'scared', noBlink: true }); dot(S, { head: [.6, .1], expr: 'blank', noBlink: true }); }, cam: TFACE, fx: { hum: 1.0 } },
      { set: 'diner', w: 1.3, act: (S) => { room(S, { rcpt: true, manLook: true }); tess(S, { armR: [-1.5, -.1], head: [-.9, .1], expr: 'scared' }); dot(S, { visible: false }); }, cam: MANCAM, fx: { glitch: [[.6, .3, 1.0]] }, sfx: [[.15, 'pen', .6], [.6, 'hit', .8], [.6, 'sting', .6]] },
    ] },
];
ep.end = { l1: 'A TYPO...', l3: 'OR A REWRITE?', cta: 'Follow for Part 2 ↓', dur: 4.0 };
ep.upload = {
  title: "My hometown's name changed overnight… and I'm the only one who remembers 😳 #shorts",
  description: "I grew up in Harrow Falls. Two R's. Then one Sunday the diner placemat said Harlow Falls, and so did my phone, my emails and my own license.\nThe waitress swore it was always Harlow. Then I found yesterday's receipt in my pocket with the old spelling. She went pale and whispered: put that away, they're still collecting those. Part 2 coming.\n\n#r-shortz #glitchfiles #glitchinthematrix #mandelaeffect #creepy #scarystories #storytime #unexplained #diner #shorts",
  tags: 'r-shortz, glitchfiles, glitchinthematrix, mandela effect, creepy, scarystories, storytime, unexplained, diner, animation, shorts, fyp',
};
export default ep;
