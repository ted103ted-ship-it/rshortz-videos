// GLITCH FILES · EP 6 — "The Lobby"
// A "saw my double" story of the kind r/Glitch_in_the_Matrix is known for, retold in our own words; names and details are ours.
import * as THREE from 'three';
import { Char, box, cyl, mat, glow, canvasTex, redraw, speckle, rrect, seg, smooth, easeOut, lerp, clamp, rng, wp, rel } from '../engine/lib.js';

// ---------- textures ----------
function cctv(c, w, h) {
  c.fillStyle = '#1c1f1c'; c.fillRect(0, 0, w, h);
  // floor in perspective
  c.fillStyle = '#4b4f4a'; c.beginPath(); c.moveTo(0, h); c.lineTo(w, h); c.lineTo(w * .7, h * .42); c.lineTo(w * .3, h * .42); c.fill();
  c.strokeStyle = 'rgba(255,255,255,.12)'; c.lineWidth = 2; for (let i = 0; i < 7; i++) { const y = h * .42 + (h * .58) * Math.pow(i / 6, 1.6); c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
  // back wall + elevator
  c.fillStyle = '#5c605a'; c.fillRect(w * .3, h * .1, w * .4, h * .32);
  c.fillStyle = '#8a8f88'; c.fillRect(w * .44, h * .16, w * .12, h * .26); c.fillStyle = '#2c2f2c'; c.fillRect(w * .495, h * .16, w * .01, h * .26);
  // one small figure: standing in the middle, staring at the elevator
  c.fillStyle = '#c9cdc4'; c.fillRect(w * .49, h * .56, w * .03, h * .11); c.fillRect(w * .493, h * .52, w * .024, h * .04);
  c.fillStyle = 'rgba(255,255,255,.05)'; for (let y = 0; y < h; y += 4) c.fillRect(0, y, w, 1);
  c.fillStyle = '#e8ece4'; c.font = '700 18px monospace'; c.fillText('CAM 02  LOBBY', 14, 28); c.fillText('MON 08:02:31', w - 150, h - 14);
  c.fillStyle = '#ff3b3b'; c.beginPath(); c.arc(w - 46, 22, 7, 0, 7); c.fill(); c.fillStyle = '#e8ece4'; c.fillText('REC', w - 36, 28);
}
function xray(c, w, h) {
  c.fillStyle = '#05080b'; c.fillRect(0, 0, w, h);
  const gr = c.createRadialGradient(w / 2, h / 2, 20, w / 2, h / 2, w * .7); gr.addColorStop(0, 'rgba(120,170,200,.25)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = gr; c.fillRect(0, 0, w, h);
  c.fillStyle = 'rgba(150,190,210,.22)'; rrect(c, w * .3, h * .05, w * .4, h * .9, 60); c.fill();          // soft tissue
  c.fillStyle = '#e8f2f6';
  const bone = (x, wd) => { rrect(c, x - wd / 2, h * .1, wd, h * .8, wd / 2); c.fill(); c.beginPath(); c.ellipse(x, h * .1, wd * .9, wd * .6, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(x, h * .9, wd * .9, wd * .6, 0, 0, 7); c.fill(); };
  bone(w * .43, 30); bone(w * .57, 24);
  // a clean hairline fracture line (no gore)
  c.strokeStyle = '#05080b'; c.lineWidth = 5; c.beginPath(); c.moveTo(w * .4, h * .52); c.lineTo(w * .43, h * .5); c.lineTo(w * .41, h * .48); c.lineTo(w * .46, h * .46); c.stroke();
  c.fillStyle = '#cfe2ea'; c.font = '700 22px monospace'; c.fillText('L', 22, 40); c.font = '600 16px monospace'; c.fillText('RADIUS  AP', 22, h - 20);
}
function floorDisp(c, w, h, n) {
  c.fillStyle = '#120606'; c.fillRect(0, 0, w, h);
  c.fillStyle = '#ff3a2a'; c.shadowColor = '#ff3a2a'; c.shadowBlur = 12;
  c.beginPath(); c.moveTo(30, 44); c.lineTo(46, 20); c.lineTo(62, 44); c.fill();
  c.font = '800 46px Inter'; c.textAlign = 'center'; c.fillText(String(n), 92, 50);
}

// ---------- sets ----------
function buildLobby() {
  const g = new THREE.Group(), ud = g.userData;
  const marble = canvasTex(512, 512, (c, w, h) => {
    for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { c.fillStyle = (x + y) % 2 ? '#d9d4ca' : '#ece8e0'; c.fillRect(x * 128, y * 128, 128, 128); }
    const r = rng(9); c.strokeStyle = 'rgba(120,110,100,.25)'; c.lineWidth = 1.5;
    for (let i = 0; i < 40; i++) { c.beginPath(); let x = r() * w, y = r() * h; c.moveTo(x, y); for (let k = 0; k < 6; k++) { x += (r() - .5) * 60; y += r() * 40; c.lineTo(x, y); } c.stroke(); }
    c.strokeStyle = 'rgba(80,70,60,.35)'; c.lineWidth = 2; for (let i = 0; i <= 4; i++) { c.beginPath(); c.moveTo(i * 128, 0); c.lineTo(i * 128, h); c.stroke(); c.beginPath(); c.moveTo(0, i * 128); c.lineTo(w, i * 128); c.stroke(); }
  }, { repeat: [4, 4] });
  g.add(box(13, .1, 11, mat('#fff', { map: marble, rough: .25, unique: true }), 0, -.05, 0));
  g.add(box(13, .15, 11, '#efeae0', 0, 3.6, 0, { cast: false }));
  for (let x = -4; x <= 4; x += 4) for (const z of [-2.5, 1.5]) { g.add(box(1.6, .04, 1.6, glow('#fff4e0', 1.2), x, 3.5, z, { cast: false })); }
  const wall = mat('#cbbfae', { rough: .8 }), dark = mat('#3b2f28', { rough: .6 }), steel = mat('#b9bec4', { metal: .9, rough: .28 });
  // back wall with elevator opening (x ±.72, h 2.35) at z = -5
  g.add(box(5.78, 3.6, .2, wall, -3.61, 1.8, -4.95)); g.add(box(5.78, 3.6, .2, wall, 3.61, 1.8, -4.95)); g.add(box(1.44, 1.25, .2, wall, 0, 2.975, -4.95));
  g.add(box(13, .5, .22, dark, 0, .25, -4.93));
  g.add(box(.12, 2.45, .26, steel, -.78, 1.22, -4.9)); g.add(box(.12, 2.45, .26, steel, .78, 1.22, -4.9)); g.add(box(1.68, .12, .26, steel, 0, 2.41, -4.9));
  // second elevator (always shut) for scale
  g.add(box(1.5, 2.4, .06, steel, -3.2, 1.2, -4.83)); g.add(box(.02, 2.4, .07, '#555', -3.2, 1.2, -4.82));
  // sliding doors
  const doorM = mat('#c6cbd1', { metal: .95, rough: .22 });
  ud.dL = box(.74, 2.35, .05, doorM, -.36, 1.175, -5.1); ud.dR = box(.74, 2.35, .05, doorM, .36, 1.175, -5.1); g.add(ud.dL, ud.dR);
  ud.setDoors = k => { ud.dL.position.x = -.36 - k * .74; ud.dR.position.x = .36 + k * .74; };
  // elevator cab
  const cab = mat('#9a8c78', { rough: .45 }), cabSteel = mat('#a8adb3', { metal: .8, rough: .3 });
  g.add(box(1.9, .05, 1.8, '#3a3532', 0, .02, -6.0)); g.add(box(1.9, .05, 1.8, glow('#fff1d6', .55), 0, 2.45, -6.0, { cast: false }));
  g.add(box(.05, 2.5, 1.8, cabSteel, -.95, 1.25, -6.0)); g.add(box(.05, 2.5, 1.8, cabSteel, .95, 1.25, -6.0)); g.add(box(1.9, 2.5, .05, cab, 0, 1.25, -6.9));
  g.add(box(1.8, .06, .06, '#d8c9a0', 0, .95, -6.84)); g.add(box(.2, .5, .03, '#2a2c30', .82, 1.25, -5.3));
  const cl = new THREE.PointLight('#ffe3b8', 1.1, 5, 1.6); cl.position.set(0, 2.2, -6.0); g.add(cl);
  // floor indicator above the doors
  ud.dispT = canvasTex(128, 64, (c, w, h) => floorDisp(c, w, h, 1)); ud.dispN = 1;
  const disp = new THREE.Mesh(new THREE.PlaneGeometry(.5, .25), new THREE.MeshStandardMaterial({ map: ud.dispT, emissive: '#fff', emissiveMap: ud.dispT, emissiveIntensity: 1.2 }));
  disp.position.set(0, 2.75, -4.83); g.add(disp); g.add(box(.6, .33, .04, '#1a1a1c', 0, 2.75, -4.86));
  ud.setFloor = n => { if (n !== ud.dispN) { ud.dispN = n; redraw(ud.dispT, (c, w, h) => floorDisp(c, w, h, n)); } };
  // mailboxes on the left wall
  g.add(box(.2, 3.6, 11, wall, -6.5, 1.8, 0));
  const mb = canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#b08a3e'; c.fillRect(0, 0, w, h); for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { c.fillStyle = '#c9a24e'; c.fillRect(6 + x * 62, 6 + y * 62, 56, 56); c.fillStyle = '#5a4520'; c.fillRect(20 + x * 62, 20 + y * 62, 28, 6); c.beginPath(); c.arc(48 + x * 62, 48 + y * 62, 4, 0, 7); c.fill(); } });
  const mbm = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.4), new THREE.MeshStandardMaterial({ map: mb, metalness: .6, roughness: .35 })); mbm.rotation.y = Math.PI / 2; mbm.position.set(-6.38, 1.4, -1.2); g.add(mbm);
  // right wall, doorman desk with CCTV monitor
  g.add(box(.2, 3.6, 11, wall, 6.5, 1.8, 0));
  g.add(box(.7, 1.1, 2.4, dark, 3.3, .55, -1.2)); g.add(box(.9, .06, 2.6, mat('#e9e4da', { rough: .3 }), 3.35, 1.13, -1.2));
  const mon = new THREE.Group(); mon.position.set(3.32, 1.16, -1.75); mon.rotation.y = -Math.PI / 2; g.add(mon);
  mon.add(box(.1, .18, .1, '#222', 0, .09, 0)); mon.add(box(.56, .36, .04, '#141518', 0, .32, 0));
  ud.camT = canvasTex(320, 200, cctv);
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(.5, .31), new THREE.MeshStandardMaterial({ map: ud.camT, emissive: '#fff', emissiveMap: ud.camT, emissiveIntensity: .9 })); scr.position.set(0, .32, .022); mon.add(scr);
  g.add(box(.3, .02, .22, '#e8e8e8', 3.4, 1.17, -.6)); g.add(cyl(.05, .12, '#7a2f2f', 3.4, 1.22, -.3));
  // glass entrance at z = 5 with morning daylight
  const day = canvasTex(512, 256, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#cfe6ff'); gr.addColorStop(1, '#f4f0e4'); c.fillStyle = gr; c.fillRect(0, 0, w, h); c.fillStyle = '#9fb3a0'; for (let i = 0; i < 12; i++) c.fillRect(i * 46, h * .55 - (i % 3) * 18, 40, h); });
  const out = new THREE.Mesh(new THREE.PlaneGeometry(13, 5), new THREE.MeshStandardMaterial({ map: day, emissive: '#fff', emissiveMap: day, emissiveIntensity: 1.1 })); out.rotation.y = Math.PI; out.position.set(0, 2, 6.5); g.add(out);
  for (let x = -6; x <= 6; x += 2) g.add(box(.1, 3.6, .14, '#2a2b2e', x, 1.8, 5.2));
  g.add(box(13, .12, .14, '#2a2b2e', 0, 2.8, 5.2));
  const gl = new THREE.Mesh(new THREE.PlaneGeometry(13, 3.6), new THREE.MeshStandardMaterial({ color: '#cfe0e8', transparent: true, opacity: .12, roughness: .05, metalness: .2 })); gl.position.set(0, 1.8, 5.2); gl.rotation.y = Math.PI; g.add(gl);
  // plants + columns
  for (const [x, z] of [[-5.6, 3.8], [5.6, 3.8], [-5.6, -4.2]]) { g.add(cyl(.32, .6, '#2d2a28', x, .3, z)); for (let i = 0; i < 7; i++) g.add(box(.1, .9, .1, '#3d7a42', x + Math.sin(i * 1.7) * .2, 1.0, z + Math.cos(i * 1.7) * .2).rotateZ(Math.sin(i * 2.3) * .45)); }
  for (const x of [-2.2, 2.2]) g.add(box(.5, 3.6, .5, mat('#e3dccf', { rough: .5 }), x, 1.8, 2.4));
  g.add(new THREE.HemisphereLight('#fff6e8', '#6a5e52', .55));
  const sun = new THREE.DirectionalLight('#fff2dc', 1.3); sun.position.set(2, 5, 9); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: 1, far: 25 }); sun.shadow.bias = -.0008; g.add(sun); g.add(sun.target);
  for (const [x, z] of [[-3, -2.5], [3, -2.5], [0, 1.5]]) { const l = new THREE.PointLight('#ffe9c8', 3.2, 9, 1.6); l.position.set(x, 3.2, z); g.add(l); }
  return g;
}

