// GLITCH FILES · EP 51 — "Noon"
// A "every shadow in the park started pointing at me" story of the kind r/Glitch_in_the_Matrix is known for, retold in our own words; names, park and details are ours.
import * as THREE from 'three';
import { Char, box, mat, canvasTex, smooth, lerp, seg, wp, rel } from '../engine/lib.js';
import { buildPark } from './ep17.js';

// soft shadow decal, lying on the ground and extending along local +z from its base
let shadowTex = null;
function decal(E, len, wid) {
  shadowTex ||= canvasTex(64, 256, (c, w, h) => { const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, 'rgba(0,0,0,.85)'); g.addColorStop(.8, 'rgba(0,0,0,.6)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.beginPath(); c.ellipse(w / 2, h / 2, w / 2, h / 2, 0, 0, 7); c.fill(); });
  const geo = new THREE.PlaneGeometry(wid, len); geo.rotateX(-Math.PI / 2); geo.translate(0, 0, len / 2 - .05);
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, opacity: .72, depthWrite: false }));
  const grp = new THREE.Group(); grp.add(m); E.scene.add(grp); grp.userData.m = m; return grp;
}
const SUN_DIR = Math.atan2(.6, -.8); // natural: away from the sun

const ep = {
  key: 'ep51', brand: 'GLITCH FILES', tag: 'GLITCH FILES · EP 51', title: 'NOON', tint: [1.02, 1.0, .98],
  speakers: {
    jo: { name: 'JO', role: 'NARRATION', hi: '#ffd27a' },
    man: { name: 'MAN ON THE BENCH', role: 'NO SHADOW', hi: '#c8c8d8', color: '#c8c8d8' },
  },
  init(E) {
    const g = buildPark(); E.sets.park = g;
    g.traverse(o => { if (o.isDirectionalLight) o.castShadow = false; });
    const C = E.cast;
    C.jo = new Char({ name: 'jo', skin: '#f0cdb0', hair: '#c86a3a', hairStyle: 'curly', top: '#e8e2d6', coat: '#5a7a9a', pants: '#2a2e3a', shoes: '#3a2a1a' });
    C.man = new Char({ name: 'man', skin: '#e8d8cc', hair: '#e8e8e8', hairStyle: 'short', top: '#8a8a92', coat: '#7a7a82', pants: '#6a6a72', shoes: '#2a2a2a', brow: '#e8e8e8' });
    C.p1 = new Char({ name: 'p1', skin: '#8a5a3a', hair: '#141010', hairStyle: 'short', top: '#c83a3a', pants: '#2a2a32' });
    C.p2 = new Char({ name: 'p2', skin: '#f0c7a5', hair: '#e8c070', hairStyle: 'ponytail', top: '#3a8a6a', pants: '#2a2a3a' });
    C.p3 = new Char({ name: 'p3', skin: '#c89a78', hair: '#2a1a12', hairStyle: 'cap', cap: '#2a4a8a', top: '#e8b840', pants: '#3a3a4a' });
    // no Char casts a real shadow in this one; every shadow is a decal we control
    for (const k of ['jo', 'man', 'p1', 'p2', 'p3']) C[k].root.traverse(o => { if (o.isMesh) o.castShadow = false; });
    const P = E.props;
    P.sh = {
      jo: decal(E, 1.7, .7), p1: decal(E, 1.7, .7), p2: decal(E, 1.7, .7), p3: decal(E, 1.7, .7),
      l0: decal(E, 3.2, .35), l1: decal(E, 3.2, .35), l2: decal(E, 3.2, .35),
      b0: decal(E, 1.0, 1.9), b1: decal(E, 1.0, 1.9), f: decal(E, 2.6, 3.0),
    };
    P.sandwich = box(.16, .06, .12, mat('#e8c890', { rough: .9 })); E.scene.add(P.sandwich);
  },
};

