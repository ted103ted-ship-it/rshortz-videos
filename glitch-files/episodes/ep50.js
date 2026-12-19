// GLITCH FILES · EP 50 — "Countdown"
// A "every screen around me started showing the same countdown" story of the kind r/Glitch_in_the_Matrix is known for, retold in our own words; names, library and details are ours.
import * as THREE from 'three';
import { Char, box, cyl, mat, canvasTex, redraw, smooth, lerp, wp } from '../engine/lib.js';
import { buildLibrary } from './ep14.js';

// one screen picture shared by every screen in the building
const scr = { mode: 'off', secs: 299, warn: false };
const fmt = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const screenDraw = (c, w, h) => {
  if (scr.mode === 'off') { c.fillStyle = '#0a0c10'; c.fillRect(0, 0, w, h); return; }
  if (scr.mode === 'found') { c.fillStyle = '#000'; c.fillRect(0, 0, w, h); c.fillStyle = '#ff3b3b'; c.font = `900 ${Math.round(h * .26)}px Inter`; c.textAlign = 'center'; c.fillText('FOUND', w / 2, h * .6); return; }
  c.fillStyle = '#000'; c.fillRect(0, 0, w, h); c.fillStyle = '#f2f2f2'; c.textAlign = 'center';
  c.font = `800 ${Math.round(h * .42)}px Inter`; c.fillText(fmt(scr.secs), w / 2, h * (scr.warn ? .52 : .64));
  if (scr.warn) { c.fillStyle = '#ff5a5a'; c.font = `800 ${Math.round(h * .085)}px Inter`; c.fillText('PLEASE REMAIN', w / 2, h * .74); c.fillText('WHERE YOU ARE', w / 2, h * .86); }
};
const phoneDraw = (c, w, h) => {
  c.fillStyle = '#05060a'; c.fillRect(0, 0, w, h);
  c.fillStyle = '#8a94a4'; c.font = '600 30px Inter'; c.textAlign = 'center'; c.fillText('Tuesday 1:10 AM', w / 2, 120);
  if (scr.mode === 'found') { c.fillStyle = '#ff3b3b'; c.font = '900 120px Inter'; c.fillText('FOUND', w / 2, h * .55); return; }
  c.fillStyle = '#f2f2f2'; c.font = '800 200px Inter'; c.fillText(fmt(scr.secs), w / 2, h * .52);
  if (scr.warn) { c.fillStyle = '#ff5a5a'; c.font = '800 40px Inter'; c.fillText('PLEASE REMAIN', w / 2, h * .26); c.fillText('WHERE YOU ARE', w / 2, h * .31); }
};
let texes = [];
const setScreens = (mode, secs = 0, warn = false) => {
  const k = `${mode}:${Math.floor(secs)}:${warn}`; if (setScreens.k === k) return; setScreens.k = k;
  scr.mode = mode; scr.secs = Math.max(0, secs); scr.warn = warn; texes.forEach(t => redraw(t));
};

