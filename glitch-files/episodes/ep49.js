// GLITCH FILES · EP 49 — "Same Voice"
// A "everyone around me suddenly started talking in my voice" story of the kind r/Glitch_in_the_Matrix is known for, retold in our own words; names, line and details are ours.
// Every stranger in this one is voiced with the narrator's own voice, on purpose.
import * as THREE from 'three';
import { Char, box, mat, smooth, lerp, clamp, wp } from '../engine/lib.js';
import { buildSubway } from './ep1.js';

const ep = {
  key: 'ep49', brand: 'GLITCH FILES', tag: 'GLITCH FILES · EP 49', title: 'SAME VOICE', tint: [1.0, 1.0, 1.03],
  speakers: {
    nell: { name: 'NELL', role: 'NARRATION', hi: '#c8a8ff' },
    pm: { name: 'MAN ON PHONE', role: 'PASSENGER', hi: '#c8a8ff', color: '#c8a8ff' },
    wm: { name: 'WOMAN', role: 'PASSENGER', hi: '#c8a8ff', color: '#c8a8ff' },
    cond: { name: 'SPEAKER', role: 'TRAIN', hi: '#ff9a1f', color: '#ff9a1f' },
    all: { name: 'EVERYONE', role: 'THE WHOLE CAR', hi: '#ff5a6a', color: '#ff5a6a' },
  },
  init(E) {
    E.sets.subway = buildSubway(E);
    E.sets.subway.traverse(o => { if (o.isPointLight) o.intensity *= .7; });
    const C = E.cast;
    C.nell = new Char({ name: 'nell', skin: '#f0cdb0', hair: '#1a1a22', hairStyle: 'fringe', top: '#c8a040', coat: '#3a3050', pants: '#22242c', shoes: '#e8e8e8' });
    C.pm = new Char({ name: 'pm', skin: '#8a5a3a', hair: '#141010', hairStyle: 'short', beard: '#141010', top: '#2a4a6a', coat: '#3a3a40', pants: '#23262d' });
    C.wm = new Char({ name: 'wm', skin: '#e2b08c', hair: '#c9a060', hairStyle: 'bun', top: '#a83a4a', coat: '#6a4a3a', pants: '#2b2b30' });
    C.p1 = new Char({ name: 'p1', skin: '#f0c7a5', hair: '#b5652d', hairStyle: 'curly', top: '#3a7a5a', pants: '#20222a' });
    C.p2 = new Char({ name: 'p2', skin: '#6e4a33', hair: '#0f0f0f', hairStyle: 'cap', cap: '#8a2a2a', top: '#9a8a6a', pants: '#2b2b30' });
    C.p3 = new Char({ name: 'p3', skin: '#d8a888', hair: '#cfcac4', hairStyle: 'bald', top: '#5a5a7a', coat: '#3a3a4a', pants: '#2b2b30', glasses: true, brow: '#bdb7b0' });
    const P = E.props;
    P.phone = box(.07, .14, .015, mat('#1a1a1e', { rough: .3 })); E.scene.add(P.phone);
    P.bag = box(.36, .28, .14, mat('#6a3a2a', { rough: .7 })); E.scene.add(P.bag);
  },
};

// ---------- staging ----------
const NELL = { x: 1.6, z: 1.18, ry: Math.PI };
const SPOTS = { pm: { x: 1.0, z: -1.18, ry: 0, sit: true }, p1: { x: -.6, z: 1.18, ry: Math.PI, sit: true }, p2: { x: -1.6, z: -1.18, ry: 0, sit: true }, p3: { x: 2.8, z: -1.18, ry: 0, sit: true }, wm: { x: 3.0, z: .25, ry: -.35 } };
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
const look = (b, tx, tz, k) => { const d = wrap(Math.atan2(tx - b.x, tz - b.z) - b.ry) * k; const hy = clamp(d, -1.1, 1.1); return { ry: b.ry + d - hy, head: [hy, .05] }; };
const car = (S, o = {}) => {
  const U = S.set.userData; U.setMode('tunnel'); U.setDoors(o.doors || 0, 1); U.setLed(o.led || '7  ·  HALE');
  const n = o.nell || NELL, k = o.look || 0;
  for (const name of ['pm', 'p1', 'p2', 'p3', 'wm']) {
    if ((o.hide || []).includes(name)) { S.c[name].pose({ visible: false }); continue; }
    const b = SPOTS[name], lk = k ? look(b, n.x, n.z, k) : { ry: b.ry, head: [0, name === 'p2' ? .35 : .1] };
    S.c[name].pose({ ...b, t: S.t, ry: lk.ry, head: lk.head, expr: k > .5 ? 'blank' : 'neutral', noBlink: k > .5, ...(name === 'wm' ? { armR: [-2.6, -.1] } : {}), ...((o.who || {})[name] || {}) });
  }
  const P = S.p; const pmCall = !(o.hide || []).includes('pm') && o.call !== false;
  P.phone.visible = pmCall; if (pmCall) { S.c.pm.pose({ armL: [-1.35, .25] }); const v = wp(S.c.pm.handL); P.phone.position.set(v[0], v[1] + .1, v[2] + .02); P.phone.rotation.set(-.4, 0, 0); }
};
const nell = (S, o = {}) => { S.c.nell.pose({ ...NELL, sit: true, t: S.t, expr: 'neutral', head: [0, .05], armL: [-1.0, .2], armR: [-1.0, -.2], ...o });
  const P = S.p; P.bag.visible = true; if (o.sit === false) { const v = wp(S.c.nell.handR); P.bag.position.set(v[0], v[1] - .15, v[2]); } else P.bag.position.set(NELL.x, .78, .9); };
