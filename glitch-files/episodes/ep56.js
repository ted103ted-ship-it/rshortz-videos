// GLITCH FILES · EP 56 — "Falling Up"
// A "gravity let go of everything around me" story of the kind r/Glitch_in_the_Matrix is known for, retold in our own words; names, place and details are ours.
import * as THREE from 'three';
import { Char, box, cyl, mat, smooth, lerp, seg, wp, fall } from '../engine/lib.js';
import { buildLaundromat } from './ep11.js';

const ep = {
  key: 'ep56', brand: 'GLITCH FILES', tag: 'GLITCH FILES · EP 56', title: 'FALLING UP', tint: [.98, 1.02, 1.02],
  speakers: { dana: { name: 'DANA', role: 'NARRATION', hi: '#9fe6d8' }, hal: { name: 'HAL', role: 'CUSTOMER', hi: '#ffcf5a', color: '#ffcf5a' } },
  init(E) {
    const g = buildLaundromat(); E.sets.laund = g; const ud = g.userData;
    ud.stackBase = ud.stacks.children.map(m => m.position.clone());
    // things that are already on the ceiling (only shown at the end)
    const ceil = ud.ceil = new THREE.Group(); g.add(ceil);
    const boot = mat('#4a3322', { rough: .8 });
    for (const [x, z, r] of [[-1.42, -1.75, .3], [-1.08, -1.7, -.2]]) { const b = new THREE.Group(); b.position.set(x, 3.28, z); b.rotation.y = r; b.scale.setScalar(1.3); b.add(box(.15, .12, .3, boot, 0, 0, .04)); b.add(box(.15, .16, .14, boot, 0, -.1, -.06)); ceil.add(b); }
    ud.jacket = new THREE.Group(); ud.jacket.position.set(-1.25, 3.33, -1.15); ud.jacket.rotation.y = 1.4; ceil.add(ud.jacket);
    const jm = mat('#3c4a32', { rough: .9 });
    ud.jacket.add(box(.62, .07, .7, jm, 0, 0, 0)); ud.jacket.add(box(.08, .02, .7, mat('#2a3322'), 0, -.04, 0));
    ud.sleeve = new THREE.Group(); ud.sleeve.position.set(.31, 0, -.3); ud.jacket.add(ud.sleeve); ud.sleeve.add(box(.5, .06, .16, jm, .25, 0, 0));
    ud.jacket.add(box(.5, .06, .16, jm, -.55, 0, -.25));
    for (let i = 0; i < 7; i++) ceil.add(cyl(.03, .006, mat('#c9a64a', { metal: .9, rough: .25 }), -1.9 + i * .35, 3.37, -1.9 + (i % 3) * .5, 18));
    ceil.add(box(.16, .05, .3, mat('#e8e2d0', { rough: 1 }), .2, 3.34, -1.6)); ceil.add(box(.16, .05, .3, mat('#5a6a8a', { rough: 1 }), -1.7, 3.34, -.3));
    // a loose plastic chair and dryer lint
    ud.ceilLight = new THREE.PointLight('#eef4ff', 0, 2.2, 1.6); ud.ceilLight.position.set(-1.25, 2.85, -1.3); g.add(ud.ceilLight);
    ud.chair = new THREE.Group(); g.add(ud.chair);
    const cm = mat('#e7a43a', { rough: .5 });
    ud.chair.add(box(.5, .06, .5, cm, 0, .48, 0)); ud.chair.add(box(.5, .5, .06, cm, 0, .75, -.25));
    for (const dx of [-.2, .2]) for (const dz of [-.2, .2]) ud.chair.add(cyl(.025, .46, mat('#888'), dx, .23, dz));
    ud.lint = [];
    for (let i = 0; i < 9; i++) { const l = box(.1 + (i % 3) * .04, .04, .08 + (i % 2) * .05, mat(i % 2 ? '#d8d8dc' : '#b8bcc4', { rough: 1 }), 0, 0, 0); g.add(l); ud.lint.push(l); }
    E.cast.dana = new Char({ name: 'dana', skin: '#f0c8a4', hair: '#2a1a12', hairStyle: 'ponytail', top: '#8a3a5a', pants: '#2e3550', shoes: '#f0f0f0' });
    E.cast.hal = new Char({ name: 'hal', skin: '#c99a76', hair: '#bdbdbd', hairStyle: 'bald', top: '#6b5a45', pants: '#3a3a40', glasses: true, beard: true });
    const P = E.props;
    P.coin = cyl(.045, .008, mat('#c9a64a', { metal: .9, rough: .25 }), 0, 0, 0, 20); P.coin.rotation.order = 'YXZ'; E.scene.add(P.coin);
    P.shirt = box(.36, .03, .3, mat('#d9d4c8', { rough: .9 })); E.scene.add(P.shirt);
  },
};

