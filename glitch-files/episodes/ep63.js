// GLITCH FILES · EP 63 — "For You"
// A "every phone in the room rang for me" story of the kind r/Glitch_in_the_Matrix is known for, retold in our own words; names, library and details are ours.
import * as THREE from 'three';
import { Char, box, mat, smooth, lerp, seg, clamp, wp, phone, redraw, rrect } from '../engine/lib.js';
import { buildLibrary } from './ep14.js';

const TOP = .76, SEAT = .46, PH = .006;   // table top, chair seat top, half the phone's thickness
const TA = { x: -2.2, z: 1.2 }, TB = { x: 2.6, z: 1.5 };
// who sits where (ry 0 faces +z, ry PI faces -z)
const SEATS = {
  tess: { x: -1.95, z: 1.88, ry: Math.PI },
  man: { x: -2.4, z: .52, ry: 0 },
  wom: { x: 2.45, z: 2.18, ry: Math.PI },
  old: { x: 2.8, z: .82, ry: 0 },
};
// where each phone lies on its table (screen up)
const SPOTS = { tess: [-1.45, 1.45], man: [-2.9, .95], wom: [2.35, 1.82], old: [2.9, 1.2], lib: [-.1, -.8] };
const DESK = 1.11;

let SCR = { mode: 'off', t: 0 };
const drawCall = (c, w, h) => {
  c.fillStyle = '#000'; c.fillRect(0, 0, w, h);
  if (SCR.mode === 'off') return;
  const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#16324a'); gr.addColorStop(1, '#0a1520'); c.fillStyle = gr; c.fillRect(0, 0, w, h);
  c.fillStyle = '#cfe0f0'; c.textAlign = 'center'; c.font = '26px sans-serif'; c.fillText('incoming call', w / 2, 120);
  c.fillStyle = '#fff'; c.font = 'bold 44px sans-serif'; c.fillText('UNKNOWN', w / 2, 180);
  const p = 1 + Math.sin(SCR.t * 9) * .08; c.fillStyle = 'rgba(255,255,255,.18)'; c.beginPath(); c.arc(w / 2, 340, 70 * p, 0, 7); c.fill();
  c.fillStyle = '#e8eef4'; c.beginPath(); c.arc(w / 2, 340, 50, 0, 7); c.fill(); c.fillStyle = '#16324a'; c.font = 'bold 40px sans-serif'; c.fillText('?', w / 2, 354);
  if (SCR.mode === 'ring') { c.fillStyle = '#d83a3a'; c.beginPath(); c.arc(w * .27, 600, 42, 0, 7); c.fill(); c.fillStyle = '#2ec05a'; c.beginPath(); c.arc(w * .73, 600, 42, 0, 7); c.fill(); }
  else { c.fillStyle = '#d83a3a'; c.beginPath(); c.arc(w / 2, 600, 42, 0, 7); c.fill(); c.fillStyle = '#cfe0f0'; c.font = '28px sans-serif'; c.fillText('0:' + String(Math.floor(SCR.t) % 60).padStart(2, '0'), w / 2, 240); }
};