function addScreens(g, E) {
  const ud = g.userData;
  const T = canvasTex(320, 200, screenDraw); texes.push(T);
  const sm = new THREE.MeshStandardMaterial({ map: T, emissive: '#ffffff', emissiveMap: T, emissiveIntensity: .9 });
  // computer table with three monitors facing the front of the room
  g.add(box(3.4, .06, .8, mat('#c8b896', { rough: .5 }), 2.4, .76, .9)); for (const x of [.85, 3.95]) for (const z of [.6, 1.2]) g.add(box(.05, .74, .05, '#3a3a3a', x, .37, z));
  ud.mons = [];
  for (const x of [1.3, 2.4, 3.5]) {
    const m = new THREE.Group(); m.position.set(x, .79, .8); g.add(m);
    m.add(box(.08, .25, .08, '#222', 0, .12, 0)); m.add(box(.74, .48, .05, mat('#1a1a1c', { rough: .4 }), 0, .5, 0));
    const p = new THREE.Mesh(new THREE.PlaneGeometry(.68, .42), sm); p.position.set(0, .5, .03); m.add(p);
    g.add(box(.5, .02, .18, '#2a2a2c', x, .8, 1.15));
  }
  // digital clock above the front door, facing into the room
  const cl = new THREE.Mesh(new THREE.PlaneGeometry(.8, .5), sm); cl.position.set(-1.8, 2.8, 3.36); cl.rotation.y = Math.PI; g.add(cl); g.add(box(.9, .6, .04, '#1a1a1c', -1.8, 2.8, 3.39));
  // self-checkout kiosk beside the desk
  const k = new THREE.Group(); k.position.set(-1.6, 0, -.7); g.add(k); k.add(box(.5, 1.1, .4, mat('#d8d8d8', { rough: .4 }), 0, .55, 0)); k.add(box(.56, .4, .06, '#1a1a1c', 0, 1.35, .1).rotateX(-.25));
  const kp = new THREE.Mesh(new THREE.PlaneGeometry(.5, .32), sm); kp.position.set(0, 1.35, .14); kp.rotation.x = -.25; k.add(kp);
  // screen glow so the room reacts
  ud.glow = new THREE.PointLight('#cfd8ff', 0, 6, 1.6); ud.glow.position.set(2.4, .95, 1.3); g.add(ud.glow);
  ud.dim = []; g.traverse(o => { if (o.isPointLight && o !== ud.glow) ud.dim.push([o, o.intensity]); if (o.isHemisphereLight || o.isDirectionalLight) ud.dim.push([o, o.intensity]); });
  ud.setDim = k => ud.dim.forEach(([o, i]) => o.intensity = i * k);
}
function buildInsert() {
  const g = new THREE.Group(); const t = canvasTex(540, 960, phoneDraw); texes.push(t);
  g.add(Object.assign(new THREE.Mesh(new THREE.PlaneGeometry(.9, 1.6), new THREE.MeshBasicMaterial({ map: t, color: '#e0e0e0' })), {}).translateY(100));
  g.add(new THREE.AmbientLight('#ffffff', 1)); return g;
}
const INS = { p: [0, 100, 1.75], p2: [0, 99.97, 1.6], l: [0, 100, 0], l2: [0, 99.97, 0], fov: 56, ap: .0005 };

const ep = {
  key: 'ep50', brand: 'GLITCH FILES', tag: 'GLITCH FILES · EP 50', title: 'COUNTDOWN', tint: [.98, 1.0, 1.04],
  speakers: { mara: { name: 'MARA', role: 'NARRATION', hi: '#9fe0ff' } },
  init(E) {
    texes = []; setScreens.k = null;
    const g = buildLibrary(); addScreens(g, E); E.sets.lib = g; E.sets.insert = buildInsert();
    E.cast.mara = new Char({ name: 'mara', skin: '#d8a07a', hair: '#2a1a14', hairStyle: 'ponytail', top: '#3a6a8a', apron: '#2a3a4a', pants: '#2a2c34', shoes: '#e8e8e8' });
    const P = E.props;
    P.mop = new THREE.Group(); P.mop.add(cyl(.022, 1.5, mat('#8a6a42'), 0, .75, 0)); P.mop.add(cyl(.12, .12, mat('#d8d2bd', { rough: 1 }), 0, .06, 0, 10)); E.scene.add(P.mop);
    P.phone = box(.07, .14, .012, mat('#1a1a1e', { rough: .3 })); E.scene.add(P.phone);
  },
};

// ---------- staging ----------
const MON = { x: 2.4, z: 1.9, ry: Math.PI };
const lib = (S, o = {}) => {
  const U = S.set.userData; const on = o.mode && o.mode !== 'off';
  setScreens(o.mode || 'off', o.secs || 0, !!o.warn);
  if (!U.glow) return;
  U.glow.intensity = on ? (o.mode === 'found' ? 1.5 : 1.1) : 0; U.glow.color.set(o.mode === 'found' ? '#ff4a4a' : '#cfd8ff');
  U.setDim(o.dim ?? 1);
};
const mara = (S, o = {}) => {
  const c = S.c.mara; c.pose({ ...MON, t: S.t, expr: 'neutral', head: [0, .2], armL: [-.9, .25], armR: [-.9, -.25], ...o });
  const P = S.p; P.mop.visible = !!o.mop; if (o.mop) { const v = wp(c.handR); P.mop.position.set(v[0], 0, v[2]); P.mop.rotation.set(0, 0, .12); }
  P.phone.visible = !!o.phone; if (o.phone) { const v = wp(c.handR); P.phone.position.set(v[0], v[1] + .08, v[2]); P.phone.rotation.set(-.6, c.root.rotation.y, 0); }
};
const MONS = { p: [2.4, 1.7, 3.2], p2: [2.4, 1.65, 3.0], l: [2.4, 1.2, .8], fov: 46, ap: .002 };
const MFACE = { p: [1.6, 1.75, -.6], p2: [1.7, 1.75, -.4], l: S => wp(S.c.mara.head, 0, -.15, 0), fov: 36, ap: .004 };
const WIDE = { p: [-3.6, 2.6, 2.8], p2: [-3.3, 2.5, 2.6], l: [1.4, 1.0, .4], fov: 50, ap: .0015 };
const secsAt = (a, b) => (S, u) => lerp(a, b, u);

