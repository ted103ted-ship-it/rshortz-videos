// GLITCH FILES · EP 35 — "6:42"
// A "photos of me I never took" story of the kind r/Glitch_in_the_Matrix is known for, retold in our own words; names, place and details are ours.
import * as THREE from 'three';
import { Char, box, cyl, mat, canvasTex, redraw, rrect, smooth, lerp, wp, rel } from '../engine/lib.js';
import { buildOverlook } from './ep15.js';

// ---------- camera screen insert ----------
function sunsetBg(c, x, y, w, h) {
  const g = c.createLinearGradient(0, y, 0, y + h); g.addColorStop(0, '#3a4478'); g.addColorStop(.55, '#e8956a'); g.addColorStop(.75, '#f5c88a'); g.addColorStop(1, '#4a3a40'); c.fillStyle = g; c.fillRect(x, y, w, h);
  c.fillStyle = '#9a6a58'; for (let i = 0; i < 7; i++) c.fillRect(x + i * w / 7, y + h * .6 - (i % 3) * 14, w / 7 + 2, h * .4);
}
function person(c, x, y, s, col, hair, back) {
  c.fillStyle = col; c.fillRect(x - 22 * s, y - 90 * s, 44 * s, 70 * s); c.fillStyle = '#2b2b33'; c.fillRect(x - 18 * s, y - 20 * s, 36 * s, 40 * s);
  c.fillStyle = back ? hair : '#e0b494'; c.fillRect(x - 17 * s, y - 128 * s, 34 * s, 36 * s); c.fillStyle = hair; c.fillRect(x - 18 * s, y - 132 * s, 36 * s, back ? 36 * s : 10 * s);
}
const PHOTO = {
  couple: c => { sunsetBg(c, 0, 0, 420, 300); c.fillStyle = '#5a3a22'; c.fillRect(0, 250, 420, 10); person(c, 170, 290, .9, '#7a6a5a', '#d8d4ce'); person(c, 245, 290, .9, '#6a4a6a', '#cfcac4'); },
  back: c => { sunsetBg(c, 0, 0, 420, 300); c.fillStyle = '#5a3a22'; c.fillRect(0, 230, 420, 10); person(c, 210, 300, 1.3, '#d0662e', '#1e1410', true); },
  car: c => { c.fillStyle = '#4a4e58'; c.fillRect(0, 0, 420, 300); c.fillStyle = '#26402c'; c.fillRect(0, 0, 420, 120); c.fillStyle = '#e8e8e8'; for (let i = 0; i < 4; i++) c.fillRect(40 + i * 100, 200, 6, 90); c.fillStyle = '#2f6db0'; rrect(c, 120, 150, 180, 80, 14); c.fill(); c.fillStyle = '#9cc8e6'; c.fillRect(150, 160, 120, 30); c.fillStyle = '#111'; c.beginPath(); c.arc(160, 232, 18, 0, 7); c.arc(260, 232, 18, 0, 7); c.fill(); },
  three: c => { sunsetBg(c, 0, 0, 420, 300); c.fillStyle = '#5a3a22'; c.fillRect(0, 250, 420, 10); person(c, 130, 292, .85, '#7a6a5a', '#d8d4ce'); person(c, 210, 292, .85, '#d0662e', '#1e1410'); person(c, 290, 292, .85, '#6a4a6a', '#cfcac4'); },
};
const STAMP = { couple: "12 20 '26  6:37", back: "7 14 '79  6:31", car: "7 14 '79  6:29", three: "12 20 '26  6:42" };
const screenDraw = mode => (c, w, h) => {
  c.fillStyle = '#121214'; c.fillRect(0, 0, w, h);
  c.fillStyle = '#26262a'; rrect(c, 30, 200, w - 60, 560, 40); c.fill();
  c.save(); c.translate(60, 250); c.scale((w - 120) / 420, (w - 120) / 420); PHOTO[mode](c); c.restore();
  const ph = 300 * (w - 120) / 420;
  c.fillStyle = '#ff8a1e'; c.font = '700 34px Courier New'; c.textAlign = 'right'; c.fillText(STAMP[mode], w - 76, 250 + ph - 18);
  c.fillStyle = '#9a9aa2'; c.font = '700 22px Inter'; c.textAlign = 'left'; c.fillText('▶  ' + ({ couple: '0041', back: '0040', car: '0039', three: '0042' })[mode] + ' / 0042', 70, 250 + ph + 50);
  c.fillStyle = '#3a3a40'; for (const x of [140, 270, 400]) { c.beginPath(); c.arc(x, 690, 30, 0, 7); c.fill(); }
};
function buildInsert() {
  const g = new THREE.Group(); const t = canvasTex(540, 960, screenDraw('couple')); g.userData.tex = t;
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(.9, 1.6), new THREE.MeshBasicMaterial({ map: t })); scr.position.set(0, 100, 0); g.add(scr);
  g.add(new THREE.AmbientLight('#ffffff', 1)); return g;
}
const shot = mode => S => { const U = S.set.userData; if (U.mode !== mode) { U.mode = mode; redraw(U.tex, screenDraw(mode)); } };
const INS = { p: [0, 100, 1.75], p2: [0, 99.97, 1.55], l: [0, 100, 0], l2: [0, 99.97, 0], fov: 56, ap: .0005 };

