// GLITCH FILES · EP 52 — "Both of You"
// An "an invisible someone walked home beside me" story of the kind r/Glitch_in_the_Matrix is known for, retold in our own words; names, street and details are ours.
import * as THREE from 'three';
import { Char, mat, canvasTex, smooth, lerp, seg, wp } from '../engine/lib.js';
import { buildStreet } from './ep38.js';

const OWEN_Z = 4.25, GHOST_Z = 3.55, MYDOOR = { x: 12.0, z: 9.3 }, HOUSE_K = 8;
const STRIDE = .62;
// footprints: from x=-2 along GHOST_Z to x=11.4, then a turn up the front walk to the door
const PRINTS = [];
for (let i = 0, x = -12; x < 11.4; i++, x += STRIDE / 2) PRINTS.push({ x, z: GHOST_Z + (i % 2 ? -.11 : .11), ry: Math.PI / 2, along: x });
{ const n = 18, x0 = 11.4, z0 = GHOST_Z; for (let i = 1; i <= n; i++) { const u = i / n; const x = lerp(x0, MYDOOR.x, u), z = lerp(z0, MYDOOR.z, u); PRINTS.push({ x: x + (i % 2 ? -.11 : .11), z, ry: 0, along: 11.4 + i * STRIDE / 2 }); } }

const ep = {
  key: 'ep52', brand: 'GLITCH FILES', tag: 'GLITCH FILES · EP 52', title: 'BOTH OF YOU', tint: [.98, 1.0, 1.05],
  speakers: {
    owen: { name: 'OWEN', role: 'NARRATION', hi: '#8ec4ff' },
    pru: { name: 'MR. PRUITT', role: 'NEIGHBOR', hi: '#ffd08a', color: '#ffd08a' },
  },
  init(E) {
    const g = buildStreet(); E.sets.street = g;
    // after the storm: the road and sidewalks read wet
    g.traverse(o => { if (o.isMesh && o.material && o.material.roughness >= .85 && o.position.y < .2 && o.geometry.parameters && o.geometry.parameters.width === 80) { o.material = o.material.clone(); o.material.roughness = .25; o.material.metalness = .15; } });
    const C = E.cast;
    C.owen = new Char({ name: 'owen', skin: '#c89a78', hair: '#2a1a12', hairStyle: 'short', top: '#3a5a7a', coat: '#2a2e36', pants: '#2a2a30', shoes: '#1a1a1a', beard: '#2a1a12' });
    C.pru = new Char({ name: 'pru', skin: '#e8c4a8', hair: '#d8d8d8', hairStyle: 'cap', cap: '#5a3a2a', top: '#6a5a3a', coat: '#4a4030', pants: '#3a3a3a', shoes: '#2a1a12' });
    const tex = canvasTex(64, 128, (c, w, h) => { c.fillStyle = '#fff'; c.beginPath(); c.ellipse(w / 2, h * .62, w * .36, h * .3, 0, 0, 7); c.fill(); c.beginPath(); c.ellipse(w / 2, h * .2, w * .3, h * .16, 0, 0, 7); c.fill(); for (let i = 0; i < 5; i++) { c.beginPath(); c.arc(w * (.2 + i * .15), h * .04 + Math.abs(i - 1.5) * 2, 4, 0, 7); c.fill(); } });
    const geo = new THREE.PlaneGeometry(.14, .3); geo.rotateX(-Math.PI / 2);
    E.props.prints = PRINTS.map(p => { const m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: '#05070a', alphaMap: tex, transparent: true, opacity: 0, roughness: .05, metalness: .3, depthWrite: false })); m.position.set(p.x, p.z > 4.6 ? .075 : .145, p.z); m.rotation.y = p.ry; E.scene.add(m); return m; });
    E.props.porch = new THREE.PointLight('#ffd8a0', 6, 7, 1.6); E.props.porch.position.set(12.0, 3.0, 8.6); E.scene.add(E.props.porch);
    E.props.win = new THREE.PointLight('#ffe0a8', 0, 6, 1.6); E.props.win.position.set(10.0, 2.0, 9.0); E.scene.add(E.props.win);
  },
};

