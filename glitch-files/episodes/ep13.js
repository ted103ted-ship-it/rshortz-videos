// GLITCH FILES · EP 13 — "Aisle 9"
// An "endless aisle" story of the kind r/Glitch_in_the_Matrix is known for, retold in our own words; names, store and details are ours.
import * as THREE from 'three';
import { Char, box, cyl, mat, glow, canvasTex, seg, smooth, lerp, clamp, rng, wp, rel } from '../engine/lib.js';

const LEN = 90; // aisle runs from z=+6 to z=-84

function stockTex(seed, pal) {
  return canvasTex(1024, 128, (c, w, h) => {
    c.fillStyle = '#20242a'; c.fillRect(0, 0, w, h);
    const r = rng(seed); let x = 4;
    while (x < w - 10) {
      const bw = 52 + r() * 50, bh = 52 + r() * 56, col = pal[r() * pal.length | 0];
      c.fillStyle = col; c.fillRect(x, h - bh, bw, bh);
      c.fillStyle = 'rgba(255,255,255,.55)'; c.fillRect(x + 6, h - bh + 14, bw - 12, 10);
      c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(x + bw - 6, h - bh, 6, bh);
      x += bw + 4;
    }
  }, { repeat: [LEN / 6, 1] });
}
function signTex(n) {
  return canvasTex(256, 128, (c, w, h) => {
    c.fillStyle = '#c4262e'; c.fillRect(0, 0, w, h); c.fillStyle = '#fff'; c.textAlign = 'center';
    c.font = '800 26px Inter'; c.fillText('AISLE', w / 2, 38); c.font = '900 72px Inter'; c.fillText(String(n), w / 2, 108);
  });
}

export function buildAisle() {
  const g = new THREE.Group(), ud = g.userData;
  const floorT = canvasTex(256, 256, (c, w, h) => { for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { c.fillStyle = (x + y) % 2 ? '#d8d6cf' : '#c9c7bf'; c.fillRect(x * 64, y * 64, 64, 64); } }, { repeat: [1, LEN / 3] });
  g.add(box(6, .1, LEN, mat('#fff', { map: floorT, rough: .25, unique: true }), 0, -.05, 6 - LEN / 2, { cast: false }));
  g.add(box(6, .1, LEN, mat('#e3e4e0'), 0, 3.6, 6 - LEN / 2, { cast: false }));
  const pals = [['#e74c3c', '#f1c40f', '#ecf0f1', '#3498db'], ['#2ecc71', '#ecf0f1', '#9b59b6', '#e67e22'], ['#f5f0e6', '#d9d0bd', '#3d7bd9', '#e0e4ea']];
  for (const s of [-1, 1]) {
    const grp = new THREE.Group(); grp.position.set(s * 1.55, 0, 6 - LEN / 2); grp.rotation.y = -s * Math.PI / 2; g.add(grp);
    grp.add(box(LEN, 2.5, .1, '#6b7078', 0, 1.25, -.35, { cast: false }));
    for (let i = 0; i < 5; i++) {
      const y = .12 + i * .5; grp.add(box(LEN, .04, .6, '#9aa0a6', 0, y, -.05, { cast: false }));
      const tex = stockTex(11 + i * 7 + (s + 1) * 3, pals[(i + (s > 0 ? 1 : 0)) % 3]);
      const m = new THREE.Mesh(new THREE.PlaneGeometry(LEN, .44), new THREE.MeshStandardMaterial({ map: tex, roughness: .7 })); m.position.set(0, y + .24, .2); grp.add(m);
      grp.add(box(LEN, .06, .02, '#f4f4f0', 0, y - .01, .26, { cast: false })); // price rail
    }
  }
  // ceiling light strips every 4 units (one flickers near the aisle-10 sign)
  ud.strips = [];
  for (let z = 4; z > 6 - LEN; z -= 4) { const st = box(.3, .04, 2.2, glow('#f2f7ff', .5), 0, 3.54, z, { cast: false }); g.add(st); ud.strips.push(st); }
  // hanging aisle signs
  const sign = (n, z) => { const t = signTex(n); const m = new THREE.Mesh(new THREE.BoxGeometry(1.2, .6, .04), [mat('#c4262e'), mat('#c4262e'), mat('#c4262e'), mat('#c4262e'), new THREE.MeshStandardMaterial({ map: t, emissive: '#fff', emissiveMap: t, emissiveIntensity: .35 }), new THREE.MeshStandardMaterial({ map: t, emissive: '#fff', emissiveMap: t, emissiveIntensity: .35 })]); m.position.set(0, 3.0, z); g.add(m); g.add(cyl(.01, .55, mat('#777'), -.4, 3.3, z)); g.add(cyl(.01, .55, mat('#777'), .4, 3.3, z)); return m; };
  sign(9, 3.5); ud.sign10 = sign(10, -14);
  // front of store beyond z=+6: registers glow (visible early only)
  ud.front = new THREE.Group(); g.add(ud.front);
  ud.front.add(box(8, 3.6, .2, mat('#bfc8c4'), 0, 1.8, 9)); ud.front.add(box(5, 1.6, .05, glow('#cfe6ff', .5), 0, 1.6, 8.85, { cast: false }));
  ud.front.add(box(1.4, 1.0, .7, mat('#3a3f46'), -1.8, .5, 7.6)); ud.front.add(box(1.4, 1.0, .7, mat('#3a3f46'), 1.8, .5, 7.6));
  // far end wall (only ever seen as a dark distance)
  g.add(box(6, 3.6, .2, mat('#1a1c20'), 0, 1.8, 6 - LEN));
  // basket prop lives in episode props; lights
  g.add(new THREE.HemisphereLight('#f4f8ff', '#5a5650', .9));
  const key = new THREE.DirectionalLight('#f6f9ff', .8); key.position.set(0, 8, 3); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); Object.assign(key.shadow.camera, { left: -4, right: 4, top: 8, bottom: -8, near: 1, far: 20 }); g.add(key); key.target.position.set(0, 0, -2); g.add(key.target);
  ud.pl = []; for (let i = 0; i < 3; i++) { const p = new THREE.PointLight('#eef4ff', 4, 9, 1.6); p.position.set(0, 3.2, 0); g.add(p); ud.pl.push(p); }
  ud.lightAt = z => ud.pl.forEach((p, i) => p.position.z = z + 3 - i * 5); // lights follow the action so the far aisle falls off into dimness
  ud.flicker = t => { const s = ud.strips[5]; if (s) s.visible = Math.sin(t * 23) + Math.sin(t * 7.3) > -.6; };
  ud.update = t => ud.flicker(t);
  return g;
}

