// GLITCH FILES · EP 4 — "The Last Diner"
// A "disappearing place" story of the kind r/Glitch_in_the_Matrix is known for, retold in our own words;
// names, places and details are ours.
import * as THREE from 'three';
import { Char, box, cyl, mat, glow, canvasTex, redraw, speckle, rrect, seg, smooth, easeOut, lerp, clamp, rng, tree, wp, rel, scrawl } from '../engine/lib.js';
import { buildGas, car } from './ep3.js';

function guestCheck(c, w, h) {
  c.fillStyle = '#d9ecd3'; c.fillRect(0, 0, w, h);
  c.strokeStyle = '#7fb08a'; c.lineWidth = 2; for (let y = 120; y < h - 40; y += 38) { c.beginPath(); c.moveTo(16, y); c.lineTo(w - 16, y); c.stroke(); }
  c.fillStyle = '#2f6b45'; c.font = '900 30px Georgia'; c.textAlign = 'center'; c.fillText("ROSIE'S", w / 2, 44); c.font = '700 15px Georgia'; c.fillText('GUEST CHECK  No. 0412', w / 2, 70);
  c.textAlign = 'left'; c.fillStyle = '#2f6b45'; c.font = '700 16px Georgia'; c.fillText('DATE', 20, 104);
  scrawl(c, '6/12/98', 80, 106, 26, '#1d2c6e', 7);
  [['2 burgers', '2.40'], ['2 shakes', '1.70']].forEach(([a, b], i) => { scrawl(c, a, 24, 150 + i * 38, 24, '#1d2c6e', 10 + i); scrawl(c, b, w - 92, 150 + i * 38, 24, '#1d2c6e', 20 + i); });
  c.fillStyle = '#2f6b45'; c.font = '800 18px Georgia'; c.fillText('TOTAL', 24, 266); scrawl(c, '$4.10', w - 110, 268, 30, '#1d2c6e', 33);
  scrawl(c, 'thanks hon!', 40, 330, 26, '#1d2c6e', 44);
}

