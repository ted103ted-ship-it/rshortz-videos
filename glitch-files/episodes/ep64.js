// GLITCH FILES · EP 64 — "Lane Four"
// An "everyone vanished, but not really" story of the kind r/Glitch_in_the_Matrix is known for, retold in our own words; names, pool and details are ours.
import * as THREE from 'three';
import { Char, box, cyl, mat, glow, canvasTex, smooth, lerp, seg, clamp, wp } from '../engine/lib.js';

const DECK = 0, FLOOR = -1.35, WATER = -.15;       // deck top, pool floor, water surface
const PX = 3, PZ = 8;                              // pool half-width (x) and half-length (z)
const ROPE_END = -5.2;                             // lane ropes stop short of the shallow wall
const CHAIR = { x: 4.2, z: 0, seat: 1.6 };         // lifeguard chair seat surface height
const NATE = { x: .5, z: -5.6 };                   // where I surface in lane four

export function buildPool() {
  const g = new THREE.Group(), ud = g.userData;
  const tile = (base, line) => canvasTex(256, 256, (c, w, h) => { c.fillStyle = base; c.fillRect(0, 0, w, h); c.strokeStyle = line; c.lineWidth = 3; for (let i = 0; i <= 8; i++) { c.beginPath(); c.moveTo(i * 32, 0); c.lineTo(i * 32, h); c.stroke(); c.beginPath(); c.moveTo(0, i * 32); c.lineTo(w, i * 32); c.stroke(); } }, { repeat: [6, 6] });
  const deckM = mat('#fff', { map: tile('#d9d4c8', '#b9b3a6'), rough: .5, unique: true });
  // deck around the pool (top at y 0)
  g.add(box(6, .3, 2 * PZ + 12, deckM, -PX - 3, DECK - .15, 0));
  g.add(box(6, .3, 2 * PZ + 12, deckM, PX + 3, DECK - .15, 0));
  g.add(box(2 * PX, .3, 6, deckM, 0, DECK - .15, -PZ - 3));
  g.add(box(2 * PX, .3, 6, deckM, 0, DECK - .15, PZ + 3));
  // pool shell: tiled walls and floor with dark lane lines
  const poolM = mat('#fff', { map: tile('#7fc6d8', '#5fa9bd'), rough: .35, unique: true });
  g.add(box(2 * PX, .1, 2 * PZ, poolM, 0, FLOOR - .05, 0));
  g.add(box(.1, -FLOOR, 2 * PZ, poolM, -PX - .05, FLOOR / 2, 0)); g.add(box(.1, -FLOOR, 2 * PZ, poolM, PX + .05, FLOOR / 2, 0));
  g.add(box(2 * PX, -FLOOR, .1, poolM, 0, FLOOR / 2, -PZ - .05)); g.add(box(2 * PX, -FLOOR, .1, poolM, 0, FLOOR / 2, PZ + .05));
  for (let i = 0; i < 6; i++) g.add(box(.2, .004, 2 * PZ - 2, mat('#1d3f5a'), -2.5 + i, FLOOR + .002, 0));
  // water: a level sheet, translucent from above; an opaque underside seen from below hides whatever is above the surface
  ud.rip = canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#3f9fc0'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(255,255,255,.18)'; c.lineWidth = 2; for (let i = 0; i < 40; i++) { const x = (i * 53) % w, y = (i * 97) % h; c.beginPath(); c.ellipse(x, y, 18, 5, 0, 0, 6.3); c.stroke(); } }, { repeat: [4, 8] });
  ud.water = new THREE.Mesh(new THREE.PlaneGeometry(2 * PX, 2 * PZ), new THREE.MeshStandardMaterial({ map: ud.rip, color: '#9fe2f2', emissive: '#0e5a74', emissiveIntensity: .5, transparent: true, opacity: .62, roughness: .35, metalness: 0, depthWrite: false }));
  ud.water.rotation.x = -Math.PI / 2; ud.water.position.y = WATER; g.add(ud.water);
  ud.under = new THREE.Mesh(new THREE.PlaneGeometry(2 * PX, 2 * PZ), new THREE.MeshBasicMaterial({ color: '#8fd2e2', side: THREE.BackSide }));
  ud.under.rotation.x = -Math.PI / 2; ud.under.position.y = WATER - .005; g.add(ud.under);
  // lane ropes floating on the surface (half under), stopping before the shallow wall
  for (let i = 1; i < 6; i++) {
    const x = -PX + i, len = PZ - ROPE_END - .1;
    for (let k = 0; k < len / .25; k++) { const m = mat(k % 8 < 4 ? '#d83a3a' : '#f2f2f2', { rough: .5 }); const b = new THREE.Mesh(new THREE.SphereGeometry(.06, 8, 6), m); b.position.set(x, WATER, ROPE_END + .1 + k * .25); g.add(b); }
  }
  // hall: walls, high black windows, ceiling lights, clock, PA speaker, lifeguard chair
  const wallM = mat('#c9c3b4', { rough: .8 });
  g.add(box(.3, 7, 34, wallM, -10, 3.5, 0)); g.add(box(.3, 7, 34, wallM, 10, 3.5, 0)); g.add(box(20, 7, .3, wallM, 0, 3.5, -16)); g.add(box(20, 7, .3, wallM, 0, 3.5, 16));
  for (let z = -12; z <= 12; z += 4) { g.add(box(.05, 1.6, 2.6, mat('#05070c', { rough: .1, metal: .3 }), -9.82, 4.6, z)); g.add(box(.05, 1.6, 2.6, mat('#05070c', { rough: .1, metal: .3 }), 9.82, 4.6, z)); }
  g.add(box(20, .2, 34, mat('#9c968a'), 0, 7.1, 0, { cast: false }));
  for (let z = -10; z <= 10; z += 5) for (const x of [-3, 3]) { g.add(box(1.2, .06, .4, glow('#fff6e6', 1.0), x, 6.95, z, { cast: false })); const p = new THREE.PointLight('#fff1dc', 6, 14, 1.6); p.position.set(x, 6.4, z); g.add(p); }
  g.add(new THREE.HemisphereLight('#e8f2ff', '#4a5a66', .6));
  // underwater pool lights set into the side walls
  for (const z of [-6, 0, 6]) for (const sx of [-1, 1]) { g.add(box(.02, .22, .3, glow('#d8f6ff', 1.4), sx * (PX - .005), -.75, z, { cast: false })); const p = new THREE.PointLight('#9fe8ff', 4, 8, 1.6); p.position.set(sx * (PX - .4), -.75, z); g.add(p); }
  const clockT = canvasTex(128, 128, (c, w, h) => { c.fillStyle = '#f4f1ea'; c.beginPath(); c.arc(64, 64, 60, 0, 7); c.fill(); c.strokeStyle = '#222'; c.lineWidth = 5; c.stroke(); c.lineWidth = 6; c.beginPath(); c.moveTo(64, 64); c.lineTo(64 + 30 * Math.cos(-1.05), 64 + 30 * Math.sin(-1.05)); c.stroke(); c.lineWidth = 4; c.beginPath(); c.moveTo(64, 64); c.lineTo(64, 18); c.stroke(); });
  const clk = new THREE.Mesh(new THREE.CircleGeometry(.5, 32), new THREE.MeshStandardMaterial({ map: clockT, roughness: .6 })); clk.position.set(0, 4.3, -15.84); g.add(clk);
  ud.speaker = new THREE.Group(); ud.speaker.position.set(-9.8, 5.2, -6); g.add(ud.speaker);
  ud.speaker.add(box(.3, .6, .45, mat('#2a2a2e', { rough: .6 }), .15, 0, 0)); ud.speaker.add(box(.02, .46, .34, mat('#111'), .31, 0, 0));
  // tall lifeguard chair (seat surface at CHAIR.seat) facing the pool (-x)
  const cm = mat('#e8e8e8', { rough: .4, metal: .3 });
  for (const sx of [-.3, .3]) for (const sz of [-.3, .3]) g.add(box(.06, CHAIR.seat, .06, cm, CHAIR.x + sx, CHAIR.seat / 2, CHAIR.z + sz));
  g.add(box(.6, .05, .6, mat('#2a6a9a'), CHAIR.x, CHAIR.seat - .025, CHAIR.z));
  g.add(box(.05, .6, .6, mat('#2a6a9a'), CHAIR.x + .3, CHAIR.seat + .3, CHAIR.z));
  for (const sz of [-.3, .3]) g.add(box(.5, .04, .04, cm, CHAIR.x - .05, CHAIR.seat + .25, CHAIR.z + sz));
  for (let i = 1; i < 6; i++) g.add(box(.04, .04, .6, cm, CHAIR.x - .3, i * CHAIR.seat / 6, CHAIR.z));
  // whistle on its cord, hanging from the front of the right armrest (pivot at the rail)
  ud.whistle = new THREE.Group(); ud.whistle.position.set(CHAIR.x - .28, CHAIR.seat + .23, CHAIR.z - .3); g.add(ud.whistle);
  ud.whistle.add(box(.006, .32, .006, mat('#1a1a1a'), 0, -.16, 0)); ud.whistle.add(box(.06, .03, .03, mat('#d8d8d8', { metal: .9, rough: .2 }), 0, -.335, 0));
  return g;
}

