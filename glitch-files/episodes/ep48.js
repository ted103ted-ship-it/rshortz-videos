// GLITCH FILES · EP 48 — "Not Loaded"
// A "I walked past the end of my street and found where the world wasn't finished yet" story of the kind r/Glitch_in_the_Matrix is known for, retold in our own words; names, street and details are ours.
import * as THREE from 'three';
import { Char, box, mat, canvasTex, smooth, lerp, wp } from '../engine/lib.js';
import { buildStreet } from './ep38.js';

const VOID_X = 37, GRID_X = 30;
function addEdge(g) {
  const ud = g.userData;
  // flat grid ground where the road "stops being a road"
  const gridT = canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#7c7e82'; c.fillRect(0, 0, w, h); c.strokeStyle = '#9a9ca0'; c.lineWidth = 2; for (let i = 0; i <= 256; i += 32) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i, h); c.moveTo(0, i); c.lineTo(w, i); c.stroke(); } }, { repeat: [7, 30] });
  const gm = new THREE.MeshBasicMaterial({ map: gridT }); const ground = new THREE.Mesh(new THREE.PlaneGeometry(VOID_X - GRID_X + 1, 60), gm); ground.rotation.x = -Math.PI / 2; ground.position.set((GRID_X + VOID_X) / 2, .16, 0); g.add(ground);
  // the gray: an unlit wall of nothing past the edge
  const voidM = new THREE.MeshBasicMaterial({ color: '#8a8c90', fog: false });
  const v = new THREE.Mesh(new THREE.BoxGeometry(100, 80, 200), voidM); v.position.set(VOID_X + 50, 20, 0); g.add(v);
  ud.voidM = voidM;
  // half a house: outlines only
  const wire = new THREE.MeshBasicMaterial({ color: '#e8eef4', wireframe: true });
  const hh = new THREE.Group(); hh.position.set(33.5, 0, 11.5); hh.rotation.y = Math.PI; g.add(hh);
  hh.add(new THREE.Mesh(new THREE.BoxGeometry(7, 4.6, 6, 3, 2, 3), wire).translateY(2.3));
  const roof = new THREE.Mesh(new THREE.ConeGeometry(5.0, 2.2, 4, 1), wire); roof.position.y = 5.7; roof.rotation.y = Math.PI / 4; roof.scale.set(1, 1, .85); hh.add(roof);
  hh.add(new THREE.Mesh(new THREE.BoxGeometry(1.1, 2.2, .1), wire).translateZ(3.02).translateY(1.1));
  // an untextured mailbox
  g.add(box(.08, 1.1, .08, mat('#9a9ca0', { rough: 1 }), 31.6, .55, 5.3)); g.add(box(.5, .35, .3, mat('#b8bac0', { rough: 1 }), 31.6, 1.2, 5.3));
  // street lamps and their glow boxes, so they can go out one by one
  ud.lamps = [];
  g.traverse(o => { if (o.isSpotLight) ud.lamps.push({ l: o, x: o.position.x, base: o.intensity }); });
  g.traverse(o => { if (o.isMesh && Math.abs(o.position.y - 4.12) < .01 && o.material.emissive && o.material.emissiveIntensity > 1) { o.material = o.material.clone(); const L = ud.lamps.find(q => Math.abs(q.x - o.position.x) < .1 && Math.abs(q.l.position.z - o.position.z) < .1); if (L) L.m = o.material; } });
  ud.setLamps = (k) => { // k: 0 = all on, 1 = all out (from +x end back toward the start)
    ud.lamps.forEach(L => { const order = (24 - L.x) / 48; const on = k < order + .05 ? 1 : 0; L.l.intensity = L.base * on; if (L.m) L.m.emissiveIntensity = 1.6 * on; });
  };
}

const ep = {
  key: 'ep48', brand: 'GLITCH FILES', tag: 'GLITCH FILES · EP 48', title: 'NOT LOADED', tint: [.98, 1.0, 1.04],
  speakers: {
    rhea: { name: 'RHEA', role: 'NARRATION', hi: '#ffb88a' },
    work: { name: 'WORKER', role: 'THE EDGE', hi: '#c8d0d8', color: '#c8d0d8' },
  },
  init(E) {
    const g = buildStreet(); addEdge(g); E.sets.street = g;
    const C = E.cast;
    C.rhea = new Char({ name: 'rhea', skin: '#e8c0a0', hair: '#8a3a20', hairStyle: 'ponytail', top: '#3a6a5a', coat: '#2a3a4a', pants: '#2a2a32', shoes: '#e8e8e8' });
    C.work = new Char({ name: 'work', skin: '#c8c8c8', hair: '#8a8c90', hairStyle: 'cap', cap: '#8a8c90', top: '#9a9ca0', pants: '#9a9ca0', shoes: '#6a6c70' });
    const P = E.props;
    P.clip = new THREE.Group(); P.clip.add(box(.26, .34, .02, mat('#8a6a42', { rough: .7 }))); P.clip.add(box(.22, .28, .005, mat('#f2f2ee'), 0, -.01, .013)); P.clip.add(box(.1, .04, .03, mat('#b8bcc0', { metal: .8 }), 0, .16, .01)); E.scene.add(P.clip);
  },
};

