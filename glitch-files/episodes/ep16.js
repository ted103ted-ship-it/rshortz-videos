// GLITCH FILES · EP 16 — "Fourteen Steps"
// A "the stairs had one more step" story of the kind r/Glitch_in_the_Matrix is known for, retold in our own words; names, house and details are ours.
import * as THREE from 'three';
import { Char, box, cyl, mat, glow, canvasTex, speckle, seg, smooth, lerp, clamp, rng, wp, rel, phone } from '../engine/lib.js';

const RISE = .2, RUN = .3, N = 40; // step i top at y = TOP - (i+1)*RISE, centred z = -(i+.5)*RUN
const TOP = 2.6;
export const stepY = i => TOP - (i + 1) * RISE;
export const stepZ = i => -(i + .5) * RUN;

export function buildStairs() {
  const g = new THREE.Group(), ud = g.userData;
  const woodT = canvasTex(256, 64, speckle('#7a5a3c', ['#6a4c30', '#86664a'], 500, 3), { repeat: [1, 1] });
  const tread = mat('#fff', { map: woodT, rough: .6, unique: true }), riser = mat('#e8e2d6');
  // landing at the top (hallway) z 0..2.5
  g.add(box(1.4, .1, 2.6, tread, 0, TOP - .05, 1.3));
  for (let i = 0; i < N; i++) { g.add(box(1.2, .05, RUN + .02, tread, 0, stepY(i) - .025, stepZ(i))); g.add(box(1.2, RISE, .03, riser, 0, stepY(i) + RISE / 2 - .02, stepZ(i) + RUN / 2)); g.add(box(1.2, RISE + .02, RUN, mat('#3a3028'), 0, stepY(i) - RISE / 2 - .03, stepZ(i), { cast: false })); }
  // walls: wallpaper on both sides, long enough for every step
  const wpT = canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#b9b39a'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(90,80,60,.25)'; c.lineWidth = 6; for (let x = 0; x < w; x += 32) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); } c.fillStyle = 'rgba(120,90,60,.18)'; for (let y = 16; y < h; y += 64) for (let x = 16; x < w; x += 64) { c.beginPath(); c.arc(x, y, 6, 0, 7); c.fill(); } }, { repeat: [10, 2] });
  const wallM = mat('#fff', { map: wpT, rough: .9, unique: true });
  const L = N * RUN + 3;
  for (const s of [-1, 1]) g.add(box(.1, 6, L, wallM, s * .66, TOP - 1.4, -L / 2 + 2.5));
  g.add(box(1.4, .1, L, mat('#e8e4da'), 0, TOP + 2.6, -L / 2 + 2.5)); // ceiling follows the top level
  // banister on the right: posts + rail per step
  for (let i = 0; i < N; i += 2) g.add(box(.04, .9, .04, mat('#4a3020', { rough: .4 }), .52, stepY(i) + .45, stepZ(i)));
  for (let i = 0; i < N - 1; i++) { const r = box(.06, .05, Math.hypot(RUN, RISE) + .01, mat('#4a3020', { rough: .4 }), .52, stepY(i) + .9 - RISE / 2, stepZ(i) - RUN / 2); r.rotation.x = -Math.atan2(RISE, RUN); g.add(r); }
  // top hallway: a bedroom door glow + framed photo
  g.add(box(1.4, 3, .1, wallM, 0, TOP + 1.4, 2.6)); g.add(box(.8, 1.9, .05, mat('#6e5038'), .25, TOP + .95, 2.53));
  g.add(box(.06, .3, .4, mat('#3a2a1c'), -.6, TOP + 1.5, 1.2)); g.add(box(.02, .24, .32, glow('#e8d8b8', .2), -.57, TOP + 1.5, 1.2, { cast: false }));
  // bulbs: one over the top landing, one at the normal bottom (step 12)
  ud.bulbs = [];
  for (const [y, z] of [[TOP + 2.45, .8], [stepY(12) + 2.6, stepZ(12)]]) { const b = new THREE.Mesh(new THREE.SphereGeometry(.07, 12, 8), glow('#ffe7b0', 1.4)); b.position.set(0, y, z); g.add(b); g.add(cyl(.01, .15, mat('#333'), 0, y + .1, z)); const p = new THREE.PointLight('#ffd9a0', 3.2, 6, 1.6); p.position.set(0, y - .15, z); g.add(p); ud.bulbs.push([b, p]); }
  // the door that should not be there (normally the kitchen opens at step 12; the door sits at the bottom, step N-1)
  ud.door = new THREE.Group(); g.add(ud.door);
  ud.door.add(box(1.2, 2.2, .1, mat('#2e241c'), 0, 1.1, 0)); ud.door.add(box(.9, 2.0, .06, mat('#5a4430', { rough: .5 }), 0, 1.0, .05));
  const nT = canvasTex(128, 128, (c, w, h) => { c.fillStyle = 'rgba(0,0,0,0)'; c.clearRect(0, 0, w, h); c.font = '900 86px Georgia'; c.textAlign = 'center'; c.fillStyle = '#c9a64a'; c.fillText('14', w / 2, 96); });
  const num = new THREE.Mesh(new THREE.PlaneGeometry(.26, .26), new THREE.MeshStandardMaterial({ map: nT, transparent: true, metalness: .8, roughness: .3 })); num.position.set(0, 1.55, .085); ud.door.add(num);
  ud.door.add(new THREE.Mesh(new THREE.SphereGeometry(.04, 10, 8), mat('#c9a64a', { metal: .9, rough: .3 }))); ud.door.children[3].position.set(.32, 1.0, .1);
  ud.underGlow = box(.9, .02, .02, glow('#bfe0ff', 1.1), 0, .01, .1, { cast: false }); ud.door.add(ud.underGlow);
  const dl = new THREE.PointLight('#bfe0ff', 3.5, 3.5, 1.6); dl.position.set(0, .2, .5); ud.door.add(dl);
  ud.placeDoor = i => ud.door.position.set(0, stepY(i), stepZ(i) - RUN / 2 - .06);
  // the usual kitchen opening on the left at step 12
  g.add(box(.12, 2.2, 1.0, glow('#2a3a4a', .25), -.63, stepY(12) + 1.1, stepZ(12) - .4, { cast: false }));
  g.add(new THREE.HemisphereLight('#9aa6c8', '#3a3028', 1.1));
  for (const i of [6, 18, 29, 37]) { const p = new THREE.PointLight(i > 30 ? '#9fb8ff' : '#c8d2ff', 2.6, 7, 1.4); p.position.set(.2, stepY(i) + 1.9, stepZ(i) + .3); g.add(p); }
  return g;
}

