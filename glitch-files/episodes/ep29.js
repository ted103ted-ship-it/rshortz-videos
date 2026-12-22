// GLITCH FILES · EP 29 — "The Usual"
// A "strangers at a place I'd never been knew me as a regular" story of the kind r/Glitch_in_the_Matrix is known for, retold in our own words; names, places and details are ours.
import * as THREE from 'three';
import { Char, box, cyl, mat, canvasTex, seg, smooth, lerp, wp, rel, scrawl } from '../engine/lib.js';
import { buildDiner } from './ep4.js';

function initials(c, w, h) { // carved into the tabletop
  c.clearRect(0, 0, w, h); c.strokeStyle = 'rgba(90,70,50,.85)'; c.lineWidth = 7; c.lineCap = 'round';
  c.font = '900 120px Georgia'; c.textAlign = 'center'; c.strokeText('O.M.', w / 2, 140);
  c.strokeStyle = 'rgba(255,255,255,.35)'; c.lineWidth = 2; c.strokeText('O.M.', w / 2 + 3, 137);
}
function framed(c, w, h) { // Customer of the Month
  c.fillStyle = '#2a2018'; c.fillRect(0, 0, w, h); c.fillStyle = '#f6f0e0'; c.fillRect(18, 18, w - 36, h - 36);
  c.fillStyle = '#b01e3a'; c.font = '900 34px Georgia'; c.textAlign = 'center'; c.fillText('CUSTOMER', w / 2, 66); c.fillText('OF THE MONTH', w / 2, 102);
  // photo: him in the booth, blue cap, brown jacket, thumbs up
  c.fillStyle = '#c8202f'; c.fillRect(50, 124, w - 100, 230); c.fillStyle = '#8e1b24'; c.fillRect(50, 290, w - 100, 64);
  c.fillStyle = '#7a4e2a'; c.fillRect(w / 2 - 70, 250, 140, 104); c.fillStyle = '#d8a888'; c.fillRect(w / 2 - 44, 170, 88, 82);
  c.fillStyle = '#2a5a8a'; c.fillRect(w / 2 - 50, 156, 100, 26); c.fillRect(w / 2 - 6, 176, 66, 10);
  c.fillStyle = '#111'; c.fillRect(w / 2 - 24, 204, 9, 9); c.fillRect(w / 2 + 14, 204, 9, 9); c.fillRect(w / 2 - 16, 232, 32, 5);
  c.fillStyle = '#d8a888'; c.fillRect(w / 2 + 70, 230, 26, 40);
  scrawl(c, 'Owen M.', 70, 400, 38, '#1d2c6e', 4);
  c.fillStyle = '#333'; c.font = '800 30px Georgia'; c.fillText('MARCH 2031', w / 2, 456);
}

