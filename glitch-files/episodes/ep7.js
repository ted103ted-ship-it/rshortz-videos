// GLITCH FILES · EP 7 — "Hold Still"
// A "time stopped" story of the kind r/Glitch_in_the_Matrix is known for, retold in our own words; names and details are ours.
import * as THREE from 'three';
import { Char, box, cyl, mat, glow, canvasTex, redraw, seg, smooth, easeOut, lerp, clamp, wp, rel, scrawl } from '../engine/lib.js';
import { buildDiner } from './ep4.js';

function clockFace(h, m) {
  return (c, w) => {
    c.fillStyle = '#fbf6e8'; c.beginPath(); c.arc(w / 2, w / 2, w / 2 - 4, 0, 7); c.fill(); c.lineWidth = 12; c.strokeStyle = '#c8202f'; c.stroke();
    c.fillStyle = '#222'; c.font = '700 26px Georgia'; c.textAlign = 'center';
    for (let i = 1; i <= 12; i++) { const a = i / 12 * Math.PI * 2; c.fillText(String(i), w / 2 + Math.sin(a) * w * .36, w / 2 - Math.cos(a) * w * .36 + 9); }
    const hand = (a, len, wd, col) => { c.save(); c.translate(w / 2, w / 2); c.rotate(a); c.fillStyle = col; c.fillRect(-wd / 2, -len, wd, len + 12); c.restore(); };
    hand((h + m / 60) / 12 * Math.PI * 2, w * .22, 10, '#222'); hand(m / 60 * Math.PI * 2, w * .33, 7, '#222'); hand(41 / 60 * Math.PI * 2, w * .36, 3, '#c8202f');
    c.fillStyle = '#222'; c.beginPath(); c.arc(w / 2, w / 2, 8, 0, 7); c.fill();
  };
}
function napkin(c, w, h) {
  c.fillStyle = '#fbfbf7'; c.fillRect(0, 0, w, h);
  c.strokeStyle = 'rgba(0,0,0,.08)'; c.lineWidth = 2; c.strokeRect(14, 14, w - 28, h - 28);
  c.fillStyle = '#c8202f'; c.font = 'italic 900 26px Georgia'; c.textAlign = 'center'; c.fillText("Rosie's", w / 2, 50);
  scrawl(c, 'HOLD', 58, 150, 58, '#1b2a6b', 3); scrawl(c, 'STILL.', 46, 216, 58, '#1b2a6b', 4);
}

