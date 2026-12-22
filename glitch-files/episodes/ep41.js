// GLITCH FILES · EP 41 — "Lost and Found"
// A "a stranger returned something I hadn't lost yet" story of the kind r/Glitch_in_the_Matrix is known for, retold in our own words; names, places and details are ours.
import * as THREE from 'three';
import { Char, box, mat, canvasTex, redraw, smooth, lerp, wp } from '../engine/lib.js';
import { buildGas } from './ep3.js';

// ---------- inserts ----------
const licDraw = (c, w, h) => {
  c.fillStyle = '#14110e'; c.fillRect(0, 0, w, h);
  c.save(); c.translate(w / 2, h / 2); c.rotate(-.05);
  const W = 470, H = 300; c.fillStyle = '#dfe8ee'; c.fillRect(-W / 2, -H / 2, W, H);
  c.fillStyle = '#2a5a8a'; c.fillRect(-W / 2, -H / 2, W, 56); c.fillStyle = '#fff'; c.font = '900 30px Inter'; c.textAlign = 'left'; c.fillText("DRIVER LICENSE", -W / 2 + 20, -H / 2 + 38);
  c.fillStyle = '#8a9aa8'; c.fillRect(-W / 2 + 20, -H / 2 + 76, 140, 180);
  c.fillStyle = '#c99a78'; c.fillRect(-W / 2 + 45, -H / 2 + 110, 90, 100); c.fillStyle = '#c8c4be'; c.fillRect(-W / 2 + 40, -H / 2 + 96, 100, 30);
  c.fillStyle = '#111'; c.fillRect(-W / 2 + 62, -H / 2 + 146, 12, 12); c.fillRect(-W / 2 + 106, -H / 2 + 146, 12, 12); c.fillRect(-W / 2 + 70, -H / 2 + 186, 40, 6);
  c.fillStyle = '#5a4a3a'; c.fillRect(-W / 2 + 40, -H / 2 + 210, 100, 46);
  c.fillStyle = '#1a2a3a'; c.font = '800 24px Inter'; c.fillText('RAFE  DORANS', -W / 2 + 180, -H / 2 + 100);
  c.font = '600 18px Inter'; c.fillStyle = '#4a5a6a'; c.fillText('DOB', -W / 2 + 180, -H / 2 + 146); c.fillText('EXP', -W / 2 + 180, -H / 2 + 206);
  c.fillStyle = '#c8202a'; c.font = '900 34px Inter'; c.fillText('03 / 14 / 1961', -W / 2 + 180, -H / 2 + 182);
  c.fillStyle = '#1a2a3a'; c.font = '800 26px Inter'; c.fillText('03 / 14 / 2031', -W / 2 + 180, -H / 2 + 240);
  c.restore();
};
const noteDraw = (c, w, h) => {
  c.fillStyle = '#14110e'; c.fillRect(0, 0, w, h);
  c.save(); c.translate(w / 2, h / 2); c.rotate(.04);
  c.fillStyle = '#f1ead6'; c.fillRect(-210, -270, 420, 540);
  c.strokeStyle = 'rgba(80,110,160,.35)'; c.lineWidth = 2; for (let y = -200; y < 260; y += 44) { c.beginPath(); c.moveTo(-200, y); c.lineTo(200, y); c.stroke(); }
  c.fillStyle = '#1f2a6a'; c.textAlign = 'center'; c.font = 'italic 800 40px Inter';
  ['Rafe -', "DON'T TAKE", 'ROUTE 9', 'TONIGHT.', 'Take Old Mill', 'Road instead.', 'Trust me.'].forEach((t, i) => c.fillText(t, 0, -170 + i * 66));
  c.restore();
};
const DRAW = { lic: licDraw, note: noteDraw };
function buildInsert() {
  const g = new THREE.Group(); const t = canvasTex(540, 960, licDraw); g.userData.tex = t; g.userData.mode = 'lic';
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(.9, 1.6), new THREE.MeshBasicMaterial({ map: t })); scr.position.set(0, 100, 0); g.add(scr);
  g.add(new THREE.AmbientLight('#ffffff', 1)); return g;
}
const ins = mode => S => { const U = S.set.userData; if (U.mode !== mode) { U.mode = mode; redraw(U.tex, DRAW[mode]); } };
const INS = { p: [0, 100, 1.75], p2: [0, 99.97, 1.55], l: [0, 100, 0], l2: [0, 99.97, 0], fov: 56, ap: .0005 };
const ZOOM = (x, y, z = .95) => ({ p: [x, 100 + y, z], p2: [x, 100 + y, z - .12], l: [x, 100 + y, 0], fov: 56, ap: .0005 });

