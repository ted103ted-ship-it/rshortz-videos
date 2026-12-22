// GLITCH FILES · EP 28 — "2:10"
// A "a door appeared in my home that was never there" story of the kind r/Glitch_in_the_Matrix is known for, retold in our own words; names, places and details are ours.
import * as THREE from 'three';
import { Char, box, cyl, mat, glow, seg, smooth, lerp, wp } from '../engine/lib.js';
import { buildApartment } from './ep19.js';

const HD = { x: .3, z: -6.43, w: .74, h: 2.06 }; // the door at the end of the hallway

const ep = {
  key: 'ep28', brand: 'GLITCH FILES', tag: 'GLITCH FILES · EP 28', title: '2:10', tint: [.98, 1.0, 1.05],
  speakers: { cal: { name: 'CAL', role: 'NARRATION', hi: '#9ad0ff' }, him: { name: '???', role: 'IN MY BED', hi: '#ff6a6a', color: '#ff6a6a' } },
  init(E) {
    const apt = E.sets.apt = buildApartment(), ud = apt.userData;
    ud.hemi = apt.children.find(o => o.isHemisphereLight);
    // the hallway's end wall: keep the plain one, and add a copy with a doorway cut in it
    ud.endWall = apt.children.find(o => o.isMesh && Math.abs(o.position.z + 6.5) < .01 && Math.abs(o.position.x - .3) < .01 && o.position.y > 1);
    const paint = ud.endWall.material, H = 3.2, x0 = HD.x - HD.w / 2, x1 = HD.x + HD.w / 2;
    const holed = ud.holed = new THREE.Group(); apt.add(holed);
    holed.add(box(x0 + .3, H, .1, paint, (-.3 + x0) / 2, H / 2, -6.5)); holed.add(box(.9 - x1, H, .1, paint, (x1 + .9) / 2, H / 2, -6.5)); holed.add(box(HD.w, H - HD.h, .1, paint, HD.x, (H + HD.h) / 2, -6.5));
    const trim = mat('#f2eee6', { rough: .6 });
    for (const x of [x0 - .03, x1 + .03]) holed.add(box(.06, HD.h + .03, .12, trim, x, HD.h / 2, -6.44)); holed.add(box(HD.w + .12, .06, .12, trim, HD.x, HD.h + .03, -6.44));
    // what's behind it: warm lamplight
    const beyond = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 2.4), glow('#e8b070', .5)); beyond.position.set(HD.x, 1.2, -6.75); holed.add(beyond);
    ud.door = new THREE.Group(); ud.door.position.set(x0, 0, HD.z); holed.add(ud.door);
    ud.door.add(box(HD.w - .02, HD.h - .02, .045, mat('#f0ece2', { rough: .7 }), HD.w / 2, HD.h / 2, 0));
    ud.door.add(box(HD.w - .14, .5, .01, mat('#e6e0d4', { rough: .8 }), HD.w / 2, 1.55, .026)); ud.door.add(box(HD.w - .14, .7, .01, mat('#e6e0d4', { rough: .8 }), HD.w / 2, .55, .026));
    ud.door.add(box(HD.w - .1, .12, .01, mat('#9a948a', { rough: 1 }), HD.w / 2, .07, .027)); // scuffs
    ud.knob = new THREE.Mesh(new THREE.SphereGeometry(.035, 10, 8), mat('#c9a64a', { metal: .8, rough: .3 })); ud.knob.position.set(HD.w - .08, 1.0, .05); ud.door.add(ud.knob);
    ud.under = box(HD.w - .06, .02, .02, glow('#ffd9a0', 1.2), HD.x, .012, -6.4, { cast: false }); holed.add(ud.under);
    ud.underLight = new THREE.PointLight('#ffd9a0', 0, 2.2, 2); ud.underLight.position.set(HD.x, .1, -6.25); holed.add(ud.underLight);
    ud.doorLight = new THREE.PointLight('#ffd9a0', 0, 5, 1.6); ud.doorLight.position.set(HD.x, 1.4, -6.2); holed.add(ud.doorLight);
    // bedroom lamp + the sleeper's blanket
    ud.bedLamp = new THREE.PointLight('#ffcf90', 0, 4.5, 1.6); ud.bedLamp.position.set(5.0, 1.0, -2.9); apt.add(ud.bedLamp);
    ud.lump = new THREE.Group(); apt.add(ud.lump);
    ud.lump.add(box(1.86, .38, 1.72, mat('#7a8ab0', { rough: 1 }), 6.4, .72, -1.86)); ud.lump.add(box(1.9, .08, .22, mat('#e8e2d6', { rough: 1 }), 6.4, .9, -2.68));
    const C = E.cast;
    C.cal = new Char({ name: 'cal', skin: '#d8a888', hair: '#3a2a1e', hairStyle: 'short', top: '#7a8590', pants: '#3a4a6a', shoes: '#2a2a2a', brow: '#3a2a1e' });
    C.him = new Char({ name: 'him', skin: '#d8a888', hair: '#3a2a1e', hairStyle: 'short', top: '#7a8590', pants: '#3a4a6a', shoes: '#2a2a2a', brow: '#3a2a1e' });
  },
};

