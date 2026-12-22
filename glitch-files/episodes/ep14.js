// GLITCH FILES · EP 14 — "Due Date"
// A "the record says I was always here" story of the kind r/Glitch_in_the_Matrix is known for, retold in our own words; names, town and details are ours.
import * as THREE from 'three';
import { Char, box, cyl, mat, glow, canvasTex, seg, smooth, lerp, clamp, rng, wp, rel, scrawl } from '../engine/lib.js';

function spines(seed) {
  return canvasTex(512, 128, (c, w, h) => {
    c.fillStyle = '#2a1d14'; c.fillRect(0, 0, w, h);
    const r = rng(seed), pal = ['#7a2e2a', '#2f4a6b', '#3f5f3a', '#8a6a2a', '#5a3a5f', '#c9b48a', '#1f2f3f', '#8a3f2a'];
    let x = 2; while (x < w - 6) { const bw = 10 + r() * 16, bh = 80 + r() * 44; c.fillStyle = pal[r() * pal.length | 0]; c.fillRect(x, h - bh, bw, bh); c.fillStyle = 'rgba(230,200,120,.5)'; c.fillRect(x + 2, h - bh + 12, bw - 4, 3); c.fillRect(x + 2, h - 22, bw - 4, 3); x += bw + 1; }
  }, { repeat: [3, 1] });
}
// due-date card: every line stamped with the same name, years running back
function cardTex(c, w, h) {
  c.fillStyle = '#efe6cf'; c.fillRect(0, 0, w, h);
  c.fillStyle = '#7a2a2a'; c.font = '800 30px "Liberation Mono", monospace'; c.textAlign = 'center'; c.fillText('DATE DUE', w / 2, 44);
  c.strokeStyle = 'rgba(120,60,40,.5)'; c.lineWidth = 2; c.beginPath(); c.moveTo(w * .42, 60); c.lineTo(w * .42, h - 10); c.stroke();
  const yrs = ['JAN 09 2027', 'MAR 14 2019', 'JUN 02 2008', 'OCT 21 1997', 'APR 30 1986', 'AUG 11 1974', 'FEB 03 1961'];
  yrs.forEach((d, i) => {
    const y = 96 + i * 52; c.strokeStyle = 'rgba(120,60,40,.35)'; c.beginPath(); c.moveTo(10, y + 12); c.lineTo(w - 10, y + 12); c.stroke();
    c.save(); c.translate(18, y); c.rotate((i % 2 ? -1 : 1) * .02); c.fillStyle = i ? 'rgba(60,70,150,.85)' : 'rgba(150,40,40,.9)'; c.font = '700 22px "Liberation Mono", monospace'; c.textAlign = 'left'; c.fillText(d, 0, 0); c.restore();
    scrawl(c, 'Owen Price', w * .46, y + 2, 26, i > 4 ? '#222' : '#1b2a6b', 3 + i);
  });
}
function idxCard(c, w, h) {
  c.fillStyle = '#f4efe0'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(200,60,60,.6)'; c.lineWidth = 3; c.beginPath(); c.moveTo(0, 40); c.lineTo(w, 40); c.stroke();
  c.strokeStyle = 'rgba(80,120,200,.35)'; c.lineWidth = 2; for (let y = 76; y < h; y += 34) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
  c.fillStyle = '#333'; c.font = '700 20px "Liberation Mono", monospace'; c.fillText('BORROWER  ·  1958', 14, 30);
  scrawl(c, 'Owen Price', 30, 130, 44, '#1b2a6b', 9); c.fillStyle = '#444'; c.font = '600 18px "Liberation Mono", monospace'; c.fillText('THE LONG WAY HOME', 14, 190);
}