const ep = {
  key: 'ep41', brand: 'GLITCH FILES', tag: 'GLITCH FILES · EP 41', title: 'LOST AND FOUND', tint: [1.03, 1.0, .97],
  speakers: {
    rafe: { name: 'RAFE', role: 'NARRATION', hi: '#ffb060' },
    gloria: { name: 'ATTENDANT', role: 'QUIK FUEL', hi: '#ff8a9a', color: '#ff8a9a' },
  },
  init(E) {
    const gas = buildGas(); E.sets.gas = gas; E.sets.insert = buildInsert(); gas.userData.carB.visible = false;
    const key = new THREE.PointLight('#ffd8b0', 2.2, 5, 1.6); key.position.set(-.6, 2.2, 1.8); gas.add(key);
    const C = E.cast;
    C.rafe = new Char({ name: 'rafe', skin: '#c99a78', hair: '#2a1a10', hairStyle: 'short', top: '#5a6a4a', coat: '#3a4a3a', pants: '#2e3340', shoes: '#3a2a1a', beard: '#2a1a10' });
    C.gloria = new Char({ name: 'gloria', skin: '#8a5a3a', hair: '#1a1210', hairStyle: 'bun', top: '#d42a2a', apron: '#2a2a2a', pants: '#2a2a30', shoes: '#e8e8e8' });
    const P = E.props, wm = mat('#6a4128', { rough: .7 });
    P.wal1 = new THREE.Group(); P.wal1.add(box(.11, .085, .025, wm)); P.wal1.add(box(.03, .03, .027, mat('#4a2a18'), .04, .028, 0)); E.scene.add(P.wal1);
    P.wal2 = new THREE.Group(); P.wal2.add(box(.11, .085, .025, wm)); E.scene.add(P.wal2);
    P.nozzle = box(.06, .22, .06, mat('#1a1a1a')); E.scene.add(P.nozzle);
  },
};

// ---------- staging ----------
const RAFE = { x: -1.4, z: 1.2, ry: 0 }, MEET = { x: -1.4, z: 2.35, ry: Math.PI };
const world = (S, o = {}) => {
  const P = S.p;
  P.nozzle.visible = !!o.fuel; if (o.fuel) P.nozzle.position.set(-2.0, .95, .9);
  // wallet one: in Gloria's hand, then Rafe's right hand
  const w1 = o.w1 || 'none';
  P.wal1.visible = w1 !== 'none';
  if (w1 === 'gloria') { const g = S.c.gloria; if (P.wal1.parent !== g.handR) g.hold(P.wal1); P.wal1.position.set(0, -.08, .06); P.wal1.rotation.set(-.3, 0, 0); }
  if (w1 === 'rafe') { const r = S.c.rafe; if (P.wal1.parent !== r.handR) r.hold(P.wal1); P.wal1.position.set(0, -.08, .06); P.wal1.rotation.set(-.6, 0, 0); }
  P.wal2.visible = !!o.w2; if (o.w2) { const r = S.c.rafe; if (P.wal2.parent !== r.handL) r.hold(P.wal2, 'L'); P.wal2.position.set(0, -.08, .06); P.wal2.rotation.set(-.6, 0, 0); }
};
const rafe = (S, o = {}) => S.c.rafe.pose({ ...RAFE, t: S.t, expr: 'neutral', head: [0, .05], ...o });
const gloria = (S, o = {}) => S.c.gloria.pose({ ...MEET, t: S.t, expr: 'happy', head: [0, .05], ...o });
const GIVE = { armR: [-1.25, -.1] }, TAKE = { armR: [-1.1, .1] }, BOTH = { armR: [-1.1, .15], armL: [-1.1, -.15] };
const WIDE = { p: [5.0, 2.6, 9.0], p2: [4.4, 2.5, 8.4], l: [-1.4, 1.2, -.5], fov: 50, ap: .0008, focus: 9 };
const TWO = { p: [1.4, 1.65, 1.95], p2: [1.25, 1.65, 1.85], l: [-1.4, 1.35, 1.8], fov: 46, ap: .002, focus: 2.8 };
const GFACE = { p: [-.2, 1.75, 1.3], p2: [-.3, 1.75, 1.4], l: S => wp(S.c.gloria.head, 0, -.2, 0), fov: 58, ap: .003, focus: 1.6 };
const RFACE = { p: [-2.3, 1.75, 2.75], p2: [-2.25, 1.75, 2.6], l: S => wp(S.c.rafe.head, 0, -.2, 0), fov: 58, ap: .003, focus: 1.6 };