const ep = {
  key: 'ep64', brand: 'GLITCH FILES', tag: 'GLITCH FILES · EP 64', title: 'LANE FOUR', tint: [.98, 1.0, 1.04],
  speakers: { nate: { name: 'NATE', role: 'NARRATION', hi: '#9fe6ff' }, pa: { name: 'POOL SPEAKERS', role: '???', hi: '#ff9f9f', color: '#ff9f9f' } },
  init(E) {
    E.sets.pool = buildPool();
    const C = E.cast;
    C.nate = new Char({ name: 'nate', skin: '#d9a27a', hair: '#2a1a12', hairStyle: 'short', top: '#d9a27a', pants: '#1f3f8a', shoes: '#d9a27a' });
    C.guard = new Char({ name: 'guard', skin: '#c48a62', hair: '#1a1410', hairStyle: 'ponytail', top: '#d83a3a', pants: '#d83a3a', shoes: '#c48a62' });
    const sw = [['#f0cfb0', '#c9a060', 'long', '#2a5a3a'], ['#8a5a3c', '#1a1410', 'short', '#3a2a5a'], ['#e2b08c', '#5a3a22', 'bun', '#5a2a3a'], ['#6b4430', '#1a1410', 'bald', '#2a3a5a'], ['#f2d4b8', '#d8d4cc', 'short', '#4a4a4a']];
    E.sw = sw.map(([skin, hair, hs, suit], i) => { const k = 'sw' + i; C[k] = new Char({ name: k, skin, hair, hairStyle: hs, top: i % 2 ? skin : suit, pants: suit, shoes: skin }); return k; });
  },
};