const ep = {
  key: 'ep63', brand: 'GLITCH FILES', tag: 'GLITCH FILES · EP 63', title: 'FOR YOU', tint: [1.03, 1.0, .97],
  speakers: { tess: { name: 'TESS', role: 'NARRATION', hi: '#ffd59a' }, man: { name: 'MAN ACROSS THE TABLE', role: 'STRANGER', hi: '#9fe0ff', color: '#9fe0ff' } },
  init(E) {
    const g = E.sets.lib = buildLibrary(), ud = g.userData;
    // two reading tables with chairs
    const wood = mat('#6b4628', { rough: .55 }), dark = mat('#4a3020', { rough: .7 });
    for (const t of [TA, TB]) {
      g.add(box(1.7, .05, .95, wood, t.x, TOP - .025, t.z));
      for (const sx of [-.75, .75]) for (const sz of [-.38, .38]) g.add(box(.06, TOP - .05, .06, dark, t.x + sx, (TOP - .05) / 2, t.z + sz));
      // green reading lamp at the far end of the table
      const lx = t === TA ? -.65 : .65;
      g.add(box(.12, .02, .12, mat('#b08a3a', { metal: .8, rough: .3 }), t.x + lx, TOP + .01, t.z - .35));
      g.add(box(.02, .28, .02, mat('#b08a3a', { metal: .8, rough: .3 }), t.x + lx, TOP + .16, t.z - .35));
      g.add(box(.28, .07, .12, mat('#1f6b3a', { rough: .3 }), t.x + lx, TOP + .32, t.z - .35));
      const l = new THREE.PointLight('#ffd89a', .55, 2.6, 1.8); l.position.set(t.x + lx, TOP + .26, t.z - .35); g.add(l);
    }
    for (const s of Object.values(SEATS)) {
      const back = s.ry === 0 ? -1 : 1; // the chair back sits behind the sitter
      g.add(box(.46, .05, .44, dark, s.x, SEAT - .025, s.z + back * .04));
      for (const sx of [-.2, .2]) for (const sz of [-.18, .18]) g.add(box(.04, SEAT - .05, .04, dark, s.x + sx, (SEAT - .05) / 2, s.z + back * .04 + sz));
      g.add(box(.46, .5, .04, dark, s.x, SEAT + .25, s.z + back * .25));
    }
    // books lying on the tables
    g.add(box(.22, .04, .3, mat('#7a2a2a'), -2.75, TOP + .02, 1.25)); g.add(box(.2, .03, .28, mat('#2a4a6a'), -1.6, TOP + .015, 1.05));
    g.add(box(.22, .05, .3, mat('#3a5a3a'), 2.0, TOP + .025, 1.45));
    const C = E.cast;
    C.tess = new Char({ name: 'tess', skin: '#e2b08c', hair: '#2a1a12', hairStyle: 'long', top: '#b05a3a', pants: '#2e3240', shoes: '#3a2a20' });
    C.man = new Char({ name: 'man', skin: '#a8724e', hair: '#1a1410', hairStyle: 'short', top: '#3a4a6a', pants: '#2a2a2e', beard: '#1a1410', glasses: true });
    C.wom = new Char({ name: 'wom', skin: '#f0cfb0', hair: '#c9a060', hairStyle: 'ponytail', top: '#6a8a5a', pants: '#3a3a44' });
    C.old = new Char({ name: 'old', skin: '#d9a27a', hair: '#cfcfcf', hairStyle: 'bald', top: '#7a6a5a', pants: '#3a3430', glasses: true });
    C.lib = new Char({ name: 'lib', skin: '#6b4430', hair: '#d8d4cc', hairStyle: 'bun', top: '#5a3f6a', pants: '#2e2a36', glasses: true });
    E.props.ph = {};
    for (const k of Object.keys(SPOTS)) { const p = phone(drawCall); p.userData.screen.material.emissiveIntensity = .8; E.scene.add(p); E.props.ph[k] = p; }
  },
};

