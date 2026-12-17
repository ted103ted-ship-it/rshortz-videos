// GLITCH FILES · EP 15 — "Echo Point"
// A "the echo answered back" story of the kind r/Glitch_in_the_Matrix is known for, retold in our own words; names, place and details are ours.
import * as THREE from 'three';
import { Char, box, cyl, mat, glow, canvasTex, speckle, seg, smooth, lerp, clamp, rng, tree, wp, rel } from '../engine/lib.js';

function trailSign(c, w, h) {
  c.fillStyle = '#5a3c22'; c.fillRect(0, 0, w, h); c.strokeStyle = '#3a2614'; c.lineWidth = 10; c.strokeRect(5, 5, w - 10, h - 10);
  c.fillStyle = '#f1e3c0'; c.textAlign = 'center'; c.font = '800 46px Georgia'; c.fillText('ECHO POINT', w / 2, 70);
  c.font = '600 26px Georgia'; c.fillText('ELEV. 4,210 FT', w / 2, 112); c.font = 'italic 600 22px Georgia'; c.fillText('Shout softly.', w / 2, 152);
}

export function buildOverlook() {
  const g = new THREE.Group(), ud = g.userData;
  // sky
  const skyT = canvasTex(64, 512, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#2b3a6b'); gr.addColorStop(.4, '#6e6a9a'); gr.addColorStop(.62, '#e59a72'); gr.addColorStop(.72, '#f6c98a'); gr.addColorStop(1, '#3a3044'); c.fillStyle = gr; c.fillRect(0, 0, w, h); });
  g.add(new THREE.Mesh(new THREE.SphereGeometry(160, 24, 16), new THREE.MeshBasicMaterial({ map: skyT, side: THREE.BackSide, fog: false })));
  const sun = new THREE.Mesh(new THREE.CircleGeometry(5, 32), new THREE.MeshBasicMaterial({ color: '#ffe2b0', fog: false })); sun.position.set(30, 9, 140); sun.rotation.y = Math.PI; g.add(sun);
  // ledge (rock) the trail ends on: z from -8 to +1.2, drops off past the railing at z ~ 1.0
  const rockT = canvasTex(256, 256, speckle('#6f6a62', ['#5f5a53', '#7d776e', '#666058'], 2200, 5), { repeat: [4, 4] });
  const rock = mat('#fff', { map: rockT, rough: .95, unique: true });
  g.add(box(14, 1, 10, rock, 0, -.5, -3.8));
  for (let i = 0; i < 6; i++) g.add(box(2 + i * .4, 3 + i, 2, rock, -6 + i * 2.4, -2.5 - i * .6, 1.6 + (i % 2) * .4)); // cliff face lip
  // canyon: far walls and a valley floor way below
  const r = rng(7);
  g.add(box(400, 1, 200, mat('#2c3a2e'), 0, -40, 90, { cast: false }));
  for (let i = 0; i < 14; i++) { const x = -70 + i * 11 + r() * 6, z = 55 + r() * 30, hgt = 30 + r() * 26; g.add(box(10 + r() * 10, hgt, 12, mat(i % 2 ? '#c08a68' : '#b07a5c', { rough: 1 }), x, -40 + hgt / 2, z, { cast: false })); }
  for (let i = 0; i < 10; i++) { const x = (r() - .5) * 120, z = 110 + r() * 30, hgt = 40 + r() * 30; g.add(box(18 + r() * 12, hgt, 14, mat('#9a8aa8', { rough: 1 }), x, -40 + hgt / 2, z, { cast: false })); }
  // mist plane
  g.add(new THREE.Mesh(new THREE.PlaneGeometry(300, 140).rotateX(-Math.PI / 2).translate(0, -22, 80), new THREE.MeshBasicMaterial({ color: '#d8b8a8', transparent: true, opacity: .25, depthWrite: false })));
  for (const [y, z, o] of [[-12, 60, .18], [-4, 95, .16]]) g.add(new THREE.Mesh(new THREE.PlaneGeometry(300, 60).rotateX(-Math.PI / 2).translate(0, y, z), new THREE.MeshBasicMaterial({ color: '#e8c0a8', transparent: true, opacity: o, depthWrite: false })));
  // wooden railing along z = .9
  const wood = mat('#6b4a2c', { rough: .8 });
  for (let x = -3; x <= 3; x += 1.5) g.add(box(.12, 1.1, .12, wood, x, .55, .9));
  g.add(box(6.2, .1, .1, wood, 0, 1.05, .9)); g.add(box(6.2, .08, .08, wood, 0, .6, .9));
  // pines behind, trail going back into the trees
  for (let i = 0; i < 16; i++) { const t = tree(3.5 + r() * 3, r() < .5 ? '#22402c' : '#1b3424'); const side = i % 2 ? 1 : -1; t.position.set(side * (2.4 + r() * 4), 0, -3 - r() * 9); g.add(t); }
  const trailT = canvasTex(64, 256, speckle('#8a7a60', ['#7a6a52', '#9a8a70'], 600, 3));
  const trail = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 12), mat('#fff', { map: trailT, rough: 1, unique: true })); trail.rotation.x = -Math.PI / 2; trail.position.set(.2, .005, -6.5); g.add(trail);
  // trail sign
  const st = canvasTex(320, 180, trailSign);
  const sg = new THREE.Group(); sg.position.set(-1.9, 0, -1.2); sg.rotation.y = .5; g.add(sg); sg.add(box(.1, 1.5, .1, wood, -.4, .75, 0)); sg.add(box(.1, 1.5, .1, wood, .4, .75, 0));
  const sp = new THREE.Mesh(new THREE.BoxGeometry(1.1, .62, .05), [wood, wood, wood, wood, new THREE.MeshStandardMaterial({ map: st, roughness: .8 }), wood]); sp.position.y = 1.35; sg.add(sp);
  // light: low warm sun from the canyon, cool fill from the sky
  g.add(new THREE.HemisphereLight('#c8c4f0', '#5a4a40', 1.0));
  const sunL = new THREE.DirectionalLight('#ffbf8a', 2.0); sunL.position.set(9, 10, -22); sunL.castShadow = true; sunL.shadow.mapSize.set(1024, 1024); Object.assign(sunL.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: 1, far: 80 }); g.add(sunL); g.add(sunL.target);
  return g;
}

