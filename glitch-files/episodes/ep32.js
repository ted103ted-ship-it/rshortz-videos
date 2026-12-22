// GLITCH FILES · EP 32 — "The Plaque"
// A "a memorial plaque with my own name on it" story of the kind r/Glitch_in_the_Matrix is known for, retold in our own words; names, park and details are ours.
import * as THREE from 'three';
import { Char, box, mat, canvasTex, seg, smooth, lerp, wp } from '../engine/lib.js';
import { buildPark } from './ep17.js';

const plaqueDraw = (name, dates, line = 'HE LOVED THIS BENCH') => (c, w, h) => {
  const g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#c8a050'); g.addColorStop(.5, '#e8c878'); g.addColorStop(1, '#a8802a'); c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.strokeStyle = '#6a4a1a'; c.lineWidth = 6; c.strokeRect(10, 10, w - 20, h - 20);
  c.fillStyle = '#3a2408'; c.textAlign = 'center'; c.font = '800 54px Georgia'; c.fillText('IN MEMORY OF', w / 2, h * .26);
  c.font = '900 86px Georgia'; c.fillText(name, w / 2, h * .5); c.font = '700 48px Georgia'; c.fillText(dates, w / 2, h * .7);
  c.font = 'italic 600 40px Georgia'; c.fillText(line, w / 2, h * .88);
};
const NATE_P = plaqueDraw('NATHAN COLE', 'MAR 3, 1991 — DEC 18, 2026');
const WALT_P = plaqueDraw('WALTER BRIGGS', 'JUN 9, 1944 — DEC 18, 1986');
function buildInsert() {
  const g = new THREE.Group(), ud = g.userData;
  const mk = (draw, y) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.2, .5), new THREE.MeshBasicMaterial({ map: canvasTex(960, 400, draw) })); m.position.set(0, y, 0); g.add(m); return m; };
  ud.a = mk(NATE_P, 100); ud.b = mk(WALT_P, 110);
  g.add(box(3, 1.4, .02, mat('#5a3a22', { rough: .8 }), 0, 100, -.03)); g.add(box(3, 1.4, .02, mat('#5a3a22', { rough: .8 }), 0, 110, -.03));
  g.add(new THREE.AmbientLight('#ffffff', 1));
  return g;
}

const ep = {
  key: 'ep32', brand: 'GLITCH FILES', tag: 'GLITCH FILES · EP 32', title: 'THE PLAQUE', tint: [1.02, 1.0, .98],
  speakers: { nate: { name: 'NATE', role: 'NARRATION', hi: '#9ad0ff' }, walt: { name: 'OLD MAN', role: 'OTHER END OF THE BENCH', hi: '#d8c8a0', color: '#d8c8a0' } },
  init(E) {
    const park = E.sets.park = buildPark(), ud = park.userData;
    E.sets.insert = buildInsert();
    // plaques on the backrests: his bench (third) and the one across the fountain (second)
    const plaque = (bench, draw) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(.34, .14), new THREE.MeshStandardMaterial({ map: canvasTex(480, 200, draw), metalness: .6, roughness: .35 })); m.position.set(0, .86, -.205); bench.add(m); return m; };
    ud.myPlaque = plaque(ud.benches[2], NATE_P); ud.hisPlaque = plaque(ud.benches[1], WALT_P);
    const C = E.cast;
    C.nate = new Char({ name: 'nate', skin: '#e0b090', hair: '#c08a40', hairStyle: 'short', top: '#4a5a8a', pants: '#3a3a40', shoes: '#2a2a2a' });
    C.walt = new Char({ name: 'walt', skin: '#e8c8b0', hair: '#e0e0e0', hairStyle: 'bald', top: '#8a8a90', coat: '#7a7a80', pants: '#6a6a70', shoes: '#1a1a1a', glasses: true, brow: '#d8d8d8' });
    C.p0 = new Char({ name: 'p0', skin: '#efcfb0', hair: '#c9a060', hairStyle: 'ponytail', top: '#d04a5a', pants: '#2a2e3a' });
    C.p1 = new Char({ name: 'p1', skin: '#7a4a30', hair: '#141010', hairStyle: 'short', top: '#3a7a8a', pants: '#4a4a52' });
    const P = E.props;
    P.sandwich = new THREE.Group(); P.sandwich.add(box(.14, .025, .1, mat('#e8c890'), 0, 0, 0)); P.sandwich.add(box(.14, .02, .1, mat('#6aa04a'), 0, .02, 0)); P.sandwich.add(box(.14, .025, .1, mat('#e8c890'), 0, .04, 0)); E.scene.add(P.sandwich);
    P.keys = new THREE.Group(); P.keys.add(box(.02, .07, .005, mat('#c8c8c8', { metal: .9, rough: .3 }), 0, 0, 0)); P.keys.add(box(.04, .04, .006, mat('#3a3a3a'), 0, .045, 0)); E.scene.add(P.keys);
  },
};

