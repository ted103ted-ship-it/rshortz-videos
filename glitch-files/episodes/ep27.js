// GLITCH FILES · EP 27 — "Exact Change"
// A "walked into my usual shop and it was decades ago" time-slip story of the kind r/Glitch_in_the_Matrix is known for, retold in our own words; names, shop and details are ours.
import * as THREE from 'three';
import { Char, box, cyl, mat, canvasTex, redraw, phone, seg, smooth, lerp, wp } from '../engine/lib.js';
import { buildShop } from './ep2.js';

function calendar(c, w, h) {
  c.fillStyle = '#f4efe2'; c.fillRect(0, 0, w, h);
  c.fillStyle = '#3a6a8a'; c.fillRect(0, 0, w, h * .42);
  c.fillStyle = '#e8d8a0'; c.beginPath(); c.arc(w * .3, h * .2, w * .09, 0, 7); c.fill(); c.fillStyle = '#2a4a3a'; c.beginPath(); c.moveTo(0, h * .42); c.lineTo(w * .4, h * .22); c.lineTo(w * .7, h * .34); c.lineTo(w, h * .2); c.lineTo(w, h * .42); c.fill();
  c.fillStyle = '#b02a2a'; c.font = '900 46px Georgia'; c.textAlign = 'center'; c.fillText('DECEMBER 1987', w / 2, h * .52);
  c.fillStyle = '#333'; c.font = '600 22px Georgia';
  for (let d = 1; d <= 31; d++) { const k = d + 1, col = k % 7, row = Math.floor(k / 7); c.fillText(String(d), w * (.1 + col * .133), h * (.62 + row * .075)); }
  c.strokeStyle = '#c02020'; c.lineWidth = 4; c.beginPath(); c.arc(w * (.1 + 5 * .133), h * (.62 + 1 * .075) - 8, 20, 0, 7); c.stroke();
}
function poster(c, w, h) {
  c.fillStyle = '#f2ede0'; c.fillRect(0, 0, w, h);
  c.fillStyle = '#b01e1e'; c.font = '900 64px Inter'; c.textAlign = 'center'; c.fillText('MISSING', w / 2, 72);
  // photocopied photo of her: green jacket, dark ponytail
  c.fillStyle = '#8a8a86'; c.fillRect(w * .18, 100, w * .64, 250);
  c.fillStyle = '#4a5a4a'; c.fillRect(w * .3, 270, w * .4, 80);
  c.fillStyle = '#9a7a62'; c.fillRect(w * .37, 160, w * .26, 110);
  c.fillStyle = '#2a201a'; c.fillRect(w * .36, 150, w * .28, 28); c.fillRect(w * .6, 165, w * .06, 70);
  c.fillStyle = '#111'; c.fillRect(w * .42, 205, 10, 10); c.fillRect(w * .54, 205, 10, 10);
  c.fillStyle = '#222'; c.font = '800 30px Inter'; c.fillText('D. REYES · AGE 29', w / 2, 400);
  c.font = '600 22px Inter'; c.fillText('Green jacket, dark ponytail.', w / 2, 440);
  c.fillText('LAST SEEN: NITE OWL MART', w / 2, 480); c.fillText('DEC. 11, 1987 · 11:20 PM', w / 2, 512);
  c.fillStyle = '#555'; c.font = '500 18px Inter'; c.fillText('Call the County Sheriff', w / 2, 560);
}
function coinFace(c, w, h) { c.fillStyle = '#c8ccd0'; c.fillRect(0, 0, w, h); c.strokeStyle = '#8a8e92'; c.lineWidth = 10; c.beginPath(); c.arc(w / 2, h / 2, w * .44, 0, 7); c.stroke(); c.fillStyle = '#6a6e72'; c.font = '900 52px Georgia'; c.textAlign = 'center'; c.fillText('1987', w / 2, h / 2 + 18); }
const phoneScreen = on => (c, w, h) => { const k = w / 360; c.fillStyle = '#0c1018'; c.fillRect(0, 0, w, h); c.fillStyle = '#e8eef8'; c.font = `700 ${26 * k}px Inter`; c.textAlign = 'center'; c.fillText('No Service', w / 2, 60 * k); if (on) { c.font = `800 ${96 * k}px Inter`; c.fillText('00:00', w / 2, h * .42); } c.font = `500 ${26 * k}px Inter`; c.fillStyle = '#9aa8c0'; c.fillText('Date unavailable', w / 2, h * .52); };

