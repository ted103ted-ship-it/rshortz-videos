// GLITCH FILES · EP 59 — "Rewind"
// A "everything around me ran backward" story of the kind r/Glitch_in_the_Matrix is known for, retold in our own words; names, diner and details are ours.
import * as THREE from 'three';
import { Char, box, cyl, mat, canvasTex, smooth, lerp, seg, clamp, wp, fall } from '../engine/lib.js';
import { buildDiner } from './ep4.js';

const mugGroup = () => {
  const m = new THREE.Group(); const cm = mat('#f4efe4', { rough: .4 });
  const wall = new THREE.Mesh(new THREE.CylinderGeometry(.065, .06, .15, 18, 1, true), new THREE.MeshStandardMaterial({ color: '#f4efe4', roughness: .4, side: THREE.DoubleSide })); wall.castShadow = true; m.add(wall);
  m.add(cyl(.06, .012, cm, 0, -.069, 0, 18)); m.add(box(.02, .09, .025, cm, .078, 0, 0)); m.add(box(.03, .02, .025, cm, .068, .04, 0)); m.add(box(.03, .02, .025, cm, .068, -.04, 0));
  m.rotation.order = 'YXZ'; return m;
};
const coffeeDisc = () => { const c = new THREE.Mesh(new THREE.CircleGeometry(.058, 18), mat('#3a2010', { rough: .15 })); c.rotation.x = -Math.PI / 2; return c; };