// ---------- staging ----------
const U = S => S.set.userData;
const headOf = (S, k, dy = .2) => wp(S.c[k].head, 0, dy, 0);
// lane walkers: each walks up and down its own lane, chest deep, feet on the floor
const LANES = [[-2.5, 3.5, .0], [-1.5, -1.0, .35], [-.5, 5.0, .7], [1.5, -.5, .15], [2.5, 2.0, .5]];
const walkers = (S, o = {}) => {
  if (o.ring) {
    // all six (the lifeguard too) standing still on the bottom in a half circle in front of me, facing me
    [...S.E.sw, 'guard'].forEach((k, i) => {
      const a = -1.45 + i * .58, r = 1.25, gx = NATE.x + Math.sin(a) * r, gz = NATE.z - Math.cos(a) * r;
      S.c[k].pose({ x: gx, y: FLOOR, z: gz, ry: Math.atan2(NATE.x - gx, NATE.z - gz), t: S.t, expr: 'blank', noBlink: true, head: [0, .1], armL: [0, .06], armR: [0, -.06] });
    });
    return;
  }
  S.E.sw.forEach((k, i) => {
    const [x, z0, ph] = LANES[i];
    if (o.gone) { S.c[k].pose({ visible: false }); return; }
    const sp = .35, span = 4.5, u = ((S.t * sp / span + ph) % 2), dir = u < 1 ? 1 : -1, z = z0 + (u < 1 ? u : 2 - u) * span - span / 2;
    S.c[k].pose({ x, y: FLOOR, z: clamp(z, ROPE_END + .6, PZ - .6), ry: dir > 0 ? 0 : Math.PI, walk: S.t * .6 + i, walkSpeed: 4, t: S.t, armL: [-.3, .35], armR: [-.3, -.35], head: [0, .1] });
  });
};
// lifeguard seated on the tall chair: hips on the seat surface, whistle twirled from her right hand
const guard = (S, on) => {
  const w = U(S).whistle;
  if (!on) { S.c.guard.pose({ visible: false }); return; }
  S.c.guard.pose({ x: CHAIR.x, z: CHAIR.z, ry: -Math.PI / 2, sit: true, seatH: CHAIR.seat, t: S.t, head: [Math.sin(S.t * .4) * .4, .25], armL: [-.5, .2], armR: [-.9, -.15] });
  w.rotation.set(0, 0, 0);
};
// after she vanishes, the whistle keeps swinging on its cord and slowly settles (damped pendulum)
const swing = (S, t0) => { const lt = Math.max(0, S.t - t0); U(S).whistle.rotation.set(.55 * Math.exp(-lt * .25) * Math.cos(lt * 5.5), 0, 0); };
const water = (S, calm) => { U(S).rip.offset.set(calm ? 0 : S.t * .02, calm ? 0 : S.t * .03); };
const under = (S, on) => { S.E.scene.fog = on ? new THREE.Fog('#2f8fae', 2, 15) : null; };
// me: standing chest deep at the shallow wall, or gliding face down under the surface
const nate = (S, o = {}) => {
  const C = S.c.nate;
  if (o.glide != null) {
    const z = lerp(PZ - 1.5, NATE.z + 1.4, o.glide);
    C.pose({ x: NATE.x, y: -.85, z, ry: Math.PI, t: S.t, armL: [-3.0, .1], armR: [-3.0, -.1], head: [0, -.2], expr: 'neutral' });
    C.root.rotation.x = -Math.PI / 2; C.legL.rotation.x = Math.sin(S.t * 6) * .25; C.legR.rotation.x = -Math.sin(S.t * 6) * .25;
    return;
  }
  C.pose({ x: NATE.x, y: FLOOR, z: NATE.z, ry: o.ry ?? 0, t: S.t, expr: o.expr || 'neutral', noBlink: !!o.stare, head: o.head || [0, .05], lean: o.lean ?? 0, armL: o.armL || [-.25, .35], armR: o.armR || [-.25, -.35] });
  C.root.rotation.x = 0;
};
const pool = (S, o = {}) => { under(S, !!o.under); water(S, !!o.calm); guard(S, !o.gone && !o.ring); walkers(S, o); if (o.gone || o.ring) swing(S, o.t0 ?? 0); };