// ---------- staging ----------
const D = S => S.set.userData;
// mode: 'night' | 'morning'; door: false (plain wall) | 'shut' | 'lit' | 0..1 (open amount, lit)
const scene = (S, o = {}) => {
  const d = D(S), day = o.mode === 'morning';
  d.setKitchen(false); d.setBedDoor(o.bedDoor ?? .25);
  d.lamp.intensity = day ? 0 : .8; d.fill.intensity = day ? 2.6 : .9; d.hemi.intensity = day ? .9 : .28; d.hallLamp.intensity = day ? .9 : .45;
  const door = o.door ?? false; d.endWall.visible = door === false; d.holed.visible = door !== false;
  const lit = door === 'lit' || typeof door === 'number'; d.under.visible = lit; d.underLight.intensity = lit ? .45 : 0;
  const open = typeof door === 'number' ? door : 0; d.door.rotation.y = open * 1.6; d.doorLight.intensity = open * 1.6;
  d.bedLamp.intensity = o.bedLamp ?? 0; d.lump.visible = !!o.sleeper;
  S.c.him.pose({ visible: false }); S.c.him.root.rotation.x = 0;
  if (o.sleeper) { S.c.him.pose({ x: 6.4, y: .7, z: -1.0, ry: 0, t: S.t, head: o.sleeper.head || [0, 0], expr: o.sleeper.expr || 'blank', noBlink: true }); S.c.him.root.rotation.x = -Math.PI / 2; }
};
const cal = (S, o = {}) => S.c.cal.pose({ x: 2.5, z: -2.45, ry: -Math.PI / 2, t: S.t, expr: 'neutral', ...o });
const HALL = { p: [.42, 1.75, .9], p2: [.4, 1.72, .2], l: [.3, 1.15, -6.4], fov: 40, ap: .0015, focus: 6.5 };      // living room, down the hallway
const DOORC = { p: [.3, 1.5, -4.2], p2: [.3, 1.45, -5.0], l: [.3, 1.05, -6.43], fov: 46, ap: .003 };                 // in the hallway, onto the door