function buildStairs() {
  const g = new THREE.Group(), ud = g.userData;
  const conc = canvasTex(256, 256, speckle('#6d6f70', ['#5e6061', '#7b7d7e', '#57595a'], 3500, 6), { repeat: [3, 3] });
  const cm = mat('#fff', { map: conc, rough: .9, unique: true });
  const wet = mat('#2a3036', { rough: .05, metal: .4 });
  // top landing (y 2.0, z 0..1.6), ten steps down toward -z, bottom landing (y 0)
  g.add(box(1.6, .2, 1.6, cm, 0, 1.9, .8));
  for (let i = 0; i < 10; i++) {
    const top = 2.0 - (i + 1) * .2, zc = -(i + .5) * .3;
    g.add(box(1.6, top + .2, .3, cm, 0, (top - .2) / 2, zc));
    g.add(box(1.5, .012, .04, '#c9a227', 0, top + .006, zc + .13));               // worn yellow nosing
    if (i === 3 || i === 4 || i === 6) { const p = box(.7 - i * .04, .01, .24, wet, (i - 4.5) * .12, top + .008, zc - .01); g.add(p); }
  }
  g.add(box(1.6, .1, 3, cm, 0, -.05, -4.5));
  g.add(box(4, .1, 9, cm, 1.2, -.12, -1.5));
  // walls: left solid; right side open to the drop with a railing
  g.add(box(.2, 6, 9, mat('#8b8d8e', { rough: .95 }), -.9, 2, -1.5));
  g.add(box(.2, 6, 9, mat('#7d7f80', { rough: .95 }), 3.2, 2, -1.5));
  g.add(box(4, 6, .2, mat('#858788', { rough: .95 }), 1.2, 2, -6));
  g.add(box(4, 6, .2, mat('#858788', { rough: .95 }), 1.2, 2, 3));
  const rail = mat('#c9a227', { rough: .5, metal: .4 });
  for (let i = 0; i <= 10; i += 2) { const top = 2.0 - i * .2; g.add(box(.05, .9, .05, rail, .78, top + .45, -i * .3)); }
  const rl = box(.06, .06, 3.6, rail, .78, 2.0 - 1.0 + .9, -1.5); rl.rotation.x = -Math.atan2(2.0, 3.0); g.add(rl);
  // door at the top with a P2 sign + exit sign
  g.add(box(1.0, 2.1, .08, '#5a6a7a', 0, 3.05, 1.56)); g.add(box(.08, .04, .1, '#ddd', .35, 3.0, 1.5));
  const p2 = canvasTex(128, 128, (c, w, h) => { c.fillStyle = '#f2c94c'; c.fillRect(0, 0, w, h); c.fillStyle = '#111'; c.font = '900 64px Inter'; c.textAlign = 'center'; c.fillText('P2', w / 2, 86); });
  const sg = new THREE.Mesh(new THREE.PlaneGeometry(.5, .5), new THREE.MeshStandardMaterial({ map: p2 })); sg.position.set(-.79, 3.0, .4); sg.rotation.y = Math.PI / 2; g.add(sg);
  g.add(box(.4, .16, .06, glow('#2fe07a', 2.2), 0, 4.3, 1.5));
  // flickering fluorescent tube
  ud.tube = box(.12, .06, 1.3, glow('#e8fff6', 2.4), .4, 4.4, -1.5); g.add(ud.tube);
  ud.tl = new THREE.PointLight('#dffff1', 7, 9, 1.4); ud.tl.position.set(.4, 4.2, -1.5); g.add(ud.tl);
  ud.flick = (t, k = 1) => { const f = (Math.sin(t * 31) > .82 || Math.sin(t * 7.3) > .93) ? .25 : 1; const v = f * k; ud.tl.intensity = 7 * v; ud.tube.material.emissiveIntensity = 2.4 * v; };
  g.add(new THREE.HemisphereLight('#bfe8dc', '#2c2f30', .22));
  const fill = new THREE.PointLight('#9fb8c8', 1.4, 8, 1.6); fill.position.set(1.8, 1.4, -3.5); g.add(fill);
  return g;
}