const ep = {
  key: 'ep15', brand: 'GLITCH FILES', tag: 'GLITCH FILES · EP 15', title: 'ECHO POINT', tint: [1.03, .99, .98],
  speakers: { jess: { name: 'JESS', role: 'NARRATION', hi: '#ffc48a' }, echo: { name: 'THE ECHO', role: '???', hi: '#b9a7ff', color: '#b9a7ff' } },
  init(E) {
    E.sets.ridge = buildOverlook();
    const C = E.cast;
    C.jess = new Char({ name: 'jess', skin: '#d9a27a', hair: '#1e1410', hairStyle: 'ponytail', top: '#c8642e', pants: '#3a4a3a', shoes: '#6a4a2a' });
    C.mara = new Char({ name: 'mara', skin: '#8a5a3c', hair: '#120d0a', hairStyle: 'curly', top: '#3f7a8c', pants: '#2e3340', shoes: '#e8e8e8' });
  },
};

// ---------- staging ----------
const JESS = { x: .1, z: .35, ry: 0 };
const jess = (S, o = {}) => S.c.jess.pose({ ...JESS, t: S.t, expr: 'neutral', ...o });
const cup = { armL: [-1.8, .75], armR: [-1.8, -.75] }; // hands cupped around mouth
const face = (dx, dz, dy = -.3, fov = 36) => ({ p: S => rel(S.c.jess.head, S.c.jess, dx, dy, dz), p2: S => rel(S.c.jess.head, S.c.jess, dx * .8, dy + .05, dz - .35), l: S => wp(S.c.jess.head, 0, .2, 0), fov, ap: .004 });
const BACK = { p: [-1.2, 1.9, -2.6], p2: [-.9, 1.85, -2.0], l: [.2, 1.2, 4], fov: 46, ap: .001, focus: 4 };
const CANYON = { p: [.2, 1.75, .5], p2: [.2, 1.78, .7], l: [4, -6, 70], fov: 44, ap: .0004, focus: 60 };