const ep = {
  key: 'ep16', brand: 'GLITCH FILES', tag: 'GLITCH FILES · EP 16', title: 'FOURTEEN STEPS', tint: [1.02, 1.0, .97],
  speakers: { ben: { name: 'BEN', role: 'NARRATION', hi: '#ffd27a' }, lena: { name: 'LENA', role: 'WIFE', hi: '#9fe0ff', color: '#9fe0ff' } },
  init(E) {
    E.sets.stairs = buildStairs();
    const C = E.cast;
    C.ben = new Char({ name: 'ben', skin: '#c99a74', hair: '#4a3324', hairStyle: 'flat', top: '#6a7a8a', pants: '#3a3d48', shoes: '#8a6a4a', beard: '#4a3324' });
    C.lena = new Char({ name: 'lena', skin: '#efcfb0', hair: '#b88a4a', hairStyle: 'long', top: '#a8b8d8', pants: '#a8b8d8', shoes: '#ddd' });
    const P = E.props;
    P.phone = phone((c, w, h) => { c.fillStyle = '#0a0c12'; c.fillRect(0, 0, w, h); c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = '200 96px Inter'; c.fillText('3:07', w / 2, 220); c.font = '600 22px Inter'; c.fillText('Thursday', w / 2, 260); c.fillStyle = '#ffd27a'; c.font = '600 22px Inter'; c.fillText('Flashlight on', w / 2, h - 80); });
    P.phone.userData.screen.material.emissiveIntensity = .55;
    P.torch = new THREE.SpotLight('#fff4dc', 0, 9, .45, .5, 1.4); E.scene.add(P.torch); E.scene.add(P.torch.target);
  },
};

