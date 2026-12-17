// GLITCH FILES · EP 22 — "Knock Back"
// A "something knocks on a wall that has nothing behind it" story of the kind r/Glitch_in_the_Matrix is known for, retold in our own words; names and details are ours.
import * as THREE from 'three';
import { Char, seg, smooth, lerp, clamp, wp, rel } from '../engine/lib.js';
import { buildApartment } from './ep19.js';

const ep = {
  key: 'ep22', brand: 'GLITCH FILES', tag: 'GLITCH FILES · EP 22', title: 'KNOCK BACK', tint: [.98, 1.0, 1.06],
  speakers: { hana: { name: 'HANA', role: 'NARRATION', hi: '#9fc8ff' }, wall: { name: '???', role: 'THROUGH THE WALL', hi: '#ff7a8a', color: '#ff7a8a' } },
  init(E) {
    const apt = E.sets.apt = buildApartment();
    const warm = new THREE.PointLight('#ffcf90', 1.3, 5, 1.6); warm.position.set(5.0, 1.1, -2.9); apt.userData.bedroom.add(warm);
    const fillB = new THREE.PointLight('#b8c8ff', .9, 6, 1.5); fillB.position.set(5.2, 2.8, .2); apt.userData.bedroom.add(fillB);
    E.cast.hana = new Char({ name: 'hana', skin: '#e8c0a0', hair: '#2a1a12', hairStyle: 'ponytail', top: '#8a9ab8', pants: '#5a6a8a', shoes: '#e8e0d8' });
  },
};

// ---------- staging ----------
const D = S => S.set.userData;
const night = S => { const d = D(S); d.setKitchen(false); d.setBedDoor(1.2); d.lamp.intensity = .4; d.fill.intensity = .3; d.hallLamp.intensity = 0; for (const m of d.bedroom.children) if (m.isMesh && Math.abs(m.position.z - 1.0) < .01 && Math.abs(m.position.y - 1.6) < .2) m.visible = false; };
const BED = { x: 6.4, z: -.75, ry: Math.PI / 2, sit: true, seatH: .5 };          // sitting on the bed's foot edge, facing the wall
const WALL = { x: 6.95, z: -.45, ry: Math.PI / 2 };                                // standing at the wall
const knockArm = (lt, times) => { let a = -1.45; for (const k of times) { const d = lt - k; if (d > -.12 && d < .12) a -= .25 * Math.cos(d / .12 * Math.PI / 2); } return a; };
const SPOT = [7.44, 1.45, -.45];

