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
    C.wait = new Char({ name: 'wait', skin: '#e0b090', hair: '#b8452a', hairStyle: 'bun', top: '#f0d8e0', apron: '#ffffff', pants: '#3a3040' });
    const P = E.props; P.mugs = {};
    for (const k of ['wes', 'b1', 'b2', 'b3', 's1', 'old', 's3', 'cook']) { const m = new THREE.Group(); m.add(cyl(.065, .15, mat('#f4efe4', { rough: .4 }), 0, 0, 0, 14)); m.add(cyl(.06, .01, mat('#3a2418'), 0, .07, 0, 14)); m.rotation.order = 'YXZ'; E.scene.add(m); P.mugs[k] = m; }
    P.pot = new THREE.Group(); P.pot.add(cyl(.09, .2, new THREE.MeshStandardMaterial({ color: '#cfe8ff', transparent: true, opacity: .35, roughness: .05 }), 0, 0, 0, 16)); P.pot.add(cyl(.085, .11, mat('#3a1a0a'), 0, -.04, 0, 16)); P.pot.add(cyl(.05, .05, mat('#111'), 0, .12, 0, 12)); P.pot.rotation.order = 'YXZ'; E.scene.add(P.pot);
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
  wait: { x: -1.4, z: .15, ry: -Math.PI / 2 },
};
const WHO = Object.keys(SEATS);
const WAIT_STRIDE = .37; // frozen mid-step
// o.lift: mug raise 0..1 ; o.scratch: left hand to ear 0..1 ; o.hand: right hand up 0..1 ; o.only: who does it
// o.sync: everyone shares Wes's head motion (false = each person idles on their own) ; o.wx: waitress x while walking
const room = (S, o = {}) => {
  WHO.forEach((k, i) => {
    const on = !o.only || o.only.includes(k);
    const L = on ? (o.lift || 0) : 0, Sc = on ? (o.scratch || 0) : 0, H = on ? (o.hand || 0) : 0;
    const extra = k !== 'wes';
    const ph = o.sync || k === 'wes' ? 0 : i * 1.7;
    const idle = o.still ? [0, 0] : [Math.sin(S.t * .55 + ph) * (o.sync ? .05 : .22), Math.sin(S.t * .8 + ph * 1.3) * .04];
    const hh = o.head && o.head[k] || [0, 0];
    const walking = k === 'wait' && o.wx != null;
    const base = { ...SEATS[k], ...(walking ? { x: o.wx } : {}), walk: k === 'wait' ? (walking ? S.t : WAIT_STRIDE) : null };
    S.c[k].pose({ ...base, t: S.t,
      expr: (o.expr && o.expr[k]) || (extra && o.blank ? 'blank' : 'neutral'), noBlink: (extra && !!o.blank) || (k === 'wes' && !!o.wesStare),
      armR: H > 0 ? [lerp(k === 'wait' ? -.45 : -1.0, -2.9, H), lerp(-.1, .2, H)] : k === 'wait' ? [lerp(-.45, -1.6, L), -.05] : [lerp(-1.0, -1.85, L), -.1],
      armL: walking ? [Math.sin(S.t * 7.5) * .35, .1] : [lerp(k === 'wait' || k === 'cook' ? -.15 : -1.0, -2.3, Sc), lerp(.1, -.35, Sc)],
      head: [Sc * -.25 + idle[0] + hh[0], .05 - L * .3 + idle[1] + hh[1]],
      ...(o.pose && o.pose[k] || {}) });
    S.c[k].root.updateMatrixWorld(true);
    const h = wp(S.c[k].handR), tilt = .55 * smooth(seg(L, .75, 1));
    if (k === 'wait') { const pt = S.p.pot; pt.position.set(h[0], h[1] - .06, h[2]); pt.rotation.set(tilt, SEATS.wait.ry, 0); pt.visible = H === 0; }
    else { const m = S.p.mugs[k]; m.position.set(h[0], h[1] + .03, h[2]); m.rotation.set(tilt, SEATS[k].ry, 0); m.visible = H === 0; }
  });
};
const head = k => S => wp(S.c[k].head, 0, .05, 0);
const hand = (k, dx, dy, dz) => S => wp(S.c[k].handR, dx, dy, dz);
const WIDE = { p: [4.4, 3.0, -3.2], p2: [3.9, 2.8, -3.0], l: [-.8, .9, 1.4], fov: 56, ap: .001 };
const POV = { p: [.05, 1.92, 1.95], p2: [.05, 1.86, 1.6], l: [-1.3, 1.2, -1.6], fov: 56, ap: .002, focus: 3.5 };
const WFACE = { p: [.75, 1.95, -.95], p2: [.55, 1.9, -.55], l: S => wp(S.c.wes.head, 0, -.1, 0), fov: 44, ap: .004 };
const BOOTH = { p: [-1.95, 1.75, -.1], p2: [-2.1, 1.72, .1], l: head('b2'), fov: 46, ap: .004 };
const COOK = { p: [-1.2, 1.9, -1.2], p2: [-1.45, 1.85, -1.5], l: head('cook'), fov: 40, ap: .003 };
const OLDF = { p: [.2, 2.0, -4.2], p2: [-.15, 1.9, -3.75], l: [-.55, 1.75, -.4], fov: 54, ap: .002, focus: 2.4 };

