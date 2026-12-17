// GLITCH FILES · EP 20 — "Rain Line"
// A "rain with a hard edge" story of the kind r/Glitch_in_the_Matrix is known for, retold in our own words; names, park and details are ours.
import * as THREE from 'three';
import { Char, box, cyl, mat, glow, canvasTex, seg, smooth, lerp, clamp, rng, wp, rel } from '../engine/lib.js';
import { buildPark } from './ep17.js';

const LINE = -4.4; // where the rain stops (everything at x < line is raining)
function rainZone() {
  const g = new THREE.Group(), ud = g.userData, W = 16, Z0 = -14, Z1 = 12, N = 2600;
  // curtain of grey air with a hard edge
  const cur = new THREE.Mesh(new THREE.BoxGeometry(W, 9, Z1 - Z0), new THREE.MeshBasicMaterial({ color: '#8a929e', transparent: true, opacity: .22, depthWrite: false })); cur.position.set(-W / 2, 4.5, (Z0 + Z1) / 2); g.add(cur);
  // wet ground: darker, glossy
  const wet = new THREE.Mesh(new THREE.BoxGeometry(W, .02, Z1 - Z0), new THREE.MeshStandardMaterial({ color: '#2e3a2a', roughness: .12, metalness: .3, transparent: true, opacity: .75 })); wet.position.set(-W / 2, .07, (Z0 + Z1) / 2); g.add(wet);
  const pud = new THREE.Mesh(new THREE.BoxGeometry(W, .02, 2.2), new THREE.MeshStandardMaterial({ color: '#4a5260', roughness: .05, metalness: .6 })); pud.position.set(-W / 2, .085, -.2); g.add(pud);
  // streaks
  const geo = new THREE.BoxGeometry(.012, .38, .012), m = new THREE.MeshBasicMaterial({ color: '#dfe6f2', transparent: true, opacity: .55 });
  const inst = new THREE.InstancedMesh(geo, m, N); g.add(inst);
  const r = rng(31), P = []; for (let i = 0; i < N; i++) P.push([-r() * W, r() * 9, Z0 + r() * (Z1 - Z0), 7 + r() * 3]);
  const M = new THREE.Matrix4();
  ud.update = t => { for (let i = 0; i < N; i++) { const p = P[i]; const y = ((p[1] - t * p[3]) % 9 + 9) % 9; M.makeTranslation(p[0], y, p[2]); inst.setMatrixAt(i, M); } inst.instanceMatrix.needsUpdate = true; };
  return g;
}
function book(E) {
  const g = new THREE.Group(); g.add(box(.34, .03, .24, mat('#7a2a2a'), 0, 0, 0)); g.add(box(.32, .025, .22, mat('#f4efe0'), 0, .02, 0));
  const page = new THREE.Group(); page.position.set(0, .035, 0); g.add(page); page.add(box(.16, .004, .21, mat('#fbf8ee'), .08, 0, 0)); g.userData.page = page;
  E.scene.add(g); return g;
}

const ep = {
  key: 'ep20', brand: 'GLITCH FILES', tag: 'GLITCH FILES · EP 20', title: 'RAIN LINE', tint: [1.0, 1.0, 1.02],
  speakers: { marco: { name: 'MARCO', role: 'NARRATION', hi: '#8fd0ff' }, june: { name: 'WOMAN', role: 'ON THE BENCH', hi: '#ffcf5a', color: '#ffcf5a' } },
  init(E) {
    const park = E.sets.park = buildPark();
    park.userData.rain = rainZone(); park.add(park.userData.rain);
    const base = park.userData.update; park.userData.update = (t, Eng) => { base(t); park.userData.rain.userData.update(t); };
    park.userData.setLine = x => { park.userData.rain.position.x = x; };
    const bs = park.userData.benches; bs[0].visible = false; bs[2].position.set(-7.6, 0, 1.0); bs[2].rotation.y = Math.PI / 2; bs[1].position.set(3.2, 0, 2.4); bs[1].rotation.y = -Math.PI / 2;
    const C = E.cast;
    C.marco = new Char({ name: 'marco', skin: '#d9a27a', hair: '#2a1a10', hairStyle: 'short', top: '#3a6a4a', pants: '#3a3a44', shoes: '#e8e0d8', beard: true });
    const jl = { skin: '#efcfb0', hair: '#8a5a3a', hairStyle: 'bun', pants: '#3a3a4a', glasses: true };
    C.wet = new Char({ name: 'wet', ...jl, top: '#7a3a44', hair: '#5a3a26', pants: '#22222c' });
    C.dry = new Char({ name: 'dry', ...jl, top: '#d05a66' });
    const looks = [{ skin: '#7a4a30', hair: '#141010', hairStyle: 'short', top: '#3a7a8a', pants: '#4a4a52' }, { skin: '#e2b08c', hair: '#8a8a8a', hairStyle: 'bald', top: '#6a5a8a', pants: '#3a3a3a' }, { skin: '#c48a62', hair: '#1a1410', hairStyle: 'ponytail', top: '#e0b040', pants: '#2a2e3a' }];
    looks.forEach((l, i) => { C['p' + i] = new Char({ name: 'p' + i, ...l }); });
    E.props.bookW = book(E); E.props.bookD = book(E);
  },
};

