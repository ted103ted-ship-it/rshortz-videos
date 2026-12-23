// GLITCH FILES · EP 65 — "Refill"
// A "my drink keeps refilling itself" story of the kind r/Glitch_in_the_Matrix is known for, retold in our own words; names, cabin and details are ours.
import * as THREE from 'three';
import { Char, box, cyl, mat, glow, canvasTex, speckle, smooth, lerp, seg, clamp, wp, phone, redraw, mug } from '../engine/lib.js';

const TOP = .76, SEAT = .46;                       // table top, chair seat surface
const TBL = { x: 0, z: 0, w: 1.3, d: .85 };
const ME = { x: 0, z: .78, ry: Math.PI };          // seated at the table's +z side, facing -z
const MUG0 = [-.24, TOP, .36];                     // on Ben's RIGHT (with ry PI his right hand is at world -x)                      // where the mug rests (bottom centre)
const PHONE0 = [.4, TOP + .006, .3];            // phone lying flat, screen up
const HEAD = { headScale: .76, neck: true };       // the new proportions: smaller head on a neck

export function buildCabin() {
  const g = new THREE.Group(), ud = g.userData;
  // floor: wide pine boards; rag rug under the table
  const boards = canvasTex(512, 512, (c, w, h) => { for (let i = 0; i < 8; i++) { c.fillStyle = ['#8a6038', '#7d5532', '#93673d', '#83593a'][i % 4]; c.fillRect(0, i * 64, w, 64); c.fillStyle = 'rgba(0,0,0,.3)'; c.fillRect(0, i * 64 + 62, w, 2); for (let k = 0; k < 6; k++) { c.fillStyle = 'rgba(60,35,15,.25)'; c.beginPath(); c.ellipse((i * 97 + k * 131) % w, i * 64 + 30, 14, 3, 0, 0, 6.3); c.fill(); } } }, { repeat: [3, 3] });
  g.add(box(9, .1, 8, mat('#fff', { map: boards, rough: .7, unique: true }), 0, -.05, -.5));
  const rugT = canvasTex(256, 256, (c, w, h) => { const cols = ['#7a2e2e', '#c9a46a', '#2e4a6a', '#e8dcc0', '#5a6a3a']; for (let i = 0; i < 16; i++) { c.fillStyle = cols[i % 5]; c.fillRect(0, i * 16, w, 16); } });
  g.add(box(2.4, .012, 1.8, mat('#fff', { map: rugT, rough: .95, unique: true }), 0, .006, .1));
  // log walls (back wall z -3, left wall x -3.4, right wall x 3.4), ceiling beams
  const logT = canvasTex(256, 256, (c, w, h) => { for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#9a6a3a' : '#8c5f33'; c.fillRect(0, i * 32, w, 32); c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(0, i * 32 + 29, w, 3); c.fillStyle = 'rgba(255,230,180,.08)'; c.fillRect(0, i * 32 + 4, w, 6); } }, { repeat: [4, 3] });
  const logM = mat('#fff', { map: logT, rough: .8, unique: true });
  g.add(box(6.8, 3, .2, logM, 0, 1.5, -3)); g.add(box(.2, 3, 7, logM, -3.4, 1.5, -.5)); g.add(box(.2, 3, 7, logM, 3.4, 1.5, -.5));
  g.add(box(6.8, .1, 7, mat('#6a4a2a'), 0, 3.0, -.5, { cast: false }));
  for (const z of [-2, -.5, 1, 2.5]) g.add(box(6.8, .18, .16, mat('#5a3a1e'), 0, 2.86, z));
  // window over the sink: dark pines outside, gingham curtains
  const nightT = canvasTex(256, 256, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#0b1424'); gr.addColorStop(1, '#16243a'); c.fillStyle = gr; c.fillRect(0, 0, w, h); c.fillStyle = '#e8eef8'; c.beginPath(); c.arc(190, 50, 14, 0, 7); c.fill(); c.fillStyle = '#050a10'; for (let i = 0; i < 9; i++) { const x = i * 32 - 10, t = 90 + (i * 37) % 60; c.beginPath(); c.moveTo(x, h); c.lineTo(x + 22, t); c.lineTo(x + 44, h); c.fill(); } });
  g.add(box(1.2, .9, .02, mat('#fff', { map: nightT, emissive: '#ffffff', emap: nightT, ei: .35, unique: true }), -1.4, 1.75, -2.88, { cast: false }));
  for (const [w, h, x, y] of [[1.3, .06, -1.4, 2.23], [1.3, .06, -1.4, 1.27], [.06, .9, -2.03, 1.75], [.06, .9, -.77, 1.75], [.04, .9, -1.4, 1.75]]) g.add(box(w, h, .06, mat('#e8e0cc'), x, y, -2.86));
  const ging = canvasTex(64, 64, (c, w, h) => { c.fillStyle = '#f4efe4'; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(180,40,40,.55)'; for (let i = 0; i < 4; i++) { c.fillRect(i * 16, 0, 8, h); c.fillRect(0, i * 16, w, 8); } }, { repeat: [3, 4] });
  for (const x of [-2.1, -.7]) g.add(box(.3, 1.05, .03, mat('#fff', { map: ging, rough: .9, unique: true }), x, 1.72, -2.8));
  g.add(cyl(.015, 1.7, mat('#3a2a1a'), -1.4, 2.27, -2.8).rotateZ(Math.PI / 2));
  // counter run along the back wall: cabinets, worktop, sink, kettle, toaster, fruit bowl, knife block, cutting board
  const cab = mat('#5f7a5a', { rough: .6 }), top = mat('#2e2a26', { rough: .3 });
  g.add(box(4.6, .86, .62, cab, -.6, .43, -2.6)); g.add(box(4.7, .05, .68, top, -.6, .885, -2.58));
  for (let i = 0; i < 6; i++) { g.add(box(.7, .7, .02, mat('#6d8a66', { rough: .5 }), -2.55 + i * .78, .44, -2.285)); g.add(box(.12, .025, .025, mat('#c9a64a', { metal: .9, rough: .3 }), -2.55 + i * .78, .7, -2.27)); }
  g.add(box(.62, .02, .42, mat('#9aa0a6', { metal: .8, rough: .25 }), -1.4, .905, -2.62));
  g.add(cyl(.015, .26, mat('#b8bec4', { metal: .9, rough: .2 }), -1.4, 1.04, -2.82));
  g.add(box(.02, .02, .14, mat('#b8bec4', { metal: .9, rough: .2 }), -1.4, 1.16, -2.75));
  // kettle (on the worktop, resting exactly on it)
  const kettle = new THREE.Group(); kettle.position.set(.3, .91, -2.6); g.add(kettle);
  kettle.add(cyl(.1, .18, mat('#b03a2e', { rough: .3 }), 0, .09, 0, 20)); kettle.add(cyl(.03, .02, mat('#1a1a1a'), 0, .19, 0)); kettle.add(box(.04, .03, .12, mat('#1a1a1a'), 0, .2, 0));
  // coffee maker with its glass pot (the pot is EMPTY: you can see the dark bottom through it)
  const cm = new THREE.Group(); cm.position.set(1.0, .91, -2.68); g.add(cm);
  cm.add(box(.24, .36, .24, mat('#1f1f22', { rough: .4 }), 0, .18, -.02)); cm.add(box(.24, .05, .3, mat('#1f1f22'), 0, .385, .01)); cm.add(box(.22, .02, .2, mat('#2a2a2e'), 0, .01, .06));
  ud.pot = new THREE.Mesh(new THREE.CylinderGeometry(.075, .085, .13, 20, 1, true), new THREE.MeshStandardMaterial({ color: '#d8e6ee', transparent: true, opacity: .35, roughness: .05, side: THREE.DoubleSide, depthWrite: false })); ud.pot.position.set(0, .085, .08); cm.add(ud.pot);
  ud.potCoffee = new THREE.Mesh(new THREE.CylinderGeometry(.08, .083, .1, 20), mat('#2e1a0e', { rough: .2 })); ud.potCoffee.position.set(0, .07, .08); cm.add(ud.potCoffee);
  cm.add(box(.02, .02, .02, glow('#ff3a2a', 2), .09, .05, .1, { cast: false }));
  // toaster, fruit bowl, knife block, cutting board, canisters
  g.add(box(.26, .18, .16, mat('#c8ccd0', { metal: .7, rough: .3 }), 1.55, 1.0, -2.65));
  const bowl = new THREE.Group(); bowl.position.set(-.35, .91, -2.55); g.add(bowl);
  bowl.add(cyl(.17, .07, mat('#d9cdb4'), 0, .035, 0, 20));
  for (const [x, z, c] of [[-.06, 0, '#c0392b'], [.07, .03, '#e1a33a'], [0, -.07, '#c0392b'], [.02, .07, '#7aa83a']]) { const f = new THREE.Mesh(new THREE.SphereGeometry(.045, 12, 10), mat(c, { rough: .4 })); f.position.set(x, .1, z); bowl.add(f); }
  g.add(box(.12, .22, .14, mat('#4a3020'), -2.4, 1.02, -2.7));
  for (let i = 0; i < 3; i++) g.add(box(.02, .1, .03, mat('#1a1a1a'), -2.43 + i * .03, 1.17, -2.7));
  g.add(box(.36, .02, .24, mat('#b88a5a', { rough: .6 }), -2.0, .92, -2.55));
  for (let i = 0; i < 3; i++) g.add(cyl(.06, .16 - i * .02, mat(['#e8e0cc', '#d8cfb8', '#c8bea6'][i]), -.95 + i * .15, .99 - i * .01, -2.75, 16));
  // upper shelf with jars and plates; hanging pans and a utensil rail
  g.add(box(2.2, .04, .26, mat('#6a4a2a'), .8, 1.9, -2.8));
  for (let i = 0; i < 6; i++) g.add(cyl(.05, .14, mat(['#c9a46a', '#7a2e2e', '#e8dcc0', '#4a6a3a', '#c97a3a', '#e8dcc0'][i]), -.1 + i * .32, 1.99, -2.8, 12));
  for (let i = 0; i < 4; i++) { const p = cyl(.11, .02, mat('#e8e0d0'), 1.7 + i * .04, 2.04 + i * .0, -2.85); p.rotation.x = Math.PI / 2 - .2; g.add(p); }
  g.add(box(1.4, .02, .02, mat('#2a2a2a', { metal: .7 }), -.8, 2.3, -2.86));
  for (let i = 0; i < 4; i++) { const pan = new THREE.Group(); pan.position.set(-1.3 + i * .32, 2.28, -2.82); g.add(pan); pan.add(box(.01, .2, .01, mat('#2a2a2a'), 0, -.1, 0)); const d = cyl(.11 - i * .01, .02, mat('#3a3a3a', { metal: .6, rough: .4 }), 0, -.32, 0, 18); d.rotation.x = Math.PI / 2; pan.add(d); }
  // fridge with magnets and a note, on the right
  g.add(box(.8, 1.85, .7, mat('#e8e4da', { rough: .35 }), 2.85, .925, -2.55));
  g.add(box(.03, .5, .04, mat('#9a9a9a', { metal: .8 }), 2.5, 1.25, -2.18));
  for (const [x, y, c] of [[2.7, 1.5, '#c0392b'], [2.95, 1.3, '#2e86c1'], [3.05, 1.6, '#f1c40f'], [2.8, 1.05, '#27ae60']]) g.add(box(.05, .05, .02, mat(c), x, y, -2.19));
  g.add(box(.14, .18, .005, mat('#fff8d8'), 2.95, 1.45, -2.195));
  // wall clock over the stove side, coat hooks with a jacket, framed pictures, a plant
  ud.clockT = canvasTex(128, 128, (c, w, h) => { c.fillStyle = '#f4efe2'; c.beginPath(); c.arc(64, 64, 60, 0, 7); c.fill(); c.strokeStyle = '#3a2a1a'; c.lineWidth = 6; c.stroke(); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; c.fillStyle = '#3a2a1a'; c.fillRect(64 + Math.sin(a) * 48 - 2, 64 - Math.cos(a) * 48 - 2, 4, 4); } c.lineWidth = 5; c.beginPath(); c.moveTo(64, 64); c.lineTo(64 + Math.sin(-.05) * 30, 64 - Math.cos(-.05) * 30); c.stroke(); c.lineWidth = 3; c.beginPath(); c.moveTo(64, 64); c.lineTo(64 + Math.sin(-.3) * 46, 64 - Math.cos(-.3) * 46); c.stroke(); });
  const clk = new THREE.Mesh(new THREE.CircleGeometry(.22, 32), new THREE.MeshStandardMaterial({ map: ud.clockT, roughness: .6 })); clk.position.set(.6, 2.35, -2.89); g.add(clk);
  for (let i = 0; i < 3; i++) g.add(box(.04, .04, .1, mat('#2a2a2a', { metal: .7 }), -3.28, 1.75, .6 + i * .35).rotateZ(0));
  g.add(box(.08, .7, .36, mat('#3a4a2a', { rough: .9 }), -3.25, 1.4, .6));
  for (const [z, y, c] of [[-1.6, 1.8, '#4a6a8a'], [-.9, 1.95, '#8a6a3a']]) { g.add(box(.04, .5, .4, mat('#3a2a1a'), -3.28, y, z)); g.add(box(.02, .42, .32, mat(c, { rough: .9 }), -3.26, y, z)); }
  const pot = new THREE.Group(); pot.position.set(2.2, 0, -.8); g.add(pot);
  pot.add(cyl(.17, .3, mat('#a85a3a'), 0, .15, 0, 16));
  for (let i = 0; i < 7; i++) { const lf = box(.05, .5, .14, mat('#3a6a3a', { rough: .7 }), Math.sin(i) * .06, .5, Math.cos(i) * .06); lf.rotation.set(Math.cos(i * 1.7) * .4, i, Math.sin(i * 1.3) * .4); pot.add(lf); }
  // the table and two chairs; placemats; a plate with two cookies; salt and pepper; napkin holder
  const wood = mat('#7a5232', { rough: .5 }), dark = mat('#5a3a20', { rough: .6 });
  g.add(box(TBL.w, .05, TBL.d, wood, TBL.x, TOP - .025, TBL.z));
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) g.add(box(.07, TOP - .05, .07, dark, TBL.x + sx * (TBL.w / 2 - .07), (TOP - .05) / 2, TBL.z + sz * (TBL.d / 2 - .07)));
  for (const z of [.3, -.3]) g.add(box(.42, .004, .3, mat('#c9a46a', { rough: .9 }), 0, TOP + .002, z));
  const chair = (z, back) => { g.add(box(.46, .05, .44, dark, 0, SEAT - .025, z)); for (const sx of [-.19, .19]) for (const sz of [-.18, .18]) g.add(box(.04, SEAT - .05, .04, dark, sx, (SEAT - .05) / 2, z + sz)); for (const sx of [-.19, .19]) g.add(box(.04, .55, .04, dark, sx, SEAT + .27, z + back * .2)); g.add(box(.42, .12, .03, dark, 0, SEAT + .48, z + back * .2)); };
  chair(.86, 1); chair(-.86, -1);
  g.add(cyl(.1, .012, mat('#f2efe8'), -.05, TOP + .006, -.02, 20));
  for (const x of [-.09, -.02]) g.add(cyl(.03, .012, mat('#b07a3a', { rough: .8 }), x, TOP + .018, -.02, 12));
  g.add(cyl(.018, .07, mat('#f2f2f2'), .38, TOP + .035, -.2, 10)); g.add(cyl(.018, .07, mat('#2a2a2a'), .43, TOP + .035, -.2, 10));
  g.add(box(.12, .1, .05, mat('#8a6a4a'), -.4, TOP + .05, -.25)); g.add(box(.1, .08, .03, mat('#f4f4f0'), -.4, TOP + .06, -.25));
  // lights: warm pendant over the table, a dim under-cabinet strip, cold moonlight through the window
  ud.pend = new THREE.Group(); ud.pend.position.set(0, 2.2, 0); g.add(ud.pend);
  ud.pend.add(cyl(.006, .7, mat('#1a1a1a'), 0, .4, 0, 6));
  const shade = new THREE.Mesh(new THREE.ConeGeometry(.22, .18, 20, 1, true), mat('#2e3a2a', { rough: .5, double: true })); shade.position.y = 0; ud.pend.add(shade);
  ud.bulb = cyl(.05, .06, glow('#ffe2a8', 1.5), 0, -.06, 0, 12); ud.pend.add(ud.bulb);
  ud.lamp = new THREE.SpotLight('#ffd9a0', 9, 6, 1.0, .6, 1.4); ud.lamp.position.set(0, 2.1, 0); ud.lamp.target.position.set(0, 0, 0); ud.lamp.castShadow = true; ud.lamp.shadow.mapSize.set(1024, 1024); g.add(ud.lamp); g.add(ud.lamp.target);
  ud.fill = new THREE.PointLight('#ffcf90', 1.4, 5, 1.6); ud.fill.position.set(0, 1.6, 1.4); g.add(ud.fill);
  const strip = new THREE.PointLight('#ffe6b0', 1.6, 2.5, 1.6); strip.position.set(.5, 1.25, -2.35); g.add(strip);
  const moon = new THREE.DirectionalLight('#8fa6d8', .35); moon.position.set(-1.4, 2.4, -6); moon.target.position.set(-.6, 0, 0); g.add(moon); g.add(moon.target);
  g.add(new THREE.HemisphereLight('#ffe6c8', '#2a1e14', .45));
  ud.setLamp = k => { ud.lamp.intensity = 9 * k; ud.bulb.material.emissiveIntensity = 1.5 * k; ud.fill.intensity = 1.4 * k; };
  return g;
}

let SCR = { mode: 'dark', t: 0 };
const drawPhone = (c, w, h) => {
  c.fillStyle = '#000'; c.fillRect(0, 0, w, h); if (SCR.mode === 'dark') return;
  const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#2a3a4a'); gr.addColorStop(1, '#101820'); c.fillStyle = gr; c.fillRect(0, 0, w, h);
  c.fillStyle = '#fff'; c.textAlign = 'center';
  if (SCR.mode === 'home') { c.font = 'bold 90px sans-serif'; c.fillText('11:52', w / 2, 220); c.font = '28px sans-serif'; c.fillText('Friday, October 9', w / 2, 270); return; }
  c.font = '26px sans-serif'; c.fillText(SCR.mode === 'ring' ? 'incoming call' : '0:0' + Math.floor(SCR.t % 10), w / 2, 140);
  c.font = 'bold 50px sans-serif'; c.fillText('Jo', w / 2, 210); c.font = '24px sans-serif'; c.fillStyle = '#cfe0f0'; c.fillText('sister', w / 2, 250);
  if (SCR.mode === 'ring') { const p = 1 + Math.sin(SCR.t * 9) * .08; c.fillStyle = '#d83a3a'; c.beginPath(); c.arc(w * .27, 600, 42, 0, 7); c.fill(); c.fillStyle = '#2ec05a'; c.beginPath(); c.arc(w * .73, 600, 42 * p, 0, 7); c.fill(); }
};

const ep = {
  key: 'ep65', brand: 'GLITCH FILES', tag: 'GLITCH FILES · EP 65', title: 'REFILL', tint: [1.04, 1.0, .95],
  speakers: { ben: { name: 'BEN', role: 'NARRATION', hi: '#ffd59a' }, jo: { name: 'JO', role: 'SISTER · ON THE PHONE', hi: '#9fe0ff', color: '#9fe0ff' } },
  init(E) {
    E.sets.cabin = buildCabin();
    const C = E.cast;
    C.ben = new Char({ name: 'ben', skin: '#e0b090', hair: '#4a3020', hairStyle: 'short', top: '#3a5a7a', sleeve: '#3a5a7a', pants: '#3a3430', shoes: '#2a2018', ...HEAD });
    const P = E.props;
    P.mug = mug('#efe9dd', '#3b2416', .075, .16); E.scene.add(P.mug);   // sized to these characters (about twice real scale)
    P.ph = phone(drawPhone); E.scene.add(P.ph);
  },
};

// ---------- staging ----------
const U = S => S.set.userData;
const headOf = (S, dy = 0) => wp(S.c.ben.head, 0, S.c.ben.hs / 2 + .02 + dy, 0);
// seated base pose (hips on the seat surface); arms resting with the forearms on the table top
const base = (S, o = {}) => ({ ...ME, sit: true, seatH: SEAT, t: S.t, expr: o.expr || 'neutral', noBlink: !!o.stare, head: o.head || [0, .25], lean: o.lean ?? .08 });
// a hand resting flat on the table at (x, z): solved so the fist sits ON the top, never in it
const REST = [-.46, .62];   // right hand rests OUTSIDE the mug (his right), so reaching for it never passes through it
const restAt = (C, hand, x, z) => C.solveArm(hand, [x, TOP + .07, z], { point: [0, -.34, .04] });
// ---- holding the mug ----
// The arm is solved ONCE per key pose (reach, lifted, at the lips) and the joint angles are eased between keys,
// so the arm never re-solves frame to frame (that was the shake). The mug is then placed FROM the hand: pushed out
// along the palm side until no point of it (wall, rim, base, handle) is inside the hand or forearm, handle facing away.
const _v = new THREE.Vector3();
const inBox = (p, inv, c, hx, hy, hz, m) => { _v.copy(p).applyMatrix4(inv); return Math.abs(_v.x - c[0]) < hx + m && Math.abs(_v.y - c[1]) < hy + m && Math.abs(_v.z - c[2]) < hz + m; };
const mugPts = (m, P, yaw) => {
  const r = m.userData.r, h = m.userData.h, c = Math.cos(yaw), s = Math.sin(yaw), pts = [];
  const W = (x, y, z) => new THREE.Vector3(P[0] + x * c + z * s, P[1] + y, P[2] - x * s + z * c);
  for (let i = 0; i < 20; i++) { const a = i / 20 * 2 * Math.PI; for (const [y, k] of [[0, .92], [h * .25, .94], [h * .5, .96], [h * .75, .98], [h, 1]]) pts.push(W(Math.cos(a) * r * k, y, Math.sin(a) * r * k)); }
  const hr = h * .26; for (let i = 0; i <= 8; i++) { const a = -Math.PI / 2 + i / 8 * Math.PI; pts.push(W(r + .002 + Math.cos(a) * (hr + .008), h * .52 + Math.sin(a) * (hr + .008), 0)); }
  return pts;
};
const holdMug = (S) => {
  const C = S.c.ben, m = S.p.mug, h = m.userData.h; C.root.updateMatrixWorld(true);
  const inv = C.armR.userData.fore.matrixWorld.clone().invert();
  const A = new THREE.Vector3(0, .04, .02); C.handR.localToWorld(A);
  const X = new THREE.Vector3(1, 0, 0).transformDirection(C.handR.matrixWorld);   // thumb side: toward his centre line X.y = 0; X.normalize();
  const yaw = Math.atan2(-X.z, X.x);     // handle (local +x) points away from the fist
  const at = d => [A.x + X.x * d, A.y - h / 2, A.z + X.z * d];
  const hit = d => mugPts(m, at(d), yaw).some(p => inBox(p, inv, [0, -.3, 0], .085, .07, .095, .004) || inBox(p, inv, [0, -.12, 0], .09, .13, .105, .004));
  let lo = m.userData.r + .06, hi = m.userData.r + .2;
  for (let i = 0; i < 18; i++) { const mid = (lo + hi) / 2; if (hit(mid)) lo = mid; else hi = mid; }
  return { P: at(hi), yaw, d: hi };
};
const KEYS = {};
const LARM = C => restAt(C, 'L', .14, .56);
const keyPose = (S, head) => ({ ...base(S, { head }), t: 0 });
// one IK solve whose mug (as PLACED by holdMug) lands on the goal; the solver's own grip model differs when the hand rolls
const IKO = { level: globalThis.LV ?? .05 };
const solveMug = (S, head, goal, start) => {
  const C = S.c.ben, m = S.p.mug, h = m.userData.h; let r = m.userData.r + .012, a = start, e = [0, 0, 0], tgt = [...goal];
  for (let it = 0; it < (start ? 4 : 8); it++) {
    a = C.solveArm('R', [tgt[0], tgt[1] + h / 2, tgt[2]], { ...IKO, point: [.09 + r, -.3, .06], start: start ? (a || start) : undefined, cont: .05 });
    C.pose({ ...keyPose(S, head), armL: LARM(C), armR: a });
    const hm = holdMug(S); e = [goal[0] - hm.P[0], goal[1] - hm.P[1], goal[2] - hm.P[2]];
    if (globalThis.DBGK && !start) console.log('it', it, Math.hypot(...e).toFixed(3), 'ik', a.err.toFixed(3), 'd', hm.d.toFixed(3));
    tgt = [tgt[0] + e[0], tgt[1] + e[1], tgt[2] + e[2]]; r = Math.max(.02, hm.d - .09);
    C.pose({ ...keyPose(S, head), armL: LARM(C), armR: [-1, -.1] });
  }
  a = [...a]; a.err = Math.hypot(...e); return a;
};
// a lift path: the mug moves on a straight line, every sample continues from the last (so the arm can only move smoothly)
const N = 24;
const pathFrom = (S, a0, goalA, goalB, pitchA, pitchB) => {
  const out = [a0]; let a = a0, worst = 0;
  for (let i = 1; i <= N; i++) { const k = i / N, head = [0, lerp(pitchA, pitchB, k)]; a = solveMug(S, head, typeof goalB === 'function' ? lerp3(goalA, goalB(head), k) : lerp3(goalA, goalB, k), a); worst = Math.max(worst, a.err); out.push(a); }
  out.worst = worst; return out;
};
const along = (path, k) => { const x = clamp(k) * N, i = Math.min(N - 1, Math.floor(x)); return path[i].map((v, j) => lerp(v, path[i + 1][j], x - i)); };
const lipGoal = (S, head) => { const C = S.c.ben; C.pose({ ...keyPose(S, head), armL: LARM(C), armR: [-1, -.1] }); const mo = MOUTH(S); return [mo[0], mo[1] - S.p.mug.userData.h * .9, mo[2]]; };
const ensureKeys = (S) => {
  if (KEYS.ok) return; const C = S.c.ben;
  C.pose({ ...keyPose(S, [0, .3]), armL: [-1, .1], armR: [-1, -.1] }); C.pose({ ...keyPose(S, [0, .3]), armL: LARM(C), armR: [-1, -.1] });
  KEYS.rest = restAt(C, 'R', REST[0], REST[1]);
  KEYS.table = solveMug(S, [0, .3], MUG0);
  C.pose({ ...keyPose(S, [0, .3]), armL: LARM(C), armR: KEYS.table }); const ht = holdMug(S);
  KEYS.yaw = ht.yaw; KEYS.corr = [MUG0[0] - ht.P[0], MUG0[1] - ht.P[1], MUG0[2] - ht.P[2]];
  KEYS.lift = pathFrom(S, KEYS.table, MUG0, UP, .3, .3);
  KEYS.drink = pathFrom(S, KEYS.lift[N], UP, h => lipGoal(S, h), .3, .1);
  // reach: from resting to the grab pose, coming in from behind the mug's outer side (never through it)
  const pre = [MUG0[0] - .05, MUG0[1] + .03, MUG0[2] + .1];
  KEYS.pre = solveMug(S, [0, .3], pre, KEYS.table);
  KEYS.ok = true;
  console.log('KEYS err table', KEYS.table.err.toFixed(3), 'lift', KEYS.lift.worst.toFixed(3), 'drink', KEYS.drink.worst.toFixed(3), 'pre', KEYS.pre.err.toFixed(3), 'corr', KEYS.corr.map(v => v.toFixed(3)).join(','));
};
const mixA = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
// cup positions: on the table, at the mouth (in front of the face, not in it)
const MOUTH = S => { const hp = wp(S.c.ben.head, 0, S.c.ben.hs * .32, 0); return [hp[0] + .03, hp[1] - .06, hp[2] - S.c.ben.hs / 2 - .1]; };
const ben = (S, o = {}) => {
  const C = S.c.ben; ensureKeys(S);
  C.pose({ ...base(S, o), armL: [-1, .1], armR: [-1, -.1] });
  const aL = o.armL || restAt(C, 'L', .14, .56);
  let aR = o.armR;
  if (!aR) {
    if (o.cup === 'table') aR = KEYS.rest;
    else aR = KEYS.rest;
  }
  C.pose({ ...base(S, o), armL: aL, armR: aR });
};
// mug: 'table' (resting exactly on the top) or a target bottom-centre while held
// held: w (0..1) blends in the tiny solver error so the mug meets the table spot exactly at grab and release
const cup = (S, where, fill, w = 0) => {
  const m = S.p.mug; m.userData.setFill(fill);
  if (where === 'table') { m.position.set(...MUG0); m.rotation.set(0, KEYS.yaw, 0); return; }
  const hm = holdMug(S); m.position.set(hm.P[0] + KEYS.corr[0] * w, hm.P[1] + KEYS.corr[1] * w, hm.P[2] + KEYS.corr[2] * w); m.rotation.set(0, hm.yaw, 0);
};
// phone: on the table (flat, exactly on the top), in the left hand at the ear
const phoneAt = (S, where) => {
  const p = S.p.ph, C = S.c.ben; SCR.t = S.t; redraw(p.userData.tex, drawPhone);
  if (where === 'table') { p.position.set(...PHONE0); p.rotation.set(-Math.PI / 2, 0, .3); return; }
  const g = C.grip('L', .008, .04); p.position.set(...g);
  // phone flat against the side of the head, screen facing out, top toward the back of the head
  const q = new THREE.Quaternion(); C.head.getWorldQuaternion(q); p.quaternion.copy(q); p.rotateY(-Math.PI / 2); p.rotateZ(-.25);
};
const EAR = S => { const C = S.c.ben; C.root.updateMatrixWorld(true); const v = new THREE.Vector3(-(C.hs / 2 + .02), C.hs * .5 + .02, .03); C.head.localToWorld(v); return [v.x, v.y, v.z]; };
// left hand to the ear holding the phone (solved: forearm and hand stay clear of the head)
const earArm = S => S.c.ben.solveArm('L', EAR(S), { r: .008, up: .04 });

const lerp3 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
const UP = [MUG0[0] - .02, TOP + .14, MUG0[2] + .02];   // lifted just clear of the table

const WIDE = { p: [2.2, 1.8, 2.6], p2: [1.9, 1.75, 2.4], l: [-.2, 1.0, -.6], fov: 50, ap: .001, focus: 3.5 };
const OTS = { p: [-.9, 2.25, 2.0], p2: [-.8, 2.2, 1.9], l: [.15, .9, .25], fov: 46, ap: .002, focus: 1.8 };
const FACE = { p: [-.5, 1.7, -1.65], p2: [-.45, 1.7, -1.5], l: S => headOf(S, -.12), fov: 34, ap: .004 };
const MUGC = { p: [-1.05, 1.25, .05], p2: [-1.0, 1.23, .1], l: [MUG0[0], TOP + .06, MUG0[2]], fov: 34, ap: .006, focus: .85 };
const SIDE = { p: [-2.6, 1.8, -.2], p2: [-2.5, 1.78, -.1], l: [-.15, 1.2, .5], fov: 46, ap: .003 };
const DRINK = { p: [1.05, 1.7, -1.25], p2: [.95, 1.68, -1.15], l: [-.15, 1.3, .55], fov: 38, ap: .003, focus: 2.2 };
const EARC = { p: [1.95, 1.75, .25], p2: [1.85, 1.74, .32], l: S => headOf(S, -.15), fov: 36, ap: .003 };
const POT = { p: [-.2, 1.5, -.6], p2: [-.1, 1.48, -.75], l: [1.0, 1.1, -2.65], fov: 34, ap: .003, focus: 2.4 };
const CLOCK = { p: [-.2, 1.7, -1.0], p2: [-.1, 1.75, -1.2], l: [.6, 2.3, -2.9], fov: 36, ap: .003 };

ep.beats = [
  { spk: 'ben', text: 'It was almost midnight in the cabin we rented for the weekend. Everyone else had gone to bed. I made one last cup of coffee and sat down at the kitchen table.', flag: 'FRIDAY · 11:52 PM', hold: .4,
    shots: [
      { set: 'cabin', w: 1.3, amb: 'silence', act: (S) => { ben(S, { head: [-.3, .2] }); cup(S, 'table', .85); phoneAt(S, 'table'); SCR.mode = 'dark'; }, cam: WIDE, fx: { fadeIn: .6 } },
      { set: 'cabin', w: 1, act: (S) => { ben(S, { head: [0, .35] }); cup(S, 'table', .85); phoneAt(S, 'table'); }, cam: POT },
    ] },
  { spk: 'ben', text: 'I picked up the mug, took a long sip, and put it back down. Half empty. I remember that clearly. Half empty.', hold: .4,
    shots: [
      { set: 'cabin', w: 1.6, act: (S, u) => {
        // reach -> grab -> lift -> lips -> sip -> down -> set on the table -> let go; angles eased between solved keys
        ensureKeys(S); const K = KEYS, ph = [[0, .04], [.04, .08], [.08, .3], [.3, .48], [.48, .62], [.62, .8], [.8, .92], [.92, .96], [.96, 1]];
        let n = ph.findIndex(([a, b]) => u < b); if (n < 0) n = 8; const k = smooth(seg(u, ph[n][0], ph[n][1]));
        const armR = [mixA(K.rest, K.pre, k), mixA(K.pre, K.table, k), along(K.lift, k), along(K.drink, k), along(K.drink, 1), along(K.drink, 1 - k), along(K.lift, 1 - k), mixA(K.table, K.pre, k), mixA(K.pre, K.rest, k)][n];
        const pitch = n === 3 ? lerp(.3, .1, k) : n === 4 ? .1 : n === 5 ? lerp(.1, .3, k) : .3;
        ben(S, { head: [0, pitch], armR });
        const fill = u < .55 ? .85 : .45;
        if (n <= 1 || n >= 7) cup(S, 'table', fill);
        else cup(S, 'held', fill, n === 2 ? 1 - k : n === 6 ? k : 0);
        phoneAt(S, 'table');
      }, cam: DRINK },
      { set: 'cabin', w: .9, act: (S) => { ben(S, { head: [0, .4] }); cup(S, 'table', .45); phoneAt(S, 'table'); }, cam: MUGC },
    ] },
  { spk: 'ben', text: 'I checked my phone for maybe ten seconds. When I looked up again, the mug was full. Right to the top. Steaming, like I had just poured it.', hold: .5,
    shots: [
      { set: 'cabin', w: 1.1, act: (S) => { SCR.mode = 'home'; ben(S, { head: [.3, .55], armL: S.c.ben.solveArm('L', [.12, TOP + .3, .4], { point: [0, -.34, .04] }) }); const p = S.p.ph, g = S.c.ben.grip('L', .008); cup(S, 'table', .45); p.position.set(g[0] + .04, g[1] + .02, g[2] - .02); p.rotation.set(-1.0, .3, 0); }, cam: OTS },
      { set: 'cabin', w: 1, act: (S, u) => { SCR.mode = 'dark'; ben(S, { head: [0, .4], expr: 'worried' }); cup(S, 'table', .97); phoneAt(S, 'table'); }, cam: MUGC, fx: { hum: .25 } },
      { set: 'cabin', w: .9, act: (S) => { ben(S, { head: [0, .35], expr: 'worried', stare: true }); cup(S, 'table', .97); phoneAt(S, 'table'); }, cam: FACE },
    ] },
  { spk: 'ben', text: 'So I tested it. Sip, put it down, look away. Full. Every single time. Then my phone rang. It was my sister, Jo. She was in the bedroom, right down the hall.', hold: .4,
    shots: [
      { set: 'cabin', w: 1.3, act: (S, u) => { ensureKeys(S); const K = KEYS, ph = [[0, .05], [.05, .1], [.1, .4], [.4, .55], [.55, .8], [.8, .85], [.85, .9], [.9, 1]]; let n = ph.findIndex(([a, b]) => u < b); if (n < 0) n = 7; const k = smooth(seg(u, ph[n][0], ph[n][1]));
        const armR = [mixA(K.rest, K.pre, k), mixA(K.pre, K.table, k), along(K.lift, k), along(K.lift, 1), along(K.lift, 1 - k), mixA(K.table, K.pre, k), mixA(K.pre, K.rest, k), K.rest][n];
        ben(S, { head: [n === 7 ? .8 * k : 0, .32], armR });
        if (n <= 1 || n >= 5) cup(S, 'table', .97); else cup(S, 'held', .6, n === 2 ? 1 - k : n === 4 ? k : 0); phoneAt(S, 'table'); }, cam: SIDE },
      { set: 'cabin', w: .9, act: (S) => { ben(S, { head: [0, .4], expr: 'worried' }); cup(S, 'table', .97); SCR.mode = 'ring'; phoneAt(S, 'table'); }, cam: { p: [.55, 1.15, -.35], p2: [.52, 1.12, -.28], l: [PHONE0[0], TOP, PHONE0[2]], fov: 34, ap: .006, focus: .75 }, sfx: [[.1, 'buzz', .5], [.5, 'buzz', .5]] },
      { set: 'cabin', w: 1.2, act: (S, u) => { SCR.mode = u < .5 ? 'ring' : 'call'; const k = smooth(seg(u, .2, .8)); const C = S.c.ben; ben(S, { head: [0, .3] }); const aRest = restAt(C, 'L', PHONE0[0], PHONE0[2] - .02); const aEar = earArm(S); const a = aRest.map((v, i) => lerp(v, aEar[i], k)); ben(S, { head: [0, .3], armL: a }); if (u < .2) phoneAt(S, 'table'); else { const g = C.grip('L', .008, .04), p = S.p.ph; if (k < .999) { p.position.set(...g); const q = new THREE.Quaternion(); C.head.getWorldQuaternion(q); const flat = new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, .3)); p.quaternion.copy(flat).slerp(q.multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(0, -Math.PI / 2, -.25))), k); SCR.t = S.t; redraw(p.userData.tex, drawPhone); } else phoneAt(S, 'ear'); } cup(S, 'table', .97); }, cam: FACE },
    ] },
  { spk: 'jo', text: 'Ben. Don\'t drink any more of that. I\'ve been watching you from the hallway. You are not the one filling it.', hold: .9,
    shots: [
      { set: 'cabin', w: 1, act: (S) => { SCR.mode = 'call'; ben(S, { head: [0, .3], expr: 'scared', stare: true, armL: earArm(S) }); phoneAt(S, 'ear'); cup(S, 'table', .97); }, cam: SIDE, fx: { hum: .35 } },
      { set: 'cabin', w: .8, act: (S) => { SCR.mode = 'call'; ben(S, { head: [0, .3], expr: 'scared', stare: true, armL: earArm(S) }); phoneAt(S, 'ear'); cup(S, 'table', .97); }, cam: FACE },
    ] },
  { spk: 'ben', text: 'I looked over at the coffee pot. I had filled it at midnight. It was bone dry. Then the light over the table flickered. And the mug slid across the wood, an inch closer to me. Like it was waiting. So... what would you do?', hold: 1.6, tail: .6,
    shots: [
      { set: 'cabin', w: 1.1, act: (S) => { SCR.mode = 'call'; ben(S, { head: [-.7, .25], expr: 'scared', stare: true, armL: earArm(S) }); phoneAt(S, 'ear'); cup(S, 'table', .97); U(S).setLamp(1); }, cam: POT },
      { set: 'cabin', w: 1, act: (S, u) => { SCR.mode = 'call'; ben(S, { head: [0, .4], expr: 'scared', stare: true, armL: earArm(S) }); phoneAt(S, 'ear'); cup(S, 'table', .97); const f = u > .3 && u < .55 ? (Math.sin(S.t * 60) > 0 ? .25 : 1) : 1; U(S).setLamp(f); }, cam: WIDE, sfx: [[.32, 'buzz', .3]] },
      // the glitch: the mug slides on its own, staying on the table top (no hand on it)
      { set: 'cabin', w: 1.3, act: (S, u) => { SCR.mode = 'call'; ben(S, { head: [0, .45], expr: 'shocked', stare: true, armL: earArm(S) }); phoneAt(S, 'ear'); S.p.mug.userData.setFill(.97); const k = smooth(seg(u, .35, .55)); S.p.mug.position.set(MUG0[0] + .01 * k, TOP, MUG0[2] + .05 * k); S.p.mug.rotation.set(0, KEYS.yaw, 0); U(S).setLamp(.8); }, cam: MUGC, fx: { glitch: [[.36, .2, .7]], hum: .6 }, sfx: [[.36, 'creak', .5], [.7, 'sting', .5]] },
    ] },
];
ep.end = { top: 'YOU DECIDE', l1: 'A) DRINK IT', l2: '...OR', l3: 'B) POUR IT OUT', cta: 'Comment A or B ↓', dur: 4.5 };
ep.upload = {
  title: 'My coffee kept refilling itself… 😨 #shorts',
  description: "Midnight in a rented cabin. I took a sip, set my mug down, looked away for ten seconds, and it was full again. Every time.\nThen my sister called from down the hall: \"Don't drink any more of that. You are not the one filling it.\"\nWould you drink it, or pour it out? Comment A or B.\n\n#r-shortz #glitchfiles #glitchinthematrix #creepy #scarystories #storytime #unexplained #paranormal #shorts",
  tags: 'r-shortz, glitchfiles, glitchinthematrix, creepy, scarystories, storytime, unexplained, paranormal, coffee, cabin, animation, shorts, fyp',
};
export default ep;
