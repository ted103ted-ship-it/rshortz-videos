// GLITCH FILES · EP 61 — "Walk"
// A "the crosswalk figure left its light" story of the kind r/Glitch_in_the_Matrix is known for, retold in our own words; names, street and details are ours.
import * as THREE from 'three';
import { Char, box, cyl, mat, canvasTex, redraw, smooth, lerp, seg, clamp, wp, phone } from '../engine/lib.js';
import { buildStreet } from './ep38.js';

// ---------- the little white figure, drawn LED-style ----------
// st: { mode: 'hand' | 'walk' | 'turn' | 'face' | 'leave' | 'empty', ph: walk phase, k: 0..1, dx: horizontal offset (canvas widths), s: scale }
const figure = (c, w, h, st) => {
  const s = (st.s || 1) * h / 128, cx = w / 2 + (st.dx || 0) * w, base = h * (st.base ?? .88);
  c.save(); c.translate(cx, base); c.scale(s, s);
  c.strokeStyle = c.fillStyle = '#f4f8ff'; c.lineCap = 'round'; c.lineWidth = 9; c.shadowColor = '#cfe6ff'; c.shadowBlur = 10;
  const front = st.mode === 'face' || st.mode === 'turn' && st.k > .5;
  c.beginPath(); c.arc(front ? 0 : 6, -92, 11, 0, 7); c.fill();
  if (front) {
    c.beginPath(); c.moveTo(0, -78); c.lineTo(0, -42); c.stroke();                       // body
    c.beginPath(); c.moveTo(-15, -74); c.lineTo(-17, -46); c.moveTo(15, -74); c.lineTo(17, -46); c.stroke(); // arms down
    c.beginPath(); c.moveTo(0, -42); c.lineTo(-10, 0); c.moveTo(0, -42); c.lineTo(10, 0); c.stroke();      // legs
  } else {
    const a = Math.sin(st.ph || 0) * (st.mode === 'turn' ? (1 - st.k * 2) : 1) * .55;
    c.beginPath(); c.moveTo(4, -78); c.lineTo(0, -42); c.stroke();
    c.beginPath(); c.moveTo(3, -72); c.lineTo(3 + Math.sin(a) * 24, -72 + Math.cos(a) * 26); c.moveTo(3, -72); c.lineTo(3 - Math.sin(a) * 24, -72 + Math.cos(a) * 26); c.stroke();
    c.beginPath(); c.moveTo(0, -42); c.lineTo(Math.sin(a) * 26, 0); c.moveTo(0, -42); c.lineTo(-Math.sin(a) * 26, 0); c.stroke();
  }
  c.restore();
};
const hand = (c, w, h) => {
  c.save(); c.translate(w / 2, h / 2 + 6); c.fillStyle = '#ff7a1a'; c.shadowColor = '#ff7a1a'; c.shadowBlur = 12;
  c.fillRect(-24, -10, 48, 44); for (let i = 0; i < 4; i++) c.fillRect(-24 + i * 12.5, -46 + Math.abs(i - 1.5) * 6, 10, 40); c.fillRect(-38, 0, 14, 30);
  c.restore();
};
const drawSignal = st => (c, w, h) => {
  c.fillStyle = '#060607'; c.fillRect(0, 0, w, h);
  c.fillStyle = '#121214'; for (let y = 4; y < h; y += 8) for (let x = 4; x < w; x += 8) c.fillRect(x - 1, y - 1, 2, 2); // LED grid
  if (st.mode === 'hand') hand(c, w, h);
  else if (st.mode !== 'empty') figure(c, w, h, st);
};