const HALL = { p: [-5.5, 3.4, 10.5], p2: [-5, 3.2, 9.8], l: [0, -.8, 0], fov: 52, ap: .0008, focus: 12 };
const GUARD = { p: [1.6, 2.3, 2.8], p2: [1.8, 2.3, 2.5], l: [CHAIR.x, 2.35, CHAIR.z], fov: 46, ap: .002, focus: 3.5 };
const DIVE = { p: [-1.2, .6, PZ - .5], p2: [-1.0, .5, PZ - 1.2], l: [NATE.x, -.4, 2], fov: 52, ap: .001, focus: 5 };
const GLIDE = { p: S => [.95, -1.1, S.c.nate.root.position.z - 5.0], l: S => [NATE.x, -.85, S.c.nate.root.position.z - 1.2], fov: 54, ap: .002 };
const SURF = { p: [1.7, .5, -2.8], p2: [1.55, .48, -3.0], l: S => headOf(S, 'nate', .1), fov: 46, ap: .004 };
const EMPTY = { p: [.45, 1.55, -7.5], p2: [.5, 1.5, -7.3], l: [.3, -.3, 6], fov: 60, ap: .0008, focus: 8 };
const CHAIRC = { p: [2.2, 2.0, 1.9], p2: [2.35, 1.98, 1.7], l: [CHAIR.x - .1, 1.75, CHAIR.z - .1], fov: 44, ap: .003, focus: 2.8 };
const SPEAK = { p: [-6.0, 3.2, -2.5], p2: [-6.4, 3.4, -3.0], l: [-9.6, 5.2, -6], fov: 44, ap: .002, focus: 5 };
const RING = { p: [-.9, -1.1, -3.0], p2: [-.8, -1.08, -3.2], l: [NATE.x, -.8, -6.4], fov: 58, ap: .002 };
const RINGW = { p: [2.6, 2.4, -.8], p2: [2.4, 2.3, -1.1], l: [NATE.x, -.3, NATE.z], fov: 50, ap: .001, focus: 6 };

