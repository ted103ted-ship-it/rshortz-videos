// GLITCH FILES · EP 68 — "In the Beam"
// A "the room is different where the flashlight points" story of the kind blackout threads and r/Glitch_in_the_Matrix trade, retold in our own words; names, house and details are ours.
import * as THREE from 'three';
import { Char, box, cyl, mat, glow, canvasTex, smooth, lerp, seg, clamp, wp } from '../engine/lib.js';

const HEAD = { headScale: .76, neck: true };
const NORA = { x: .1, z: 1.55, ry: Math.PI };            // standing, facing the room (-z)
const CHAIR0 = [-.85, -1.45];                            // the armchair, where it really is
const CHAIR_RY = Math.atan2(NORA.x - CHAIR0[0], NORA.z - CHAIR0[1]);   // turned to face her
const PRIYA = { x: 1.95, y: .6, z: .55, ry: -Math.PI / 2 - .35 };      // on the stairs, holding a candle
const CONE = .27;                                       // half-angle of the beam (radians) for what it shows

// ---------- set: a living room in a blackout, two versions of everything ----------
// Every item is a pair: what the room is, and what the beam shows. An item flips by the cone test on its sample points.
export function buildHouse() {
  const g = new THREE.Group(), ud = g.userData; ud.items = [];
  const pair = (normal, ruin, pts) => { g.add(normal); g.add(ruin); ruin.visible = false; const it = { normal, ruin, pts: pts.map(p => new THREE.Vector3(...p)) }; ud.items.push(it); return it; };
  const grp = (x = 0, y = 0, z = 0, ry = 0) => { const q = new THREE.Group(); q.position.set(x, y, z); q.rotation.y = ry; return q; };
  // textures: wallpaper / ruined wallpaper, floorboards / rotten boards
  const paper = canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#c8bca0'; c.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 32) { c.fillStyle = 'rgba(120,90,70,.18)'; c.fillRect(x, 0, 12, h); } for (let i = 0; i < 16; i++) { c.fillStyle = 'rgba(110,70,60,.25)'; c.beginPath(); c.arc((i * 53) % w, (i * 97) % h, 6, 0, 7); c.fill(); } }, { repeat: [1, 2] });
  const rotP = canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#6a6250'; c.fillRect(0, 0, w, h); for (let x = 0; x < w; x += 32) { c.fillStyle = 'rgba(60,50,40,.3)'; c.fillRect(x, 0, 12, h); } for (let i = 0; i < 9; i++) { c.fillStyle = 'rgba(40,34,26,.75)'; c.beginPath(); c.ellipse((i * 71) % w, (i * 113) % h, 22 + i * 3, 40, i, 0, 7); c.fill(); } c.fillStyle = '#4a4436'; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo((i * 47) % w, 0); c.lineTo((i * 47) % w + 30, 0); c.lineTo((i * 47) % w + 12, 80 + i * 20); c.fill(); } c.strokeStyle = 'rgba(20,18,14,.6)'; c.lineWidth = 2; for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo((i * 61) % w, h); c.lineTo((i * 61) % w + 20, h - 120); c.stroke(); } }, { repeat: [1, 2] });
  const boards = canvasTex(256, 256, (c, w, h) => { for (let i = 0; i < 6; i++) { c.fillStyle = ['#7a5a3a', '#725436', '#81603e'][i % 3]; c.fillRect(0, i * 43, w, 43); c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(0, i * 43 + 41, w, 2); } });
  const rotB = canvasTex(256, 256, (c, w, h) => { for (let i = 0; i < 6; i++) { c.fillStyle = ['#3e3428', '#463a2c', '#3a3024'][i % 3]; c.fillRect(0, i * 43, w, 43); c.fillStyle = 'rgba(0,0,0,.5)'; c.fillRect(0, i * 43 + 40, w, 3); } c.fillStyle = 'rgba(140,130,110,.35)'; for (let i = 0; i < 60; i++) c.fillRect((i * 37) % w, (i * 59) % h, 6, 3); c.fillStyle = '#14100c'; c.fillRect(120, 90, 60, 30); });
  const wallN = mat('#fff', { map: paper, rough: .9, unique: true }), wallR = mat('#fff', { map: rotP, rough: 1, unique: true });
  const floorN = mat('#fff', { map: boards, rough: .7, unique: true }), floorR = mat('#fff', { map: rotB, rough: 1, unique: true });
  const trimN = mat('#e8e0cc', { rough: .5 }), trimR = mat('#4a4436', { rough: 1 });
  // floor tiles (.6 m), each flips on its own
  for (let x = -2.4; x < 2.4; x += .6) for (let z = -2.4; z < 2.4; z += .6) pair(box(.6, .1, .6, floorN, x + .3, -.05, z + .3), box(.6, .1, .6, floorR, x + .3, -.05, z + .3), [[x + .3, 0, z + .3]]);
  // back wall (-z) and left wall (-x) in strips; skirting goes with each strip
  for (let x = -2.4; x < 2.4; x += .6) { const n = grp(x + .3, 0, -2.4), r = grp(x + .3, 0, -2.4); n.add(box(.6, 2.8, .1, wallN, 0, 1.4, 0)); n.add(box(.6, .12, .03, trimN, 0, .06, .06)); r.add(box(.6, 2.8, .1, wallR, 0, 1.4, 0)); r.add(box(.6, .12, .03, trimR, 0, .06, .06)); pair(n, r, [[x + .3, .5, -2.35], [x + .3, 1.4, -2.35], [x + .3, 2.3, -2.35]]); }
  for (let z = -2.4; z < 2.4; z += .6) { const n = grp(-2.4, 0, z + .3, Math.PI / 2), r = grp(-2.4, 0, z + .3, Math.PI / 2); n.add(box(.6, 2.8, .1, wallN, 0, 1.4, 0)); n.add(box(.6, .12, .03, trimN, 0, .06, .06)); r.add(box(.6, 2.8, .1, wallR, 0, 1.4, 0)); r.add(box(.6, .12, .03, trimR, 0, .06, .06)); pair(n, r, [[-2.35, .5, z + .3], [-2.35, 1.4, z + .3], [-2.35, 2.3, z + .3]]); }
  // right wall (+x) with the stairs going up along it, front wall (+z) behind her (never in the beam)
  g.add(box(.1, 2.8, 4.8, wallN, 2.4, 1.4, 0)); g.add(box(4.8, 2.8, .1, wallN, 0, 1.4, 2.4)); g.add(box(4.8, .1, 4.8, mat('#d8d0c0'), 0, 2.85, 0, { cast: false }));
  const stairM = mat('#5a3e28', { rough: .6 });
  for (let i = 0; i < 11; i++) { const y = .2 * (i + 1), z = 2.1 - i * .28; g.add(box(.9, .2 * (i + 1), .28, stairM, 1.95, y / 2, z)); g.add(box(.92, .03, .3, mat('#6a4a30'), 1.95, y + .015, z)); }
  g.add(box(.06, .9, 3.2, mat('#3a2a1a'), 1.48, 1.55, .7)); for (let i = 0; i < 10; i++) g.add(box(.04, .9, .04, mat('#3a2a1a'), 1.48, .35 + i * .2 + .45 - .45 + .1, 2.0 - i * .3));
  // the window (left of the back wall): rain, boarded in the beam
  const night = canvasTex(128, 128, (c, w, h) => { c.fillStyle = '#10182a'; c.fillRect(0, 0, w, h); c.fillStyle = '#0a0e18'; for (let i = 0; i < 6; i++) c.fillRect(i * 22, 70 + (i % 3) * 8, 18, 60); c.fillStyle = 'rgba(160,180,220,.35)'; for (let i = 0; i < 50; i++) c.fillRect((i * 29) % w, (i * 41) % h, 1, 7); });
  { const n = grp(.3, 0, -2.33), r = grp(.3, 0, -2.33); n.add(box(1.2, 1.1, .02, mat('#fff', { map: night, emissive: '#ffffff', emap: night, ei: .35, unique: true }), 0, 1.6, 0, { cast: false })); for (const [w, h, x, y] of [[1.3, .06, 0, 2.18], [1.3, .06, 0, 1.03], [.06, 1.2, -.62, 1.6], [.06, 1.2, .62, 1.6], [.04, 1.1, 0, 1.6]]) n.add(box(w, h, .06, trimN, x, y, .02)); for (const x of [-.85, .85]) n.add(box(.4, 1.7, .04, mat('#5a6a8a', { rough: .95 }), x, 1.45, .06));
    r.add(box(1.2, 1.1, .02, mat('#0a0a0a'), 0, 1.6, 0)); for (let i = 0; i < 5; i++) { const b = box(1.35, .16, .03, mat('#5a4a36', { rough: 1 }), 0, 1.15 + i * .22, .04); b.rotation.z = (i % 2 ? .06 : -.05); r.add(b); } for (const x of [-.85, .85]) { const c = box(.3, 1.2, .03, mat('#3a3a40', { rough: 1 }), x, 1.6, .06); r.add(c); }
    pair(n, r, [[.3, 1.6, -2.3], [-.25, 1.6, -2.3], [.85, 1.6, -2.3]]); }
  // sofa along the back wall (right of the window), torn and grey in the beam
  { const n = grp(.9, 0, -1.95), r = grp(.9, 0, -1.95); const sN = mat('#4a6a7a', { rough: .9 }), sR = mat('#5a5a52', { rough: 1 });
    n.add(box(1.9, .42, .8, sN, 0, .21, 0)); n.add(box(1.9, .55, .2, sN, 0, .62, -.3)); for (const x of [-.88, .88]) n.add(box(.16, .62, .8, sN, x, .31, 0)); for (const [x, c] of [[-.5, '#d8a85a'], [.45, '#a84a3a']]) { const cu = box(.4, .36, .12, mat(c, { rough: .95 }), x, .6, -.16); cu.rotation.z = .12; n.add(cu); } n.add(box(.7, .02, .75, mat('#c8b890', { rough: .95 }), .45, .43, 0));
    r.add(box(1.9, .36, .8, sR, 0, .18, 0)); r.add(box(1.9, .5, .2, sR, 0, .58, -.3)); for (const x of [-.88, .88]) r.add(box(.16, .58, .8, sR, x, .29, 0)); r.add(box(.5, .02, .3, mat('#2a2620'), -.3, .37, .1)); for (let i = 0; i < 5; i++) { const f = box(.08, .05, .06, mat('#c8c0a8'), -.4 + i * .1, .38, .12 + (i % 2) * .05); f.rotation.y = i; r.add(f); } for (let i = 0; i < 3; i++) { const s = box(.02, .4, .02, mat('#3a3630'), .2 + i * .15, .6, -.18); s.rotation.z = .4 - i * .3; r.add(s); }
    pair(n, r, [[.0, .5, -1.95], [.9, .5, -1.95], [1.8, .5, -1.95]]); }
  // coffee table: mug, magazines, remote; in the beam: a broken leg, dust, a dead candle
  { const n = grp(.65, 0, -.55), r = grp(.65, 0, -.55); const w = mat('#6a4a30', { rough: .5 });
    n.add(box(1.0, .05, .55, w, 0, .42, 0)); for (const sx of [-1, 1]) for (const sz of [-1, 1]) n.add(box(.05, .4, .05, w, sx * .44, .2, sz * .22)); n.add(box(.9, .02, .45, w, 0, .12, 0)); n.add(cyl(.045, .1, mat('#c0392b', { rough: .4 }), -.25, .495, .05, 14)); for (let i = 0; i < 3; i++) { const m = box(.22, .01, .3, mat(['#2e86c1', '#e8e0cc', '#f1c40f'][i]), .15 + i * .02, .45 + i * .01, -.02 + i * .02); m.rotation.y = i * .2; n.add(m); } n.add(box(.05, .02, .16, mat('#222'), .38, .455, .12));
    const tt = box(1.0, .05, .55, mat('#3a2e22', { rough: 1 }), 0, .32, 0); tt.rotation.z = .2; r.add(tt); for (const [sx, sz] of [[-1, -1], [-1, 1]]) r.add(box(.05, .4, .05, mat('#3a2e22'), sx * .44, .2, sz * .22)); r.add(box(.05, .2, .05, mat('#3a2e22'), .44, .1, -.22)); const lg = box(.05, .4, .05, mat('#3a2e22'), .6, .03, .2); lg.rotation.set(0, .7, Math.PI / 2); r.add(lg); r.add(cyl(.03, .08, mat('#8a8070'), -.25, .46, .05, 10));
    pair(n, r, [[.65, .45, -.55], [.2, .45, -.55], [1.1, .45, -.55]]); }
  // bookcase on the left wall, a floor lamp, a plant, framed photos, a rug
  { const n = grp(-2.15, 0, .6, Math.PI / 2), r = grp(-2.15, 0, .6, Math.PI / 2); const bw = mat('#5a3e28', { rough: .6 }), rw = mat('#3a3228', { rough: 1 });
    n.add(box(1.0, 2.0, .36, bw, 0, 1.0, 0)); r.add(box(1.0, 2.0, .36, rw, 0, 1.0, 0));
    for (let s = 0; s < 5; s++) { n.add(box(.96, .025, .32, bw, 0, .2 + s * .4, .02)); r.add(box(.96, .025, .32, rw, 0, .2 + s * .4, .02)); for (let i = 0; i < 11; i++) { const bh = .22 + ((s * 7 + i * 5) % 9) * .015; n.add(box(.06, bh, .22, mat(['#7a2e2e', '#2e4a6a', '#c9a46a', '#3a5a3a', '#5a3a5a'][(s + i) % 5], { rough: .8 }), -.4 + i * .08, .21 + s * .4 + bh / 2, .04)); if ((s + i) % 3 === 0) { const b = box(.06, bh * .9, .22, mat('#4a4234', { rough: 1 }), -.4 + i * .08, .21 + s * .4 + bh / 2, .04); b.rotation.z = .5; r.add(b); } } }
    pair(n, r, [[-2.15, .5, .6], [-2.15, 1.3, .6], [-2.15, 1.9, .6]]); }
  { const n = grp(-1.75, 0, -2.0), r = grp(-1.75, 0, -2.0);
    n.add(cyl(.14, .26, mat('#c86a4a'), 0, .13, 0, 14)); for (let i = 0; i < 9; i++) { const lf = box(.05, .5, .12, mat('#3a7a3a', { rough: .7 }), Math.sin(i) * .05, .5, Math.cos(i) * .05); lf.rotation.set(Math.cos(i * 1.7) * .45, i, Math.sin(i * 1.3) * .45); n.add(lf); }
    r.add(cyl(.14, .26, mat('#6a4a3a'), 0, .13, 0, 14)); for (let i = 0; i < 6; i++) { const lf = box(.02, .4, .04, mat('#5a4a2a', { rough: 1 }), Math.sin(i) * .05, .35, Math.cos(i) * .05); lf.rotation.set(Math.cos(i * 1.7) * 1.1, i, Math.sin(i * 1.3) * 1.1); r.add(lf); }
    pair(n, r, [[-1.75, .4, -2.0]]); }
  const fam = canvasTex(96, 120, (c, w, h) => { c.fillStyle = '#c8d8e0'; c.fillRect(0, 0, w, h); c.fillStyle = '#6a8a5a'; c.fillRect(0, 80, w, 40); for (const [x, col] of [[30, '#c0392b'], [62, '#2e4a6a']]) { c.fillStyle = '#e8c09a'; c.beginPath(); c.arc(x, 48, 9, 0, 7); c.fill(); c.fillStyle = col; c.fillRect(x - 10, 58, 20, 40); } });
  for (const [x, y] of [[-2.0, 1.7], [-1.55, 1.88], [-1.1, 1.66]]) { const n = grp(x, y, -2.33), r = grp(x, y, -2.33); n.add(box(.3, .38, .03, mat('#2a1e14'))); n.add(box(.25, .32, .005, mat('#fff', { map: fam, rough: .8, unique: true }), 0, 0, .018)); const rf = box(.3, .38, .03, mat('#2a2620')); rf.rotation.z = .25; r.add(rf); r.add(box(.25, .32, .005, mat('#14120e'), 0, 0, .018)); pair(n, r, [[x, y, -2.3]]); }
  const rugT = canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#7a3a2e'; c.fillRect(0, 0, w, h); c.strokeStyle = '#d8b878'; c.lineWidth = 8; c.strokeRect(16, 16, w - 32, h - 32); c.strokeStyle = '#2e3a4a'; c.lineWidth = 5; c.strokeRect(36, 36, w - 72, h - 72); });
  { const n = box(2.2, .012, 1.6, mat('#fff', { map: rugT, rough: .95, unique: true }), .2, .006, -.6), r = box(2.0, .012, 1.4, mat('#4a3a30', { rough: 1 }), .25, .006, -.55); r.rotation.y = .1; pair(n, r, [[.2, 0, -.6], [-.6, 0, -.6], [1.0, 0, -.6], [.2, 0, -1.2], [.2, 0, 0]]); }
  // the armchair as it really is (empty): shown wherever the beam is NOT
  const armchair = (m) => { const a = new THREE.Group(); a.add(box(.85, .42, .8, m, 0, .21, 0)); a.add(box(.85, .65, .18, m, 0, .74, -.31)); for (const x of [-.37, .37]) a.add(box(.12, .62, .8, m, x, .31, 0)); a.add(box(.6, .1, .55, m, 0, .45, .05)); return a; };
  ud.chairN = armchair(mat('#6a3a4a', { rough: .9 })); ud.chairN.position.set(CHAIR0[0], 0, CHAIR0[1]); ud.chairN.rotation.y = CHAIR_RY;
  ud.chairR = armchair(mat('#3a3434', { rough: 1 })); ud.chairR.rotation.y = CHAIR_RY;
  for (let i = 0; i < 3; i++) { const s = box(.02, .3, .02, mat('#8a8070'), -.2 + i * .2, .5, .3); s.rotation.z = .5 - i * .4; ud.chairR.add(s); }
  ud.chair = pair(ud.chairN, ud.chairR, [[CHAIR0[0], .6, CHAIR0[1]], [CHAIR0[0], 1.0, CHAIR0[1]]]);
  ud.chair.moving = true;
  // light: a faint storm-blue fill through the window, lightning, her flashlight, Priya's candle
  ud.amb = new THREE.HemisphereLight('#6a7aa0', '#201a14', .95); g.add(ud.amb);
  ud.bolt = new THREE.DirectionalLight('#c8d8ff', 0); ud.bolt.position.set(-1.5, 3, -6); g.add(ud.bolt);
  const moon = new THREE.PointLight('#6a80b8', 2.0, 5.5, 1.5); moon.position.set(.3, 1.7, -1.9); g.add(moon);
  ud.candle = new THREE.PointLight('#ffb860', 0, 2.2, 2); g.add(ud.candle);
  ud.bounce = new THREE.PointLight('#d8d0c0', 0, 2.2, 2); g.add(ud.bounce);   // light thrown back off what the beam hits, onto her face
  return g;
}