// ---------- staging ----------
const B = S => S.set.userData.benches; // [0] (-2.6,2.6) [1] (2.6,2.6) [2] (-3.4,-2.8)
const world = (S, line = LINE) => { S.set.userData.setLine(line); };
const readers = (S, flip = 0, o = {}) => { // wet one on bench 2 (rain side), dry one on bench 1
  for (const [k, bi, bk] of [['wet', 2, 'bookW'], ['dry', 1, 'bookD']]) {
    const b = B(S)[bi], ch = S.c[k];
    const look = o[k] || {};
    ch.pose({ x: b.position.x, z: b.position.z, ry: b.rotation.y, sit: true, seatH: .48, t: S.t, armL: [-1.1, .25], armR: [-1.1, -.25], head: [0, .45], expr: 'neutral', ...look });
    const bkO = S.p[bk]; if (bkO.parent !== ch.handR) ch.hold(bkO); bkO.position.set(-.18, -.05, .12); bkO.rotation.set(-.4, 0, 0); bkO.visible = !look.noBook;
    bkO.userData.page.rotation.z = -Math.PI * smooth(flip);
  }
};
const marco = (S, o = {}) => S.c.marco.pose({ x: LINE + 1.4, z: 3.0, ry: -Math.PI / 2, t: S.t, expr: 'neutral', ...o });
const walkers = (S, u) => { [[2.8, 4.4], [4.2, -1.6], [3.6, 6.0]].forEach(([x, z], i) => { const k = smooth(seg(u, .05 + i * .1, 1)); S.c['p' + i].pose({ x: lerp(x, LINE - 6, k), z, ry: -Math.PI / 2, t: S.t, walk: S.t + i, expr: 'blank', noBlink: true }); }); };