// ---------- staging ----------
const U = S => S.set.userData;
// head: how far along x the ghost has walked (prints with along <= head are visible); fade: recent prints darker
const street = (S, o = {}) => {
  const u = U(S); u.setSame(false); u.setWave(false, S.t); u.setDoors(0);
  u.houses[HOUSE_K].d.rotation.y = -(o.door || 0);
  const head = o.head ?? -99;
  S.p.prints.forEach((m, i) => { const a = PRINTS[i].along; m.material.opacity = a <= head ? .75 : 0; });
  S.p.porch.intensity = o.porchOff ? 0 : 6; S.p.win.intensity = o.win || 0;
  const pr = o.pru;
  if (pr) S.c.pru.pose({ visible: true, x: pr.x, z: pr.z, ry: pr.ry ?? -Math.PI / 2, walk: pr.walk ? S.t : undefined, t: S.t, expr: pr.expr || 'happy', head: pr.head || [0, .05] });
  else S.c.pru.pose({ visible: false });
};
const owen = (S, o = {}) => S.c.owen.pose({ x: 0, z: OWEN_Z, ry: Math.PI / 2, t: S.t, expr: 'neutral', head: [0, .05], ...o });
const OFACE = { p: S => wp(S.c.owen.head, 2.6, -.15, .9), p2: S => wp(S.c.owen.head, 2.4, -.12, .8), l: S => wp(S.c.owen.head, 0, .1, 0), fov: 42, ap: .004 };
const OFACE_L = { p: S => wp(S.c.owen.head, 2.2, -.1, -1.6), p2: S => wp(S.c.owen.head, 2.0, -.1, -1.5), l: S => wp(S.c.owen.head, 0, .1, 0), fov: 42, ap: .004 };

