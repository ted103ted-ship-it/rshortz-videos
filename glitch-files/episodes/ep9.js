// GLITCH FILES · EP 9 — "No 4B"
// A "person erased from reality" story of the kind r/Glitch_in_the_Matrix is known for, retold in our own words; names and details are ours.
import * as THREE from 'three';
import { Char, box, cyl, mat, glow, canvasTex, redraw, speckle, rrect, seg, smooth, easeOut, lerp, clamp, rng, wp, rel, phone } from '../engine/lib.js';

function plate(label) { return (c, w, h) => { c.fillStyle = '#c9a24e'; c.fillRect(0, 0, w, h); c.strokeStyle = '#7a5a20'; c.lineWidth = 6; c.strokeRect(5, 5, w - 10, h - 10); c.fillStyle = '#2a1d0a'; c.font = '900 64px Georgia'; c.textAlign = 'center'; c.fillText(label, w / 2, h / 2 + 22); }; }
function photo(both) {
  return (c, w, h) => {
    c.fillStyle = '#111'; c.fillRect(0, 0, w, h);
    const y0 = 160, ph = 400; const gr = c.createLinearGradient(0, y0, 0, y0 + ph); gr.addColorStop(0, '#8cc8f0'); gr.addColorStop(.6, '#dff0d8'); gr.addColorStop(.61, '#6aa850'); gr.addColorStop(1, '#4f8a3c'); c.fillStyle = gr; c.fillRect(0, y0, w, ph);
    c.fillStyle = '#b54a3a'; c.fillRect(20, y0 + 120, 150, 110); c.fillStyle = '#e8e0cc'; c.fillRect(40, y0 + 150, 30, 40); // building
    c.fillStyle = '#333'; c.fillRect(250, y0 + 250, 70, 50); c.fillStyle = '#ff9a3a'; c.fillRect(254, y0 + 244, 62, 8); // grill
    const person = (x, top, skin, hair, beard) => { c.fillStyle = top; c.fillRect(x - 32, y0 + 220, 64, 100); c.fillStyle = skin; c.fillRect(x - 26, y0 + 160, 52, 54); c.fillStyle = hair; c.fillRect(x - 28, y0 + 152, 56, 16); if (beard) { c.fillStyle = beard; c.fillRect(x - 26, y0 + 196, 52, 18); } c.fillStyle = '#111'; c.fillRect(x - 14, y0 + 182, 6, 6); c.fillRect(x + 8, y0 + 182, 6, 6); c.fillRect(x - 10, y0 + 200, 20, 3); };
    person(140, '#3a6ea5', '#8a5a3c', '#1a120c');
    if (both) person(220, '#7a5a3a', '#efd0b8', '#d8d8d8', '#e0e0e0');
    c.fillStyle = '#fff'; c.beginPath(); c.ellipse(both ? 112 : 106, y0 + 250, 26, 8, 0, 0, 7); c.fill(); if (!both) { c.beginPath(); c.ellipse(176, y0 + 250, 26, 8, 0, 0, 7); c.fill(); }
    if (both) { c.fillStyle = '#fff'; c.beginPath(); c.ellipse(250, y0 + 250, 26, 8, 0, 0, 7); c.fill(); }
    c.fillStyle = '#fff'; c.font = '700 24px Inter'; c.textAlign = 'left'; c.fillText('Building BBQ', 24, 70); c.fillStyle = '#9aa0a8'; c.font = '500 18px Inter'; c.fillText('June 21 · 4:12 PM', 24, 100);
    c.fillStyle = '#9aa0a8'; c.font = '600 20px Inter'; c.textAlign = 'center'; c.fillText('♡      ⤴      🗑', w / 2, h - 60);
  };
}
function plan(c, w, h) {
  c.fillStyle = '#f3efe2'; c.fillRect(0, 0, w, h); c.strokeStyle = '#2a3a6a'; c.lineWidth = 4; c.strokeRect(20, 20, w - 40, h - 40);
  c.fillStyle = '#2a3a6a'; c.font = '800 26px Georgia'; c.textAlign = 'center'; c.fillText('FLOOR 4', w / 2, 60);
  c.fillRect(w / 2 - 6, 80, 12, h - 120);
  const L = ['4D', '4E', '4F'], R = ['4A', '4C', '4D'];
  c.font = '700 24px Georgia';
  ['4A', '4C', '4E'].forEach((t, i) => { c.strokeRect(w / 2 + 16, 90 + i * 100, 120, 86); c.fillText(t, w / 2 + 76, 142 + i * 100); });
  ['4D', '4F', '4G'].forEach((t, i) => { c.strokeRect(w / 2 - 136, 90 + i * 100, 120, 86); c.fillText(t, w / 2 - 76, 142 + i * 100); });
}