const ep = {
  key: 'ep29', brand: 'GLITCH FILES', tag: 'GLITCH FILES · EP 29', title: 'THE USUAL', tint: [1.03, 1.0, .97],
  speakers: { owen: { name: 'OWEN', role: 'NARRATION', hi: '#ffcf5a' }, june: { name: 'WAITRESS', role: 'NIGHT SHIFT', hi: '#ff8fb0', color: '#ff8fb0' } },
  init(E) {
    const d = E.sets.diner = buildDiner(), ud = d.userData;
    // register on the counter, and the frame on the wall above it
    d.add(box(.5, .35, .45, mat('#3a3a40', { metal: .5, rough: .4 }), -3.0, 1.24, -2.45)); d.add(box(.4, .14, .3, mat('#c8c8c0'), -3.0, 1.46, -2.5));
    const fr = new THREE.Mesh(new THREE.PlaneGeometry(.62, .78), new THREE.MeshStandardMaterial({ map: canvasTex(400, 500, framed), roughness: .6 })); fr.position.set(-3.0, 2.15, -4.28); d.add(fr); ud.frame = fr;
    const fl = new THREE.PointLight('#ffe2b0', 1.2, 2.5, 2); fl.position.set(-3.0, 2.3, -3.6); d.add(fl);
    // carved initials on the edge of the middle booth's table
    const ini = new THREE.Mesh(new THREE.PlaneGeometry(.3, .12), new THREE.MeshStandardMaterial({ map: canvasTex(400, 160, initials), transparent: true, roughness: .8 })); ini.rotation.x = -Math.PI / 2; ini.position.set(.3, .984, 2.12); d.add(ini); ud.initials = ini;
    const C = E.cast;
    C.owen = new Char({ name: 'owen', skin: '#d8a888', hair: '#5a3a22', hairStyle: 'cap', cap: '#2a5a8a', top: '#7a4e2a', coat: '#7a4e2a', pants: '#3a4050', shoes: '#3a2a1e', beard: '#5a3a22' });
    C.june = new Char({ name: 'june', skin: '#f0d2b8', hair: '#d8b060', hairStyle: 'bun', top: '#8fc8d8', pants: '#8fc8d8', apron: '#ffffff', shoes: '#f4f4f4', blush: true });
    C.cook = new Char({ name: 'cook', skin: '#8a5a3a', hair: '#ffffff', hairStyle: 'cap', cap: '#ffffff', top: '#ffffff', pants: '#333' });
    const P = E.props;
    P.mug = new THREE.Group(); P.mug.add(cyl(.055, .11, mat('#f4f0e8', { rough: .5 }), 0, .055, 0, 14)); P.mug.add(cyl(.05, .01, mat('#3a2010'), 0, .106, 0, 14)); E.scene.add(P.mug);
    P.pot = new THREE.Group(); P.pot.add(cyl(.08, .16, mat('#cfe0e8', { rough: .1 }), 0, -.08, 0, 14)); P.pot.add(cyl(.07, .1, mat('#3a2010'), 0, -.11, 0, 14)); P.pot.add(cyl(.05, .05, mat('#e07a20'), 0, .02, 0, 12)); E.scene.add(P.pot);
    P.plate = new THREE.Group(); P.plate.add(cyl(.15, .015, mat('#ffffff', { rough: .3 }), 0, .008, 0, 18));
    for (const x of [-.05, .05]) { P.plate.add(cyl(.045, .012, mat('#fffaf0'), x, .02, -.02, 12)); P.plate.add(cyl(.018, .014, mat('#f0b020'), x, .025, -.02, 10)); }
    P.plate.add(box(.1, .015, .08, mat('#c08a50'), 0, .02, .07)); E.scene.add(P.plate);
  },
};

// ---------- staging ----------
const OWEN = { x: 0, z: 1.0, ry: 0, sit: true, seatH: .52 };
const scene = (S, o = {}) => {
  S.c.cook.pose({ x: -1, z: -4.9, ry: 0, t: S.t, head: [Math.sin(S.t * .7) * .3, .1], armR: [-1.2, 0], armL: [-1.1, 0] });
  const P = S.p; P.mug.visible = o.mug ?? true; P.mug.position.set(.15, .985, 1.45);
  P.plate.visible = !!o.plate; P.plate.position.set(-.15, .985, 1.55);
  P.pot.visible = false; S.set.userData.initials.visible = !!o.ini;
  if (o.pot) { const h = S.c.june.handR; if (P.pot.parent !== h) S.c.june.hold(P.pot); P.pot.visible = true; P.pot.position.set(0, -.12, .06); P.pot.rotation.set(o.pour ?? 0, 0, 0); }
  S.c.june.pose({ visible: false });
};
const owen = (S, o = {}) => S.c.owen.pose({ ...OWEN, t: S.t, armL: [-1.0, .1], armR: [-1.0, -.1], head: [0, .05], expr: 'neutral', ...o });
const june = (S, o = {}) => S.c.june.pose({ x: -.95, z: 1.75, ry: Math.PI / 2, t: S.t, expr: 'happy', ...o });
const OWEN_F = { p: [.6, 2.2, 3.25], p2: [.5, 2.18, 3.15], l: S => wp(S.c.owen.head, 0, -.25, 0), fov: 56, ap: .003 };           // across the booth onto him
const JUNE_F = { p: [1.6, 2.25, 3.05], p2: [1.45, 2.22, 3.0], l: S => wp(S.c.june.head, 0, -.3, 0), fov: 52, ap: .003 };              // past him onto her