ep.beats = [
  { spk: 'owen', text: 'Walking home from the bus right after a storm. The sidewalk was soaked, every streetlight smeared across the puddles.', flag: 'TUESDAY · 11:10 PM', hold: .4,
    shots: [
      { set: 'street', w: 1.3, amb: 'road', act: (S, u) => { street(S); owen(S, { x: lerp(-9, -5, u), walk: S.t }); }, cam: { p: [-15, 2.8, 1.2], p2: [-13.5, 2.7, 1.4], l: [0, 1.4, 4.0], fov: 44, ap: .0008, focus: 9 }, fx: { fadeIn: .6 }, sfx: [[.2, 'step', .2], [.5, 'step', .2], [.8, 'step', .2]] },
      { set: 'street', w: 1, act: (S, u) => { street(S); owen(S, { x: lerp(-5, -3.6, u), walk: S.t }); }, cam: OFACE },
    ] },
  { spk: 'owen', text: 'Mr. Pruitt from number nine was coming the other way. And he did something weird. He stepped off the curb to pass. Not around me. Around the empty space beside me.', hold: .4,
    shots: [
      { set: 'street', w: 1.6, act: (S, u) => { const x = lerp(5.5, -4.5, u); const dz = Math.max(0, 1 - Math.abs(x - lerp(-3.6, -1.8, u)) / 2.6); street(S, { pru: { x, z: lerp(4.2, 2.45, smooth(dz * 1.4)), walk: true } }); owen(S, { x: lerp(-3.6, -1.8, u), walk: S.t }); }, cam: { p: [-1.4, 2.3, -2.6], p2: [-1.8, 2.3, -2.4], l: [-1.4, 1.0, 4.0], l2: [-1.8, 1.0, 4.0], fov: 62, ap: .0008, focus: 6.5 }, sfx: [[.15, 'step', .2], [.4, 'step', .2], [.65, 'step', .2]] },
    ] },
  { spk: 'pru', text: 'Evening. Evening to you both.', hold: .4,
    shots: [{ set: 'street', w: 1, act: (S, u) => { street(S, { pru: { x: -2.8, z: 2.45, ry: .51, head: [0, .05] } }); owen(S, { x: -1.8, ry: -2.6, expr: 'suspicious' }); }, cam: { p: [-.5, 2.0, 3.0], p2: [-.6, 2.0, 3.2], l: S => wp(S.c.pru.head, 0, -.05, 0), fov: 40, ap: .003 } }] },
  { spk: 'owen', text: 'Both. I turned to my left. Nobody there. Then I looked down.', hold: .5,
    shots: [
      { set: 'street', w: 1, act: (S) => { street(S, { pru: { x: -6, z: 4.0, walk: true, expr: 'neutral' } }); owen(S, { x: -1.8, expr: 'worried', head: [.6, .1] }); }, cam: OFACE_L },
      { set: 'street', w: .8, act: (S) => { street(S, { head: -1.8 }); owen(S, { x: -1.8, expr: 'scared', head: [.4, .55] }); }, cam: OFACE_L, fx: { hum: .5 } },
    ] },
  { spk: 'owen', text: 'Footprints. Wet, bare footprints, right beside mine. Fresh ones. Matching me step for step the whole way from the bus stop.', hold: .5,
    shots: [
      { set: 'street', w: 1.2, act: (S) => { street(S, { head: -1.8 }); owen(S, { x: -1.8, expr: 'scared', head: [.4, .55] }); }, cam: { p: [-3.4, .9, 2.4], p2: [-3.2, .85, 2.5], l: [-1.4, .1, 3.7], fov: 46, ap: .004, focus: 2.2 }, fx: { hum: .7 }, sfx: [[.2, 'sting', .35]] },
      { set: 'street', w: 1, act: (S) => { street(S, { head: -1.8 }); owen(S, { x: -1.8, expr: 'scared', head: [.4, .4] }); }, cam: { p: [-6.0, 3.0, 2.0], p2: [-5.6, 3.1, 2.1], l: [-2.0, .1, 3.6], fov: 44, ap: .001 } },
    ] },
  { spk: 'owen', text: 'I took one step. A new print appeared next to me, with a little splash. I stopped. It stopped.', hold: .5,
    shots: [
      { set: 'street', w: 1.4, act: (S, u) => { const k = smooth(seg(u, .15, .45)); street(S, { head: -1.8 + (u > .3 ? STRIDE : 0) }); owen(S, { x: -1.8 + k * STRIDE, walk: k > 0 && k < 1 ? S.t : undefined, expr: 'scared', head: [.3, .45] }); }, cam: { p: [1.4, 1.8, 1.6], p2: [1.3, 1.75, 1.8], l: [-1.4, .3, 3.8], fov: 48, ap: .002 }, sfx: [[.25, 'step', .4], [.32, 'clink', .15]] },
    ] },
  { spk: 'owen', text: 'Then the footprints kept going without me. Down the block, faster and faster. And they turned up the front walk of my house.', hold: .5,
    shots: [
      { set: 'street', w: 1.2, act: (S, u) => { street(S, { head: lerp(-1.2, 11.4, smooth(u)) }); owen(S, { x: -1.2, expr: 'shocked', head: [-.1, .2] }); }, cam: { p: [-4.4, 3.4, 6.2], p2: [-4.2, 3.5, 6.1], l: [6, .2, 3.6], fov: 40, ap: .0008, focus: 9 }, sfx: [[.2, 'step', .2], [.35, 'step', .2], [.48, 'step', .2], [.58, 'step', .2], [.66, 'step', .2]] },
      { set: 'street', w: 1, act: (S, u) => { street(S, { head: lerp(11.4, 11.4 + 12 * STRIDE / 2, u) }); owen(S, { x: -1.2, expr: 'shocked' }); }, cam: { p: [8.0, 2.6, 2.6], p2: [8.2, 2.6, 2.9], l: [12.0, .6, 8.0], fov: 46, ap: .001, focus: 6 } },
    ] },
  { spk: 'owen', text: "My front door swung open by itself. The prints went inside. The door shut. And I heard my deadbolt turn. From the inside.", hold: 1.6, tail: .6,
    shots: [
      { set: 'street', w: 1.3, act: (S, u) => { const op = smooth(seg(u, .05, .3)) - smooth(seg(u, .62, .78)); street(S, { head: 99, door: op * 1.3, win: u > .85 ? 2.2 : 0 }); owen(S, { x: -1.2, expr: 'shocked' }); }, cam: { p: [9.0, 2.2, 3.4], p2: [9.3, 2.2, 3.9], l: [12.0, 1.2, 9.4], fov: 46, ap: .002, focus: 6 }, fx: { hum: .9 }, sfx: [[.08, 'creak', .5], [.7, 'doors', .5], [.82, 'drawer', .4]] },
      { set: 'street', w: 1.2, act: (S) => { street(S, { head: 99, porchOff: true, win: 2.2 }); owen(S, { x: -1.2, expr: 'scared', noBlink: true, head: [.2, .05] }); }, cam: OFACE, fx: { glitch: [[.55, .35, 1.0]] }, sfx: [[.55, 'hit', .8], [.55, 'sting', .6]] },
    ] },
];
ep.end = { l1: 'SOMEONE CAME HOME...', l3: 'BUT WHO?', cta: 'Follow for Part 2 ↓', dur: 4.0 };
ep.upload = {
  title: 'My neighbor said "evening to you both"… I was alone 👣😨 #shorts',
  description: "Walking home after a storm, my neighbor stepped off the curb to pass, not around me but around the empty space beside me. \"Evening to you both.\"\nThen I looked down: wet bare footprints next to mine, matching me step for step. They kept going without me, up to my house, and my front door opened by itself. Part 2 coming.\n\n#r-shortz #glitchfiles #glitchinthematrix #creepy #scarystories #footprints #storytime #unexplained #shorts",
  tags: 'r-shortz, glitchfiles, glitchinthematrix, creepy, scarystories, footprints, storytime, unexplained, invisible, animation, shorts, fyp',
};
export default ep;
