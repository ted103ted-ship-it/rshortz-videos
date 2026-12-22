// GLITCH FILES · EP 18 — "Half a Second"
// A "my reflection was late" story of the kind r/Glitch_in_the_Matrix is known for, retold in our own words; names, apartment and details are ours.
import * as THREE from 'three';
import { Char, box, cyl, mat, glow, canvasTex, seg, smooth, lerp, clamp, wp, rel } from '../engine/lib.js';

const MZ = -1.6; // mirror plane
const MX0 = -.55, MX1 = .55, MY0 = 1.15, MY1 = 2.15; // mirror opening in the back wall

function room() {
  const g = new THREE.Group();
  const tileT = canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#dfe6e6'; c.fillRect(0, 0, w, h); c.strokeStyle = '#b8c4c4'; c.lineWidth = 4; for (let i = 0; i <= 8; i++) { c.beginPath(); c.moveTo(i * 32, 0); c.lineTo(i * 32, h); c.stroke(); c.beginPath(); c.moveTo(0, i * 32); c.lineTo(w, i * 32); c.stroke(); } }, { repeat: [3, 3] });
  const tile = mat('#fff', { map: tileT, rough: .3, unique: true });
  const floorT = canvasTex(128, 128, (c, w, h) => { for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { c.fillStyle = (x + y) % 2 ? '#3a4048' : '#e8e8e4'; c.fillRect(x * 32, y * 32, 32, 32); } }, { repeat: [4, 4] });
  g.add(box(2.8, .1, 3.2, mat('#fff', { map: floorT, rough: .4, unique: true }), 0, -.05, 0));
  // back wall (z = MZ) built around the mirror opening
  const t = .1, zc = MZ - t / 2;
  g.add(box(2.8, MY0, t, tile, 0, MY0 / 2, zc)); g.add(box(2.8, 2.7 - MY1, t, tile, 0, (MY1 + 2.7) / 2, zc));
  g.add(box(1.4 + MX0, MY1 - MY0, t, tile, (-1.4 + MX0) / 2, (MY0 + MY1) / 2, zc)); g.add(box(1.4 - MX1, MY1 - MY0, t, tile, (1.4 + MX1) / 2, (MY0 + MY1) / 2, zc));
  // mirror frame
  const fr = mat('#c9c2b4', { metal: .6, rough: .3 });
  g.add(box(MX1 - MX0 + .1, .05, .04, fr, 0, MY1 + .025, MZ + .01)); g.add(box(MX1 - MX0 + .1, .05, .04, fr, 0, MY0 - .025, MZ + .01));
  g.add(box(.05, MY1 - MY0, .04, fr, MX0 - .025, (MY0 + MY1) / 2, MZ + .01)); g.add(box(.05, MY1 - MY0, .04, fr, MX1 + .025, (MY0 + MY1) / 2, MZ + .01));
  // side walls, front wall with door, ceiling
  for (const s of [-1, 1]) g.add(box(t, 2.7, 3.2, tile, s * 1.4, 1.35, 0));
  g.add(box(2.8, 2.7, t, mat('#e9e4da'), 0, 1.35, 1.6)); g.add(box(.8, 2.0, .06, mat('#f4f0e8'), .6, 1.0, 1.56)); g.add(new THREE.Mesh(new THREE.SphereGeometry(.035, 8, 6), mat('#c9c2b4', { metal: .9, rough: .2 }))); g.children[g.children.length - 1].position.set(.3, 1.0, 1.52);
  g.add(box(2.8, .1, 3.2, mat('#f0f0ec'), 0, 2.75, 0, { cast: false }));
  // vanity: cabinet + sink basin + tap, toothbrush cup
  g.add(box(1.3, .82, .5, mat('#6e7e8a', { rough: .5 }), 0, .41, MZ + .25)); g.add(box(1.36, .05, .55, mat('#f6f6f2', { rough: .2 }), 0, .845, MZ + .27));
  g.add(box(.5, .06, .32, mat('#e8ecee', { rough: .15 }), 0, .87, MZ + .3)); g.add(cyl(.02, .18, mat('#d8dde0', { metal: .9, rough: .15 }), 0, .96, MZ + .1, 8));
  g.add(cyl(.04, .1, mat('#7ab8c8', { rough: .3 }), .45, .92, MZ + .2, 10));
  // shower curtain on the left
  g.add(box(.04, 1.9, 1.5, mat('#e8d8a8', { rough: .9 }), -1.0, 1.4, .6));
  // vanity light bar above the mirror + towel
  g.add(box(.9, .08, .08, glow('#fff2d8', .35), 0, MY1 + .22, MZ + .06, { cast: false }));
  g.add(box(.45, .6, .05, mat('#c86a5a', { rough: 1 }), 1.2, 1.3, -.5)); g.children[g.children.length - 1].rotation.y = Math.PI / 2;
  const p = new THREE.PointLight('#ffe8cc', 2.2, 5, 1.6); p.position.set(0, 2.3, MZ + .6); g.add(p);
  const c = new THREE.PointLight('#eef4ff', 1.2, 5, 1.6); c.position.set(0, 2.6, .6); g.add(c);
  g.add(new THREE.HemisphereLight('#f0f0ff', '#4a4a50', .35));
  return g;
}