// ---------- staging ----------
const T = S => S.set.userData;
const base = (S, o = {}) => {
  const U = T(S); U.placeDoor(o.door ?? (40 - 1)); U.door.visible = o.door != null;
  U.bulbs[0][0].visible = o.topLight ?? true; U.bulbs[0][1].intensity = (o.topLight ?? true) ? 3.2 : 0;
  U.bulbs[1][1].intensity = o.lowLight ?? 3.2;
  S.p.phone.visible = false; S.p.torch.intensity = 0;
};
// Ben stands on step i facing down (-z); on the landing when i < 0
const ben = (S, i, o = {}) => { const y = i < 0 ? TOP : stepY(i), z = i < 0 ? .6 : stepZ(i); S.c.ben.pose({ x: -.1, y, z, ry: Math.PI, t: S.t, expr: 'neutral', ...o }); };
const torch = (S, on = true) => { const ch = S.c.ben, ph = S.p.phone; if (ph.parent !== ch.handR) ch.hold(ph); ph.visible = true; ph.position.set(0, -.05, .06); ph.rotation.set(-.3, Math.PI, 0); if (on) { const p = wp(ch.handR); S.p.torch.position.set(p[0], p[1], p[2] - .1); S.p.torch.target.position.set(p[0], p[1] - 1.8, p[2] - 4); S.p.torch.intensity = 14; } };
const walkDown = (S, i0, i1, u, o = {}) => { const f = lerp(i0, i1, u), i = Math.floor(f), k = f - i; const y = lerp(stepY(i), stepY(i + 1), k), z = lerp(stepZ(i), stepZ(i + 1), k); S.c.ben.pose({ x: -.1, y, z, ry: Math.PI, walk: S.t, t: S.t, armR: [-.9, .1], expr: 'neutral', ...o }); return [y, z]; };
const face = (dx, dz, dy = -.3, fov = 38) => ({ p: S => rel(S.c.ben.head, S.c.ben, dx, dy, dz), p2: S => rel(S.c.ben.head, S.c.ben, dx * .8, dy + .05, dz - .3), l: S => wp(S.c.ben.head, 0, .15, 0), fov, ap: .004 });