export function buildLibrary() {
  const g = new THREE.Group(), ud = g.userData;
  const floorT = canvasTex(256, 256, (c, w, h) => { for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#7a5434' : '#6e4a2d'; c.fillRect(0, i * 32, w, 32); c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(0, i * 32 + 30, w, 2); c.fillRect((i * 97) % w, i * 32, 2, 32); } }, { repeat: [4, 4] });
  g.add(box(11, .1, 8, mat('#fff', { map: floorT, rough: .6, unique: true }), 0, -.05, -.5));
  const wall = mat('#d9ccb0'); g.add(box(11, 3.6, .2, wall, 0, 1.8, -4.4)); for (const s of [-1, 1]) g.add(box(.2, 3.6, 8, wall, s * 5.4, 1.8, -.5));
  g.add(box(11, .15, 8, '#e8dfca', 0, 3.6, -.5, { cast: false }));
  g.add(box(11, 3.6, .2, wall, 0, 1.8, 3.5)); g.add(box(1.4, 2.4, .05, mat('#4a3020'), -1.8, 1.2, 3.38)); for (const x of [1.2, 3.6]) g.add(box(1.2, 1.5, .05, glow('#e89a5a', .45), x, 1.8, 3.38, { cast: false }));
  // tall bookcases along the back wall + two freestanding stacks
  const wood = mat('#5a3a22', { rough: .7 });
  const bookcase = (x, z, w, ry = 0, seed = 1) => {
    const grp = new THREE.Group(); grp.position.set(x, 0, z); grp.rotation.y = ry; g.add(grp);
    grp.add(box(w, 2.9, .45, wood, 0, 1.45, -.05));
    for (let i = 0; i < 5; i++) { const y = .2 + i * .55; grp.add(box(w - .08, .04, .42, mat('#6b4628'), 0, y, .02)); const m = new THREE.Mesh(new THREE.PlaneGeometry(w - .12, .46), new THREE.MeshStandardMaterial({ map: spines(seed * 13 + i), roughness: .8 })); m.position.set(0, y + .25, .18); grp.add(m); }
    return grp;
  };
  for (const x of [-4.2, -1.9, 1.9, 4.2]) bookcase(x, -4.05, 2.2, 0, x + 5);
  bookcase(-4.1, -1.2, 2.2, Math.PI / 2, 3); bookcase(-4.1, 1.2, 2.2, Math.PI / 2, 4);
  // arched window between the back cases (evening glow)
  g.add(box(1.3, 1.9, .05, glow('#f0a868', .55), 0, 1.9, -4.28, { cast: false })); g.add(box(.06, 1.9, .08, '#5a3a22', 0, 1.9, -4.25)); g.add(box(1.3, .06, .08, '#5a3a22', 0, 1.9, -4.25));
  // front desk (librarian stands behind it at z ~ -1.6, facing +z)
  g.add(box(3.0, 1.05, .75, mat('#6b4628', { rough: .6 }), .6, .53, -.9)); g.add(box(3.1, .06, .85, mat('#3c2a1c', { rough: .3 }), .6, 1.08, -.9));
  // banker's lamp
  ud.lamp = new THREE.Group(); ud.lamp.position.set(1.7, 1.11, -1.05); g.add(ud.lamp);
  ud.lamp.add(cyl(.09, .03, mat('#b08a3a', { metal: .8, rough: .3 }), 0, .015, 0, 16)); ud.lamp.add(cyl(.015, .3, mat('#b08a3a', { metal: .8, rough: .3 }), 0, .17, 0, 8));
  const shade = new THREE.Mesh(new THREE.CylinderGeometry(.06, .16, .1, 16, 1, true, 0, Math.PI), mat('#1f6b3a', { rough: .3, double: true })); shade.position.set(0, .34, 0); shade.rotation.z = Math.PI / 2; ud.lamp.add(shade);
  ud.lamp.add(box(.2, .02, .02, glow('#ffe2a0', 1.2), 0, .31, 0, { cast: false }));
  const ll = new THREE.PointLight('#ffd89a', 2.2, 3.5, 1.8); ll.position.set(1.7, 1.35, -.8); g.add(ll);
  // card catalog cabinet beside the desk
  ud.cat = new THREE.Group(); ud.cat.position.set(3.2, 0, -1.3); g.add(ud.cat);
  ud.cat.add(box(1.0, 1.25, .6, mat('#7a5232', { rough: .5 }), 0, .63, 0));
  for (let r = 0; r < 4; r++) for (let k = 0; k < 3; k++) { ud.cat.add(box(.28, .24, .02, mat('#8a6040'), -.33 + k * .33, .25 + r * .29, .31)); ud.cat.add(box(.06, .03, .03, mat('#c9a64a', { metal: .9, rough: .3 }), -.33 + k * .33, .25 + r * .29, .33)); }
  // stamp + ink pad on the desk
  g.add(box(.16, .02, .1, mat('#2a2a6a'), .2, 1.12, -.85));
  // lights
  for (const x of [-2.5, 2.5]) { g.add(cyl(.22, .06, glow('#fff0d0', .6), x, 3.5, -1, 16)); const p = new THREE.PointLight('#ffe6c0', 3.5, 8, 1.6); p.position.set(x, 3.2, -1); g.add(p); }
  g.add(new THREE.HemisphereLight('#ffe9cc', '#3a2a20', .7));
  const key = new THREE.DirectionalLight('#ffd9a8', .8); key.position.set(3, 6, 5); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); Object.assign(key.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7, near: 1, far: 20 }); g.add(key); g.add(key.target);
  return g;
}