ep.beats = [
  { spk: 'marco', text: 'It had been sunny all afternoon. I was cutting through the park on my way home, when I heard rain.', flag: 'TUESDAY · 4:15 PM', hold: .2,
    shots: [
      { set: 'park', w: 1.3, amb: 'road', act: (S, u) => { world(S); readers(S); marco(S, { x: lerp(6, 1.0, u), walk: S.t, head: [0, 0] }); }, cam: { p: [6.0, 2.4, 7.8], p2: [5.0, 2.2, 7.0], l: S => wp(S.c.marco.head, -3, -.6, -2), fov: 52, ap: .0008 }, fx: { fadeIn: .5 } },
      { set: 'park', w: .9, act: (S, u) => { world(S); readers(S); marco(S, { x: lerp(1.0, -.4, u), walk: S.t, head: [-.3, 0], expr: 'suspicious' }); }, cam: { p: [2.4, 2.1, 6.2], p2: [1.6, 2.0, 6.0], l: S => wp(S.c.marco.head, 0, -.1, 0), fov: 44, ap: .003 } },
    ] },
  { spk: 'marco', text: 'Ten steps ahead, it was pouring. Not a drizzle. A solid wall of rain, with an edge as straight as a ruler.',
    shots: [
      { set: 'park', w: 1.3, act: (S, u) => { world(S); readers(S); marco(S, { x: lerp(-.4, LINE + 1.4, smooth(seg(u, 0, .5))), walk: u < .5 ? S.t : null, expr: 'shocked' }); }, cam: { p: [3.2, 2.1, 3.4], p2: [2.6, 2.0, 3.0], l: [LINE - 1.5, 1.6, 1.2], fov: 50, ap: .0008 }, sfx: [[.1, 'whoosh', .3]] },
      { set: 'park', w: 1.1, act: (S) => { world(S); readers(S); marco(S, { expr: 'shocked', head: [0, -.1] }); }, cam: { p: [LINE + .02, .25, 7.5], p2: [LINE + .02, .45, 6.8], l: [LINE + .02, 1.6, -4], fov: 46, ap: .0006 } },
    ] },
  { spk: 'marco', text: 'On my side, dry pavement and sunshine. On the other side, puddles. I put my hand through the line, and it came back soaking wet.',
    shots: [
      { set: 'park', w: 1.1, act: (S) => { world(S); readers(S); marco(S, { head: [0, .35], expr: 'think' }); }, cam: { p: [LINE + .9, 1.0, 4.4], p2: [LINE + .7, .9, 4.2], l: [LINE - .2, .05, 2.0], fov: 46, ap: .002 } },
      { set: 'park', w: 1.4, act: (S, u) => { world(S); readers(S); marco(S, { x: LINE + 1.0, armR: [-1.5 + .1 * Math.sin(S.t * 3), -.1], head: [.15, .1], expr: 'worried' }); }, cam: { p: [LINE + 2.7, 2.0, 4.6], p2: [LINE + 2.5, 1.95, 4.4], l: [LINE - .3, 1.3, 2.8], fov: 40, ap: .003 }, sfx: [[.4, 'crackle', .3]] },
      { set: 'park', w: .8, act: (S) => { world(S); readers(S); marco(S, { x: LINE + 1.0, armR: [-1.2, .3], head: [.1, .45], expr: 'shocked' }); }, cam: { p: S => rel(S.c.marco.handR, S.c.marco, .1, .3, .7), l: S => wp(S.c.marco.handR), fov: 40, ap: .006 } },
    ] },
  { spk: 'marco', text: 'Through the rain, I could see a woman on a bench, reading. Completely soaked. Not moving at all.',
    shots: [
      { set: 'park', w: 1.2, act: (S) => { world(S); readers(S); marco(S, { head: [-.4, 0], expr: 'worried' }); }, cam: { p: [LINE + 2.8, 2.3, 4.5], p2: [LINE + 2.6, 2.25, 4.4], l: S => wp(S.c.wet.head, 0, -.3, 0), fov: 34, ap: .0015, focus: 5 } },
      { set: 'park', w: 1, act: (S) => { world(S); readers(S); }, cam: { p: S => rel(S.c.wet.head, S.c.wet, .7, -.1, 2.3), p2: S => rel(S.c.wet.head, S.c.wet, .55, -.1, 2.0), l: S => wp(S.c.wet.head, 0, -.15, 0), fov: 40, ap: .003 } },
    ] },
  { spk: 'marco', text: 'Then I noticed the bench behind me. The same woman. The same book. Bone dry. And they both turned the page at the exact same time.',
    shots: [
      { set: 'park', w: 1.1, act: (S) => { world(S); readers(S); marco(S, { ry: Math.PI / 2 - .4, head: [0, 0], expr: 'shocked' }); }, cam: { p: [LINE + .3, 2.3, 3.95], p2: [LINE + .5, 2.25, 3.95], l: S => wp(S.c.dry.head, 0, -.3, 0), fov: 34, ap: .0015 } },
      { set: 'park', w: .9, act: (S, u) => { world(S); readers(S, seg(u, .45, .75)); }, cam: { p: S => rel(S.c.dry.head, S.c.dry, .9, -.1, 1.9), l: S => wp(S.p.bookD), fov: 44, ap: .004 }, sfx: [[.5, 'paper', .5]] },
      { set: 'park', w: .9, act: (S, u) => { world(S); readers(S, seg(u, -.25, .05)); }, cam: { p: S => rel(S.c.wet.head, S.c.wet, .9, -.1, 1.9), l: S => wp(S.p.bookW), fov: 44, ap: .004 }, fx: { glitch: [[.1, .15, .6]] }, sfx: [[0, 'paper', .5]] },
    ] },
  { spk: 'marco', text: 'The dry one closed her book. And she looked right at me.',
    shots: [{ set: 'park', w: 1, act: (S, u) => { world(S); readers(S, 1, { dry: { armL: [-.3, .1], armR: [-.3, -.1], noBook: u > .3, head: [0, -.05], expr: 'blank', noBlink: true } }); }, cam: { p: S => rel(S.c.dry.head, S.c.dry, .15, .05, 2.3), p2: S => rel(S.c.dry.head, S.c.dry, .1, .05, 1.9), l: S => wp(S.c.dry.head, 0, .15, 0), fov: 40, ap: .004 }, fx: { hum: .8 }, sfx: [[.2, 'paper', .4], [.4, 'drone', .4]] }] },
  { spk: 'june', text: 'You shouldn\'t have touched it.', hold: .5,
    shots: [{ set: 'park', w: 1, act: (S) => { world(S); readers(S, 1, { dry: { armL: [-.3, .1], armR: [-.3, -.1], noBook: true, head: [0, -.05], expr: 'blank', noBlink: true } }); }, cam: { p: S => rel(S.c.dry.head, S.c.dry, .05, .1, 1.6), p2: S => rel(S.c.dry.head, S.c.dry, .05, .1, 1.35), l: S => wp(S.c.dry.head, 0, .15, 0), fov: 42, ap: .004 }, fx: { hum: 1.2 } }] },
  { spk: 'marco', text: 'Then everyone else in the park stood up, all at the same time, and walked calmly into the rain.',
    shots: [
      { set: 'park', w: 1.3, act: (S, u) => { world(S); readers(S, 1, { dry: { noBook: true, armL: [-.3, .1], armR: [-.3, -.1], head: [0, -.05], expr: 'blank' } }); walkers(S, u); marco(S, { ry: 0, head: [-.4, 0], expr: 'scared' }); }, cam: { p: [7.0, 2.8, 9.0], p2: [6.2, 2.6, 8.2], l: [-1.5, 1.0, 1.5], fov: 50, ap: .0008 }, sfx: [[.1, 'step', .4], [.5, 'step', .4]] },
      { set: 'park', w: 1, act: (S, u) => { world(S); readers(S, 1, { dry: { noBook: true, armL: [-.3, .1], armR: [-.3, -.1], expr: 'blank' } }); walkers(S, .5 + u * .5); marco(S, { ry: 0, head: [-.6, 0], expr: 'scared' }); }, cam: { p: [LINE + 3.5, 1.4, -3.2], p2: [LINE + 3.0, 1.4, -3.0], l: [LINE - 2, 1.5, 2.0], fov: 46, ap: .0015 } },
    ] },
  { spk: 'marco', text: 'When I turned back to the line, it was not where it had been. It was closer. And it was still moving.', hold: 1.2, tail: .6,
    shots: [
      { set: 'park', w: 1.2, act: (S, u) => { world(S, LINE + .6 * u); readers(S, 1, { dry: { noBook: true, armL: [-.3, .1], armR: [-.3, -.1], expr: 'blank' } }); marco(S, { ry: -Math.PI / 2, head: [0, -.05], expr: 'scared' }); }, cam: { p: [LINE + 1.0, .45, 4.8], p2: [LINE + 1.0, .5, 4.5], l: [LINE + .3, .4, 1.0], fov: 48, ap: .001 } },
      { set: 'park', w: 1.2, act: (S, u) => { world(S, LINE + .6 + .7 * u); marco(S, { x: LINE + 1.4 + .5 * smooth(u), ry: -Math.PI / 2, walk: -S.t * .5, head: [0, -.05], expr: 'shocked', noBlink: true }); }, cam: { p: S => rel(S.c.marco.head, S.c.marco, .25, .05, 1.5), l: S => wp(S.c.marco.head, 0, .1, 0), fov: 48, ap: .004 }, fx: { hum: 1.2, glitch: [[.9, .3, 1.2]] }, sfx: [[0, 'riser', .6], [.9, 'hit', .8], [.9, 'sting', .6]] },
    ] },
];
ep.end = { l1: 'A FREAK STORM...', l3: 'OR SOMETHING COMING?', cta: 'Follow for Part 2 ↓', dur: 3.6 };
ep.upload = {
  title: 'The rain stopped in a perfectly straight line… and it started moving 🌧️ #shorts',
  description: "Sunny park. Then a wall of rain with an edge as straight as a ruler. 🌧️\nOn the other side, a woman reading on a bench, soaked. On my side... the same woman, bone dry. They turned the page at the same time.\nThen she looked at me: \"You shouldn't have touched it.\" Part 2 coming.\n\n#r-shortz #glitchfiles #glitchinthematrix #creepy #scarystories #rain #weird #storytime #unexplained #animation #shorts #fyp",
  tags: 'r-shortz, glitchfiles, glitchinthematrix, creepy, scarystories, rain, weird, storytime, unexplained, animation, shorts, fyp',
};
export default ep;