const SIGNALS = [{ x: .9, z: -3.3, ry: 0, near: false }, { x: 12, z: -3.3, ry: 0 }, { x: 24, z: -3.3, ry: 0 }, { x: -12, z: -3.3, ry: 0 }, { x: -.9, z: 3.3, ry: Math.PI, near: true }];
const ep = {
  key: 'ep61', brand: 'GLITCH FILES', tag: 'GLITCH FILES · EP 61', title: 'WALK', tint: [.98, 1.0, 1.04],
  speakers: { ray: { name: 'RAY', role: 'NARRATION', hi: '#9fd0ff' } },
  init(E) {
    const g = E.sets.street = buildStreet(), ud = g.userData;
    // zebra crossing at x 0
    const paint = mat('#d8d8d0', { rough: .8 });
    for (let z = -2.6; z <= 2.6; z += .65) g.add(box(2.2, .012, .38, paint, 0, .006, z, { cast: false }));
    // signal poles
    const pole = mat('#2a2c30', { metal: .5, rough: .5 });
    ud.sig = SIGNALS.map(sp => {
      const p = new THREE.Group(); p.position.set(sp.x, .14, sp.z); p.rotation.y = sp.ry; g.add(p);
      p.add(cyl(.06, 2.9, pole, 0, 1.45, 0, 10));
      p.add(box(.42, .46, .26, mat('#1a1a1c', { rough: .6 }), 0, 2.55, .14)); p.add(box(.46, .06, .16, mat('#1a1a1c'), 0, 2.81, .32)); // housing + visor
      const tex = canvasTex(128, 128, drawSignal({ mode: 'hand' }));
      const face = new THREE.Mesh(new THREE.PlaneGeometry(.36, .36), new THREE.MeshStandardMaterial({ map: tex, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 1.2, roughness: .5 }));
      face.position.set(0, 2.55, .272); p.add(face);
      return { p, tex, face, ...sp };
    });
    ud.setSig = (i, st) => redraw(ud.sig[i].tex, drawSignal(st));
    const C = E.cast;
    C.ray = new Char({ name: 'ray', skin: '#b07a56', hair: '#1a1410', hairStyle: 'short', top: '#4a5a3a', pants: '#2a2c34', shoes: '#3a2a20', beard: '#1a1410' });
    E.props.phone = phone((c, w, h) => { c.fillStyle = '#000'; c.fillRect(0, 0, w, h); });
    E.props.phone.userData.screen.material.emissiveIntensity = .9; E.scene.add(E.props.phone);
    E.props.glowL = new THREE.PointLight('#cfe0ff', 0, 1.2, 2); E.scene.add(E.props.glowL);
  },
};

// ---------- staging ----------
const RAY = { x: -.4, z: 3.75, ry: Math.PI };       // on the curb (top .14), facing across the road
// all signals: o.far = state of the one across the road; o.row = state for the others down the street; o.near = the one beside me
const street = (S, o = {}) => {
  const ud = S.set.userData, t = S.t;
  const walk = { mode: 'walk', ph: t * 4 };
  const def = o.far || { mode: 'hand' };
  ud.setSig(0, def);
  for (const i of [1, 2, 3]) ud.setSig(i, o.row || (def.mode === 'hand' ? def : walk));
  ud.setSig(4, o.near || (def.mode === 'hand' ? def : walk));
};
const ray = (S, o = {}) => {
  const C = S.c.ray, P = S.p, up = o.phone || 0;
  C.pose({ ...RAY, y: .14, t: S.t, expr: o.expr || 'neutral', head: o.head || [0, lerp(-.12, .35, up)], noBlink: !!o.stare,
    armL: [-.1, .1], armR: [lerp(-.1, -1.25, smooth(up)), lerp(-.1, -.3, smooth(up))] });
  P.phone.visible = up > .35; P.glowL.intensity = 0;
  if (P.phone.visible) {
    const gp = C.grip('R', .045, .02); P.phone.position.set(gp[0], gp[1], gp[2]); P.phone.lookAt(...wp(C.head, 0, .3, .25));
    P.glowL.position.set(gp[0], gp[1] + .08, gp[2] - .1); P.glowL.intensity = .25;
    redraw(P.phone.userData.tex, (c, w, h) => { c.fillStyle = '#000'; c.fillRect(0, 0, w, h); if (o.scr) figure(c, w, h, { s: .9, ...o.scr }); });
  }
};
const head = S => wp(S.c.ray.head, 0, .25, 0);
const WIDE = { p: [-7.5, 2.6, 7.2], p2: [-6.8, 2.5, 6.6], l: [-.8, 1.2, 2.6], fov: 50, ap: .0008, focus: 9 };
const SIG = { p: [-.2, 1.85, 2.9], p2: [-.15, 1.9, 2.7], l: [.9, 2.69, -3.3], fov: 13, ap: .0004, focus: 6 };
const FACE = { p: [-1.05, 1.75, 1.75], p2: [-.95, 1.75, 1.9], l: S => head(S), fov: 58, ap: .004 };
const ROW = { p: [-1.2, 2.0, 3.1], p2: [-1.0, 2.0, 3.0], l: [18, 2.4, -3.3], fov: 40, ap: .0006, focus: 15 };
const PHONECAM = { p: S => { const h = wp(S.c.ray.head, 0, .3, .25), q = wp(S.p.phone, 0, 0, 0); return [lerp(q[0], h[0], .42), lerp(q[1], h[1], .42), lerp(q[2], h[2], .42)]; }, l: S => wp(S.p.phone, 0, 0, 0), fov: 50, ap: .004 };
const BACK = { p: [1.4, 1.9, 6.0], p2: [1.3, 1.88, 5.7], l: [.6, 1.9, -3.3], fov: 44, ap: .001, focus: 7 };