const ep = {
  key: 'ep35', brand: 'GLITCH FILES', tag: 'GLITCH FILES · EP 35', title: '6:42', tint: [1.03, .99, .97],
  speakers: {
    nadia: { name: 'NADIA', role: 'NARRATION', hi: '#ffb37a' },
    walt: { name: 'OLD MAN', role: 'AT THE RAILING', hi: '#b9d0ff', color: '#b9d0ff' },
    june: { name: 'OLD WOMAN', role: 'AT THE RAILING', hi: '#e0b0ff', color: '#e0b0ff' },
  },
  init(E) {
    const ridge = buildOverlook(); E.sets.ridge = ridge; E.sets.insert = buildInsert();
    ridge.children.forEach(o => { if (o.isGroup && Math.abs(o.position.x + 1.9) < .01 && Math.abs(o.position.z + 1.2) < .01) o.visible = false; }); // drop the old trail sign
    const C = E.cast;
    C.nadia = new Char({ name: 'nadia', skin: '#c99a76', hair: '#1e1410', hairStyle: 'long', top: '#d0662e', coat: '#c45a24', pants: '#2e3340', shoes: '#5a3a22' });
    C.walt = new Char({ name: 'walt', skin: '#e8c0a0', hair: '#d8d4ce', hairStyle: 'bald', top: '#7a6a5a', coat: '#6a5a4a', pants: '#3a3a40', glasses: true, brow: '#cfcac4' });
    C.june = new Char({ name: 'june', skin: '#efc9ab', hair: '#cfcac4', hairStyle: 'curly', top: '#6a4a6a', coat: '#5a3a5a', pants: '#2b2b30', brow: '#bdb7b0', blush: true });
    const P = E.props;
    P.cam = new THREE.Group(); P.cam.add(box(.2, .12, .07, '#1c1c20')); const lens = cyl(.035, .05, mat('#2a2a30')); lens.rotation.x = Math.PI / 2; lens.position.z = .055; P.cam.add(lens);
    P.cam.add(box(.12, .08, .005, mat('#6a8aa8', { emissive: '#6a8aa8', ei: .6 }), 0, 0, -.038));
    E.scene.add(P.cam);
  },
};

