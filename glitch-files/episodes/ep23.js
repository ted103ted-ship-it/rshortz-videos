// GLITCH FILES · EP 23 — "Still Warm"
// A "an object vanished in front of me and came back days later" story of the kind r/Glitch_in_the_Matrix is known for, retold in our own words; names and details are ours.
import * as THREE from 'three';
import { Char, cyl, mat, canvasTex, seg, smooth, lerp, wp } from '../engine/lib.js';
import { buildApartment } from './ep19.js';

const ep = {
  key: 'ep23', brand: 'GLITCH FILES', tag: 'GLITCH FILES · EP 23', title: 'STILL WARM', tint: [1.02, 1.0, 1.0],
  speakers: { leo: { name: 'LEO', role: 'NARRATION', hi: '#8fe0a8' } },
  init(E) {
    E.sets.apt = buildApartment();
    E.cast.leo = new Char({ name: 'leo', skin: '#dcae8c', hair: '#5a3a22', hairStyle: 'short', top: '#3a6a5a', pants: '#3a3a44', shoes: '#d8d0c4' });
    const P = E.props;
    // the green mug with the chipped handle
    const mug = P.mug = new THREE.Group();
    const green = mat('#3f8a5a', { rough: .35 });
    const body = cyl(.075, .15, green, 0, .075, 0, 18); mug.add(body);
    const handle = new THREE.Mesh(new THREE.TorusGeometry(.045, .013, 8, 14, Math.PI * 1.55), green); handle.position.set(.085, .08, 0); handle.rotation.z = -Math.PI * .78; mug.add(handle);
    const tea = cyl(.068, .01, mat('#7a4a22', { rough: .2 }), 0, .14, 0, 18); mug.add(tea);
    // steam: soft sprites drifting up
    const st = canvasTex(64, 64, (c, w, h) => { const g = c.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,.9)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, w, h); });
    P.steam = [];
    for (let i = 0; i < 9; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: st, transparent: true, depthWrite: false, opacity: 0 })); mug.add(s); P.steam.push(s); }
    E.scene.add(mug);
    // the second cup (white, not his)
    const cup = P.cup = new THREE.Group();
    const white = mat('#f2efe8', { rough: .3 });
    cup.add(cyl(.068, .12, white, 0, .06, 0, 18)); cup.add(cyl(.062, .01, mat('#8a5a30', { rough: .2 }), 0, .065, 0, 18));
    const h2 = new THREE.Mesh(new THREE.TorusGeometry(.04, .012, 8, 14, Math.PI * 1.55), white); h2.position.set(.075, .06, 0); h2.rotation.z = -Math.PI * .78; cup.add(h2);
    E.scene.add(cup);
  },
};

// ---------- staging ----------
const D = S => S.set.userData;
const MUG_T = [-.3, .48, 1.4];      // spot on the coffee table
const MUG_K = [1.9, .95, -2.95];    // on the kitchen counter
const CUP = [-1.15, .48, 1.62];
const KITCHEN = { x: 2.4, z: -2.35, ry: Math.PI };
const SIDE = { x: .55, z: 1.45, ry: -Math.PI / 2 };   // standing beside the coffee table, facing it
const eve = (S, o = {}) => { const d = D(S); d.setKitchen(true); d.setBedDoor(o.door ?? .35); d.lamp.intensity = 1.2; d.fill.intensity = 1.4; d.hallLamp.intensity = 0; S.p.cup.visible = false; };
const late = (S, o = {}) => { const d = D(S); d.setKitchen(false); d.setBedDoor(.35); d.lamp.intensity = o.lamp ?? .55; d.fill.intensity = o.fill ?? .35; d.hallLamp.intensity = o.hall ?? .9; S.p.cup.visible = !!o.cup; if (o.cup) S.p.cup.position.set(...CUP); };
const mug = (S, where, steam = 1) => {
  const m = S.p.mug; m.visible = where !== 'gone'; m.rotation.y = .4;
  m.position.set(...(where === 'kitchen' ? MUG_K : MUG_T));
  S.p.steam.forEach((s, i) => { const y = (S.t * .32 + i / 9) % 1; s.position.set(Math.sin(S.t * 1.3 + i * 2.1) * .03 * (1 + y * 2), .16 + y * .38, Math.cos(S.t * 1.1 + i) * .02 * y); s.scale.setScalar(.06 + y * .16); s.material.opacity = .32 * Math.sin(Math.PI * y) * steam; });
};
const leo = (S, o = {}) => S.c.leo.pose({ ...KITCHEN, t: S.t, expr: 'neutral', ...o });