function buildHall() {
  const g = new THREE.Group(), ud = g.userData;
  const runner = canvasTex(128, 512, (c, w, h) => { c.fillStyle = '#5a1e24'; c.fillRect(0, 0, w, h); c.fillStyle = '#c9a24e'; c.fillRect(8, 0, 6, h); c.fillRect(w - 14, 0, 6, h); c.fillStyle = '#3e1418'; for (let y = 0; y < h; y += 64) { c.beginPath(); c.moveTo(w / 2, y + 8); c.lineTo(w - 30, y + 32); c.lineTo(w / 2, y + 56); c.lineTo(30, y + 32); c.fill(); } }, { repeat: [1, 6] });
  g.add(box(3, .1, 16, mat('#6b4a32', { rough: .6 }), 0, -.05, -3));
  g.add(box(1.6, .012, 15, mat('#fff', { map: runner, rough: 1, unique: true }), 0, .006, -3));
  const wallT = canvasTex(256, 256, speckle('#d9ccb0', ['#d2c4a6', '#e0d4ba'], 600, 7), { repeat: [6, 2] });
  const wallM = mat('#fff', { map: wallT, unique: true, rough: .9 }), wain = mat('#6e4a2f', { rough: .6 });
  for (const s of [-1, 1]) { g.add(box(.2, 2.9, 16, wallM, s * 1.3, 1.45, -3)); g.add(box(.06, .95, 16, wain, s * 1.18, .48, -3)); g.add(box(.08, .06, 16, '#4a3020', s * 1.17, .98, -3)); }
  g.add(box(3, .1, 16, '#efe8d8', 0, 2.92, -3, { cast: false }));
  g.add(box(3, 2.9, .2, wallM, 0, 1.45, 5));
  // window at the far end
  const win = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.5), new THREE.MeshStandardMaterial({ color: '#dfeeff', emissive: '#cfe4ff', emissiveIntensity: 1.1 })); win.position.set(0, 1.6, -10.88); g.add(win); ud.win = win;
  g.add(box(3, 2.9, .2, wallM, 0, 1.45, -11)); g.add(box(1.25, .08, .2, '#f4f0e6', 0, .82, -10.85)); g.add(box(.06, 1.5, .06, '#f4f0e6', 0, 1.6, -10.85)); g.add(box(1.1, .06, .06, '#f4f0e6', 0, 1.6, -10.85));
  // doors: right wall (x=+1.2) 4A, 4B, 4C ; left wall (x=-1.2) 4D, 4E, 4F
  ud.doors = {};
  const door = (label, side, z) => {
    const d = new THREE.Group(); d.position.set(side * 1.19, 0, z); d.rotation.y = side > 0 ? -Math.PI / 2 : Math.PI / 2; g.add(d);
    d.add(box(1.05, 2.25, .06, '#3a2416', 0, 1.13, 0)); d.add(box(.92, 2.12, .05, mat('#5a3a24', { rough: .5 }), 0, 1.08, .03));
    for (const y of [.6, 1.55]) d.add(box(.7, .7, .02, mat('#4e3220'), 0, y, .06));
    d.add(cyl(.035, .06, mat('#c9a24e', { metal: .9, rough: .3 }), .34, 1.05, .08).rotateX(Math.PI / 2));
    const pl = new THREE.Mesh(new THREE.PlaneGeometry(.22, .14), new THREE.MeshStandardMaterial({ map: canvasTex(160, 100, plate(label)), metalness: .5, roughness: .35 })); pl.position.set(0, 1.72, .065); d.add(pl);
    ud.doors[label] = d; return d;
  };
  door('4A', 1, .2); door('4B', 1, -3); door('4C', 1, -6.2); door('4D', -1, -1.4); door('4E', -1, -4.6); door('4F', -1, -7.8);
  // sconces
  ud.sconces = []; ud.lights = [];
  for (const [x, z] of [[1.19, -1.4], [1.19, -4.6], [-1.19, .2], [-1.19, -3.0], [-1.19, -6.2], [1.19, -7.8]]) {
    const s = new THREE.Mesh(new THREE.SphereGeometry(.1, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), glow('#ffe0a8', 1.1)); s.position.set(x - Math.sign(x) * .06, 2.0, z); s.rotation.x = Math.PI; g.add(s); ud.sconces.push(s);
    g.add(box(.04, .2, .04, '#c9a24e', x - Math.sign(x) * .02, 2.1, z));
    const l = new THREE.PointLight('#ffd9a0', 2.4, 5, 1.6); l.position.set(x - Math.sign(x) * .25, 2.05, z); g.add(l); ud.lights.push(l);
  }
  ud.hemi = new THREE.HemisphereLight('#fff2e0', '#4a3a2a', .45); g.add(ud.hemi);
  ud.setB = v => { ud.doors['4B'].visible = v; };
  ud.setNight = k => { ud.lights.forEach(l => l.intensity = lerp(2.0, .9, k)); ud.sconces.forEach(s => s.material.emissiveIntensity = lerp(1.1, .7, k)); ud.hemi.intensity = lerp(.45, .16, k); ud.win.material.emissive.set(k > .5 ? '#1a2a50' : '#cfe4ff'); ud.win.material.emissiveIntensity = lerp(1.1, .6, k); };
  return g;
}