// ---------- staging ----------
const DANA = { x: -.7, z: -2.05, ry: 0 };
const HAL = { x: .6, z: -.35, ry: Math.PI };
// the quarter leaves her outstretched left hand; COIN holds that spot (computed from her pose on first use)
const DROP = { armL: [-.35, -.85] };
const COIN = { x: -1.5, z: -2.1, y: .95, set: false };
const coinSpot = S => { if (!COIN.set) { const C = S.c.dana, v = C.root.visible; C.pose({ ...DANA, t: 0, ...DROP }); const g = C.grip('L', .045, -.05); Object.assign(COIN, { x: g[0], y: g[1], z: g[2], set: true }); C.root.visible = v; } return COIN; };
// o: coin (height, null = hidden), lift 0..1 (how far the loose things have risen), ceil (show the ceiling), twitch
const laund = (S, o = {}) => {
  const ud = S.set.userData, t = S.t, lift = o.lift || 0;
  ud.setClock(11, 48); ud.mop.visible = false; ud.stacks.visible = true; ud.mon.rotation.y = -Math.PI / 2;
  ud.setCCTV(0, 0, t); ud.d7light.intensity = .3; ud.camLed.visible = Math.sin(t * 4) > 0;
  ud.stacks.children.forEach((m, k) => {
    const b = ud.stackBase[k]; const i = Math.round((b.x + .95) / .38);
    if (i > 2) { m.position.copy(b); m.rotation.set(0, 0, 0); return; }
    const h = smooth(seg(lift, i * .15 + (k % 3) * .06, .75 + i * .12 + (k % 3) * .04)) * (3.3 - b.y);
    m.position.set(b.x + Math.sin(t * .7 + k) * .05 * h, b.y + h + Math.sin(t * 1.3 + k) * .02 * h, b.z + Math.cos(t * .5 + k) * .05 * h);
    m.rotation.set(h * .4 + k * .1 * h, h * (.6 + k * .2), h * .2);
  });
  const ch = smooth(seg(lift, .25, 1));
  ud.chair.position.set(-2.6 + ch * .3, ch * 2.5, -.5); ud.chair.rotation.set(ch * .5, ch * .8, ch * 1.3 + (lift > .2 ? Math.sin(t * 9) * .02 * (1 - ch) : 0));
  ud.lint.forEach((l, k) => { const a = k * 2.4, r = .25 + k * .06, h = smooth(seg(lift, k * .05, .55 + k * .05)) * 3.3;
    l.position.set(-.9 + Math.cos(a) * r + Math.sin(t * .8 + k) * .04 * h, .02 + h, -2.3 + Math.sin(a) * r * .7); l.rotation.set(t * .3 * h + k, k, t * .2 * h); });
  ud.ceil.visible = !!o.ceil; ud.ceilLight.intensity = o.ceil ? 1.2 : 0;
  ud.sleeve.rotation.y = o.twitch ? Math.max(0, Math.sin(t * 2.3)) * .35 + Math.sin(t * 17) * .02 : 0;
  coinSpot(S); const c = S.p.coin; c.visible = o.coin != null;
  if (o.coin != null) { const hov = o.coin < .2 ? Math.sin(t * 3) * .004 : 0; c.position.set(COIN.x, o.coin + hov, COIN.z); c.rotation.set(o.coinTilt ?? .15, t * .6, 0); }
  const sh = S.p.shirt; sh.position.set(HAL.x - .05, .97, -1.0); sh.rotation.y = Math.sin(t * 1.4) * .1;
};
const dana = (S, o = {}) => S.c.dana.pose({ ...DANA, t: S.t, head: [0, .15], expr: 'neutral', ...o });
const hal = (S, o = {}) => { const f = o.fold ? Math.sin(S.t * 2.6) : 0;
  S.c.hal.pose({ ...HAL, t: S.t, head: [0, .5], expr: 'neutral', armR: [-.95 + f * .15, -.2], armL: [-.95 - f * .15, .2], ...o }); };