const WIDE = { p: [-7.5, 1.9, .6], p2: [-5.0, 1.8, .6], l: [1.6, 1.1, 0], fov: 42, ap: .002 };
const NFACE = { p: S => wp(S.c.nell.head, -.5, .05, -2.7), p2: S => wp(S.c.nell.head, -.4, .05, -2.45), l: S => wp(S.c.nell.head, 0, -.1, 0), fov: 40, ap: .006 };
const PMFACE = { p: S => wp(S.c.pm.head, 1.0, .05, 2.2), p2: S => wp(S.c.pm.head, .9, .05, 2.0), l: S => wp(S.c.pm.head, 0, -.1, 0), fov: 40, ap: .006 };
const WMSIDE = { p: [5.6, 1.9, -.5], p2: [5.4, 1.9, -.45], l: S => wp(S.c.wm.head, 0, -.25, 0), fov: 40, ap: .004 };
const LED = { p: [6.6, 1.9, -.5], p2: [7.0, 2.0, -.4], l: [9.1, 2.2, 0], fov: 40, ap: .003 };
const DOORV = { p: [4.9, 1.75, -.95], p2: [4.7, 1.75, -.9], l: [0, 1.3, .1], fov: 52, ap: .002 };
const STANDN = { x: 4.0, z: 1.15, ry: 0 };