ep.beats = [
  { spk: 'owen', text: "I drive a truck overnight. Last week, my route sent me down a highway I'd never taken. At three in the morning, I pulled into a little diner.", flag: 'MONDAY · 3:05 AM', hold: .2,
    shots: [
      { set: 'diner', w: 1.4, amb: 'shop', act: (S, u) => { const k = smooth(seg(u, .05, .75)); scene(S, { mug: false }); S.c.owen.pose({ x: lerp(4.2, .9, k), z: lerp(-.6, .45, k), ry: lerp(-1.4, -2.0, k), walk: u < .75 ? S.t : null, t: S.t }); if (u > .8) owen(S, { head: [.3, 0] }); },
        cam: { p: [-4.4, 2.5, 2.9], p2: [-4.0, 2.4, 2.6], l: [1.4, 1.1, -.4], fov: 50, ap: .0015 }, fx: { fadeIn: .5 } },
      { set: 'diner', w: 1, act: (S) => { scene(S, { mug: false }); owen(S, { head: [.4, .1] }); }, cam: { p: [2.4, 2.4, 3.1], p2: [2.1, 2.3, 3.0], l: [-.2, 1.3, 1.2], fov: 52, ap: .002 } },
    ] },
  { spk: 'owen', text: "I'd never been there in my life. But the waitress smiled like she knew me, and poured my coffee before I said a word.",
    shots: [
      { set: 'diner', w: 1, act: (S) => { scene(S, { mug: false }); owen(S, { expr: 'suspicious' }); june(S, { head: [-.15, .15], armR: [-.6, -.1] }); }, cam: JUNE_F },
      { set: 'diner', w: 1.2, act: (S, u) => { scene(S, { pot: true, pour: lerp(0, -1.1, smooth(seg(u, .1, .4))) }); owen(S, { head: [0, .2] }); june(S, { head: [-.1, .4], armR: [-1.2, -.35] }); }, cam: JUNE_F, sfx: [[.4, 'clink', .4]] },
    ] },
  { spk: 'june', text: 'The usual, Owen? Two eggs over easy, rye toast, no butter.',
    shots: [{ set: 'diner', w: 1, act: (S) => { scene(S); owen(S); june(S, { head: [-.15, .15], armR: [-1.3, -.2], armL: [-1.35, .3] }); }, cam: JUNE_F }] },
  { spk: 'owen', text: "That is exactly what I always order. But I never told her my name. I wasn't wearing a name tag.",
    shots: [
      { set: 'diner', w: 1, act: (S) => { scene(S); owen(S, { expr: 'shocked', noBlink: true, head: [-.6, .05] }); june(S); }, cam: OWEN_F, fx: { hum: .5 } },
      { set: 'diner', w: 1, act: (S) => { scene(S); owen(S, { expr: 'worried', head: [-.6, .3], armR: [-.4, .1] }); june(S); }, cam: { p: [1.7, 2.1, 2.7], p2: [1.6, 2.08, 2.6], l: S => wp(S.c.owen.head, 0, -.25, 0), fov: 52, ap: .003 } },
    ] },
  { spk: 'owen', text: "She said I'd been coming in every night at three for almost a year. Same booth. Then she tapped the table, and there, carved into the edge, were my initials.",
    shots: [
      { set: 'diner', w: 1, act: (S) => { scene(S); owen(S, { head: [-.6, .1] }); june(S, { expr: 'happy', head: [-.1, .1] }); }, cam: { p: [2.6, 2.3, -.4], p2: [2.4, 2.25, -.3], l: [-.4, 1.3, 1.5], fov: 52, ap: .002 } },
            { set: 'diner', w: 1.6, act: (S) => { scene(S, { ini: true }); owen(S, { head: [0, .45] }); june(S); }, cam: { p: [.3, 1.5, 2.6], p2: [.3, 1.42, 2.5], l: [.3, .98, 2.12], fov: 40, ap: .008 }, fx: { hum: .8 }, sfx: [[.1, 'knock', .3], [.35, 'knock', .3]] },
    ] },
  { spk: 'owen', text: 'Then I saw the frame above the register. Customer of the Month. A photo of me, in this booth, in this jacket.',
    shots: [
      { set: 'diner', w: 1, act: (S, u) => { scene(S, { ini: true }); owen(S, { head: [lerp(-.6, -2.4, smooth(seg(u, .1, .6))), -.1], ry: lerp(0, -.5, smooth(seg(u, .1, .6))), expr: 'suspicious' }); june(S); }, cam: { p: [.55, 2.65, 2.4], p2: [.45, 2.6, 2.1], l: [-3.0, 2.0, -4.28], fov: 42, ap: .002 } },
      { set: 'diner', w: 1.4, act: (S) => { scene(S, { ini: true }); owen(S, { ry: -.5 }); june(S); }, cam: { p: [-3.0, 2.15, -2.9], p2: [-3.0, 2.15, -3.25], l: [-3.0, 2.15, -4.28], fov: 48, ap: .005 }, fx: { hum: 1 } },
    ] },
  { spk: 'owen', text: 'And under it, the date. March, twenty thirty-one.',
    shots: [
      { set: 'diner', w: 1, act: (S) => { scene(S, { ini: true }); owen(S, { ry: -.5 }); june(S); }, cam: { p: [-3.0, 1.95, -3.55], p2: [-3.0, 1.93, -3.7], l: [-3.0, 1.88, -4.28], fov: 40, ap: .008 }, fx: { glitch: [[.4, .15, .6]] } },
      { set: 'diner', w: 1, act: (S) => { scene(S, { ini: true }); owen(S, { ry: -.5, head: [-1.9, -.1], expr: 'scared', noBlink: true }); june(S); }, cam: { p: [-1.9, 2.1, -1.2], p2: [-1.8, 2.08, -1.1], l: S => wp(S.c.owen.head, 0, -.15, 0), fov: 44, ap: .004 }, fx: { hum: 1.1 } },
    ] },
  { spk: 'owen', text: 'I asked her what year it was. She just laughed, and said I ask her that every single night.',
    shots: [
      { set: 'diner', w: 1, act: (S) => { scene(S, { ini: true }); owen(S, { expr: 'scared', head: [-.6, .05] }); june(S, { head: [-.15, .15], expr: 'happy' }); }, cam: OWEN_F },
      { set: 'diner', w: 1, act: (S) => { scene(S, { ini: true }); owen(S, { expr: 'scared', head: [-.6, .05] }); june(S, { head: [-.15 + Math.sin(S.t * 7) * .06, .05], expr: 'happy' }); }, cam: JUNE_F },
    ] },
  { spk: 'june', text: "And every night, you make me promise the same thing. Don't let you leave before sunrise. No matter what you see out on that road.", hold: 1.2, tail: .6,
    shots: [
      { set: 'diner', w: 1, act: (S) => { scene(S, { ini: true }); owen(S, { expr: 'scared', head: [-.6, .05], noBlink: true }); june(S, { head: [-.15, .15], expr: 'neutral', noBlink: true }); }, cam: { ...JUNE_F, p: [1.0, 2.2, 2.95], p2: [.9, 2.2, 2.85], fov: 44 }, fx: { hum: 1.3 } },
      { set: 'diner', w: 1, act: (S) => { scene(S, { ini: true }); owen(S, { expr: 'shocked', head: [.5, 0], noBlink: true }); june(S, { head: [-.15, .15], expr: 'blank', noBlink: true }); }, cam: { ...OWEN_F, p2: [.4, 2.1, 2.7], fov: 50 }, fx: { hum: 1.5, glitch: [[1.4, .35, 1.0]] }, sfx: [[1.4, 'hit', .8], [1.4, 'sting', .6]] },
    ] },
];
ep.end = { l1: 'A TIME SLIP...', l3: 'OR A WARNING?', cta: 'Follow for Part 2 ↓', dur: 3.6 };
ep.upload = {
  title: "A diner I'd never been to knew my usual order… and had my photo from 2031 ☕ #shorts",
  description: "3 AM, a highway I'd never driven, a diner I'd never seen. The waitress poured my coffee and asked if I wanted the usual. ☕\nShe knew my name. My initials were carved into the booth. And above the register, my photo: Customer of the Month, March 2031.\nThen she told me what I make her promise every night. Part 2 coming.\n\n#r-shortz #glitchfiles #glitchinthematrix #creepy #scarystories #timeslip #diner #storytime #unexplained #shorts",
  tags: 'r-shortz, glitchfiles, glitchinthematrix, creepy, scarystories, timeslip, diner, storytime, unexplained, animation, shorts, fyp',
};
export default ep;