function buildInsert() {
  const g = new THREE.Group(), ud = g.userData;
  ud.tex = canvasTex(540, 960, phoneScreen(true)); ud.on = true;
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(.9, 1.6), new THREE.MeshBasicMaterial({ map: ud.tex })); scr.position.set(0, 100, 0); g.add(scr);
  g.add(box(1.0, 1.75, .04, mat('#111318', { rough: .3, metal: .4 }), 0, 100, -.03));
  ud.show = on => { if (ud.on === on) return; ud.on = on; redraw(ud.tex, phoneScreen(on)); };
  g.add(new THREE.AmbientLight('#ffffff', 1));
  return g;
}

const ep = {
  key: 'ep27', brand: 'GLITCH FILES', tag: 'GLITCH FILES · EP 27', title: 'EXACT CHANGE', tint: [1.04, 1.0, .95],
  speakers: { dana: { name: 'DANA', role: 'NARRATION', hi: '#8fe0a8' }, walt: { name: 'CLERK', role: 'BEHIND THE COUNTER', hi: '#ffcf5a', color: '#ffcf5a' } },
  init(E) {
    const shop = E.sets.shop = buildShop(E);
    // the calendar behind the counter, and the cork board by the door with the poster
    const cal = new THREE.Mesh(new THREE.PlaneGeometry(.7, .95), new THREE.MeshStandardMaterial({ map: canvasTex(400, 540, calendar), roughness: .9 })); cal.position.set(1.55, 2.05, -4.28); shop.add(cal);
    const board = new THREE.Group(); board.position.set(-1.3, 1.75, 3.28); board.rotation.y = Math.PI; shop.add(board);
    board.add(box(1.1, .95, .03, mat('#a8804a', { rough: 1 }), 0, 0, -.01));
    const pm = new THREE.Mesh(new THREE.PlaneGeometry(.46, .62), new THREE.MeshStandardMaterial({ map: canvasTex(400, 600, poster), roughness: .9 })); pm.position.set(.12, 0, .01); pm.rotation.z = .03; board.add(pm);
    for (const [x, y, c] of [[-.36, .22, '#f4e070'], [-.34, -.18, '#e8e8f0']]) board.add(box(.24, .3, .005, mat(c), x, y, .01));
    const C = E.cast;
    C.dana = new Char({ name: 'dana', skin: '#c48a62', hair: '#2a1810', hairStyle: 'ponytail', top: '#3f7a4a', coat: '#3f7a4a', pants: '#2e3240', shoes: '#e8e0d8' });
    C.walt = new Char({ name: 'walt', skin: '#ecd4c0', hair: '#d8d8d8', hairStyle: 'bald', top: '#8a6a4a', apron: '#7a3a2a', pants: '#3a3a40', glasses: true, brow: '#cfcfcf' });
    E.sets.insert = buildInsert();
    const P = E.props;
    P.phone = phone(phoneScreen(true)); P.phone.scale.setScalar(1.7); P.phone.userData.screen.material.emissiveIntensity = .7; E.scene.add(P.phone);
    const cm = new THREE.MeshStandardMaterial({ map: canvasTex(256, 256, coinFace), metalness: .8, roughness: .3 });
    P.change = [0, 1].map(i => { const c = new THREE.Mesh(new THREE.CylinderGeometry(i ? .05 : .042, i ? .05 : .042, .008, 32), [mat('#a9adb3', { metal: .9, rough: .3 }), cm, cm]); E.scene.add(c); return c; });
    P.cup = new THREE.Group(); P.cup.add(cyl(.07, .2, mat('#f4f0e8', { rough: .6 }), 0, .1, 0, 16)); P.cup.add(cyl(.074, .03, mat('#7a4a2a'), 0, .2, 0, 16)); P.cup.position.set(.0, 1.06, -.78); E.scene.add(P.cup);
  },
};