// ---------- staging ----------
const STOP = { x: 29.2, z: 3.8, ry: Math.PI / 2 }, WSTAND = { x: 31.6, z: 3.2, ry: -Math.PI / 2 - .2 };
const U = S => S.set.userData;
const street = (S, o = {}) => { const u = U(S); u.setSame(false); u.setWave(false, S.t); u.setDoors(0); u.setLamps(o.lamps || 0); };
const rhea = (S, o = {}) => S.c.rhea.pose({ ...STOP, t: S.t, expr: 'neutral', head: [0, .05], ...o });
const work = (S, o = {}) => {
  if (o.hide) { S.c.work.pose({ visible: false }); S.p.clip.visible = false; return; }
  S.c.work.pose({ ...WSTAND, t: S.t, expr: 'neutral', head: [0, .05], armL: [-.8, .35], armR: [-.3, -.1], ...o });
  const v = wp(S.c.work.handL); S.p.clip.visible = true; S.p.clip.position.set(v[0], v[1] + .05, v[2]); S.p.clip.rotation.set(-1.1, S.c.work.root.rotation.y, 0);
};
const BEHIND = { p: [14, 2.6, 7.4], p2: [17, 2.5, 7.0], l: [34, 1.6, 2.5], fov: 44, ap: .0008, focus: 14 };
const RFACE = { p: S => wp(S.c.rhea.head, 2.4, -.1, .9), p2: S => wp(S.c.rhea.head, 2.2, -.1, .8), l: S => wp(S.c.rhea.head, 0, -.15, 0), fov: 44, ap: .004 };
const OVER = { p: [26.6, 2.0, 5.4], p2: [27.2, 1.95, 5.1], l: [36, 1.4, 2.0], fov: 48, ap: .001, focus: 6 };
const WFACE = { p: [29.0, 1.9, 1.4], p2: [29.2, 1.9, 1.5], l: S => wp(S.c.work.head, 0, -.15, 0), fov: 36, ap: .004 };
const TWO = { p: [30.4, 2.3, -2.6], p2: [30.4, 2.25, -2.3], l: [30.4, 1.3, 3.5], fov: 56, ap: .002 };