ep.beats = [
  { spk: 'wes', text: 'Sunday morning. A diner off the highway. Eggs, coffee, a jukebox nobody was playing, and maybe eight strangers. I picked up my mug.', flag: 'SUNDAY · 9:40 AM', hold: 0.75,
    shots: [
      { set: 'diner', w: 1.1, amb: 'shop', act: (S, u) => room(S, { wx: lerp(4.2, 2.2, u) }), cam: { p: [-5.0, 2.9, -.9], p2: [-4.55, 2.7, -.55], l: [1.5, .9, 1.3], fov: 54, ap: .0015 }, fx: { fadeIn: .5 } },
      { set: 'diner', w: 1.1, act: (S, u) => room(S, { wx: lerp(2.2, .2, u) }), cam: WIDE },
      { set: 'diner', w: .9, act: (S, u) => room(S, { wx: lerp(.2, -1.4, smooth(u)), lift: .5 * smooth(seg(u, .35, 1)), only: ['wes'] }),
        cam: { p: [.55, 1.85, .45], p2: [.45, 1.75, .65], l: S => wp(S.c.wes.root, 0, 1.1, -.15), fov: 54, ap: .004 } },
    ] },
  { spk: 'wes', text: 'Every person in that room picked up their mug at the exact same moment I did. Same speed. Same angle. Even the cook.', hold: 0.85,
    shots: [
      { set: 'diner', w: 1, act: (S, u) => room(S, { lift: lerp(.5, 1, smooth(seg(u, 0, .6))), sync: true }), cam: POV, sfx: [[.05, 'whoosh', .25]] },
      { set: 'diner', w: .9, act: (S, u) => room(S, { lift: 1, sync: true }), cam: BOOTH },
      { set: 'diner', w: .8, act: (S, u) => room(S, { lift: 1, sync: true, head: { wes: [Math.sin(u * 5) * .35, 0] } }), cam: WFACE },
      { set: 'diner', w: .8, act: (S, u) => room(S, { lift: 1, sync: true }), cam: COOK },
    ] },
  { spk: 'wes', text: 'I put mine down. Eight mugs touched down with one single click.', hold: 0.95,
    shots: [
      { set: 'diner', w: 1, act: (S, u) => room(S, { lift: 1 - smooth(seg(u, .2, .9)), sync: true }), cam: { p: [.6, 1.95, 1.3], p2: [.5, 1.8, 1.45], l: hand('wes', 0, -.1, 0), fov: 50, ap: .004 } },
      { set: 'diner', w: 1, act: (S, u) => room(S, { lift: 0, sync: true }), cam: WIDE, sfx: [[.02, 'clink', .8]], fx: { glitch: [[.02, .15, .35]] } },
    ] },
  { spk: 'wes', text: "I scratched my ear. They all scratched their ears. Nobody looked at me. Nobody seemed to know they were doing it.", hold: 0.85,
    shots: [
      { set: 'diner', w: 1, act: (S, u) => room(S, { scratch: smooth(seg(u, .15, .6)), sync: true, expr: { wes: 'suspicious' } }), cam: WFACE },
      { set: 'diner', w: 1, act: (S, u) => room(S, { scratch: 1 - .2 * Math.abs(Math.sin(u * 9)), sync: true, blank: true }), cam: { p: [2.1, 1.75, 3.15], p2: [2.0, 1.7, 3.0], l: head('b3'), fov: 50, ap: .004 } },
      { set: 'diner', w: 1, act: (S, u) => room(S, { scratch: (1 - smooth(seg(u, .55, .95))), sync: true, blank: true }), cam: POV },
    ] },
  { spk: 'wes', text: "So I froze. I didn't even blink. If they were copying me, I'd give them nothing left to copy. Nobody moved. Not even the cook.", hold: 0.95,
    shots: [
      { set: 'diner', w: 1, act: (S) => room(S, { still: true, blank: true, expr: { wes: 'worried' }, wesStare: true }), cam: { ...WFACE, p2: [.45, 1.85, -.3] }, fx: { hum: .5 } },
      { set: 'diner', w: 1.1, act: (S) => room(S, { still: true, blank: true }), cam: { p: [2.6, 2.2, -.1], p2: [1.2, 2.25, -1.0], l: [-1.2, 1.15, .6], fov: 52, ap: .002 }, fx: { hum: .6 } },
      { set: 'diner', w: .8, act: (S) => room(S, { still: true, blank: true }), cam: { p: [-3.7, 1.95, -.5], p2: [-3.5, 1.9, -.4], l: head('wait'), fov: 44, ap: .004 }, fx: { hum: .6 } },
    ] },
  { spk: 'wes', text: 'Ten seconds. Twenty. Thirty. The whole diner just sat there, like a paused video. Then the old man at the counter slowly raised his right hand.', hold: 0.95,
    shots: [
      { set: 'diner', w: 1, act: (S) => room(S, { still: true, blank: true }), cam: { ...POV, p2: [.05, 1.86, 1.4] }, fx: { hum: .7 }, sfx: [[.2, 'tick', .4], [.5, 'tick', .4], [.8, 'tick', .4]] },
      { set: 'diner', w: 1, act: (S) => room(S, { still: true, blank: true }), cam: WIDE, fx: { hum: .7 } },
      { set: 'diner', w: 1.1, act: (S, u) => room(S, { still: true, blank: true, only: ['old'], hand: smooth(seg(u, .15, .75)) }), cam: OLDF, fx: { hum: .8 } },
    ] },
  { spk: 'wes', text: "And my hand went up with his. I wasn't moving it. I never had been.", hold: 1.95, tail: .6,
    shots: [
      { set: 'diner', w: 1, act: (S, u) => room(S, { still: true, blank: true, only: ['old', 'wes'], hand: smooth(seg(u, .05, .9)), expr: { wes: 'scared' }, wesStare: true }),
        cam: { p: [1.05, 1.9, -.05], p2: [.9, 1.95, .2], l: S => wp(S.c.wes.root, 0, 1.75, 0), fov: 54, ap: .004 }, fx: { hum: 1 } },
      { set: 'diner', w: 1, act: (S, u) => room(S, { still: true, blank: true, hand: 1, expr: { wes: 'shocked' } }), cam: WIDE, fx: { glitch: [[.4, .35, 1.0]] }, sfx: [[.4, 'hit', .8], [.4, 'sting', .6]] },
    ] },
];
ep.end = { l1: "THEY WEREN'T COPYING ME...", l3: 'I WAS COPYING THEM', cta: 'Follow for Part 2 ↓', dur: 4.0 };
ep.upload = {
  title: 'Everyone in the diner moved exactly when I did… 😨 #shorts',
  description: "Sunday morning at a highway diner, I picked up my coffee and every person in the room picked theirs up at the same instant. Same speed, same angle. Even the cook.\nSo I froze to test it. Then the old man at the counter raised his hand… and mine went up with it. Part 2 coming.\n\n#r-shortz #glitchfiles #glitchinthematrix #creepy #scarystories #npc #storytime #unexplained #shorts",
  tags: 'r-shortz, glitchfiles, glitchinthematrix, creepy, scarystories, npc, diner, storytime, unexplained, animation, shorts, fyp',
};
export default ep;