ep.beats = [
  { spk: 'ray', text: 'Two in the morning, walking home. I stopped at the crosswalk on Alder Street and waited for the light, even though there wasn\'t a car for miles.', flag: 'WEDNESDAY · 2:04 AM', hold: .4,
    shots: [
      { set: 'street', w: 1.3, amb: 'road', act: (S, u) => { street(S); ray(S, { head: [0, 0] }); }, cam: WIDE, fx: { fadeIn: .6 } },
      { set: 'street', w: 1, act: (S) => { street(S); ray(S, { head: [0, -.1] }); }, cam: FACE },
      { set: 'street', w: 1, act: (S) => { street(S); ray(S); }, cam: SIG, sfx: [[.3, 'tick', .25], [.6, 'tick', .25]] },
    ] },
  { spk: 'ray', text: 'The little white walking man came on. But he didn\'t blink like he usually does. He stopped, mid-step. And turned around to face me.', hold: .5,
    shots: [
      { set: 'street', w: 1, act: (S) => { street(S, { far: { mode: 'walk', ph: S.t * 4 } }); ray(S); }, cam: BACK, sfx: [[.1, 'bell', .2]] },
      { set: 'street', w: 1.1, act: (S, u) => { const k = seg(u, .25, .5); street(S, { far: { mode: 'walk', ph: k > 0 ? 1.1 : S.t * 4 }, row: { mode: 'walk', ph: S.t * 4 } }); ray(S); }, cam: SIG },
      { set: 'street', w: 1.2, act: (S, u) => { const k = smooth(seg(u, .15, .7)); street(S, { far: { mode: k >= 1 ? 'face' : 'turn', k, ph: 1.1 }, row: { mode: 'walk', ph: S.t * 4 } }); ray(S, { expr: 'worried' }); }, cam: { ...SIG, fov: 11 }, fx: { hum: .3 }, sfx: [[.5, 'glitch', .25]] },
    ] },
  { spk: 'ray', text: 'He just stood there on the light, looking straight at me. Then he walked to the edge of the box, and stepped out of it. The signal went dark.', hold: .6,
    shots: [
      { set: 'street', w: 1, act: (S) => { street(S, { far: { mode: 'face' } }); ray(S, { expr: 'scared', stare: true }); }, cam: FACE },
      { set: 'street', w: 1.3, act: (S, u) => { const k = seg(u, .1, .85); street(S, { far: k <= 0 ? { mode: 'face' } : k < 1 ? { mode: 'leave', ph: S.t * 4, dx: lerp(0, .62, k) } : { mode: 'empty' } }); ray(S, { expr: 'scared' }); }, cam: SIG, fx: { hum: .4 } },
      { set: 'street', w: 1, act: (S) => { street(S, { far: { mode: 'empty' } }); ray(S, { expr: 'scared', head: [.15, -.05] }); }, cam: BACK, sfx: [[.2, 'buzz', .2]] },
    ] },
  { spk: 'ray', text: 'I looked down the street. Every crossing signal for blocks was empty. No hand. No walking man. Just black boxes.', hold: .6,
    shots: [
      { set: 'street', w: 1.3, act: (S) => { street(S, { far: { mode: 'empty' }, row: { mode: 'empty' }, near: { mode: 'empty' } }); ray(S, { head: [-.8, 0], expr: 'scared' }); }, cam: ROW, fx: { hum: .4 } },
      { set: 'street', w: 1, act: (S) => { street(S, { far: { mode: 'empty' }, row: { mode: 'empty' }, near: { mode: 'empty' } }); ray(S, { head: [-.7, 0], expr: 'scared', stare: true }); }, cam: { ...FACE, p: [.4, 1.75, 2.0], p2: [.3, 1.75, 2.1] } },
    ] },
  { spk: 'ray', text: 'I told myself it was a power cut. But the streetlights were still on. The houses still had lights in their windows. Only the walking men were gone.', hold: .5,
    shots: [
      { set: 'street', w: 1.2, act: (S) => { street(S, { far: { mode: 'empty' }, row: { mode: 'empty' }, near: { mode: 'empty' } }); ray(S, { head: [.6, .1], expr: 'worried' }); }, cam: { p: [2.2, 1.4, 5.2], p2: [2.0, 1.45, 5.0], l: [-6, 3.0, -8], fov: 52, ap: .0006, focus: 10 } },
      { set: 'street', w: 1, act: (S) => { street(S, { far: { mode: 'empty' }, row: { mode: 'empty' }, near: { mode: 'empty' } }); ray(S, { head: [0, -.05], expr: 'worried' }); }, cam: { ...SIG, fov: 18 }, fx: { hum: .3 } },
    ] },
  { spk: 'ray', text: 'Then my phone buzzed in my pocket. I took it out. The screen was black, except for one little white figure.', hold: .6,
    shots: [
      { set: 'street', w: 1.1, act: (S, u) => { street(S, { far: { mode: 'empty' }, row: { mode: 'empty' }, near: { mode: 'empty' } }); ray(S, { phone: smooth(seg(u, .3, .8)), scr: { mode: 'face', s: .45, base: .72 }, expr: 'worried' }); }, cam: WIDE, sfx: [[.15, 'buzz', .5]] },
      { set: 'street', w: 1.2, act: (S) => { street(S, { far: { mode: 'empty' }, row: { mode: 'empty' }, near: { mode: 'empty' } }); ray(S, { phone: 1, scr: { mode: 'face', s: .45, base: .72 }, expr: 'scared' }); }, cam: PHONECAM, fx: { hum: .5 } },
    ] },
  { spk: 'ray', text: 'He was walking. Toward the bottom of the screen. Toward my hand. And every step, the phone got a little colder.', hold: 1.6, tail: .6,
    shots: [
      { set: 'street', w: 1.2, act: (S, u) => { street(S, { far: { mode: 'empty' }, row: { mode: 'empty' }, near: { mode: 'empty' } }); ray(S, { phone: 1, scr: { mode: 'face', s: lerp(.45, 1.0, smooth(u)), base: lerp(.72, 1.12, smooth(u)) }, expr: 'scared', stare: true }); }, cam: PHONECAM, fx: { hum: .7 }, sfx: [[.2, 'step', .15], [.5, 'step', .2], [.8, 'step', .25]] },
      { set: 'street', w: 1, act: (S) => { street(S, { far: { mode: 'empty' }, row: { mode: 'empty' }, near: { mode: 'empty' } }); ray(S, { phone: 1, scr: { mode: 'face', s: 1.2, base: 1.3 }, expr: 'shocked', stare: true }); }, cam: { ...FACE, p: [-.75, 1.62, 2.1], p2: [-.7, 1.62, 2.25], fov: 54 }, fx: { glitch: [[.5, .35, 1.0]], hum: .9 }, sfx: [[.5, 'sting', .6]] },
    ] },
];
ep.end = { l1: 'IT LEFT THE SIGNAL...', l3: "IT'S IN MY PHONE NOW", cta: 'Follow for Part 2 ↓', dur: 4.0 };
ep.upload = {
  title: 'The crosswalk man turned around and looked at me… 😨 #shorts',
  description: "2 a.m., empty street, waiting at a crosswalk. The little white walking man came on, stopped mid-step, and turned to face me. Then he walked out of the light and the signal went dark.\nEvery signal on the street was empty. Then my phone buzzed: a black screen, and one little white figure walking toward my hand. Part 2 coming.\n\n#r-shortz #glitchfiles #glitchinthematrix #creepy #scarystories #storytime #unexplained #paranormal #shorts",
  tags: 'r-shortz, glitchfiles, glitchinthematrix, creepy, scarystories, storytime, unexplained, paranormal, crosswalk, animation, shorts, fyp',
};
export default ep;