const ep = {
  key: 'ep7', brand: 'GLITCH FILES', tag: 'GLITCH FILES · EP 7', title: 'HOLD STILL', tint: [1.03, 1, .97],
  speakers: { jo: { name: 'JO', role: 'NARRATION', hi: '#ff9fc0' }, man: { name: 'THE OLD MAN', role: 'BOOTH 3', hi: '#9fe3ff', color: '#9fe3ff' } },
  init(E) {
    const D = E.sets.diner = buildDiner(), ud = D.userData;
    // side door on the left wall
    const door = new THREE.Group(); door.position.set(-5.28, 0, .2); door.rotation.y = Math.PI / 2; D.add(door);
    door.add(box(1.1, 2.3, .06, '#7a1d24', 0, 1.15, 0)); door.add(box(.7, 1.1, .07, new THREE.MeshStandardMaterial({ color: '#1a2240', emissive: '#0d1430', emissiveIntensity: .8 }), 0, 1.5, 0)); door.add(box(.06, .25, .1, '#ddd', .4, 1.1, .05));
    // clock on the left wall
    ud.clockT = canvasTex(256, 256, clockFace(2, 13)); ud.clockK = '2:13';
    const clk = new THREE.Mesh(new THREE.CircleGeometry(.4, 40), new THREE.MeshStandardMaterial({ map: ud.clockT, roughness: .5 })); clk.position.set(-5.28, 2.45, -1.6); clk.rotation.y = Math.PI / 2; D.add(clk);
    ud.setClock = (h, m) => { const k = h + ':' + m; if (ud.clockK !== k) { ud.clockK = k; redraw(ud.clockT, clockFace(h, m)); } };
    // griddle behind the counter
    D.add(box(1.5, .9, .7, '#3a3c40', -3.6, .45, -3.95)); D.add(box(1.5, .04, .7, mat('#1c1d20', { metal: .8, rough: .35 }), -3.6, .92, -3.95)); D.add(box(1.5, .5, .05, '#9aa0a8', -3.6, 1.2, -4.3));
    const gl = new THREE.PointLight('#ffb070', .5, 3, 2); gl.position.set(-3.6, 1.4, -3.6); D.add(gl);
    const pl = new THREE.PointLight('#ffe2b8', 1.8, 3, 2); pl.position.set(2.9, 1.9, 1.3); D.add(pl);
    const C = E.cast;
    C.jo = new Char({ name: 'jo', skin: '#e9c0a0', hair: '#2b1a12', hairStyle: 'ponytail', top: '#f08cad', pants: '#f08cad', apron: '#ffffff', shoes: '#f4f4f4', blush: true });
    C.man = new Char({ name: 'man', skin: '#e2c0a8', hair: '#d9d9d9', hairStyle: 'flat', top: '#3c4250', coat: '#3c4250', pants: '#2a2d35', beard: '#dcdcdc', glasses: true });
    C.cook = new Char({ name: 'cook', skin: '#8a5a3a', hair: '#ffffff', hairStyle: 'cap', cap: '#ffffff', top: '#ffffff', pants: '#333' });
    const P = E.props;
    // coffee pot (world-space prop)
    const pot = P.pot = new THREE.Group(); E.scene.add(pot);
    const glassM = new THREE.MeshStandardMaterial({ color: '#d9eef6', transparent: true, opacity: .35, roughness: .05 });
    const bodyM = new THREE.Mesh(new THREE.SphereGeometry(.11, 16, 12), glassM); bodyM.scale.y = .9; pot.add(bodyM);
    pot.add(cyl(.1, .07, mat('#2a1408', { rough: .2 }), 0, -.04, 0, 16));
    pot.add(cyl(.07, .08, mat('#e8780a'), 0, .12, 0, 14)); pot.add(box(.03, .14, .04, '#111', -.14, .02, 0)); pot.add(box(.06, .03, .05, '#d9eef6', .12, .08, 0));
    // cup + saucer
    const cup = P.cup = new THREE.Group(); E.scene.add(cup);
    cup.add(cyl(.11, .01, mat('#f6f6f2'), 0, .005, 0, 18)); cup.add(cyl(.055, .09, mat('#f6f6f2', { rough: .3 }), 0, .055, 0, 16)); P.coffee = cyl(.05, .01, mat('#2a1408', { rough: .1 }), 0, .085, 0, 16); cup.add(P.coffee);
    // the pour + droplets
    const coffeeM = mat('#3a1c0a', { rough: .05, metal: .2 });
    P.stream = new THREE.Mesh(new THREE.CylinderGeometry(.011, .014, 1, 8), coffeeM); E.scene.add(P.stream);
    P.drops = [0, 1, 2, 3, 4].map(i => { const d = new THREE.Mesh(new THREE.SphereGeometry(.012 + (i % 2) * .006, 8, 6), coffeeM); E.scene.add(d); return d; });
    P.plate = new THREE.Group(); P.plate.add(cyl(.17, .015, mat('#f6f6f2'), 0, .008, 0, 18)); P.plate.add(box(.12, .02, .06, '#d8a050', .02, .025, 0)); E.scene.add(P.plate);
    P.fork = box(.012, .006, .16, mat('#d8dce0', { metal: 1, rough: .2 }), 0, 0, 0); E.scene.add(P.fork);
    P.pancake = cyl(.13, .025, mat('#d99a4a', { rough: .7 }), 0, 0, 0, 18); E.scene.add(P.pancake);
    P.spat = new THREE.Group(); P.spat.add(box(.03, .03, .28, '#222', 0, 0, -.14)); P.spat.add(box(.14, .01, .16, mat('#c8ccd0', { metal: .9, rough: .3 }), 0, 0, -.34));
    P.napkin = new THREE.Mesh(new THREE.PlaneGeometry(.18, .18), new THREE.MeshStandardMaterial({ map: canvasTex(256, 256, napkin), roughness: .9 })); E.scene.add(P.napkin);
    P.cash = box(.16, .004, .07, mat('#9fbf8a'), 0, 0, 0); E.scene.add(P.cash);
  },
};

