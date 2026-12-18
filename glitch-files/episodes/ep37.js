// GLITCH FILES · EP 37 — "Forty-Two"
// A "notes in my own handwriting I never wrote" story of the kind r/Glitch_in_the_Matrix is known for, retold in our own words; names, places and details are ours.
import * as THREE from 'three';
import { Char, box, mat, canvasTex, redraw, scrawl, smooth, lerp, wp, rng } from '../engine/lib.js';
import { buildApartment } from './ep19.js';

const noteTex = (c, w, h) => { c.fillStyle = '#f2d84a'; c.fillRect(0, 0, w, h); c.strokeStyle = '#2a3a8a'; c.lineWidth = 3; for (let i = 0; i < 3; i++) { c.beginPath(); c.moveTo(10, 20 + i * 14); for (let x = 10; x < w - 10; x += 6) c.lineTo(x, 20 + i * 14 + Math.sin(x * .7 + i) * 3); c.stroke(); } };
const NOTES = {
  three: [['You already ate.', -.12], ["Don't open the window.", .06], ['Count the notes.', -.04]],
  pillow: [['STOP COUNTING.', 0], ['HE NOTICES.', 0]],
};
const insDraw = mode => (c, w, h) => {
  c.fillStyle = '#2a2420'; c.fillRect(0, 0, w, h);
  if (mode === 'three') NOTES.three.forEach(([t, r], i) => { c.save(); c.translate(w / 2, 190 + i * 270); c.rotate(r); c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(-196, -106, 400, 220); c.fillStyle = '#d8c040'; c.fillRect(-200, -110, 400, 220); scrawl(c, t, -175, 10, 40, '#1b2a6b', 11 + i); c.restore(); });
  else { c.fillStyle = '#dcd6cc'; c.fillRect(0, 0, w, h); c.save(); c.translate(w / 2, h / 2 - 40); c.rotate(-.05); c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(-206, -206, 420, 420); c.fillStyle = '#d8c040'; c.fillRect(-210, -210, 420, 420); scrawl(c, 'STOP COUNTING.', -180, -40, 50, '#1b2a6b', 41); scrawl(c, 'HE NOTICES.', -150, 70, 56, '#1b2a6b', 42); c.restore(); }
};
function buildInsert() {
  const g = new THREE.Group(); const t = canvasTex(540, 960, insDraw('three')); g.userData.tex = t;
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(.9, 1.6), new THREE.MeshBasicMaterial({ map: t })); scr.position.set(0, 100, 0); g.add(scr);
  g.add(new THREE.AmbientLight('#ffffff', 1)); return g;
}
const ins = mode => S => { const U = S.set.userData; if (U.mode !== mode) { U.mode = mode; redraw(U.tex, insDraw(mode)); } };
const INS = { p: [0, 100, 1.75], p2: [0, 99.97, 1.55], l: [0, 100, 0], l2: [0, 99.97, 0], fov: 56, ap: .0005 };

// where the notes stick: [x, y, z, rx, ry]
const SPOTS = [
  [3.35, 1.55, -2.73, 0, 0], [3.7, 1.35, -2.73, 0, 0], [3.45, 1.05, -2.73, 0, 0], [3.75, 1.7, -2.73, 0, 0], [3.3, .75, -2.73, 0, 0],
  [3.0, 1.12, -2.96, 0, 0], [1.9, 2.3, -3.11, 0, 0], [2.6, 2.15, -3.11, 0, 0], [3.2, 2.35, -3.11, 0, 0], [1.6, .6, -2.83, 0, 0], [2.4, .5, -2.83, 0, 0],
  [-2.2, 1.9, -3.4, 0, 0], [-1.4, 1.5, -3.4, 0, 0], [-1.8, 1.15, -3.4, 0, 0], [-.45, 1.5, -3.43, 0, 0], [1.05, 1.65, -3.43, 0, 0], [1.1, 1.2, -3.43, 0, 0],
  [-1.0, .49, 1.3, -Math.PI / 2, .3], [-.3, .49, 1.6, -Math.PI / 2, -.2], [-.8, .49, 1.7, -Math.PI / 2, .1], [-.1, .49, 1.25, -Math.PI / 2, .5],
  [-1.8, 1.5, 3.12, 0, Math.PI], [-.7, 1.05, 3.12, 0, Math.PI], [-1.3, .6, 3.12, 0, Math.PI], [-.3, 1.7, 3.12, 0, Math.PI],
  [-.9, .9, -.17, 0, 0], [-.2, .85, -.17, 0, 0], [3.94, 1.4, -1.4, 0, -Math.PI / 2], [3.94, 1.0, -2.0, 0, -Math.PI / 2], [3.94, 1.7, 1.2, 0, -Math.PI / 2], [3.94, 1.2, 2.2, 0, -Math.PI / 2],
  [-3.94, 1.5, -1.0, 0, Math.PI / 2], [-3.94, 1.1, -.2, 0, Math.PI / 2], [-3.94, 1.8, 1.4, 0, Math.PI / 2], [-3.94, 1.3, 2.4, 0, Math.PI / 2],
  [2.2, 1.3, 3.43, 0, Math.PI], [2.9, 1.6, 3.43, 0, Math.PI], [1.4, 1.0, 3.43, 0, Math.PI], [3.2, 1.0, 3.43, 0, Math.PI], [.4, 1.5, 3.43, 0, Math.PI], [1.0, 1.9, 3.43, 0, Math.PI],
];