ep.beats = [
  { spk: 'jess', text: 'There\'s a lookout on the ridge above my hometown called Echo Point. You yell into the canyon, and the canyon yells back.', flag: 'SATURDAY · 6:40 PM', hold: .2,
    shots: [
      { set: 'ridge', w: 1.2, amb: 'road', act: (S) => { jess(S, { head: [.2, .05] }); }, cam: { p: [-1.6, 2.3, -2.2], p2: [-1.2, 2.1, -1.7], l: [.3, 1.0, 3.2], fov: 50, ap: .0008, focus: 3 }, fx: { fadeIn: .6 } },
      { set: 'ridge', w: 1, act: (S) => { }, cam: CANYON, fx: { hum: .3 } },
    ] },
  { spk: 'jess', text: 'Last Saturday I hiked up there with my friend Mara. The view is unreal. Red rock for miles, and it\'s so quiet up there you can hear your own heartbeat. Mara stopped to tie her shoe, so I got to the railing first.',
    shots: [
      { set: 'ridge', w: 1.2, act: (S, u) => { const k = smooth(seg(u, 0, .7)); S.c.jess.pose({ x: lerp(.3, JESS.x, k), z: lerp(-4.5, JESS.z, k), ry: 0, walk: k < 1 ? S.t : null, t: S.t, expr: 'happy' }); S.c.mara.pose({ x: .7, z: -6.2, ry: .2, sit: false, t: S.t, lean: .9, head: [0, .6], armR: [-1.2, 0], armL: [-1.2, 0] }); },
        cam: { p: [1.5, 1.5, 2.2], p2: [1.4, 1.5, 1.9], l: S => wp(S.c.jess.head, 0, -.3, -1.5), fov: 42, ap: .002 }, sfx: [[.15, 'step', .25], [.4, 'step', .25], [.65, 'step', .25]] },
      { set: 'ridge', w: 1.1, act: (S) => { jess(S, { expr: 'happy', head: [.3, -.1] }); }, cam: { ...CANYON, p: [2.4, 2.2, -.6], p2: [2.0, 2.1, -.3], l: [-2, -4, 70] }, fx: { hum: .2 } },
    ] },
  { spk: 'jess', text: 'I cupped my hands around my mouth and yelled hello. And the echo came back, clear as anything.',
    shots: [
      { set: 'ridge', w: 1, act: (S, u) => { jess(S, { ...(u > .3 ? cup : {}), expr: u > .3 ? 'shocked' : 'happy' }); }, cam: face(.45, 2.3) },
      { set: 'ridge', w: 1, act: (S) => { jess(S, cup); }, cam: BACK },
    ] },
  { spk: 'echo', text: 'Hello...', hold: .5,
    shots: [{ set: 'ridge', w: 1, act: (S) => { jess(S, { expr: 'happy' }); }, cam: { ...CANYON, fov2: 38 }, fx: { hum: .4 } }] },
  { spk: 'jess', text: 'Then, a second later, it came back again. Different words. In my voice.',
    shots: [{ set: 'ridge', w: 1, act: (S, u) => { jess(S, { expr: u > .3 ? 'worried' : 'happy', head: [0, -.05] }); }, cam: face(-.35, 2.2) }] },
  { spk: 'echo', text: 'Hello, Jess.', hold: .6,
    shots: [{ set: 'ridge', w: 1, act: (S) => { jess(S, { expr: 'scared' }); }, cam: { p: [.15, 1.62, -.2], p2: [.15, 1.6, .05], l: [.6, .2, 60], fov: 36, ap: .0004, focus: 40 }, fx: { hum: .9, glitch: [[.7, .12, .6]] }, sfx: [[0, 'drone', .5]] }] },
  { spk: 'jess', text: 'I had not said my name. Nobody up there knew my name. So I asked, out loud, who\'s there? And the canyon went quiet for a long, long time.',
    shots: [
      { set: 'ridge', w: 1, act: (S) => { jess(S, { expr: 'scared', head: [0, .1] }); }, cam: face(.4, 2.1) },
      { set: 'ridge', w: 1, act: (S) => { jess(S, { ...cup, expr: 'worried' }); }, cam: { p: [3.2, 1.6, .2], p2: [2.9, 1.58, .3], l: [.1, 1.5, .4], fov: 36, ap: .003 } },
      { set: 'ridge', w: 1.2, act: (S) => { jess(S, { expr: 'worried' }); }, cam: { ...CANYON, p: [-.4, 2.6, -2.4], p2: [-.3, 2.5, -1.8], fov: 50 }, fx: { hum: .6 } },
    ] },
  { spk: 'echo', text: 'Mara isn\'t behind you.', hold: .6,
    shots: [{ set: 'ridge', w: 1, act: (S) => { jess(S, { expr: 'shocked', noBlink: true }); }, cam: face(0, 1.8, -.25, 32), fx: { hum: 1.2, glitch: [[.5, .2, .9]] }, sfx: [[.5, 'hit', .7]] }] },
  { spk: 'jess', text: 'I spun around. The trail was empty. And then, from somewhere way down the mountain, I heard Mara yelling my name. Like she\'d been looking for me for hours.', hold: 1.2, tail: .6,
    shots: [
      { set: 'ridge', w: .9, act: (S, u) => { jess(S, { ry: lerp(0, Math.PI, smooth(seg(u, .05, .45))), expr: 'scared' }); }, cam: { p: [.9, 1.7, 2.4], p2: [.8, 1.7, 2.2], l: [.1, 1.4, .3], fov: 40, ap: .003 }, sfx: [[.1, 'step', .35]] },
      { set: 'ridge', w: 1.2, act: (S) => { jess(S, { ry: Math.PI, expr: 'scared' }); }, cam: { p: [.25, 1.65, -.05], p2: [.25, 1.62, -.35], l: [.25, 1.3, -12], fov: 46, ap: .001, focus: 8 }, fx: { hum: 1 }, sfx: [[0, 'drone', .6]] },
      { set: 'ridge', w: .8, act: (S) => { jess(S, { ry: Math.PI, expr: 'shocked', noBlink: true }); }, cam: { p: S => rel(S.c.jess.head, S.c.jess, -.3, -.3, 2.0), p2: S => rel(S.c.jess.head, S.c.jess, -.2, -.25, 1.65), l: S => wp(S.c.jess.head, 0, .2, 0), fov: 36, ap: .005 }, fx: { glitch: [[.45, .45, 1.2]] }, sfx: [[.45, 'sting', .8]] },
    ] },
];
ep.end = { l1: 'JUST AN ECHO...', l3: 'OR SOMETHING LISTENING?', cta: 'Follow for Part 2 ↓', dur: 3.6 };
ep.upload = {
  title: 'I yelled hello into the canyon… and the echo said my name 🏔️ #shorts',
  description: "Echo Point: you yell, the canyon yells back. 🏔️\nI yelled \"hello.\" The echo said \"hello.\" Then it came back again, in my voice: \"Hello, Jess.\" I never said my name.\nThen it told me my friend wasn't behind me... Part 2 coming.\n\n#r-shortz #glitchfiles #glitchinthematrix #creepy #scarystories #hiking #echo #storytime #unexplained #animation #shorts #fyp",
  tags: 'r-shortz, glitchfiles, glitchinthematrix, creepy, scarystories, hiking, echo, storytime, unexplained, animation, shorts, fyp',
};
export default ep;