// ---------- cast and props ----------
const ep = {
  key: 'ep68', brand: 'GLITCH FILES', tag: 'GLITCH FILES · EP 68', title: 'IN THE BEAM', tint: [.98, 1.0, 1.05],
  speakers: {
    nora: { name: 'NORA', role: 'NARRATION', hi: '#ffd59a' },
    priya: { name: 'PRIYA', role: '', hi: '#b8e0ff', color: '#b8e0ff' },
  },
  init(E) {
    E.sets.house = buildHouse();
    const C = E.cast;
    C.nora = new Char({ name: 'nora', skin: '#e0b090', hair: '#3a2418', hairStyle: 'ponytail', top: '#8a9aa8', sleeve: '#8a9aa8', pants: '#3a3a48', shoes: '#e8e8e8', ...HEAD });
    C.priya = new Char({ name: 'priya', skin: '#b07a58', hair: '#1a1210', hairStyle: 'long', top: '#6a4a7a', sleeve: '#6a4a7a', pants: '#2a2a34', shoes: '#2a2018', ...HEAD });
    C.him = new Char({ name: 'him', skin: '#7e7c76', hair: '#121214', hairStyle: 'flat', top: '#18181c', sleeve: '#18181c', pants: '#18181c', shoes: '#0a0a0a', ...HEAD });
    const P = E.props;
    // the flashlight runs through her fist along the forearm, lens forward of the knuckles
    P.torch = new THREE.Group();
    const body = new THREE.Mesh(new THREE.CylinderGeometry(.032, .032, .26, 16), mat('#2a2a2e', { rough: .35, metal: .5 })); body.position.y = -.39; P.torch.add(body);
    const head = new THREE.Mesh(new THREE.CylinderGeometry(.046, .034, .07, 18), mat('#3a3a3e', { rough: .3, metal: .6 })); head.position.y = -.555; P.torch.add(head);
    P.lens = new THREE.Mesh(new THREE.CircleGeometry(.04, 18), glow('#fff6dc', 3)); P.lens.rotation.x = Math.PI / 2; P.lens.position.y = -.591; P.torch.add(P.lens);
    P.beam = new THREE.SpotLight('#fff2d8', 14, 9, CONE + .05, .35, 1.3); P.beam.position.y = -.6; P.beam.castShadow = true; P.beam.shadow.mapSize.set(1024, 1024); P.beam.shadow.bias = -.0006; P.torch.add(P.beam);
    P.beam.target.position.y = -2; P.torch.add(P.beam.target);
    // a faint visible shaft
    const shaft = new THREE.Mesh(new THREE.ConeGeometry(.55, 2.2, 24, 1, true), new THREE.MeshBasicMaterial({ color: '#fff2d8', transparent: true, opacity: .045, depthWrite: false, side: THREE.DoubleSide }));
    shaft.position.y = -.6 - 1.1; P.torch.add(shaft); P.shaft = shaft;
    C.nora.armR.userData.fore.add(P.torch);
    // Priya's candle (in her left hand) and its flame
    P.candle = new THREE.Group(); P.candle.add(cyl(.05, .015, mat('#c9a64a', { metal: .8 }), 0, 0, 0, 14)); P.candle.add(cyl(.018, .14, mat('#f4f0e0'), 0, .075, 0, 10)); P.flame = new THREE.Mesh(new THREE.SphereGeometry(.014, 8, 6), glow('#ffcf6a', 3)); P.flame.scale.set(1, 1.8, 1); P.flame.position.y = .17; P.candle.add(P.flame);
    E.scene.add(P.candle);
  },
};

