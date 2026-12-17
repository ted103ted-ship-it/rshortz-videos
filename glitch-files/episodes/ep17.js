// GLITCH FILES · EP 17 — "Pause"
// A "the world froze for a second" story of the kind r/Glitch_in_the_Matrix is known for, retold in our own words; names, park and details are ours.
import * as THREE from 'three';
import { Char, box, cyl, mat, glow, canvasTex, speckle, seg, smooth, lerp, clamp, rng, tree, wp, rel } from '../engine/lib.js';

export function buildPark() {
  const g = new THREE.Group(), ud = g.userData;
  const skyT = canvasTex(64, 512, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#5f9ad8'); gr.addColorStop(.55, '#a8cdf0'); gr.addColorStop(.75, '#e8f0f4'); gr.addColorStop(1, '#8aa07a'); c.fillStyle = gr; c.fillRect(0, 0, w, h); });
  g.add(new THREE.Mesh(new THREE.SphereGeometry(150, 24, 16), new THREE.MeshBasicMaterial({ map: skyT, side: THREE.BackSide, fog: false })));
  const grassT = canvasTex(256, 256, speckle('#6f9a4a', ['#628a40', '#7ca858', '#5a823a'], 3000, 4), { repeat: [24, 24] });
  g.add(box(120, .1, 120, mat('#fff', { map: grassT, rough: 1, unique: true }), 0, -.05, 0, { cast: false }));
  // paved path crossing the scene along x, plaza circle at the origin
  const pathT = canvasTex(256, 64, speckle('#c9c2b2', ['#bdb6a6', '#d6cfbf'], 900, 6), { repeat: [10, 1] });
  g.add(box(60, .04, 2.2, mat('#fff', { map: pathT, rough: .9, unique: true }), 0, .01, -.2, { cast: false }));
  const plaza = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 4.2, .05, 40), mat('#d2cbbb', { rough: .9 })); plaza.position.set(0, .02, -.2); plaza.receiveShadow = true; g.add(plaza);
  // fountain
  g.add(cyl(1.5, .5, mat('#a8a296', { rough: .7 }), 0, .25, -.2, 28)); g.add(cyl(1.3, .1, mat('#5a8ab0', { rough: .1, metal: .2 }), 0, .46, -.2, 28));
  g.add(cyl(.18, 1.1, mat('#a8a296'), 0, .8, -.2, 12)); g.add(cyl(.5, .1, mat('#a8a296'), 0, 1.35, -.2, 16));
  ud.jet = new THREE.Mesh(new THREE.CylinderGeometry(.05, .12, .7, 8), new THREE.MeshStandardMaterial({ color: '#dff2ff', transparent: true, opacity: .6, roughness: .1 })); ud.jet.position.set(0, 1.75, -.2); g.add(ud.jet);
  // benches facing the fountain
  const benchM = mat('#7a5232', { rough: .7 }), iron = mat('#2a2c30', { metal: .6, rough: .5 });
  ud.benches = [];
  for (const [x, z, ry] of [[-2.6, 2.6, Math.PI * .8], [2.6, 2.6, -Math.PI * .8], [-3.4, -2.8, Math.PI * .2]]) {
    const b = new THREE.Group(); b.position.set(x, 0, z); b.rotation.y = ry + Math.PI; g.add(b); ud.benches.push(b);
    b.add(box(1.8, .06, .5, benchM, 0, .48, 0)); b.add(box(1.8, .45, .06, benchM, 0, .78, -.24)); for (const s of [-.8, .8]) b.add(box(.06, .48, .5, iron, s, .24, 0));
  }
  // lamp posts
  for (const [x, z] of [[-4.6, 1.4], [4.6, 1.4], [0, -4.8]]) { g.add(cyl(.06, 3.2, iron, x, 1.6, z, 8)); g.add(box(.3, .4, .3, mat('#2a2c30'), x, 3.3, z)); g.add(box(.22, .26, .22, glow('#fff2cc', .4), x, 3.25, z, { cast: false })); }
  // trees ring
  const r = rng(17);
  for (let i = 0; i < 26; i++) { const a = i / 26 * Math.PI * 2 + r() * .2, d = 9 + r() * 10; const t = tree(3 + r() * 3, r() < .5 ? '#3f7a3a' : '#2f6a33'); t.position.set(Math.cos(a) * d, 0, Math.sin(a) * d - 2); g.add(t); }
  // daylight
  g.add(new THREE.HemisphereLight('#cfe4ff', '#6a7a4a', 1.0));
  const sun = new THREE.DirectionalLight('#fff2dc', 2.2); sun.position.set(-6, 12, 8); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -12, right: 12, top: 12, bottom: -12, near: 1, far: 40 }); g.add(sun); g.add(sun.target);
  ud.update = t => { if (!ud.frozen) ud.jet.scale.y = 1 + Math.sin(t * 9) * .06; };
  return g;
}

