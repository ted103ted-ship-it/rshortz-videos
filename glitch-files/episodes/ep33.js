// GLITCH FILES · EP 33 — "Night Line"
// A "a stranger on the radio was describing my drive as it happened" story of the kind r/Glitch_in_the_Matrix is known for, retold in our own words; names, road and details are ours.
import * as THREE from 'three';
import { Char, box, mat, glow, canvasTex, redraw, rrect, seg, smooth, lerp, wp } from '../engine/lib.js';
import { buildHighway } from './ep3.js';

const greenSign = (top, big, sub) => (c, w, h) => {
  c.fillStyle = '#0f6b3a'; rrect(c, 0, 0, w, h, 18); c.fill(); c.strokeStyle = '#f4f4f4'; c.lineWidth = 8; rrect(c, 10, 10, w - 20, h - 20, 12); c.stroke();
  c.fillStyle = '#f4f4f4'; c.textAlign = 'center'; c.font = '800 44px Inter'; c.fillText(top, w / 2, 80); c.font = '900 110px Inter'; c.fillText(big, w / 2, 200); if (sub) { c.font = '800 34px Inter'; c.fillText(sub, w / 2, 245); }
};
const radioDraw = on => (c, w, h) => {
  c.fillStyle = '#05070a'; c.fillRect(0, 0, w, h);
  c.fillStyle = on ? '#7ae0ff' : '#3a6a7a'; c.font = '800 64px Inter'; c.textAlign = 'center'; c.fillText(on ? 'FM 87.7' : 'SCAN…', w / 2, 92);
  c.font = '700 30px Inter'; c.fillText(on ? 'NIGHT LINE' : '', w / 2, 140);
  c.fillStyle = '#2a3a44'; for (let i = 0; i < 12; i++) c.fillRect(w * .1 + i * w * .068, 170, w * .045, on ? 10 + ((i * 7) % 5) * 6 : 6);
};
const dashDraw = on => (c, w, h) => {
  c.fillStyle = '#121316'; c.fillRect(0, 0, w, h);
  c.fillStyle = '#1c1e22'; rrect(c, 40, 300, w - 80, 380, 30); c.fill();
  c.save(); c.translate(70, 350); radioDraw(on)(c, w - 140, 200); c.restore();
  c.fillStyle = '#2a2d33'; for (const x of [130, w - 130]) { c.beginPath(); c.arc(x, 620, 38, 0, 7); c.fill(); }
  c.fillStyle = '#3a3e46'; for (let i = 0; i < 4; i++) { rrect(c, 200 + i * 40, 600, 30, 40, 6); c.fill(); }
  c.fillStyle = on ? '#ff5a5a' : '#552222'; c.beginPath(); c.arc(w / 2, 575, 6, 0, 7); c.fill();
};
function buildInsert() {
  const g = new THREE.Group(); const t = canvasTex(540, 960, dashDraw(false)); g.userData.tex = t;
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(.9, 1.6), new THREE.MeshBasicMaterial({ map: t })); scr.position.set(0, 100, 0); g.add(scr);
  g.add(new THREE.AmbientLight('#ffffff', 1)); return g;
}
const dash = (S, on) => { const U = S.set.userData; if (U.on !== on) { U.on = on; redraw(U.tex, dashDraw(on)); } };
const RADIO = { p: [0, 100, 1.75], p2: [0, 99.95, 1.55], l: [0, 100, 0], l2: [0, 99.95, 0], fov: 56, ap: .0005 };
function deer() {
  const g = new THREE.Group(), fur = mat('#8a5a32', { rough: .9 }), dark = mat('#4a3020');
  g.add(box(.36, .42, 1.0, fur, 0, 1.05, 0)); g.add(box(.18, .5, .2, fur, 0, 1.4, .45)); g.add(box(.2, .22, .34, fur, 0, 1.68, .56)); g.add(box(.12, .08, .1, dark, 0, 1.62, .76));
  for (const s of [-1, 1]) { g.add(box(.05, .1, .12, fur, s * .14, 1.82, .5)); g.add(box(.03, .1, .03, mat('#111'), s * .07, 1.72, .73)); }
  for (const [x, z] of [[-.12, .4], [.12, .4], [-.12, -.4], [.12, -.4]]) g.add(box(.08, .85, .08, fur, x, .42, z));
  g.add(box(.1, .14, .06, mat('#f0ece0'), 0, 1.15, -.52));
  return g;
}