// ---------- staging ----------
const WALT = { x: .3, z: -1.85, ry: 0 }, CUST = { x: .3, z: -.1, ry: Math.PI };
const set = (S, o = {}) => {
  const U = S.set.userData; U.setClock(11, 20, 0); U.setDoor(o.door ?? 0);
  const P = S.p; P.phone.visible = false; P.change.forEach(c => c.visible = false); P.cup.visible = o.cup ?? true;
  if (o.change) P.change.forEach((c, i) => { c.visible = true; c.position.set(-.05 + i * .14, 1.065, -.7); c.rotation.set(0, i, 0); });
  if (o.phone) { const ph = P.phone; if (ph.parent !== S.c.dana.handR) S.c.dana.hold(ph); ph.visible = true; ph.position.set(.02, -.08, .06); ph.rotation.set(-.6, Math.PI, 0); if (P.phoneOn !== o.blink) { P.phoneOn = o.blink; redraw(ph.userData.tex, phoneScreen(o.blink)); } }
};
const walt = (S, o = {}) => S.c.walt.pose({ ...WALT, t: S.t, expr: 'neutral', ...o });
const dana = (S, o = {}) => S.c.dana.pose({ ...CUST, t: S.t, expr: 'neutral', ...o });
const WALT_F = { p: [-1.35, 2.4, 1.7], p2: [-1.25, 2.36, 1.55], l: S => wp(S.c.walt.head, 0, -.25, 0), fov: 40, ap: .003 };       // over her shoulder onto him
const DANA_F = { p: [1.6, 2.2, -2.2], p2: [1.5, 2.18, -2.05], l: S => wp(S.c.dana.head, 0, -.2, 0), fov: 44, ap: .003 };     // from behind the counter onto her