function buildXray() {
  const g = new THREE.Group();
  g.add(box(6, .1, 6, '#2a2d33', 0, -.05, 0)); g.add(box(6, 4, .2, '#3a3f47', 0, 2, -.6));
  const t = canvasTex(256, 384, xray);
  g.add(box(1.25, 1.75, .08, '#cfd3d8', 0, 1.6, -.48));
  const lb = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.6), new THREE.MeshStandardMaterial({ map: t, emissive: '#fff', emissiveMap: t, emissiveIntensity: 1.4 })); lb.position.set(0, 1.6, -.43); g.add(lb);
  const l = new THREE.PointLight('#bfe2ff', 3, 5, 1.6); l.position.set(0, 1.6, .4); g.add(l);
  g.add(new THREE.HemisphereLight('#9fb6d0', '#101215', .12));
  return g;
}

const ep = {
  key: 'ep6', brand: 'GLITCH FILES', tag: 'GLITCH FILES · EP 6', title: 'THE LOBBY', tint: [1, 1, 1.02],
  speakers: { eli: { name: 'ELI', role: 'NARRATION', hi: '#8fd3ff' }, ray: { name: 'RAY', role: 'DOORMAN', hi: '#ffcf5a', color: '#ffcf5a' } },
  init(E) {
    E.sets.lobby = buildLobby(); E.sets.stairs = buildStairs(); E.sets.xray = buildXray();
    const C = E.cast;
    const look = { skin: '#c98d66', hair: '#2a1d16', hairStyle: 'short', top: '#7d8188', pants: '#30394a', shoes: '#e9e9e9' };
    C.eli = new Char({ name: 'eli', ...look });
    C.eliC = new Char({ name: 'eliC', ...look, castL: true });
    C.eliC.castL.material = mat('#bdb8ae', { rough: .9 });
    for (const k of ['eli', 'eliC']) { const ch = C[k]; ch.chest.add(box(.42, .5, .2, mat('#1f3b5a', { rough: .8 }), 0, .38, -.27)); ch.chest.add(box(.08, .5, .06, '#16293f', -.15, .4, -.16)); ch.chest.add(box(.08, .5, .06, '#16293f', .15, .4, -.16)); }
    C.ray = new Char({ name: 'ray', skin: '#8a5a3c', hair: '#1a1410', hairStyle: 'cap', cap: '#1d2740', top: '#1d2740', stripe: '#c9a227', pants: '#1d2740', beard: '#2a211b' });
    C.x1 = new Char({ name: 'x1', skin: '#efcfb0', hair: '#9a6a3a', hairStyle: 'ponytail', top: '#b5473f', pants: '#2b2b33' });
  },
};