const ep = {
  key: 'ep33', brand: 'GLITCH FILES', tag: 'GLITCH FILES · EP 33', title: 'NIGHT LINE', tint: [1.03, 1.0, .97],
  speakers: {
    ben: { name: 'BEN', role: 'NARRATION', hi: '#ffd27a' },
    host: { name: 'RADIO HOST', role: 'FM 87.7', hi: '#7ae0ff', color: '#7ae0ff' },
    caller: { name: 'CALLER', role: 'LINE 2', hi: '#ff8fb0', color: '#ff8fb0' },
  },
  init(E) {
    E.sets.road = buildHighway(); E.sets.insert = buildInsert();
    E.cast.ben = new Char({ name: 'ben', skin: '#e0b090', hair: '#3a2a1e', hairStyle: 'short', top: '#3a4a6a', pants: '#2b2f3a', beard: '#3a2a1e' });
    const P = E.props;
    P.radioTex = canvasTex(512, 200, radioDraw(false)); P.radioOn = false;
    P.radio = new THREE.Mesh(new THREE.PlaneGeometry(.32, .125), new THREE.MeshStandardMaterial({ map: P.radioTex, emissive: '#fff', emissiveMap: P.radioTex, emissiveIntensity: .9 })); E.scene.add(P.radio);
    const sign = (draw, wPx = 256, wM = .62) => { const g = new THREE.Group(); g.add(box(.08, 1.6, .08, '#8a8f94', 0, .8, 0)); const t = canvasTex(wPx, 256, draw); const pnl = new THREE.Mesh(new THREE.BoxGeometry(wM, .62, .04), [mat('#0f6b3a'), mat('#0f6b3a'), mat('#0f6b3a'), mat('#0f6b3a'), new THREE.MeshStandardMaterial({ map: t, roughness: .6 }), mat('#0f6b3a')]); pnl.position.set(0, 1.75, 0); g.add(pnl); E.scene.add(g); return g; };
    P.mile = sign(greenSign('MILE', '112'));
    P.exit = sign(greenSign('EXIT', '9', 'NEXT RIGHT'), 256, .62); P.exit.scale.setScalar(1.6);
    P.deer = deer(); P.deer.scale.setScalar(1.25); E.scene.add(P.deer);
  },
};

// ---------- staging ----------
const R = S => S.set.userData;
const SX = 5.0;
const base = (S, o = {}) => {
  const U = R(S); U.carB.visible = false; U.carA.position.z = 4;
  S.c.ben.pose({ x: 2.35, y: .35 + U.carA.position.y, z: 4.3, ry: 0, sit: true, seatH: .45, scale: .86, t: S.t, armR: [-1.1, .1], armL: [-1.1, -.1], expr: 'neutral', ...(o.ben || {}) });
  const P = S.p; const on = !!o.radio; if (P.radioOn !== on) { P.radioOn = on; redraw(P.radioTex, radioDraw(on)); }
  P.radio.position.set(2.0, 1.06, 4.79); P.radio.rotation.set(-.35, Math.PI, 0);
  P.mile.visible = o.mile != null; if (o.mile != null) { P.mile.position.set(SX + .2, 0, o.mile); P.mile.rotation.y = Math.PI + .3; }
  P.exit.visible = o.exit != null; if (o.exit != null) { P.exit.position.set(SX + .6, 0, o.exit); P.exit.rotation.y = Math.PI + .2; }
  P.deer.visible = o.deer != null; if (o.deer != null) { P.deer.position.set(SX + .4, 0, o.deer); P.deer.rotation.y = -Math.PI / 2 + .25; }
};
const FACE = { p: [4.15, 1.5, 4.55], p2: [4.0, 1.5, 4.5], l: S => wp(S.c.ben.head, 0, .05, 0), fov: 40, ap: .004 };
const POV = { p: [2.3, 1.62, 4.45], p2: [2.3, 1.62, 4.5], l: [3.1, 1.15, 34], fov: 52, ap: .0008, focus: 20 };
const CHASE = { p: [-1.4, 1.5, 10], p2: [-1.0, 1.35, 8], l: [1.9, 1, 3], l2: [1.9, 1, 1], fov: 40, ap: .0015 };