const ep = {
  key: 'ep59', brand: 'GLITCH FILES', tag: 'GLITCH FILES · EP 59', title: 'REWIND', tint: [1.02, 1.0, .98],
  speakers: { june: { name: 'JUNE', role: 'NARRATION', hi: '#9fd8ff' } },
  init(E) {
    const g = E.sets.diner = buildDiner(), ud = g.userData;
    // clock on the back wall above the counter
    const ck = ud.clock = new THREE.Group(); ck.position.set(-3.4, 2.55, -4.27); g.add(ck);
    const face = canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#f6f2e6'; c.beginPath(); c.arc(128, 128, 124, 0, 7); c.fill(); c.lineWidth = 10; c.strokeStyle = '#222'; c.stroke(); c.fillStyle = '#222'; for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; c.fillRect(128 + Math.sin(a) * 100 - 4, 128 - Math.cos(a) * 100 - 10, 8, 20); } });
    const fm = new THREE.Mesh(new THREE.CircleGeometry(.36, 32), new THREE.MeshStandardMaterial({ map: face, emissive: '#fff', emissiveMap: face, emissiveIntensity: .25 })); fm.position.z = .02; ck.add(fm);
    ud.hourH = new THREE.Group(); ud.hourH.position.z = .03; ck.add(ud.hourH); ud.hourH.add(box(.03, .18, .01, mat('#111'), 0, .08, 0));
    ud.minH = new THREE.Group(); ud.minH.position.z = .04; ck.add(ud.minH); ud.minH.add(box(.02, .28, .01, mat('#111'), 0, .13, 0));
    ud.setClock = mins => { ud.minH.rotation.z = -(mins % 60) / 60 * Math.PI * 2; ud.hourH.rotation.z = -((mins / 60) % 12) / 12 * Math.PI * 2; };
    // a box truck on the highway outside the window
    const tr = ud.truck = new THREE.Group(); tr.position.set(0, .45, 4.7); tr.scale.setScalar(.4); g.add(tr);
    tr.add(box(3.2, 1.7, 1.1, mat('#d8d8d0', { rough: .6, emissive: '#d8d8d0', ei: .35 }), -.5, 1.55, 0)); tr.add(box(1.1, 1.2, 1.1, mat('#3a5a8a', { rough: .5, emissive: '#3a5a8a', ei: .35 }), 1.65, 1.3, 0));
    for (const x of [-1.6, .4, 1.7]) tr.add(cyl(.32, .3, mat('#111'), x, .32, -.45, 14));
    tr.add(box(.04, .16, .3, mat('#ff2a1a', { emissive: '#ff2a1a', ei: 2 }), -2.12, 1.0, -.3)); tr.add(box(.04, .16, .3, mat('#fff2d0', { emissive: '#fff2d0', ei: 2.5 }), 2.22, 1.0, -.3));
    tr.children.filter(m => m.geometry?.type === 'CylinderGeometry').forEach(w => { w.rotation.x = Math.PI / 2; });
    // pie on the counter in front of the man on the stool
    ud.plate = cyl(.11, .012, mat('#f4f0e6'), .6, 1.072, -2.15, 18); g.add(ud.plate);
    ud.pie = box(.1, .05, .13, mat('#d8a050', { rough: .7 }), .6, 1.103, -2.15); g.add(ud.pie);
    // waitress' cup on the counter (back half, she pours from behind the counter)
    ud.cup = mugGroup(); ud.cup.position.set(-.2, 1.065 + .075, -2.55); ud.cup.rotation.y = Math.PI; g.add(ud.cup);
    ud.cupCoffee = coffeeDisc(); g.add(ud.cupCoffee);
    ud.stream = cyl(.008, 1, mat('#3a2010', { rough: .2 }), 0, 0, 0, 6); g.add(ud.stream);
    const C = E.cast;
    C.june = new Char({ name: 'june', skin: '#e6b897', hair: '#3a2418', hairStyle: 'long', top: '#3a6a8a', pants: '#2a2c34', shoes: '#ddd' });
    C.wait = new Char({ name: 'wait', skin: '#c08a68', hair: '#2a1a12', hairStyle: 'bun', top: '#f0d8e0', apron: '#ffffff', pants: '#3a3040' });
    C.pie = new Char({ name: 'pie', skin: '#e6c2a0', hair: '#9a9a9a', hairStyle: 'cap', cap: '#3a6a3a', top: '#8a5a3a', pants: '#2e2e2e', beard: '#9a9a9a' });
    const P = E.props;
    P.mug = mugGroup(); E.scene.add(P.mug); P.coffee = coffeeDisc(); E.scene.add(P.coffee);
    P.mug2 = mugGroup(); E.scene.add(P.mug2);
    P.shards = new THREE.Group(); E.scene.add(P.shards);
    for (let i = 0; i < 8; i++) { const s = box(.03 + (i % 3) * .015, .012, .025 + (i % 2) * .02, mat('#f4efe4', { rough: .4 }), 0, .006, 0); s.userData.d = [Math.cos(i * 2.4) * (.08 + i * .025), Math.sin(i * 2.4) * (.07 + i * .02)]; s.rotation.y = i; P.shards.add(s); }
    P.puddle = new THREE.Mesh(new THREE.CircleGeometry(.22, 20), mat('#2a1608', { rough: .05 })); P.puddle.rotation.x = -Math.PI / 2; E.scene.add(P.puddle);
    P.pot = new THREE.Group(); P.pot.add(cyl(.09, .2, new THREE.MeshStandardMaterial({ color: '#cfe8ff', transparent: true, opacity: .35, roughness: .05 }), 0, 0, 0, 16)); P.pot.add(cyl(.085, .11, mat('#3a1a0a'), 0, -.04, 0, 16)); P.pot.add(cyl(.05, .05, mat('#111'), 0, .12, 0, 12)); P.pot.rotation.order = 'YXZ'; E.scene.add(P.pot);
    P.fork = box(.012, .012, .16, mat('#d8dce0', { metal: .8, rough: .3 }), 0, 0, 0); E.scene.add(P.fork);
    // cushion across the booth (sinks when "someone" sits)
    P.cushion = box(1.36, .06, .5, mat('#c8202f', { rough: .45 }), 0, .62, 2.5); E.scene.add(P.cushion);
  },
};