function pigeon() {
  const g = new THREE.Group(); const grey = mat('#8a8e96', { rough: .8 }), dark = mat('#5a5e66');
  g.add(box(.16, .12, .26, grey, 0, 0, 0)); const h = box(.1, .1, .1, mat('#6a7a8a'), 0, .08, .14); g.add(h); g.add(box(.03, .02, .05, mat('#e0a040'), 0, .07, .21));
  const wl = new THREE.Group(), wr = new THREE.Group(); wl.position.set(-.08, .04, 0); wr.position.set(.08, .04, 0); g.add(wl, wr);
  wl.add(box(.32, .02, .16, dark, -.16, 0, 0)); wr.add(box(.32, .02, .16, dark, .16, 0, 0));
  g.add(box(.1, .02, .14, dark, 0, .02, -.18));
  g.userData = { wl, wr };
  return g;
}

const ep = {
  key: 'ep17', brand: 'GLITCH FILES', tag: 'GLITCH FILES · EP 17', title: 'PAUSE', tint: [1.0, 1.01, 1.03],
  speakers: { tomas: { name: 'TOMÁS', role: 'NARRATION', hi: '#9fe0a0' } },
  init(E) {
    E.sets.park = buildPark();
    const C = E.cast;
    C.tomas = new Char({ name: 'tomas', skin: '#c48a62', hair: '#1a1410', hairStyle: 'curly', top: '#e0b040', pants: '#3a4a6a', shoes: '#f2f2f2' });
    const looks = [
      { skin: '#efcfb0', hair: '#c9a060', hairStyle: 'ponytail', top: '#d04a5a', pants: '#2a2e3a' },
      { skin: '#7a4a30', hair: '#141010', hairStyle: 'short', top: '#3a7a8a', pants: '#4a4a52' },
      { skin: '#e2b08c', hair: '#8a8a8a', hairStyle: 'bald', top: '#6a5a8a', pants: '#3a3a3a', glasses: true },
      { skin: '#d9a27a', hair: '#3a2010', hairStyle: 'bun', top: '#f0e6d0', pants: '#5a6a3a' },
      { skin: '#a8714c', hair: '#1a1410', hairStyle: 'cap', cap: '#2a6ad0', top: '#2a6ad0', pants: '#22232b' },
    ];
    looks.forEach((o, i) => { C['p' + i] = new Char({ name: 'p' + i, ...o }); });
    const P = E.props;
    P.birds = [pigeon(), pigeon(), pigeon()]; P.birds.forEach(b => E.scene.add(b));
    P.coffee = new THREE.Group(); P.coffee.add(cyl(.045, .13, mat('#f4f0e6'), 0, 0, 0, 12)); P.coffee.add(cyl(.048, .04, mat('#7a5232'), 0, .02, 0, 12)); const stm = new THREE.MeshStandardMaterial({ color: '#ffffff', transparent: true, opacity: .35, roughness: 1, depthWrite: false }); for (let i = 0; i < 4; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(.035 + i * .01, 8, 6), stm); m.position.set(Math.sin(i * 2) * .02, .12 + i * .06, Math.cos(i * 2) * .015); P.coffee.add(m); } E.scene.add(P.coffee);
    P.ball = new THREE.Mesh(new THREE.SphereGeometry(.12, 14, 10), mat('#e84a3a', { rough: .5 })); P.ball.castShadow = true; E.scene.add(P.ball);
  },
};