const ep = {
  key: 'ep13', brand: 'GLITCH FILES', tag: 'GLITCH FILES · EP 13', title: 'AISLE 9', tint: [1.0, 1.02, 1.03],
  speakers: { dee: { name: 'DEE', role: 'NARRATION', hi: '#ffb3c7' }, hal: { name: 'HAL', role: 'STOCK CLERK', hi: '#ffcf5a', color: '#ffcf5a' } },
  init(E) {
    E.sets.aisle = buildAisle();
    const C = E.cast;
    const deeO = { skin: '#e2b08c', hair: '#7a3b1e', hairStyle: 'ponytail', top: '#2f6f73', coat: '#2f6f73', pants: '#30343e', shoes: '#efefef' };
    C.dee = new Char({ name: 'dee', ...deeO }); C.dee2 = new Char({ name: 'dee2', ...deeO });
    C.hal = new Char({ name: 'hal', skin: '#a8714c', hair: '#141010', hairStyle: 'cap', cap: '#c4262e', top: '#c4262e', apron: '#e9e3d4', pants: '#2b2f38' });
    const P = E.props;
    const basket = () => { const g = new THREE.Group(); const red = mat('#d0312d', { rough: .5 }); g.add(box(.42, .03, .3, red, 0, -.22, 0)); for (const s of [-1, 1]) { g.add(box(.42, .22, .02, red, 0, -.12, s * .15)); g.add(box(.02, .22, .3, red, s * .21, -.12, 0)); } g.add(box(.02, .2, .02, '#222', -.1, 0, 0)); g.add(box(.02, .2, .02, '#222', .1, 0, 0)); g.add(box(.22, .02, .02, '#222', 0, .09, 0)); g.add(box(.22, .1, .16, mat('#f6f2e8'), 0, -.15, 0)); E.scene.add(g); return g; };
    P.basket = basket(); P.basket2 = basket();
    P.cart = new THREE.Group(); const wire = mat('#b9bec4', { metal: .7, rough: .3 });
    P.cart.add(box(.6, .5, .9, mat('#b9bec4', { metal: .6, rough: .35, transparent: true, opacity: .55, unique: true }), 0, .75, 0)); P.cart.add(box(.62, .04, .04, wire, 0, 1.05, -.5));
    for (const x of [-.25, .25]) for (const z of [-.38, .38]) P.cart.add(cyl(.05, .05, mat('#222'), x, .05, z, 8));
    for (const z of [-.4, .4]) P.cart.add(box(.04, .5, .04, wire, 0, .3, z));
    E.scene.add(P.cart);
  },
};