// ---------- staging ----------
const WALT = { x: -.35, z: .4, ry: Math.PI }, JUNE = { x: .35, z: .4, ry: Math.PI };
const NADIA = { x: .1, z: -1.7, ry: 0 };
const stage = (S, o = {}) => {
  const k = o.step || 0;
  S.c.walt.pose({ ...WALT, z: WALT.z - k * 1.0, t: S.t, expr: 'happy', head: [0, .05], walk: o.walking ? S.t : null, ...(o.walt || {}) });
  S.c.june.pose({ ...JUNE, z: JUNE.z - k * 1.0, t: S.t, expr: 'happy', head: [0, .05], walk: o.walking ? S.t + .5 : null, ...(o.june || {}) });
  if (o.pose) { S.c.walt.pose({ armL: [-.4, -.9] }); S.c.june.pose({ armR: [-.4, .9] }); }
  const n = S.c.nadia, cam = S.p.cam;
  if (o.nadia === false) { n.pose({ visible: false }); cam.visible = false; return; }
  n.pose({ ...NADIA, t: S.t, expr: 'neutral', head: [0, .05], ...(o.camUp ? { armR: [-1.5, -.25], armL: [-1.5, .25] } : {}), ...(o.n || {}) });
  cam.visible = !!o.camUp;
  if (o.camUp) { if (cam.parent !== n.handR) n.hold(cam); cam.position.set(.08, -.08, .08); cam.rotation.set(1.5, 0, 0); }
};
const WIDE = { p: [-1.6, 2.2, -4.6], p2: [-1.2, 2.0, -3.9], l: [0, 1.1, .6], fov: 50, ap: .001, focus: 4 };
const COUPLE = { p: [.3, 1.75, -3.0], p2: [.25, 1.72, -2.7], l: [0, 1.5, .4], fov: 48, ap: .002, focus: 3.2 };
const OVER = { p: [1.7, 1.85, -3.4], p2: [1.55, 1.8, -3.1], l: [-.1, 1.35, .2], fov: 46, ap: .002, focus: 3.2 };
const NFACE = { p: [1.5, 1.85, .1], p2: [1.4, 1.82, -.05], l: S => wp(S.c.nadia.head, 0, .2, 0), fov: 52, ap: .004 };
const JFACE = { p: [1.0, 1.8, -1.7], p2: [.95, 1.78, -1.45], l: S => wp(S.c.june.head, 0, .2, 0), fov: 40, ap: .005 };