function buildOffice() {
  const g = new THREE.Group(), ud = g.userData;
  g.add(box(6, .1, 6, mat('#7a5a3c', { rough: .7 }), 0, -.05, 0));
  const wallM = mat('#b9c4b0', { rough: .9 });
  g.add(box(6, 3, .2, wallM, 0, 1.5, -2.5)); g.add(box(.2, 3, 6, wallM, -2.6, 1.5, 0)); g.add(box(.2, 3, 6, wallM, 2.6, 1.5, 0));
  g.add(box(6, .1, 6, '#e8e4d8', 0, 3, 0, { cast: false }));
  const win = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.2), new THREE.MeshStandardMaterial({ color: '#dfeeff', emissive: '#d8ecff', emissiveIntensity: 1.1 })); win.position.set(-2.48, 1.7, -.6); win.rotation.y = Math.PI / 2; g.add(win);
  // desk with lamp, papers
  g.add(box(1.8, .08, .9, mat('#5a3a24', { rough: .5 }), 0, .78, -1.2)); g.add(box(1.7, .74, .8, mat('#4e3220'), 0, .37, -1.2));
  g.add(cyl(.08, .03, '#2a4a2a', .6, .835, -1.3)); g.add(box(.03, .35, .03, '#2a4a2a', .6, 1.0, -1.3)); const shade = new THREE.Mesh(new THREE.ConeGeometry(.16, .16, 14, 1, true), mat('#2a6a3a', { double: true })); shade.position.set(.6, 1.2, -1.3); g.add(shade);
  const ll = new THREE.PointLight('#ffd9a0', 2.5, 4, 1.8); ll.position.set(.6, 1.1, -1.2); g.add(ll);
  g.add(box(.3, .01, .4, '#f4f4ee', -.3, .825, -1.0).rotateY(.2)); g.add(box(.25, .01, .33, '#f0efe6', -.55, .83, -1.15).rotateY(-.3));
  // key board + file cabinets
  g.add(box(1.0, .7, .05, mat('#8a6a44'), 1.4, 1.7, -2.38));
  for (let i = 0; i < 12; i++) g.add(box(.03, .08, .02, '#c9a24e', 1.0 + (i % 6) * .16, 1.85 - Math.floor(i / 6) * .25, -2.34));
  for (const x of [-1.9, -1.4]) { g.add(box(.48, 1.3, .6, '#6a7078', x, .65, -2.1)); for (let k = 0; k < 3; k++) g.add(box(.2, .03, .02, '#ccc', x, .3 + k * .4, -1.79)); }
  // framed floor plan
  ud.planT = canvasTex(400, 420, plan);
  g.add(box(.9, .95, .04, '#2a1d12', -.6, 1.95, -2.38));
  const pm = new THREE.Mesh(new THREE.PlaneGeometry(.8, .84), new THREE.MeshStandardMaterial({ map: ud.planT, roughness: .8 })); pm.position.set(-.6, 1.95, -2.355); g.add(pm);
  // chairs
  g.add(box(.5, .08, .5, '#3a2a20', 0, .48, -1.95)); g.add(box(.5, .6, .06, '#3a2a20', 0, .8, -2.2));
  g.add(new THREE.HemisphereLight('#fff6e8', '#5a4a3a', .5));
  const sun = new THREE.DirectionalLight('#fff2dc', 1.1); sun.position.set(-5, 4, 1); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -4, right: 4, top: 4, bottom: -4, near: 1, far: 15 }); g.add(sun); g.add(sun.target);
  const fill = new THREE.PointLight('#ffe8cc', 2, 6, 1.6); fill.position.set(.5, 2.4, 1.2); g.add(fill);
  return g;
}

