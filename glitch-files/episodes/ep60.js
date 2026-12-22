// GLITCH FILES · EP 60 — "Gray"
// A "the color drained out of the world" story of the kind r/Glitch_in_the_Matrix is known for, retold in our own words; names, canyon and details are ours.
import * as THREE from 'three';
import { Char, smooth, lerp, seg, clamp, wp, rel, phone } from '../engine/lib.js';
import { buildOverlook } from './ep15.js';

// one shared set of uniforms: everything with world z beyond `front` (toward the canyon) loses its colour,
// and so does anything inside the sphere around `hand`
const U = { uFront: { value: 400 }, uW: { value: 1 }, uHand: { value: new THREE.Vector3(0, -99, 0) }, uR: { value: 0 } };
const grayify = m => {
  if (!m || m.userData.gray) return; m.userData.gray = true;
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = 'varying vec3 vGW;\n' + sh.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\nvGW = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    sh.fragmentShader = 'varying vec3 vGW;\nuniform float uFront; uniform float uW; uniform vec3 uHand; uniform float uR;\n' + sh.fragmentShader.replace('#include <dithering_fragment>',
      '#include <dithering_fragment>\nfloat gk = max(smoothstep(uFront - uW, uFront + uW, vGW.z), 1.0 - smoothstep(uR * .7, uR, distance(vGW, uHand)));\nfloat gl = dot(gl_FragColor.rgb, vec3(.299, .587, .114));\ngl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(gl) * vec3(.97, .98, 1.0), gk);');
  };
  m.customProgramCacheKey = () => 'gray60';
  m.needsUpdate = true;
};
const grayAll = o => o.traverse(n => { if (n.material) (Array.isArray(n.material) ? n.material : [n.material]).forEach(grayify); });
const setFront = f => { U.uFront.value = f; U.uW.value = .18 + Math.max(0, f) * .04; };

const ep = {
  key: 'ep60', brand: 'GLITCH FILES', tag: 'GLITCH FILES · EP 60', title: 'GRAY', tint: [1.02, 1.0, .99],
  speakers: { wes: { name: 'WES', role: 'NARRATION', hi: '#ffc48a' }, nell: { name: 'NELL', role: 'ON THE OTHER SIDE', hi: '#c8c8c8', color: '#c8c8c8' } },
  init(E) {
    const g = E.sets.ridge = buildOverlook();
    const C = E.cast;
    C.wes = new Char({ name: 'wes', skin: '#c48a62', hair: '#2a1a10', hairStyle: 'short', top: '#2f6aa8', pants: '#5a4a32', shoes: '#4a3424' });
    C.nell = new Char({ name: 'nell', skin: '#e6b897', hair: '#a8401e', hairStyle: 'ponytail', top: '#d8462e', pants: '#2e3a4a', shoes: '#e8e8e8' });
    E.props.phone = phone((c, w, h) => { c.fillStyle = '#e8a070'; c.fillRect(0, 0, w, h); c.fillStyle = '#b07a5c'; c.fillRect(0, h * .45, w, h * .55); }); E.scene.add(E.props.phone);
    grayAll(g); grayAll(C.wes.root); grayAll(C.nell.root); grayAll(E.props.phone);
  },
};