// ---------- staging ----------
const U = S => S.set.userData;
const headOf = (S, who, dy = 0) => wp(S.c[who].head, 0, S.c[who].hs / 2 + .02 + dy, 0);
// aim: arm angles that point the flashlight's axis along a direction (yaw: + to her right, pitch: + up). A grid solved once,
// every cell warm-started from its neighbour, so sweeping the beam is smooth (no per-frame solving).
const YAW = [-1.0, 1.0], PIT = [-.5, .1], DY = .1, DP = .1;
const A = {};
const noraBase = (S, o = {}) => ({ ...NORA, t: S.t, expr: o.expr || 'neutral', noBlink: !!o.stare, head: o.head || [0, 0], lean: o.lean ?? .02 });
const dirOf = (yaw, p) => { const c = Math.cos(p); return new THREE.Vector3(-Math.sin(yaw) * c, Math.sin(p), -Math.cos(yaw) * c); };
const axisNow = (C) => { const F = C.armR.userData.fore; C.root.updateMatrixWorld(true); const o = new THREE.Vector3(0, -.6, 0).applyMatrix4(F.matrixWorld), d = new THREE.Vector3(0, -1, 0).transformDirection(F.matrixWorld); return { o, d }; };
const aims = (S) => {
  if (A.ok) return; const C = S.c.nora;
  const ny = Math.round((YAW[1] - YAW[0]) / DY), np = Math.round((PIT[1] - PIT[0]) / DP); A.g = []; let worst = 0;
  let rowStart = null;
  for (let j = 0; j <= np; j++) {
    const row = []; let prev = rowStart;
    for (let i = 0; i <= ny; i++) {
      const yaw = YAW[0] + i * DY, p = PIT[0] + j * DP, want = dirOf(yaw, p); let aimD = want.clone(), a = prev;
      for (let it = 0; it < 6; it++) {
        C.pose({ ...noraBase(S, { head: [0, 0] }), t: 0 });
        const sh = new THREE.Vector3(...C.shoulder('R'));
        a = C.solveArm('R', sh.clone().addScaledVector(aimD, .85).toArray(), { point: [0, -.6, 0], start: a || undefined, cont: .02 });
        C.pose({ ...noraBase(S, { head: [0, 0] }), t: 0, armR: a });
        const { d } = axisNow(C); aimD.add(want.clone().sub(d)).normalize();
      }
      C.pose({ ...noraBase(S, { head: [0, 0] }), t: 0, armR: a }); const { d } = axisNow(C); worst = Math.max(worst, d.angleTo(want));
      a = [...a]; row.push(a); prev = a; if (i === 0) rowStart = a;
    }
    A.g.push(row);
  }
  A.ok = true; console.log('ep68 aim grid worst angle', worst.toFixed(3));
};
const aimArm = (yaw, p) => {
  const ny = A.g[0].length - 1, np = A.g.length - 1;
  const fi = clamp((yaw - YAW[0]) / DY, 0, ny), fj = clamp((p - PIT[0]) / DP, 0, np), i = Math.min(ny - 1, Math.floor(fi)), j = Math.min(np - 1, Math.floor(fj)), u = fi - i, v = fj - j;
  return A.g[j][i].map((x, k) => lerp(lerp(x, A.g[j][i + 1][k], u), lerp(A.g[j + 1][i][k], A.g[j + 1][i + 1][k], u), v));
};
// the yaw/pitch that points the beam at a world point
const aimAt = (S, P) => {
  aims(S); const C = S.c.nora, Pv = new THREE.Vector3(...P);
  const err = (y, p) => { C.pose({ ...noraBase(S), t: 0, armR: aimArm(y, p) }); const { o, d } = axisNow(C); return d.angleTo(Pv.clone().sub(o)); };
  let best = [0, 0], be = 1e9;
  for (let y = YAW[0]; y <= YAW[1] + 1e-6; y += .05) for (let p = PIT[0]; p <= PIT[1] + 1e-6; p += .05) { const e = err(y, p); if (e < be) { be = e; best = [y, p]; } }
  for (let st = .025; st > .002; st /= 2) for (const [dy, dp] of [[st, 0], [-st, 0], [0, st], [0, -st]]) { const e = err(best[0] + dy, best[1] + dp); if (e < be) { be = e; best = [best[0] + dy, best[1] + dp]; } }
  return best;
};
// where the beam-world armchair (and he) sits: k = 0 at the real spot, 1..3 closer after each flicker
const chairSpot = (k) => [lerp(CHAIR0[0], -.45, k / 3), lerp(CHAIR0[1], -.05, k / 3)];
const T = {};   // aim targets
const nora = (S, aim, o = {}) => {
  aims(S); const C = S.c.nora;
  const arm = aimArm(aim[0], aim[1]);
  C.pose({ ...noraBase(S, { ...o, head: o.head || [aim[0] * .7, aim[1] * .6] }), armR: arm, armL: o.armL });
  return axisNow(C);
};
// apply the beam to the room: each pair shows its beam version iff a sample point lies inside the cone
const _v = new THREE.Vector3();
const beam = (S, ax, o = {}) => {
  const reveal = o.him ?? false;
  const ud = U(S), on = o.on ?? 1, k = o.closer ?? 0, P = S.p;
  const cs = chairSpot(k); ud.chairR.position.set(cs[0], 0, cs[1]);
  const inCone = (p) => { _v.copy(p).sub(ax.o); const L = _v.length(); return L > .1 && _v.dot(ax.d) / L > Math.cos(CONE); };
  for (const it of ud.items) {
    let pts = it.pts;
    if (it.moving) { // the real chair flips by its own spot; the beam chair is shown where it is now
      const real = it.pts.some(inCone) && on > .5, beamC = [new THREE.Vector3(cs[0], .6, cs[1]), new THREE.Vector3(cs[0], 1.0, cs[1])].some(inCone) && on > .5;
      it.normal.visible = !real; it.ruin.visible = beamC; it.seen = beamC; continue;
    }
    const hit = on > .5 && pts.some(inCone); it.normal.visible = !hit; it.ruin.visible = hit;
  }
  { const h = wp(S.c.nora.head, 0, 0, 0); ud.bounce.position.set(h[0] + ax.d.x * .9, h[1] - .1, h[2] + ax.d.z * .9); ud.bounce.intensity = 1.1 * on; }
  P.beam.intensity = 14 * on; P.lens.material.emissiveIntensity = 3 * on; P.shaft.visible = on > .5; P.shaft.material.opacity = .045 * on;
  // him: in the chair, only while the beam is on it
  const H = S.c.him;
  H.pose({ x: cs[0] - Math.sin(CHAIR_RY) * .08, z: cs[1] - Math.cos(CHAIR_RY) * .08, ry: CHAIR_RY, sit: true, seatH: .45, scale: 1.06, t: S.t, expr: 'blank', noBlink: true, head: o.himHead || [0, -.05], lean: -.02, armL: [-1.45, -.05, 0, 0], armR: [-1.45, .05, 0, 0], visible: ud.chair.seen && reveal });
  if (o.dbg) console.log('ep68 dbg chairR', ud.chairR.position.toArray().map(v=>v.toFixed(2)).join(','), 'vis', ud.chairR.visible, 'him', H.root.visible, 'ax', ax.o.toArray().map(v=>v.toFixed(2)).join(','), ax.d.toArray().map(v=>v.toFixed(2)).join(','));
  return ud.chair.seen;
};
const room = (S, o = {}) => {
  const ud = U(S), P = S.p;
  ud.bolt.intensity = (o.bolt || 0) * 2.4; ud.amb.intensity = .95 + (o.bolt || 0) * 1.6;
  // Priya on the stairs with her candle (left hand)
  const pr = o.priya;
  S.c.priya.pose({ ...PRIYA, t: S.t, visible: !!pr, expr: pr?.expr || 'scared', head: pr?.head || [.3, .15], armL: [-1.2, -.25, 0, -.9] });
  if (pr) { const h = wp(S.c.priya.handL, 0, .02, .02); P.candle.position.set(h[0], h[1], h[2]); P.candle.visible = true; ud.candle.position.set(h[0], h[1] + .25, h[2]); ud.candle.intensity = .9 * (.85 + .15 * Math.sin(S.t * 13)); P.flame.scale.set(1, 1.8 * (.85 + .15 * Math.sin(S.t * 17)), 1); }
  else { P.candle.visible = false; ud.candle.intensity = 0; }
};

