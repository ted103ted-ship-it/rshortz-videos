// GLITCH FILES · EP 54 — "In Sync"
// A "everyone around me moved in perfect unison" story of the kind r/Glitch_in_the_Matrix is known for, retold in our own words; names, diner and details are ours.
import * as THREE from 'three';
import { Char, mat, smooth, lerp, seg, wp, cyl } from '../engine/lib.js';
import { buildDiner } from './ep4.js';

const ep = {
  key: 'ep54', brand: 'GLITCH FILES', tag: 'GLITCH FILES · EP 54', title: 'IN SYNC', tint: [1.02, 1.0, .98],
  speakers: { wes: { name: 'WES', role: 'NARRATION', hi: '#ffcf7a' } },
  init(E) {
    E.sets.diner = buildDiner();
    const C = E.cast;
    C.wes = new Char({ name: 'wes', skin: '#c48a64', hair: '#1c1410', hairStyle: 'short', top: '#7a4a2a', coat: '#3a4a3a', pants: '#2a2e3a', beard: '#1c1410' });
    C.b1 = new Char({ name: 'b1', skin: '#f0c7a5', hair: '#d9b25a', hairStyle: 'ponytail', top: '#c84a6a', pants: '#2a2a3a' });
    C.b2 = new Char({ name: 'b2', skin: '#8a5a3a', hair: '#141010', hairStyle: 'cap', cap: '#2a5a8a', top: '#e0e0e0', pants: '#3a3a3a' });
    C.b3 = new Char({ name: 'b3', skin: '#e8c4a8', hair: '#7a7a7a', hairStyle: 'bun', top: '#5a7a9a', pants: '#3a3a4a', glasses: true });
    C.s1 = new Char({ name: 's1', skin: '#d6a888', hair: '#3a2418', hairStyle: 'curly', top: '#3a6a4a', pants: '#2a2a2a' });
    C.old = new Char({ name: 'old', skin: '#e6c2a0', hair: '#dcdcdc', hairStyle: 'bald', top: '#6a5a4a', coat: '#4a3e34', pants: '#2e2e2e', brow: '#dcdcdc' });
    C.s3 = new Char({ name: 's3', skin: '#a8714f', hair: '#2a1a10', hairStyle: 'long', top: '#8a6aa8', pants: '#2a2c33' });
    C.cook = new Char({ name: 'cook', skin: '#c89a78', hair: '#222', hairStyle: 'cap', cap: '#f2f2f2', top: '#f2f2f2', apron: '#d8d8d8', pants: '#2a2c33' });
    const P = E.props; P.mugs = {};
    for (const k of ['wes', 'b1', 'b2', 'b3', 's1', 'old', 's3', 'cook']) { const m = new THREE.Group(); m.add(cyl(.065, .15, mat('#f4efe4', { rough: .4 }), 0, 0, 0, 14)); m.add(cyl(.06, .01, mat('#3a2418'), 0, .07, 0, 14)); E.scene.add(m); P.mugs[k] = m; }
  },
};

// ---------- staging ----------
// booth: table z 1.75; bench z 2.45 faces -z, bench z 1.05 faces +z. stools z -1.6 face the counter (-z).
const SEATS = {
  wes: { x: 0, z: 2.45, ry: Math.PI, sit: true, seatH: .52 },
  b1: { x: -3, z: 1.05, ry: 0, sit: true, seatH: .52 },
  b2: { x: -3, z: 2.45, ry: Math.PI, sit: true, seatH: .52 },
  b3: { x: 3, z: 1.05, ry: 0, sit: true, seatH: .52 },
  s1: { x: -2.7, z: -1.6, ry: Math.PI, sit: true, seatH: .75 },
  old: { x: -.5, z: -1.6, ry: Math.PI, sit: true, seatH: .75 },
  s3: { x: .6, z: -1.6, ry: Math.PI, sit: true, seatH: .75 },
  cook: { x: -2.2, z: -3.1, ry: 0 },
};
const WHO = Object.keys(SEATS);
// o.lift: mug raise 0..1 ; o.scratch: left hand to ear 0..1 ; o.only: who does it (default all) ; o.expr per person
const room = (S, o = {}) => {
  const ud = S.set.userData;
  for (const k of WHO) {
    const on = !o.only || o.only.includes(k);
    const L = on ? (o.lift || 0) : 0, Sc = on ? (o.scratch || 0) : 0, H = on ? (o.hand || 0) : 0;
    const blank = k !== 'wes';
    S.c[k].pose({ ...SEATS[k], t: S.t, expr: (o.expr && o.expr[k]) || (blank ? (o.blank ? 'blank' : 'neutral') : 'neutral'), noBlink: blank && !!o.blank,
      armR: H > 0 ? [lerp(-1.0, -2.9, H), lerp(-.1, .2, H)] : [lerp(-1.0, -1.85, L), -.1],
      armL: [lerp(-1.0, -2.6, Sc), lerp(.1, .7, Sc)],
      head: [Sc * -.25 + (o.head && o.head[k] ? o.head[k][0] : 0), L * -.25 + (o.head && o.head[k] ? o.head[k][1] : .05)],
      ...(o.pose && o.pose[k] || {}) });
    S.c[k].root.updateMatrixWorld(true);
    const m = S.p.mugs[k], h = wp(S.c[k].handR);
    m.position.set(h[0], h[1] + .02, h[2]); m.rotation.set(0, 0, 0); m.visible = H === 0;
  }
};
const head = k => S => wp(S.c[k].head, 0, .05, 0);
const WIDE = { p: [3.4, 3.1, -3.95], p2: [3.2, 3.05, -3.85], l: [-.7, .9, 1.6], fov: 56, ap: .001 };
const OTS = { p: [.05, 1.92, 1.95], p2: [.05, 1.88, 1.75], l: [-1.3, 1.2, -1.6], fov: 56, ap: .002, focus: 3.5 };
const WFACE = { p: [.75, 1.95, -.95], p2: [.6, 1.95, -.7], l: S => wp(S.c.wes.head, 0, -.1, 0), fov: 44, ap: .004 };
const BOOTH = { p: [-1.3, 1.55, .2], p2: [-1.4, 1.55, .35], l: [-3, 1.25, 1.75], fov: 46, ap: .002 };
const OLDF = { p: [.1, 1.85, -4.15], p2: [-.05, 1.8, -4.0], l: [-.5, 1.35, -.4], fov: 46, ap: .002, focus: 2.5 };