const ep = {
  key: 'ep37', brand: 'GLITCH FILES', tag: 'GLITCH FILES · EP 37', title: 'FORTY-TWO', tint: [1.02, 1.0, .98],
  speakers: {
    iris: { name: 'IRIS', role: 'NARRATION', hi: '#ffd860' },
    him: { name: '???', role: 'IN THE KITCHEN', hi: '#9a9aa8', color: '#b0b0c0' },
  },
  init(E) {
    const apt = buildApartment(); E.sets.apt = apt; E.sets.insert = buildInsert();
    const C = E.cast;
    C.iris = new Char({ name: 'iris', skin: '#d8a888', hair: '#2a1a12', hairStyle: 'ponytail', top: '#6a4a8a', pants: '#2e3340', shoes: '#e8e8e8' });
    C.him = new Char({ name: 'him', skin: '#c89a7a', hair: '#1a1410', hairStyle: 'short', top: '#1e2026', pants: '#1a1a1e', shoes: '#111' });
    const P = E.props, nm = new THREE.MeshStandardMaterial({ map: canvasTex(64, 64, noteTex), roughness: .9, side: THREE.DoubleSide });
    P.notes = SPOTS.map(([x, y, z, rx, ry], i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(.13, .13), nm); m.position.set(x, y, z); m.rotation.set(rx, ry, ((i * 37) % 11 - 5) * .03, 'YXZ'); apt.add(m); return m; });
    P.pillowNote = new THREE.Mesh(new THREE.PlaneGeometry(.16, .16), nm); P.pillowNote.position.set(5.95, .6, -3.0); P.pillowNote.rotation.set(-Math.PI / 2, 0, .2); apt.add(P.pillowNote);
    P.bag = box(.4, .5, .3, mat('#2a2a2a', { rough: .6 }), 1.5, .25, -2.3); apt.add(P.bag);
  },
};

// ---------- staging ----------
const D = S => S.set.userData;
const room = (S, o = {}) => {
  const d = D(S), day = o.day;
  d.setKitchen(!day); d.setBedDoor(o.bedDoor ?? 1.3);
  d.lamp.intensity = day ? .3 : 2.0; d.fill.intensity = day ? 2.8 : 1.6; d.hallLamp.intensity = .6;
  const n = o.notes ?? SPOTS.length; S.p.notes.forEach((m, i) => { m.visible = i < n; });
  S.p.pillowNote.visible = !!o.pillow; S.p.bag.visible = !day;
  if (!o.him) S.c.him.pose({ visible: false }); else S.c.him.pose({ x: 3.35, z: -2.15, ry: Math.PI, t: S.t, expr: 'neutral', armR: [-1.2, -.1], ...o.him });
};
const iris = (S, o = {}) => S.c.iris.pose({ x: .3, z: -1.6, ry: 0, t: S.t, expr: 'neutral', head: [0, .05], ...o });
const WIDE = { p: [-3.2, 2.7, 3.0], p2: [-2.8, 2.6, 2.6], l: [1.2, .9, -1.8], fov: 54, ap: .001, focus: 5 };
const FRIDGE = { p: [2.2, 1.6, -.6], p2: [2.4, 1.55, -.9], l: [3.4, 1.25, -2.75], fov: 44, ap: .003, focus: 2.4 };
const IFACE = { p: S => wp(S.c.iris.head, .5, .05, 2.3), p2: S => wp(S.c.iris.head, .4, .05, 2.1), l: S => wp(S.c.iris.head, 0, .1, 0), fov: 46, ap: .004 };