ep.beats = [
  { spk: 'hana', text: 'Every night this week, at exactly 3:07 in the morning, something has knocked on my bedroom wall.', flag: 'MONDAY · 3:07 AM', hold: .2,
    shots: [
      { set: 'apt', w: 1.3, act: (S) => { night(S); S.c.hana.pose({ ...BED, t: S.t, head: [.1, .05], expr: 'worried', armL: [-.4, .1], armR: [-.4, -.1] }); }, cam: { p: [4.8, 2.4, 2.6], p2: [5.0, 2.35, 2.3], l: [6.9, 1.1, -1.0], fov: 55, ap: .0012 }, fx: { fadeIn: .6 }, sfx: [[2.2, 'knock', .5], [3.0, 'knock', .5]] },
      { set: 'apt', w: 1, act: (S) => { night(S); S.c.hana.pose({ ...BED, t: S.t, head: [.1, .05], expr: 'scared', armL: [-.4, .1], armR: [-.4, -.1] }); }, cam: { p: [7.2, 1.9, 1.9], p2: [7.15, 1.88, 1.7], l: S => wp(S.c.hana.head, 0, -.2, 0), fov: 46, ap: .002, shake: .004 } },
    ] },
  { spk: 'hana', text: 'Two knocks. Slow. Always the same spot, right above my bed.',
    shots: [{ set: 'apt', w: 1, act: (S) => { night(S); S.c.hana.pose({ ...BED, t: S.t, head: [0, -.15], expr: 'scared', noBlink: true }); }, cam: { p: [5.3, 1.8, .6], p2: [5.7, 1.75, .4], l: SPOT, fov: 46, ap: .003, focus: 1.0 }, sfx: [[.6, 'knock', .55], [1.6, 'knock', .55]] }] },
  { spk: 'hana', text: 'The thing is, that is an outside wall. I live on the fourth floor. On the other side, there is nothing but air.',
    shots: [
      { set: 'apt', w: 1.2, act: (S) => { night(S); S.c.hana.pose({ ...BED, t: S.t, head: [-.5, -.1], expr: 'worried' }); }, cam: { p: [5.2, 1.9, -2.2], p2: [5.4, 1.85, -2.3], l: [5.8, 1.6, -3.6], fov: 46, ap: .002 } },
      { set: 'apt', w: 1, act: (S) => { night(S); S.c.hana.pose({ ...BED, t: S.t, head: [0, -.05], expr: 'worried' }); }, cam: { p: [7.2, 1.9, -2.9], p2: [7.15, 1.88, -2.8], l: S => wp(S.c.hana.head, 0, -.15, 0), fov: 50, ap: .003 } },
    ] },
  { spk: 'hana', text: 'Last night, I did not hide under the blanket. I got up, and I knocked back. Two knocks.', flag: 'THURSDAY · 3:07 AM',
    shots: [
      { set: 'apt', w: 1.1, act: (S, u) => { night(S); const k = smooth(seg(u, 0, .6)); S.c.hana.pose({ x: lerp(BED.x, WALL.x, k), z: lerp(BED.z, WALL.z, k), ry: Math.PI / 2, sit: u < .15, seatH: .5, walk: u > .15 && u < .6 ? S.t : null, t: S.t, expr: 'worried' }); }, cam: { p: [5.6, 2.1, 2.8], p2: [5.8, 2.05, 2.6], l: [6.8, 1.2, -.6], fov: 52, ap: .0015 } },
      { set: 'apt', w: 1.1, act: (S) => { night(S); S.c.hana.pose({ ...WALL, t: S.t, armR: [knockArm(S.lt, [.6, 1.5]), -.15], expr: 'worried' }); }, cam: { p: [7.35, 1.75, 2.6], p2: [7.35, 1.73, 2.4], l: [7.05, 1.6, -.45], fov: 40, ap: .003 }, sfx: [[.6, 'knock', .6], [1.5, 'knock', .6]] },
    ] },
  { spk: 'hana', text: 'It answered. Right away. Two knocks, from the other side.',
    shots: [{ set: 'apt', w: 1, act: (S) => { night(S); S.c.hana.pose({ ...WALL, t: S.t, armR: [-.25, -.1], head: [0, -.05], expr: 'scared', noBlink: true }); }, cam: { p: [7.0, 1.6, 2.2], p2: [7.1, 1.58, 1.8], l: [7.2, 1.5, -.45], fov: 46, ap: .003, shake: .003 }, sfx: [[.5, 'knock', .65], [1.3, 'knock', .65]] }] },
  { spk: 'hana', text: 'So I tried something harder. A rhythm. Knock. Knock-knock. Knock, knock.',
    shots: [{ set: 'apt', w: 1, act: (S) => { night(S); S.c.hana.pose({ ...WALL, t: S.t, armR: [knockArm(S.lt, [2.3, 2.9, 3.15, 3.65, 4.2]), -.15], expr: 'suspicious' }); }, cam: { p: [7.3, 1.85, 2.0], p2: [7.3, 1.84, 1.9], l: S => wp(S.c.hana.head, .2, -.35, 0), fov: 50, ap: .003 }, sfx: [[2.3, 'knock', .6], [2.9, 'knock', .6], [3.15, 'knock', .6], [3.65, 'knock', .6], [4.2, 'knock', .6]] }] },
  { spk: 'hana', text: 'And it finished it for me. The last two beats. As if it already knew the song.',
    shots: [
      { set: 'apt', w: 1, act: (S) => { night(S); S.c.hana.pose({ ...WALL, t: S.t, armR: [-.25, -.1], expr: 'shocked', noBlink: true }); }, cam: { p: [7.35, 1.5, 2.4], p2: [7.38, 1.5, 1.9], l: [7.15, 1.45, -.45], fov: 38, ap: .003, focus: .9 }, fx: { hum: .8 }, sfx: [[.4, 'knock', .7], [1.0, 'knock', .7]] },
      { set: 'apt', w: .9, act: (S) => { night(S); S.c.hana.pose({ ...WALL, t: S.t, ry: Math.PI * .85, armR: [-.25, -.1], head: [.6, 0], expr: 'shocked', noBlink: true }); }, cam: { p: [5.6, 1.9, -1.6], p2: [5.75, 1.88, -1.5], l: S => wp(S.c.hana.head, 0, .05, 0), fov: 44, ap: .004 } },
    ] },
  { spk: 'hana', text: 'I pressed my ear against the wall. And on the other side, very close, I could hear someone breathing.',
    shots: [
      { set: 'apt', w: 1.2, act: (S, u) => { night(S); S.c.hana.pose({ x: lerp(WALL.x, 7.12, smooth(seg(u, 0, .4))), z: WALL.z, ry: Math.PI, t: S.t, armL: [-1.6, -.5], head: [0, 0, -.25 * smooth(seg(u, 0, .4))], expr: 'scared', noBlink: true }); }, cam: { p: [5.9, 1.85, -2.6], p2: [6.1, 1.83, -2.3], l: S => wp(S.c.hana.head, 0, .05, 0), fov: 44, ap: .004 }, fx: { hum: 1 }, sfx: [[.8, 'drone', .4]] },
    ] },
  { spk: 'hana', text: 'Then a whisper. In my own voice. Saying exactly what I was thinking.', tail: .2,
    shots: [{ set: 'apt', w: 1, act: (S) => { night(S); S.c.hana.pose({ x: 7.12, z: WALL.z, ry: Math.PI, t: S.t, armL: [-1.6, -.5], head: [0, 0, -.25], expr: 'shocked', noBlink: true }); }, cam: { p: [6.3, 1.85, -1.5], p2: [6.6, 1.84, -1.1], l: S => wp(S.c.hana.head, 0, .05, 0), fov: 46, ap: .004 }, fx: { hum: 1.2 } }] },
  { spk: 'wall', text: 'Is someone there?', hold: 1.2, tail: .6,
    shots: [
      { set: 'apt', w: 1, act: (S) => { night(S); S.c.hana.pose({ x: 7.12, z: WALL.z, ry: Math.PI, t: S.t, armL: [-1.6, -.5], head: [0, 0, -.25], expr: 'shocked', noBlink: true }); }, cam: { p: [6.3, 1.7, -2.2], p2: [6.5, 1.68, -1.9], l: [7.25, 1.55, -.45], fov: 46, ap: .004, focus: .7 }, fx: { hum: 1.4 } },
      { set: 'apt', w: .8, act: (S) => { night(S); S.c.hana.pose({ x: 7.12, z: WALL.z, ry: Math.PI, t: S.t, armL: [-1.6, -.5], head: [0, 0, -.25], expr: 'shocked', noBlink: true }); }, cam: { p: [6.6, 1.85, -1.4], p2: [6.8, 1.84, -1.0], l: S => wp(S.c.hana.head, 0, .05, 0), fov: 50, ap: .004 }, fx: { glitch: [[.4, .45, 1.2]] }, sfx: [[.4, 'knock', .9], [.4, 'hit', .7], [.45, 'sting', .6]] },
    ] },
];
ep.end = { l1: 'BAD PIPES...', l3: 'OR SOMEONE OUTSIDE?', cta: 'Follow for Part 2 ↓', dur: 3.6 };
ep.upload = {
  title: 'Something knocks on my 4th-floor wall every night at 3:07… so I knocked back 🚪 #shorts',
  description: "Every night at 3:07 AM, two slow knocks on my bedroom wall. It's an outside wall. Fourth floor. 🚪\nLast night I knocked back. It answered. I tapped a rhythm, and it finished it.\nThen I put my ear to the wall and heard a whisper, in my own voice... Part 2 coming.\n\n#r-shortz #glitchfiles #glitchinthematrix #creepy #scarystories #3am #knocking #storytime #unexplained #animation #shorts #fyp",
  tags: 'r-shortz, glitchfiles, glitchinthematrix, creepy, scarystories, 3am, knocking, storytime, unexplained, animation, shorts, fyp',
};
export default ep;