// ---------- staging ----------
const FZ = 7.7;                                    // frozen moment
const CUP = [2.62, .985, 2.0], SPOUT = [2.58, 1.27, 1.96];
const tt = (S, fz) => fz ? FZ : S.t;
const props = (S, o = {}) => {
  const P = S.p, fz = o.frozen, t = tt(S, fz);
  P.cup.visible = true; P.cup.position.set(...CUP);
  P.plate.visible = !o.napkin; P.plate.position.set(3.15, .985, 2.05);
  P.fork.visible = o.fork !== false; P.fork.position.set(3.3, 1.0, 1.95); P.fork.rotation.set(0, .5, 0);
  const pour = o.pour ?? 1;
  P.pot.visible = pour > 0; P.pot.position.set(2.45, 1.34, 1.93); P.pot.rotation.set(0, 0, -.75);
  P.stream.visible = pour > 0 && o.stream !== false;
  const top = SPOUT[1], bot = CUP[1] + .085, len = top - bot; P.stream.scale.set(1, len, 1); P.stream.position.set(lerp(SPOUT[0], CUP[0], .5) + Math.sin(t * 23) * .002, (top + bot) / 2, lerp(SPOUT[2], CUP[2], .5));
  P.drops.forEach((d, i) => { d.visible = P.stream.visible; const ph = (t * 3 + i * .37) % 1; d.position.set(CUP[0] + Math.sin(i * 2.1) * .05, bot + .01 + Math.sin(ph * Math.PI) * .07, CUP[2] + Math.cos(i * 2.1) * .04); });
  P.coffee.position.y = .05 + (o.fill ?? .6) * .04;
  P.napkin.visible = !!o.napkin; if (o.napkin) { P.napkin.position.set(2.95, .99, 2.05); P.napkin.rotation.set(-Math.PI / 2, 0, Math.PI + .12); }
  P.cash.visible = !!o.napkin; if (o.napkin) { P.cash.position.set(3.25, .99, 1.95); P.cash.rotation.set(0, .3, 0); }
  // griddle
  const pk = o.pancake ?? 1;    // 1 = in the air, 0 = landed
  P.pancake.visible = true; P.pancake.position.set(-3.05, lerp(.955, 1.75, pk), -3.85); P.pancake.rotation.set(lerp(0, 2.2, pk) + (fz ? 0 : Math.sin(t * 6) * .3), 0, .2 * pk);
  const ud = S.set.userData; if (fz) ud.jbLights.forEach((l, i) => l.material.emissiveIntensity = [1.1, .45, .8, .55][i]);
};
const jo = (S, o = {}) => { const fz = o.frozen; S.c.jo.pose({ x: 2.0, z: 1.82, ry: Math.PI / 2, t: fz ? FZ : S.t, armR: [-1.35, .25], armL: [-.2, .05], head: [.25, .25], expr: 'neutral', ...o }); };
const man = (S, o = {}) => { const fz = o.frozen; S.c.man.pose({ x: 3.0, z: 2.5, ry: Math.PI, sit: true, seatH: .52, t: fz ? FZ : S.t, armL: [-1.0, .1], armR: [-1.05, -.1], head: [0, .25], expr: 'neutral', ...o }); };
const cook = (S, o = {}) => { const fz = o.frozen, t = fz ? FZ : S.t; S.c.cook.pose({ x: -3.6, z: -3.2, ry: Math.PI, t, armR: [-1.6, -.1], armL: [-.9, .2], head: [0, .3], ...o }); const s = S.p.spat; if (s.parent !== S.c.cook.handR) S.c.cook.hold(s); s.position.set(0, -.08, 0); s.rotation.set(-.5 + (fz ? 0 : Math.sin(t * 6) * .3), 0, 0); };
const everyone = (S, o = {}) => { jo(S, { frozen: o.frozen, ...(o.jo || {}) }); man(S, { frozen: o.frozen, ...(o.man || {}) }); cook(S, { frozen: o.frozen }); props(S, o); };
const FREEZE = [.82, .92, 1.1];