export function buildDiner() {
  const g = new THREE.Group(), ud = g.userData;
  const floorT = canvasTex(256, 256, (c, w, h) => { for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { c.fillStyle = (x + y) % 2 ? '#111' : '#eee9dc'; c.fillRect(x * 32, y * 32, 32, 32); } }, { repeat: [5, 4] });
  g.add(box(11, .1, 8, mat('#fff', { map: floorT, rough: .4, unique: true }), 0, -.05, -.5));
  const teal = mat('#2aa5a0', { rough: .5 }), cream = mat('#f1e6cf'), chrome = mat('#e8ecf0', { metal: 1, rough: .15 }), red = mat('#c8202f', { rough: .45 });
  // walls: lower teal, chrome strip, upper cream (back z=-4.4, sides x=±5.4)
  g.add(box(11, 1.1, .2, teal, 0, .55, -4.4)); g.add(box(11, .08, .22, chrome, 0, 1.12, -4.4)); g.add(box(11, 2.3, .2, cream, 0, 2.3, -4.4));
  for (const s of [-1, 1]) { g.add(box(.2, 1.1, 8, teal, s * 5.4, .55, -.5)); g.add(box(.22, .08, 8, chrome, s * 5.4, 1.12, -.5)); g.add(box(.2, 2.3, 8, cream, s * 5.4, 2.3, -.5)); }
  g.add(box(11, .15, 8, '#e9e2d0', 0, 3.45, -.5, { cast: false }));
  // front window wall z=3.4 with big windows to the night
  g.add(box(11, .9, .2, teal, 0, .45, 3.4)); g.add(box(11, .5, .2, cream, 0, 3.15, 3.4));
  for (let x = -5.4; x <= 5.4; x += 2.7) g.add(box(.14, 2.1, .2, chrome, x, 1.95, 3.4));
  ud.nightT = canvasTex(512, 256, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#05060f'); gr.addColorStop(1, '#141a33'); c.fillStyle = gr; c.fillRect(0, 0, w, h); const r = rng(3); for (let i = 0; i < 60; i++) { c.fillStyle = `rgba(255,255,255,${r() * .7})`; c.fillRect(r() * w, r() * h * .5, 2, 2); } c.fillStyle = '#ff3b6b'; c.shadowColor = '#ff3b6b'; c.shadowBlur = 18; c.font = '900 56px Georgia'; c.save(); c.scale(-1, 1); c.fillText("ROSIE'S", -330, 120); c.restore(); c.shadowBlur = 0; c.fillStyle = '#0a0d18'; c.fillRect(0, h * .7, w, h * .3); });
  const out = new THREE.Mesh(new THREE.PlaneGeometry(14, 4), new THREE.MeshStandardMaterial({ map: ud.nightT, emissive: '#fff', emissiveMap: ud.nightT, emissiveIntensity: .9 })); out.position.set(0, 1.9, 5); out.rotation.y = Math.PI; g.add(out);
  // counter along back
  g.add(box(6.5, 1.0, .7, red, -1, .5, -2.4)); g.add(box(6.7, .07, .85, mat('#f2f2f2', { rough: .3 }), -1, 1.03, -2.4)); g.add(box(6.6, .06, .72, chrome, -1, .95, -2.4));
  ud.stools = [];
  for (let x = -3.8; x <= 1.8; x += 1.1) { g.add(cyl(.05, .65, chrome, x, .33, -1.6)); g.add(cyl(.24, .1, red, x, .7, -1.6, 16)); }
  // pass-through window + kitchen glow
  g.add(box(2.4, .9, .1, glow('#ffd59a', .9), -1, 2.0, -4.28, { cast: false }));
  g.add(box(2.6, .08, .3, chrome, -1, 1.53, -4.2));
  // pie case + coffee urn on counter
  const pc = new THREE.Mesh(new THREE.CylinderGeometry(.3, .3, .35, 16), new THREE.MeshStandardMaterial({ color: '#cfe8ff', transparent: true, opacity: .3, roughness: .05 })); pc.position.set(1.2, 1.24, -2.4); g.add(pc);
  g.add(cyl(.22, .06, mat('#d8a050'), 1.2, 1.1, -2.4, 16));
  g.add(cyl(.14, .55, chrome, -3.6, 1.33, -2.5, 14));
  // booths along the window: table at z=1.75, benches at z=1.05 (faces +z) and z=2.45 (faces -z)
  for (const x of [-3, 0, 3]) {
    g.add(box(1.4, .06, .9, mat('#f4f0e6', { rough: .3 }), x, .95, 1.75)); g.add(box(1.42, .05, .92, chrome, x, .91, 1.75)); g.add(cyl(.06, .9, chrome, x, .45, 1.75));
    for (const [z, back] of [[1.0, .72], [2.5, 2.78]]) { g.add(box(1.4, .14, .55, red, x, .52, z)); g.add(box(1.4, .38, .53, mat('#8e1b24'), x, .22, z)); g.add(box(1.4, .85, .14, red, x, .95, back)); }
    g.add(box(.18, .22, .12, chrome, x - .5, 1.07, 1.95)); // napkin holder
  }
  // jukebox
  const jb = new THREE.Group(); jb.position.set(4.6, 0, -1.6); jb.rotation.y = -Math.PI / 2; g.add(jb);
  jb.add(box(1.1, 1.5, .6, mat('#6b3a1c', { rough: .4 }), 0, .75, 0));
  const arch = new THREE.Mesh(new THREE.CylinderGeometry(.55, .55, .6, 20, 1, false, -Math.PI / 2, Math.PI), mat('#6b3a1c')); arch.rotation.x = Math.PI / 2; arch.rotation.z = Math.PI / 2; arch.position.set(0, 1.5, 0); jb.add(arch);
  ud.jbLights = []; ['#ff3b6b', '#ffcf3a', '#3bd6ff', '#9dff7a'].forEach((col, i) => { const l = box(.08, 1.3, .05, glow(col, 2.4), -.45 + i * .3, .85, .31, { cast: false }); jb.add(l); ud.jbLights.push(l); });
  const jl = new THREE.PointLight('#ff6aa0', 3, 4, 1.6); jl.position.set(4.0, 1.2, -1.6); g.add(jl);
  // wall neon + clock
  const nT = canvasTex(512, 128, (c, w, h) => { c.fillStyle = '#000'; c.fillRect(0, 0, w, h); c.font = 'italic 900 84px Georgia'; c.textAlign = 'center'; c.fillStyle = '#ff4f7a'; c.shadowColor = '#ff4f7a'; c.shadowBlur = 20; c.fillText("Rosie's", w / 2, 92); });
  const neon = new THREE.Mesh(new THREE.PlaneGeometry(2.4, .6), new THREE.MeshStandardMaterial({ map: nT, emissive: '#fff', emissiveMap: nT, emissiveIntensity: 2.2, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })); neon.position.set(2.6, 2.75, -4.28); g.add(neon);
  // pendant globes
  for (const x of [-3, 0, 3]) { const b = new THREE.Mesh(new THREE.SphereGeometry(.18, 14, 10), glow('#fff1d0', 2.2)); b.position.set(x, 2.7, 1.75); g.add(b); g.add(box(.02, .7, .02, '#222', x, 3.1, 1.75, { cast: false })); const l = new THREE.PointLight('#ffd9a8', 2.4, 5, 2); l.position.set(x, 2.5, 1.75); g.add(l); }
  for (const x of [-3, 1]) { const b = new THREE.Mesh(new THREE.SphereGeometry(.18, 14, 10), glow('#fff1d0', 2.2)); b.position.set(x, 2.7, -2.4); g.add(b); const l = new THREE.PointLight('#ffd9a8', 2.2, 5, 2); l.position.set(x, 2.5, -2.4); g.add(l); }
  g.add(new THREE.HemisphereLight('#ffe0c0', '#302030', .35));
  const key = new THREE.DirectionalLight('#fff0dc', .6); key.position.set(2, 7, 4); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); Object.assign(key.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: 1, far: 16 }); key.shadow.bias = -.0008; g.add(key); g.add(key.target);
  ud.update = t => ud.jbLights.forEach((l, i) => l.material.emissiveIntensity = 1.6 + Math.sin(t * 3 + i * 1.7) * .9);
  return g;
}