// ---------- staging ----------
const TOM = { x: -2.6, z: 2.6 }; // on the bench
// background people: paths across the plaza; t is "world time" so freezing the world means holding wt
const CROWD = [
  { k: 'p0', a: [-7, .3], b: [7, .3], spd: .09, ph: .1 },
  { k: 'p1', a: [6, -1.1], b: [-6, -1.1], spd: .07, ph: .5 },
  { k: 'p2', a: [1.6, 3.6], b: [1.6, 3.6], spd: 0, ph: 0, sit: true },
  { k: 'p3', a: [-6, -3.6], b: [6, -3.6], spd: .06, ph: .3 },
  { k: 'p4', a: [3.4, -2.2], b: [3.4, -2.2], spd: 0, ph: 0, phone: true },
];
const crowd = (S, wt, o = {}) => {
  S.set.userData.frozen = !!o.frozen;
  for (const c of CROWD) {
    const ch = S.c[c.k];
    if (c.spd) { const u = ((wt * c.spd + c.ph) % 1); const x = lerp(c.a[0], c.b[0], u), z = lerp(c.a[1], c.b[1], u); const ry = Math.atan2(c.b[0] - c.a[0], c.b[1] - c.a[1]); ch.pose({ x, z, ry: o.look ? Math.atan2(TOM.x - x, TOM.z - z) : ry, walk: o.frozen || o.look ? null : wt, t: wt, expr: o.look ? 'blank' : 'neutral', noBlink: !!(o.frozen || o.look) }); }
    else if (c.sit) ch.pose({ x: c.a[0], z: c.a[1], ry: o.look ? Math.atan2(TOM.x - c.a[0], TOM.z - c.a[1]) : Math.PI * .85, sit: true, seatH: .48, t: wt, expr: o.look ? 'blank' : 'happy', noBlink: !!(o.frozen || o.look), head: o.look ? [0, 0] : [Math.sin(wt) * .3, .1] });
    else ch.pose({ x: c.a[0], z: c.a[1], ry: o.look ? Math.atan2(TOM.x - c.a[0], TOM.z - c.a[1]) : -.6, t: wt, armR: o.look ? [0, 0] : [-1.3, .2], head: o.look ? [0, 0] : [0, .5], expr: o.look ? 'blank' : 'neutral', noBlink: !!(o.frozen || o.look) });
  }
};
// three pigeons: flight along an arc driven by world time
const birds = (S, wt, o = {}) => {
  S.p.birds.forEach((b, i) => {
    const u = (wt * .16 + i * .23) % 1; const x = lerp(-6, 6, u) + i * .4, y = 1.6 + Math.sin(u * Math.PI) * 1.4 + i * .3, z = -1 + i * .7;
    b.position.set(o.at && i === 0 ? o.at[0] : x, o.at && i === 0 ? o.at[1] : y, o.at && i === 0 ? o.at[2] : z); b.rotation.set(0, Math.PI / 2, 0);
    const f = o.frozen ? .9 : Math.sin(wt * 22 + i) * .9; b.userData.wl.rotation.z = f; b.userData.wr.rotation.z = -f; b.visible = true;
  });
};
const tom = (S, o = {}) => { S.c.tomas.pose({ x: TOM.x, z: TOM.z, ry: Math.atan2(0 - TOM.x, -.2 - TOM.z), sit: true, seatH: .48, t: S.t, armR: [-1.0, .3], expr: 'neutral', ...o }); const c = S.p.coffee; c.visible = true; S.c.tomas.root.updateMatrixWorld(true); const h = wp(S.c.tomas.handR); c.position.set(h[0], h[1] + .02, h[2]); c.rotation.set(0, 0, 0); };
const ball = (S, wt, frozen) => { const b = S.p.ball; b.visible = true; const u = (wt * .5) % 1; b.position.set(lerp(-1.5, 1.5, u) + 2, .12 + Math.abs(Math.sin(u * Math.PI * 3)) * (frozen ? 0 : .9) + (frozen ? .55 : 0), 1.2); };
const face = (dx, dz, dy = -.3, fov = 36) => ({ p: S => rel(S.c.tomas.head, S.c.tomas, dx, dy, dz), p2: S => rel(S.c.tomas.head, S.c.tomas, dx * .8, dy + .05, dz - .3), l: S => wp(S.c.tomas.head, 0, .15, 0), fov, ap: .004 });
const WIDE = { p: [-6.2, 2.4, 6.4], p2: [-5.4, 2.2, 5.6], l: [0, 1.0, -.2], fov: 46, ap: .0012 };
const FREEZE_T = 30; // world time frozen at this value