// ---------- staging ----------
const D = S => S.set.userData;
const P = (S, k, o) => { const ch = S.c[k]; ch.pose({ t: S.t, ...o }); ch.root.rotation.x = o.fall ?? 0; };
const ray = (S, o = {}) => P(S, 'ray', { x: 4.1, z: -1.2, ry: -Math.PI / 2, armL: [-.6, .1], armR: [-.6, -.1], ...o });
const sling = [-1.25, .35];
const atDoor = (S, who, o = {}) => P(S, who, { x: 0, z: -6.05, ry: 0, expr: 'blank', noBlink: true, ...(who === 'eliC' ? { armL: sling } : {}), ...o });
const y4z = z => clamp(2 + z * (.2 / .3), 0, 2);

ep.beats = [
  { spk: 'eli', text: 'Monday morning, I watched myself get on the elevator.', flag: 'MONDAY · 8:02 AM', hold: .2,
    shots: [
      { set: 'lobby', w: 1.2, amb: 'station', act: (S, u) => { D(S).setDoors(1); D(S).setFloor(1); P(S, 'eli', { x: lerp(-4.6, -.6, u), z: lerp(-.4, -2.2, u), ry: Math.atan2(4, -1.8), walk: S.t, head: [lerp(0, -.5, smooth(seg(u, .5, 1))), 0], expr: 'neutral' }); atDoor(S, 'eliC'); ray(S); },
        cam: { p: [2.4, 2.7, 4.2], p2: [1.5, 2.3, 2.8], l: [-.4, 1.1, -4.2], fov: 42, ap: .0015 }, fx: { fadeIn: .5 }, sfx: [[.1, 'step', .4], [.6, 'step', .4]] },
      { set: 'lobby', w: 1, act: (S) => { D(S).setDoors(1); atDoor(S, 'eliC'); },
        cam: { p: [0, 1.65, -1.4], p2: [0, 1.62, -2.4], l: [0, 1.4, -6.0], fov: 36, ap: .004 }, fx: { glitch: [[.6, .25, .7]] }, sfx: [[.6, 'sting', .5]] },
    ] },
  { spk: 'eli', text: 'Same gray hoodie. Same backpack. But his left arm was in a cast.',
    shots: [
      { set: 'lobby', w: 1.1, act: (S) => { D(S).setDoors(1); P(S, 'eli', { x: -.5, z: -2.3, ry: Math.PI + .15, expr: 'worried' }); atDoor(S, 'eliC'); },
        cam: { p: [-1.2, 1.95, -.4], p2: [-1.05, 1.9, -.9], l: [0, 1.35, -6.0], fov: 34, ap: .004 } },
      { set: 'lobby', w: 1, act: (S) => { D(S).setDoors(1); atDoor(S, 'eliC'); },
        cam: { p: S => rel(S.c.eliC.castL, S.c.eliC, .3, .35, 1.6), p2: S => rel(S.c.eliC.castL, S.c.eliC, .15, .25, 1.15), l: S => wp(S.c.eliC.castL), fov: 34, ap: .007 }, sfx: [[.2, 'hit', .5]] },
    ] },
  { spk: 'eli', text: 'He looked right at me. Then the doors closed.',
    shots: [
      { set: 'lobby', w: 1, act: (S) => { D(S).setDoors(1); atDoor(S, 'eliC'); },
        cam: { p: S => rel(S.c.eliC.head, S.c.eliC, 0, -.05, 2.7), p2: S => rel(S.c.eliC.head, S.c.eliC, 0, -.02, 2.2), l: S => wp(S.c.eliC.head, 0, .25, 0), fov: 34, ap: .005 }, fx: { hum: 1 } },
      { set: 'lobby', w: 1.2, act: (S, u) => { D(S).setDoors(1 - smooth(seg(u, .12, .8))); atDoor(S, 'eliC'); },
        cam: { p: [-.2, 1.6, -1.9], p2: [-.12, 1.6, -2.7], l: [0, 1.3, -5.6], fov: 38, ap: .003 }, fx: { glitch: [[.85, .2, .8]] }, sfx: [[.12, 'doors', .8]] },
    ] },
  { spk: 'eli', text: 'The numbers went up. Four. Five. Six. My floor.',
    shots: [
      { set: 'lobby', w: 1.1, act: (S, u) => { D(S).setDoors(0); D(S).setFloor(1 + Math.min(5, Math.floor(u * 6.2))); },
        cam: { p: [0, 2.62, -3.3], p2: [0, 2.68, -3.8], l: [0, 2.74, -4.85], fov: 34, ap: .006 }, sfx: [[.17, 'tick', .5], [.33, 'tick', .5], [.5, 'tick', .5], [.66, 'tick', .55], [.82, 'tick', .7]] },
      { set: 'lobby', w: 1, act: (S) => { D(S).setDoors(0); D(S).setFloor(6); P(S, 'eli', { x: -.5, z: -2.3, ry: Math.PI + .15, head: [0, -.32], expr: 'scared' }); },
        cam: { p: S => rel(S.c.eli.head, S.c.eli, .35, -.15, 2.5), p2: S => rel(S.c.eli.head, S.c.eli, .25, -.1, 2.0), l: S => wp(S.c.eli.head, 0, .3, 0), fov: 36, ap: .005 } },
    ] },
  { spk: 'eli', text: 'I asked Ray at the front desk who just went up.',
    shots: [
      { set: 'lobby', w: 1, act: (S, u) => { D(S).setDoors(0); D(S).setFloor(6); const k = smooth(u); P(S, 'eli', { x: lerp(-.5, 2.5, k), z: lerp(-2.3, -1.1, k), ry: lerp(Math.atan2(3, 1.2), Math.PI / 2, smooth(seg(u, .6, 1))), walk: u < .9 ? S.t : null, expr: 'worried' }); ray(S, { head: [lerp(.4, 0, u), 0] }); },
        cam: { p: [.6, 2.3, 2.6], p2: [1.3, 2.1, 1.9], l: [3.0, 1.2, -1.3], fov: 40, ap: .002 }, sfx: [[.15, 'step', .4], [.45, 'step', .4]] },
      { set: 'lobby', w: 1, act: (S) => { P(S, 'eli', { x: 2.55, z: -1.1, ry: Math.PI / 2, expr: 'worried', armR: [-.5, -.1] }); ray(S, { expr: 'neutral' }); },
        cam: { p: [1.35, 1.95, -.45], p2: [1.6, 1.9, -.6], l: [4.1, 1.45, -1.25], fov: 34, ap: .004 } },
    ] },
  { spk: 'ray', text: '"Nobody, Eli. You\'re the first one down today."',
    shots: [{ set: 'lobby', w: 1, act: (S) => { ray(S, { expr: 'suspicious', head: [Math.sin(S.t * 1.3) * .08, .02] }); },
      cam: { p: S => rel(S.c.ray.head, S.c.ray, -.35, .05, 2.6), p2: S => rel(S.c.ray.head, S.c.ray, -.25, .08, 2.1), l: S => wp(S.c.ray.head, 0, .2, 0), fov: 34, ap: .005 } }] },
  { spk: 'eli', text: 'I checked the camera screen on his desk. The lobby was empty. Just me, standing there, staring at nothing.',
    shots: [
      { set: 'lobby', w: 1, act: (S) => { ray(S, { expr: 'neutral' }); },
        cam: { p: [2.25, 1.7, -1.45], p2: [2.5, 1.6, -1.65], l: [3.29, 1.48, -1.75], fov: 34, ap: .006 } },
      { set: 'lobby', w: 1.2, act: () => {},
        cam: { p: [2.86, 1.47, -1.75], p2: [2.98, 1.46, -1.75], l: [3.29, 1.47, -1.75], fov: 32, ap: .01 }, fx: { glitch: [[.7, .25, .8]], hum: 1 }, sfx: [[.7, 'glitch', .6]] },
      { set: 'lobby', w: .9, act: (S) => { P(S, 'eli', { x: 2.55, z: -1.3, ry: Math.PI / 2 + .3, head: [0, .18], expr: 'shocked', lean: .15 }); },
        cam: { p: S => rel(S.c.eli.head, S.c.eli, -1.7, .05, 1.7), p2: S => rel(S.c.eli.head, S.c.eli, -1.35, .05, 1.35), l: S => wp(S.c.eli.head, 0, .25, 0), fov: 36, ap: .005 } },
    ] },
  { spk: 'eli', text: 'That night, I took the garage stairs. The steps were wet.', flag: 'MONDAY · 11:40 PM', flagColor: '#ff8a5a',
    shots: [
      { set: 'stairs', w: 1.1, amb: 'gas', act: (S, u) => { D(S).flick(S.t); const z = lerp(1.0, -1.0, u); P(S, 'eli', { x: -.1, y: y4z(z), z, ry: Math.PI, walk: S.t, walkSpeed: 5.5, expr: 'neutral', head: [0, .2] }); },
        cam: { p: [.55, .9, -3.9], p2: [.5, 1.05, -3.5], l: [0, 2.3, -.3], fov: 42, ap: .002 }, fx: { fadeIn: .4 }, sfx: [[.1, 'step', .4], [.4, 'step', .4], [.7, 'step', .4]] },
      { set: 'stairs', w: 1, act: (S) => { D(S).flick(S.t); },
        cam: { p: [.45, 1.75, -.55], p2: [.35, 1.6, -.75], l: [0, 1.0, -1.55], fov: 36, ap: .007 }, sfx: [[.3, 'tick', .25], [.75, 'tick', .2]] },
    ] },
  { spk: 'eli', text: 'I slipped. I heard the crack before I felt it.',
    shots: [
      { set: 'stairs', w: 1, act: (S, u) => { D(S).flick(S.t); const k = easeOut(seg(u, .15, .42)); const z = -.95 + k * .25; P(S, 'eli', { x: -.1, y: y4z(z) - k * .55, z, ry: Math.PI, fall: k * 1.05, walk: u < .15 ? S.t : null, walkSpeed: 5.5, armL: [lerp(0, -2.6, k), .4], armR: [lerp(0, -2.4, k), -.4], expr: k > .1 ? 'shocked' : 'neutral' }); },
        cam: { p: [2.3, 1.85, -1.1], p2: [2.05, 1.75, -1.0], l: [0, 1.35, -.85], fov: 40, ap: .003 }, fx: { flash: [[.42, .18]], glitch: [[.4, .55, 1.4]], fadeOut: .2 }, sfx: [[.14, 'whoosh', .6], [.42, 'hit', 1], [.44, 'crackle', .6]] },
      { set: 'stairs', w: .9, act: (S, u) => { D(S).flick(S.t, 1 - smooth(seg(u, .4, .9))); },
        cam: { p: [.2, 1.2, -3.4], p2: [.2, 1.25, -3.3], l: [.4, 4.4, -1.5], fov: 40, ap: .002 }, fx: { fadeIn: .6, fadeOut: .25 }, sfx: [[.1, 'buzz', .6]] },
    ] },
  { spk: 'eli', text: 'Broken left arm. Six weeks in a cast.',
    shots: [
      { set: 'xray', w: 1, act: () => {},
        cam: { p: [0, 1.6, 1.6], p2: [0, 1.6, 1.2], l: [0, 1.6, -.4], fov: 36, ap: .004 }, fx: { fadeIn: .3, glitch: [[.1, .2, .5]] }, sfx: [[0, 'buzz', .4]] },
      { set: 'xray', w: 1, act: (S) => { P(S, 'eliC', { x: -.35, z: 1.15, ry: Math.PI + .2, armL: sling, expr: 'sad', head: [0, .08] }); },
        cam: { p: [1.2, 1.8, 3.1], p2: [.9, 1.7, 2.6], l: [-.1, 1.4, .2], fov: 38, ap: .003 } },
    ] },
  { spk: 'eli', text: 'Tuesday morning, I walked into the lobby with my arm in a sling, and the elevator was just closing.', flag: 'TUESDAY · 8:02 AM', flagColor: '#ff5a6e',
    shots: [
      { set: 'lobby', w: 1.2, amb: 'station', act: (S, u) => { D(S).setDoors(lerp(1, .6, u)); D(S).setFloor(1); P(S, 'eliC', { x: lerp(.7, .05, u), z: lerp(3.6, -.6, u), ry: Math.PI, walk: S.t, armL: sling, expr: 'neutral' }); atDoor(S, 'eli'); ray(S); P(S, 'x1', { x: -5.9, z: -1.2, ry: -Math.PI / 2, armR: [-1.3, .1], head: [0, .2] }); },
        cam: { p: [.9, 2.1, 4.7], p2: [.6, 1.95, 3.9], l: [0, 1.35, -5], fov: 40, ap: .0015 }, fx: { fadeIn: .3 }, sfx: [[.1, 'step', .4], [.4, 'step', .4], [.7, 'step', .4]] },
      { set: 'lobby', w: 1, act: (S) => { D(S).setDoors(.6); P(S, 'eliC', { x: .05, z: -.6, ry: Math.PI, armL: sling, expr: 'worried', head: [0, .05] }); atDoor(S, 'eli'); },
        cam: { p: S => rel(S.c.eliC.head, S.c.eliC, .3, .05, 2.5), p2: S => rel(S.c.eliC.head, S.c.eliC, .22, .08, 2.0), l: S => wp(S.c.eliC.head, 0, .22, 0), fov: 36, ap: .005 }, sfx: [[.1, 'doors', .7]] },
    ] },
  { spk: 'eli', text: 'Inside was me. Gray hoodie. Both arms fine.',
    shots: [{ set: 'lobby', w: 1, act: (S, u) => { D(S).setDoors(lerp(.6, .4, u)); const k = smooth(seg(u, .35, .75)); atDoor(S, 'eli', { armL: [lerp(-.05, -1.75, k), lerp(0, .25, k)], armR: [lerp(-.05, -.6, k), 0] }); },
      cam: { p: [0, 1.6, -2.4], p2: [0, 1.6, -3.4], l: [0, 1.45, -6.0], fov: 34, ap: .004 }, fx: { hum: 1.2 } }] },
  { spk: 'eli', text: 'And he was looking right at me... like he already knew.', hold: 1.4, tail: .6,
    shots: [
      { set: 'lobby', w: 1, act: (S, u) => { D(S).setDoors(lerp(.4, .2, u)); atDoor(S, 'eli', { head: [0, .03] }); },
        cam: { p: S => rel(S.c.eli.head, S.c.eli, 0, .08, 2.6), p2: S => rel(S.c.eli.head, S.c.eli, 0, .1, 2.0), l: S => wp(S.c.eli.head, 0, .26, 0), fov: 34, ap: .004 }, fx: { glitch: [[.85, .3, 1]] }, sfx: [[.1, 'drone', .7]] },
      { set: 'lobby', w: .9, act: (S, u) => { D(S).setDoors(Math.max(0, .2 - u)); D(S).setFloor(u > .6 ? 2 : 1); P(S, 'eliC', { x: .05, z: -.6, ry: Math.PI, armL: sling, expr: 'shocked' }); },
        cam: { p: S => rel(S.c.eliC.head, S.c.eliC, -.3, .08, 2.3), p2: S => rel(S.c.eliC.head, S.c.eliC, -.2, .12, 1.8), l: S => wp(S.c.eliC.head, 0, .24, 0), fov: 34, ap: .006 }, fx: { glitch: [[.5, .5, 1.2]] }, sfx: [[.05, 'doors', .6], [.5, 'hit', 1]] },
    ] },
];
ep.end = { l1: 'A WARNING...', l3: 'OR A SWAP?', cta: 'Follow for Part 2 ↓', dur: 3.6 };
ep.upload = {
  title: 'I watched myself get on the elevator… with a cast I didn\'t have yet 🛗 #shorts',
  description: "Monday 8:02 AM I saw myself step into my building's elevator. Same hoodie, same backpack, left arm in a cast. 🛗\nThe doorman said nobody went up. That night I slipped on the garage stairs… broken left arm.\nTuesday the doors were closing again, and the guy inside had both arms fine. 👀\nA warning… or a swap? 👇 Part 2 coming.\n\n#r-shortz #glitchfiles #glitchinthematrix #creepy #scarystories #doppelganger #storytime #unexplained #animation #shorts #fyp",
  tags: 'r-shortz, glitchfiles, glitchinthematrix, creepy, scarystories, doppelganger, storytime, unexplained, animation, shorts, fyp',
};
export default ep;