const ep = {
  key: 'ep14', brand: 'GLITCH FILES', tag: 'GLITCH FILES · EP 14', title: 'DUE DATE', tint: [1.04, 1.0, .95],
  speakers: { owen: { name: 'OWEN', role: 'NARRATION', hi: '#ffd59a' }, lib: { name: 'MRS. OKAFOR', role: 'LIBRARIAN', hi: '#9fe0ff', color: '#9fe0ff' } },
  init(E) {
    E.sets.lib = buildLibrary();
    const C = E.cast;
    C.owen = new Char({ name: 'owen', skin: '#e6bc98', hair: '#3a2a1c', hairStyle: 'fringe', top: '#7a3a2a', coat: '#3a4a5a', pants: '#2a2e38', glasses: true });
    C.lib = new Char({ name: 'lib', skin: '#6b4430', hair: '#d8d4cc', hairStyle: 'bun', top: '#5a3f6a', pants: '#2e2a36', glasses: true });
    const P = E.props;
    // book: cover, pages, and the due card inside the back cover
    P.book = new THREE.Group();
    P.book.add(box(.26, .035, .36, mat('#2f4a3a', { rough: .6 }), 0, 0, 0)); P.book.add(box(.24, .03, .34, mat('#efe8d6'), .005, 0, 0));
    const ct = canvasTex(256, 64, (c, w, h) => { c.fillStyle = '#2f4a3a'; c.fillRect(0, 0, w, h); c.fillStyle = '#d9c27a'; c.font = '700 20px Georgia'; c.textAlign = 'center'; c.fillText('THE LONG WAY HOME', w / 2, 40); });
    const cv = new THREE.Mesh(new THREE.PlaneGeometry(.22, .06), new THREE.MeshStandardMaterial({ map: ct })); cv.rotation.x = -Math.PI / 2; cv.position.set(0, .019, -.08); P.book.add(cv);
    E.scene.add(P.book);
    P.card = new THREE.Mesh(new THREE.PlaneGeometry(.16, .3), new THREE.MeshStandardMaterial({ map: canvasTex(256, 480, cardTex), roughness: .9 })); P.card.rotation.x = -Math.PI / 2; E.scene.add(P.card);
    P.drawer = new THREE.Group(); P.drawer.add(box(.3, .2, .5, mat('#8a6040'), 0, 0, 0));
    for (let i = 0; i < 12; i++) P.drawer.add(box(.26, .16, .006, mat(i % 2 ? '#efe9d8' : '#f6f1e2'), 0, .03, -.2 + i * .034));
    P.idx = new THREE.Mesh(new THREE.PlaneGeometry(.26, .16), new THREE.MeshStandardMaterial({ map: canvasTex(320, 200, idxCard), roughness: .9 })); P.drawer.add(P.idx); P.idx.position.set(0, .17, .19); P.idx.rotation.x = -.35;
    E.scene.add(P.drawer);
    P.stamp = new THREE.Group(); P.stamp.add(cyl(.03, .12, mat('#2a1a10'), 0, .06, 0, 10)); P.stamp.add(box(.07, .03, .05, '#555', 0, -.01, 0)); E.scene.add(P.stamp);
  },
};