ep.beats = [
  { spk: 'iris', text: "I live alone. Fourth floor, one bedroom. I'm telling you that first, because it matters.", flag: 'TUESDAY · 7:05 PM', hold: .2,
    shots: [
      { set: 'apt', w: 1.3, act: (S, u) => { room(S, { notes: 0 }); iris(S, { z: lerp(-4.6, -1.6, smooth(u)), walk: u < .95 ? S.t : null }); }, cam: WIDE, fx: { fadeIn: .6 }, sfx: [[.1, 'doors', .3], [.4, 'step', .2], [.7, 'step', .2]] },
    ] },
  { spk: 'iris', text: 'When I got home from work, there were sticky notes everywhere. The fridge. The kettle. The windows. All in my handwriting.',
    shots: [
      { set: 'apt', w: 1, act: (S) => { room(S); iris(S, { expr: 'shocked', head: [.3, 0] }); }, cam: { p: [.3, 1.9, 2.4], p2: [.4, 1.85, 2.1], l: [.6, 1.3, -2.4], fov: 52, ap: .002, focus: 4 }, sfx: [[.2, 'sting', .3]] },
      { set: 'apt', w: 1, act: (S) => { room(S); iris(S, { visible: false }); }, cam: FRIDGE },
      { set: 'apt', w: 1, act: (S) => { room(S); iris(S, { visible: false }); }, cam: { p: [-1.3, 1.6, -1.6], p2: [-1.5, 1.55, -1.8], l: [-1.8, 1.5, -3.4], fov: 46, ap: .003 } },
    ] },
  { spk: 'iris', text: "Little things. You already ate. Don't open the window. Count the notes.",
    shots: [{ set: 'insert', w: 1, act: ins('three'), cam: { ...INS, p: [0, 100, 1.8], p2: [0, 99.95, 1.6] }, fx: { hum: .4 }, sfx: [[.1, 'paper', .4]] }] },
  { spk: 'iris', text: 'So I did. Forty-one. I tore down every single one, threw them all out, and went to bed.',
    shots: [
      { set: 'apt', w: 1.2, act: (S, u) => { room(S, { notes: Math.round(lerp(SPOTS.length, 5, smooth(u))) }); iris(S, { x: 3.45, z: -2.1, ry: Math.PI, armR: [-2.0 + Math.sin(S.t * 6) * .3, -.1], expr: 'suspicious' }); }, cam: { p: [1.0, 1.9, .2], p2: [1.15, 1.85, 0], l: [3.4, 1.35, -2.4], fov: 54, ap: .002, focus: 2.5 }, sfx: [[.2, 'paper', .5], [.5, 'paper', .5], [.8, 'paper', .5]] },
      { set: 'apt', w: 1, act: (S) => { room(S, { notes: 0, day: false }); D(S).lamp.intensity = .3; D(S).fill.intensity = .5; D(S).setKitchen(false); iris(S, { visible: false }); }, cam: { ...WIDE, p2: [-2.9, 2.6, 2.7] } },
    ] },
  { spk: 'iris', text: 'I checked the locks twice. Chain on. Windows shut. Nobody was getting in.',
    shots: [{ set: 'apt', w: 1, act: (S) => { room(S, { notes: 0 }); D(S).lamp.intensity = .5; D(S).fill.intensity = .6; D(S).setKitchen(false); iris(S, { x: .3, z: -2.9, ry: Math.PI, armR: [-1.5, -.1], expr: 'worried' }); }, cam: { p: [1.4, 1.8, -.2], p2: [1.3, 1.75, -.4], l: [.3, 1.3, -3.2], fov: 50, ap: .003 }, sfx: [[.3, 'drawer', .4], [.7, 'tick', .4]] }] },
  { spk: 'iris', text: 'In the morning, there were forty-two.', hold: .4,
    shots: [{ set: 'apt', w: 1, act: (S) => { room(S, { day: true }); iris(S, { visible: false }); }, cam: { ...WIDE, p: [-2.6, 2.4, 2.6], p2: [-2.2, 2.3, 2.2] }, fx: { glitch: [[.05, .3, .8]], hum: .6 }, sfx: [[.05, 'hit', .6]] }] },
  { spk: 'iris', text: 'All forty-one were back. Exactly where they were. And there was a new one. Stuck to my pillow, right beside my face.',
    shots: [
      { set: 'apt', w: 1, act: (S) => { room(S, { day: true }); iris(S, { visible: false }); }, cam: FRIDGE, fx: { hum: .7 } },
      { set: 'apt', w: 1.2, act: (S) => { room(S, { day: true, pillow: true }); iris(S, { x: 6.4, z: -.95, y: .05, ry: 0, sit: true, seatH: .5, expr: 'scared', head: [-.9, .3] }); }, cam: { p: [4.6, 1.9, .6], p2: [4.7, 1.85, .45], l: [6.3, .9, -1.6], fov: 56, ap: .002, focus: 2.6 }, sfx: [[.3, 'drone', .4]] },
      { set: 'apt', w: .8, act: (S) => { room(S, { day: true, pillow: true }); iris(S, { visible: false }); }, cam: { p: [5.6, 1.25, -1.9], p2: [5.65, 1.15, -2.1], l: [5.95, .6, -3.0], fov: 40, ap: .004 } },
    ] },
  { spk: 'iris', text: 'It said: stop counting. He notices.', hold: .4,
    shots: [{ set: 'insert', w: 1, act: ins('pillow'), cam: INS, fx: { hum: .9 }, sfx: [[.1, 'paper', .4]] }] },
  { spk: 'iris', text: 'Then I smelled coffee.',
    shots: [{ set: 'apt', w: 1, act: (S) => { room(S, { day: true, pillow: true }); iris(S, { x: 6.4, z: -.95, y: .05, ry: 0, sit: true, seatH: .5, expr: 'worried', head: [-.6, 0] }); }, cam: { p: [7.2, 1.7, .8], p2: [7.1, 1.7, .65], l: S => wp(S.c.iris.head, 0, .1, 0), fov: 54, ap: .004 }, sfx: [[.3, 'clink', .3]] }] },
  { spk: 'iris', text: 'And a spoon, tapping against a mug.',
    shots: [{ set: 'apt', w: 1, act: (S) => { room(S, { day: true, him: { armR: [-1.4, -.2] } }); iris(S, { visible: false }); }, cam: { p: [2.2, 1.4, -1.4], p2: [2.3, 1.38, -1.5], l: [3.0, 1.05, -3.0], fov: 44, ap: .004 }, sfx: [[.1, 'clink', .4], [.4, 'clink', .4], [.7, 'clink', .4]] }] },
  { spk: 'him', text: "Morning, babe. You're up early. Who keeps leaving all these notes?", hold: .4,
    shots: [
      { set: 'apt', w: 1, act: (S) => { room(S, { day: true, him: { head: [0, 0] } }); iris(S, { visible: false }); D(S).kettle.visible = true; }, cam: { p: [.6, 1.9, .6], p2: [.8, 1.88, .4], l: [3.35, 1.35, -2.2], fov: 50, ap: .003, focus: 2.4 }, fx: { hum: 1.0 }, sfx: [[.1, 'clink', .3]] },
    ] },
  { spk: 'iris', text: "His voice was coming from my kitchen. And I live alone.", hold: 1.2, tail: .6,
    shots: [
      { set: 'apt', w: 1, act: (S) => { room(S, { day: true, pillow: true }); iris(S, { x: 6.4, z: -.95, y: .05, ry: 0, sit: true, seatH: .5, expr: 'shocked', noBlink: true, head: [-.9, 0] }); }, cam: { p: [7.2, 1.7, .8], p2: [7.05, 1.7, .6], l: S => wp(S.c.iris.head, 0, .1, 0), fov: 50, ap: .004 }, fx: { hum: 1.2 } },
      { set: 'apt', w: 1.2, act: (S, u) => { room(S, { day: true, him: { ry: lerp(Math.PI, 5.41, smooth(u * 1.4)), head: [.3, 0], expr: 'blank', noBlink: true } }); iris(S, { visible: false }); }, cam: { p: [.6, 1.9, .6], p2: [1.0, 1.88, .2], l: [3.35, 1.45, -2.2], fov: 48, ap: .003, focus: 2.2 }, fx: { glitch: [[.75, .35, 1.0]] }, sfx: [[.75, 'hit', .8], [.75, 'sting', .6]] },
    ] },
];
ep.end = { l1: 'A STRANGER...', l3: 'OR SOMEONE SHE FORGOT?', cta: 'Follow for Part 2 ↓', dur: 4.0 };
ep.upload = {
  title: 'I live ALONE… so who keeps leaving notes in my handwriting? 📝 #shorts',
  description: "I came home to sticky notes all over my apartment, all in my own handwriting. One said: count the notes. Forty-one.\nI tore them all down. In the morning there were forty-two, and the new one was on my pillow.\nThen a man's voice called from my kitchen. I live alone. Part 2 coming.\n\n#r-shortz #glitchfiles #glitchinthematrix #creepy #scarystories #apartment #storytime #unexplained #notes #shorts",
  tags: 'r-shortz, glitchfiles, glitchinthematrix, creepy, scarystories, apartment, storytime, unexplained, notes, animation, shorts, fyp',
};
export default ep;