ep.beats = [
  { spk: 'jo', text: 'At 2:13 in the morning, the whole diner stopped. Not went quiet. Stopped.', flag: 'TUESDAY · 2:13 AM', hold: .2,
    shots: [
      { set: 'diner', w: 1.2, amb: 'shop', act: (S) => { everyone(S); },
        cam: { p: [-4.4, 2.6, 2.7], p2: [-3.4, 2.3, 2.3], l: [2.4, 1.1, 1.2], fov: 42, ap: .0015 }, fx: { fadeIn: .4 } },
      { set: 'diner', w: 1, act: (S) => { everyone(S, { frozen: true }); },
        cam: { p: [4.7, 2.3, .1], p2: [4.35, 2.2, .45], l: [2.5, 1.2, 2.0], fov: 40, ap: .002 }, fx: { glitch: [[0, .2, 1]], hum: 1, tint: FREEZE }, sfx: [[0, 'hit', .7], [.05, 'drone', .6]] },
    ] },
  { spk: 'jo', text: 'I was working the graveyard shift, pouring coffee for the only customer, a quiet old man in the corner booth.',
    shots: [
      { set: 'diner', w: 1, act: (S) => { everyone(S); },
        cam: { p: [1.6, 1.62, 2.85], p2: [1.85, 1.55, 2.65], l: [2.55, 1.2, 1.97], fov: 38, ap: .005 } },
      { set: 'diner', w: 1, act: (S) => { everyone(S, { man: { head: [Math.sin(S.t) * .1, .3] } }); },
        cam: { p: S => rel(S.c.man.head, S.c.man, -.35, .5, 2.6), p2: S => rel(S.c.man.head, S.c.man, -.25, .45, 2.1), l: S => wp(S.c.man.head, 0, .2, 0), fov: 34, ap: .005 } },
    ] },
  { spk: 'jo', text: 'The coffee hung in the air. A thin brown stream of it, frozen solid between the pot and the cup. I could see every drop.',
    shots: [
      { set: 'diner', w: 1.1, act: (S) => { everyone(S, { frozen: true }); },
        cam: { p: [1.85, 1.45, 2.7], p2: [2.05, 1.4, 2.55], l: [2.57, 1.2, 1.97], fov: 34, ap: .007 }, fx: { hum: 1, tint: FREEZE } },
      { set: 'diner', w: 1, act: (S) => { everyone(S, { frozen: true, jo: { frozen: false, expr: 'shocked', head: [.1, .05] } }); },
        cam: { p: S => rel(S.c.jo.head, S.c.jo, .25, .05, 2.5), p2: S => rel(S.c.jo.head, S.c.jo, .18, .08, 2.0), l: S => wp(S.c.jo.head, 0, .22, 0), fov: 34, ap: .005 }, fx: { hum: 1, tint: FREEZE } },
    ] },
  { spk: 'jo', text: 'Behind me, the cook was mid-flip. The pancake just floated there.',
    shots: [{ set: 'diner', w: 1, act: (S) => { everyone(S, { frozen: true }); },
      cam: { p: [-2.0, 2.1, -2.0], p2: [-2.25, 2.02, -2.35], l: [-3.1, 1.65, -3.85], fov: 36, ap: .003 }, fx: { hum: 1, tint: FREEZE } }] },
  { spk: 'jo', text: 'The second hand on the clock stopped dead. The jukebox cut off in the middle of a song.',
    shots: [
      { set: 'diner', w: 1, act: (S) => { everyone(S, { frozen: true }); S.set.userData.setClock(2, 13); },
        cam: { p: [-3.4, 2.42, -1.45], p2: [-3.75, 2.45, -1.55], l: [-5.28, 2.45, -1.6], fov: 34, ap: .006 }, fx: { hum: 1, tint: FREEZE } },
      { set: 'diner', w: 1, act: (S) => { everyone(S, { frozen: true }); },
        cam: { p: [1.2, 1.65, .2], p2: [1.5, 1.6, 0], l: [4.5, 1.0, -1.6], fov: 40, ap: .004 }, fx: { hum: 1, tint: FREEZE } },
    ] },
  { spk: 'jo', text: 'Then the old man put down his fork, looked right up at me, and said,',
    shots: [{ set: 'diner', w: 1, act: (S, u) => { const k = smooth(seg(u, .2, .7)); everyone(S, { frozen: true, fork: true, jo: { visible: false }, man: { frozen: false, head: [lerp(0, .75, k), lerp(.25, -.2, k)], armR: [lerp(-1.05, -.6, k), -.1], expr: 'neutral' } }); },
      cam: { p: S => rel(S.c.man.head, S.c.man, .55, .5, 2.4), p2: S => rel(S.c.man.head, S.c.man, .65, .45, 1.9), l: S => wp(S.c.man.head, 0, .22, 0), fov: 34, ap: .005 }, fx: { hum: 1, tint: FREEZE }, sfx: [[.25, 'tick', .5]] }] },
  { spk: 'man', text: '"Huh. You\'re not supposed to be awake for this."',
    shots: [{ set: 'diner', w: 1, act: (S) => { everyone(S, { frozen: true, jo: { visible: false }, man: { frozen: false, head: [.75, -.2], armR: [-.6, -.1], expr: 'suspicious' } }); },
      cam: { p: S => rel(S.c.man.head, S.c.man, .8, .08, 1.8), p2: S => rel(S.c.man.head, S.c.man, .75, .1, 1.45), l: S => wp(S.c.man.head, 0, .24, 0), fov: 34, ap: .006 }, fx: { hum: 1.5, tint: FREEZE } }] },
  { spk: 'jo', text: 'And everything snapped back. The coffee splashed into the cup. The pancake landed.',
    shots: [
      { set: 'diner', w: .9, act: (S, u) => { everyone(S, { fill: lerp(.6, .9, u), man: { head: [0, .25] } }); },
        cam: { p: [4.7, 2.3, .1], p2: [4.45, 2.25, .3], l: [2.5, 1.2, 2.0], fov: 40, ap: .002 }, fx: { flash: [[0, .25]], glitch: [[0, .25, 1.2]] }, sfx: [[0, 'hit', 1], [.05, 'whoosh', .5]] },
      { set: 'diner', w: 1, act: (S, u) => { everyone(S, { pancake: 1 - easeOut(seg(u, .05, .35)) }); },
        cam: { p: [-2.0, 2.1, -2.0], p2: [-2.15, 2.05, -2.2], l: [-3.1, 1.3, -3.85], fov: 36, ap: .003 }, sfx: [[.32, 'paper', .5]] },
    ] },
  { spk: 'jo', text: 'He paid in cash, left without saying another word, and when I went to clear his table, he had written two words on his napkin.',
    shots: [
      { set: 'diner', w: 1, act: (S, u) => { props(S, { pour: 0, napkin: true, pancake: 0 }); S.c.man.pose({ x: lerp(2.4, -4.4, u), z: .3, ry: -Math.PI / 2, walk: S.t, t: S.t, expr: 'neutral' }); jo(S, { armR: [-.2, .05], head: [-.6, 0], expr: 'worried' }); cook(S); },
        cam: { p: [4.4, 2.2, -.9], p2: [4.0, 2.1, -.6], l: [-1.5, 1.2, .4], fov: 42, ap: .002 }, sfx: [[.85, 'bell', .6]] },
      { set: 'diner', w: 1, act: (S) => { props(S, { pour: 0, napkin: true, pancake: 0 }); },
        cam: { p: [2.95, 1.75, 1.35], p2: [2.95, 1.55, 1.6], l: [2.95, .99, 2.08], fov: 34, ap: .006 }, sfx: [[.2, 'paper', .5]] },
    ] },
  { spk: 'jo', text: '"Hold still."', hold: .5,
    shots: [{ set: 'diner', w: 1, act: (S) => { props(S, { pour: 0, napkin: true, pancake: 0 }); },
      cam: { p: [2.95, 1.42, 1.78], p2: [2.95, 1.34, 1.85], l: [2.95, .99, 2.06], fov: 32, ap: .008 }, fx: { glitch: [[.6, .3, .8]] }, sfx: [[.6, 'sting', .6]] }] },
  { spk: 'jo', text: 'I almost quit. I didn\'t. Tonight, the clock says 2:12. And he just walked back in.', flag: 'WEDNESDAY · 2:12 AM', flagColor: '#ff5a6e', hold: 1.2, tail: .6,
    shots: [
      { set: 'diner', w: .9, act: (S) => { everyone(S, { fill: .2 }); S.set.userData.setClock(2, 12); },
        cam: { p: [-3.5, 2.42, -1.45], p2: [-3.8, 2.45, -1.55], l: [-5.28, 2.45, -1.6], fov: 34, ap: .006 }, sfx: [[.1, 'tick', .7], [.5, 'tick', .7]] },
      { set: 'diner', w: 1.1, act: (S, u) => { S.set.userData.setClock(2, 12); props(S, { pour: 0, stream: false, pancake: 1 }); cook(S); S.c.man.pose({ x: lerp(-4.7, -2.8, u), z: .25, ry: Math.PI / 2, walk: u < .85 ? S.t : null, t: S.t, expr: 'blank', noBlink: true, head: [.35, 0] }); },
        cam: { p: [1.0, 1.75, -.5], p2: [.6, 1.7, -.35], l: [-3.6, 1.45, .3], fov: 38, ap: .003 }, fx: { hum: 1 }, sfx: [[.05, 'bell', .8]] },
      { set: 'diner', w: .9, act: (S) => { props(S, { pour: 0, stream: false }); S.c.jo.pose({ x: 2.0, z: 1.82, ry: -Math.PI / 2 + .2, t: S.t, armR: [-.9, .2], expr: 'scared' }); },
        cam: { p: S => rel(S.c.jo.head, S.c.jo, -.3, .05, 2.3), p2: S => rel(S.c.jo.head, S.c.jo, -.2, .08, 1.8), l: S => wp(S.c.jo.head, 0, .22, 0), fov: 34, ap: .006 }, fx: { glitch: [[.55, .5, 1.2]] }, sfx: [[.55, 'hit', 1]] },
    ] },
];
ep.end = { l1: 'TIME FROZE...', l3: 'SOMEONE STOPPED IT?', cta: 'Follow for Part 2 ↓', dur: 3.6 };
ep.upload = {
  title: 'The whole diner froze at 2:13 AM… except one old man ☕⏸️ #shorts',
  description: "2:13 AM. I was pouring coffee and the whole diner just… stopped. The coffee hung in the air. The pancake floated. ⏸️\nThe only thing still moving was the old man in booth 3. He looked up at me and said, \"You're not supposed to be awake for this.\"\nHe left a napkin: \"Hold still.\" Tonight it's 2:12… and he just walked back in. 👇 Part 2 coming.\n\n#r-shortz #glitchfiles #glitchinthematrix #creepy #scarystories #timestop #diner #storytime #unexplained #animation #shorts #fyp",
  tags: 'r-shortz, glitchfiles, glitchinthematrix, creepy, scarystories, timestop, diner, storytime, unexplained, animation, shorts, fyp',
};
export default ep;