// ---------- staging ----------
const BENCH = { x: 2.6, z: 2.6 }; BENCH.ry = Math.atan2(0 - BENCH.x, -.2 - BENCH.z);
const MANB = { x: -3.4, z: -2.8 }; MANB.ry = Math.atan2(0 - MANB.x, -.2 - MANB.z);
const FAR = { x: -1.6, z: 2.4 };
const WALKERS = [
  { k: 'p1', a: [6, -5.6], b: [-6, -5.6], spd: .05, ph: .45 },
  { k: 'p2', a: [-6, .4], b: [6, .4], spd: .045, ph: .2 },
  { k: 'p3', a: [5.5, -6.6], b: [-5.5, -6.6], spd: .04, ph: .55 },
];
const BASES = { l0: [-4.6, 1.4], l1: [4.6, 1.4], l2: [0, -4.8], b0: [-2.6, 2.6], b1: [2.6, 2.6], f: [0, -.2] };
const wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
const aim = (from, to, k) => { const t = Math.atan2(to[0] - from[0], to[1] - from[1]); return SUN_DIR + wrap(t - SUN_DIR) * k; };
// o.k: 0 natural, 1 all shadows aimed at Jo; o.jo: Jo's spot; o.mine: 0..1 her own shadow swings to the man; o.shrink: her shadow length scale
const park = (S, o = {}) => {
  const P = S.p, jo = o.jo || BENCH, k = o.k || 0, target = [jo.x, jo.z];
  for (const w of WALKERS) {
    const u = ((S.t * w.spd + w.ph) % 1), x = lerp(w.a[0], w.b[0], u), z = lerp(w.a[1], w.b[1], u);
    S.c[w.k].pose({ x, z, ry: Math.atan2(w.b[0] - w.a[0], w.b[1] - w.a[1]), walk: S.t, t: S.t, expr: 'neutral' });
    const d = P.sh[w.k]; d.position.set(x, .062, z); d.rotation.y = aim([x, z], target, k);
  }
  for (const [n, b] of Object.entries(BASES)) { const d = P.sh[n]; d.position.set(b[0], .062, b[1]); d.rotation.y = aim(b, target, k); }
  const mine = P.sh.jo; mine.position.set(jo.x, .066, jo.z); mine.rotation.y = aim([jo.x, jo.z], [MANB.x, MANB.z], o.mine || 0); mine.scale.set(1, 1, o.shrink ?? 1);
  S.c.man.pose({ ...MANB, sit: true, seatH: .48, t: S.t, expr: o.manExpr || 'neutral', head: [0, .05], armL: [-1.0, .15], armR: [-1.0, -.15], noBlink: !!o.manStare, ...(o.man || {}) });
};
const jo = (S, o = {}) => {
  S.c.jo.pose({ ...BENCH, sit: true, seatH: .48, t: S.t, expr: 'neutral', head: [0, .05], armL: [-1.0, .1], armR: [-1.0, -.25], ...o });
  const P = S.p; P.sandwich.visible = o.sit !== false; if (o.sit !== false) { const v = wp(S.c.jo.handR); P.sandwich.position.set(v[0], v[1] + .05, v[2]); }
};
const WIDE = { p: [6.4, 2.6, 6.6], p2: [5.6, 2.4, 5.8], l: [0, .6, -.4], fov: 48, ap: .0012 };
const face = (dx, dz, dy = -.3, fov = 36) => ({ p: S => rel(S.c.jo.head, S.c.jo, dx * 1.5, dy, dz * 1.5), p2: S => rel(S.c.jo.head, S.c.jo, dx * 1.2, dy + .05, dz * 1.5 - .3), l: S => wp(S.c.jo.head, 0, .1, 0), fov, ap: .004 });
const HIGH = { p: [1.5, 7.5, 6.5], p2: [1.4, 7.8, 6.2], l: [0, 0, -.2], fov: 50, ap: .0006 };
const MANF = { p: S => rel(S.c.man.head, S.c.man, .6, -.3, 3.6), p2: S => rel(S.c.man.head, S.c.man, .45, -.25, 3.2), l: S => wp(S.c.man.head, 0, .1, 0), fov: 34, ap: .004 };