ep.beats = [
  { spk: 'rafe', text: 'I was halfway through a six hour drive, filling up at a little station off Route 9. One pump. One attendant. And a sky the color of a peach.', flag: 'SUNDAY · 7:05 PM', hold: .2,
    shots: [
      { set: 'gas', w: 1.3, amb: 'gas', act: (S) => { world(S, { fuel: true }); rafe(S, { ry: -Math.PI / 2, armR: [-.9, -.2] }); gloria(S, { visible: false }); }, cam: WIDE, fx: { fadeIn: .6 } },
      { set: 'gas', w: 1, act: (S) => { world(S, { fuel: true }); rafe(S, { ry: -Math.PI / 2, armR: [-.9, -.2], head: [-.4, .1] }); gloria(S, { visible: false }); }, cam: { p: [-.2, 1.7, 3.2], p2: [-.35, 1.68, 3.0], l: S => wp(S.c.rafe.head, 0, -.1, 0), fov: 46, ap: .003 } },
    ] },
  { spk: 'rafe', text: 'Then the attendant came jogging out of the store, waving something over her head. She looked so relieved to see me.',
    shots: [
      { set: 'gas', w: 1.3, act: (S, u) => { world(S); rafe(S, { ry: lerp(-Math.PI / 2, Math.PI * .9, smooth(u * 2)), expr: 'suspicious' }); gloria(S, { x: -1.3, z: lerp(-8.4, -1.8, u), walk: S.t, walkSpeed: 1.6, armR: [-2.7, 0] }); }, cam: { p: [-1.2, 1.8, 4.8], p2: [-1.0, 1.75, 4.6], l: [-1.3, 1.4, -5.0], fov: 44, ap: .001, focus: 6 }, sfx: [[.1, 'doors', .3], [.3, 'step', .2], [.5, 'step', .2], [.7, 'step', .2]] },
    ] },
  { spk: 'gloria', text: 'You came back! You left this on my counter this morning. I was so worried.', hold: .3,
    shots: [
      { set: 'gas', w: 1, act: (S) => { world(S, { w1: 'gloria' }); rafe(S, { expr: 'suspicious' }); gloria(S, GIVE); }, cam: GFACE },
    ] },
  { spk: 'rafe', text: "It was a wallet. Brown leather. Cracked corner. My wallet. Except I'd never been to this station in my life.",
    shots: [
      { set: 'gas', w: 1, act: (S) => { world(S, { w1: 'gloria' }); rafe(S, { ...TAKE, expr: 'worried' }); gloria(S, GIVE); }, cam: { p: [.4, 1.25, 1.8], p2: [.3, 1.25, 1.8], l: [-1.4, 1.2, 1.8], fov: 30, ap: .003, focus: 1.8 } },
      { set: 'gas', w: 1, act: (S) => { world(S, { w1: 'rafe' }); rafe(S, { ...TAKE, expr: 'worried' }); gloria(S); }, cam: TWO },
    ] },
  { spk: 'rafe', text: 'And my wallet was still in my back pocket.', hold: .4,
    shots: [
      { set: 'gas', w: 1, act: (S, u) => { world(S, { w1: 'rafe', w2: u > .45 }); rafe(S, { ...TAKE, armL: u > .45 ? [-1.1, -.15] : [.4, -.3], expr: 'shocked' }); gloria(S, { expr: 'neutral' }); }, cam: RFACE, fx: { hum: .5 }, sfx: [[.45, 'paper', .3]] },
      { set: 'gas', w: 1, act: (S) => { world(S, { w1: 'rafe', w2: true }); rafe(S, { ...BOTH, head: [0, .4], expr: 'shocked' }); gloria(S, { expr: 'neutral' }); }, cam: { p: [.3, 1.6, 1.3], p2: [.25, 1.58, 1.32], l: [-1.4, 1.2, 1.4], fov: 38, ap: .003, focus: 1.7 }, fx: { glitch: [[.5, .2, .5]] } },
    ] },
  { spk: 'rafe', text: 'I opened hers. My license. My face. My name. But it said I was born in nineteen sixty one.', hold: .3,
    shots: [
      { set: 'insert', w: 1, act: ins('lic'), cam: INS },
      { set: 'insert', w: 1, act: ins('lic'), cam: ZOOM(.12, -.02, .85), fx: { glitch: [[.3, .2, .6]], hum: .6 }, sfx: [[.3, 'sting', .4]] },
    ] },
  { spk: 'rafe', text: 'Folded behind it was a note. In my handwriting.',
    shots: [
      { set: 'insert', w: 1, act: ins('note'), cam: INS, sfx: [[.1, 'paper', .4]] },
    ] },
  { spk: 'rafe', text: "Rafe. Don't take Route 9 tonight. Take Old Mill Road instead. Trust me.", hold: .3,
    shots: [
      { set: 'insert', w: 1, act: ins('note'), cam: ZOOM(0, .05, 1.1), fx: { hum: .8 } },
    ] },
  { spk: 'gloria', text: "He said you'd look confused. He said to tell you he's sorry it took him so long.", hold: .3,
    shots: [
      { set: 'gas', w: 1, act: (S) => { world(S, { w1: 'rafe' }); rafe(S, { ...TAKE, expr: 'worried' }); gloria(S, { expr: 'neutral', head: [.1, 0] }); }, cam: GFACE, fx: { hum: .8 } },
    ] },
  { spk: 'rafe', text: 'I asked her what he looked like. She stared at me for a second, and said...', hold: .3,
    shots: [
      { set: 'gas', w: 1, act: (S) => { world(S, { w1: 'rafe' }); rafe(S, { ...TAKE, expr: 'scared' }); gloria(S, { expr: 'suspicious' }); }, cam: RFACE },
    ] },
  { spk: 'gloria', text: 'Like you, hon. Just a lot older.', hold: 1.5, tail: .6,
    shots: [
      { set: 'gas', w: 1, act: (S) => { world(S, { w1: 'rafe' }); rafe(S, { ...TAKE, expr: 'scared' }); gloria(S, { expr: 'blank', noBlink: true }); }, cam: { p: [-.3, 1.72, 1.5], p2: [-.45, 1.72, 1.6], l: S => wp(S.c.gloria.head, 0, -.1, 0), fov: 50, ap: .004, focus: 1.4 }, fx: { hum: 1.0 } },
      { set: 'gas', w: 1.2, act: (S) => { world(S, { w1: 'rafe' }); rafe(S, { ...TAKE, expr: 'shocked', noBlink: true }); gloria(S, { expr: 'blank', noBlink: true }); }, cam: { p: [-1.3, 4.2, 6.5], p2: [-1.3, 5.2, 8.5], l: [-1.4, 1.2, 1.6], l2: [-1.4, 1.0, 1.2], fov: 46, ap: .001 }, fx: { glitch: [[.5, .3, 1.0]] }, sfx: [[.5, 'hit', .8], [.5, 'sting', .6]] },
    ] },
];
ep.end = { l1: 'A MIX-UP...', l3: 'OR A WARNING FROM MYSELF?', cta: 'Follow for Part 2 ↓', dur: 4.0 };
ep.upload = {
  title: 'A gas station worker returned my wallet… but I already had it 😳 #shorts',
  description: "Halfway through a long drive, the attendant ran out waving a wallet I had supposedly left on her counter that morning. I had never been there before, and my wallet was in my pocket.\nSame face, same name, but born in 1961. Folded inside, a note in my own handwriting: don't take Route 9 tonight. Part 2 coming.\n\n#r-shortz #glitchfiles #glitchinthematrix #creepy #scarystories #gasstation #storytime #unexplained #timetravel #shorts",
  tags: 'r-shortz, glitchfiles, glitchinthematrix, creepy, scarystories, gas station, storytime, unexplained, time travel, animation, shorts, fyp',
};
export default ep;