ep.beats = [
  { spk: 'cal', text: "I've lived alone in the same apartment for four years. I know every inch of it. Kitchen. Living room. Bedroom. And a short hallway that ends at a blank wall.", flag: 'TUESDAY · 2:10 AM', hold: .2,
    shots: [
      { set: 'apt', w: 1.4, act: (S, u) => { const k = smooth(seg(u, .05, .8)); scene(S, { bedDoor: 1.2 }); cal(S, { x: lerp(4.6, 2.5, k), z: lerp(-.2, -2.45, k), ry: lerp(-Math.PI / 2, Math.PI, k), walk: u > .05 && u < .8 ? S.t : null, expr: 'neutral' }); }, cam: { p: [-2.6, 2.6, 2.8], p2: [-2.3, 2.5, 2.5], l: [1.8, 1.1, -1.8], fov: 50, ap: .0015 }, fx: { fadeIn: .5 } },
      { set: 'apt', w: 1, act: (S) => { scene(S); S.c.cal.pose({ visible: false }); }, cam: HALL },
    ] },
  { spk: 'cal', text: "Tuesday night I got up for a glass of water. And when I looked down the hallway, the blank wall wasn't blank anymore.",
    shots: [
      { set: 'apt', w: 1.1, act: (S, u) => { scene(S, { door: 'shut' }); cal(S, { armR: u < .5 ? [-1.9, -.15] : null, head: [lerp(-1.0, 0, smooth(seg(u, .5, .8))), u < .5 ? -.3 : 0], expr: u > .7 ? 'suspicious' : 'neutral' }); }, cam: { p: [.2, 2.1, -.7], p2: [.35, 2.08, -.8], l: S => wp(S.c.cal.head, 0, -.2, 0), fov: 44, ap: .003 } },
      { set: 'apt', w: 1, act: (S) => { scene(S, { door: 'shut' }); S.c.cal.pose({ visible: false }); }, cam: { ...HALL, p2: [.38, 1.7, -.2] }, fx: { hum: .6 } },
    ] },
  { spk: 'cal', text: 'There was a door. A plain white door, with a brass knob, right where the wall should be.',
    shots: [
      { set: 'apt', w: 1.2, act: (S) => { scene(S, { door: 'shut' }); S.c.cal.pose({ visible: false }); }, cam: { p: [.3, 1.6, -2.6], p2: [.3, 1.55, -3.4], l: [.3, 1.1, -6.43], fov: 44, ap: .002 }, fx: { hum: .8 }, sfx: [[.2, 'drone', .4]] },
      { set: 'apt', w: 1, act: (S) => { scene(S, { door: 'shut' }); cal(S, { x: 1.6, z: -2.2, ry: -2.6, head: [0, 0], expr: 'worried', noBlink: true }); }, cam: { p: [.4, 1.9, -3.3], p2: [.45, 1.9, -3.2], l: S => wp(S.c.cal.head, 0, -.25, 0), fov: 44, ap: .004 } },
    ] },
  { spk: 'cal', text: 'I walked up and touched it. It was real. The paint was chipped, and the bottom was scuffed, like it had been opened a thousand times.',
    shots: [
      { set: 'apt', w: 1.2, act: (S, u) => { const k = smooth(seg(u, 0, .6)); scene(S, { door: 'shut' }); cal(S, { x: .3, z: lerp(-2.6, -5.0, k), ry: Math.PI, walk: u < .6 ? S.t : null, armR: u > .65 ? [-1.5, -.1] : null, head: [0, .15], expr: 'worried' }); }, cam: { p: [.55, 1.75, -6.3], p2: [.55, 1.72, -6.28], l: S => wp(S.c.cal.head, 0, -.35, 0), fov: 60, ap: .002 }, sfx: [[.1, 'step', .3], [.5, 'step', .3], [.9, 'step', .3]] },
      { set: 'apt', w: 1, act: (S) => { scene(S, { door: 'shut' }); S.c.cal.pose({ visible: false }); }, cam: { p: [.32, 1.25, -5.75], p2: [.38, 1.2, -5.95], l: [.56, .98, -6.4], fov: 46, ap: .006 } },
    ] },
  { spk: 'cal', text: "I didn't open it. I went back to bed, and told myself I was dreaming. In the morning, it was gone. Just wall.",
    shots: [
      { set: 'apt', w: 1, act: (S) => { scene(S, { door: 'shut' }); cal(S, { x: .3, z: -5.0, ry: Math.PI, head: [0, .1], expr: 'worried' }); }, cam: { p: [.6, 1.75, -6.35], p2: [.58, 1.75, -6.33], l: S => wp(S.c.cal.head, 0, -.05, 0), fov: 72, ap: .004 } },
      { set: 'apt', w: 1.2, act: (S) => { scene(S, { mode: 'morning' }); S.c.cal.pose({ visible: false }); }, cam: { ...HALL, p: [-.2, 1.8, .6], p2: [-.18, 1.78, .3], l: [.3, 1.2, -6.4] } },
    ] },
  { spk: 'cal', text: "Wednesday night, at two-ten exactly, I woke up. I didn't need to look. The door was back. And this time, there was light coming from under it.", flag: 'WEDNESDAY · 2:10 AM',
    shots: [
      { set: 'apt', w: 1, act: (S) => { scene(S, { door: 'lit', bedDoor: 1.2 }); cal(S, { x: 3.6, z: -.6, ry: -1.9, head: [0, 0], expr: 'worried', noBlink: true }); }, cam: { p: [1.1, 2.1, .9], p2: [1.25, 2.08, .75], l: S => wp(S.c.cal.head, 0, -.15, 0), fov: 48, ap: .003 } },
      { set: 'apt', w: 1, act: (S) => { scene(S, { door: 'lit' }); S.c.cal.pose({ visible: false }); }, cam: HALL, fx: { hum: .8 } },
      { set: 'apt', w: 1.1, act: (S) => { scene(S, { door: 'lit' }); S.c.cal.pose({ visible: false }); }, cam: { p: [.3, 1.0, -4.4], p2: [.3, .9, -4.8], l: [.3, .2, -6.4], fov: 46, ap: .004 }, fx: { hum: 1 } },
    ] },
  { spk: 'cal', text: 'So I opened it.',
    shots: [{ set: 'apt', w: 1, act: (S, u) => { scene(S, { door: .5 * smooth(seg(u, .25, 1)) }); cal(S, { x: .2, z: -5.2, ry: Math.PI, armR: [-1.4, -.1], expr: 'worried', noBlink: true }); }, cam: { p: [.72, 1.65, -6.32], p2: [.7, 1.62, -6.3], l: S => wp(S.c.cal.head, 0, 0, 0), fov: 70, ap: .002 }, sfx: [[.25, 'creak', .5]] }] },
  { spk: 'cal', text: 'On the other side was a bedroom. My bedroom. Same bed. Same lamp. Same pillows. And someone was asleep in my bed.',
    shots: [
      { set: 'apt', w: 1.2, act: (S) => { scene(S, { bedDoor: -1.4, bedLamp: 2.2, sleeper: {} }); S.c.cal.pose({ visible: false }); }, cam: { p: [3.6, 2.0, -.1], p2: [4.0, 1.95, -.3], l: [6.3, .7, -2.4], fov: 50, ap: .0015 }, fx: { hum: .9, glitch: [[0, .15, .6]] } },
      { set: 'apt', w: 1, act: (S) => { scene(S, { bedDoor: -1.4, bedLamp: 2.2, sleeper: {} }); S.c.cal.pose({ visible: false }); }, cam: { p: [6.4, 2.3, .3], p2: [6.4, 2.1, .0], l: [6.4, .7, -2.6], fov: 42, ap: .003 }, fx: { hum: 1 } },
    ] },
  { spk: 'cal', text: 'Then he turned his head on the pillow, and looked right at me. It was my face.',
    shots: [
      { set: 'apt', w: 1.2, act: (S, u) => { const k = smooth(seg(u, .2, .6)); scene(S, { bedDoor: -1.4, bedLamp: 2.2, sleeper: { head: [0, lerp(0, .7, k)], expr: 'blank' } }); S.c.cal.pose({ visible: false }); }, cam: { p: [6.4, 2.0, -.4], p2: [6.4, 1.95, -.8], l: S => wp(S.c.him.head, 0, 0, 0), fov: 34, ap: .004 }, fx: { hum: 1.2 } },
      { set: 'apt', w: 1, act: (S) => { scene(S, { bedDoor: -1.4, bedLamp: 2.2, sleeper: { head: [0, .7] } }); cal(S, { x: 3.7, z: -.15, ry: Math.PI / 2, head: [0, .1], expr: 'shocked', noBlink: true }); }, cam: { p: [5.9, 2.1, -.9], p2: [5.8, 2.08, -.85], l: S => wp(S.c.cal.head, 0, -.2, 0), fov: 46, ap: .004 }, fx: { glitch: [[.5, .2, .7]] } },
    ] },
  { spk: 'him', text: "Go back to bed. You're not supposed to be awake yet.", hold: 1.2, tail: .6,
    shots: [{ set: 'apt', w: 1, act: (S) => { scene(S, { bedDoor: -1.4, bedLamp: 2.2, sleeper: { head: [0, .7], expr: 'blank' } }); S.c.cal.pose({ visible: false }); }, cam: { p: [6.4, 1.95, -.7], p2: [6.4, 1.9, -.95], l: S => wp(S.c.him.head, 0, 0, 0), fov: 30, ap: .005 }, fx: { hum: 1.5, glitch: [[2.0, .35, 1.0]] }, sfx: [[2.0, 'hit', .8], [2.0, 'sting', .6]] }] },
];
ep.end = { l1: 'A BAD DREAM...', l3: 'OR THE WRONG SIDE?', cta: 'Follow for Part 2 ↓', dur: 3.6 };
ep.upload = {
  title: 'A door shows up at the end of my hallway at 2:10 AM… last night I opened it 🚪 #shorts',
  description: "Four years in the same apartment. My hallway ends at a blank wall. 🚪\nOn Tuesday at 2:10 AM there was a door in it. By morning it was gone. On Wednesday it came back, with light under it.\nBehind it was my bedroom, and someone asleep in my bed. Part 2 coming.\n\n#r-shortz #glitchfiles #glitchinthematrix #creepy #scarystories #door #3am #storytime #unexplained #shorts",
  tags: 'r-shortz, glitchfiles, glitchinthematrix, creepy, scarystories, door, 3am, storytime, unexplained, animation, shorts, fyp',
};
export default ep;