ep.beats = [
  { spk: 'nadia', text: 'I drove up to Hollis Point to watch the sunset. It was just me, and an older couple standing at the railing.', flag: 'SUNDAY · 6:31 PM', hold: .2,
    shots: [
      { set: 'ridge', w: 1.3, amb: 'road', act: (S, u) => { stage(S, { walt: { ry: 0, head: [0, 0] }, june: { ry: 0, head: [0, 0] }, nadia: false }); S.c.nadia.pose({ x: .1, z: lerp(-5, -2.2, smooth(u)), ry: 0, walk: S.t, t: S.t, expr: 'happy' }); }, cam: WIDE, fx: { fadeIn: .6 }, sfx: [[.2, 'step', .25], [.5, 'step', .25]] },
    ] },
  { spk: 'walt', text: 'Excuse me, miss. Would you mind taking our picture?',
    shots: [{ set: 'ridge', w: 1, act: (S) => { stage(S, { nadia: false }); }, cam: COUPLE }] },
  { spk: 'nadia', text: "They seemed sweet. But there was only one car in the lot. Mine. And the only road up was the one I'd just driven.",
    shots: [
      { set: 'ridge', w: 1, act: (S) => { stage(S, { nadia: false }); }, cam: { ...COUPLE, p: [-.6, 1.8, -3.4], p2: [-.5, 1.78, -3.1] } },
      { set: 'ridge', w: 1, act: (S) => { stage(S, { n: { expr: 'suspicious', head: [-.4, .05] } }); }, cam: NFACE, fx: { hum: .4 } },
    ] },
  { spk: 'nadia', text: "Sure. He handed me this chunky old digital camera. I took two, then flicked back to check they weren't blurry.",
    shots: [
      { set: 'ridge', w: 1.2, act: (S) => { stage(S, { camUp: true, pose: true }); }, cam: OVER, sfx: [[.4, 'tick', .6], [.7, 'tick', .6]] },
      { set: 'insert', w: 1, act: shot('couple'), cam: INS, sfx: [[.5, 'tick', .3]] },
    ] },
  { spk: 'nadia', text: 'The picture before theirs was of me. Standing at this railing. Alone, from behind. In this exact jacket.',
    shots: [
      { set: 'insert', w: 1.3, act: shot('back'), cam: INS, fx: { glitch: [[.1, .3, .8]], hum: .5 }, sfx: [[.1, 'sting', .5]] },
      { set: 'ridge', w: 1, act: (S) => { stage(S, { camUp: true, n: { expr: 'shocked', head: [0, .2] } }); }, cam: NFACE, fx: { hum: .6 } },
    ] },
  { spk: 'nadia', text: 'Before that, my car, parked down in this lot. And the date stamp on both of them said nineteen seventy-nine.',
    shots: [
      { set: 'insert', w: 1, act: shot('car'), cam: INS, sfx: [[.1, 'tick', .3]] },
      { set: 'insert', w: 1, act: shot('back'), cam: { ...INS, p: [.12, 99.72, .9], p2: [.12, 99.72, .75], l: [.12, 99.72, 0], l2: [.12, 99.72, 0] }, fx: { hum: .8 } },
    ] },
  { spk: 'june', text: "Keep going, dear. There's one more.", hold: .3,
    shots: [{ set: 'ridge', w: 1, act: (S) => { stage(S, { camUp: true, june: { expr: 'happy', noBlink: true, head: [.15, 0] } }); S.c.walt.pose({ visible: false }); }, cam: JFACE, fx: { hum: .9 } }] },
  { spk: 'nadia', text: "My thumb didn't want to press the button. I pressed it anyway.",
    shots: [{ set: 'ridge', w: 1, act: (S) => { stage(S, { camUp: true, n: { expr: 'scared', head: [0, .25] } }); }, cam: NFACE, sfx: [[.8, 'tick', .5]] }] },
  { spk: 'nadia', text: 'The last one was the three of us. Arm in arm. Smiling. And the stamp said today. Six forty-two.',
    shots: [
      { set: 'insert', w: 1.4, act: shot('three'), cam: INS, fx: { hum: 1.0 }, sfx: [[.1, 'tick', .3]] },
      { set: 'insert', w: 1, act: shot('three'), cam: { ...INS, p: [.18, 99.72, .85], p2: [.18, 99.72, .7], l: [.18, 99.72, 0], l2: [.18, 99.72, 0] }, sfx: [[.2, 'drone', .4]] },
    ] },
  { spk: 'nadia', text: 'I looked at my watch. Six thirty-eight.', hold: .4,
    shots: [{ set: 'ridge', w: 1, act: (S) => { stage(S, { n: { expr: 'scared', armL: [-1.4, .4], head: [0, .25] } }); }, cam: NFACE, sfx: [[.2, 'tick', .5], [.6, 'tick', .5]] }] },
  { spk: 'walt', text: 'Four minutes, dear. Then we can all go home.', hold: 1.2, tail: .6,
    shots: [
      { set: 'ridge', w: 1, act: (S, u) => { stage(S, { step: smooth(u) * .8, walking: u < .9, walt: { expr: 'blank', noBlink: true }, june: { expr: 'blank', noBlink: true }, nadia: false }); }, cam: { p: [.1, 1.25, -3.3], p2: [.1, 1.2, -3.1], l: [0, 1.8, 0], fov: 52, ap: .002, focus: 2.5 }, fx: { hum: 1.2 }, sfx: [[.2, 'step', .4], [.55, 'step', .4]] },
      { set: 'ridge', w: 1, act: (S) => { stage(S, { step: .8, walt: { expr: 'blank', noBlink: true }, june: { expr: 'blank', noBlink: true }, n: { expr: 'shocked', noBlink: true } }); }, cam: { p: [-3.4, 2.0, -3.2], p2: [-3.1, 1.95, -2.9], l: [0, 1.3, -.4], fov: 48, ap: .001, focus: 4 }, fx: { glitch: [[.6, .35, 1.0]] }, sfx: [[.6, 'hit', .8], [.6, 'sting', .6]] },
    ] },
];
ep.end = { l1: 'A COINCIDENCE...', l3: 'OR A COUNTDOWN?', cta: 'Follow for Part 2 ↓', dur: 4.0 };
ep.upload = {
  title: "An old couple asked me to take their photo… the camera was full of pictures of ME 📷 #shorts",
  description: "Sunset at a lookout. An older couple asked me to take their picture with their old digital camera.\nWhen I flicked back to check it, the photo before was me, at that railing, in my jacket, dated 1979. Then my car. Then one last photo of the three of us, stamped 6:42 today.\nMy watch said 6:38. Part 2 coming.\n\n#r-shortz #glitchfiles #glitchinthematrix #creepy #scarystories #photo #storytime #unexplained #timeslip #shorts",
  tags: 'r-shortz, glitchfiles, glitchinthematrix, creepy, scarystories, photo, storytime, unexplained, timeslip, animation, shorts, fyp',
};
export default ep;