// ---------- staging ----------
const OWEN = { x: .5, z: .55, ry: Math.PI }, LIB = { x: .6, z: -1.75, ry: 0 };
const base = (S, o = {}) => {
  const P = S.p; P.book.visible = o.book ?? true; P.book.position.set(...(o.bookAt || [.5, 1.13, -.65])); P.book.rotation.set(0, o.bookRy ?? .15, 0);
  P.card.visible = o.card ?? false; P.card.position.set(.5, 1.152, -.65); P.card.rotation.set(-Math.PI / 2, 0, .15);
  P.drawer.visible = o.drawer ?? false; P.drawer.position.set(-.3, 1.21, -.75); P.drawer.rotation.set(0, 0, 0);
  P.stamp.visible = true; P.stamp.position.set(.15, 1.12 + (o.stampY ?? 0), -.85);
};
const owen = (S, o = {}) => S.c.owen.pose({ ...OWEN, t: S.t, expr: 'neutral', ...o });
const lib = (S, o = {}) => S.c.lib.pose({ ...LIB, t: S.t, expr: 'happy', ...o });
const face = (who, dx, dz, dy = -.3, fov = 36) => ({ p: S => rel(S.c[who].head, S.c[who], dx, dy, dz), p2: S => rel(S.c[who].head, S.c[who], dx * .8, dy + .05, dz - .35), l: S => wp(S.c[who].head, 0, .2, 0), fov, ap: .004 });
const DESK = { p: [-2.6, 1.9, 3.0], p2: [-2.2, 1.85, 2.6], l: [.6, 1.25, -.8], fov: 40, ap: .002 };