function buildLot() {
  const g = new THREE.Group(), ud = g.userData;
  const asph = canvasTex(256, 256, speckle('#2f3034', ['#28292d', '#3a3b40'], 2500, 15), { repeat: [14, 14] });
  g.add(box(70, .1, 70, mat('#fff', { map: asph, rough: .9, unique: true }), 0, -.05, 0, { cast: false }));
  const road = canvasTex(256, 256, (c, w, h) => { speckle('#26272b', ['#202125', '#303136'], 1500, 2)(c, w, h); c.fillStyle = '#e8c12e'; c.fillRect(w / 2 - 6, 0, 5, h); c.fillRect(w / 2 + 2, 0, 5, h); }, { repeat: [1, 12] });
  const rd = box(7, .02, 80, mat('#fff', { map: road, unique: true }), 0, .01, 0, { cast: false }); rd.rotation.y = Math.PI / 2; rd.position.set(0, .01, 9); g.add(rd);
  // night sky
  const nightSky = ud.nightSky = new THREE.Mesh(new THREE.SphereGeometry(100, 20, 12), new THREE.MeshBasicMaterial({ map: canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#05060f'; c.fillRect(0, 0, w, h); const r = rng(8); for (let i = 0; i < 300; i++) { c.fillStyle = `rgba(255,255,255,${r()})`; c.fillRect(r() * w, r() * h * .55, 1, 1); } }), side: THREE.BackSide, fog: false }));
  g.add(nightSky);
  const daySky = ud.daySky = new THREE.Mesh(new THREE.SphereGeometry(99, 20, 12), new THREE.MeshBasicMaterial({ map: canvasTex(32, 256, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#5d6b80'); gr.addColorStop(.6, '#a9a59a'); gr.addColorStop(1, '#c8b89a'); c.fillStyle = gr; c.fillRect(0, 0, w, h); }), side: THREE.BackSide, fog: false }));
  g.add(daySky);
  const r = rng(12);
  for (let i = 0; i < 30; i++) { const t = tree(3 + r() * 3, '#1d3326'); t.position.set((r() - .5) * 60, 0, -14 - r() * 20); g.add(t); }
  // the diner (night only)
  const d = ud.diner = new THREE.Group(); g.add(d);
  d.add(box(12, 3.4, 7, mat('#dfe5e8', { metal: .6, rough: .3 }), 0, 1.7, -4));
  d.add(box(12.1, .3, 7.1, mat('#2aa5a0'), 0, 1.0, -4)); d.add(box(12.1, .25, 7.1, mat('#c8202f'), 0, 3.3, -4));
  for (let x = -4.5; x <= 4.5; x += 2.2) d.add(box(1.8, 1.3, .05, glow('#ffe2b0', 1.5), x, 1.9, -.47, { cast: false }));
  d.add(box(1.2, 2.3, .06, glow('#ffd59a', .8), 5.2, 1.15, -.47, { cast: false }));
  const sT = canvasTex(512, 256, (c, w, h) => { c.fillStyle = '#0a0a10'; c.fillRect(0, 0, w, h); c.strokeStyle = '#3bd6ff'; c.lineWidth = 8; c.shadowColor = '#3bd6ff'; c.shadowBlur = 18; c.strokeRect(14, 14, w - 28, h - 28); c.font = 'italic 900 110px Georgia'; c.textAlign = 'center'; c.fillStyle = '#ff4f7a'; c.shadowColor = '#ff4f7a'; c.fillText("Rosie's", w / 2, 130); c.font = '900 40px Inter'; c.fillStyle = '#ffcf3a'; c.shadowColor = '#ffcf3a'; c.fillText('OPEN ALL NIGHT', w / 2, 205); });
  const sign = ud.sign = new THREE.Mesh(new THREE.BoxGeometry(4, 2, .3), new THREE.MeshStandardMaterial({ map: sT, emissive: '#fff', emissiveMap: sT, emissiveIntensity: 1.6 })); sign.position.set(-7.5, 6.2, 2.5); d.add(sign);
  const nl = new THREE.PointLight('#ff5a8a', 14, 16, 1.5); nl.position.set(-7.5, 5, 3.5); d.add(nl);
  const wl = new THREE.PointLight('#ffd9a8', 10, 12, 1.6); wl.position.set(0, 2, 1.5); d.add(wl);
  // the pole stays (bare and rusty by day)
  g.add(box(.3, 5.2, .3, '#6a6a70', -7.5, 2.6, 2.5));
  // empty lot (day only)
  const lot = ud.lot = new THREE.Group(); g.add(lot);
  const slabT = canvasTex(512, 512, (c, w, h) => { speckle('#8c8a84', ['#7a7871', '#9b9992', '#6e6c66'], 4000, 5)(c, w, h); c.strokeStyle = '#3b3a37'; c.lineWidth = 3; const rr = rng(6); for (let i = 0; i < 14; i++) { c.beginPath(); let x = rr() * w, y = rr() * h; c.moveTo(x, y); for (let k = 0; k < 6; k++) { x += (rr() - .5) * 120; y += (rr() - .5) * 120; c.lineTo(x, y); } c.stroke(); } });
  lot.add(box(12, .15, 7, mat('#fff', { map: slabT, rough: 1, unique: true }), 0, .07, -4));
  const weedM = [mat('#5b6e34'), mat('#6f7d3c'), mat('#4a5a2c')];
  for (let i = 0; i < 160; i++) { const x = (r() - .5) * 16, z = -9 + r() * 10; const h = .2 + r() * .7; lot.add(box(.08 + r() * .1, h, .08, weedM[i % 3], x, h / 2, z, { cast: false })); }
  lot.add(box(.6, .15, 1.2, '#5a4030', 3, .1, -2)); lot.add(box(1.4, .08, .3, '#4a3a30', -2, .05, -5).rotateY(.6));
  lot.add(box(2, 1.4, .05, mat('#e8e2d0'), -7.5, 5.3, 2.66)); // blank faded sign panel
  // car
  ud.car = car('#4b5d8a', 'nightcar'); ud.car.position.set(3.5, 0, 4.2); ud.car.rotation.y = Math.PI / 2; g.add(ud.car);
  ud.moon = new THREE.HemisphereLight('#6f7fc0', '#151020', .3); g.add(ud.moon);
  ud.dayL = new THREE.HemisphereLight('#c8cbd2', '#6b6050', 1.1); g.add(ud.dayL);
  ud.sun = new THREE.DirectionalLight('#fff2dc', 1.2); ud.sun.position.set(8, 12, 10); ud.sun.castShadow = true; ud.sun.shadow.mapSize.set(1024, 1024); Object.assign(ud.sun.shadow.camera, { left: -12, right: 12, top: 10, bottom: -10, near: 1, far: 40 }); g.add(ud.sun);
  ud.setMode = m => { const night = m === 'night'; d.visible = night; nightSky.visible = night; ud.moon.visible = night; lot.visible = !night; daySky.visible = !night; ud.dayL.visible = !night; ud.sun.visible = !night; };
  ud.update = t => { sign.material.emissiveIntensity = 1.6 * (((t * 7) | 0) % 23 === 0 ? .3 : 1); };
  ud.setMode('night');
  return g;
}

const ep = {
  key: 'ep4', brand: 'GLITCH FILES', tag: 'GLITCH FILES · EP 4', title: 'THE LAST DINER', tint: [1.03, 1, .97],
  speakers: { nora: { name: 'NORA', role: 'NARRATION', hi: '#a9b8ff' } },
  init(E) {
    E.sets.diner = buildDiner(); E.sets.lot = buildLot(); E.sets.gas = buildGas();
    const C = E.cast;
    C.nora = new Char({ name: 'nora', skin: '#e6b893', hair: '#6b3a22', hairStyle: 'long', top: '#3f6fa8', pants: '#2a2c36', blush: true });
    C.ben = new Char({ name: 'ben', skin: '#b07a52', hair: '#1a1410', hairStyle: 'short', top: '#7a5a3a', pants: '#2d3440', beard: '#2a1d15' });
    C.wait = new Char({ name: 'wait', skin: '#f0d2b8', hair: '#c0452a', hairStyle: 'bun', top: '#f08cad', pants: '#f08cad', apron: '#ffffff', shoes: '#f4f4f4', blush: true });
    C.cook = new Char({ name: 'cook', skin: '#8a5a3a', hair: '#ffffff', hairStyle: 'cap', cap: '#ffffff', top: '#ffffff', pants: '#333' });
    C.att = new Char({ name: 'att', skin: '#d9a888', hair: '#9a9a9a', hairStyle: 'cap', cap: '#1f4f8f', top: '#1f4f8f', pants: '#3a3a40', beard: '#a8a8a8' });
    const P = E.props;
    P.checkTex = canvasTex(320, 400, guestCheck);
    P.check = new THREE.Mesh(new THREE.PlaneGeometry(.14, .175), new THREE.MeshStandardMaterial({ map: P.checkTex, side: THREE.DoubleSide, roughness: .9 })); P.check.castShadow = true; E.scene.add(P.check);
    P.bill = box(.16, .002, .07, mat('#9fbf8a'), 0, 0, 0); E.scene.add(P.bill);
    P.burgers = [0, 1].map(i => { const b = new THREE.Group(); b.add(cyl(.12, .04, mat('#e3a857'), 0, .02, 0, 14)); b.add(cyl(.125, .03, mat('#5a2e1a'), 0, .055, 0, 14)); b.add(cyl(.12, .045, mat('#e3a857'), 0, .09, 0, 14)); b.add(cyl(.16, .01, mat('#ffffff'), 0, 0, 0, 18)); E.scene.add(b); return b; });
    P.shakes = [0, 1].map(i => { const s = new THREE.Group(); const gl = new THREE.Mesh(new THREE.CylinderGeometry(.06, .04, .22, 12), new THREE.MeshStandardMaterial({ color: '#ffd0e0', roughness: .3 })); gl.position.y = .11; s.add(gl); s.add(cyl(.065, .05, mat('#fff8f0'), 0, .24, 0, 12)); const st = box(.012, .2, .012, '#e8303a', .02, .3, 0); st.rotation.z = .2; s.add(st); E.scene.add(s); return s; });
  },
};

// ---------- staging ----------
const NORA = { x: 0, z: 1.0, ry: 0 }, BEN = { x: 0, z: 2.5, ry: Math.PI };
const seated = S => { S.c.nora.pose({ ...NORA, sit: true, seatH: .52, t: S.t, armL: [-1.0, .1], armR: [-1.0, -.1], head: [0, .05] }); S.c.ben.pose({ ...BEN, sit: true, seatH: .52, t: S.t, armL: [-1.0, .1], armR: [-1.0, -.1] }); };
const table = (S, o = {}) => {
  const P = S.p; const food = o.food ?? true;
  P.burgers.forEach((b, i) => { b.visible = food; b.position.set(-.25 + i * .5, .985, i ? 2.0 : 1.5); });
  P.shakes.forEach((s, i) => { s.visible = food; s.position.set(-.48 + i * .96, .98, i ? 1.95 : 1.55); });
  P.check.visible = !!o.check; if (o.check) { P.check.position.set(.25, .985, 1.6); P.check.rotation.set(-Math.PI / 2, 0, .3); }
  P.bill.visible = !!o.bill; if (o.bill) P.bill.position.set(.1, .99, 1.85);
};
const staff = S => { S.c.cook.pose({ x: -1, z: -4.9, ry: 0, t: S.t, head: [Math.sin(S.t * .7) * .3, .1], armR: [-1.2, 0], armL: [-1.1, 0] }); };
const waitAt = (S, o = {}) => S.c.wait.pose({ x: -.95, z: 1.75, ry: Math.PI / 2, t: S.t, expr: 'happy', ...o });

ep.beats = [
  { spk: 'nora', text: 'My husband and I ate at a diner that night. A week later, we drove back. It had been an empty lot for over twenty years.', hold: .2,
    shots: [
      { set: 'lot', w: 1.2, amb: 'gas', act: (S, u) => { S.set.userData.setMode('night'); },
        cam: { p: [6, 1.4, 14], p2: [4, 1.8, 11], l: [-2, 2.8, -1], fov: 42, ap: .001 } },
      { set: 'lot', w: 1, act: (S, u) => { S.set.userData.setMode('day'); },
        cam: { p: [4, 1.8, 11], p2: [3.2, 2.0, 9.5], l: [-2, 1.2, -2], fov: 42, ap: .001 }, fx: { glitch: [[0, .4, 1.1]] }, sfx: [[0, 'hit', .7]] },
    ] },
  { spk: 'nora', text: "We were driving home late on Route 9, starving, when we saw the neon. Rosie's. Open all night.", flag: 'ROUTE 9 · 11:48 PM',
    shots: [
      { set: 'lot', w: 1.2, amb: 'road', act: (S, u) => { const ud = S.set.userData; ud.setMode('night'); ud.car.position.set(lerp(-16, 3.5, easeOut(u)), 0, lerp(9, 4.2, smooth(seg(u, .5, 1)))); ud.car.rotation.y = Math.PI / 2 - .5 * Math.sin(Math.PI * seg(u, .5, 1)); },
        cam: { p: [10, 1.3, 13], p2: [8.5, 1.5, 11.5], l: [-2, 1.5, 6], l2: [1, 1.3, 4.5], fov: 40, ap: .0012 } },
      { set: 'lot', w: 1, act: (S) => { S.set.userData.setMode('night'); }, cam: { p: [-5.5, 3.2, 7.5], p2: [-6.2, 4.3, 6.5], l: [-7.5, 6.2, 2.5], fov: 36, ap: .002 }, sfx: [[.2, 'cardoor', .7]] },
    ] },
  { spk: 'nora', text: 'Chrome stools. Red booths. A jukebox playing songs older than my parents.',
    shots: [
      { set: 'diner', w: 1, amb: 'shop', act: (S) => { staff(S); table(S, { food: false }); }, cam: { p: [-4.6, .95, -.6], p2: [-2.6, .95, -.9], l: [0, .7, -1.6], fov: 40, ap: .003 } },
      { set: 'diner', w: 1, act: (S) => { seated(S); table(S, { food: false }); }, cam: { p: [-3.8, 1.9, 2.0], p2: [-2.8, 1.7, 1.8], l: [0, 1.0, 1.75], fov: 40, ap: .002 } },
      { set: 'diner', w: 1, act: (S) => { seated(S); }, cam: { p: [2.6, 1.3, -.4], p2: [3.2, 1.25, -.8], l: [4.5, 1.2, -1.6], fov: 38, ap: .004 } },
    ] },
  { spk: 'nora', text: "The waitress called us hon, and wrote our order on a little green pad.",
    shots: [
      { set: 'diner', w: 1, act: (S) => { seated(S); table(S, { food: false }); waitAt(S, { head: [-.2, .2], armR: [-1.2, -.2], armL: [-1.25, .3] }); },
        cam: { p: [1.8, 1.7, .4], p2: [1.5, 1.65, .6], l: [-.95, 1.7, 1.75], fov: 38, ap: .003 } },
      { set: 'diner', w: 1, act: (S, u, lt) => { seated(S); table(S, { food: false }); waitAt(S, { head: [0, .45], armR: [-1.3 + Math.sin(lt * 14) * .06, -.2], armL: [-1.35, .3] }); S.p.check.visible = true; const p = wp(S.c.wait.handL, .05, .1, .06); S.p.check.position.set(p[0], p[1], p[2]); S.p.check.rotation.set(-.9, Math.PI / 2, 0); },
        cam: { p: S => rel(S.c.wait.handL, S.c.wait, .1, .3, .45), p2: S => rel(S.c.wait.handL, S.c.wait, .05, .25, .35), l: S => wp(S.p.check), fov: 34, ap: .007 }, sfx: [[.1, 'pen', .7]] },
    ] },
  { spk: 'nora', text: 'Two burgers, two shakes. The bill was four dollars and ten cents.',
    shots: [
      { set: 'diner', w: 1, act: (S) => { seated(S); table(S); }, cam: { p: [.9, 1.6, 1.75], p2: [.65, 1.4, 1.75], l: [0, .98, 1.75], fov: 40, ap: .006 } },
      { set: 'diner', w: 1, act: (S) => { seated(S); table(S, { check: true }); S.c.nora.pose({ ...NORA, sit: true, seatH: .52, t: S.t, expr: 'shocked', head: [0, .5], armR: [-1.0, -.1] }); },
        cam: { p: [.55, 1.35, 1.35], p2: [.4, 1.25, 1.45], l: [.25, .99, 1.6], fov: 34, ap: .009 } },
    ] },
  { spk: 'nora', text: 'Ben laughed and left her a twenty. She stared at the bill like she had never seen one.',
    shots: [
      { set: 'diner', w: 1, act: (S) => { seated(S); table(S, { bill: true }); S.c.ben.pose({ ...BEN, sit: true, seatH: .52, t: S.t, expr: 'happy', head: [Math.sin(S.t * 6) * .1, -.1], armR: [-1.1, -.1] }); },
        cam: { p: S => rel(S.c.ben.head, S.c.ben, -.4, .1, 2.2), p2: S => rel(S.c.ben.head, S.c.ben, -.25, .1, 1.8), l: S => wp(S.c.ben.head, 0, .2, 0), fov: 34, ap: .005 } },
      { set: 'diner', w: 1.2, act: (S, u) => { seated(S); table(S, { bill: false }); waitAt(S, { expr: 'blank', noBlink: true, head: [0, .3], armR: [-1.5, 0] }); const p = wp(S.c.wait.handR, 0, .05, .05); S.p.bill.visible = true; S.p.bill.position.set(p[0], p[1], p[2]); S.p.bill.rotation.set(Math.PI / 2, 0, 0); },
        cam: { p: S => rel(S.c.wait.head, S.c.wait, .35, .1, 2.0), p2: S => rel(S.c.wait.head, S.c.wait, .2, .15, 1.5), l: S => wp(S.c.wait.head, 0, .15, 0), fov: 34, ap: .005 }, fx: { hum: 1 }, sfx: [[.3, 'sting', .5]] },
    ] },
  { spk: 'nora', text: 'A week later, we drove back to show my sister.', flag: 'ONE WEEK LATER', flagColor: '#ffcf5a',
    shots: [
      { set: 'lot', w: 1, amb: 'road', act: (S, u) => { const ud = S.set.userData; ud.setMode('day'); ud.car.position.set(lerp(-16, 3.5, easeOut(u)), 0, lerp(9, 4.2, smooth(seg(u, .5, 1)))); ud.car.rotation.y = Math.PI / 2 - .5 * Math.sin(Math.PI * seg(u, .5, 1)); },
        cam: { p: [10, 1.3, 13], p2: [8.5, 1.5, 11.5], l: [-2, 1.5, 6], l2: [1, 1.3, 4.5], fov: 40, ap: .0012 } },
    ] },
  { spk: 'nora', text: 'Same road. Same mile marker. Nothing. Just weeds, and a cracked slab of concrete.',
    shots: [
      { set: 'lot', w: 1, amb: 'road', act: (S) => { const ud = S.set.userData; ud.setMode('day'); ud.car.position.set(3.5, 0, 4.2); ud.car.rotation.y = Math.PI / 2; S.c.nora.pose({ x: 1.5, z: 2.6, ry: Math.PI, t: S.t, expr: 'shocked' }); S.c.ben.pose({ x: 2.5, z: 2.9, ry: Math.PI - .3, t: S.t, expr: 'worried' }); },
        cam: { p: [2.7, 2.9, 7.6], p2: [2.3, 2.7, 6.6], l: [0, .7, -3], fov: 42, ap: .0015 } },
      { set: 'lot', w: 1, act: (S) => { S.set.userData.setMode('day'); }, cam: { p: [-1, .6, -1.2], p2: [0, .5, -2], l: [-.5, .1, -4.5], fov: 40, ap: .004 } },
      { set: 'lot', w: 1, act: (S) => { S.set.userData.setMode('day'); }, cam: { p: [-5.8, 3.4, 5.5], p2: [-6.4, 4.4, 4.6], l: [-7.5, 5.4, 2.5], fov: 36, ap: .002 }, fx: { glitch: [[.6, .25, .6]] } },
    ] },
  { spk: 'nora', text: "A guy at the gas station said Rosie's burned down in 2004.",
    shots: [
      { set: 'gas', w: 1, amb: 'gas', act: (S) => { S.c.att.pose({ x: 1.0, z: 3.4, ry: -Math.PI / 2 + .3, t: S.t, expr: 'neutral', head: [0, .05], armR: [-.5, .3] }); S.c.nora.pose({ x: -.6, z: 3.8, ry: Math.PI / 2 - .2, t: S.t, expr: 'worried' }); },
        cam: { p: S => rel(S.c.att.head, S.c.att, .7, -.05, 2.6), p2: S => rel(S.c.att.head, S.c.att, .45, 0, 2.0), l: S => wp(S.c.att.head, 0, .15, 0), fov: 36, ap: .004 } },
    ] },
  { spk: 'nora', text: "I didn't believe him. Then I checked my coat pocket.",
    shots: [
      { set: 'gas', w: 1, act: (S, u) => { S.c.nora.pose({ x: -.6, z: 3.8, ry: Math.PI / 2 - .2, t: S.t, expr: 'worried', armR: [lerp(-.1, -1.2, smooth(seg(u, .4, .9))), -.2], head: [0, lerp(0, .4, smooth(u))] }); },
        cam: { p: S => rel(S.c.nora.head, S.c.nora, -.6, .1, 2.2), p2: S => rel(S.c.nora.head, S.c.nora, -.4, -.1, 1.7), l: S => wp(S.c.nora.head, 0, -.3, 0), fov: 36, ap: .004 } },
    ] },
  { spk: 'nora', text: 'The little green receipt. Four dollars, ten cents. And the date at the top.',
    shots: [
      { set: 'gas', w: 1, act: (S) => { S.c.nora.pose({ x: -.6, z: 3.8, ry: Math.PI / 2 - .2, t: S.t, expr: 'scared', armR: [-1.25, -.15], head: [0, .45] }); const p = rel(S.c.nora.handR, S.c.nora, 0, .07, .05); S.p.check.visible = true; S.p.check.position.set(p[0], p[1], p[2]); S.p.check.rotation.set(-1.0, S.c.nora.root.rotation.y, 0, 'YXZ'); },
        cam: { p: S => rel(S.p.check, S.c.nora, .05, .3, .3), p2: S => rel(S.p.check, S.c.nora, .03, .22, .22), l: S => wp(S.p.check), fov: 32, ap: .008 } },
    ] },
  { spk: 'nora', text: 'June 12th... 1998.', hold: 1.4, tail: .6,
    shots: [
      { set: 'gas', w: 1, act: (S) => { S.c.nora.pose({ x: -.6, z: 3.8, ry: Math.PI / 2 - .2, t: S.t, expr: 'scared', armR: [-1.25, -.15], head: [0, .45] }); const p = rel(S.c.nora.handR, S.c.nora, 0, .07, .05); S.p.check.visible = true; S.p.check.position.set(p[0], p[1], p[2]); S.p.check.rotation.set(-1.0, S.c.nora.root.rotation.y, 0, 'YXZ'); },
        cam: { p: S => rel(S.p.check, S.c.nora, -.02, .17, .14), p2: S => rel(S.p.check, S.c.nora, -.02, .14, .1), l: S => wp(S.p.check, 0, 0, 0), fov: 30, ap: .01 }, fx: { glitch: [[1.2, .5, 1.1]] }, sfx: [[1.2, 'hit', 1]] },
    ] },
];
ep.end = { l1: 'TIME SLIP...', l3: 'OR A GHOST DINER?', cta: 'Follow for Part 2 ↓', dur: 3.6 };
ep.upload = {
  title: 'We ate at a diner that burned down 20 years ago 🍔👻 #shorts',
  description: "Late night on Route 9 we found Rosie's: chrome stools, red booths, a $4.10 bill. 🍔\nA week later it was an empty lot. Burned down in 2004. Then I found the receipt in my coat. 👻\nTime slip… or a ghost diner? 👇 Part 2 coming.\n\n#r-shortz #glitchfiles #glitchinthematrix #creepy #scarystories #timeslip #diner #storytime #unexplained #animation #shorts #fyp",
  tags: 'r-shortz, glitchfiles, glitchinthematrix, creepy, scarystories, timeslip, diner, storytime, unexplained, animation, shorts, fyp',
};
export default ep;