ep.beats = [
  { spk: 'wes', text: 'Sunday morning. A diner off the highway. Eggs, coffee, a jukebox nobody was playing, and maybe eight strangers. I picked up my mug.', flag: 'SUNDAY · 9:40 AM', hold: 0.75,
    shots: [
      { set: 'diner', w: 1.4, amb: 'shop', act: (S, u) => room(S, { lift: smooth(seg(u, .7, 1)), only: ['wes'] }), cam: WIDE, fx: { fadeIn: .5 } },
    ] },
  { spk: 'wes', text: 'Every person in that room picked up their mug at the exact same moment I did. Same speed. Same angle. Even the cook.', hold: 0.85,
    shots: [
      { set: 'diner', w: 1, act: (S, u) => room(S, { lift: smooth(seg(u, 0, .5)) }), cam: OTS },
      { set: 'diner', w: 1, act: (S, u) => room(S, { lift: 1 - .15 * Math.sin(u * 3) }), cam: BOOTH },
      { set: 'diner', w: .8, act: (S, u) => room(S, { lift: 1 }), cam: { p: [-1.2, 1.9, -1.2], p2: [-1.3, 1.9, -1.0], l: head('cook'), fov: 40, ap: .003 } },
    ] },
  { spk: 'wes', text: 'I put mine down. Eight mugs touched down with one single click.', hold: 0.95,
    shots: [
      { set: 'diner', w: 1, act: (S, u) => room(S, { lift: 1 - smooth(seg(u, .3, .75)) }), cam: WIDE, sfx: [[.72, 'clink', .8]], fx: { glitch: [[.72, .15, .35]] } },
    ] },
  { spk: 'wes', text: "I scratched my ear. They all scratched their ears. Nobody looked at me. Nobody seemed to know they were doing it.", hold: 0.85,
    shots: [
      { set: 'diner', w: 1, act: (S, u) => room(S, { scratch: smooth(seg(u, .1, .5)) * (1 - smooth(seg(u, .85, 1))), expr: { wes: 'suspicious' } }), cam: WFACE },
      { set: 'diner', w: 1.2, act: (S, u) => room(S, { scratch: smooth(seg(u, 0, .3)) * (1 - smooth(seg(u, .7, .95))), blank: true }), cam: OTS },
    ] },
  { spk: 'wes', text: "So I froze. I didn't even blink. If they were copying me, I'd give them nothing left to copy. Nobody moved. Not even the cook.", hold: 0.95,
    shots: [
      { set: 'diner', w: 1, act: (S) => room(S, { blank: true, expr: { wes: 'worried' }, pose: { wes: { noBlink: true } } }), cam: WFACE, fx: { hum: .5 } },
      { set: 'diner', w: 1, act: (S) => room(S, { blank: true }), cam: WIDE, fx: { hum: .6 } },
    ] },
  { spk: 'wes', text: 'Ten seconds. Twenty. Thirty. The whole diner just sat there, like a paused video. Then the old man at the counter slowly raised his right hand.', hold: 0.95,
    shots: [
      { set: 'diner', w: 1, act: (S) => room(S, { blank: true }), cam: OTS, fx: { hum: .7 }, sfx: [[.3, 'tick', .4], [.7, 'tick', .4]] },
      { set: 'diner', w: 1.2, act: (S, u) => room(S, { blank: true, only: ['old'], hand: smooth(seg(u, .2, 1)) }), cam: OLDF, fx: { hum: .8 } },
    ] },
  { spk: 'wes', text: "And my hand went up with his. I wasn't moving it. I never had been.", hold: 1.95, tail: .6,
    shots: [
      { set: 'diner', w: 1.2, act: (S, u) => room(S, { blank: true, only: ['old', 'wes'], hand: smooth(seg(u, .1, .9)), expr: { wes: 'scared' }, pose: { wes: { noBlink: true } } }), cam: WFACE, fx: { hum: 1 } },
      { set: 'diner', w: 1.1, act: (S, u) => room(S, { blank: true, hand: 1, expr: { wes: 'shocked' } }), cam: WIDE, fx: { glitch: [[.45, .35, 1.0]] }, sfx: [[.45, 'hit', .8], [.45, 'sting', .6]] },
    ] },
];
ep.end = { l1: "THEY WEREN'T COPYING ME...", l3: 'I WAS COPYING THEM', cta: 'Follow for Part 2 ↓', dur: 4.0 };
ep.upload = {
  title: 'Everyone in the diner moved exactly when I did… 😨 #shorts',
  description: "Sunday morning at a highway diner, I picked up my coffee and every person in the room picked theirs up at the same instant. Same speed, same angle. Even the cook.\nSo I froze to test it. Then the old man at the counter raised his hand… and mine went up with it. Part 2 coming.\n\n#r-shortz #glitchfiles #glitchinthematrix #creepy #scarystories #npc #storytime #unexplained #shorts",
  tags: 'r-shortz, glitchfiles, glitchinthematrix, creepy, scarystories, npc, diner, storytime, unexplained, animation, shorts, fyp',
};
export default ep;