// ---------- cameras ----------
const BEHIND = { p: [.75, 1.95, 2.25], p2: [.68, 1.92, 2.15], l: [-.35, .95, -1.2], fov: 52, ap: .001, focus: 3.2 };
const OTS = { p: [-.6, 1.8, 2.1], p2: [-.55, 1.78, 2.02], l: [-.75, .95, -1.2], fov: 42, ap: .002, focus: 3.2 };
const NORAF = { p: [-.55, 1.62, -.85], p2: [-.5, 1.62, -.78], l: S => headOf(S, 'nora', -.12), fov: 34, ap: .003 };
const SOFAC = { p: [.1, 1.4, .3], p2: [.05, 1.38, .22], l: [.9, .6, -1.95], fov: 40, ap: .003, focus: 2.3 };
const WALLC = { p: [-.6, 1.6, .5], p2: [-.5, 1.58, .4], l: [.8, 1.4, -2.3], fov: 44, ap: .002, focus: 3.2 };
const CHAIRC = { p: [.4, 1.72, 1.2], p2: [.36, 1.7, 1.12], l: [-.8, 1.0, -1.35], fov: 38, ap: .003, focus: 2.9 };
const CLOSEC = { p: [-.95, 1.85, 2.2], p2: [-.9, 1.83, 2.14], l: [-.45, 1.2, -.05], fov: 48, ap: .003, focus: 2.3 };
const HIMF = { p: [-.3, 1.45, .35], p2: [-.33, 1.44, .28], l: S => headOf(S, 'him', -.3), fov: 56, ap: .004 };
const NORAF2 = { p: [1.05, 1.65, -.6], p2: [1.0, 1.64, -.52], l: S => headOf(S, 'nora', -.12), fov: 34, ap: .003 };
const STAIRC = { p: [.2, 1.75, -.55], p2: [.28, 1.74, -.48], l: S => headOf(S, 'priya', -.15), fov: 36, ap: .003 };