ep.beats = [
  { spk: 'owen', text: 'Last week I checked out a book from my town library. When I opened the back cover, the due date card was already full.', flag: 'MAPLE FALLS PUBLIC LIBRARY', hold: .2,
    shots: [
      { set: 'lib', w: 1.2, amb: 'shop', act: (S, u) => { base(S, { bookAt: [-.5, 1.2, 1.05] }); const k = smooth(seg(u, 0, .7)); S.c.owen.pose({ x: lerp(-2.1, -1.4, k), z: lerp(3.0, 2.0, k), ry: Math.PI - .2, walk: k < 1 ? S.t : null, t: S.t, armR: [-.9, 0] }); const b = S.p.book; if (b.parent !== S.c.owen.handR) S.c.owen.hold(b); b.position.set(0, -.04, .08); b.rotation.set(Math.PI / 2, 0, 0); },
        cam: { p: [-1.5, 1.7, -1.5], p2: [-1.5, 1.65, -1.2], l: S => wp(S.c.owen.head, 0, -.25, 0), fov: 40, ap: .002 }, fx: { fadeIn: .5 }, sfx: [[.2, 'step', .25], [.5, 'step', .25]] },
      { set: 'lib', w: 1, act: (S) => { base(S, { card: true }); }, cam: { p: [.5, 1.62, -.62], p2: [.5, 1.5, -.64], l: [.5, 1.15, -.65], fov: 30, ap: .01 }, sfx: [[.2, 'paper', .5]] },
    ] },
  { spk: 'owen', text: 'Every stamp had the same name written beside it. Mine. Owen Price. All the way back to nineteen sixty-one.',
    shots: [
      { set: 'lib', w: 1.3, act: (S, u) => { base(S, { card: true }); }, cam: { p: [.5, 1.5, -.48], p2: [.5, 1.42, -.72], l: [.5, 1.15, -.6], l2: [.5, 1.15, -.74], fov: 28, ap: .012 }, fx: { hum: .6 } },
      { set: 'lib', w: .9, act: (S) => { base(S, { card: true }); owen(S, { head: [0, .55], expr: 'shocked' }); }, cam: face('owen', .3, 2.3) },
    ] },
  { spk: 'owen', text: 'I figured it was a prank, or some other Owen. So I carried it up to the front desk.',
    shots: [{ set: 'lib', w: 1, act: (S, u) => { base(S, { book: false }); const k = smooth(u); S.c.owen.pose({ x: lerp(-1.6, OWEN.x, k), z: lerp(2.4, OWEN.z, k), ry: lerp(2.7, Math.PI, k), walk: k < 1 ? S.t : null, t: S.t, armR: [-.9, 0], expr: 'suspicious' }); lib(S, { expr: 'neutral', head: [0, .4] }); const b = S.p.book; if (b.parent !== S.c.owen.handR) S.c.owen.hold(b); b.visible = true; b.position.set(0, -.04, .08); b.rotation.set(Math.PI / 2, 0, 0); },
      cam: DESK, sfx: [[.2, 'step', .25], [.5, 'step', .25], [.8, 'step', .25]] }] },
  { spk: 'owen', text: 'The librarian, Mrs. Okafor, didn\'t even look at the card. She just looked up at me and smiled.',
    shots: [
      { set: 'lib', w: 1, act: (S) => { base(S); owen(S); lib(S, { expr: 'neutral', head: [0, .4] }); }, cam: { p: [2.6, 1.75, 1.6], p2: [2.4, 1.72, 1.3], l: [.55, 1.4, -.6], fov: 40, ap: .003 } },
      { set: 'lib', w: 1, act: (S, u) => { base(S); owen(S); lib(S, { expr: u > .4 ? 'happy' : 'neutral', head: [0, lerp(.35, 0, smooth(seg(u, .1, .5)))] }); }, cam: face('lib', .3, 2.2) },
    ] },
  { spk: 'lib', text: 'Oh, you\'re back. You always bring that one back right on time.',
    shots: [{ set: 'lib', w: 1, act: (S) => { base(S); owen(S, { expr: 'worried' }); lib(S, { armR: [-.8, .2] }); }, cam: face('lib', -.25, 2.0) }] },
  { spk: 'owen', text: 'I told her I had never borrowed it before. She opened the old card catalog and pulled out an entire drawer. Every single card had my signature.',
    shots: [
      { set: 'lib', w: 1, act: (S) => { base(S); owen(S, { expr: 'worried', armL: [-.6, .3] }); lib(S, { expr: 'neutral' }); }, cam: face('owen', -.35, 2.2) },
      { set: 'lib', w: 1, act: (S, u) => { base(S, { drawer: u > .6 }); const k = smooth(seg(u, 0, .5)); S.c.lib.pose({ x: lerp(LIB.x, 2.6, k), z: lerp(LIB.z, -.55, k), ry: lerp(0, Math.PI / 2, k), walk: k > 0 && k < 1 ? S.t : null, t: S.t, armR: [-1.2 * seg(u, .5, .7), 0], expr: 'neutral' }); owen(S, { head: [.5, 0] }); },
        cam: { p: [1.2, 1.9, 2.4], p2: [1.4, 1.85, 2.1], l: [2.8, 1.0, -1.0], fov: 42, ap: .002 }, sfx: [[.6, 'paper', .4]] },
      { set: 'lib', w: 1.1, act: (S) => { base(S, { drawer: true, book: false }); }, cam: { p: [-.3, 1.9, -.1], p2: [-.3, 1.8, -.22], l: [-.3, 1.36, -.58], fov: 32, ap: .008 }, fx: { hum: .7 }, sfx: [[.2, 'paper', .5]] },
    ] },
  { spk: 'owen', text: 'The oldest card was signed in fountain pen, dated nineteen fifty-eight. Twenty years before I was born. And it was my handwriting. Exactly.',
    shots: [
      { set: 'lib', w: 1.2, act: (S) => { base(S, { drawer: true, book: false }); }, cam: { p: [-.3, 1.62, -.3], p2: [-.3, 1.58, -.36], l: [-.3, 1.37, -.56], fov: 32, ap: .01 }, fx: { hum: 1 }, sfx: [[0, 'drone', .4]] },
      { set: 'lib', w: .9, act: (S) => { base(S, { drawer: true, book: false }); owen(S, { expr: 'scared', head: [0, .5] }); lib(S); }, cam: face('owen', .25, 2.1) },
    ] },
  { spk: 'lib', text: 'Same as always, then. Due back in two weeks.', hold: .3,
    shots: [{ set: 'lib', w: 1, act: (S, u) => { base(S, { drawer: true, stampY: u > .55 && u < .7 ? -.02 : .12 * (1 - seg(u, .2, .55)) }); owen(S, { expr: 'worried' }); lib(S, { armR: [u > .2 && u < .8 ? -1.1 : -.2, .2] }); },
      cam: { p: [-1.6, 1.8, .9], p2: [-1.3, 1.75, .6], l: [.5, 1.3, -1.2], fov: 40, ap: .003 }, sfx: [[.6, 'hit', .5]] }] },
  { spk: 'owen', text: 'She slid the book back across the desk, and then she said the strangest thing. Don\'t read the last chapter this time.', hold: 1.2, tail: .6,
    shots: [
      { set: 'lib', w: 1, act: (S, u) => { base(S, { bookAt: [lerp(.6, .5, u), 1.13, lerp(-.95, -.55, smooth(u))] }); owen(S, { expr: 'worried', head: [0, .4] }); lib(S, { expr: 'neutral', armR: [-.9, .1] }); }, cam: DESK, sfx: [[.3, 'paper', .3]] },
      { set: 'lib', w: 1, act: (S) => { base(S); owen(S, { expr: 'scared' }); lib(S, { expr: 'happy', noBlink: true }); }, cam: { ...face('lib', 0, 1.8, -.25, 32) }, fx: { glitch: [[.6, .2, .8]] }, sfx: [[.6, 'glitch', .5]] },
      { set: 'lib', w: .8, act: (S) => { base(S); owen(S, { expr: 'shocked', noBlink: true }); }, cam: face('owen', -.3, 2.0), fx: { glitch: [[.45, .45, 1.2]] }, sfx: [[.45, 'sting', .8]] },
    ] },
];
ep.end = { l1: 'BORROWED BOOK...', l3: 'OR BORROWED LIFE?', cta: 'Follow for Part 2 ↓', dur: 3.6 };
ep.upload = {
  title: 'My library book\'s due-date card had MY name on it… back to 1961 📚 #shorts',
  description: "Borrowed a book from my town library. The due-date card inside was full: every stamp signed with my name, back to 1961. 📚\nThe librarian just smiled: \"You always bring that one back on time.\" Then she showed me a card I signed in 1958. Twenty years before I was born.\nPart 2 coming. 🕰️\n\n#r-shortz #glitchfiles #glitchinthematrix #creepy #scarystories #library #timeloop #storytime #unexplained #animation #shorts #fyp",
  tags: 'r-shortz, glitchfiles, glitchinthematrix, creepy, scarystories, library, timeloop, storytime, unexplained, animation, shorts, fyp',
};
export default ep;
