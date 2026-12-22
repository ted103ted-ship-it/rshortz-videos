// GLITCH FILES · EP 31 — "Paging Theo"
// A "a message from someone who's gone, in an ordinary place" story of the kind r/Glitch_in_the_Matrix is known for, retold in our own words; names, store and details are ours.
import * as THREE from 'three';
import { Char, box, cyl, mat, glow, canvasTex, redraw, seg, smooth, lerp, wp, rel, scrawl } from '../engine/lib.js';
import { buildAisle } from './ep13.js';

const signDraw = n => (c, w, h) => { c.fillStyle = '#c4262e'; c.fillRect(0, 0, w, h); c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = '800 26px Inter'; c.fillText('AISLE', w / 2, 38); c.font = '900 72px Inter'; c.fillText(String(n), w / 2, 108); };
function listDraw(c, w, h) {
  c.fillStyle = '#101014'; c.fillRect(0, 0, w, h);
  c.save(); c.translate(w / 2, h / 2); c.rotate(-.03); c.translate(-w / 2, -h / 2);
  c.fillStyle = '#c9c0a4'; c.fillRect(50, 150, w - 100, h - 300); c.strokeStyle = '#9ac0e0'; c.lineWidth = 2; for (let y = 250; y < h - 160; y += 62) { c.beginPath(); c.moveTo(60, y); c.lineTo(w - 60, y); c.stroke(); }
  c.strokeStyle = '#e08a8a'; c.beginPath(); c.moveTo(110, 160); c.lineTo(110, h - 160); c.stroke();
  scrawl(c, 'Saturday', 130, 225, 40, '#1a2a6a', 3);
  ['milk', 'eggs (dozen)', 'lemons x3', 'flour', 'candles'].forEach((t, i) => scrawl(c, t, 130, 302 + i * 62, 36, '#1a2a6a', 10 + i));
  scrawl(c, "Theo's birthday cake!", 130, 302 + 5 * 62 + 10, 38, '#1a2a6a', 21);
  c.strokeStyle = '#1a2a6a'; c.lineWidth = 3; for (const dy of [14, 24]) { c.beginPath(); c.moveTo(128, 302 + 5 * 62 + 10 + dy); c.lineTo(w - 90, 302 + 5 * 62 + 6 + dy); c.stroke(); }
  scrawl(c, '♡ Mom', w - 230, h - 200, 40, '#1a2a6a', 31);
  c.restore();
}
function buildInsert() {
  const g = new THREE.Group();
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(.9, 1.6), new THREE.MeshBasicMaterial({ map: canvasTex(540, 960, listDraw) })); scr.position.set(0, 100, 0); g.add(scr);
  g.add(new THREE.AmbientLight('#ffffff', 1));
  return g;
}

