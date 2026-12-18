// GLITCH FILES · EP 26 — "Coin Viewer"
// A "the lookout viewer showed a town that isn't there" story of the kind r/Glitch_in_the_Matrix is known for, retold in our own words; names, place and details are ours.
import * as THREE from 'three';
import { Char, box, cyl, mat, glow, canvasTex, redraw, rng, seg, smooth, lerp, wp } from '../engine/lib.js';
import { buildOverlook } from './ep15.js';
import { car } from './ep3.js';

// ---------- what the viewer sees (insert set at y=100) ----------
function valley(c, w, h, mode) {
  const r = rng(11);
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#2a3048'); g.addColorStop(.3, '#3a3a52'); g.addColorStop(1, '#141c18'); c.fillStyle = g; c.fillRect(0, 0, w, h);
  // ridgeline + forest
  c.fillStyle = '#1a2620'; c.beginPath(); c.moveTo(0, h * .3); for (let x = 0; x <= w; x += 32) c.lineTo(x, h * .28 + Math.sin(x * .013) * 26 + r() * 12); c.lineTo(w, h); c.lineTo(0, h); c.fill();
  for (let i = 0; i < 260; i++) { const x = r() * w, y = h * .32 + r() * h * .68, s = 10 + r() * 16; c.fillStyle = r() < .5 ? '#1e3226' : '#16281e'; c.beginPath(); c.moveTo(x, y - s * 1.6); c.lineTo(x - s * .6, y); c.lineTo(x + s * .6, y); c.fill(); }
  // river
  c.strokeStyle = '#4a5a72'; c.lineWidth = 16; c.beginPath(); c.moveTo(0, h * .82); c.bezierCurveTo(w * .3, h * .7, w * .6, h * .95, w, h * .78); c.stroke();
  if (mode === 'trees') return;
  // the town: main street, buildings, steeple, diner sign, streetlights
  c.fillStyle = '#3a3630'; c.fillRect(w * .12, h * .555, w * .76, h * .05);
  const bld = [[.14, .38, .1, .17], [.26, .42, .08, .13], [.36, .34, .07, .21], [.45, .4, .11, .15], [.58, .43, .09, .12], [.69, .37, .08, .18], [.79, .41, .08, .14]];
  bld.forEach(([x, y, bw, bh], i) => { c.fillStyle = ['#4a4038', '#3e3a40', '#524438', '#44403a'][i % 4]; c.fillRect(w * x, h * y, w * bw, h * bh); for (let k = 0; k < 6; k++) if (r() < .6) { c.fillStyle = '#ffd27a'; c.fillRect(w * (x + .012 + (k % 3) * bw * .3), h * (y + .025 + Math.floor(k / 3) * .05), w * .016, h * .018); } });
  c.fillStyle = '#5a4e44'; c.fillRect(w * .37, h * .24, w * .05, h * .12); c.beginPath(); c.moveTo(w * .365, h * .24); c.lineTo(w * .395, h * .16); c.lineTo(w * .425, h * .24); c.fill();
  c.fillStyle = '#ff5a6a'; c.shadowColor = '#ff5a6a'; c.shadowBlur = 14; c.font = `800 ${w * .028}px Georgia`; c.fillText('DINER', w * .465, h * .395); c.shadowBlur = 0;
  for (let x = .16; x < .86; x += .12) { c.fillStyle = '#2a2a2a'; c.fillRect(w * x, h * .5, 3, h * .06); c.fillStyle = 'rgba(255,220,150,.9)'; c.beginPath(); c.arc(w * x + 1, h * .5, 6, 0, Math.PI * 2); c.fill(); c.fillStyle = 'rgba(255,220,150,.12)'; c.beginPath(); c.arc(w * x + 1, h * .56, 34, 0, Math.PI * 2); c.fill(); }
  // people on the street
  const ppl = [.2, .27, .33, .44, .52, .61, .67, .74, .82];
  ppl.forEach((x, i) => {
    const px = w * (x + (mode === 'town' ? Math.sin(i) * .01 : 0)), py = h * .58;
    c.fillStyle = ['#7a3a2a', '#2a4a6a', '#5a6a3a', '#6a5a7a'][i % 4]; c.fillRect(px - 5, py - 24, 10, 20);
    if (mode === 'look') { c.fillStyle = '#f2e6d8'; c.fillRect(px - 5, py - 36, 10, 11); c.fillStyle = '#000'; c.fillRect(px - 3, py - 33, 2, 2); c.fillRect(px + 1, py - 33, 2, 2); }
    else { c.fillStyle = '#c8a080'; c.fillRect(px - 4, py - 34, 8, 9); c.fillStyle = '#2a1a12'; c.fillRect(px - 4, py - 35, 8, 3); }
  });
}
function bigFace(c, w, h) {
  c.fillStyle = '#0a0a0a'; c.fillRect(0, 0, w, h);
  c.fillStyle = '#d8c2a8'; c.fillRect(w * .05, h * .08, w * .9, h * .9);
  c.fillStyle = '#1a1410'; c.fillRect(w * .05, h * .02, w * .9, h * .12);
  for (const x of [.3, .7]) { c.fillStyle = '#0c0c0c'; c.fillRect(w * (x - .09), h * .4, w * .18, h * .2); c.fillStyle = '#fff'; c.fillRect(w * (x - .04), h * .43, w * .05, h * .05); }
  c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(w * .45, h * .66, w * .1, h * .05);
}
function maskDraw(c, w, h) {
  c.fillStyle = '#000'; c.fillRect(0, 0, w, h);
  c.globalCompositeOperation = 'destination-out';
  for (const dx of [-.17, .17]) { const g = c.createRadialGradient(w * (.5 + dx), h * .5, w * .2, w * (.5 + dx), h * .5, w * .32); g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.beginPath(); c.arc(w * (.5 + dx), h * .5, w * .32, 0, Math.PI * 2); c.fill(); }
  c.globalCompositeOperation = 'source-over';
}
function buildView() {
  const g = new THREE.Group(), ud = g.userData;
  ud.tex = canvasTex(1024, 1024, (c, w, h) => valley(c, w, h, 'trees')); ud.mode = 'trees';
  ud.scene = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.2), new THREE.MeshBasicMaterial({ map: ud.tex })); ud.scene.position.set(0, 100, 0); g.add(ud.scene);
  const mt = canvasTex(540, 960, maskDraw);
  const mask = new THREE.Mesh(new THREE.PlaneGeometry(.62, 1.1), new THREE.MeshBasicMaterial({ map: mt, transparent: true, depthWrite: false })); mask.position.set(0, 100, .3); g.add(mask);
  ud.show = (mode, zoom = 1, fx = 0, fy = 0) => {
    if (ud.mode !== mode) { ud.mode = mode; redraw(ud.tex, (c, w, h) => mode === 'face' ? bigFace(c, w, h) : mode === 'dark' ? (c.fillStyle = '#000', c.fillRect(0, 0, w, h)) : valley(c, w, h, mode)); }
    ud.scene.scale.setScalar(zoom); ud.scene.position.set(-fx * 1.2 * zoom, 100 - fy * 1.2 * zoom, 0);
  };
  g.add(new THREE.AmbientLight('#ffffff', 1));
  return g;
}
const VIEW = { p: [0, 100, 1.4], p2: [0, 100, 1.34], l: [0, 100, 0], fov: 50, ap: .0003 };

