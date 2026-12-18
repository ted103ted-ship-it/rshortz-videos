// GLITCH FILES · EP 39 — "Not This One"
// A "everyone in the room turned to look at me at once" story of the kind r/Glitch_in_the_Matrix is known for, retold in our own words; names, store and details are ours.
import * as THREE from 'three';
import { Char, box, mat, smooth, lerp, clamp, wp } from '../engine/lib.js';
import { buildShop } from './ep2.js';

const ep = {
  key: 'ep39', brand: 'GLITCH FILES', tag: 'GLITCH FILES · EP 39', title: 'NOT THIS ONE', tint: [1.0, 1.01, 1.02],
  speakers: {
    mina: { name: 'MINA', role: 'NARRATION', hi: '#b8a0ff' },
    clerk: { name: 'CASHIER', role: 'CORNER STORE', hi: '#ffb070', color: '#ffb070' },
  },
  init(E) {
    E.sets.shop = buildShop(E);
    const C = E.cast;
    C.mina = new Char({ name: 'mina', skin: '#e0b494', hair: '#1a1210', hairStyle: 'long', top: '#4a5a8a', coat: '#3a3a4a', pants: '#2a2e3a', shoes: '#e8e8e8' });
    C.clerk = new Char({ name: 'clerk', skin: '#b88a6a', hair: '#2a1a10', hairStyle: 'short', top: '#c83a3a', apron: '#2a2a2a', pants: '#2a2a2a' });
    C.guy = new Char({ name: 'guy', skin: '#7a4a30', hair: '#141010', hairStyle: 'cap', cap: '#3a6a3a', top: '#c8a040', pants: '#3a3a4a' });
    C.mag = new Char({ name: 'mag', skin: '#efcfb0', hair: '#c9a060', hairStyle: 'ponytail', top: '#d04a7a', pants: '#2a2e3a' });
    C.old = new Char({ name: 'old', skin: '#e2b08c', hair: '#c8c4be', hairStyle: 'bald', top: '#5a6a4a', coat: '#4a5a3a', pants: '#3a3a3a', glasses: true, brow: '#c8c4be' });
    C.out = new Char({ name: 'out', skin: '#101014', hair: '#060608', hairStyle: 'long', top: '#08080a', pants: '#08080a', shoes: '#08080a' });
    const P = E.props;
    P.milk = new THREE.Group(); P.milk.add(box(.12, .24, .12, mat('#f4f4f0', { rough: .4 }))); P.milk.add(box(.125, .06, .125, mat('#2a6ad0'), 0, .06, 0)); E.scene.add(P.milk);
    P.soda = box(.07, .14, .07, mat('#d42a2a', { rough: .3 })); E.scene.add(P.soda);
    P.magz = box(.32, .42, .02, mat('#e8c040')); E.scene.add(P.magz);
  },
};

// ---------- staging ----------
const SPOT = { guy: { x: 3.9, z: -1.5, ry: Math.PI / 2 }, mag: { x: -4.3, z: -.4, ry: -Math.PI / 2 }, old: { x: -.9, z: -.05, ry: Math.PI }, clerk: { x: .3, z: -1.85, ry: 0 } };
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
// face toward (tx,tz): head takes up to 1.1 rad, the body turns the rest
const lookAt = (base, tx, tz, k) => { const d = wrap(Math.atan2(tx - base.x, tz - base.z) - base.ry) * k; const hy = clamp(d, -1.1, 1.1); return { ry: base.ry + d - hy, head: [hy, 0] }; };
const store = (S, o = {}) => {
  const u = S.set.userData; u.setDoor(o.door || 0); u.setClock(11, 12, (S.t * 2) % 60);
  const T = o.freeze != null ? o.freeze : S.t, m = o.mina || { x: 3.4, z: -.2 }, k = o.look || 0;
  for (const n of ['guy', 'mag', 'old', 'clerk']) {
    if (o.hide && o.hide.includes(n)) { S.c[n].pose({ visible: false }); continue; }
    const b = SPOT[n], lk = k ? lookAt(b, m.x, m.z, k) : { ry: b.ry, head: [0, n === 'old' ? .3 : n === 'mag' ? .25 : .05] };
    S.c[n].pose({ ...b, t: T, ry: lk.ry, head: lk.head, expr: k > .5 ? 'blank' : 'neutral', noBlink: k > .5,
      ...(n === 'guy' ? { armR: [-1.3, -.2] } : n === 'mag' ? { armR: [-1.2, -.3], armL: [-1.2, .3] } : n === 'old' ? { armR: [-1.0, -.1], armL: [-1.0, .1] } : {}), ...((o.who || {})[n] || {}) });
  }
  const P = S.p; P.soda.visible = !(o.hide || []).includes('guy'); { const v = wp(S.c.guy.handR); P.soda.position.set(v[0], v[1] - .05, v[2]); }
  P.magz.visible = !(o.hide || []).includes('mag'); { const v = wp(S.c.mag.handR), w = wp(S.c.mag.handL); P.magz.position.set((v[0] + w[0]) / 2, (v[1] + w[1]) / 2 + .1, (v[2] + w[2]) / 2); P.magz.rotation.set(0, S.c.mag.root.rotation.y, 0); }
  if (o.outside) S.c.out.pose({ x: 2.4, z: 4.1, ry: Math.PI, t: S.t, expr: 'blank', noBlink: true, armR: [-1.6, -.1], armL: [-1.6, .1] }); else S.c.out.pose({ visible: false });
};
const mina = (S, o = {}) => { const m = S.c.mina; m.pose({ x: 3.4, z: -.2, ry: Math.PI / 2, t: S.t, expr: 'neutral', head: [0, .05], ...o });
  const P = S.p; P.milk.visible = !!o.milk; if (o.milk) { const v = wp(m.handR); P.milk.position.set(v[0], v[1] - .08, v[2]); } };