// ---------- staging ----------
const headOf = (S, k, dy = .25) => wp(S.c[k].head, 0, dy, 0);
// a phone lying flat on its table, buzzing in place (never leaves the surface)
const onTable = (S, k, buzz) => {
  const p = S.p.ph[k], [x, z] = SPOTS[k], y = (k === 'lib' ? DESK : TOP) + PH;
  if (p.parent !== S.E.scene) S.E.scene.add(p);
  const j = buzz ? Math.sin(S.t * 90) * .002 : 0;
  p.position.set(x + j, y, z); p.rotation.set(-Math.PI / 2, 0, (k === 'man' || k === 'old') ? Math.PI : 0);
};
const inHand = (S, k, look) => {
  const p = S.p.ph[k], gp = S.c[k].grip('R', .045, .02);
  if (p.parent !== S.E.scene) S.E.scene.add(p);
  p.position.set(gp[0], gp[1], gp[2]); p.lookAt(...look);
};
const atEar = (S, k) => {
  const p = S.p.ph[k], h = S.c[k].head;
  if (p.parent !== h) h.add(p);
  p.position.set(-.28, .22, .02); p.rotation.set(0, -Math.PI / 2, 0);
};
// forearms resting on the table top, solved from the shoulder height
const rest = (C) => { const sy = C.shoulder('R')[1]; return -Math.acos(clamp((sy - (TOP + .06)) / .64, -1, 1)); };
const sitter = (S, k, o = {}) => {
  const C = S.c[k], s = SEATS[k];
  const base = { ...s, sit: true, seatH: SEAT, t: S.t, expr: o.expr || 'neutral', head: o.head || [0, .3], noBlink: !!o.stare, lean: o.lean ?? .05 };
  C.pose(base); const a = rest(C);
  C.pose({ ...base, armL: o.armL || [a, .12], armR: o.armR || [a, -.08] });
};
const lib = (S, o = {}) => { S.c.lib.pose({ x: .1, z: -1.55, ry: 0, t: S.t, expr: o.expr || 'neutral', head: o.head || [0, .2], noBlink: !!o.stare, armL: [-.15, .1], armR: o.armR || [-.15, -.1] }); };
// st: { ring, screen mode, holders: { k: 'out' | 'ear' | 'reach' }, take }
const room = (S, o = {}) => {
  SCR = { mode: o.scr || (o.ring ? 'ring' : 'off'), t: S.t };
  const h = o.hold || {};
  for (const k of Object.keys(SPOTS)) { redraw(S.p.ph[k].userData.tex, drawCall); S.p.ph[k].visible = true; }
  // everyone at their places
  const tessHead = headOf(S, 'tess', .2);
  sitter(S, 'man', h.man === 'out' ? { armR: [-1.45, -.05], lean: .3, head: [.05, .25], stare: true, expr: 'neutral' } : h.man === 'ear' ? { armL: [-2.6, .55], head: [0, .25] } : { head: o.look ? [0, .05] : [0, .35] });
  sitter(S, 'wom', h.wom === 'out' ? { armR: [-1.4, -.35], head: [-.6, .1], stare: true } : { head: o.look ? [-.7, .05] : [0, .35] });
  sitter(S, 'old', h.old === 'out' ? { armR: [-1.4, .35], head: [.4, .05], stare: true } : { head: o.look ? [.5, .05] : [0, .35] });
  lib(S, h.lib === 'out' ? { armR: [-1.4, .2], head: [.3, .1], stare: true } : { head: o.look ? [.35, .1] : [0, .25] });
  sitter(S, 'tess', o.tess || {});
  for (const k of ['man', 'wom', 'old', 'lib']) {
    if (h[k] === 'out') inHand(S, k, tessHead);
    else if (h[k] === 'ear') atEar(S, k);
    else onTable(S, k, o.ring);
  }
  if (o.tessPhone === 'ear') { atEar(S, 'tess'); S.p.ph.man.visible = false; }
  else onTable(S, 'tess', o.ring);
};
const WIDE = { p: [-4.7, 2.5, 3.1], p2: [-4.4, 2.4, 2.8], l: [-.3, 1.0, .3], fov: 56, ap: .001, focus: 4 };
const TWO = { p: [1.3, 1.9, 1.25], p2: [1.1, 1.86, 1.22], l: [-2.2, 1.15, 1.2], fov: 46, ap: .002, focus: 2.6 };
const TFACE = { p: [-1.2, 1.5, -.35], p2: [-1.25, 1.48, -.2], l: S => headOf(S, 'tess', .15), fov: 44, ap: .004 };
const MFACE = { p: [-3.2, 1.5, 2.7], p2: [-3.1, 1.48, 2.55], l: S => headOf(S, 'man', .15), fov: 44, ap: .004 };
const PHONES = { p: [-.95, 1.3, 1.95], p2: [-1.0, 1.25, 1.85], l: [-1.45, .77, 1.45], fov: 40, ap: .006, focus: .8 };
const DESKCAM = { p: [-.7, 1.6, 1.0], p2: [-.6, 1.58, .85], l: [.1, 1.25, -1.3], fov: 54, ap: .002, focus: 2.5 };
const OTHERS = { p: [-.6, 1.65, 2.4], p2: [-.4, 1.62, 2.3], l: [2.6, 1.1, 1.5], fov: 56, ap: .001, focus: 3.2 };
const WOM = { p: [1.3, 1.5, .1], p2: [1.35, 1.48, .25], l: S => headOf(S, 'wom', .15), fov: 46, ap: .004 };