ep.beats = [
  { spk: 'nate', text: 'Thursday night at the community pool. Last half hour before close. Six of us walking laps in the lanes, like every week, and one lifeguard watching from the tall chair.', flag: 'THURSDAY · 8:30 PM', hold: .4,
    shots: [
      { set: 'pool', w: 1.3, amb: 'silence', act: (S) => { pool(S); nate(S, { ry: Math.PI }); S.c.nate.pose({ visible: false }); }, cam: HALL, fx: { fadeIn: .6 } },
      { set: 'pool', w: 1, act: (S) => { pool(S); S.c.nate.pose({ visible: false }); }, cam: GUARD },
    ] },
  { spk: 'nate', text: 'I pushed off the deep wall and swam the whole length underwater, the way I always do. Maybe twenty seconds. I could see everyone\'s legs walking past me in the other lanes.', hold: .4,
    shots: [
      { set: 'pool', w: .8, act: (S) => { pool(S); S.c.nate.pose({ visible: false }); }, cam: DIVE, sfx: [[.4, 'whoosh', .4]] },
      { set: 'pool', w: 1.6, act: (S, u) => { pool(S, { under: true }); nate(S, { glide: u }); }, cam: GLIDE },
    ] },
  { spk: 'nate', text: 'I came up at the shallow end and turned around. The pool was empty. Every lane. The lifeguard chair was empty, the whistle still swinging on its cord. And the water was dead flat. Not one ripple. Not even around me.', hold: .5,
    shots: [
      { set: 'pool', w: .9, act: (S, u) => { pool(S, { gone: true, calm: true, t0: 0 }); nate(S, { ry: u < .45 ? Math.PI : 0, head: [0, .1], expr: 'neutral' }); }, cam: SURF },
      { set: 'pool', w: 1.1, act: (S) => { pool(S, { gone: true, calm: true, t0: 0 }); nate(S, { ry: 0 }); }, cam: EMPTY, fx: { hum: .2 } },
      { set: 'pool', w: 1, act: (S) => { pool(S, { gone: true, calm: true, t0: S.t - S.lt }); nate(S, { ry: 0 }); }, cam: CHAIRC },
      { set: 'pool', w: .9, act: (S) => { pool(S, { gone: true, calm: true }); nate(S, { ry: 0, expr: 'worried', head: [-.2, .1] }); }, cam: SURF },
    ] },
  { spk: 'nate', text: 'I called out. Hello? Nothing. No echo, even. Then the speakers on the wall crackled.', hold: .4,
    shots: [
      { set: 'pool', w: 1.1, act: (S) => { pool(S, { gone: true, calm: true }); nate(S, { ry: 0, expr: 'worried', head: [.3, .15], armR: [-.6, -.3] }); }, cam: RINGW },
      { set: 'pool', w: .9, act: (S) => { pool(S, { gone: true, calm: true }); nate(S, { ry: 0 }); }, cam: SPEAK, sfx: [[.5, 'crackle', .5]] },
    ] },
  { spk: 'pa', text: 'Swimmer in lane four. Please go back under.', hold: .9,
    shots: [{ set: 'pool', w: 1, act: (S) => { pool(S, { gone: true, calm: true }); nate(S, { ry: 0, expr: 'scared', stare: true, head: [-.6, .2] }); }, cam: SURF, fx: { hum: .4 } }] },
  { spk: 'nate', text: 'I didn\'t want to. But I took a breath and put my face in the water. And I saw them. All of them. Standing on the bottom of the pool in a half circle around me. The lifeguard too. Perfectly still. Facing me. Above the water, there was nobody there at all.', hold: 1.6, tail: .6,
    shots: [
      { set: 'pool', w: 1, act: (S, u) => { pool(S, { gone: true, calm: true }); nate(S, { ry: 0, expr: 'scared', stare: true, lean: smooth(u) * .35, head: [0, .1 + smooth(u) * .5] }); }, cam: SURF },
      { set: 'pool', w: 1.6, act: (S) => { pool(S, { ring: true, under: true, calm: true }); nate(S, { ry: 0, expr: 'scared', stare: true, lean: .35, head: [0, .6] }); }, cam: RING, fx: { hum: .6 }, sfx: [[.15, 'sting', .5]] },
      { set: 'pool', w: 1.2, act: (S, u) => { pool(S, { gone: true, calm: true }); nate(S, { ry: 0, expr: 'scared', stare: true, lean: .35, head: [0, .6] }); }, cam: RINGW, fx: { glitch: [[.55, .3, .9]], hum: .8 }, sfx: [[.55, 'glitch', .4]] },
    ] },
];
ep.end = { l1: 'THE POOL WAS EMPTY...', l3: 'ONLY ABOVE THE WATER', cta: 'Follow for Part 2 ↓', dur: 4.0 };
ep.upload = {
  title: 'I came up for air and everyone was gone… 😨 #shorts',
  description: "Thursday night at the pool. I swam one length underwater, came up, and the pool was empty: every lane, the lifeguard chair, the water dead flat.\nThen the speakers said: \"Swimmer in lane four. Please go back under.\" So I looked under the water. Part 2 coming.\n\n#r-shortz #glitchfiles #glitchinthematrix #creepy #scarystories #storytime #unexplained #paranormal #shorts",
  tags: 'r-shortz, glitchfiles, glitchinthematrix, creepy, scarystories, storytime, unexplained, paranormal, swimming pool, animation, shorts, fyp',
};
export default ep;