const ep = {
  key: 'ep26', brand: 'GLITCH FILES', tag: 'GLITCH FILES · EP 26', title: 'COIN VIEWER', tint: [1.0, .98, 1.03],
  speakers: { theo: { name: 'THEO', role: 'NARRATION', hi: '#ffc48a' } },
  init(E) {
    const ridge = E.sets.ridge = buildOverlook();
    // hide the old trail sign; dusk is a little later tonight
    ridge.children.forEach(o => { if (o.isGroup && Math.abs(o.position.x + 1.9) < .01 && Math.abs(o.position.z + 1.2) < .01) o.visible = false; if (o.isHemisphereLight) o.intensity = .75; });
    // the coin viewer at the railing
    const v = E.props.viewer = new THREE.Group(); v.position.set(.8, 0, .45); ridge.add(v);
    const paint = mat('#d8a020', { rough: .45, metal: .3 }), dark = mat('#2a2a2a', { metal: .6, rough: .4 });
    v.add(cyl(.07, 1.45, dark, 0, .72, 0, 10)); v.add(box(.5, .06, .5, dark, 0, .03, 0));
    const head = new THREE.Group(); head.position.set(0, 1.8, 0); head.rotation.x = .08; v.add(head);
    head.add(box(.52, .3, .4, paint, 0, 0, 0)); head.add(box(.2, .14, .22, paint, 0, -.2, -.05));
    for (const x of [-.1, .1]) { const e = cyl(.05, .14, dark, x, .03, -.25, 12); e.rotation.x = Math.PI / 2; head.add(e); const l = cyl(.08, .1, dark, x, .03, .24, 12); l.rotation.x = Math.PI / 2; head.add(l); }
    head.add(box(.08, .1, .02, mat('#888', { metal: .8, rough: .3 }), .2, -.22, -.17));
    // his car, parked at the edge of the lot behind him
    const cr = E.props.car = car('#5a6a7a', 'theoCar'); cr.position.set(-3.6, 0, -5.2); cr.rotation.y = .35; ridge.add(cr);
    E.props.carLights = []; cr.traverse(o => { if (o.isMesh && o.material.emissive && o.material.emissiveIntensity > 2) E.props.carLights.push([o, o.material.emissiveIntensity]); });
    E.sets.view = buildView();
    E.cast.theo = new Char({ name: 'theo', skin: '#c48a62', hair: '#2a1a12', hairStyle: 'short', top: '#7a4a3a', coat: '#4a3a30', pants: '#3a4048', shoes: '#4a3a2a', beard: true });
  },
};