// ---------- staging ----------
const WES = { x: -.45, z: -.6, ry: 0 };
const RAIL = { x: .55, z: .45 };                 // Nell at the railing, facing the canyon
const NEAR = { x: .05, z: .12 };                  // where she stops, still on the gray side
const toWes = p => Math.atan2(WES.x - p.x, WES.z - p.z);
const STOP = -.2;                                 // the gray stops here, a step in front of his boots
const wes = (S, o = {}) => S.c.wes.pose({ ...WES, t: S.t, expr: 'neutral', head: [0, -.05], armL: [-.15, .12], armR: [-.15, -.12], ...o });
const nell = (S, o = {}) => {
  const p = o.p || RAIL;
  S.c.nell.pose({ x: p.x, z: p.z, ry: o.ry ?? 0, walk: o.walk, t: S.t, expr: o.expr || 'happy', head: o.head || [0, -.05], noBlink: !!o.stare,
    armL: o.armL || [-.15, .1], armR: o.armR || [-.15, -.1] });
  const ph = S.p.phone; ph.visible = !!o.photo;
  if (o.photo) { const g = S.c.nell.grip('R', .02); ph.position.set(g[0], g[1], g[2]); ph.rotation.set(0, (o.ry ?? 0) + Math.PI, 0); }
};
const face = (who, dx, dz, dy = -.25, fov = 52) => ({ p: S => rel(S.c[who].head, S.c[who], dx, dy, dz), p2: S => rel(S.c[who].head, S.c[who], dx * .85, dy + .04, dz - .3), l: S => wp(S.c[who].head, 0, .18, 0), fov, ap: .004 });
const WIDE = { p: [-2.4, 2.3, -4.4], p2: [-2.1, 2.2, -4.0], l: [.1, .9, 1.5], fov: 56, ap: .0006, focus: 5 };
const CANYON = { p: [.0, 1.75, -.2], p2: [.0, 1.78, .1], l: [4, -6, 70], fov: 46, ap: .0004, focus: 60 };
const RAILCAM = { p: [3.0, 1.75, -1.7], p2: [2.8, 1.7, -1.5], l: [.3, 1.1, .5], fov: 50, ap: .002 };
const FEET = { p: [-2.0, .7, -.5], p2: [-1.9, .65, -.4], l: [.1, .1, -.35], fov: 48, ap: .004 };
const TWO = { p: [2.6, 1.7, -1.6], p2: [2.5, 1.68, -1.5], l: [-.1, 1.1, -.2], fov: 60, ap: .002 };
const reset = () => { setFront(400); U.uR.value = 0; U.uHand.value.set(0, -99, 0); };