// holding the table edge while being pulled up: the body floats exactly as high as straight, taut arms allow
const EDGE = { z: -1.63, y: .955 + .07 }; // back edge of the folding table, hand centre resting on the top
const grab = (S, reach = 1, o = {}) => {
  const C = S.c.dana, lean = o.lean ?? .2;
  dana(S, { lean, expr: 'scared', ...o, y: 0 });
  const s0 = C.shoulder('R'), dz = EDGE.z - s0[2];
  const yT = EDGE.y + Math.sqrt(Math.max(0, .64 * .64 - dz * dz)) - s0[1];
  const y = yT + Math.sin(S.t * 2.2) * .008;
  dana(S, { lean, expr: 'scared', ...o, y });
  const s1 = C.shoulder('R');
  const th = -Math.atan2(EDGE.z - s1[2], s1[1] - EDGE.y) - lean;
  const a = lerp(-.4, th, reach);
  dana(S, { lean, expr: 'scared', ...o, y, armR: [a, -.05], armL: [a, .05] });
};
const head = ch => S => wp(S.c[ch].head, 0, .25, 0);
const WIDE = { p: [-3.4, 2.3, 1.9], p2: [-3.0, 2.15, 1.5], l: [0, 1.2, -1.3], fov: 52, ap: .0015 };
const DFACE = { p: [-1.5, 2.1, .4], p2: [-1.42, 2.05, .15], l: head('dana'), fov: 40, ap: .004 };
const HFACE = { p: [1.4, 2.1, -2.8], p2: [1.32, 2.05, -2.55], l: head('hal'), fov: 40, ap: .004 };
const coinCam = S => wp(S.p.coin);