// ---------- staging ----------
const U = S => S.set.userData;
// a seat on his bench: local x along the bench (+ = his end), returns world pose facing the fountain
const seat = (S, lx) => { const b = U(S).benches[2]; b.updateMatrixWorld(true); const v = b.localToWorld(new THREE.Vector3(lx, 0, .02)); return { x: v.x, z: v.z, ry: b.rotation.y }; };
const world = (S, o = {}) => {
  U(S).frozen = false;
  [['p0', [-7, 3.6], [7, 3.6], .07, .2], ['p1', [6, -6.0], [-6, -6.0], .06, .6]].forEach(([k, a, b, spd, ph]) => { const u = (S.t * spd + ph) % 1; S.c[k].pose({ x: lerp(a[0], b[0], u), z: lerp(a[1], b[1], u), ry: Math.atan2(b[0] - a[0], b[1] - a[1]), walk: S.t, t: S.t, visible: !o.empty }); });
  S.c.walt.pose({ visible: false }); S.p.sandwich.visible = false; S.p.keys.visible = false;
  if (o.walt) S.c.walt.pose({ ...seat(S, -.6), sit: true, seatH: .5, t: S.t, armL: [-1.0, .15], armR: [-1.0, -.15], expr: 'neutral', ...o.walt });
};
const nate = (S, o = {}) => {
  const n = S.c.nate; n.pose({ ...seat(S, .55), sit: true, seatH: .5, t: S.t, armL: [-1.0, .15], armR: [-1.0, -.15], expr: 'neutral', ...o });
  if (o.sandwich) { const sw = S.p.sandwich; if (sw.parent !== n.handR) n.hold(sw); sw.visible = true; sw.position.set(0, -.08, .06); }
  if (o.keys) { const k = S.p.keys; if (k.parent !== n.handR) n.hold(k); k.visible = true; k.position.set(0, -.1, .05); }
};
const head = (who, dy = -.25) => S => wp(S.c[who].head, 0, dy, 0);
const bl = (i, x, y, z) => S => { const b = U(S).benches[i]; b.updateMatrixWorld(true); return b.localToWorld(new THREE.Vector3(x, y, z)).toArray(); };
// his bench sits at (-3.4, -2.8) facing the fountain (towards +x/+z)
const WIDE = { p: bl(2, -1.2, 2.4, 4.6), p2: bl(2, -.9, 2.3, 4.2), l: bl(2, 0, 1.0, 0), fov: 48, ap: .0012 };
const NATE_F = { p: bl(2, .2, 2.0, 2.3), p2: bl(2, .25, 1.98, 2.15), l: head('nate'), fov: 50, ap: .003 };
const WALT_F = { p: bl(2, -.2, 2.0, 2.3), p2: bl(2, -.25, 1.98, 2.15), l: head('walt'), fov: 50, ap: .003 };
const PLAQUE = { p: bl(2, -.2, 1.15, .75), p2: bl(2, -.12, 1.05, .55), l: S => wp(U(S).myPlaque), fov: 38, ap: .006 };