ep.beats = [
  { spk: 'wes', text: 'My friend Nell and I hiked up to the canyon overlook to watch the sunset. That\'s when I noticed the far side of the canyon had gone gray.', flag: 'SUNDAY · 7:12 PM', hold: .4,
    shots: [
      { set: 'ridge', w: 1.2, amb: 'road', act: (S) => { reset(); wes(S, { head: [.1, .05] }); nell(S); }, cam: WIDE, fx: { fadeIn: .6 } },
      { set: 'ridge', w: 1, act: (S) => { reset(); wes(S, { head: [-.4, .05], expr: 'happy' }); nell(S, { head: [.5, 0] }); }, cam: face('wes', .5, 1.9) },
      { set: 'ridge', w: 1.2, act: (S, u) => { setFront(lerp(400, 150, smooth(u))); wes(S); nell(S); }, cam: CANYON, fx: { hum: .2 } },
    ] },
  { spk: 'wes', text: 'Not shadow. Gray. Like an old photo. And it was moving toward us. The mesas, the mist, the river below. Everything it touched went flat and colorless.', hold: .5,
    shots: [
      { set: 'ridge', w: 1.4, act: (S, u) => { setFront(lerp(150, 40, smooth(u))); wes(S); nell(S); }, cam: { ...CANYON, p: [-.4, 1.7, -.4], p2: [-.3, 1.7, -.1] }, fx: { hum: .3 }, sfx: [[.2, 'drone', .4]] },
      { set: 'ridge', w: 1, act: (S) => { setFront(36); wes(S, { expr: 'worried', head: [0, .1] }); nell(S); }, cam: face('wes', -.45, 1.9) },
      { set: 'ridge', w: 1.2, act: (S, u) => { setFront(lerp(36, 6, smooth(u))); wes(S, { expr: 'worried' }); nell(S); }, cam: WIDE, fx: { hum: .3 } },
    ] },
  { spk: 'wes', text: 'Nell was at the railing taking pictures. She didn\'t notice. The gray came up over the edge of the cliff and rolled right over her.', hold: .5,
    shots: [
      { set: 'ridge', w: 1.1, act: (S) => { setFront(6); wes(S, { expr: 'worried', head: [.3, 0] }); nell(S, { armR: [-1.45, -.15], photo: true, head: [0, .1] }); }, cam: RAILCAM },
      { set: 'ridge', w: 1.5, act: (S, u) => { setFront(lerp(6, .1, smooth(u))); wes(S, { expr: 'scared', head: [.3, 0] }); nell(S, { armR: [-1.45, -.15], photo: true, head: [0, .1] }); }, cam: { ...RAILCAM, p: [2.6, 1.8, -2.0], p2: [2.5, 1.78, -1.9], fov: 54 }, fx: { hum: .5 }, sfx: [[.4, 'whoosh', .4]] },
    ] },
  { spk: 'wes', text: 'She went gray from her boots to her hair, and she just kept talking like nothing happened. Then the gray stopped. One step in front of my shoes.', hold: .6,
    shots: [
      { set: 'ridge', w: 1.2, act: (S) => { setFront(.1); wes(S, { expr: 'scared' }); nell(S, { ry: lerp(0, toWes(RAIL), smooth(clamp(S.lt / .8))), expr: 'happy', head: [0, -.05] }); }, cam: face('nell', .35, 1.7) },
      { set: 'ridge', w: 1.3, act: (S, u) => { setFront(lerp(.1, STOP, smooth(seg(u, .1, .7)))); wes(S, { expr: 'scared', head: [0, .55] }); nell(S, { ry: toWes(RAIL) }); }, cam: FEET, fx: { hum: .6 }, sfx: [[.7, 'sting', .35]] },
    ] },
  { spk: 'nell', text: 'Why are you standing over there? Come and look. It\'s so quiet on this side.', hold: .6,
    shots: [
      { set: 'ridge', w: 1.2, act: (S, u) => { setFront(STOP); const k = smooth(seg(u, 0, .8)); const p = { x: lerp(RAIL.x, NEAR.x, k), z: lerp(RAIL.z, NEAR.z, k) }; wes(S, { expr: 'scared' }); nell(S, { p, ry: toWes(p), walk: k < 1 ? S.t : undefined, expr: 'happy', stare: true }); }, cam: TWO, sfx: [[.2, 'step', .2], [.5, 'step', .2]] },
      { set: 'ridge', w: 1, act: (S) => { setFront(STOP); wes(S, { expr: 'scared' }); nell(S, { p: NEAR, ry: toWes(NEAR), expr: 'happy', stare: true }); }, cam: face('nell', 1.0, 1.2) },
    ] },
  { spk: 'wes', text: 'I didn\'t move. So she reached across the line. Her gray hand, right up to my arm. And my sleeve started losing its color.', hold: 1.6, tail: .6,
    shots: [
      { set: 'ridge', w: 1, act: (S) => { setFront(STOP); wes(S, { expr: 'scared', head: [.25, .05] }); nell(S, { p: NEAR, ry: toWes(NEAR), expr: 'neutral', stare: true }); }, cam: face('wes', -.75, 1.6) },
      { set: 'ridge', w: 1.3, act: (S, u) => { setFront(STOP); const k = smooth(seg(u, .05, .6)); wes(S, { expr: 'scared', head: [.3, .35] }); nell(S, { p: NEAR, ry: toWes(NEAR), expr: 'neutral', stare: true, armR: [lerp(-.15, -1.45, k), lerp(-.1, .05, k)] }); const h = S.c.nell.grip('R', 0); U.uHand.value.set(h[0], h[1], h[2]); U.uR.value = .06 + .3 * smooth(seg(u, .55, 1)); }, cam: TWO, fx: { hum: .7 } },
      { set: 'ridge', w: 1.2, act: (S, u) => { setFront(STOP); wes(S, { expr: 'shocked', head: [.3, .4], stare: true }); nell(S, { p: NEAR, ry: toWes(NEAR), expr: 'neutral', stare: true, armR: [-1.45, .05] }); const h = S.c.nell.grip('R', 0); U.uHand.value.set(h[0], h[1], h[2]); U.uR.value = .36 + .5 * smooth(u); },
        cam: { p: [-1.3, 1.55, 1.2], p2: [-1.2, 1.52, 1.05], l: [-.25, 1.15, -.45], fov: 54, ap: .004 }, fx: { glitch: [[.55, .35, 1.0]], hum: .9 }, sfx: [[.55, 'sting', .6]] },
    ] },
];
ep.end = { l1: 'IT STOPPED AT MY FEET...', l3: 'THEN IT REACHED FOR ME', cta: 'Follow for Part 2 ↓', dur: 4.0 };
ep.upload = {
  title: 'The color started draining out of the world… 😨 #shorts',
  description: "We hiked up to a canyon overlook for the sunset. Then the far side of the canyon went gray, like an old photo, and the gray started moving toward us.\nIt rolled over my friend at the railing. She didn't notice. It stopped one step in front of me… and she reached across the line. Part 2 coming.\n\n#r-shortz #glitchfiles #glitchinthematrix #creepy #scarystories #storytime #unexplained #paranormal #shorts",
  tags: 'r-shortz, glitchfiles, glitchinthematrix, creepy, scarystories, storytime, unexplained, paranormal, canyon, animation, shorts, fyp',
};
export default ep;