ep.beats = [
  { spk: 'dana', text: 'Saturday, almost midnight. Just me and one old man at the laundromat. I dropped a quarter by the dryers, and it never hit the floor.', flag: 'SATURDAY · 11:48 PM', hold: .5,
    shots: [
      { set: 'laund', w: 1.2, amb: 'shop', act: (S) => { laund(S); dana(S, { head: [-.2, .2] }); hal(S, { fold: true }); }, cam: WIDE, fx: { fadeIn: .5 } },
      { set: 'laund', w: .8, act: (S) => { laund(S); dana(S, { head: [-.5, .45], ry: -.4, armL: [-.5, .1] }); hal(S, { fold: true }); }, cam: DFACE },
      { set: 'laund', w: 1.2, act: (S, u) => { const td = S.lt - .3 * S.dur, y0 = coinSpot(S).y, f = fall(td, y0, .06); laund(S, { coin: td < 0 ? y0 : f.y, coinTilt: td < 0 ? 0 : Math.min(1, td / f.tLand) * 6 }); dana(S, { head: [-.6, .5], ...DROP, armL: td < 0 ? DROP.armL : [-.35, -.6] }); hal(S, { fold: true }); },
        cam: { p: [-2.4, .7, -1.2], p2: [-2.35, .5, -1.3], l: coinCam, fov: 44, ap: .005 }, sfx: [[.48, 'drone', .4]] },
    ] },
  { spk: 'dana', text: 'It just hung there, an inch off the tile. Then it started to fall again. Up. Slowly, like something on the ceiling was reeling it in.', hold: .5,
    shots: [
      { set: 'laund', w: 1, act: (S) => { laund(S, { coin: .06 }); dana(S, { head: [-.5, .55], ry: -.4, expr: 'worried' }); hal(S, { fold: true }); },
        cam: { p: [-1.95, .18, -1.55], p2: [-1.9, .15, -1.65], l: S => [coinSpot(S).x, .07, COIN.z], fov: 38, ap: .01 } },
      { set: 'laund', w: 1.3, act: (S, u) => { laund(S, { coin: .06 + smooth(seg(u, .1, 1)) * 1.7 }); dana(S, { head: [-.5, lerp(.5, -.3, smooth(seg(u, .2, 1)))], ry: -.4, expr: 'shocked' }); hal(S, { fold: true }); },
        cam: { p: [-1.95, .6, -1.75], p2: [-1.95, 1.5, -1.7], l: coinCam, fov: 40, ap: .006 }, fx: { hum: .5 }, sfx: [[.1, 'riser', .35]] },
      { set: 'laund', w: 1, act: (S, u) => { laund(S, { coin: 1.76 + smooth(u) * 1.6 }); dana(S, { head: [-.4, -.55], ry: -.4, expr: 'shocked', noBlink: true }); hal(S, { fold: true }); },
        cam: { p: [-2.6, 1.2, .2], p2: [-2.65, 1.15, .3], l: [-1.2, 2.6, -2.35], fov: 56, ap: .002 }, sfx: [[.92, 'tick', .5]] },
    ] },
  { spk: 'dana', text: 'Then my laundry lifted off the folding table. One stack at a time. The lint on the floor. An empty plastic chair tipped over and drifted up off the ground.', hold: .5,
    shots: [
      { set: 'laund', w: 1.2, act: (S, u) => { laund(S, { lift: u * .45 }); dana(S, { head: [0, .5], expr: 'shocked', armR: [-.3, -.1], armL: [-.3, .1] }); hal(S, { fold: true }); },
        cam: { p: [-1.6, 2.1, .9], p2: [-1.65, 2.2, 1.05], l: [-.55, 1.25, -1.3], l2: [-.55, 1.8, -1.3], fov: 46, ap: .003 }, fx: { hum: .5 } },
      { set: 'laund', w: 1, act: (S, u) => { laund(S, { lift: .45 + u * .15 }); dana(S, { head: [0, .6], expr: 'scared' }); hal(S, { fold: true }); },
        cam: { p: [-3.6, 1.0, -3.2], p2: [-3.5, 1.1, -3.05], l: [-1.0, .5, -2.1], l2: [-1.0, 1.4, -2.1], fov: 60, ap: .002 } },
      { set: 'laund', w: 1.2, act: (S, u) => { laund(S, { lift: .6 + u * .2 }); dana(S, { head: [-.9, 0], expr: 'scared' }); hal(S, { fold: true }); },
        cam: { p: [-1.4, .8, 1.4], p2: [-1.5, .9, 1.3], l: S => wp(S.set.userData.chair, 0, .4, 0), fov: 54, ap: .003 }, sfx: [[.1, 'creak', .5], [.2, 'hit', .3]] },
    ] },
  { spk: 'dana', text: 'The old man folding his shirts across from me never looked up. His side of the table stayed put. It was only happening around me.', hold: .5,
    shots: [
      { set: 'laund', w: 1, act: (S) => { laund(S, { lift: .82 }); dana(S, { head: [.25, .1], expr: 'scared' }); hal(S, { fold: true }); }, cam: HFACE },
      { set: 'laund', w: 1.2, act: (S, u) => { laund(S, { lift: .82 + u * .1 }); dana(S, { head: [.25, .1], expr: 'scared', z: DANA.z - smooth(seg(u, .3, .7)) * .15 }); hal(S, { fold: true }); },
        cam: { p: [2.6, 1.8, -.2], p2: [2.45, 1.78, -.3], l: [-.7, 1.7, -2.0], fov: 48, ap: .002 } },
      { set: 'laund', w: .9, act: (S) => { laund(S, { lift: .93 }); dana(S, { head: [.2, -.2], expr: 'scared', z: DANA.z - .15 }); hal(S, { fold: true }); }, cam: DFACE },
    ] },
  { spk: 'dana', text: 'Then my sneakers went light. My heels came up off the floor. I grabbed the edge of the table and held on with both hands.', hold: .5,
    shots: [
      { set: 'laund', w: 1.1, act: (S, u) => { laund(S, { lift: .95 }); dana(S, { y: smooth(seg(u, .15, .7)) * .18, expr: 'shocked', armR: [-.4, -.3], armL: [-.4, .3] }); hal(S, { fold: true }); },
        cam: { p: [-.6, .14, .3], p2: [-.62, .14, .1], l: [-.7, .2, -2.05], fov: 30, ap: .004 }, fx: { hum: .7 }, sfx: [[.3, 'whoosh', .3]] },
      { set: 'laund', w: 1.1, act: (S, u) => { laund(S, { lift: 1 }); grab(S, smooth(seg(u, 0, .35)), { lean: lerp(.05, .2, smooth(seg(u, 0, .3))) }); hal(S, { fold: true }); },
        cam: { p: [-2.7, 1.45, -.5], p2: [-2.55, 1.45, -.65], l: [-.7, 1.35, -1.8], fov: 54, ap: .002 }, sfx: [[.15, 'hit', .5]] },
      { set: 'laund', w: .9, act: (S) => { laund(S, { lift: 1 }); grab(S, 1, { head: [0, -.1], noBlink: true }); hal(S, { fold: true }); }, cam: DFACE },
    ] },
  { spk: 'hal', text: "Don't let go, miss. The last fella who let go is still up there.", hold: .6,
    shots: [
      { set: 'laund', w: 1, act: (S, u) => { laund(S, { lift: 1 }); grab(S, 1); hal(S, { head: [0, lerp(.5, .05, smooth(seg(u, 0, .3)))], expr: 'neutral' }); }, cam: HFACE },
      { set: 'laund', w: .7, act: (S) => { laund(S, { lift: 1 }); grab(S, 1, { head: [0, -.1] }); hal(S, { head: [0, .05] }); }, cam: DFACE },
    ] },
  { spk: 'dana', text: 'I looked up. Right above us, lying on the ceiling, were a pair of work boots and a jacket. And the jacket was moving.', hold: 1.4, tail: .6,
    shots: [
      { set: 'laund', w: 1, act: (S, u) => { laund(S, { lift: 1, ceil: true }); grab(S, 1, { head: [0, lerp(-.1, -.7, smooth(seg(u, .1, .6)))] }); hal(S, { head: [0, .05] }); },
        cam: { p: [-1.6, 1.3, -.3], p2: [-1.55, 1.25, -.4], l: head('dana'), fov: 46, ap: .003 } },
      { set: 'laund', w: 1.3, act: (S) => { laund(S, { lift: 1, ceil: true, twitch: true }); grab(S, 1, { head: [0, -.7] }); hal(S, { head: [0, .05] }); },
        cam: { p: [-.2, 1.7, .2], p2: [-.3, 1.8, .05], l: [-1.25, 3.3, -1.4], fov: 46, ap: .002 }, fx: { hum: 1.1 }, sfx: [[.4, 'creak', .6], [.45, 'drone', .6]] },
      { set: 'laund', w: 1.1, act: (S) => { laund(S, { lift: 1, ceil: true, twitch: true }); grab(S, 1, { head: [0, -.7], expr: 'shocked', noBlink: true }); hal(S, { head: [0, .05] }); },
        cam: { ...WIDE, p: [-3.3, 1.2, 1.1], p2: [-3.1, 1.1, .9], l: [-.8, 2.6, -1.1] }, fx: { glitch: [[.5, .35, 1.0]] }, sfx: [[.5, 'sting', .7]] },
    ] },
];
ep.end = { l1: 'GRAVITY LET GO OF ME...', l3: 'SOMETHING IS REELING ME IN', cta: 'Follow for Part 2 ↓', dur: 4.0 };
ep.upload = {
  title: 'I dropped a coin at the laundromat… and it fell UP 😨 #shorts',
  description: "Almost midnight at the laundromat. I dropped a quarter and it never hit the floor. It just hung there… then slowly fell up to the ceiling.\nThen my laundry, the lint, a chair, and finally my own feet. The old man across the table said: \"Don't let go. The last fella who let go is still up there.\" Part 2 coming.\n\n#r-shortz #glitchfiles #glitchinthematrix #creepy #scarystories #storytime #unexplained #laundromat #shorts",
  tags: 'r-shortz, glitchfiles, glitchinthematrix, creepy, scarystories, storytime, unexplained, gravity, laundromat, animation, shorts, fyp',
};
export default ep;