ep.beats = [
  { spk: 'jo', text: 'Lunch break, in the park by my office. Bright sun, the fountain going, people cutting across the plaza. Nothing unusual.', flag: 'FRIDAY · 12:05 PM', hold: .4,
    shots: [
      { set: 'park', w: 1.3, amb: 'road', act: (S) => { park(S); jo(S); }, cam: WIDE, fx: { fadeIn: .5 } },
      { set: 'park', w: 1, act: (S) => { park(S); jo(S, { expr: 'happy', head: [.2, .05] }); }, cam: face(.45, 2.4) },
    ] },
  { spk: 'jo', text: "Then I noticed the lamp post's shadow. It wasn't pointing away from the sun anymore. It was pointing at me.", hold: .5,
    shots: [
      { set: 'park', w: 1.2, act: (S, u) => { park(S, { k: smooth(seg(u, .3, .8)) * .999 }); jo(S, { head: [-.4, .45] }); }, cam: { p: [6.4, 2.2, 3.6], p2: [6.2, 2.4, 3.3], l: [3.6, .1, 2.0], fov: 46, ap: .002 }, sfx: [[.4, 'creak', .3]] },
      { set: 'park', w: 1, act: (S) => { park(S, { k: 1 }); jo(S, { expr: 'worried', head: [-.4, .45] }); }, cam: face(.45, 2.4) },
    ] },
  { spk: 'jo', text: "So was the bench's. And the fountain's. And every single person walking by. Every shadow in that park, aimed straight at me, like a compass needle.", hold: .5,
    shots: [
      { set: 'park', w: 1.4, act: (S) => { park(S, { k: 1 }); jo(S, { expr: 'scared' }); }, cam: HIGH, fx: { hum: .6 }, sfx: [[.1, 'drone', .3]] },
    ] },
  { spk: 'jo', text: 'I got up and walked to the other side of the plaza. They turned. All of them. Slowly. Following me.', hold: .4,
    shots: [
      { set: 'park', w: 1.4, act: (S, u) => { const k = smooth(u); const p = { x: lerp(BENCH.x, FAR.x, k), z: lerp(BENCH.z + .3, FAR.z, k) }; park(S, { k: 1, jo: p }); jo(S, { ...p, sit: false, ry: -Math.PI / 2, walk: S.t, expr: 'scared' }); }, cam: HIGH, sfx: [[.2, 'step', .3], [.45, 'step', .3], [.7, 'step', .3]] },
    ] },
  { spk: 'jo', text: 'Then I looked down at my own shadow. It was the only one pointing away from me. Straight across the park. At a man on a bench.', hold: .5,
    shots: [
      { set: 'park', w: 1, act: (S, u) => { park(S, { k: 1, jo: FAR, mine: smooth(seg(u, .2, .7)) }); jo(S, { ...FAR, sit: false, ry: -2.4, expr: 'scared', head: [0, .5] }); }, cam: { p: [1.6, 4.6, 4.6], p2: [1.5, 4.7, 4.9], l: [-2.0, 0, 1.0], fov: 50, ap: .001 }, sfx: [[.3, 'whoosh', .3]] },
      { set: 'park', w: 1.2, act: (S) => { park(S, { k: 1, jo: FAR, mine: 1 }); jo(S, { ...FAR, sit: false, ry: -2.4, expr: 'scared', head: [0, .1] }); }, cam: { p: [-.5, 3.0, 1.8], p2: [-.6, 2.95, 1.5], l: [-3.4, .8, -2.8], fov: 40, ap: .002, focus: 5 } },
    ] },
  { spk: 'jo', text: "An old man in a gray suit, just watching me. And under that bench, in full sunlight, there was nothing. He didn't have a shadow at all.", hold: .6,
    shots: [
      { set: 'park', w: 1, act: (S) => { park(S, { k: 1, jo: FAR, mine: 1, manExpr: 'happy' }); jo(S, { ...FAR, sit: false, ry: -2.4, expr: 'scared' }); }, cam: MANF },
      { set: 'park', w: 1.1, act: (S) => { park(S, { k: 1, jo: FAR, mine: 1, manExpr: 'happy' }); jo(S, { ...FAR, sit: false, ry: -2.4, expr: 'scared' }); }, cam: { p: [-.6, 2.4, -.2], p2: [-.8, 2.2, -.4], l: [-3.4, 0, -2.6], fov: 46, ap: .002 }, fx: { hum: .9, glitch: [[.4, .2, .5]] }, sfx: [[.4, 'sting', .45]] },
    ] },
  { spk: 'man', text: 'Good. You can see it. Most people never look down.', hold: .5,
    shots: [{ set: 'park', w: 1, act: (S) => { park(S, { k: 1, jo: FAR, mine: 1, manExpr: 'happy', manStare: true }); jo(S, { ...FAR, sit: false, ry: -2.4, expr: 'scared' }); }, cam: MANF, fx: { hum: 1.0 } }] },
  { spk: 'jo', text: 'He stood up and started walking toward me. And with every step he took, my shadow got a little bit shorter.', hold: 1.6, tail: .6,
    shots: [
      { set: 'park', w: 1.3, act: (S, u) => { const k = smooth(u); park(S, { k: 1, jo: FAR, mine: 1, shrink: 1 - k * .6, man: { sit: false, x: lerp(MANB.x, -2.4, k), z: lerp(MANB.z + .4, -.4, k), ry: Math.atan2(FAR.x + 2.4, FAR.z + .4), walk: S.t, expr: 'happy', noBlink: true } }); jo(S, { ...FAR, sit: false, ry: -2.4, expr: 'scared' }); }, cam: { p: [.6, 2.4, 4.8], p2: [.4, 2.3, 4.6], l: [-2.4, .4, 0], fov: 50, ap: .0015 }, sfx: [[.25, 'step', .4], [.5, 'step', .4], [.75, 'step', .4]] },
      { set: 'park', w: 1.2, act: (S, u) => { park(S, { k: 1, jo: FAR, mine: 1, shrink: .4 - u * .3, man: { sit: false, x: -2.4, z: -.4, ry: Math.atan2(FAR.x + 2.4, FAR.z + .4), expr: 'happy', noBlink: true } }); jo(S, { ...FAR, sit: false, ry: -2.4, expr: 'scared', noBlink: true, head: [0, .4] }); }, cam: face(.4, 2.2, -.2, 38), fx: { glitch: [[.55, .35, 1.0]] }, sfx: [[.55, 'hit', .8], [.55, 'sting', .6]] },
    ] },
];
ep.end = { l1: 'A TRICK OF THE LIGHT...', l3: 'OR A TRADE?', cta: 'Follow for Part 2 ↓', dur: 4.0 };
ep.upload = {
  title: 'Every shadow in the park started pointing at me… ☀️😨 #shorts',
  description: "Lunch in the park. Then I noticed the lamp post's shadow was pointing at me, not away from the sun. So was every bench, the fountain, every person walking by.\nMy own shadow pointed the other way: at an old man on a bench who had no shadow at all. He said: good, you can see it. Then he walked toward me, and my shadow started shrinking. Part 2 coming.\n\n#r-shortz #glitchfiles #glitchinthematrix #creepy #scarystories #shadow #storytime #unexplained #park #shorts",
  tags: 'r-shortz, glitchfiles, glitchinthematrix, creepy, scarystories, shadow, storytime, unexplained, park, animation, shorts, fyp',
};
export default ep;