const ep = {
  key: 'ep9', brand: 'GLITCH FILES', tag: 'GLITCH FILES · EP 9', title: 'NO 4B', tint: [1.02, 1, .98],
  speakers: { kai: { name: 'KAI', role: 'NARRATION', hi: '#9fd0ff' }, walt: { name: 'WALT', role: '4B', hi: '#ffcf5a', color: '#ffcf5a' }, pru: { name: 'MRS. PRUITT', role: 'LANDLORD', hi: '#ff9fc0', color: '#ff9fc0' } },
  init(E) {
    E.sets.hall = buildHall(); E.sets.office = buildOffice();
    const C = E.cast;
    C.kai = new Char({ name: 'kai', skin: '#8a5a3c', hair: '#1a120c', hairStyle: 'curly', top: '#3a6ea5', pants: '#2b2f3c' });
    C.walt = new Char({ name: 'walt', skin: '#efd0b8', hair: '#d8d8d8', hairStyle: 'bald', top: '#7a5a3a', pants: '#4a4a50', beard: '#e0e0e0', glasses: true });
    C.pru = new Char({ name: 'pru', skin: '#e6c2a4', hair: '#a8a8a8', hairStyle: 'bun', top: '#8a3a5a', pants: '#3a3040', glasses: true, blush: true });
    const P = E.props;
    const keys = P.keys = new THREE.Group(); E.scene.add(keys);
    keys.add(new THREE.Mesh(new THREE.TorusGeometry(.06, .007, 6, 20), mat('#c0c4c8', { metal: 1, rough: .25 })));
    for (let i = 0; i < 9; i++) { const k = box(.016, .08, .004, mat(i % 3 ? '#c9a24e' : '#c0c4c8', { metal: 1, rough: .3 }), 0, 0, 0); const a = i / 9 * Math.PI * 2; k.position.set(Math.cos(a) * .07, Math.sin(a) * .07 - .04, 0); k.rotation.z = a + Math.PI / 2; keys.add(k); }
    P.phone = phone(photo(true)); P.phone.userData.screen.material.emissiveIntensity = .7;
    P.setPhoto = both => { if (P.photoK === both) return; P.photoK = both; redraw(P.phone.userData.tex, photo(both)); };
  },
};

// ---------- staging ----------
const H = S => S.set.userData;
const walt = (S, o = {}) => { const ch = S.c.walt; ch.pose({ x: .62, z: -3, ry: Math.PI / 2, t: S.t, armR: [-1.35, .15], armL: [-.2, .05], expr: 'happy', ...o }); const k = S.p.keys; if (k.parent !== ch.handR) ch.hold(k); k.visible = true; k.position.set(0, -.1, .05); k.rotation.set(Math.sin(S.t * 9) * .3, 0, Math.sin(S.t * 7) * .2); };
const kai = (S, o = {}) => S.c.kai.pose({ x: -.55, z: -1.75, ry: Math.PI / 2 + .9, t: S.t, expr: 'neutral', ...o });
const holdPhone = S => { const ph = S.p.phone, ch = S.c.kai; if (ph.parent !== ch.handR) ch.hold(ph); ph.visible = true; ph.position.set(-.02, -.06, .08); ph.rotation.set(1.45, 0, 0); };
const day = S => { H(S).setNight(0); };