ep.beats = [
  { spk: 'rhea', text: "I couldn't sleep, so at two in the morning I went for a walk. Down Maple Court, past the last house. Further than I'd ever gone before.", flag: 'WEDNESDAY · 2:04 AM', hold: .2,
    shots: [
      { set: 'street', w: 1.4, amb: 'road', act: (S, u) => { street(S); rhea(S, { x: lerp(12, 22, u), walk: S.t }); work(S, { hide: true }); }, cam: { p: [6, 2.6, 7.6], p2: [9, 2.5, 7.4], l: S => wp(S.c.rhea.head, 3, -.6, -1), fov: 44, ap: .001 }, fx: { fadeIn: .6 }, sfx: [[.2, 'step', .2], [.5, 'step', .2], [.8, 'step', .2]] },
      { set: 'street', w: 1, act: (S, u) => { street(S); rhea(S, { x: lerp(22, 25.5, u), walk: S.t }); work(S, { hide: true }); }, cam: RFACE },
    ] },
  { spk: 'rhea', text: 'Past the last streetlight, the road stopped being a road. The asphalt went smooth and gray. No cracks. Just thin lines, in a perfect grid.', hold: .3,
    shots: [
      { set: 'street', w: 1.2, act: (S, u) => { street(S); rhea(S, { x: lerp(25.5, STOP.x, smooth(u)), walk: u < .9 ? S.t : null }); work(S, { hide: true }); }, cam: BEHIND },
      { set: 'street', w: 1, act: (S) => { street(S); rhea(S, { head: [0, .5], expr: 'worried' }); work(S, { hide: true }); }, cam: { p: [30.2, 1.2, 4.6], p2: [30.6, 1.0, 4.4], l: [33, .2, 2.5], fov: 50, ap: .002 } },
    ] },
  { spk: 'rhea', text: 'There was a house out there, but only half of one. Just thin white outlines, like a drawing of a house, where the walls should be.', hold: .3,
    shots: [
      { set: 'street', w: 1.2, act: (S) => { street(S); rhea(S, { head: [-.6, -.1], expr: 'worried' }); work(S, { hide: true }); }, cam: { p: [27.0, 2.2, 1.6], p2: [27.4, 2.3, 1.9], l: [33.5, 2.6, 11.5], fov: 50, ap: .001, focus: 9 }, fx: { hum: .5 } },
      { set: 'street', w: 1, act: (S) => { street(S); rhea(S, { head: [-.6, -.1], expr: 'scared' }); work(S, { hide: true }); }, cam: RFACE },
    ] },
  { spk: 'rhea', text: 'And past that, nothing. Not dark. Not fog. Just gray, forever. No stars above it. No sound at all.', hold: .6,
    shots: [
      { set: 'street', w: 1.3, act: (S) => { street(S); rhea(S, { expr: 'scared' }); work(S, { hide: true }); }, cam: OVER, fx: { hum: .9 }, sfx: [[.1, 'drone', .35]] },
    ] },
  { spk: 'rhea', text: 'I was about to turn back when someone walked out of the gray. A man in gray coveralls, carrying a clipboard.', hold: .2,
    shots: [
      { set: 'street', w: 1.3, act: (S, u) => { const k = smooth(u * 1.15); street(S); rhea(S, { expr: 'scared' }); work(S, { x: lerp(VOID_X + .3, WSTAND.x, k), z: lerp(2.6, WSTAND.z, k), ry: k < .97 ? -Math.PI / 2 : WSTAND.ry, walk: k < .97 ? S.t : null }); }, cam: OVER, sfx: [[.3, 'step', .25], [.5, 'step', .25], [.7, 'step', .25]] },
    ] },
  { spk: 'work', text: "Oh. Sorry, ma'am. We don't usually get anybody out this far.", hold: .4,
    shots: [
      { set: 'street', w: 1, act: (S) => { street(S); rhea(S, { expr: 'scared', head: [.2, .05] }); work(S, { expr: 'happy' }); }, cam: WFACE },
    ] },
  { spk: 'rhea', text: 'He looked down at his clipboard. Then back up at me. Like he was checking me against a list.', hold: .3,
    shots: [
      { set: 'street', w: 1, act: (S, u) => { street(S); rhea(S, { expr: 'scared', head: [.2, .05] }); work(S, { head: [0, u < .5 ? .5 : .05] }); }, cam: TWO, sfx: [[.3, 'paper', .4]] },
      { set: 'street', w: 1, act: (S) => { street(S); rhea(S, { expr: 'scared', head: [.2, .05] }); work(S, { head: [0, .05] }); }, cam: RFACE },
    ] },
  { spk: 'work', text: "Huh. That's strange. You're not supposed to be loaded in until Thursday.", hold: .5,
    shots: [
      { set: 'street', w: 1, act: (S) => { street(S); rhea(S, { expr: 'scared', head: [.2, .05] }); work(S, { expr: 'blank', noBlink: true }); }, cam: WFACE, fx: { hum: 1.0 } },
    ] },
  { spk: 'rhea', text: 'Behind me, one by one, the streetlights on Maple Court started going out. And they were coming closer.', hold: 1.6, tail: .6,
    shots: [
      { set: 'street', w: 1.3, act: (S, u) => { street(S, { lamps: smooth(u) }); rhea(S, { expr: 'shocked', head: [1.0, .05], ry: STOP.ry + .6 }); work(S, { expr: 'blank', noBlink: true }); }, cam: { p: [33.5, 2.4, 5.2], p2: [34.0, 2.6, 5.4], l: [8, 2.4, 2.0], fov: 46, ap: .001, focus: 12 }, sfx: [[.25, 'buzz', .3], [.5, 'buzz', .35], [.75, 'buzz', .4]] },
      { set: 'street', w: 1.2, act: (S) => { street(S, { lamps: 1 }); rhea(S, { expr: 'scared', noBlink: true, head: [.2, .05] }); work(S, { expr: 'blank', noBlink: true }); }, cam: RFACE, fx: { glitch: [[.55, .35, 1.0]] }, sfx: [[.55, 'hit', .8], [.55, 'sting', .6]] },
    ] },
];
ep.end = { l1: 'THE END OF THE STREET...', l3: 'OR THE END OF THE MAP?', cta: 'Follow for Part 2 ↓', dur: 4.0 };
ep.upload = {
  title: 'I walked past the end of my street… and the world just stopped 😶 #shorts',
  description: "2 AM walk, past the last house on my street. The road turned into a flat gray grid. Half a house drawn in outlines. Then nothing but gray.\nA man in gray coveralls walked out of it with a clipboard, checked his list, and said: you're not supposed to be loaded in until Thursday. Part 2 coming.\n\n#r-shortz #glitchfiles #glitchinthematrix #simulation #creepy #scarystories #storytime #unexplained #liminal #shorts",
  tags: 'r-shortz, glitchfiles, glitchinthematrix, simulation, creepy, scarystories, storytime, unexplained, liminal, animation, shorts, fyp',
};
export default ep;