ep.beats = [
  { spk: 'leo', text: 'Tuesday night, I made tea in my favorite mug. The green one, with the chipped handle.', flag: 'TUESDAY · 9:40 PM', hold: .2,
    shots: [
      { set: 'apt', w: 1.2, act: (S) => { eve(S); mug(S, 'kitchen'); leo(S, { armL: [-.9, .1], armR: [-.9, -.1], head: [0, .25] }); }, cam: { p: [-3.4, 2.6, 3.2], p2: [-3.0, 2.5, 2.8], l: [1.6, 1.1, -1.8], fov: 52, ap: .0012 }, fx: { fadeIn: .5 } },
      { set: 'apt', w: 1, act: (S) => { eve(S); mug(S, 'kitchen'); leo(S, { armL: [-.9, .1], armR: [-1.0, -.1], head: [.15, .35] }); }, cam: { p: [.9, 2.05, -1.3], p2: [1.05, 1.95, -1.5], l: [2.25, 1.0, -3.0], fov: 46, ap: .004 } },
    ] },
  { spk: 'leo', text: 'I set it down on the coffee table, and went back to the kitchen for a spoon. Five steps. Three seconds.',
    shots: [
      { set: 'apt', w: 1, act: (S) => { eve(S); mug(S, 'table'); leo(S, { ...SIDE, armR: [-.7, -.1], head: [0, .45], lean: .15 }); }, cam: { p: [-1.5, 1.1, 2.6], p2: [-1.3, 1.0, 2.5], l: [-.1, .7, 1.45], fov: 46, ap: .003 } },
      { set: 'apt', w: 1.3, act: (S, u) => { eve(S); mug(S, 'table'); const k = smooth(seg(u, 0, .75)); leo(S, { x: lerp(SIDE.x, KITCHEN.x, k), z: lerp(SIDE.z, KITCHEN.z, k), ry: u < .78 ? 2.6 : Math.PI, walk: u < .78 ? S.t : null }); }, cam: { p: [-.75, .78, 2.35], p2: [-.7, .8, 2.3], l: [1.6, 1.1, -2.0], fov: 46, ap: .0015 }, sfx: [[.4, 'step', .25], [.9, 'step', .25], [1.4, 'step', .25], [1.9, 'step', .25], [2.4, 'step', .25]] },
    ] },
  { spk: 'leo', text: 'When I turned around, the mug was gone.',
    shots: [
      { set: 'apt', w: 1.2, act: (S, u) => { eve(S); mug(S, u < .38 ? 'table' : 'gone'); leo(S, { ry: lerp(Math.PI, Math.PI * 2, smooth(seg(u, .25, .6))), armR: [-.6, -.1], expr: u > .55 ? 'shocked' : 'neutral' }); }, cam: { p: [-.75, .78, 2.35], p2: [-.72, .79, 2.3], l: [1.6, 1.1, -2.0], fov: 46, ap: .0015 }, fx: { glitch: [[.45, .15, .5]] } },
      { set: 'apt', w: .9, act: (S) => { eve(S); mug(S, 'gone'); leo(S, { ry: 0, armR: [-.6, -.1], expr: 'shocked', noBlink: true, head: [0, .1] }); }, cam: { p: [1.7, 2.0, -.4], p2: [1.8, 1.98, -.7], l: S => wp(S.c.leo.head, 0, -.1, 0), fov: 48, ap: .004 }, fx: { hum: .6 } },
    ] },
  { spk: 'leo', text: 'Not knocked over. No spill. No wet ring. The table was dry and cold, like nothing had ever been there.',
    shots: [
      { set: 'apt', w: 1.1, act: (S) => { eve(S); mug(S, 'gone'); leo(S, { ...SIDE, armR: [-.85, -.05], head: [0, .5], lean: .3, expr: 'worried' }); }, cam: { p: [-1.4, 1.8, 3.1], p2: [-1.25, 1.7, 2.9], l: [0, .75, 1.4], fov: 50, ap: .004 } },
      { set: 'apt', w: 1, act: (S) => { eve(S); mug(S, 'gone'); leo(S, { ...SIDE, head: [.2, .3], expr: 'suspicious' }); }, cam: { p: [-1.6, 1.95, 2.7], p2: [-1.45, 1.93, 2.55], l: S => wp(S.c.leo.head, 0, -.15, 0), fov: 48, ap: .004 } },
    ] },
  { spk: 'leo', text: 'I searched the whole apartment. Under the sofa. The sink. The bedroom. Nothing. So I told myself I was tired, and I let it go.',
    shots: [
      { set: 'apt', w: 1, act: (S) => { eve(S); mug(S, 'gone'); leo(S, { head: [.2, .6], lean: .35, armL: [-.7, .2], armR: [-.7, -.2], expr: 'worried' }); }, cam: { p: [.9, 2.4, -.6], p2: [1.1, 2.35, -.8], l: [2.5, 1.0, -2.9], fov: 48, ap: .002 } },
      { set: 'apt', w: 1, act: (S) => { eve(S, { door: 1.2 }); mug(S, 'gone'); leo(S, { x: 4.45, z: -.2, ry: Math.PI / 2, head: [-.3, 0], expr: 'worried' }); }, cam: { p: [1.2, 2.2, 1.8], p2: [1.4, 2.15, 1.6], l: [4.4, 1.4, -.2], fov: 46, ap: .002 } },
      { set: 'apt', w: 1.2, act: (S) => { eve(S); mug(S, 'gone'); leo(S, { x: -.6, z: .25, ry: 0, sit: true, seatH: .5, head: [0, .2], armL: [-.4, .1], armR: [-.4, -.1], expr: 'sad' }); }, cam: { p: [-.6, 1.75, 3.1], p2: [-.6, 1.7, 2.85], l: S => wp(S.c.leo.head, 0, -.3, 0), fov: 48, ap: .003 } },
    ] },
  { spk: 'leo', text: 'On Friday, I got home late from work. And I stopped in the hallway.', flag: 'FRIDAY · 9:40 PM',
    shots: [
      { set: 'apt', w: 1.3, act: (S, u) => { late(S); mug(S, 'table'); leo(S, { x: .3, z: lerp(-5.6, -3.8, smooth(seg(u, 0, .7))), ry: 0, walk: u < .7 ? S.t : null }); }, cam: { p: [-.9, 1.9, 1.9], p2: [-.8, 1.85, 1.6], l: [.3, 1.4, -4.2], fov: 44, ap: .0015 }, sfx: [[.3, 'step', .2], [.8, 'step', .2], [1.3, 'step', .2]] },
      { set: 'apt', w: 1, act: (S) => { late(S); mug(S, 'table'); leo(S, { x: .3, z: -3.8, ry: 0, head: [-.15, .35], expr: 'shocked', noBlink: true }); }, cam: { p: [1.0, 1.85, -1.8], p2: [.9, 1.83, -2.0], l: S => wp(S.c.leo.head, 0, -.1, 0), fov: 48, ap: .004 }, fx: { hum: .6 } },
    ] },
  { spk: 'leo', text: 'My green mug was sitting on the coffee table. Same spot. Same chipped handle. And it was still steaming.',
    shots: [
      { set: 'apt', w: 1, act: (S) => { late(S); mug(S, 'table'); leo(S, { visible: false }); }, cam: { p: [-.3, 1.4, 3.3], p2: [-.3, .95, 2.3], l: [-.3, .6, 1.4], fov: 40, ap: .004 }, fx: { hum: .8 } },
    ] },
  { spk: 'leo', text: 'I touched it. It was hot. Like someone had poured it ten seconds ago.',
    shots: [
      { set: 'apt', w: 1, act: (S, u) => { late(S); mug(S, 'table'); leo(S, { ...SIDE, armR: [lerp(-.5, -.95, smooth(seg(u, .1, .5))), -.05], head: [0, .5], lean: .3, expr: 'worried' }); }, cam: { p: [-1.4, 1.3, 2.6], p2: [-1.3, 1.25, 2.45], l: [-.1, .7, 1.45], fov: 44, ap: .004 } },
      { set: 'apt', w: 1, act: (S) => { late(S); mug(S, 'table'); leo(S, { ...SIDE, armR: [-.95, -.05], head: [.25, .15], lean: .2, expr: 'shocked', noBlink: true }); }, cam: { p: [-1.6, 1.95, 2.6], p2: [-1.5, 1.93, 2.45], l: S => wp(S.c.leo.head, 0, -.15, 0), fov: 46, ap: .004 }, fx: { hum: 1 } },
    ] },
  { spk: 'leo', text: 'Then I saw the second cup. On the other side of the table. A white one. I have never owned it. And it was half empty.',
    shots: [
      { set: 'apt', w: 1.2, act: (S) => { late(S, { cup: true }); mug(S, 'table'); leo(S, { ...SIDE, head: [-.2, .45], expr: 'shocked', noBlink: true }); }, cam: { p: [.4, .85, 2.4], p2: [.2, .82, 2.35], l: [-1.0, .55, 1.55], fov: 38, ap: .004 }, fx: { hum: 1.1 } },
      { set: 'apt', w: .9, act: (S) => { late(S, { cup: true }); mug(S, 'table', .6); leo(S, { visible: false }); }, cam: { p: [-1.15, 1.0, 2.25], p2: [-1.15, .85, 2.0], l: [-1.15, .52, 1.62], fov: 40, ap: .004 }, fx: { hum: 1.2 } },
    ] },
  { spk: 'leo', text: 'And behind me, in the dark kitchen... I heard a drawer slide open. And a spoon, tapping against the counter.',
    shots: [
      { set: 'apt', w: 1.2, act: (S) => { late(S, { cup: true, lamp: .45 }); mug(S, 'table'); leo(S, { ...SIDE, head: [.5, 0], expr: 'shocked', noBlink: true }); }, cam: { p: [-1.6, 1.6, 2.3], p2: [-1.4, 1.62, 2.2], l: S => wp(S.c.leo.head, .2, -.1, 0), fov: 50, ap: .004 }, fx: { hum: 1.3 }, sfx: [[3.3, 'drawer', .7]] },
      { set: 'apt', w: 1, act: (S) => { late(S, { cup: true, lamp: .45 }); mug(S, 'table'); leo(S, { ...SIDE, head: [.5, 0], expr: 'shocked', noBlink: true }); }, cam: { p: [.0, 1.8, .2], p2: [1.0, 1.7, -1.1], l: [2.5, 1.1, -3.0], fov: 46, ap: .003 }, fx: { hum: 1.5, glitch: [[2.9, .35, 1.0]] }, sfx: [[2.4, 'clink', .8], [2.75, 'clink', .8], [2.95, 'sting', .6]] },
    ] },
];
ep.end = { l1: 'A GLITCH...', l3: 'OR A GUEST?', cta: 'Follow for Part 2 ↓', dur: 3.6 };
ep.upload = {
  title: 'My mug vanished in 3 seconds. 3 days later it was back… still steaming ☕ #shorts',
  description: "I set my tea down, turned around for a spoon, and the mug was gone. No spill, no ring, nothing. ☕\nThree days later I came home and it was back on the table. Still steaming. Next to a second cup I've never owned.\nThen something in my dark kitchen opened a drawer... Part 2 coming.\n\n#r-shortz #glitchfiles #glitchinthematrix #creepy #scarystories #vanished #unexplained #storytime #animation #shorts #fyp",
  tags: 'r-shortz, glitchfiles, glitchinthematrix, creepy, scarystories, vanished, unexplained, storytime, animation, shorts, fyp',
};
export default ep;