export function buildBathroom() {
  const g = new THREE.Group(), ud = g.userData;
  ud.real = room(); g.add(ud.real);
  ud.mirror = room(); ud.mirror.position.z = 2 * MZ; ud.mirror.scale.z = -1; ud.mirror.traverse(o => { if (o.material) { o.material = o.material.clone(); o.material.side = THREE.DoubleSide; } }); g.add(ud.mirror); // the world behind the glass
  const glass = new THREE.Mesh(new THREE.PlaneGeometry(MX1 - MX0, MY1 - MY0), new THREE.MeshStandardMaterial({ color: '#cfe6ee', transparent: true, opacity: .07, roughness: 0, metalness: 1, depthWrite: false }));
  glass.position.set(0, (MY0 + MY1) / 2, MZ); g.add(glass);
  return g;
}

const ep = {
  key: 'ep18', brand: 'GLITCH FILES', tag: 'GLITCH FILES · EP 18', title: 'HALF A SECOND', tint: [1.0, 1.02, 1.04],
  speakers: { ines: { name: 'INÊS', role: 'NARRATION', hi: '#b6c6ff' }, bea: { name: 'BEA', role: 'ROOMMATE', hi: '#ffcf5a', color: '#ffcf5a' } },
  init(E) {
    E.sets.bath = buildBathroom();
    const look = { skin: '#d6a07a', hair: '#2a1a12', hairStyle: 'bun', top: '#8a9ab8', pants: '#8a9ab8', shoes: '#e8e0d8' };
    E.cast.ines = new Char({ name: 'ines', ...look }); E.cast.refl = new Char({ name: 'refl', ...look });
    const P = E.props;
    const brush = () => { const g = new THREE.Group(); g.add(box(.02, .17, .02, mat('#3aa0d8', { rough: .3 }), 0, 0, 0)); g.add(box(.025, .035, .02, mat('#f4f4f4'), 0, .09, .012)); E.scene.add(g); return g; };
    P.brush = brush(); P.brush2 = brush();
  },
};

// ---------- staging ----------
const INES = { x: .05, z: -.35, ry: Math.PI };
// pose the real Inês and her reflection; the reflection reads its pose from `lag` seconds ago (or its own override)
const both = (S, fn, o = {}) => {
  const now = fn(S.t);
  S.c.ines.pose({ ...INES, t: S.t, ...now });
  const src = o.refl ? o.refl(S.t) : fn(S.t - (o.lag ?? 0));
  const m = { ...src }; // mirror it: swap arms, negate head yaw and twist
  m.armL = src.armR; m.armR = src.armL; if (src.head) m.head = [-src.head[0], src.head[1]];
  S.c.refl.pose({ x: INES.x, z: 2 * MZ - INES.z, ry: 0, t: S.t, ...m });
  const tilt = (src.tilt ?? 0); S.c.refl.head.rotation.z = -tilt; S.c.ines.head.rotation.z = now.tilt ?? 0;
  const show = o.brush !== false;
  if (S.p.brush.parent !== S.c.ines.handR) S.c.ines.hold(S.p.brush, 'R');
  if (S.p.brush2.parent !== S.c.refl.handL) S.c.refl.hold(S.p.brush2, 'L');
  for (const b of [S.p.brush, S.p.brush2]) { b.visible = show; b.position.set(0, -.02, .08); b.rotation.set(1.3, 0, 0); }
};
const OTS = { p: [.95, 2.0, .75], p2: [.85, 1.96, .5], l: [-.15, 1.6, -2.85], fov: 44, ap: .003, focus: 3.4 };
const MIRROR_CU = { p: [.85, 1.85, .25], p2: [.8, 1.83, .1], l: [.02, 1.7, -2.85], fov: 32, ap: .003, focus: 3.2 };
const FRONT = { p: [-.3, 1.74, -1.56], p2: [-.24, 1.74, -1.56], l: S => wp(S.c.ines.head, 0, .2, 0), fov: 58, ap: .004 }; // from beside the mirror, looking at her face