// ---------- the mug's real path off the table ----------
const TOP = .98, MUG_H = .075, M0 = { x: .6, z: 1.6 }, EDGE = .7, PUSH = .35, VX = .55;
const Y0 = TOP + MUG_H, TF = fall(0, Y0, MUG_H).tLand, TEND = PUSH + TF;
// tt: seconds since her arm hit the mug. Returns the mug state, physically: slid to the edge, then free fall with the sideways speed it had
const mugAt = tt => {
  if (tt <= 0) return { x: M0.x, y: Y0, tilt: 0, landed: false };
  if (tt < PUSH) { const k = tt / PUSH; return { x: M0.x + (EDGE + .05 - M0.x) * k * (2 - k), y: Y0, tilt: 0, landed: false }; }
  const tf = tt - PUSH, f = fall(tf, Y0, MUG_H);
  return { x: EDGE + .05 + VX * Math.min(tf, TF), y: f.y, tilt: Math.min(1, tf / TF) * 1.5, landed: f.landed };
};
const LAND = mugAt(TEND + 1);

// ---------- staging ----------
const SEAT = { x: 0, z: 1.0, seatH: .59 };
// o.mug: 'table' | {tt} forward | {rt} rewind ; o.knock 0..1 arm sweep ; o.mug2: 0..1 slid back across ; o.sink ; o.pour 0..1 ; o.waitX ; o.pie 0..1 slice regrown ; o.clock minutes ; o.truck x
const diner = (S, o = {}) => {
  const ud = S.set.userData, P = S.p;
  ud.setClock(o.clock ?? (23 * 60 + 48));
  ud.truck.position.x = o.truck ?? 30;
  ud.pie.scale.set(1, 1, clamp(o.pie ?? .35, .05, 1)); ud.pie.position.z = -2.15 + .065 * (1 - clamp(o.pie ?? .35, .05, 1));
  // the mug
  let m = { x: M0.x, y: Y0, tilt: 0, landed: false }, broken = false;
  if (o.mug?.tt != null) m = mugAt(o.mug.tt);
  if (o.mug?.rt != null) { const t = TEND - Math.max(0, o.mug.rt - .5); m = mugAt(t); }
  if (o.mug === 'broken') m = { ...LAND, landed: true };
  broken = m.landed;
  P.mug.visible = !broken; P.mug.position.set(m.x, m.y, M0.z); P.mug.rotation.set(0, Math.PI, -m.tilt);
  P.coffee.visible = !broken && m.y >= Y0 - .001 && m.tilt === 0; P.coffee.position.set(m.x, m.y + .045, M0.z);
  // shards gather back into the landing point during the first half second of the rewind
  const gather = o.mug?.rt != null ? clamp(1 - o.mug.rt / .5) : 1;
  P.shards.visible = broken; P.shards.position.set(LAND.x, 0, M0.z); P.shards.children.forEach(s => s.position.set(s.userData.d[0] * gather, .006, s.userData.d[1] * gather));
  P.puddle.visible = broken; P.puddle.position.set(LAND.x - .05, .003, M0.z + .05); P.puddle.scale.setScalar(.3 + .7 * gather);
  // the other mug, resting on the table top, slides to the far side
  const k2 = smooth(o.mug2 || 0); P.mug2.position.set(-.25, Y0, lerp(1.55, 2.0, k2)); P.mug2.rotation.set(0, .4, 0);
  P.cushion.scale.y = 1 - (o.sink || 0) * .6; P.cushion.position.y = .62 - (o.sink || 0) * .02;
  // waitress cup and the stream pouring up into her pot
  const pour = o.pour ?? 0; ud.cupCoffee.position.set(-.2, 1.14 + .045 - pour * .09, -2.55); ud.cupCoffee.visible = pour < .98;
  ud.stream.visible = false; P.pot.visible = false;
};
const june = (S, o = {}) => {
  const C = S.c.june;
  const base = { ...SEAT, ry: 0, sit: true, t: S.t, expr: o.expr || 'neutral', head: o.head || [0, .25], noBlink: !!o.stare, lean: o.lean ?? .05 };
  C.pose({ ...base }); const sy = C.shoulder('R')[1];
  const rest = Math.acos(clamp((sy - (TOP + .07)) / .64, -1, 1)); // forearm resting on the table top
  const kn = o.knock || 0;
  C.pose({ ...base, armL: [-rest, .1], armR: [-rest, .06 + kn * .55] });
};
const wait = (S, o = {}) => {
  const C = S.c.wait, P = S.p, ud = S.set.userData;
  if (o.walkBack != null) { C.pose({ x: o.walkBack, z: -3.15, ry: -Math.PI / 2, walk: -S.t, t: S.t, expr: 'neutral', head: [0, .1] }); return; }
  const pour = o.pour || 0;
  C.pose({ x: -.57, z: -3.15, ry: 0, t: S.t, expr: 'neutral', head: [0, .45], armR: [-1.7, -.05] });
  const g = C.grip('R', .09); P.pot.visible = true; P.pot.position.set(g[0], g[1], g[2]); P.pot.rotation.set(.55, 0, 0);
  // the stream climbs from the cup's coffee up into the spout
  const y0 = 1.14 + .045 - pour * .09, y1 = g[1] - .08;
  ud.stream.visible = pour > 0 && pour < .98; ud.stream.position.set(-.2, (y0 + y1) / 2, -2.55); ud.stream.scale.y = y1 - y0;
};
const pieMan = (S, o = {}) => {
  const C = S.c.pie, P = S.p, ph = o.ph || 0;
  // reversed eating: the fork travels from his mouth down to the plate
  const k = (ph % 1);
  C.pose({ x: .6, z: -1.6, ry: Math.PI, sit: true, seatH: .75, t: S.t, expr: 'neutral', head: [0, lerp(-.05, .3, k)], armR: [lerp(-2.0, -1.15, smooth(k)), -.3] });
  const g = C.grip('R', .02); P.fork.position.set(g[0], g[1], g[2]); P.fork.rotation.set(-.6, Math.PI, 0); P.fork.visible = true;
};
const hideAll = S => { S.c.wait.root.visible = false; S.c.pie.root.visible = false; S.p.fork.visible = false; };
const jhead = (S, dy = .25) => wp(S.c.june.head, 0, dy, 0);
const JFACE = { p: [.35, 1.65, 3.05], p2: [.3, 1.62, 2.95], l: S => jhead(S, .1), fov: 46, ap: .004 };
const TABLE = { p: [1.9, 1.45, 1.1], p2: [1.8, 1.4, 1.2], l: [.6, .85, 1.6], fov: 46, ap: .003 };
const FLOOR = { p: [1.75, .5, 2.6], p2: [1.7, .42, 2.5], l: [LAND.x, .08, M0.z], fov: 42, ap: .006 };
const COUNTER = { p: [-1.8, 1.75, -.5], p2: [-1.6, 1.72, -.6], l: [-.5, 1.3, -2.9], fov: 46, ap: .002 };
const PIE = { p: [1.5, 1.65, -3.4], p2: [1.4, 1.6, -3.3], l: [.6, 1.35, -1.9], fov: 44, ap: .003 };
const WINDOW = { p: [1.5, 1.6, .6], p2: [1.5, 1.6, .75], l: [1.5, 1.05, 4.4], fov: 48, ap: .001 };
const CLOCK = { p: [-2.2, 1.9, -.6], p2: [-2.35, 2.0, -1.0], l: [-3.4, 2.55, -4.27], fov: 30, ap: .003 };