ep.beats = [
  { spk: 'nate', text: "Every day at lunch I eat on the same bench in the park. Third one from the fountain. Nobody else ever sits there.", flag: 'WEDNESDAY · 12:30 PM', hold: .2,
    shots: [
      { set: 'park', w: 1.3, amb: 'road', act: (S) => { world(S); nate(S, { sandwich: true, armR: [-1.4, -.2], head: [0, .1] }); }, cam: WIDE, fx: { fadeIn: .5 } },
      { set: 'park', w: 1, act: (S) => { world(S); nate(S, { sandwich: true, armR: [-1.6 + Math.sin(S.t * 2) * .1, -.25], expr: 'happy' }); }, cam: NATE_F },
    ] },
  { spk: 'nate', text: 'On Wednesday I noticed something new on the backrest. A little brass plaque. The kind people put up for someone who loved the spot.',
    shots: [
      { set: 'park', w: 1, act: (S, u) => { world(S); nate(S, { head: [lerp(0, 1.4, smooth(seg(u, .2, .6))), .3], expr: 'suspicious' }); }, cam: NATE_F },
      { set: 'park', w: 1.2, act: (S) => { world(S); nate(S, { head: [1.4, .3], expr: 'suspicious' }); }, cam: PLAQUE },
    ] },
  { spk: 'nate', text: 'It had my name on it. Nathan Cole. He loved this bench.',
    shots: [{ set: 'insert', w: 1, act: () => {}, cam: { p: [0, 100, 2.7], p2: [0, 100, 2.3], l: [0, 100, 0], fov: 46, ap: .0005 }, fx: { hum: .8 } }] },
  { spk: 'nate', text: 'Under my name were two dates. My birthday. And this coming Friday.',
    shots: [
      { set: 'insert', w: 1.2, act: () => {}, cam: { p: [0, 99.86, .9], p2: [.15, 99.86, .75], l: [0, 99.86, 0], l2: [.15, 99.86, 0], fov: 46, ap: .0005 }, fx: { hum: 1 } },
      { set: 'park', w: 1, act: (S) => { world(S); nate(S, { head: [1.0, .1], expr: 'scared', noBlink: true }); }, cam: NATE_F, fx: { glitch: [[.4, .12, .5]] } },
    ] },
  { spk: 'nate', text: 'I figured it was a prank. I started prying at it with my car key. Then somebody sat down at the other end of the bench.',
    shots: [
      { set: 'park', w: 1, act: (S) => { world(S); nate(S, { keys: true, head: [1.2, .3], armR: [-1.9 + Math.sin(S.t * 14) * .08, .6], expr: 'angry' }); }, cam: { p: bl(2, -.45, 1.5, 1.3), p2: bl(2, -.4, 1.42, 1.15), l: bl(2, .05, .9, -.2), fov: 46, ap: .004 }, sfx: [[.2, 'pen', .4], [.6, 'pen', .4]] },
      { set: 'park', w: 1.2, act: (S, u) => { world(S, { walt: u > .55 ? {} : null }); if (u <= .55) { const s = seat(S, -.6); S.c.walt.pose({ x: s.x - 1.4 + 1.4 * smooth(u / .55), z: s.z + 1.0 - 1.0 * smooth(u / .55), ry: s.ry - 2.2, walk: S.t, t: S.t }); } nate(S, { keys: true, head: [-.6, .1], expr: 'suspicious' }); }, cam: WIDE, sfx: [[.15, 'step', .3], [.35, 'step', .3]] },
    ] },
  { spk: 'nate', text: "An old man in a grey suit. He didn't even look at me. He just watched the fountain, and said:",
    shots: [
      { set: 'park', w: 1, act: (S) => { world(S, { walt: { head: [0, .05] } }); nate(S, { head: [-1.1, 0], expr: 'suspicious' }); }, cam: WALT_F },
      { set: 'park', w: 1, act: (S) => { world(S, { walt: { head: [0, .05] } }); nate(S, { head: [-1.1, 0], expr: 'worried' }); }, cam: { p: bl(2, 0, 1.8, 3.0), p2: bl(2, 0, 1.75, 2.7), l: bl(2, 0, 1.2, 0), fov: 50, ap: .002 } },
    ] },
  { spk: 'walt', text: 'Leave it, Nathan. I tried that too.',
    shots: [{ set: 'park', w: 1, act: (S) => { world(S, { walt: { head: [0, .05], expr: 'sad' } }); nate(S, { head: [-1.1, 0], expr: 'worried' }); }, cam: { ...WALT_F, p: bl(2, -.3, 1.95, 1.9), fov: 46 }, fx: { hum: .8 } }] },
  { spk: 'nate', text: 'I asked how he knew my name. He just nodded at the bench across the fountain. It had a plaque, too. His name. And a date. Forty years ago, this Friday.',
    shots: [
      { set: 'park', w: 1, act: (S) => { world(S, { walt: { head: [.7, .05], armR: [-1.4, -.6], expr: 'sad' } }); nate(S, { head: [-1.1, 0], expr: 'scared' }); }, cam: WALT_F },
      { set: 'park', w: 1.2, act: (S) => { world(S, { walt: { head: [.7, .05] } }); nate(S, { head: [0, 0], expr: 'scared' }); }, cam: { p: bl(1, -.3, 1.5, 2.6), p2: bl(1, -.15, 1.2, 1.4), l: S => wp(U(S).hisPlaque), fov: 38, ap: .004 } },
      { set: 'insert', w: 1.3, act: () => {}, cam: { p: [0, 110, 2.7], p2: [0, 110, 2.3], l: [0, 110, 0], fov: 46, ap: .0005 }, fx: { hum: 1.1 } },
    ] },
  { spk: 'walt', text: "I sat here every day, same as you. Whatever happens this Friday, Nathan... don't be on this bench.", hold: 1.2, tail: .6,
    shots: [
      { set: 'park', w: 1, act: (S) => { world(S, { empty: true, walt: { head: [.45, 0], expr: 'blank', noBlink: true } }); nate(S, { head: [-1.1, 0], expr: 'scared', noBlink: true }); }, cam: { p: bl(2, .1, 1.95, 1.9), p2: bl(2, .05, 1.93, 1.75), l: head('walt', -.2), fov: 48, ap: .004 }, fx: { hum: 1.3 } },
      { set: 'park', w: 1, act: (S, u) => { world(S, { empty: true, walt: u < .55 ? { head: [.45, 0], expr: 'blank', noBlink: true } : null }); nate(S, { head: [-1.1, 0], expr: 'shocked', noBlink: true }); }, cam: { p: bl(2, -.1, 2.2, 3.0), p2: bl(2, -.1, 2.15, 2.7), l: bl(2, -.1, 1.1, 0), fov: 50, ap: .002 }, fx: { hum: 1.5, glitch: [[1.2, .35, 1.0]] }, sfx: [[1.2, 'hit', .8], [1.2, 'sting', .6]] },
    ] },
];
ep.end = { l1: 'A SICK PRANK...', l3: 'OR A WARNING?', cta: 'Follow for Part 2 ↓', dur: 3.6 };
ep.upload = {
  title: 'A memorial plaque appeared on my park bench… with MY name and this Friday’s date 🪑 #shorts',
  description: "I eat lunch on the same park bench every day. On Wednesday there was a new brass plaque on it. 🪑\nIn memory of Nathan Cole. That's me. My birthday, and this coming Friday.\nThen an old man sat down at the other end and told me to leave it. Part 2 coming.\n\n#r-shortz #glitchfiles #glitchinthematrix #creepy #scarystories #park #storytime #unexplained #shorts",
  tags: 'r-shortz, glitchfiles, glitchinthematrix, creepy, scarystories, park, storytime, unexplained, animation, shorts, fyp',
};
export default ep;