ep.beats = [
  { spk: 'ines', text: 'Something is wrong with my bathroom mirror. It started three nights ago, while I was brushing my teeth.', flag: 'MONDAY · 11:48 PM', hold: .2,
    shots: [
      { set: 'bath', w: 1.2, amb: 'station', act: (S) => both(S, t => ({ armR: [-1.6 + Math.sin(t * 14) * .1, .4], head: [0, .25] })), cam: { p: [1.15, 2.35, 1.35], p2: [1.0, 2.25, 1.1], l: [-.2, 1.45, -1.9], fov: 46, ap: .002 }, fx: { fadeIn: .5 } },
      { set: 'bath', w: 1, act: (S) => both(S, t => ({ armR: [-1.6 + Math.sin(t * 14) * .1, .4], head: [0, .3] })), cam: OTS },
    ] },
  { spk: 'ines', text: 'I looked up, and my reflection looked up a half second after me. Like a video call with a bad connection.',
    shots: [
      { set: 'bath', w: 1.3, act: (S, u) => both(S, t => { const k = smooth(clamp((t - S.t + u * 2.6 - 1.0) / .3)); return { armR: [-1.6, .4], head: [0, lerp(.35, -.05, k)], expr: 'neutral' }; }, { lag: .5 }), cam: MIRROR_CU, sfx: [[.5, 'glitch', .3]] },
      { set: 'bath', w: .9, act: (S) => both(S, () => ({ armR: [-1.4, .4], head: [0, -.05], expr: 'worried' })), cam: FRONT },
    ] },
  { spk: 'ines', text: 'I thought I was just tired. So I tested it. I raised my hand. Waited. And the reflection raised its hand. Late.',
    shots: [
      { set: 'bath', w: 1.4, act: (S, u) => { const t0 = S.t - u * 3.4; both(S, t => { const k = smooth(clamp((t - t0 - 1.0) / .4)); return { armL: [lerp(0, -2.7, k), .2], head: [0, 0], expr: 'neutral' }; }, { lag: .7, brush: false }); }, cam: OTS, sfx: [[.55, 'tick', .4]] },
      { set: 'bath', w: .9, act: (S) => both(S, () => ({ armL: [-2.7, .2], expr: 'worried' }), { brush: false }), cam: FRONT },
    ] },
  { spk: 'ines', text: 'Tonight I tried again. I tilted my head to one side. The reflection tilted with me, perfectly on time. I almost laughed.', flag: 'THURSDAY · 11:52 PM',
    shots: [
      { set: 'bath', w: 1.3, act: (S, u) => both(S, () => ({ tilt: -.22 * smooth(seg(u, .1, .5)), expr: u > .7 ? 'happy' : 'neutral' }), { brush: false }), cam: MIRROR_CU },
      { set: 'bath', w: .8, act: (S) => both(S, () => ({ tilt: -.22, expr: 'happy' }), { brush: false }), cam: FRONT },
    ] },
  { spk: 'ines', text: 'Then I stopped. And the reflection kept going. It tilted its head a little further. And further. Watching me.',
    shots: [
      { set: 'bath', w: 1.4, act: (S, u) => both(S, () => ({ tilt: -.22, expr: 'scared' }), { brush: false, refl: () => ({ tilt: -.22 - .3 * smooth(seg(u, .2, .9)), expr: 'blank', noBlink: true }) }), cam: MIRROR_CU, fx: { hum: 1 }, sfx: [[.2, 'drone', .5]] },
      { set: 'bath', w: 1, act: (S) => both(S, () => ({ tilt: -.1, expr: 'scared' }), { brush: false, refl: () => ({ tilt: -.52, expr: 'blank', noBlink: true }) }), cam: { ...MIRROR_CU, p: [.5, 1.98, -.05], p2: [.47, 1.96, -.15], l: [-.1, 1.62, -2.85], fov: 30, focus: 2.7 } },
    ] },
  { spk: 'ines', text: 'I backed away until I hit the door. And my roommate knocked, right behind my head.',
    shots: [
      { set: 'bath', w: 1.2, act: (S, u) => { const z = lerp(INES.z, 1.25, smooth(seg(u, 0, .6))); S.c.ines.pose({ x: .3, z, ry: Math.PI, t: S.t, walk: u < .6 ? -S.t : null, expr: 'scared' }); S.c.ines.head.rotation.z = 0; S.c.refl.pose({ x: .3, z: 2 * MZ - INES.z, ry: 0, t: S.t, expr: 'blank', noBlink: true }); S.c.refl.head.rotation.z = .52; S.p.brush.visible = false; S.p.brush2.visible = false; },
        cam: { p: [-.85, 2.05, -1.3], p2: [-.8, 2.0, -1.2], l: S => wp(S.c.ines.head, 0, -.3, 0), fov: 52, ap: .002 }, sfx: [[.6, 'hit', .4], [.8, 'doors', .5]] },
    ] },
  { spk: 'bea', text: 'Inês? Who are you talking to in there? I can hear two of you.', hold: .4,
    shots: [{ set: 'bath', w: 1, act: (S) => { S.c.ines.pose({ x: .3, z: 1.25, ry: Math.PI, t: S.t, expr: 'scared', head: [0, .1] }); S.c.ines.head.rotation.z = 0; S.c.refl.pose({ x: .3, z: 2 * MZ - 1.25, ry: 0, t: S.t, expr: 'blank', noBlink: true }); S.c.refl.head.rotation.z = 0; S.p.brush.visible = false; S.p.brush2.visible = false; },
      cam: { p: [.4, 1.55, -.5], p2: [.42, 1.56, -.2], l: S => wp(S.c.ines.head, 0, .12, 0), fov: 50, ap: .004 }, sfx: [[0, 'doors', .3]] }] },
  { spk: 'ines', text: 'I hadn\'t said a word out loud. And in the mirror, my reflection slowly raised one finger to its lips.', hold: 1.2, tail: .6,
    shots: [
      { set: 'bath', w: 1, act: (S) => { S.c.ines.pose({ x: .3, z: 1.25, ry: Math.PI, t: S.t, expr: 'shocked', head: [0, -.05] }); S.c.ines.head.rotation.z = 0; S.c.refl.pose({ x: .3, z: 2 * MZ - 1.25, ry: 0, t: S.t, expr: 'blank', noBlink: true }); S.c.refl.head.rotation.z = 0; S.p.brush.visible = false; S.p.brush2.visible = false; }, cam: { p: [.55, 1.75, 1.05], p2: [.5, 1.72, .8], l: [.3, 1.6, -3.2], fov: 40, ap: .002, focus: 3.6 } },
      { set: 'bath', w: 1.4, act: (S, u) => { S.c.ines.pose({ x: .3, z: 1.25, ry: Math.PI, t: S.t, expr: 'shocked' }); S.c.ines.head.rotation.z = 0; S.c.refl.pose({ x: .3, z: 2 * MZ - 1.25, ry: 0, t: S.t, expr: 'happy', noBlink: true, armL: [lerp(0, -2.3, smooth(seg(u, .15, .6))), -.6] }); S.c.refl.head.rotation.z = 0; S.p.brush.visible = false; S.p.brush2.visible = false; },
        cam: { p: [.15, 1.68, -.7], p2: [.15, 1.68, -.95], l: [.3, 1.55, -4.85], fov: 32, ap: .002, focus: 3.8 }, fx: { hum: 1.3, glitch: [[.7, .15, .9]] }, sfx: [[0, 'drone', .6], [.7, 'hit', .8]] },
      { set: 'bath', w: .8, act: (S) => { S.c.ines.pose({ x: .3, z: 1.25, ry: Math.PI, t: S.t, expr: 'shocked', noBlink: true }); S.c.ines.head.rotation.z = 0; S.c.refl.pose({ visible: false }); S.p.brush.visible = false; S.p.brush2.visible = false; }, cam: { p: [.4, 1.55, -.5], p2: [.42, 1.56, -.2], l: S => wp(S.c.ines.head, 0, .12, 0), fov: 50, ap: .004 }, fx: { glitch: [[.45, .45, 1.2]] }, sfx: [[.45, 'sting', .8]] },
    ] },
];
ep.end = { l1: 'JUST LAG...', l3: 'OR SOMEONE IN THE GLASS?', cta: 'Follow for Part 2 ↓', dur: 3.6 };
ep.upload = {
  title: 'My reflection is half a second late… and tonight it didn\'t stop 🪞 #shorts',
  description: "Three nights ago I looked up from the sink and my reflection looked up half a second after me. 🪞\nI tested it. Raised my hand. It raised its hand... late.\nTonight it kept moving after I stopped. Then my roommate knocked: \"Who are you talking to? I can hear two of you.\" Part 2 coming.\n\n#r-shortz #glitchfiles #glitchinthematrix #creepy #scarystories #mirror #reflection #storytime #unexplained #animation #shorts #fyp",
  tags: 'r-shortz, glitchfiles, glitchinthematrix, creepy, scarystories, mirror, reflection, storytime, unexplained, animation, shorts, fyp',
};
export default ep;