const ep = {
  key: 'ep31', brand: 'GLITCH FILES', tag: 'GLITCH FILES · EP 31', title: 'PAGING THEO', tint: [1.02, 1.01, 1.0],
  speakers: {
    theo: { name: 'THEO', role: 'NARRATION', hi: '#ffb27a' },
    pa: { name: 'STORE SPEAKER', role: 'ANNOUNCEMENT', hi: '#9ad0ff', color: '#9ad0ff' },
    mom: { name: '???', role: 'NEXT AISLE OVER', hi: '#ff8fb0', color: '#ff8fb0' },
  },
  init(E) {
    const a = E.sets.aisle = buildAisle(), ud = a.userData;
    // our own aisle sign (the set's 9 and 10 are hidden)
    a.traverse(o => { if (o.isMesh && o.geometry.type === 'BoxGeometry' && Math.abs(o.position.y - 3.0) < .01 && o.geometry.parameters.width === 1.2) o.visible = false; });
    ud.signTex = canvasTex(256, 128, signDraw(4)); ud.signN = 4;
    const sm = new THREE.MeshStandardMaterial({ map: ud.signTex, emissive: '#fff', emissiveMap: ud.signTex, emissiveIntensity: .35 });
    const sg = new THREE.Mesh(new THREE.BoxGeometry(1.2, .6, .04), [mat('#c4262e'), mat('#c4262e'), mat('#c4262e'), mat('#c4262e'), sm, sm]); sg.position.set(0, 3.0, 3.5); a.add(sg);
    ud.setSign = n => { if (ud.signN === n) return; ud.signN = n; redraw(ud.signTex, signDraw(n)); };
    // ceiling speaker
    ud.spk = new THREE.Group(); ud.spk.position.set(0, 3.53, -2.5); a.add(ud.spk);
    ud.spk.add(cyl(.32, .05, mat('#e8e8e4', { rough: .5 }), 0, 0, 0, 20)); const grill = cyl(.26, .02, mat('#8a8e94', { rough: .8 }), 0, -.03, 0, 20); ud.spk.add(grill);
    for (let i = -3; i <= 3; i++) ud.spk.add(box(.42 - Math.abs(i) * .05, .005, .02, mat('#5a5e64'), 0, -.045, i * .06));
    const C = E.cast;
    C.theo = new Char({ name: 'theo', skin: '#d8a888', hair: '#7a4a2a', hairStyle: 'short', top: '#3a6a5a', coat: '#3a6a5a', pants: '#2e3240', shoes: '#e8e0d8', beard: '#7a4a2a' });
    C.mom = new Char({ name: 'mom', skin: '#e8c0a0', hair: '#b8b0a8', hairStyle: 'bun', top: '#c07a9a', coat: '#c07a9a', pants: '#4a4a5a', shoes: '#2a2a2a' });
    E.sets.insert = buildInsert();
    const P = E.props;
    const basket = () => { const g = new THREE.Group(); const red = mat('#2a6ad0', { rough: .5 }); g.add(box(.42, .03, .3, red, 0, -.22, 0)); for (const s of [-1, 1]) { g.add(box(.42, .22, .02, red, 0, -.12, s * .15)); g.add(box(.02, .22, .3, red, s * .21, -.12, 0)); } g.add(box(.02, .2, .02, '#222', 0, 0, 0)); return g; };
    P.basket = basket(); E.scene.add(P.basket);
    P.cart = new THREE.Group(); const red = mat('#c4262e', { rough: .4 }), wire = mat('#b9bec4', { metal: .7, rough: .3 });
    P.cart.add(box(.62, .04, .92, red, 0, .52, 0)); for (const s of [-1, 1]) { P.cart.add(box(.02, .45, .92, red, s * .3, .75, 0)); P.cart.add(box(.62, .45, .02, red, 0, .75, s * .45)); }
    P.cart.add(box(.66, .05, .05, wire, 0, 1.08, .5)); for (const s of [-1, 1]) P.cart.add(box(.03, .3, .03, wire, s * .3, .95, .5));
    for (const x of [-.25, .25]) for (const z of [-.38, .38]) P.cart.add(cyl(.05, .05, mat('#222'), x, .05, z, 8));
    for (const x of [-.25, .25]) for (const z of [-.38, .38]) P.cart.add(box(.03, .5, .03, wire, x, .3, z));
    P.note = new THREE.Mesh(new THREE.PlaneGeometry(.14, .2), new THREE.MeshStandardMaterial({ map: canvasTex(280, 400, (c, w, h) => { c.fillStyle = '#fbf6e4'; c.fillRect(0, 0, w, h); for (let i = 0; i < 7; i++) scrawl(c, '~~~~~~~', 20, 60 + i * 46, 30, '#1a2a6a', i); }), roughness: .9, side: THREE.DoubleSide }));
    P.note.rotation.x = -1.2; P.note.position.set(0, .82, .38); P.cart.add(P.note);
    E.scene.add(P.cart);
  },
};

// ---------- staging ----------
const A = S => S.set.userData;
const base = (S, o = {}) => {
  const U = A(S); U.lightAt(o.lz ?? 0); U.front.visible = true; U.setSign(o.sign ?? 4);
  S.p.cart.visible = !!o.cart; S.p.cart.position.set(.25, 0, -7); S.p.cart.rotation.y = .15;
  S.c.mom.pose({ visible: false }); if (o.mom != null) S.c.mom.pose({ x: o.mom, z: 7.1, ry: Math.PI / 2, t: S.t, walk: S.t, expr: 'neutral' });
};
const theo = (S, z, o = {}) => {
  const ch = S.c.theo; ch.pose({ x: o.x ?? -.2, z, ry: o.ry ?? Math.PI, t: S.t, armL: [-.25, -.1], expr: 'neutral', ...o });
  const b = S.p.basket; if (b.parent !== ch.armL) ch.armL.add(b); b.visible = !o.noBasket; b.position.set(-.05, -.55, .05); b.rotation.set(0, Math.PI / 2, 0);
};
const face = (dx, dz, dy = -.3, fov = 40) => ({ p: S => rel(S.c.theo.head, S.c.theo, dx, dy, dz), p2: S => rel(S.c.theo.head, S.c.theo, dx * .85, dy + .05, dz - .3), l: S => wp(S.c.theo.head, 0, .15, 0), fov, ap: .004 });