// ---------- staging ----------
const A = S => S.set.userData;
const base = (S, o = {}) => {
  const U = A(S); U.lightAt(o.lz ?? 0); U.front.visible = o.front ?? true; U.sign10.position.z = o.s10 ?? -14;
  S.p.basket2.visible = false; S.p.cart.visible = false;
  S.p.basket.visible = false;
};
// dee walks (or stands) at z; holds the basket on her left arm
const dee = (S, z, o = {}) => {
  const ch = S.c.dee; ch.pose({ x: o.x ?? .15, z, ry: o.ry ?? Math.PI, t: S.t, armL: [-.25, -.1], expr: 'neutral', ...o });
  const b = S.p.basket; if (b.parent !== ch.armL) ch.armL.add(b); b.visible = true; b.position.set(-.05, -.55, .05); b.rotation.set(0, Math.PI / 2, 0);
};
const face = (dx, dz, dy = -.3, fov = 36) => ({ p: S => rel(S.c.dee.head, S.c.dee, dx, dy, dz), p2: S => rel(S.c.dee.head, S.c.dee, dx * .8, dy + .05, dz - .35), l: S => wp(S.c.dee.head, 0, .2, 0), fov, ap: .004 });
const walkZ = (z0, z1) => (S, u) => lerp(z0, z1, u);