// ---------- staging ----------
const AT = { x: .8, z: -.12, ry: 0 };
const lights = (S, on) => S.p.carLights.forEach(([o, k]) => { o.material.emissiveIntensity = on ? k : .15; });
const theo = (S, o = {}) => { lights(S, false); S.c.theo.pose({ ...AT, t: S.t, expr: 'neutral', ...o }); };
const LOOK = { lean: .12, head: [0, .12], armL: [-1.45, .35], armR: [-1.45, -.35] };   // face to the eyepieces, hands on the housing
const view = (mode, z0 = 1, z1 = 1, f0 = [0, 0], f1 = [0, 0]) => (S, u) => { const k = smooth(u); S.set.userData.show(mode, lerp(z0, z1, k), lerp(f0[0], f1[0], k), lerp(f0[1], f1[1], k)); };

ep.beats = [
  { spk: 'theo', text: 'On my drive home through the mountains, I pulled into a scenic overlook to stretch my legs. Empty lot. One of those old coin viewers at the railing.', flag: 'SUNDAY · 7:52 PM', hold: .2,
    shots: [
      { set: 'ridge', w: 1.3, amb: 'road', act: (S, u) => { const k = smooth(seg(u, 0, .75)); theo(S, { x: lerp(-2.2, AT.x, k), z: lerp(-3.4, AT.z, k), ry: u < .78 ? .45 : 0, walk: u < .75 ? S.t : null }); }, cam: { p: [-4.2, 2.6, -1.0], p2: [-3.8, 2.5, -.6], l: [.4, 1.2, .2], fov: 52, ap: .0008 }, fx: { fadeIn: .6 }, sfx: [[.3, 'step', .2], [.8, 'step', .2], [1.3, 'step', .2], [1.8, 'step', .2]] },
      { set: 'ridge', w: 1, act: (S) => { theo(S, { head: [0, .1] }); }, cam: { p: [4.6, 2.3, .7], p2: [4.4, 2.28, .65], l: [.8, 1.55, .15], fov: 44, ap: .002 } },
    ] },
  { spk: 'theo', text: 'Below me was just a canyon. Rock, pine trees, and nothing else for miles. But I had a quarter, so why not.',
    shots: [
      { set: 'ridge', w: 1.2, act: (S) => { theo(S, { head: [.15, .2] }); }, cam: { p: [.2, 1.85, .5], p2: [.2, 1.88, .75], l: [4, -6, 70], fov: 44, ap: .0004, focus: 60 }, fx: { hum: .2 } },
      { set: 'ridge', w: 1, act: (S, u) => { theo(S, u > .5 ? LOOK : { armR: [-1.2, -.2], head: [0, .3] }); }, cam: { p: [2.7, 2.0, 1.7], p2: [2.6, 1.98, 1.6], l: [.85, 1.55, .3], fov: 40, ap: .003 }, sfx: [[.4, 'coin', .6], [.7, 'tick', .4]] },
    ] },
  { spk: 'theo', text: 'Through the viewer, there was a town down there. Streetlights. A church steeple. A little diner with its sign switched on.',
    shots: [
      { set: 'view', w: 1.6, act: view('town', 1.0, 1.25, [0, .05], [.02, .06]), cam: VIEW, fx: { flash: [[0, .25]] } },
      { set: 'ridge', w: 1, act: (S) => { theo(S, { ...LOOK, expr: 'suspicious' }); }, cam: { p: [3.4, 2.5, 3.1], p2: [3.25, 2.45, 2.95], l: S => wp(S.c.theo.head, 0, -.25, 0), fov: 38, ap: .003 } },
    ] },
  { spk: 'theo', text: 'I pulled my face away. Trees. Only trees. I looked back in. The town.',
    shots: [
      { set: 'ridge', w: 1.1, act: (S) => { theo(S, { head: [0, .25], expr: 'worried', armR: [-1.0, -.2] }); }, cam: { p: [.2, 1.85, .5], p2: [.2, 1.85, .6], l: [4, -6, 70], fov: 44, ap: .0004, focus: 60 } },
      { set: 'view', w: 1, act: view('town', 1.25, 1.3, [.02, .06], [.02, .06]), cam: VIEW, fx: { hum: .4 } },
    ] },
  { spk: 'theo', text: 'I turned the viewer toward the main street. There were people down there, walking around. Normal. Just going about their evening.',
    shots: [
      { set: 'ridge', w: 1, act: (S) => { theo(S, { ...LOOK, ry: -.15 }); S.p.viewer.rotation.y = -.15; }, cam: { p: [4.6, 2.3, .7], p2: [4.4, 2.28, .65], l: [.8, 1.55, .15], fov: 44, ap: .003 }, sfx: [[.3, 'tick', .3]] },
      { set: 'view', w: 1.6, act: view('town', 1.3, 2.2, [.02, .06], [0, .07]), cam: VIEW },
    ] },
  { spk: 'theo', text: 'And then all of them stopped. At the same time. And they looked straight up the mountain. At me.',
    shots: [
      { set: 'view', w: 1.4, act: (S, u) => { S.set.userData.show(u < .45 ? 'town' : 'look', 2.2, 0, .07); }, cam: VIEW, fx: { hum: .8, glitch: [[1.2, .15, .5]] } },
      { set: 'view', w: 1, act: view('look', 2.2, 3.2, [0, .07], [0, .08]), cam: VIEW, fx: { hum: 1 }, sfx: [[.1, 'sting', .4]] },
    ] },
  { spk: 'theo', text: 'The viewer clicked, and went black. Time was up. I had one more quarter in my pocket.',
    shots: [
      { set: 'view', w: .8, act: view('dark'), cam: VIEW, sfx: [[.05, 'tick', .8]] },
      { set: 'ridge', w: 1.2, act: (S) => { S.p.viewer.rotation.y = -.15; theo(S, { head: [0, .3], armR: [-1.1, -.2], expr: 'scared', noBlink: true }); }, cam: { p: [3.4, 2.5, 3.1], p2: [3.25, 2.45, 2.95], l: S => wp(S.c.theo.head, 0, -.25, 0), fov: 38, ap: .003 }, sfx: [[1.2, 'coin', .6]] },
    ] },
  { spk: 'theo', text: 'I put it in. The town was gone. Instead, filling the whole lens, there was a face. Right up against the other end. Looking back in.',
    shots: [
      { set: 'ridge', w: .9, act: (S) => { S.p.viewer.rotation.y = -.15; theo(S, { ...LOOK, ry: -.15 }); }, cam: { p: [2.7, 2.0, 1.7], p2: [2.6, 1.98, 1.6], l: [.85, 1.55, .3], fov: 40, ap: .003 }, sfx: [[.3, 'tick', .5]] },
      { set: 'view', w: .9, act: view('trees', 1, 1.05), cam: VIEW },
      { set: 'view', w: 1.4, act: view('face', 1.0, 1.1), cam: VIEW, fx: { hum: 1.3, glitch: [[0, .2, 1.0]] }, sfx: [[0, 'hit', .7], [.05, 'sting', .6]] },
    ] },
  { spk: 'theo', text: 'I jumped back. There was nothing in front of the viewer. Just the railing, and the drop.',
    shots: [
      { set: 'ridge', w: 1, act: (S, u) => { S.p.viewer.rotation.y = -.15; const k = smooth(seg(u, 0, .25)); theo(S, { z: lerp(AT.z, -.9, k), ry: -.15, armL: [-.8, .3], armR: [-.8, -.3], expr: 'shocked', noBlink: true }); }, cam: { p: [2.4, 1.9, -1.5], p2: [2.3, 1.88, -1.35], l: [.6, 1.4, .2], fov: 50, ap: .002 }, sfx: [[.1, 'step', .5]] },
      { set: 'ridge', w: 1, act: (S) => { S.p.viewer.rotation.y = -.15; theo(S, { z: -.9, ry: -.15, expr: 'shocked', noBlink: true }); }, cam: { p: [-1.8, 2.9, -2.6], p2: [-1.7, 2.85, -2.4], l: [1.2, .8, 3.0], fov: 50, ap: .0008 }, fx: { hum: 1 } },
    ] },
  { spk: 'theo', text: 'Then, behind me, my car\'s headlights flashed twice. The way they do when you unlock it. And my keys were still in my hand.',
    shots: [
      { set: 'ridge', w: 1.2, act: (S, u) => { S.p.viewer.rotation.y = -.15; theo(S, { z: -.9, ry: lerp(-.15, -2.6, smooth(seg(u, .25, .6))), expr: 'shocked', noBlink: true, armR: [-.5, -.1] }); const l = S.lt; lights(S, (l > .2 && l < .45) || (l > .65 && l < .9)); }, cam: { p: [1.4, 3.0, 1.0], p2: [1.3, 2.95, .9], l: [-3.4, .9, -5.0], fov: 50, ap: .002 }, sfx: [[.2, 'tick', .7], [.65, 'tick', .7]] },
      { set: 'ridge', w: 1, act: (S) => { S.p.viewer.rotation.y = -.15; theo(S, { z: -.9, ry: -2.6, expr: 'scared', noBlink: true, armR: [-1.3, -.1], head: [0, .25] }); }, cam: { p: [-.6, 2.0, -2.6], p2: [-.5, 1.98, -2.45], l: S => wp(S.c.theo.head, 0, -.2, 0), fov: 48, ap: .004 }, fx: { hum: 1.4, glitch: [[1.4, .35, 1.0]] }, sfx: [[1.4, 'sting', .6]] },
    ] },
];
ep.end = { l1: 'A HIDDEN TOWN...', l3: 'OR WHAT SAW ME?', cta: 'Follow for Part 2 ↓', dur: 3.6 };
ep.upload = {
  title: 'The coin viewer at a mountain lookout showed a town that isn\'t there… and they looked back 🔭 #shorts',
  description: "Empty overlook, one old coin viewer, a valley of nothing but pine trees. I put in a quarter. 🔭\nThrough the lens there was a town: streetlights, a steeple, a diner sign. Pull away, it's gone. Look back, it's there.\nThen everyone down there stopped and looked up at me. Part 2 coming.\n\n#r-shortz #glitchfiles #glitchinthematrix #creepy #scarystories #roadtrip #mountains #storytime #unexplained #animation #shorts #fyp",
  tags: 'r-shortz, glitchfiles, glitchinthematrix, creepy, scarystories, roadtrip, mountains, storytime, unexplained, animation, shorts, fyp',
};
export default ep;