ep.beats = [
  { spk: 'theo', text: "My mom took me to the same grocery store every Saturday. She passed away six years ago. I still shop there. Old habit.", flag: 'SATURDAY · 10:20 AM', hold: .2,
    shots: [
      { set: 'aisle', w: 1.3, amb: 'shop', act: (S, u) => { const z = lerp(6.5, 2.5, u); base(S, { lz: z }); theo(S, z, { walk: S.t }); },
        cam: { p: [-.9, 2.6, -2.2], p2: [-.7, 2.45, -1.3], l: S => wp(S.c.theo.head, 0, -.3, 0), fov: 48, ap: .002 }, fx: { fadeIn: .5 }, sfx: [[.2, 'step', .25], [.5, 'step', .25], [.8, 'step', .25]] },
      { set: 'aisle', w: 1, act: (S) => { base(S, { lz: 1.5 }); theo(S, 1.8, { ry: Math.PI - 1.3, head: [0, .1], armR: [-1.2, -.3] }); }, cam: { p: [1.0, 2.25, -1.0], p2: [.95, 2.2, -.8], l: S => wp(S.c.theo.head, 0, -.25, 0), fov: 50, ap: .003 } },
    ] },
  { spk: 'theo', text: 'Last Saturday, I was halfway down the cereal aisle when the speakers crackled.',
    shots: [
      { set: 'aisle', w: 1, act: (S, u) => { base(S, { lz: 0 }); theo(S, -.5, { head: [0, lerp(0, -.6, smooth(seg(u, .5, .9)))], expr: u > .6 ? 'suspicious' : 'neutral' }); }, cam: face(.4, 3.0, -.35, 46), sfx: [[.55, 'crackle', .5]] },
    ] },
  { spk: 'pa', text: 'Attention shoppers. Would Theo please come to aisle six. Your mother is waiting for you.',
    shots: [
      { set: 'aisle', w: 1, act: (S) => { base(S, { lz: -1 }); theo(S, -.5, { head: [0, -.6], expr: 'suspicious' }); }, cam: { p: [.4, 2.6, -1.0], p2: [.35, 2.7, -1.4], l: [0, 3.5, -2.5], fov: 44, ap: .003 }, fx: { hum: .4 } },
      { set: 'aisle', w: 1, act: (S) => { base(S, { lz: -1 }); theo(S, -.5, { head: [0, -.2], expr: 'shocked', noBlink: true }); }, cam: face(-.3, 2.4, -.3, 44), fx: { hum: .7 } },
    ] },
  { spk: 'theo', text: "Theo isn't that rare a name. I told myself that the whole walk to aisle six.",
    shots: [
      { set: 'aisle', w: 1.2, act: (S, u) => { const z = lerp(8.5, 4.5, u); base(S, { lz: z, sign: 6 }); theo(S, z, { walk: S.t, expr: 'worried' }); }, cam: { p: [.6, 1.4, -.5], p2: [.5, 1.5, .3], l: [0, 2.6, 4.5], fov: 52, ap: .0015 }, sfx: [[.2, 'step', .3], [.5, 'step', .3], [.8, 'step', .3]] },
    ] },
  { spk: 'theo', text: 'The aisle was empty. Except for one red cart, parked in the middle. With a folded list tucked in the front.',
    shots: [
      { set: 'aisle', w: 1.2, act: (S, u) => { base(S, { lz: -3, sign: 6, cart: true }); theo(S, lerp(2.5, 1.5, u), { x: -.5, walk: u < .9 ? S.t : null, expr: 'worried' }); }, cam: { p: [-.9, 2.9, 4.0], p2: [-.8, 2.8, 3.6], l: [.25, .9, -7], fov: 44, ap: .0015, focus: 9 }, fx: { hum: .6 } },
      { set: 'aisle', w: 1, act: (S) => { base(S, { lz: -5, sign: 6, cart: true }); theo(S, -5.6, { x: .2, head: [0, .5], expr: 'worried' }); }, cam: { p: [.85, 1.35, -7.9], p2: [.8, 1.3, -7.75], l: [.3, .85, -6.6], fov: 46, ap: .005 } },
    ] },
  { spk: 'theo', text: "It was my mom's handwriting. Milk. Eggs. Lemons. And at the bottom, underlined twice. Theo's birthday cake.",
    shots: [
      { set: 'insert', w: 1.6, act: () => {}, cam: { p: [0, 100, 1.75], p2: [0, 99.8, 1.45], l: [0, 100, 0], l2: [0, 99.8, 0], fov: 56, ap: .0005 }, fx: { hum: .9 }, sfx: [[.1, 'paper', .5]] },
      { set: 'aisle', w: 1, act: (S) => { base(S, { lz: -5, sign: 6, cart: true }); theo(S, -5.6, { x: .2, head: [0, .4], expr: 'sad', armR: [-1.3, -.2] }); }, cam: face(-.5, 2.2, -.3, 44) },
    ] },
  { spk: 'theo', text: 'My birthday is tomorrow.',
    shots: [{ set: 'aisle', w: 1, act: (S) => { base(S, { lz: -5, sign: 6, cart: true }); theo(S, -5.6, { x: .2, head: [0, 0], expr: 'scared', noBlink: true }); }, cam: { ...face(.2, 2.0, -.25, 40), p2: S => rel(S.c.theo.head, S.c.theo, .15, -.2, 1.5) }, fx: { hum: 1.1 } }] },
  { spk: 'theo', text: 'Then, from the next aisle over, someone called my name. The exact way she used to. Two notes, going up at the end.',
    shots: [
      { set: 'aisle', w: 1, act: (S, u) => { base(S, { lz: -5, sign: 6, cart: true }); theo(S, -5.6, { x: .2, head: [lerp(0, 1.1, smooth(seg(u, .2, .6))), 0], expr: 'shocked', noBlink: true }); }, cam: face(-.6, 2.4, -.3, 46), fx: { hum: 1.2 } },
      { set: 'aisle', w: 1, act: (S) => { base(S, { lz: -5, sign: 6, cart: true }); theo(S, -5.6, { x: .2, head: [1.1, 0], expr: 'shocked' }); }, cam: { p: [-.3, 1.9, -9.6], p2: [-.3, 1.85, -9.3], l: [0, 1.5, 7], fov: 44, ap: .001, focus: 10 } },
    ] },
  { spk: 'mom', text: "Theo? Honey, grab the lemons. I'll meet you up front.", hold: 1.4, tail: .6,
    shots: [
      { set: 'aisle', w: 1, act: (S) => { base(S, { lz: -5, sign: 6, cart: true }); theo(S, -5.6, { x: .2, head: [.9, 0], expr: 'scared', noBlink: true }); }, cam: face(-.4, 2.0, -.3, 42), fx: { hum: 1.3 } },
      { set: 'aisle', w: 1.2, act: (S, u) => { base(S, { lz: 2, sign: 6, cart: true, mom: lerp(-3.2, 3.2, seg(u, .25, .8)) }); theo(S, -5.6, { x: .2, ry: lerp(Math.PI, 0, smooth(seg(u, 0, .3))), expr: 'shocked' }); }, cam: { p: [.9, 2.0, -8.4], p2: [.85, 1.95, -8.1], l: [0, 1.4, 7], fov: 40, ap: .0008, focus: 13 }, fx: { glitch: [[1.4, .35, 1.0]] }, sfx: [[1.4, 'hit', .8], [1.4, 'sting', .6]] },
    ] },
];
ep.end = { l1: 'A COINCIDENCE...', l3: 'OR A VISIT?', cta: 'Follow for Part 2 ↓', dur: 3.6 };
ep.upload = {
  title: 'The store paged me: "Theo, your mother is waiting"… she died 6 years ago 🛒 #shorts',
  description: "Every Saturday my mom took me to the same grocery store. She passed six years ago. I still shop there. 🛒\nLast Saturday the speakers said: Would Theo please come to aisle six, your mother is waiting.\nIn aisle six there was a cart, and a list in her handwriting. Then someone called my name the way only she did. Part 2 coming.\n\n#r-shortz #glitchfiles #glitchinthematrix #creepy #scarystories #grocerystore #storytime #unexplained #shorts",
  tags: 'r-shortz, glitchfiles, glitchinthematrix, creepy, scarystories, grocerystore, storytime, unexplained, animation, shorts, fyp',
};
export default ep;