ep.beats = [
  { spk: 'tomas', text: 'I was sitting on a bench in the park by my office, eating lunch. Normal Tuesday. Fountain going, pigeons everywhere, people cutting across the plaza.', flag: 'TUESDAY · 12:41 PM', hold: .2,
    shots: [
      { set: 'park', w: 1.3, amb: 'road', act: (S) => { crowd(S, S.t); birds(S, S.t); tom(S); ball(S, S.t); }, cam: WIDE, fx: { fadeIn: .5 } },
      { set: 'park', w: 1, act: (S) => { crowd(S, S.t); birds(S, S.t); tom(S, { expr: 'happy', head: [.2, 0] }); ball(S, S.t); }, cam: face(.45, 2.4) },
    ] },
  { spk: 'tomas', text: 'A pigeon took off right in front of me. And about a foot off the ground, it just stopped. Wings out. Hanging in the air like a photo.',
    shots: [
      { set: 'park', w: 1, act: (S, u) => { crowd(S, S.t); const k = smooth(seg(u, 0, .45)); birds(S, S.t, { at: [-1.6, lerp(.1, .55, k), 1.9], frozen: u > .45 }); tom(S, { head: [-.3, .3] }); ball(S, S.t); }, cam: { p: [-.55, .55, 1.45], p2: [-.6, .56, 1.5], l: [-1.7, .75, 2.05], fov: 60, ap: .002 }, sfx: [[.1, 'whoosh', .4], [.45, 'glitch', .4]] },
      { set: 'park', w: 1.2, act: (S) => { crowd(S, FREEZE_T, { frozen: true }); birds(S, FREEZE_T, { at: [-1.6, .55, 1.9], frozen: true }); tom(S, { head: [-.3, .3], expr: 'shocked' }); ball(S, FREEZE_T, true); }, cam: { p: [-.75, .62, 1.55], p2: [-.9, .6, 1.62], l: [-1.6, .55, 1.9], fov: 32, ap: .006 }, fx: { hum: .8 } },
    ] },
  { spk: 'tomas', text: 'Then I noticed the silence. The fountain had stopped mid-splash. A red ball was frozen at the top of its bounce. Every person in the plaza was stuck mid-step.',
    shots: [
      { set: 'park', w: 1, act: (S) => { crowd(S, FREEZE_T, { frozen: true }); birds(S, FREEZE_T, { at: [-1.6, .55, 1.9], frozen: true }); tom(S, { expr: 'scared', head: [.2, 0] }); ball(S, FREEZE_T, true); }, cam: { p: [1.5, .9, 3.0], p2: [1.4, .88, 2.7], l: [.5, .67, 1.2], fov: 38, ap: .004 }, fx: { hum: 1 }, sfx: [[0, 'drone', .4]] },
      { set: 'park', w: 1.3, act: (S, u) => { crowd(S, FREEZE_T, { frozen: true }); birds(S, FREEZE_T, { at: [-1.6, .55, 1.9], frozen: true }); tom(S, { expr: 'scared', head: [lerp(-.5, .5, u), 0] }); ball(S, FREEZE_T, true); }, cam: { p: [6.5, 1.6, 4.5], p2: [5.6, 1.6, 5.4], l: [0, 1.1, -.2], fov: 42, ap: .0012 }, fx: { hum: 1 } },
    ] },
  { spk: 'tomas', text: 'Except me. I could move. I could breathe. I looked down at my coffee, and the steam was hanging over the cup, completely still.',
    shots: [
      { set: 'park', w: 1, act: (S) => { crowd(S, FREEZE_T, { frozen: true }); birds(S, FREEZE_T, { at: [-1.6, .55, 1.9], frozen: true }); tom(S, { expr: 'scared', armL: [-.9, .4], head: [0, .45] }); ball(S, FREEZE_T, true); }, cam: face(-.3, 2.1) },
      { set: 'park', w: 1, act: (S) => { crowd(S, FREEZE_T, { frozen: true }); birds(S, FREEZE_T, { at: [-1.6, .55, 1.9], frozen: true }); tom(S, { expr: 'scared', head: [0, .45] }); ball(S, FREEZE_T, true); }, cam: { p: S => wp(S.p.coffee, .25, .3, .35), l: S => wp(S.p.coffee, 0, .05, 0), fov: 34, ap: .01 } },
    ] },
  { spk: 'tomas', text: 'I counted. Eight seconds. Nine. On ten, everything snapped back at once. The pigeon flapped away. The fountain splashed. The ball hit the ground.',
    shots: [
      { set: 'park', w: 1.3, act: (S, u) => { const live = u > .62; const wt = live ? FREEZE_T + (u - .62) * 6 : FREEZE_T; crowd(S, wt, { frozen: !live }); birds(S, wt, { at: live ? null : [-1.6, .55, 1.9], frozen: !live }); tom(S, { expr: live ? 'shocked' : 'scared' }); ball(S, wt, !live); }, cam: WIDE, fx: { flash: [[.62, .1]], glitch: [[.6, .1, .7]] }, sfx: [[.62, 'whoosh', .6], [.65, 'hit', .5]] },
    ] },
  { spk: 'tomas', text: 'Nobody reacted. Nobody looked around. I sat there shaking, telling myself it was a stroke, or a panic attack, or anything at all.',
    shots: [
      { set: 'park', w: 1, act: (S) => { crowd(S, S.t); birds(S, S.t); tom(S, { expr: 'worried', head: [0, .3] }); ball(S, S.t); }, cam: face(.4, 2.2) },
      { set: 'park', w: 1, act: (S) => { crowd(S, S.t); birds(S, S.t); tom(S, { expr: 'worried', head: [0, .3] }); ball(S, S.t); }, cam: { p: [-6.0, 5.5, 7.5], p2: [-5.4, 5.8, 7.0], l: [-1, .6, 1], fov: 40, ap: .0008 } },
    ] },
  { spk: 'tomas', text: 'Then, at the exact same moment, every single person in the park stopped walking. Turned their heads. And looked right at me.', hold: 1.2, tail: .6,
    shots: [
      { set: 'park', w: 1.1, act: (S, u) => { const look = u > .35; crowd(S, look ? 33 : S.t, { look }); birds(S, S.t); tom(S, { expr: look ? 'scared' : 'worried' }); ball(S, S.t); }, cam: WIDE, fx: { glitch: [[.35, .12, .7]] }, sfx: [[.35, 'hit', .7]] },
      { set: 'park', w: 1, act: (S) => { crowd(S, 33, { look: true }); birds(S, S.t); tom(S, { expr: 'scared' }); }, cam: { p: S => rel(S.c.p2.head, S.c.p2, .2, -.25, 2.5), p2: S => rel(S.c.p2.head, S.c.p2, .15, -.22, 2.15), l: S => wp(S.c.p2.head, 0, .15, 0), fov: 34, ap: .005 }, fx: { hum: 1.3 }, sfx: [[0, 'drone', .6]] },
      { set: 'park', w: .8, act: (S) => { crowd(S, 33, { look: true }); birds(S, S.t); tom(S, { expr: 'shocked', noBlink: true }); }, cam: face(-.35, 2.0), fx: { glitch: [[.45, .45, 1.2]] }, sfx: [[.45, 'sting', .8]] },
    ] },
];
ep.end = { l1: 'THE WORLD PAUSED...', l3: 'OR SOMEONE NOTICED ME?', cta: 'Follow for Part 2 ↓', dur: 3.6 };
ep.upload = {
  title: 'Everything in the park froze for 10 seconds… except me ⏸️ #shorts',
  description: "Lunch on a park bench. A pigeon took off and stopped mid-air. ⏸️\nThe fountain froze mid-splash. A ball hung at the top of its bounce. Everyone stuck mid-step. Only I could move.\nOn ten seconds, it all snapped back... and then every person in the park turned and looked at me. Part 2 coming.\n\n#r-shortz #glitchfiles #glitchinthematrix #creepy #scarystories #timefreeze #simulation #storytime #unexplained #animation #shorts #fyp",
  tags: 'r-shortz, glitchfiles, glitchinthematrix, creepy, scarystories, timefreeze, simulation, storytime, unexplained, animation, shorts, fyp',
};
export default ep;