ep.beats = [
  { spk: 'dee', text: 'I went into the grocery store for one thing. Coffee filters. Aisle nine. It took me forty minutes to reach the end of it.', flag: 'SUNDAY · 6:15 PM', hold: .2,
    shots: [
      { set: 'aisle', w: 1.2, amb: 'shop', act: (S, u) => { const z = lerp(7, 3.2, u); base(S, { lz: z }); dee(S, z, { walk: S.t }); },
        cam: { p: [-.9, 2.6, -1.5], p2: [-.7, 2.4, -.6], l: S => wp(S.c.dee.head, 0, -.2, 0), fov: 44, ap: .002 }, fx: { fadeIn: .5 }, sfx: [[.2, 'step', .25], [.5, 'step', .25], [.8, 'step', .25]] },
      { set: 'aisle', w: 1, act: (S) => { base(S, { lz: 2 }); dee(S, 2.4, { head: [0, -.15] }); }, cam: face(.35, 2.7), sfx: [[.4, 'sting', .4]] },
    ] },
  { spk: 'dee', text: 'It looked like a normal aisle. Paper towels, foil, filters. But every time I walked toward the end, the end got a little further away.',
    shots: [
      { set: 'aisle', w: 1.4, act: (S, u) => { const z = lerp(1, -6, u); base(S, { lz: z, s10: z - 14 + u * 2 }); dee(S, z, { walk: S.t }); },
        cam: { p: S => [0.0, 1.75, S.c.dee.root.position.z + 2.4], l: S => [0, 1.6, S.c.dee.root.position.z - 12], fov: 48, ap: .001, focus: 12 }, sfx: [[.15, 'step', .25], [.45, 'step', .25], [.75, 'step', .25]] },
      { set: 'aisle', w: 1, act: (S, u) => { base(S, { lz: -6, s10: lerp(-16, -22, smooth(u)) }); dee(S, -6, {}); },
        cam: { p: [0, 1.6, -6.4], p2: [0, 1.6, -6.6], l: [0, 2.6, -40], fov: lerp(34, 30, 1), fov2: 24, ap: .0008, focus: 14 }, fx: { hum: .6 } },
    ] },
  { spk: 'dee', text: 'I started counting my steps. Two hundred. The sign for aisle ten was still hanging up ahead, the same distance away. Under the same flickering light.',
    shots: [
      { set: 'aisle', w: 1.2, act: (S, u) => { const z = lerp(-20, -30, u); base(S, { lz: z, front: false, s10: z - 14 }); dee(S, z, { walk: S.t, expr: 'worried' }); },
        cam: { p: S => [-.95, .5, S.c.dee.root.position.z - 1.6], l: S => wp(S.c.dee.head, 0, -.4, 0), fov: 46, ap: .002 }, sfx: [[.2, 'step', .3], [.5, 'step', .3], [.8, 'step', .3]] },
      { set: 'aisle', w: 1, act: (S) => { base(S, { lz: -30, front: false, s10: -44 }); dee(S, -30, { expr: 'worried', head: [0, -.2] }); }, cam: face(-.3, 2.2) },
      { set: 'aisle', w: .9, act: (S) => { base(S, { lz: -30, front: false, s10: -44 }); A(S).strips[5].position.z = -43; }, cam: { p: [0, 2.2, -32], p2: [0, 2.3, -33], l: [0, 3.0, -44], fov: 26, ap: .001, focus: 12 }, fx: { hum: .8 } },
    ] },
  { spk: 'dee', text: 'So I turned around to walk back out. The front of the store was gone too. Shelves in both directions, as far as I could see.',
    shots: [
      { set: 'aisle', w: 1, act: (S, u) => { base(S, { lz: -30, front: false, s10: -44 }); dee(S, -30, { ry: lerp(Math.PI, 0, smooth(seg(u, .1, .6))), expr: u > .6 ? 'scared' : 'worried' }); },
        cam: { p: [1.0, 1.85, -33.6], p2: [.9, 1.8, -33.2], l: [0, 1.4, -30], fov: 40, ap: .003 }, sfx: [[.15, 'step', .3]] },
      { set: 'aisle', w: 1.2, act: (S) => { base(S, { lz: -30, front: false, s10: -100 }); dee(S, -30, { ry: 0, expr: 'scared' }); },
        cam: { p: [.1, 1.62, -29.4], p2: [.1, 1.65, -29.2], l: [.1, 1.6, 10], fov: 40, ap: .0008, focus: 10 }, fx: { hum: 1 }, sfx: [[0, 'drone', .5]] },
    ] },
  { spk: 'dee', text: 'Then I heard a cart. A stock clerk came around a corner that had not been there a second ago. His name tag said Hal.',
    shots: [
      { set: 'aisle', w: 1.3, act: (S, u) => { base(S, { lz: -30, front: false, s10: -44 }); dee(S, -30, { ry: 0, expr: 'scared', head: [-.3, 0] }); const k = smooth(seg(u, 0, .8)); const hz = lerp(-21, -27.2, k); S.c.hal.pose({ x: -.1, z: hz, ry: Math.PI, walk: k < 1 ? S.t : null, t: S.t, armR: [-1.0, .1], armL: [-1.0, -.1] }); const c = S.p.cart; c.visible = true; c.position.set(-.1, 0, hz - .8); c.rotation.y = 0; },
        cam: { p: [.2, 3.25, -33.6], p2: [.2, 3.15, -33.0], l: [-.1, 1.1, -26.5], fov: 42, ap: .002 }, sfx: [[0, 'drone', .3], [.1, 'step', .2], [.5, 'step', .2]] },
    ] },
  { spk: 'hal', text: 'Ma\'am. You\'re not supposed to be past aisle eight. Nobody is. How long have you been walking?',
    shots: [
      { set: 'aisle', w: 1, act: (S) => { base(S, { lz: -30, front: false, s10: -44 }); dee(S, -30, { ry: 0, expr: 'scared' }); S.c.hal.pose({ x: -.1, z: -27.2, ry: Math.PI, t: S.t, expr: 'worried' }); const c = S.p.cart; c.visible = true; c.position.set(-.1, 0, -26.4); },
        cam: { p: S => rel(S.c.hal.head, S.c.hal, .35, -.35, 2.0), p2: S => rel(S.c.hal.head, S.c.hal, .25, -.3, 1.7), l: S => wp(S.c.hal.head, 0, .18, 0), fov: 38, ap: .004 } },
    ] },
  { spk: 'dee', text: 'I said forty minutes. He checked his watch and went pale. He told me it was Wednesday. I walked in on Sunday.',
    shots: [
      { set: 'aisle', w: 1, act: (S) => { base(S, { lz: -30, front: false, s10: -44 }); dee(S, -30, { ry: 0, expr: 'worried' }); S.c.hal.pose({ x: -.1, z: -27.2, ry: Math.PI, t: S.t, armL: [-1.6, .5], head: [0, .4], expr: 'scared' }); const c = S.p.cart; c.visible = true; c.position.set(-.1, 0, -26.4); },
        cam: { p: [-.95, 1.8, -25.4], p2: [-.9, 1.78, -25.7], l: [.05, 1.45, -29.6], fov: 40, ap: .003 } },
      { set: 'aisle', w: 1, act: (S) => { base(S, { lz: -30, front: false, s10: -44 }); dee(S, -30, { ry: 0, expr: 'shocked' }); }, cam: face(-.35, 2.2), fx: { glitch: [[.7, .12, .5]] }, sfx: [[.7, 'glitch', .4]] },
    ] },
  { spk: 'hal', text: 'Don\'t look behind you. She\'s still walking.', hold: .4,
    shots: [{ set: 'aisle', w: 1, act: (S) => { base(S, { lz: -30, front: false, s10: -44 }); dee(S, -30, { ry: 0, expr: 'worried' }); S.c.hal.pose({ x: -.1, z: -27.2, ry: Math.PI, t: S.t, expr: 'scared', head: [0, 0] }); },
      cam: { p: S => rel(S.c.hal.head, S.c.hal, -.25, -.3, 1.8), p2: S => rel(S.c.hal.head, S.c.hal, -.2, -.25, 1.5), l: S => wp(S.c.hal.head, 0, .18, 0), fov: 36, ap: .005 }, fx: { hum: .8 } }] },
  { spk: 'dee', text: 'I looked. Way down the aisle, a woman in my coat was walking away from us. Same hair. Same red basket. And she was counting out loud.', hold: 1.2, tail: .6,
    shots: [
      { set: 'aisle', w: 1, act: (S, u) => { base(S, { lz: -30, front: false, s10: -44 }); dee(S, -30, { ry: lerp(0, Math.PI, smooth(seg(u, .1, .6))), expr: 'scared' }); },
        cam: face(.3, 2.2), sfx: [[.15, 'step', .3]] },
      { set: 'aisle', w: 1.5, act: (S, u) => { base(S, { lz: -36, front: false, s10: -60 }); dee(S, -30, { ry: Math.PI, expr: 'scared' }); const z2 = lerp(-40, -43.5, u); const d2 = S.c.dee2; d2.pose({ x: .15, z: z2, ry: Math.PI, t: S.t, walk: S.t, armL: [-.25, -.1] }); const b = S.p.basket2; if (b.parent !== d2.armL) d2.armL.add(b); b.visible = true; b.position.set(-.05, -.55, .05); b.rotation.set(0, Math.PI / 2, 0); },
        cam: { p: [.95, 1.72, -28.0], p2: [.9, 1.7, -28.4], l: [.15, 1.3, -42], fov: 34, ap: .0012, focus: 12 }, fx: { hum: 1.2, glitch: [[.85, .15, .8]] }, sfx: [[.1, 'drone', .6], [.85, 'hit', .8]] },
    ] },
];
ep.end = { l1: 'LOST IN AISLE 9...', l3: 'OR STILL INSIDE?', cta: 'Follow for Part 2 ↓', dur: 3.6 };
ep.upload = {
  title: 'The grocery aisle wouldn\'t end… and the clerk said it was Wednesday 🛒 #shorts',
  description: "I went in for coffee filters. Aisle 9. Every step I took, the end got further away. 🛒\nWhen I turned around, the front of the store was gone too. A clerk told me nobody is allowed past aisle 8... and that I'd walked in three days ago.\nThen he said: \"Don't look behind you. She's still walking.\" Part 2 coming.\n\n#r-shortz #glitchfiles #glitchinthematrix #creepy #scarystories #liminalspace #backrooms #storytime #unexplained #animation #shorts #fyp",
  tags: 'r-shortz, glitchfiles, glitchinthematrix, creepy, scarystories, liminalspace, backrooms, storytime, unexplained, animation, shorts, fyp',
};
export default ep;