ep.beats = [
  { spk: 'june', text: 'Almost midnight at a highway diner. I reached for the ketchup and knocked my coffee off the table with my elbow. It hit the floor and shattered.', flag: 'THURSDAY · 11:48 PM', hold: .5,
    shots: [
      { set: 'diner', w: 1.1, amb: 'shop', act: (S) => { diner(S); hideAll(S); june(S, { head: [.3, .2] }); }, cam: { p: [3.6, 2.1, -.6], p2: [3.2, 2.0, -.3], l: [0, 1.1, 1.4], fov: 46, ap: .0015 }, fx: { fadeIn: .5 } },
      { set: 'diner', w: 1.1, act: (S) => { const tt = S.lt - .45 * S.dur; diner(S, { mug: { tt } }); hideAll(S); june(S, { knock: smooth(clamp((S.lt - .3 * S.dur) / .25)) * (tt < PUSH ? 1 : 1), head: [.4, .3], expr: tt > .3 ? 'shocked' : 'neutral' }); }, cam: TABLE, sfx: [[.45, 'clink', .5]] },
      { set: 'diner', w: .9, act: (S) => { const tt = S.lt - .1 * S.dur + PUSH; diner(S, { mug: { tt } }); hideAll(S); june(S, { knock: 1, head: [.5, .7], expr: 'shocked' }); }, cam: FLOOR, sfx: [[.1 + TF / 2.2, 'hit', .55], [.12 + TF / 2.2, 'clink', .9]] },
    ] },
  { spk: 'june', text: 'Then the pieces slid back together. The mug jumped off the floor, landed in front of me, and filled itself back up. Still hot.', hold: .6,
    shots: [
      { set: 'diner', w: 1, act: (S) => { diner(S, { mug: 'broken' }); hideAll(S); june(S, { knock: 1, head: [.5, .7], expr: 'worried' }); }, cam: FLOOR },
      { set: 'diner', w: 1.3, act: (S) => { const rt = S.lt - .25 * S.dur; diner(S, rt < 0 ? { mug: 'broken' } : { mug: { rt } }); hideAll(S); june(S, { knock: 1 - smooth(clamp(rt)), head: [.5, .6], expr: 'shocked', stare: true }); }, cam: { ...FLOOR, l: [.7, .5, M0.z], fov: 52 }, fx: { glitch: [[.2, .15, .4]] }, sfx: [[.3, 'glitch', .3]] },
      { set: 'diner', w: 1, act: (S) => { diner(S); hideAll(S); june(S, { head: [.2, .55], expr: 'shocked', stare: true }); }, cam: { p: [.95, 1.45, 2.15], p2: [.9, 1.4, 2.05], l: [M0.x, Y0, M0.z], fov: 38, ap: .006 } },
    ] },
  { spk: 'june', text: 'I looked up. The waitress was walking backward. She stopped at the counter and poured coffee up, out of a cup and into her pot.', hold: .6,
    shots: [
      { set: 'diner', w: .9, act: (S, u) => { diner(S); hideAll(S); june(S, { head: [-.2, lerp(.5, -.05, smooth(seg(u, .2, .7)))], expr: 'worried' }); }, cam: JFACE },
      { set: 'diner', w: 1.1, act: (S, u) => { diner(S); hideAll(S); S.c.pie.root.visible = true; pieMan(S, { ph: .0 }); wait(S, { walkBack: lerp(-3.0, -.57, u) }); S.c.wait.root.visible = true; }, cam: { p: S => [S.c.wait.root.position.x + .7, 1.6, .4], l: S => [S.c.wait.root.position.x, 1.15, -3.15], fov: 50, ap: .002 }, sfx: [[.2, 'step', .2], [.45, 'step', .2], [.7, 'step', .2]] },
      { set: 'diner', w: 1.3, act: (S, u) => { const pour = smooth(seg(u, .15, .9)); diner(S, { pour }); hideAll(S); S.c.wait.root.visible = true; wait(S, { pour }); }, cam: { p: [.9, 1.75, -1.0], p2: [.8, 1.7, -1.15], l: [-.25, 1.35, -2.6], fov: 40, ap: .004 } },
    ] },
  { spk: 'june', text: 'The man next to her was un-eating his pie. Outside, a truck sped backward down the highway. Everything was rewinding. Except me.', hold: .7,
    shots: [
      { set: 'diner', w: 1.2, act: (S, u) => { diner(S, { pour: 1, pie: lerp(.35, 1, u) }); hideAll(S); S.c.pie.root.visible = true; pieMan(S, { ph: u * 2.4 }); }, cam: PIE },
      { set: 'diner', w: 1.1, act: (S, u) => { diner(S, { pour: 1, truck: lerp(2.6, -1.0, u) }); hideAll(S); }, cam: WINDOW, sfx: [[.3, 'whoosh', .5]] },
      { set: 'diner', w: 1.1, act: (S) => { diner(S, { pour: 1 }); hideAll(S); june(S, { head: [0, .1], expr: 'scared', stare: true }); }, cam: JFACE, fx: { hum: .3 } },
    ] },
  { spk: 'june', text: 'The clock over the counter was running backward too. Eleven thirty. Eleven fifteen. Eleven o\'clock. The time I walked in.', hold: .8,
    shots: [
      { set: 'diner', w: 1.4, act: (S, u) => { diner(S, { pour: 1, clock: 23 * 60 + 48 - 48 * smooth(u) }); hideAll(S); }, cam: CLOCK, fx: { hum: .4 }, sfx: [[.15, 'tick', .4], [.35, 'tick', .4], [.55, 'tick', .4], [.75, 'tick', .4]] },
      { set: 'diner', w: 1, act: (S) => { diner(S, { pour: 1, clock: 23 * 60 }); hideAll(S); june(S, { head: [0, .2], expr: 'scared', stare: true }); }, cam: { ...JFACE, p: [-.5, 1.55, 2.9], p2: [-.45, 1.53, 2.75] } },
    ] },
  { spk: 'june', text: 'Then the empty mug across from me slid back to the other side of the booth. The seat cushion sank, like someone sitting down. I walked in alone tonight. Didn\'t I?', hold: 1.6, tail: .6,
    shots: [
      { set: 'diner', w: 1.2, act: (S, u) => { diner(S, { pour: 1, clock: 23 * 60, mug2: seg(u, .1, .6) }); hideAll(S); june(S, { head: [0, .4], expr: 'scared', stare: true }); }, cam: { p: [-1.2, 1.55, .3], p2: [-1.1, 1.5, .45], l: [-.2, 1.0, 1.9], fov: 44, ap: .003 }, fx: { hum: .5 } },
      { set: 'diner', w: 1.1, act: (S, u) => { diner(S, { pour: 1, clock: 23 * 60, mug2: 1, sink: smooth(seg(u, .2, .6)) }); hideAll(S); june(S, { head: [0, .1], expr: 'shocked', stare: true }); }, cam: { p: [-1.75, 1.35, 1.75], p2: [-1.65, 1.3, 1.8], l: [0, .65, 2.5], fov: 42, ap: .003 }, fx: { hum: .8, glitch: [[.5, .2, .5]] }, sfx: [[.4, 'creak', .4]] },
      { set: 'diner', w: 1.1, act: (S) => { diner(S, { pour: 1, clock: 23 * 60, mug2: 1, sink: 1 }); hideAll(S); june(S, { head: [0, -.05], expr: 'shocked', stare: true }); }, cam: { ...JFACE, p: [.15, 1.65, 2.95], p2: [.12, 1.64, 2.8], fov: 40 }, fx: { glitch: [[.5, .35, 1.0]] }, sfx: [[.5, 'sting', .6]] },
    ] },
];
ep.end = { l1: "IT'S ALL REWINDING...", l3: 'TO WHO CAME IN WITH ME', cta: 'Follow for Part 2 ↓', dur: 4.0 };
ep.upload = {
  title: 'Everything around me started running backward… 😨 #shorts',
  description: "At a diner near midnight I knocked my coffee onto the floor. It shattered, then put itself back together and jumped back onto the table.\nThe waitress walked backward. The clock ran back toward the minute I walked in… and the empty seat across from me sank like someone sat down. Part 2 coming.\n\n#r-shortz #glitchfiles #glitchinthematrix #creepy #scarystories #storytime #unexplained #paranormal #shorts",
  tags: 'r-shortz, glitchfiles, glitchinthematrix, creepy, scarystories, storytime, unexplained, paranormal, diner, animation, shorts, fyp',
};
export default ep;