ep.beats = [
  { spk: 'dana', text: "There's a corner shop on my way home that's open all night. I stop in almost every night for the same thing. A coffee, and a pack of gum.", flag: 'THURSDAY · 11:20 PM', hold: .2,
    shots: [
      { set: 'shop', w: 1.3, amb: 'shop', act: (S, u) => { const k = smooth(seg(u, .15, .85)); set(S, { door: Math.sin(Math.min(1, u / .5) * Math.PI) * .9 }); walt(S, { head: [-.2, .3] }); dana(S, { x: lerp(-2.9, CUST.x, k), z: lerp(3.0, CUST.z, k), ry: lerp(-2.6, Math.PI, k), walk: u > .1 && u < .85 ? S.t : null }); }, cam: { p: [-4.6, 2.8, -3.6], p2: [-4.3, 2.7, -3.3], l: [-1.0, 1.3, 1.2], fov: 56, ap: .0012 }, fx: { fadeIn: .5 }, sfx: [[.15, 'bell', .5], [.6, 'step', .2], [1.1, 'step', .2], [1.6, 'step', .2], [2.1, 'step', .2]] },
      { set: 'shop', w: 1, act: (S) => { set(S); walt(S, { head: [0, .1] }); dana(S, { armR: [-.9, -.1] }); }, cam: { p: [3.4, 2.3, 1.8], p2: [3.2, 2.25, 1.6], l: [.3, 1.4, -1.0], fov: 46, ap: .002 } },
    ] },
  { spk: 'dana', text: "On Thursday, the bell over the door rang like always. But the man behind the counter wasn't the usual guy. He was old. I had never seen him before.",
    shots: [
      { set: 'shop', w: 1, act: (S) => { set(S); walt(S, { head: [0, .05], armL: [-.6, .1], armR: [-.6, -.1] }); dana(S); }, cam: WALT_F },
      { set: 'shop', w: 1, act: (S) => { set(S); walt(S, { head: [0, .05], expr: 'happy' }); dana(S, { expr: 'suspicious' }); }, cam: DANA_F },
    ] },
  { spk: 'dana', text: 'I held up my phone to pay. He stared at it like it was a toy.',
    shots: [
      { set: 'shop', w: 1, act: (S) => { set(S, { phone: true, blink: false }); walt(S, { head: [0, .3], expr: 'suspicious' }); dana(S, { armR: [-1.4, -.15] }); }, cam: { p: [2.1, 2.0, .9], p2: [1.95, 1.98, .8], l: [.3, 1.6, -1.0], fov: 46, ap: .002 } },
      { set: 'shop', w: 1, act: (S) => { set(S, { phone: true, blink: false }); walt(S, { head: [0, .35], expr: 'suspicious' }); dana(S, { armR: [-1.4, -.15] }); }, cam: { ...WALT_F, l: S => wp(S.c.walt.head, 0, -.1, 0) } },
    ] },
  { spk: 'walt', text: "Cash only, miss. That's eighty-five cents.",
    shots: [{ set: 'shop', w: 1, act: (S) => { set(S); walt(S, { head: [0, .05], expr: 'neutral', armR: [-.9, -.1] }); dana(S); }, cam: { p: [-1.05, 2.2, .45], p2: [-.98, 2.19, .38], l: S => wp(S.c.walt.head, 0, -.2, 0), fov: 42, ap: .004 } }] },
  { spk: 'dana', text: 'Eighty-five cents. For coffee and gum. Then I noticed the calendar on the wall behind him. December. Nineteen eighty-seven.',
    shots: [
      { set: 'shop', w: 1, act: (S) => { set(S); walt(S); dana(S, { expr: 'suspicious', head: [0, -.1] }); }, cam: DANA_F },
      { set: 'shop', w: 1.3, act: (S) => { set(S); walt(S); dana(S); }, cam: { p: [1.55, 2.05, -2.6], p2: [1.55, 2.05, -2.95], l: [1.55, 2.05, -4.28], fov: 46, ap: .004 }, fx: { hum: .6 } },
    ] },
  { spk: 'dana', text: 'My phone had no signal. The clock on the screen just blinked. Zero, zero, zero, zero.',
    shots: [
      { set: 'insert', w: 1.2, act: (S) => { S.set.userData.show((S.lt % 1) < .55); }, cam: { p: [0, 100, 1.75], p2: [0, 100, 1.5], l: [0, 100, 0], fov: 56, ap: .0005 }, fx: { hum: .7 } },
    ] },
  { spk: 'dana', text: 'I gave him a dollar. He handed me my change. A dime and a nickel. Both brand new. Both from nineteen eighty-seven.',
    shots: [
      { set: 'shop', w: 1, act: (S, u) => { set(S, { change: u > .5 }); walt(S, { armR: [-.9 - .3 * Math.sin(Math.min(1, u * 2) * Math.PI), -.1], head: [0, .4] }); dana(S, { armR: [-.9, -.1] }); }, cam: { p: [2.3, 2.1, .3], p2: [2.15, 2.05, .2], l: [.3, 1.3, -.9], fov: 44, ap: .002 }, sfx: [[1.0, 'coin', .5]] },
      { set: 'shop', w: 1.3, act: (S) => { set(S, { change: true }); walt(S); dana(S); }, cam: { p: [.05, 1.5, -.35], p2: [.05, 1.42, -.45], l: [.03, 1.06, -.7], fov: 30, ap: .01 }, fx: { hum: .8 } },
    ] },
  { spk: 'dana', text: 'Then he looked past me, at the board by the door. And all the color drained out of his face.',
    shots: [
      { set: 'shop', w: 1, act: (S, u) => { set(S, { change: true }); walt(S, { head: [lerp(0, -.5, smooth(seg(u, .1, .5))), .1], expr: u > .5 ? 'shocked' : 'neutral', noBlink: u > .5 }); dana(S); }, cam: { p: [-1.05, 2.2, .45], p2: [-.98, 2.19, .38], l: S => wp(S.c.walt.head, 0, -.2, 0), fov: 42, ap: .004 } },
      { set: 'shop', w: 1, act: (S, u) => { set(S, { change: true }); walt(S, { head: [-.5, .1], expr: 'shocked', noBlink: true }); dana(S, { ry: lerp(Math.PI, Math.PI * 2 - .55, smooth(seg(u, .1, .7))), expr: 'worried' }); }, cam: DANA_F },
    ] },
  { spk: 'dana', text: 'There was a poster pinned to it. Missing. A woman in a green jacket. My jacket. My face. Last seen in this shop, at eleven twenty, in nineteen eighty-seven.',
    shots: [
      { set: 'shop', w: 1, act: (S) => { set(S, { change: true }); walt(S, { head: [-.5, .1], expr: 'shocked' }); dana(S, { ry: Math.PI * 2 - .55, expr: 'scared', noBlink: true }); }, cam: { p: [-2.8, 2.1, .8], p2: [-2.6, 2.05, 1.1], l: [-1.3, 1.75, 3.28], fov: 46, ap: .003 } },
      { set: 'shop', w: 1.6, act: (S) => { set(S, { change: true }); walt(S); dana(S, { ry: Math.PI * 2 - .55 }); }, cam: { p: [-1.2, 1.78, 2.0], p2: [-1.2, 1.76, 2.3], l: [-1.18, 1.72, 3.28], fov: 46, ap: .006 }, fx: { hum: 1.1 } },
      { set: 'shop', w: 1, act: (S) => { set(S, { change: true }); walt(S, { head: [-.5, .1], expr: 'shocked' }); dana(S, { ry: Math.PI * 2 - .55, expr: 'scared', noBlink: true }); }, cam: { p: [-1.6, 2.1, 2.5], p2: [-1.5, 2.08, 2.4], l: S => wp(S.c.dana.head, 0, -.2, 0), fov: 44, ap: .004 }, fx: { hum: 1.2 } },
    ] },
  { spk: 'walt', text: "Miss... it's you. You're the one who walked in here, and never walked back out.",
    shots: [{ set: 'shop', w: 1, act: (S) => { set(S, { change: true }); walt(S, { head: [-.15, .1], expr: 'scared', noBlink: true, armL: [-.4, .2], armR: [-.4, -.2] }); dana(S, { ry: Math.PI + .3, expr: 'scared', noBlink: true }); }, cam: { p: [-1.05, 2.2, .45], p2: [-.98, 2.19, .38], l: S => wp(S.c.walt.head, 0, -.2, 0), fov: 42, ap: .004 }, fx: { hum: 1.5, glitch: [[2.4, .35, 1.0]] }, sfx: [[2.4, 'sting', .6], [2.45, 'bell', .4]] }] },
];
ep.end = { l1: 'A TIME SLIP...', l3: 'OR STUCK IN 1987?', cta: 'Follow for Part 2 ↓', dur: 3.6 };
ep.upload = {
  title: 'My usual corner shop charged me 85¢… then I saw the calendar said 1987 🕰️ #shorts',
  description: "Same shop, same coffee and gum, every night. Last Thursday an old man I'd never seen was behind the counter. 🕰️\nCash only. Eighty-five cents. The calendar said December 1987, and my change was brand-new 1987 coins.\nThen he saw the MISSING poster by the door. It was me. Part 2 coming.\n\n#r-shortz #glitchfiles #glitchinthematrix #creepy #scarystories #timeslip #1987 #storytime #unexplained #animation #shorts #fyp",
  tags: 'r-shortz, glitchfiles, glitchinthematrix, creepy, scarystories, timeslip, 1987, storytime, unexplained, animation, shorts, fyp',
};
export default ep;