ep.beats = [
  { spk: 'ben', text: 'Our staircase has thirteen steps. I know because I\'ve counted them every night for nine years, going down for water in the dark.', flag: 'THURSDAY · 3:07 AM', hold: .2,
    shots: [
      { set: 'stairs', w: 1.2, amb: 'station', act: (S) => { base(S, { lowLight: 0 }); ben(S, -1, { head: [0, .35] }); }, cam: { p: [.35, TOP + 1.8, -3.4], p2: [.3, TOP + 1.7, -2.8], l: [-.1, TOP + 1.2, .6], fov: 42, ap: .002 }, fx: { fadeIn: .6 } },
      { set: 'stairs', w: 1, act: (S, u) => { base(S, { lowLight: 0 }); walkDown(S, -0.2, 3, u); torch(S); }, cam: { p: [.4, TOP + 2.3, 1.6], p2: [.35, TOP + 2.2, 1.2], l: [-.1, 1.4, -3], fov: 48, ap: .0015 }, sfx: [[.2, 'step', .3], [.5, 'step', .3], [.8, 'step', .3]] },
    ] },
  { spk: 'ben', text: 'Last night I counted like always. Eleven, twelve, thirteen. And my foot came down on a fourteenth step.',
    shots: [
      { set: 'stairs', w: 1.2, act: (S, u) => { base(S, { lowLight: 0 }); walkDown(S, 9, 12.6, u); torch(S); }, cam: { p: S => { const z = S.c.ben.root.position.z, y = S.c.ben.root.position.y; return [.3, y + .9, z - 2.5]; }, l: S => wp(S.c.ben.head, 0, -.2, 0), fov: 44, ap: .002 }, sfx: [[.2, 'step', .35], [.5, 'step', .35], [.8, 'step', .35]] },
      { set: 'stairs', w: 1, act: (S) => { base(S, { lowLight: 0 }); ben(S, 13, { expr: 'shocked', head: [0, .5] }); torch(S); }, cam: { p: [.3, stepY(13) + 1.45, stepZ(13) - 1.9], p2: [.3, stepY(13) + 1.5, stepZ(13) - 1.6], l: S => wp(S.c.ben.head, 0, .12, 0), fov: 40, ap: .004 }, fx: { glitch: [[.3, .12, .6]] }, sfx: [[.25, 'hit', .5]] },
    ] },
  { spk: 'ben', text: 'I stood there with one bare foot on a step that does not exist. The kitchen doorway was right there beside me, where it always is. But the stairs kept going down.',
    shots: [
      { set: 'stairs', w: 1, act: (S) => { base(S, { lowLight: 0 }); ben(S, 13, { expr: 'scared', head: [.9, .1] }); torch(S, false); }, cam: face(-.2, 1.9) },
      { set: 'stairs', w: 1.3, act: (S) => { base(S, { lowLight: 0 }); ben(S, 13, { expr: 'scared' }); torch(S); }, cam: { p: [.15, stepY(13) + 1.75, stepZ(13) + .2], p2: [.15, stepY(13) + 1.7, stepZ(13) - .1], l: [0, stepY(30), stepZ(30)], fov: 44, ap: .001, focus: 5 }, fx: { hum: .8 }, sfx: [[0, 'drone', .5]] },
    ] },
  { spk: 'ben', text: 'I should have gone back up. Instead I kept counting. Fifteen. Sixteen. Twenty. Twenty-six. The light from upstairs got smaller and smaller behind me.',
    shots: [
      { set: 'stairs', w: 1.3, act: (S, u) => { base(S, { lowLight: 0 }); walkDown(S, 14, 26, u, { expr: 'worried' }); torch(S); }, cam: { p: S => { const r = S.c.ben.root.position; return [.3, r.y + 2.3, r.z + 2.3]; }, l: S => wp(S.c.ben.root, 0, .6, -2.2), fov: 48, ap: .0015 }, sfx: [[.1, 'step', .3], [.3, 'step', .3], [.5, 'step', .3], [.7, 'step', .3], [.9, 'step', .3]] },
      { set: 'stairs', w: 1.1, act: (S) => { base(S, { lowLight: 0 }); ben(S, 26, { ry: 0, expr: 'scared', head: [0, -.5] }); torch(S, false); }, cam: { p: [.2, stepY(26) + 1.7, stepZ(26) - .4], p2: [.2, stepY(26) + 1.72, stepZ(26) - .2], l: [0, TOP + 1.5, .8], fov: 38, ap: .0008, focus: 8 }, fx: { hum: 1 } },
    ] },
  { spk: 'ben', text: 'At the bottom there was a door. Dark wood, a brass number fourteen, and a thin line of blue light underneath it. We do not have a basement.',
    shots: [
      { set: 'stairs', w: 1.2, act: (S) => { base(S, { lowLight: 0, door: 39 }); }, cam: { p: [.4, stepY(35) + 1.9, stepZ(35) + 1.4], p2: [.35, stepY(35) + 1.8, stepZ(35) + 1.0], l: [0, stepY(39) + 1.0, stepZ(39) - .3], fov: 44, ap: .002 }, sfx: [[.2, 'drone', .4]] },
      { set: 'stairs', w: 1, act: (S) => { base(S, { lowLight: 0, door: 39 }); }, cam: { p: [0, stepY(38) + 1.5, stepZ(38) + .3], p2: [0, stepY(38) + 1.45, stepZ(38) + .05], l: [0, stepY(39) + 1.3, stepZ(39) - .3], fov: 36, ap: .006 } },
    ] },
  { spk: 'ben', text: 'Then, from the very top of the stairs, I heard my wife. Half asleep. Calling down to me.',
    shots: [
      { set: 'stairs', w: 1, act: (S) => { base(S, { lowLight: 0, door: 39 }); ben(S, 38, { ry: 0, expr: 'worried', head: [0, -.5] }); torch(S, false); }, cam: { p: [.3, stepY(38) + 1.7, stepZ(38) + 2.0], p2: [.3, stepY(38) + 1.68, stepZ(38) + 1.75], l: S => wp(S.c.ben.head, 0, .12, 0), fov: 40, ap: .004 } },
      { set: 'stairs', w: 1, act: (S) => { base(S, { door: 39 }); S.c.lena.pose({ x: 0, y: TOP, z: .9, ry: Math.PI, t: S.t, expr: 'neutral', head: [0, .3] }); }, cam: { p: [0, TOP - 1.0, -4.8], p2: [0, TOP - .9, -4.3], l: [0, TOP + 1.2, .9], fov: 30, ap: .002 } },
    ] },
  { spk: 'lena', text: 'Ben? Why are you counting? We have thirteen steps.', hold: .5,
    shots: [{ set: 'stairs', w: 1, act: (S) => { base(S, { door: 39 }); S.c.lena.pose({ x: 0, y: TOP, z: .9, ry: Math.PI, t: S.t, expr: 'worried', head: [0, .35] }); }, cam: { p: [.3, TOP + 1.1, -1.4], p2: [.25, TOP + 1.15, -1.1], l: [0, TOP + 1.55, .9], fov: 36, ap: .004 } }] },
  { spk: 'ben', text: 'I opened my mouth to answer her. And behind the door marked fourteen, a voice that sounded exactly like mine called back first.', hold: 1.2, tail: .6,
    shots: [
      { set: 'stairs', w: 1.1, act: (S) => { base(S, { lowLight: 0, door: 39 }); ben(S, 38, { ry: 0, expr: 'worried', head: [0, -.3] }); }, cam: { p: [.4, stepY(38) + 1.7, stepZ(38) + 2.0], p2: [.35, stepY(38) + 1.68, stepZ(38) + 1.75], l: S => wp(S.c.ben.head, 0, .12, 0), fov: 40, ap: .004 } },
      { set: 'stairs', w: 1, act: (S, u) => { base(S, { lowLight: 0, door: 39 }); T(S).underGlow.scale.x = 1 + Math.sin(S.t * 30) * .3; }, cam: { p: [.3, stepY(36) + 1.2, stepZ(36) + .2], p2: [.25, stepY(36.5) + 1.1, stepZ(36.5)], l: [0, stepY(39) + .45, stepZ(39) - .3], fov: 44, ap: .0015 }, fx: { hum: 1.3, glitch: [[.6, .2, .9]] }, sfx: [[.55, 'hit', .8]] },
      { set: 'stairs', w: .8, act: (S) => { base(S, { lowLight: 0, door: 39 }); ben(S, 38, { ry: 0, expr: 'shocked', noBlink: true, head: [.5, 0] }); }, cam: { p: [-.35, stepY(38) + 1.7, stepZ(38) + 2.0], p2: [-.3, stepY(38) + 1.68, stepZ(38) + 1.75], l: S => wp(S.c.ben.head, 0, .12, 0), fov: 40, ap: .004 }, fx: { glitch: [[.45, .45, 1.2]] }, sfx: [[.45, 'sting', .8]] },
    ] },
];
ep.end = { l1: 'AN EXTRA STEP...', l3: 'OR A WAY IN?', cta: 'Follow for Part 2 ↓', dur: 3.6 };
ep.upload = {
  title: 'Our stairs have 13 steps. Last night I counted 40… and found a door 🚪 #shorts',
  description: "Nine years of counting the same 13 steps in the dark. Last night my foot landed on a 14th. 🪜\nThen 20. Then 26. At the bottom: a door with a brass 14 on it and blue light underneath. We don't have a basement.\nMy wife called down from the top... and something behind the door answered in my voice. Part 2 coming.\n\n#r-shortz #glitchfiles #glitchinthematrix #creepy #scarystories #stairs #3am #storytime #unexplained #animation #shorts #fyp",
  tags: 'r-shortz, glitchfiles, glitchinthematrix, creepy, scarystories, stairs, 3am, storytime, unexplained, animation, shorts, fyp',
};
export default ep;