ep.beats = [
  { spk: 'nell', text: "Thursday night, on the train home. Packed car. Music leaking out of somebody's headphones, a guy on his phone. The usual noise.", flag: 'THURSDAY · 6:48 PM', hold: .2,
    shots: [
      { set: 'subway', w: 1.3, amb: 'train', act: (S) => { car(S); nell(S); }, cam: WIDE, fx: { fadeIn: .5 } },
      { set: 'subway', w: 1, act: (S) => { car(S); nell(S, { head: [.3, .1] }); }, cam: NFACE },
    ] },
  { spk: 'nell', text: 'Then, as we pulled out of Hale station, the whole car went silent. Not quiet. Silent. Like somebody hit mute on the world.', hold: .6,
    shots: [
      { set: 'subway', w: 1, act: (S) => { car(S); nell(S, { head: [-.3, .1] }); }, cam: { ...WIDE, p: [-4.5, 1.8, -.3], p2: [-3.2, 1.75, -.2] } },
      { set: 'subway', w: 1, act: (S) => { car(S); nell(S, { expr: 'worried', head: [.4, .05] }); }, cam: NFACE, fx: { hum: .5 } },
    ] },
  { spk: 'pm', text: "Yeah, I'm almost home. Ten more minutes.", hold: .3,
    shots: [{ set: 'subway', w: 1, act: (S) => { car(S); nell(S, { expr: 'worried' }); }, cam: PMFACE }] },
  { spk: 'nell', text: "That wasn't his voice. It was a woman's voice. It was my voice. Coming out of his mouth.", hold: .4,
    shots: [
      { set: 'subway', w: 1, act: (S, u) => { car(S); nell(S, { expr: u > .3 ? 'shocked' : 'worried', head: [-.2, .05] }); }, cam: NFACE, fx: { glitch: [[.3, .2, .5]] }, sfx: [[.3, 'sting', .4]] },
    ] },
  { spk: 'wm', text: 'Excuse me. Is this seat taken?', hold: .3,
    shots: [{ set: 'subway', w: 1, act: (S) => { car(S, { who: { wm: { head: [0, .3], armR: [-.6, -.2] } } }); nell(S, { expr: 'scared', head: [-.6, -.15] }); }, cam: WMSIDE }] },
  { spk: 'nell', text: 'Same voice. Mine. And then the whole car started talking again, all at once. And every single person sounded exactly like me.', hold: .5,
    shots: [
      { set: 'subway', w: 1, act: (S) => { car(S, { who: { p1: { head: [-.4, .1] }, p2: { head: [.4, .1] } } }); nell(S, { expr: 'scared' }); }, cam: { p: [-3.2, 1.7, -1.0], p2: [-2.8, 1.68, -.9], l: [1.2, 1.0, .6], fov: 46, ap: .003 }, fx: { hum: .8 }, sfx: [[.15, 'whoosh', .3]] },
      { set: 'subway', w: 1, act: (S) => { car(S); nell(S, { expr: 'scared', head: [.5, .05] }); }, cam: NFACE, fx: { hum: .9 } },
    ] },
  { spk: 'cond', text: 'Next stop, Delmar. Delmar. Nell, this is your stop.', hold: .4,
    shots: [{ set: 'subway', w: 1.2, act: (S) => { car(S, { led: '7  ·  DELMAR' }); nell(S, { expr: 'shocked' }); }, cam: LED, fx: { hum: 1.0 }, sfx: [[.05, 'bell', .4]] }] },
  { spk: 'nell', text: "I'd never told anyone on that train my name. I grabbed my bag and went for the doors.", hold: .2,
    shots: [
      { set: 'subway', w: 1.2, act: (S, u) => { const k = smooth(u); car(S, { led: '7  ·  DELMAR' }); nell(S, { sit: k < .1, x: lerp(NELL.x, STANDN.x, k), z: lerp(NELL.z, STANDN.z, k), ry: k < .1 ? NELL.ry : STANDN.ry, walk: k > .1 && k < .95 ? S.t : null, expr: 'scared' }); }, cam: { p: [-.8, 2.2, .3], p2: [-.5, 2.15, .3], l: S => wp(S.c.nell.head, 0, -.4, 0), fov: 50, ap: .002 }, sfx: [[.3, 'step', .3], [.55, 'step', .3]] },
    ] },
  { spk: 'all', text: 'See you tomorrow, Nell.', hold: .6,
    shots: [{ set: 'subway', w: 1.2, act: (S, u) => { car(S, { led: '7  ·  DELMAR', look: smooth(u * 3), nell: STANDN, call: false, who: { wm: { armR: [-.3, -.1] } } }); nell(S, { ...STANDN, sit: false, expr: 'scared' }); }, cam: DOORV, fx: { hum: 1.1, glitch: [[.1, .2, .6]] }, sfx: [[.05, 'hit', .5]] }] },
  { spk: 'nell', text: 'All of them. At the same time. In my voice. Every head on that train turned to look at me. And the doors stayed shut.', hold: 1.5, tail: .6,
    shots: [
      { set: 'subway', w: 1, act: (S) => { car(S, { led: '7  ·  DELMAR', look: 1, nell: STANDN, call: false, who: { wm: { armR: [-.3, -.1] } } }); nell(S, { ...STANDN, sit: false, expr: 'scared', head: [1.0, .05], noBlink: true }); }, cam: { p: [6.4, 1.85, -.9], p2: [6.2, 1.85, -.85], l: S => wp(S.c.nell.head, 0, -.15, 0), fov: 36, ap: .004 }, fx: { hum: 1.1 } },
      { set: 'subway', w: 1.3, act: (S) => { car(S, { led: '7  ·  DELMAR', look: 1, nell: STANDN, call: false, who: { wm: { armR: [-.3, -.1] } } }); nell(S, { ...STANDN, sit: false, expr: 'scared', head: [-.9, .05] }); }, cam: DOORV, fx: { glitch: [[.55, .35, 1.0]] }, sfx: [[.3, 'brake', .4], [.55, 'hit', .8], [.55, 'sting', .6]] },
    ] },
];
ep.end = { l1: 'A BAD CONNECTION...', l3: 'OR A BAD COPY?', cta: 'Follow for Part 2 ↓', dur: 4.0 };
ep.upload = {
  title: 'Everyone on the train started talking in MY voice… 😨 #shorts',
  description: "Packed train home. Then the whole car went silent, and the man on his phone kept talking, in my voice. Then the woman asking for a seat. Then everyone.\nThe speaker announced my stop, and used my name. And as I reached the doors, the whole car said it together: see you tomorrow, Nell. Part 2 coming.\n\n#r-shortz #glitchfiles #glitchinthematrix #creepy #scarystories #subway #storytime #unexplained #npc #shorts",
  tags: 'r-shortz, glitchfiles, glitchinthematrix, creepy, scarystories, subway, train, storytime, unexplained, npc, animation, shorts, fyp',
};
export default ep;