ep.beats = [
  { spk: 'kai', text: 'For two years, I said good morning to the man who lived in 4B, right across the hall from me. Yesterday, there was no 4B.', hold: .2,
    shots: [
      { set: 'hall', w: 1.2, amb: 'station', act: (S, u) => { day(S); H(S).setB(true); walt(S, { ry: Math.PI / 2 }); kai(S, { x: lerp(-.9, -.55, u), z: lerp(-1.4, -1.75, u), walk: u < .7 ? S.t : null }); S.p.phone.visible = false; },
        cam: { p: [.1, 1.75, -9.4], p2: [.05, 1.7, -8.0], l: [0, 1.25, 2], fov: 40, ap: .0015 }, fx: { fadeIn: .4 }, sfx: [[.2, 'coin', .35], [.4, 'coin', .3]] },
      { set: 'hall', w: 1, act: (S) => { day(S); H(S).setB(false); kai(S, { expr: 'shocked', ry: Math.PI / 2 + .3 }); S.p.keys.visible = false; },
        cam: { p: [.1, 1.7, -8.0], p2: [.05, 1.68, -7.4], l: [0, 1.25, 2], fov: 40, ap: .0015 }, fx: { glitch: [[0, .25, 1]] }, sfx: [[0, 'glitch', .6]] },
    ] },
  { spk: 'kai', text: "His name was Walt. Retired, cardigan, always humming something. Every morning, he'd be locking his door with this huge ring of keys.", flag: 'MONDAY · 7:30 AM',
    shots: [
      { set: 'hall', w: 1, act: (S) => { day(S); H(S).setB(true); walt(S, { head: [0, .15] }); },
        cam: { p: [-.35, 1.9, -.7], p2: [-.15, 1.85, -1.3], l: [.7, 1.5, -3], fov: 34, ap: .004 } },
      { set: 'hall', w: 1, act: (S) => { day(S); H(S).setB(true); walt(S, { head: [0, .35] }); },
        cam: { p: S => rel(S.p.keys, S.c.walt, -.55, .15, -.15), p2: S => rel(S.p.keys, S.c.walt, -.42, .12, -.12), l: S => wp(S.p.keys), fov: 34, ap: .009 }, sfx: [[.1, 'coin', .5], [.35, 'coin', .45], [.6, 'coin', .5]] },
    ] },
  { spk: 'kai', text: 'He would turn around, smile, and say the exact same thing, every single day.',
    shots: [{ set: 'hall', w: 1, act: (S, u) => { day(S); H(S).setB(true); walt(S, { ry: lerp(Math.PI / 2, -.95, smooth(seg(u, .1, .6))), armR: [-.6, .1] }); kai(S); },
      cam: { p: [-.3, 1.75, 1.6], p2: [-.15, 1.7, 1.0], l: [.3, 1.4, -2.7], fov: 38, ap: .003 } }] },
  { spk: 'walt', text: "\"Mornin', neighbor. Don't let 'em rush you.\"",
    shots: [{ set: 'hall', w: 1, act: (S) => { day(S); H(S).setB(true); walt(S, { ry: -.95, armR: [-.6, .1], expr: 'happy', head: [0, .05] }); },
      cam: { p: S => rel(S.c.walt.head, S.c.walt, .3, .05, 2.3), p2: S => rel(S.c.walt.head, S.c.walt, .2, .08, 1.85), l: S => wp(S.c.walt.head, 0, .22, 0), fov: 34, ap: .005 } }] },
  { spk: 'kai', text: 'Yesterday, I stepped into the hall, and his door was gone. Not boarded up. Gone. Just wall.', flag: 'THURSDAY · 7:30 AM', flagColor: '#ff5a6e',
    shots: [
      { set: 'hall', w: 1, act: (S, u) => { day(S); H(S).setB(false); S.p.keys.visible = false; kai(S, { x: lerp(-1.0, -.4, u), z: lerp(-1.4, -1.9, u), ry: lerp(Math.PI / 2, Math.PI / 2 + .6, u), walk: u < .6 ? S.t : null, expr: u > .6 ? 'shocked' : 'neutral' }); },
        cam: { p: [.55, 1.75, -5.6], p2: [.45, 1.7, -5.0], l: [-.6, 1.35, -1.2], fov: 38, ap: .003 } },
      { set: 'hall', w: 1, act: (S) => { day(S); H(S).setB(false); },
        cam: { p: [-.75, 1.6, -1.6], p2: [-.6, 1.58, -2.1], l: [1.2, 1.3, -3], fov: 38, ap: .004 }, fx: { glitch: [[.55, .25, .9]] }, sfx: [[.55, 'sting', .6]] },
    ] },
  { spk: 'kai', text: '4A. Then 4C. Same paint. Same sconce. Like there had never been a door.',
    shots: [
      { set: 'hall', w: 1.2, act: (S) => { day(S); H(S).setB(false); },
        cam: { p: [-.6, 1.6, 1.4], p2: [-.6, 1.6, -5.8], l: [1.2, 1.35, -.2], l2: [1.2, 1.35, -7.4], fov: 40, ap: .003, ease: 'io' } },
      { set: 'hall', w: 1, act: (S) => { day(S); H(S).setB(false); kai(S, { x: .5, z: -3, ry: Math.PI / 2, armR: [-1.55, -.15], armL: [-.2, 0], expr: 'scared', head: [0, .1] }); },
        cam: { p: [-.4, 1.7, -4.7], p2: [-.3, 1.65, -4.25], l: [.9, 1.35, -3.0], fov: 38, ap: .004 }, sfx: [[.3, 'step', .3]] },
    ] },
  { spk: 'kai', text: 'I went straight downstairs and knocked on the landlord\'s office door.',
    shots: [{ set: 'office', w: 1, amb: 'shop', act: (S, u) => { S.c.pru.pose({ x: 0, z: -1.95, ry: 0, sit: true, seatH: .5, t: S.t, armL: [-1.1, .1], armR: [-1.1, -.1], head: [0, .3], expr: 'neutral' }); S.c.kai.pose({ x: lerp(1.6, .5, u), z: lerp(1.8, .1, u), ry: Math.PI + .5, walk: u < .85 ? S.t : null, t: S.t, expr: 'worried' }); S.p.keys.visible = false; S.p.phone.visible = false; },
      cam: { p: [-1.9, 2.1, 2.2], p2: [-1.6, 2.0, 1.7], l: [.3, 1.1, -1.2], fov: 40, ap: .002 } }] },
  { spk: 'pru', text: '"Hon, there\'s never been a 4B. The numbers just skip it."',
    shots: [
      { set: 'office', w: 1.1, act: (S) => { S.c.pru.pose({ x: 0, z: -1.95, ry: 0, sit: true, seatH: .5, t: S.t, armL: [-1.1, .1], armR: [-.9, -.3], head: [.15, -.05], expr: 'neutral' }); },
        cam: { p: S => rel(S.c.pru.head, S.c.pru, -.3, .05, 2.3), p2: S => rel(S.c.pru.head, S.c.pru, -.22, .08, 1.85), l: S => wp(S.c.pru.head, 0, .22, 0), fov: 34, ap: .005 } },
      { set: 'office', w: 1, act: () => {},
        cam: { p: [-.6, 1.95, -.9], p2: [-.6, 1.95, -1.25], l: [-.6, 1.95, -2.36], fov: 36, ap: .004 }, fx: { glitch: [[.7, .2, .6]] } },
    ] },
  { spk: 'kai', text: 'I showed her a photo on my phone. Walt and me, at the building barbecue. It was just me. Holding two plates.',
    shots: [
      { set: 'office', w: 1.3, act: (S, u) => { S.p.setPhoto(u < .55); S.c.kai.pose({ x: .5, z: .1, ry: Math.PI + .5, t: S.t, armR: [-1.25, .35], head: [0, .45], expr: u < .55 ? 'neutral' : 'shocked' }); holdPhone(S); },
        cam: { p: S => rel(S.p.phone, S.c.kai, .1, .4, .48), p2: S => rel(S.p.phone, S.c.kai, .05, .32, .36), l: S => wp(S.p.phone), fov: 32, ap: .008 }, fx: { glitch: [[.55, .3, 1.1]] }, sfx: [[.55, 'glitch', .7]] },
      { set: 'office', w: 1, act: (S) => { S.p.setPhoto(false); S.c.kai.pose({ x: .5, z: .1, ry: Math.PI + .5, t: S.t, armR: [-1.25, .35], head: [0, .2], expr: 'shocked' }); holdPhone(S); S.c.pru.pose({ x: 0, z: -1.95, ry: 0, sit: true, seatH: .5, t: S.t, armL: [-1.1, .1], armR: [-1.1, -.1], head: [.15, .1], expr: 'worried' }); },
        cam: { p: S => rel(S.c.kai.head, S.c.kai, .4, .05, 2.4), p2: S => rel(S.c.kai.head, S.c.kai, .3, .08, 1.9), l: S => wp(S.c.kai.head, 0, .2, 0), fov: 36, ap: .005 } },
    ] },
  { spk: 'kai', text: 'Last night, at three in the morning, I woke up to a sound I knew. Keys. A big ring of keys, jingling, slow.', flag: 'THURSDAY · 3:04 AM', flagColor: '#7f9cff',
    shots: [
      { set: 'hall', w: 1.1, amb: 'station', act: (S) => { H(S).setNight(1); H(S).setB(false); S.p.keys.visible = false; S.p.phone.visible = false; },
        cam: { p: [-.55, 1.6, -.2], p2: [-.3, 1.55, -1.6], l: [1.2, 1.3, -3], fov: 40, ap: .003 }, fx: { tint: [.85, .92, 1.15], fadeIn: .4 }, sfx: [[.3, 'coin', .4], [.45, 'coin', .45], [.6, 'coin', .5], [.75, 'coin', .45]] },
      { set: 'hall', w: 1, act: (S) => { H(S).setNight(1); H(S).setB(false); kai(S, { x: -.85, z: -1.45, ry: Math.PI / 2 + .5, expr: 'scared', head: [-.1, .05] }); },
        cam: { p: S => rel(S.c.kai.head, S.c.kai, .3, .05, 2.2), p2: S => rel(S.c.kai.head, S.c.kai, .2, .08, 1.8), l: S => wp(S.c.kai.head, 0, .2, 0), fov: 36, ap: .005 }, fx: { tint: [.85, .92, 1.15] }, sfx: [[.4, 'coin', .5]] },
    ] },
  { spk: 'kai', text: 'From inside the wall.', hold: 1.4, tail: .6,
    shots: [{ set: 'hall', w: 1, act: (S, u) => { H(S).setNight(1); const f = u > .5 && u < .58 || u > .7 && u < .74; H(S).setB(f); },
      cam: { p: [.1, 1.55, -2.6], p2: [.45, 1.5, -2.85], l: [1.2, 1.4, -3], fov: 34, ap: .006 }, fx: { tint: [.85, .92, 1.15], glitch: [[.5, .1, 1.3], [.7, .05, 1]], hum: 1 }, sfx: [[.1, 'coin', .6], [.5, 'hit', 1]] }] },
];
ep.end = { l1: 'ERASED...', l3: 'OR NEVER THERE?', cta: 'Follow for Part 2 ↓', dur: 3.6 };
ep.upload = {
  title: 'My neighbor\'s apartment disappeared… door and all 🚪❓ #shorts',
  description: "For two years I said good morning to Walt in 4B. Then one morning there was no 4B. No door. Just wall. 🚪\nThe landlord says the numbers always skipped it. In my BBQ photo, I'm alone… holding two plates.\nLast night at 3 AM I heard his keys jingling. From inside the wall. 👇 Part 2 coming.\n\n#r-shortz #glitchfiles #glitchinthematrix #creepy #scarystories #mandelaeffect #apartment #storytime #unexplained #animation #shorts #fyp",
  tags: 'r-shortz, glitchfiles, glitchinthematrix, creepy, scarystories, mandelaeffect, apartment, storytime, unexplained, animation, shorts, fyp',
};
export default ep;