ep.beats = [
  { spk: 'tess', text: 'Tuesday evening at the city library. Dead quiet. Maybe five of us left in the reading room. I was on my last chapter, my phone face up beside the book like everyone else\'s. On silent.', flag: 'TUESDAY · 7:40 PM', hold: .4,
    shots: [
      { set: 'lib', w: 1.3, amb: 'silence', act: (S) => { room(S); }, cam: WIDE, fx: { fadeIn: .6 } },
      { set: 'lib', w: 1.1, act: (S) => { room(S); }, cam: TWO },
    ] },
  { spk: 'tess', text: 'Then every phone in the room lit up at the same moment. Buzzing on the tables. Even the librarian\'s, on the front desk.', hold: .5,
    shots: [
      { set: 'lib', w: 1.1, act: (S, u) => { room(S, { ring: u > .15 }); }, cam: PHONES, sfx: [[.15, 'buzz', .5], [.4, 'buzz', .5], [.65, 'buzz', .5]] },
      { set: 'lib', w: 1, act: (S) => { room(S, { ring: true, look: true }); }, cam: DESKCAM, sfx: [[.2, 'buzz', .4], [.6, 'buzz', .4]] },
      { set: 'lib', w: 1, act: (S) => { room(S, { ring: true, look: true, tess: { head: [.3, .1], expr: 'worried' } }); }, cam: TFACE, sfx: [[.3, 'buzz', .4]] },
    ] },
  { spk: 'tess', text: 'The man across from me picked his up and listened for a second. Then he lowered it, looked straight at me, held it out across the table and said...', hold: .4,
    shots: [
      { set: 'lib', w: 1.2, act: (S, u) => { room(S, { ring: true, hold: { man: u > .3 ? 'ear' : undefined } }); }, cam: MFACE, sfx: [[.3, 'buzz', .3]] },
      { set: 'lib', w: 1.3, act: (S, u) => { room(S, { ring: true, hold: { man: u > .45 ? 'out' : 'ear' }, tess: { head: [0, .15], expr: 'worried' } }); }, cam: TWO },
    ] },
  { spk: 'man', text: 'It\'s for you.', hold: .9,
    shots: [{ set: 'lib', w: 1, act: (S) => { room(S, { ring: true, scr: 'call', hold: { man: 'out' } }); }, cam: MFACE, fx: { hum: .3 } }] },
  { spk: 'tess', text: 'I didn\'t move. Then the woman by the window held hers out to me too. And the old man. And the librarian. Every phone in the room. The same call. For me.', hold: .6,
    shots: [
      { set: 'lib', w: 1.1, act: (S) => { room(S, { ring: true, scr: 'call', look: true, hold: { man: 'out', wom: 'out' }, tess: { head: [-.5, .1], expr: 'scared' } }); }, cam: WOM },
      { set: 'lib', w: 1.4, act: (S, u) => { room(S, { ring: true, scr: 'call', look: true, hold: { man: 'out', wom: 'out', old: u > .2 ? 'out' : undefined, lib: u > .5 ? 'out' : undefined } }); }, cam: OTHERS, fx: { hum: .4 } },
      { set: 'lib', w: .8, act: (S) => { room(S, { ring: true, scr: 'call', look: true, hold: { man: 'out', wom: 'out', old: 'out', lib: 'out' } }); }, cam: DESKCAM },
      { set: 'lib', w: 1, act: (S) => { room(S, { ring: true, scr: 'call', look: true, hold: { man: 'out', wom: 'out', old: 'out', lib: 'out' }, tess: { head: [0, .15], expr: 'scared', stare: true } }); }, cam: TFACE },
    ] },
  { spk: 'tess', text: 'So I took his phone. Someone was breathing on the line. Then a calm voice said, stay right where you are. We\'re almost there. And every phone in the room went dark. Nobody moved. Then, out in the hall, the elevator chimed.', hold: 1.6, tail: .6,
    shots: [
      { set: 'lib', w: 1.2, act: (S) => { room(S, { scr: 'call', look: true, hold: { wom: 'out', old: 'out', lib: 'out' }, tessPhone: 'ear', tess: { armL: [-2.6, .55], head: [0, .2], expr: 'scared', stare: true } }); }, cam: TWO, fx: { hum: .5 } },
      { set: 'lib', w: 1.2, act: (S) => { room(S, { scr: 'call', look: true, hold: { wom: 'out', old: 'out', lib: 'out' }, tessPhone: 'ear', tess: { armL: [-2.6, .55], head: [0, .25], expr: 'scared', stare: true } }); }, cam: TFACE, fx: { hum: .7 } },
      { set: 'lib', w: 1.2, act: (S, u) => { room(S, { scr: u > .35 ? 'off' : 'call', look: true, hold: { wom: 'out', old: 'out', lib: 'out' }, tessPhone: 'ear', tess: { armL: [-2.6, .55], head: [0, .25], expr: 'shocked', stare: true } }); }, cam: OTHERS, fx: { glitch: [[.35, .3, 1.0]], hum: .9 }, sfx: [[.35, 'sting', .6], [.8, 'bell', .35]] },
    ] },
];
ep.end = { l1: 'EVERY PHONE RANG FOR ME...', l3: "WHO'S ALMOST HERE?", cta: 'Follow for Part 2 ↓', dur: 4.0 };
ep.upload = {
  title: 'Every phone in the library rang… for me 😨 #shorts',
  description: "A quiet evening at the library, every phone on silent. Then every phone in the room lit up at the same moment, even the librarian's.\nThe man across from me answered, looked at me and held it out: \"It's for you.\" Then everyone else held theirs out too. Same call. A voice said: stay where you are, we're almost there. Part 2 coming.\n\n#r-shortz #glitchfiles #glitchinthematrix #creepy #scarystories #storytime #unexplained #paranormal #shorts",
  tags: 'r-shortz, glitchfiles, glitchinthematrix, creepy, scarystories, storytime, unexplained, paranormal, library, animation, shorts, fyp',
};
export default ep;