ep.beats = [
  { spk: 'ben', text: "I drive the same forty minutes home every night. Same highway. Same exit. Exit nine.", flag: 'TUESDAY · 9:40 PM', hold: .2,
    shots: [
      { set: 'road', w: 1.2, amb: 'road', act: (S) => { base(S); }, cam: CHASE, fx: { fadeIn: .5 } },
      { set: 'road', w: 1, act: (S) => { base(S, { ben: { head: [.2, 0] } }); }, cam: FACE },
    ] },
  { spk: 'ben', text: "To stay awake I scan the radio. Last Tuesday it stopped on a station I'd never heard before. Just a man, and a phone line.",
    shots: [
      { set: 'insert', w: 1, act: (S, u) => { dash(S, u > .55); }, cam: RADIO, sfx: [[.1, 'crackle', .5], [.5, 'tick', .4]] },
      { set: 'road', w: 1, act: (S) => { base(S, { radio: true, ben: { expr: 'suspicious', head: [-.3, .2] } }); }, cam: { p: [1.9, 1.55, 5.95], p2: [1.9, 1.55, 5.8], l: [2.1, 1.25, 3.4], fov: 52, ap: .002 } },
    ] },
  { spk: 'ben', text: "No music. No ads. Just people calling in, one after another, describing somebody else's drive home.",
    shots: [
      { set: 'road', w: 1, act: (S) => { base(S, { radio: true }); }, cam: CHASE },
      { set: 'road', w: 1, act: (S) => { base(S, { radio: true, ben: { expr: 'suspicious', head: [.3, .1] } }); }, cam: FACE },
    ] },
  { spk: 'host', text: "Go ahead, caller. You're on the night line.", hold: .5,
    shots: [{ set: 'insert', w: 1, act: (S) => { dash(S, true); }, cam: RADIO, fx: { hum: .4 } }] },
  { spk: 'caller', text: "There's a red car in the right lane, just passing mile marker one-twelve. In a second, he's going to see a deer.",
    shots: [
      { set: 'road', w: 1, act: (S, u) => { base(S, { radio: true, mile: lerp(40, 8, u) }); }, cam: POV },
      { set: 'road', w: 1, act: (S) => { base(S, { radio: true, ben: { expr: 'worried', head: [.35, .1] } }); }, cam: FACE, fx: { hum: .6 } },
    ] },
  { spk: 'ben', text: 'I was driving a red car. I looked up. Mile one-twelve. And a deer stepped out onto the shoulder, and watched me all the way past.', hold: .8,
    shots: [
      { set: 'road', w: 1, act: (S, u) => { base(S, { radio: true, mile: lerp(14, -4, u) }); }, cam: POV },
      { set: 'road', w: 1.2, act: (S, u) => { base(S, { radio: true, deer: lerp(30, 7, u) }); }, cam: POV, fx: { hum: .8 }, sfx: [[.4, 'drone', .4]] },
      { set: 'road', w: 1.2, act: (S, u) => { base(S, { radio: true, deer: 6.4, ben: { head: [.9, 0], expr: 'scared', noBlink: true } }); S.p.deer.position.x = 5.0; S.p.deer.rotation.y = -2.23 + .25 * (1 - u); }, cam: { p: [7.9, 2.1, 9.2], p2: [7.7, 2.05, 8.9], l: [2.6, 1.2, 4.3], fov: 46, ap: .0015, focus: 6 } },
    ] },
  { spk: 'ben', text: 'I turned it up. My hands were shaking on the wheel.',
    shots: [
      { set: 'insert', w: 1, act: (S) => { dash(S, true); }, cam: RADIO, sfx: [[.3, 'tick', .4]] },
      { set: 'road', w: 1, act: (S) => { base(S, { radio: true, ben: { expr: 'scared', armL: [-1.1 + Math.sin(S.t * 30) * .03, -.1] } }); }, cam: { p: [1.9, 1.55, 5.95], p2: [1.9, 1.55, 5.85], l: [2.1, 1.25, 3.4], fov: 52, ap: .002 } },
    ] },
  { spk: 'ben', text: "I checked later. There's no station at eighty-seven point seven. There never has been.", hold: .7,
    shots: [{ set: 'insert', w: 1, act: (S) => { dash(S, true); }, cam: RADIO, fx: { hum: .8 } }] },
  { spk: 'host', text: 'And what happens next, caller?',
    shots: [{ set: 'road', w: 1, act: (S, u) => { base(S, { radio: true, exit: lerp(60, 30, u) }); }, cam: POV, fx: { hum: .9 } }] },
  { spk: 'caller', text: "He takes exit nine. Like he always does. Ben... don't take exit nine.", hold: 1.2, tail: .6,
    shots: [
      { set: 'road', w: 1, act: (S, u) => { base(S, { radio: true, exit: lerp(30, 16, u) }); }, cam: POV, fx: { hum: 1.1 } },
      { set: 'road', w: 1, act: (S) => { base(S, { radio: true, ben: { expr: 'shocked', noBlink: true, head: [.4, .1] } }); }, cam: FACE, fx: { hum: 1.3 } },
      { set: 'road', w: 1, act: (S) => { base(S, { radio: true, exit: 11 }); }, cam: { p: [4.2, 1.3, 3.5], p2: [4.3, 1.25, 4.2], l: [5.6, 2.6, 11], fov: 46, ap: .001 }, fx: { glitch: [[.9, .35, 1.0]] }, sfx: [[.9, 'hit', .8], [.9, 'sting', .6]] },
    ] },
];
ep.end = { l1: 'A COINCIDENCE...', l3: 'OR A WARNING?', cta: 'Follow for Part 2 ↓', dur: 4.2 };
ep.upload = {
  title: 'A caller on the radio was describing MY drive… then she said my name 📻 #shorts',
  description: "Same highway home every night. Last Tuesday the radio landed on a station I'd never heard: a host and a phone line. 📻\nThe caller described a red car passing mile marker 112, and said he was about to see a deer. Then I saw the deer.\nThen she said my name, and told me not to take my exit. Part 2 coming.\n\n#r-shortz #glitchfiles #glitchinthematrix #creepy #scarystories #radio #highway #storytime #unexplained #shorts",
  tags: 'r-shortz, glitchfiles, glitchinthematrix, creepy, scarystories, radio, highway, storytime, unexplained, animation, shorts, fyp',
};
export default ep;