ep.beats = [
  { spk: 'mara', text: 'I clean the public library at night. Last Tuesday, at ten past one in the morning, every computer in the lab woke up by itself.', flag: 'TUESDAY · 1:10 AM', hold: 0.8,
    shots: [
      { set: 'lib', w: 1.3, amb: 'shop', act: (S, u) => { lib(S, { mode: u > .7 ? 'count' : 'off', secs: 299, dim: .75 }); mara(S, { x: lerp(-.5, MON.x, smooth(Math.min(1, u * 1.4))), z: MON.z, ry: u < .7 ? Math.PI / 2 : MON.ry, walk: u < .7 ? S.t : null, mop: true, armR: [-1.2, -.3] }); }, cam: WIDE, fx: { fadeIn: .6 }, sfx: [[.72, 'buzz', .4]] },
      { set: 'lib', w: 1, act: (S) => { lib(S, { mode: 'count', secs: 299, dim: .75 }); mara(S, { mop: true, armR: [-1.2, -.3], expr: 'worried' }); }, cam: MFACE },
    ] },
  { spk: 'mara', text: 'No login screen. Just a number, white on black. Four fifty nine. And it was counting down.', hold: 0.9,
    shots: [
      { set: 'lib', w: 1.2, act: (S, u) => { lib(S, { mode: 'count', secs: 299 - u * 6, dim: .75 }); mara(S, { visible: false }); }, cam: MONS, sfx: [[.2, 'tick', .3], [.5, 'tick', .3], [.8, 'tick', .3]] },
    ] },
  { spk: 'mara', text: 'I figured it was some kind of update. Then I looked at my phone.', hold: 0.8,
    shots: [
      { set: 'lib', w: 1, act: (S, u) => { lib(S, { mode: 'count', secs: 291 - u * 4, dim: .75 }); mara(S, { phone: true, armR: [-1.4, -.1], head: [0, .45], expr: 'worried' }); }, cam: MFACE },
      { set: 'insert', w: 1, act: (S, u) => { lib(S, { mode: 'count', secs: 286 - u * 3 }); }, cam: INS, fx: { hum: .5 }, sfx: [[.1, 'sting', .35]] },
    ] },
  { spk: 'mara', text: 'The self checkout. The clock above the door. Every screen in the building. The same number, ticking down on the same second.', hold: 1.0,
    shots: [
      { set: 'lib', w: 1, act: (S, u) => { lib(S, { mode: 'count', secs: 276 - u * 3, dim: .7 }); mara(S, { visible: false }); }, cam: { p: [-1.6, 1.6, .9], p2: [-1.6, 1.55, .7], l: [-1.6, 1.3, -.6], fov: 40, ap: .003 } },
      { set: 'lib', w: 1, act: (S, u) => { lib(S, { mode: 'count', secs: 270 - u * 3, dim: .7 }); mara(S, { visible: false }); }, cam: { p: [-1.8, 1.7, .6], p2: [-1.8, 1.75, .9], l: [-1.8, 2.8, 3.36], fov: 40, ap: .003 } },
      { set: 'lib', w: 1, act: (S, u) => { lib(S, { mode: 'count', secs: 264 - u * 3, dim: .7 }); mara(S, { phone: true, armR: [-1.4, -.1], expr: 'scared', head: [-.6, .1] }); }, cam: WIDE, fx: { hum: .7 } },
    ] },
  { spk: 'mara', text: 'At thirty seconds, every screen changed at once. Under the numbers, in red, it said: please remain where you are.', hold: 1.1,
    shots: [
      { set: 'lib', w: 1.2, act: (S, u) => { lib(S, { mode: 'count', secs: 31 - u * 4, warn: u > .25, dim: .6 }); mara(S, { visible: false }); }, cam: MONS, fx: { glitch: [[.25, .15, .5]] }, sfx: [[.25, 'error', .5]] },
      { set: 'insert', w: 1, act: (S, u) => { lib(S, { mode: 'count', secs: 26 - u * 3, warn: true }); }, cam: INS, fx: { hum: .9 } },
    ] },
  { spk: 'mara', text: 'So of course I ran. I hit the front doors with ten seconds left. They were locked. From the outside.', hold: 0.9,
    shots: [
      { set: 'lib', w: 1.2, act: (S, u) => { lib(S, { mode: 'count', secs: 20 - u * 8, warn: true, dim: .55 }); const k = smooth(u); mara(S, { x: lerp(MON.x, -1.8, k), z: lerp(MON.z, 2.9, k), ry: Math.atan2(-4.2, 1.0), walk: k < .95 ? S.t * 1.6 : null, expr: 'scared', phone: true, armR: [-.6, -.2] }); }, cam: { p: [1.4, 2.4, -2.2], p2: [1.2, 2.35, -2.0], l: S => wp(S.c.mara.head, 0, -.6, 0), fov: 50, ap: .002 }, sfx: [[.2, 'step', .4], [.35, 'step', .4], [.5, 'step', .4], [.8, 'knock', .7], [.9, 'knock', .7]] },
      { set: 'lib', w: 1, act: (S, u) => { lib(S, { mode: 'count', secs: 10 - u * 4, warn: true, dim: .55 }); mara(S, { x: -1.8, z: 2.9, ry: 0, expr: 'scared', armL: [-1.6, .2], armR: [-1.6, -.2], phone: false }); }, cam: { p: [.4, 1.8, 2.3], p2: [.3, 1.8, 2.35], l: S => wp(S.c.mara.head, 0, -.25, 0), fov: 44, ap: .003 }, sfx: [[.2, 'knock', .8], [.5, 'knock', .8]] },
    ] },
  { spk: 'mara', text: 'Three. Two. One.', hold: 1.1,
    shots: [
      { set: 'lib', w: 1, act: (S, u) => { lib(S, { mode: 'count', secs: 3.99 - u * 4, warn: true, dim: .5 }); mara(S, { x: -1.8, z: 2.9, ry: Math.PI, expr: 'scared', noBlink: true, head: [0, -.1] }); }, cam: { p: [-1.0, 1.75, .9], p2: [-1.1, 1.75, 1.1], l: S => wp(S.c.mara.head, 0, -.15, 0), fov: 36, ap: .004 }, sfx: [[.05, 'tick', .5], [.38, 'tick', .5], [.7, 'tick', .5]] },
    ] },
  { spk: 'mara', text: 'Every screen went dark. Every light in the building went with them. And then the phone in my hand lit up. One word.', hold: 1.1,
    shots: [
      { set: 'lib', w: 1, act: (S) => { lib(S, { mode: 'off', dim: .3 }); mara(S, { x: -1.8, z: 2.9, ry: Math.PI, expr: 'scared', noBlink: true, phone: true, armR: [-1.3, -.1], head: [0, .35] }); }, cam: { p: [-1.0, 1.75, .9], p2: [-1.05, 1.75, 1.0], l: S => wp(S.c.mara.head, 0, -.15, 0), fov: 36, ap: .004 }, fx: { hum: 1.0 }, sfx: [[.02, 'hit', .6]] },
    ] },
  { spk: 'mara', text: 'Found.', hold: 2.2, tail: .6,
    shots: [
      { set: 'insert', w: 1, act: (S) => { lib(S, { mode: 'found' }); }, cam: INS, fx: { hum: 1.1 }, sfx: [[.05, 'sting', .6]] },
      { set: 'lib', w: 1.2, act: (S) => { lib(S, { mode: 'found', dim: .3 }); mara(S, { visible: false }); }, cam: MONS, fx: { glitch: [[.5, .35, 1.0]] }, sfx: [[.5, 'hit', .8]] },
    ] },
];
ep.end = { l1: 'A SYSTEM ERROR...', l3: 'OR A SEARCH PARTY?', cta: 'Follow for Part 2 ↓', dur: 4.0 };
ep.upload = {
  title: 'Every screen in the building started the same countdown… 😰 #shorts',
  description: "1 AM, cleaning the library. Every computer woke up on its own showing a countdown. 4:59. Then my phone. The self checkout. The clock. Every screen, same second.\nAt 30 seconds: PLEASE REMAIN WHERE YOU ARE. The doors were locked from outside. At zero, everything went dark, and my phone showed one word. Part 2 coming.\n\n#r-shortz #glitchfiles #glitchinthematrix #creepy #scarystories #library #storytime #unexplained #countdown #shorts",
  tags: 'r-shortz, glitchfiles, glitchinthematrix, creepy, scarystories, library, countdown, storytime, unexplained, animation, shorts, fyp',
};
export default ep;