// aim targets (yaw, pitch) — computed from world points on first use
const at = (S, P) => (T[P.join()] ||= aimAt(S, P));
const SOFA_A = [1.6, .6, -1.95], SOFA_B = [.1, .6, -1.95], WIN = [.3, 1.6, -2.35], FLOOR = [.4, 0, -.6], CHAIRP = (k) => { const c = chairSpot(k); return [c[0], 1.15, c[1]]; };
const sweep = (S, A0, A1, u) => { const a = at(S, A0), b = at(S, A1), k = smooth(u); return [lerp(a[0], b[0], k), lerp(a[1], b[1], k)]; };

ep.beats = [
  { spk: 'nora', text: 'The storm knocked our power out a little after midnight. My roommate went upstairs to look for candles, and I stood in the living room with the only flashlight we had.', flag: 'POWER OUT · 12:14 AM', hold: .4,
    shots: [
      { set: 'house', w: 1.3, amb: 'storm', act: (S, u) => { room(S, { bolt: u > .1 && u < .16 ? 1 : 0 }); const ax = nora(S, at(S, FLOOR)); beam(S, ax); }, cam: BEHIND, fx: { fadeIn: .8, flash: [[.1, .08]] }, sfx: [[.12, 'thunder', .7]] },
      { set: 'house', w: 1, act: (S) => { room(S); const ax = nora(S, at(S, FLOOR), { expr: 'worried' }); beam(S, ax); }, cam: NORAF },
    ] },
  { spk: 'nora', text: 'When I swept the beam across the room, the room in the light wasn\'t ours. The wallpaper was peeling. The couch was torn open. It all looked like nobody had lived here for fifty years.', hold: .4,
    shots: [
      { set: 'house', w: 1.3, act: (S, u) => { room(S); const ax = nora(S, sweep(S, SOFA_A, SOFA_B, seg(u, .05, .95)), { expr: 'worried' }); beam(S, ax); }, cam: SOFAC },
      { set: 'house', w: 1.1, act: (S, u) => { room(S); const ax = nora(S, sweep(S, [1.6, 1.7, -2.35], WIN, seg(u, .05, .9)), { expr: 'scared' }); beam(S, ax); }, cam: WALLC },
      { set: 'house', w: .9, act: (S) => { room(S); const ax = nora(S, at(S, WIN), { expr: 'scared', stare: true }); beam(S, ax); }, cam: NORAF },
    ] },
  { spk: 'nora', text: 'Then lightning lit up the whole room, and it was fine. Normal. Our room. It was only wrong where the light was. And in the light, the armchair wasn\'t empty.', hold: .5,
    shots: [
      { set: 'house', w: 1.4, act: (S, u) => { const b = u > .12 && u < .3 ? (1 - seg(u, .12, .3)) : 0; room(S, { bolt: b }); const ax = nora(S, at(S, WIN), { expr: 'scared' }); beam(S, ax); }, cam: BEHIND, fx: { flash: [[.12, .1]] }, sfx: [[.13, 'thunder', .9]] },
      { set: 'house', w: 1.3, act: (S, u) => { room(S); const ax = nora(S, sweep(S, WIN, CHAIRP(0), seg(u, .45, .85)), { expr: 'scared' }); beam(S, ax, { him: true }); }, cam: OTS, fx: { hum: .3 } },
    ] },
  { spk: 'nora', text: 'Someone was sitting in it. Tall. Very still. Facing me. I called up to Priya, without moving the light.', hold: .5,
    shots: [
      { set: 'house', w: 1.2, act: (S) => { room(S); const ax = nora(S, at(S, CHAIRP(0)), { expr: 'shocked', stare: true }); beam(S, ax, { him: true }); }, cam: CHAIRC, fx: { hum: .4 } },
      { set: 'house', w: .9, act: (S) => { room(S); const ax = nora(S, at(S, CHAIRP(0)), { expr: 'scared', stare: true }); beam(S, ax, { him: true }); }, cam: HIMF, fx: { glitch: [[.3, .12, .4]] } },
      { set: 'house', w: 1, act: (S) => { room(S); const ax = nora(S, at(S, CHAIRP(0)), { expr: 'scared', stare: true, head: [-.15, -.05] }); beam(S, ax, { him: true }); }, cam: NORAF },
    ] },
  { spk: 'priya', text: 'Don\'t move the light off him. Whatever you do. If you lose him, you won\'t know where he is.', hold: .6,
    shots: [
      { set: 'house', w: 1.3, act: (S) => { room(S, { priya: { expr: 'scared', head: [.25, .2] } }); const ax = nora(S, at(S, CHAIRP(0)), { expr: 'scared', stare: true }); beam(S, ax, { him: true }); }, cam: STAIRC },
      { set: 'house', w: 1, act: (S) => { room(S, { priya: { expr: 'scared' } }); const ax = nora(S, at(S, CHAIRP(0)), { expr: 'scared', stare: true }); beam(S, ax, { him: true }); }, cam: OTS },
    ] },
  { spk: 'nora', text: 'The batteries are already starting to fade. And every time the light flickers, he\'s sitting a little closer. So... would you keep the light on him?', hold: 1.6, tail: .6,
    shots: [
      { set: 'house', w: 1.6, act: (S, u) => {
          // three flickers; after each one the beam chair (and he) sits closer, and her aim follows
          const fl = [.18, .45, .72], k = fl.filter(f => u > f + .03).length, off = fl.some(f => u > f && u < f + .03), fade = 1 - .35 * u;
          room(S); const ax = nora(S, at(S, CHAIRP(k)), { expr: 'scared', stare: true }); beam(S, ax, { him: true, on: off ? 0 : fade, closer: k });
        }, cam: BEHIND, fx: { hum: .5, glitch: [[.18, .03, .5], [.45, .03, .6], [.72, .03, .7]] }, sfx: [[.18, 'sting', .35], [.45, 'sting', .4], [.72, 'sting', .5]] },
      { set: 'house', w: 1.2, act: (S, u) => { room(S); const ax = nora(S, at(S, CHAIRP(3)), { expr: 'scared', stare: true }); beam(S, ax, { him: true, on: (u > .5 && u < .53) ? 0 : .6, closer: 3, himHead: [0, .05 * smooth(u)] }); }, cam: CLOSEC, fx: { hum: .6, glitch: [[.5, .04, .6]] } },
      { set: 'house', w: 1.4, act: (S) => { room(S); const ax = nora(S, at(S, CHAIRP(3)), { expr: 'scared', stare: true }); beam(S, ax, { him: true, on: .55, closer: 3 }); }, cam: NORAF2, fx: { hum: .6 } },
    ] },
];
ep.end = { top: 'YOU DECIDE', l1: 'A) KEEP THE LIGHT ON HIM', l2: '...OR', l3: 'B) TURN IT OFF', cta: 'Comment A or B ↓', dur: 4.5 };
ep.upload = {
  title: 'Our house was different wherever my flashlight pointed… 😨 #shorts',
  description: "The storm took our power out after midnight. I had the only flashlight.\nWherever the beam landed, the room was rotten and empty for fifty years. Everywhere else, it was just our living room. And in the beam, someone was sitting in the armchair.\nWould you keep the light on him, or turn it off? Comment A or B.\n\n#r-shortz #glitchfiles #glitchinthematrix #creepy #scarystories #storytime #unexplained #paranormal #shorts",
  tags: 'r-shortz, glitchfiles, glitchinthematrix, creepy, scarystories, storytime, unexplained, paranormal, blackout, flashlight, storm, animation, shorts, fyp',
};
export default ep;
