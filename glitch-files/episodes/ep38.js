// GLITCH FILES · EP 38 — "Every House"
// A "my whole street turned into copies of my house" story of the kind r/Glitch_in_the_Matrix is known for, retold in our own words; names, street and details are ours.
import * as THREE from 'three';
import { Char, box, cyl, mat, glow, canvasTex, speckle, smooth, lerp, wp, rng, tree, phone } from '../engine/lib.js';

// ---------- set: Maple Court at night ----------
const HOUSE_X = [-24, -12, 0, 12, 24];
const LOOKS = [['#c9b48a', '#7a2e2a', '23'], ['#8a9aa8', '#2a2a2a', '19'], ['#d8d0c0', '#2f5fa8', '14'], ['#b8c4a0', '#6a4a2a', '17'], ['#a86a4a', '#e8e0c8', '12'],
  ['#9a8ab0', '#3a5a3a', '22'], ['#c8a0a0', '#1e3a5a', '20'], ['#e0d8a8', '#8a2a5a', '18'], ['#7a8a7a', '#c86a2a', '16'], ['#b0b8c8', '#5a3a2a', '15']];
const SAME = LOOKS[2];
const numTex = n => canvasTex(128, 64, (c, w, h) => { c.fillStyle = '#1a1a1a'; c.fillRect(0, 0, w, h); c.fillStyle = '#e8d8a0'; c.font = '800 46px Georgia'; c.textAlign = 'center'; c.fillText(n, w / 2, 48); });
export function buildStreet() {
  const g = new THREE.Group(), ud = g.userData;
  g.add(new THREE.Mesh(new THREE.SphereGeometry(150, 24, 16), new THREE.MeshBasicMaterial({ map: canvasTex(64, 512, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#05070f'); gr.addColorStop(.6, '#141a30'); gr.addColorStop(.75, '#2a2a40'); gr.addColorStop(1, '#0a0a10'); c.fillStyle = gr; c.fillRect(0, 0, w, h); }), side: THREE.BackSide, fog: false })));
  const roadT = canvasTex(256, 256, (c, w, h) => { speckle('#2a2b2f', ['#25262a', '#323338'], 1500, 3)(c, w, h); c.fillStyle = '#b8a040'; for (let x = 0; x < w; x += 64) c.fillRect(x, h / 2 - 3, 36, 6); }, { repeat: [12, 1] });
  g.add(box(80, .06, 6, mat('#fff', { map: roadT, rough: .9, unique: true }), 0, -.03, 0, { cast: false }));
  for (const s of [-1, 1]) { g.add(box(80, .14, 1.6, mat('#7a7a76', { rough: .9 }), 0, .07, s * 3.8)); g.add(box(80, .05, 20, mat('#2a3a24', { rough: 1 }), 0, -.02, s * 14.6, { cast: false })); }
  ud.houses = [];
  let k = 0;
  for (const side of [-1, 1]) for (const x of HOUSE_X) {
    const h = new THREE.Group(); h.position.set(x, 0, side * 12.5); h.rotation.y = side < 0 ? 0 : Math.PI; g.add(h);
    const body = mat(LOOKS[k][0], { rough: .9, unique: true }), door = mat(LOOKS[k][1], { rough: .5, unique: true });
    h.add(box(7, 4.6, 6, body, 0, 2.3, 0));
    const roof = mat('#3a3030', { rough: .9 });
    for (const s of [-1, 1]) { const r = box(7.4, .2, 4.0, roof, 0, 0, 0); r.position.set(0, 5.4, s * 1.45); r.rotation.x = s * .62; h.add(r); }
    h.add(box(.05, 1.6, 5.2, mat(LOOKS[k][0]), -3.49, 5.0, 0)); h.add(box(.05, 1.6, 5.2, mat(LOOKS[k][0]), 3.49, 5.0, 0));
    const d = new THREE.Group(); d.position.set(-.55, 0, 3.02); h.add(d); d.add(box(1.1, 2.2, .08, door, .55, 1.1, 0)); d.add(box(.08, .08, .08, mat('#c9a64a', { metal: .8 }), .95, 1.05, .06));
    h.add(box(1.4, .08, .4, mat('#e8e0d0'), 0, 2.32, 3.1));
    const plate = new THREE.Mesh(new THREE.PlaneGeometry(.5, .25), new THREE.MeshStandardMaterial({ map: numTex(LOOKS[k][2]), roughness: .6 })); plate.position.set(1.0, 1.9, 3.02); h.add(plate);
    h.add(box(.18, .25, .18, glow('#ffd890', 1.6), -.9, 2.3, 3.1, { cast: false }));
    const wreath = new THREE.Mesh(new THREE.TorusGeometry(.22, .06, 6, 14), mat('#2a5a2a')); wreath.position.set(0, 1.7, 3.08); wreath.visible = false; h.add(wreath);
    const wins = [];
    for (const [wx, wy] of [[-2.2, 1.6], [2.2, 1.6], [-1.6, 3.4], [1.6, 3.4]]) { h.add(box(1.3, 1.1, .06, glow('#f0c070', .9), wx, wy, 3.0, { cast: false })); h.add(box(1.4, .08, .12, mat('#e8e0d0'), wx, wy - .58, 3.05)); wins.push([wx, wy]); }
    // the woman in the front window (hidden until the end)
    const wf = new THREE.Group(); wf.position.set(2.2, 1.6, 3.05); h.add(wf); const dk = mat('#141418', { rough: 1 });
    wf.add(box(.36, .5, .02, dk, 0, -.3, 0)); wf.add(box(.26, .28, .02, dk, 0, .1, 0)); const arm = new THREE.Group(); arm.position.set(.2, -.15, 0); arm.add(box(.08, .42, .02, dk, 0, .2, 0)); wf.add(arm); wf.visible = false;
    // walkway
    g.add(box(1.3, .04, 4.6, mat('#8a8a84'), x, .01, side * 7.2));
    ud.houses.push({ h, body, door, plate, d, wreath, wf, arm, look: LOOKS[k] });
    k++;
  }
  // street lamps
  for (const x of [-18, -6, 6, 18]) for (const s of [-1, 1]) { if ((x / 6 + s) % 2) continue; g.add(cyl(.07, 4.2, mat('#2a2c30', { metal: .6 }), x, 2.1, s * 4.8, 8)); g.add(box(.6, .14, .3, mat('#2a2c30'), x, 4.2, s * 4.5)); g.add(box(.4, .05, .2, glow('#ffd890', 1.6), x, 4.12, s * 4.5, { cast: false })); const l = new THREE.SpotLight('#ffd890', 40, 14, .9, .6, 1.4); l.position.set(x, 4.1, s * 4.5); l.target.position.set(x, 0, s * 2.5); g.add(l, l.target); }
  const r = rng(38); for (let i = 0; i < 14; i++) { const t = tree(3 + r() * 2, '#1a2a1a'); t.position.set(-30 + i * 4.6 + r(), 0, (i % 2 ? 1 : -1) * (16.5 + r() * 2)); g.add(t); }
  g.add(new THREE.HemisphereLight('#6a7aaa', '#2a2a24', 1.1));
  const moon = new THREE.DirectionalLight('#9aaad8', 1.1); moon.position.set(-10, 20, 10); g.add(moon);
  g.add(cyl(.05, 3.0, mat('#7a7e84', { metal: .6 }), -7, 1.5, 4.8, 8));
  const signT = canvasTex(256, 64, (c, w, h) => { c.fillStyle = '#1e6a3a'; c.fillRect(0, 0, w, h); c.strokeStyle = '#eee'; c.lineWidth = 4; c.strokeRect(4, 4, w - 8, h - 8); c.fillStyle = '#fff'; c.font = '800 38px Inter'; c.textAlign = 'center'; c.fillText('MAPLE CT', w / 2, 46); });
  const sign = new THREE.Mesh(new THREE.BoxGeometry(1.2, .3, .03), [mat('#1e6a3a'), mat('#1e6a3a'), mat('#1e6a3a'), mat('#1e6a3a'), new THREE.MeshStandardMaterial({ map: signT, roughness: .5 }), new THREE.MeshStandardMaterial({ map: signT, roughness: .5 })]); sign.position.set(-7, 2.9, 4.7); g.add(sign);
  ud.coleLight = new THREE.PointLight('#ffd8a0', 5, 8, 1.6); ud.coleLight.position.set(1.2, 3.6, 1.6); g.add(ud.coleLight);
  ud.setSame = on => ud.houses.forEach(o => { const L = on ? SAME : o.look; o.body.color.set(L[0]); o.door.color.set(L[1]); o.plate.material.map = on ? ud.t14 : o.plate.userData.own || (o.plate.userData.own = o.plate.material.map); o.wreath.visible = on; });
  ud.t14 = numTex('14');
  ud.houses.forEach(o => { o.plate.userData.own = o.plate.material.map; });
  ud.setWave = (on, t) => ud.houses.forEach((o, i) => { o.wf.visible = on; o.arm.rotation.z = Math.sin(t * 5) * .5; });
  ud.setDoors = a => ud.houses.forEach(o => { o.d.rotation.y = -a; });
  return g;
}

const ep = {
  key: 'ep38', brand: 'GLITCH FILES', tag: 'GLITCH FILES · EP 38', title: 'EVERY HOUSE', tint: [.98, 1.0, 1.04],
  speakers: {
    cole: { name: 'COLE', role: 'NARRATION', hi: '#8ec4ff' },
    dana: { name: 'DANA', role: 'ON THE PHONE', hi: '#ffb0c8', color: '#ffb0c8' },
  },
  init(E) {
    E.sets.street = buildStreet();
    E.cast.cole = new Char({ name: 'cole', skin: '#d8a888', hair: '#4a3020', hairStyle: 'short', top: '#7a3a2a', coat: '#3a3a42', pants: '#2a2e3a', beard: '#4a3020' });
    E.props.phone = phone((c, w, h) => { c.fillStyle = '#101018'; c.fillRect(0, 0, w, h); c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = '800 40px Inter'; c.fillText('Dana ♥', w / 2, 200); c.font = '400 26px Inter'; c.fillStyle = '#9a9'; c.fillText('00:14', w / 2, 250); });
    E.scene.add(E.props.phone);
  },
};

// ---------- staging ----------
const U = S => S.set.userData;
const street = (S, o = {}) => { const u = U(S); u.setSame(!!o.same); u.setWave(!!o.wave, S.t); u.setDoors(o.doors || 0); S.p.phone.visible = !!o.phone; };
const cole = (S, o = {}) => { const c = S.c.cole; c.pose({ x: 0, z: 0, ry: Math.PI / 2, t: S.t, expr: 'neutral', head: [0, .05], ...o });
  if (o.call) { const p = S.p.phone; if (p.parent !== c.head) c.head.add(p); p.position.set(-.28, .22, .02); p.rotation.set(0, -Math.PI / 2, 0); c.pose({ armL: [-2.6, .55] }); } };
const WIDE = { p: [-16, 3.2, -1.5], p2: [-14, 3.0, -1.2], l: [6, 1.6, 0], fov: 46, ap: .0008, focus: 15 };
const CFACE = { p: S => wp(S.c.cole.head, 2.4, .05, .6), p2: S => wp(S.c.cole.head, 2.2, .05, .5), l: S => wp(S.c.cole.head, 0, .1, 0), fov: 46, ap: .004 };
const HOUSE14 = { p: [-.5, 1.7, 4.0], p2: [-.3, 1.75, 4.6], l: [0, 2.0, -9.5], fov: 50, ap: .001, focus: 10 };
const ROWL = { p: [-1.0, 1.6, 1.6], p2: [1.0, 1.6, 1.6], l: [14, 2.2, -11], fov: 50, ap: .0006, focus: 14 };
const ROWR = { p: [1.0, 1.7, -1.4], p2: [-1.0, 1.7, -1.4], l: [-14, 2.2, 11], fov: 50, ap: .0006, focus: 14 };
const PLATE = i => { const sd = i < 5 ? -1 : 1, x = HOUSE_X[i % 5]; return { p: [x - sd * .7, 1.95, sd * (12.5 - 5.6)], p2: [x - sd * .7, 1.95, sd * (12.5 - 5.2)], l: [x - sd * .7, 1.85, sd * (12.5 - 3.0)], fov: 44, ap: .003 }; };

ep.beats = [
  { spk: 'cole', text: "My walk home from the bus is six minutes. Down Alder Street, left onto Maple Court. I could do it with my eyes closed.", flag: 'WEDNESDAY · 10:20 PM', hold: .2,
    shots: [
      { set: 'street', w: 1.3, amb: 'road', act: (S, u) => { street(S); cole(S, { x: lerp(-12, -4, u), walk: S.t }); }, cam: WIDE, fx: { fadeIn: .6 }, sfx: [[.2, 'step', .2], [.5, 'step', .2], [.8, 'step', .2]] },
      { set: 'street', w: 1, act: (S, u) => { street(S); cole(S, { x: lerp(-4, -1.5, u), walk: S.t }); }, cam: { p: S => wp(S.c.cole.head, 2.8, -.2, 1.2), l: S => wp(S.c.cole.head, 0, -.1, 0), fov: 48, ap: .003 } },
    ] },
  { spk: 'cole', text: 'Maple Court has ten houses. All different colors. Ours is the one with the blue door. Number fourteen.',
    shots: [
      { set: 'street', w: 1.2, act: (S) => { street(S); cole(S, { visible: false }); }, cam: ROWL },
      { set: 'street', w: 1, act: (S) => { street(S); cole(S, { visible: false }); }, cam: HOUSE14 },
    ] },
  { spk: 'cole', text: 'Last Wednesday, I turned the corner, and every single house on the street had a blue door.', hold: .3,
    shots: [
      { set: 'street', w: 1, act: (S, u) => { street(S, { same: u > .55 }); cole(S, { x: -1.5, ry: Math.PI / 2, head: [lerp(0, .9, smooth(u)), .05], expr: u > .6 ? 'shocked' : 'neutral' }); }, cam: CFACE, fx: { glitch: [[.55, .3, .9]] }, sfx: [[.55, 'hit', .6]] },
      { set: 'street', w: 1.2, act: (S) => { street(S, { same: true }); cole(S, { visible: false }); }, cam: { ...WIDE, p: [-20, 4.0, 0], p2: [-18, 3.8, 0] }, fx: { hum: .6 } },
    ] },
  { spk: 'cole', text: "I checked the sign on the corner. Maple Court. I hadn't taken a wrong turn.",
    shots: [{ set: 'street', w: 1, act: (S) => { street(S, { same: true }); cole(S, { x: -4.6, z: 3.4, ry: -1.2, head: [0, -.35], expr: 'worried' }); }, cam: { p: [-4.0, 1.5, 1.0], p2: [-4.2, 1.55, 1.2], l: [-7, 2.7, 4.8], fov: 50, ap: .002, focus: 4 } }] },
  { spk: 'cole', text: 'Same porch light. Same wreath. Same number. Fourteen. Fourteen. Fourteen.',
    shots: [
      { set: 'street', w: .8, act: (S) => { street(S, { same: true }); cole(S, { visible: false }); }, cam: PLATE(1) },
      { set: 'street', w: .6, act: (S) => { street(S, { same: true }); cole(S, { visible: false }); }, cam: PLATE(6), sfx: [[.1, 'tick', .4]] },
      { set: 'street', w: .6, act: (S) => { street(S, { same: true }); cole(S, { visible: false }); }, cam: PLATE(4), sfx: [[.1, 'tick', .4]] },
      { set: 'street', w: .6, act: (S) => { street(S, { same: true }); cole(S, { visible: false }); }, cam: PLATE(8), sfx: [[.1, 'tick', .4]], fx: { hum: .8 } },
    ] },
  { spk: 'cole', text: 'I stood in the middle of the road and called my wife.',
    shots: [{ set: 'street', w: 1, act: (S) => { street(S, { same: true, phone: true }); cole(S, { x: 0, ry: Math.PI / 2, call: true, expr: 'worried', head: [-.3, .05] }); }, cam: CFACE, sfx: [[.4, 'buzz', .3]] }] },
  { spk: 'dana', text: "Hey! I can see you. I'm right here in the front window. Why are you just standing in the road?",
    shots: [
      { set: 'street', w: 1, act: (S) => { street(S, { same: true, phone: true }); cole(S, { call: true, expr: 'worried', head: [-.6, .1] }); }, cam: { p: [1.6, 2.2, 4.8], p2: [1.2, 2.1, 4.2], l: [0, 1.6, 0], fov: 50, ap: .002, focus: 4.5 }, fx: { hum: .8 } },
    ] },
  { spk: 'cole', text: 'I looked up. In every front window, on both sides of the street, there was a woman. Waving at me.', hold: .3,
    shots: [
      { set: 'street', w: 1, act: (S) => { street(S, { same: true, wave: true, phone: true }); cole(S, { visible: false }); }, cam: ROWL, fx: { hum: 1.0 }, sfx: [[.1, 'drone', .4]] },
      { set: 'street', w: 1, act: (S) => { street(S, { same: true, wave: true, phone: true }); cole(S, { visible: false }); }, cam: { p: [11.2, 1.7, -6.0], p2: [11.6, 1.7, -6.6], l: [14.2, 1.6, -9.6], fov: 40, ap: .003 } },
      { set: 'street', w: 1, act: (S) => { street(S, { same: true, wave: true, phone: true }); cole(S, { call: true, expr: 'scared', noBlink: true, head: [0, -.1] }); }, cam: CFACE },
    ] },
  { spk: 'dana', text: "Come on, come inside, it's freezing. No... no, not that one, Cole.", hold: 1.2, tail: .6,
    shots: [
      { set: 'street', w: 1, act: (S, u) => { street(S, { same: true, wave: true, phone: true }); cole(S, { call: true, expr: 'shocked', noBlink: true, x: lerp(0, .4, u), z: lerp(0, -1.2, smooth(u)), ry: Math.PI, walk: u < .5 ? S.t : null }); }, cam: { p: [.4, 2.0, 4.5], p2: [.4, 1.9, 4.0], l: [0, 2.0, -10], fov: 52, ap: .001, focus: 5 }, fx: { hum: 1.2 } },
      { set: 'street', w: 1.2, act: (S, u) => { street(S, { same: true, wave: true, phone: true, doors: u > .5 ? 1.3 * smooth((u - .5) * 4) : 0 }); cole(S, { call: true, x: .4, z: -1.2, ry: Math.PI, expr: 'shocked' }); }, cam: { p: [-7, 2.0, 2.6], p2: [-6.5, 1.95, 2.4], l: [5, 1.5, -10], fov: 52, ap: .0008, focus: 10 }, fx: { glitch: [[.5, .35, 1.0]] }, sfx: [[.5, 'doors', .7], [.5, 'hit', .8], [.5, 'sting', .6]] },
    ] },
];
ep.end = { l1: 'A WRONG TURN...', l3: 'OR A WRONG WORLD?', cta: 'Follow for Part 2 ↓', dur: 4.0 };
ep.upload = {
  title: 'I turned onto my street… and EVERY house was my house 🏠 #shorts',
  description: "Six-minute walk home, same street every night. Ours is the house with the blue door, number 14.\nLast week I turned the corner and every house had a blue door. Every one was number 14.\nI called my wife. She said she could see me from the front window. Then I looked up. Part 2 coming.\n\n#r-shortz #glitchfiles #glitchinthematrix #creepy #scarystories #home #storytime #unexplained #suburbs #shorts",
  tags: 'r-shortz, glitchfiles, glitchinthematrix, creepy, scarystories, home, storytime, unexplained, suburbs, animation, shorts, fyp',
};
export default ep;