const WIDE = { p: [-3.4, 3.0, 2.9], p2: [-3.1, 2.9, 2.6], l: [2.0, .9, -1.2], fov: 54, ap: .001, focus: 5 };
const FROMFRIDGE = { p: [3.6, 1.8, .4], p2: [3.55, 1.8, .3], l: [-1.0, 1.3, -1.1], fov: 62, ap: .0015, focus: 5 };
const MFACE = { p: [1.7, 1.75, .9], p2: [1.85, 1.75, .75], l: S => wp(S.c.mina.head, 0, .15, 0), fov: 44, ap: .004, focus: 2.2 };

ep.beats = [
  { spk: 'mina', text: 'Every night after my shift, I stop at the corner store for milk. Usually it\'s just me, the cashier, and a couple of other tired people.', flag: 'THURSDAY · 11:12 PM', hold: .2,
    shots: [
      { set: 'shop', w: 1.3, amb: 'shop', act: (S, u) => { store(S, { door: u < .4 ? smooth(u * 4) * (1 - smooth((u - .2) * 5)) : 0 }); mina(S, { x: lerp(-2.9, 2.0, smooth(u)), z: lerp(3.0, .2, smooth(u)), ry: lerp(Math.PI, Math.PI * .7, u), walk: S.t }); }, cam: WIDE, fx: { fadeIn: .6 }, sfx: [[.05, 'bell', .5], [.4, 'step', .2], [.7, 'step', .2]] },
    ] },
  { spk: 'mina', text: 'That night there were three others. A guy at the drinks fridge. A woman flipping through magazines. An old man counting out coins at the counter.', hold: .4,
    shots: [
      { set: 'shop', w: 1, act: (S) => { store(S); mina(S, { visible: false }); }, cam: { p: [2.0, 1.9, .9], p2: [2.2, 1.88, .7], l: [4.2, 1.3, -1.5], fov: 48, ap: .003, focus: 2 } },
      { set: 'shop', w: 1, act: (S) => { store(S); mina(S, { visible: false }); }, cam: { p: [-2.3, 1.9, -2.3], p2: [-2.5, 1.88, -2.1], l: [-4.4, 1.3, -.3], fov: 46, ap: .003, focus: 2 } },
      { set: 'shop', w: 1, act: (S) => { store(S); mina(S, { visible: false }); }, cam: { p: [-2.7, 1.7, -1.5], p2: [-2.6, 1.68, -1.35], l: [-.8, 1.25, -.3], fov: 48, ap: .003, focus: 2 }, sfx: [[.3, 'coin', .4], [.6, 'coin', .4]] },
    ] },
  { spk: 'mina', text: 'I grabbed my milk. And the moment the fridge door swung shut behind me, everything stopped.', hold: .3,
    shots: [
      { set: 'shop', w: 1, act: (S, u) => { store(S); mina(S, { milk: u > .4, armR: u < .4 ? [-1.5, -.1] : [-.9, -.1] }); }, cam: { p: [.9, 2.0, 2.3], p2: [1.1, 2.0, 2.1], l: [4.2, 1.2, -.9], fov: 50, ap: .003 }, sfx: [[.4, 'doors', .3]] },
      { set: 'shop', w: 1, act: (S, u) => { store(S, { freeze: u > .5 ? 7 : S.t }); mina(S, { milk: true, armR: [-.9, -.1], ry: -Math.PI / 2 - .4 }); }, cam: WIDE, fx: { hum: .6 }, sfx: [[.5, 'drone', .4]] },
    ] },
  { spk: 'mina', text: 'Every single person in the store turned their head. At the exact same time. And looked straight at me.', hold: .3,
    shots: [
      { set: 'shop', w: 1, act: (S, u) => { store(S, { freeze: 7, look: smooth(u * 2) }); mina(S, { visible: false }); }, cam: FROMFRIDGE, fx: { hum: .9, glitch: [[.3, .25, .6]] }, sfx: [[.25, 'hit', .5]] },
      { set: 'shop', w: .8, act: (S) => { store(S, { freeze: 7, look: 1 }); mina(S, { visible: false }); }, cam: { p: [3.0, 1.75, -.9], p2: [3.1, 1.75, -1.0], l: S => wp(S.c.guy.head, 0, .1, 0), fov: 42, ap: .004 } },
      { set: 'shop', w: .8, act: (S) => { store(S, { freeze: 7, look: 1 }); mina(S, { visible: false }); }, cam: { p: [-2.0, 1.75, -.2], p2: [-2.1, 1.75, -.15], l: S => wp(S.c.mag.head, 0, .1, 0), fov: 42, ap: .004 } },
    ] },
  { spk: 'mina', text: "Not surprised. Not curious. Just... looking. Like they'd been waiting for me to do something.", hold: .6,
    shots: [
      { set: 'shop', w: 1, act: (S) => { store(S, { freeze: 7, look: 1, hide: ['guy'] }); mina(S, { visible: false }); }, cam: { p: [3.0, 1.8, .5], p2: [2.9, 1.78, .4], l: S => wp(S.c.old.head, 0, .1, 0), fov: 40, ap: .004 }, fx: { hum: 1.0 } },
      { set: 'shop', w: 1, act: (S) => { store(S, { freeze: 7, look: 1 }); mina(S, { milk: true, armR: [-.9, -.1], ry: -Math.PI / 2 - .4, expr: 'scared', noBlink: true }); }, cam: MFACE },
    ] },
  { spk: 'mina', text: 'Then, just as fast, it was over. The guy cracked his soda. The old man went back to his coins. Like nothing happened.', hold: .4,
    shots: [
      { set: 'shop', w: 1, act: (S, u) => { store(S, { look: 1 - smooth(u * 3) }); mina(S, { milk: true, armR: [-.9, -.1], ry: -Math.PI / 2 - .4, expr: 'scared' }); }, cam: WIDE, sfx: [[.15, 'clink', .4], [.5, 'coin', .3]] },
    ] },
  { spk: 'mina', text: "I put the milk on the counter. The cashier didn't scan it. He just leaned in, and whispered.",
    shots: [
      { set: 'shop', w: 1, act: (S, u) => { store(S, { hide: ['old'], who: { clerk: { head: [0, -.2] } } }); mina(S, { x: .5, z: -.1, ry: Math.PI, milk: false, expr: 'worried' }); S.p.milk.visible = true; S.p.milk.position.set(.5, 1.18, -.85); }, cam: { p: [2.2, 1.8, .6], p2: [2.0, 1.78, .5], l: [.4, 1.35, -1.2], fov: 46, ap: .003 } },
    ] },
  { spk: 'clerk', text: "You're not supposed to be in this one.", hold: .4,
    shots: [{ set: 'shop', w: 1, act: (S) => { store(S, { hide: ['old'], who: { clerk: { expr: 'blank', noBlink: true, head: [0, .05] } } }); mina(S, { visible: false }); S.p.milk.visible = true; S.p.milk.position.set(.5, 1.18, -.85); }, cam: { p: [.7, 1.75, .9], p2: [.65, 1.75, .7], l: S => wp(S.c.clerk.head, 0, .15, 0), fov: 44, ap: .004 }, fx: { hum: 1.1 } }] },
  { spk: 'clerk', text: 'Go back out the way you came in. And whatever you do, don\'t look at the window.', hold: 1.6, tail: .6,
    shots: [
      { set: 'shop', w: 1, act: (S) => { store(S, { hide: ['old'], who: { clerk: { expr: 'blank', noBlink: true } } }); mina(S, { x: .5, z: -.1, ry: Math.PI, expr: 'scared', head: [0, 0] }); S.p.milk.visible = true; S.p.milk.position.set(.5, 1.18, -.85); }, cam: { p: [1.3, 1.75, -1.4], p2: [1.25, 1.75, -1.25], l: S => wp(S.c.mina.head, 0, .15, 0), fov: 44, ap: .004 }, fx: { hum: 1.2 } },
      { set: 'shop', w: 1.3, act: (S) => { store(S, { hide: ['old'], outside: true }); mina(S, { visible: false }); }, cam: { p: [1.0, 1.7, -.3], p2: [1.3, 1.7, .4], l: [2.4, 1.6, 3.8], fov: 46, ap: .002, focus: 4 }, fx: { glitch: [[.6, .35, 1.0]] }, sfx: [[.6, 'hit', .8], [.6, 'sting', .6]] },
    ] },
];
ep.end = { l1: 'THE WRONG STORE...', l3: 'OR THE WRONG WORLD?', cta: 'Follow for Part 2 ↓', dur: 4.0 };
ep.upload = {
  title: 'Everyone in the store turned and stared at me… at the EXACT same time 👁️ #shorts',
  description: "Just a late-night milk run. The moment the fridge door shut, every person in the store froze, turned their head at the same time, and stared at me.\nThen they all went back to normal like nothing happened.\nAt the counter, the cashier leaned in and whispered: you're not supposed to be in this one. Part 2 coming.\n\n#r-shortz #glitchfiles #glitchinthematrix #creepy #scarystories #store #storytime #unexplained #npc #shorts",
  tags: 'r-shortz, glitchfiles, glitchinthematrix, creepy, scarystories, store, storytime, unexplained, npc, animation, shorts, fyp',
};
export default ep;
