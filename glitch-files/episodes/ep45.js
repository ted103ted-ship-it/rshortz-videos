// GLITCH FILES · EP 45 — "My Tune"
// A "a stranger was whistling a tune I made up and never shared" story of the kind r/Glitch_in_the_Matrix is known for, retold in our own words; names, place and details are ours.
import * as THREE from 'three';
import { Char, box, mat, smooth, lerp, seg, wp } from '../engine/lib.js';
import { buildLaundromat } from './ep11.js';

const ep = {
  key: 'ep45', brand: 'GLITCH FILES', tag: 'GLITCH FILES · EP 45', title: 'MY TUNE', tint: [1.0, 1.01, 1.02],
  speakers: {
    june: { name: 'JUNE', role: 'NARRATION', hi: '#d0a0ff' },
    old: { name: 'OLD MAN', role: 'LAUNDROMAT', hi: '#ffd080', color: '#ffd080' },
  },
  init(E) {
    const g = buildLaundromat(); E.sets.laund = g;
    // the dryer windows share one glass material: grab it so they can all light up at once
    g.traverse(m => { if (m.isMesh && m.material && m.material.color && m.material.color.getHexString() === '1c2328') g.userData.glassMat = m.material; });
    const C = E.cast;
    C.june = new Char({ name: 'june', skin: '#f0d0b8', hair: '#c9a060', hairStyle: 'long', top: '#7a5a9a', pants: '#2a2e3a', shoes: '#e8e8e8' });
    C.old = new Char({ name: 'old', skin: '#e2b08c', hair: '#d8d4ce', hairStyle: 'bald', top: '#8a7a5a', coat: '#6a5a4a', pants: '#4a4a4a', shoes: '#3a2a1a', glasses: true, brow: '#d8d4ce' });
    const P = E.props;
    P.basket = new THREE.Group(); P.basket.add(box(.6, .3, .42, mat('#3a7ac8', { rough: .5 }))); P.basket.add(box(.56, .06, .38, mat('#e8e2d6', { rough: 1 }), 0, .14, 0)); P.basket.add(box(.4, .05, .3, mat('#a84f4f', { rough: 1 }), 0, .18, 0)); E.scene.add(P.basket);
    P.shirt = box(.36, .04, .3, mat('#a84f4f', { rough: .9 })); E.scene.add(P.shirt);
  },
};

// ---------- staging ----------
const SEAT = { x: -4.85, z: 0, ry: Math.PI / 2 }, OLDP = { x: .3, z: -2.0, ry: 0 };
const STAND = { x: -1.0, z: -.5 }; STAND.ry = Math.atan2(OLDP.x - STAND.x, OLDP.z - STAND.z);
const OLDTURN = Math.atan2(STAND.x - OLDP.x, STAND.z - OLDP.z);
const base = (S, o = {}) => {
  const U = S.set.userData; U.setClock(11, 20); U.mop.visible = true; U.stacks.visible = !!o.stacks; U.setCCTV(0, 0, S.t); U.d7light.intensity = .6 + (o.glow || 0) * 1.5; U.camLed.visible = Math.sin(S.t * 4) > 0;
  const gm = U.glassMat; if (gm) { const k = o.glow || 0; gm.emissive.set('#ff9a40'); gm.emissiveIntensity = k * (.7 + .3 * Math.sin(S.t * 9)); }
  const P = S.p; P.basket.visible = o.basket !== false; P.basket.position.set(1.15, 1.11, -1.15);
  P.shirt.visible = !!o.fold; if (o.fold) P.shirt.position.set(.3, .99 + Math.max(0, Math.sin(S.t * 2.2)) * .12, -1.35);
};
const june = (S, o = {}) => S.c.june.pose({ ...SEAT, sit: true, seatH: .48, t: S.t, expr: 'neutral', armL: [-.6, .1], armR: [-.6, -.1], head: [0, .05], ...o });
const old = (S, o = {}) => S.c.old.pose({ ...OLDP, t: S.t, expr: 'happy', armL: [-1.0, .15], armR: [-1.0, -.15], head: [0, .3], ...o });
const WIDE = { p: [.2, 1.9, 3.0], p2: [.2, 1.85, 2.4], l: [0, 1.3, -2.2], fov: 46, ap: .001 };
const SIDE = { p: [2.6, 1.9, 2.4], p2: [2.4, 1.85, 2.2], l: [-1.6, 1.1, -1.0], fov: 50, ap: .001 };
const JSEAT = { p: [-2.5, 1.45, 1.3], p2: [-2.6, 1.45, 1.15], l: S => wp(S.c.june.head, 0, -.2, 0), fov: 40, ap: .003 };
const OFACE = { p: [.15, 1.6, .55], p2: [.15, 1.6, .4], l: S => wp(S.c.old.head, 0, -.2, 0), fov: 40, ap: .003 };
const OTALK = { p: [.8, 1.65, .8], p2: [.75, 1.65, .6], l: S => wp(S.c.old.head, 0, -.25, 0), fov: 36, ap: .003 };
const JTALK = { p: [-1.5, 1.6, -3.2], p2: [-1.45, 1.6, -3.0], l: S => wp(S.c.june.head, 0, -.25, 0), fov: 36, ap: .003 };
const TWO = { p: [2.4, 1.8, 2.0], p2: [2.2, 1.78, 1.8], l: [-.35, 1.3, -1.5], fov: 52, ap: .001 };
const talk = { ry: OLDTURN, expr: 'happy', head: [0, .05], armL: [-.3, .1], armR: [-.3, -.1] };
const standJ = o => ({ ...STAND, sit: false, ...o });
const walkIn = (u) => { // door side -> around the table end -> behind the table
  if (u < .55) { const k = u / .55; return { x: lerp(3.0, 1.7, k), z: lerp(2.8, -2.0, k), ry: Math.atan2(-1.3, -4.8) }; }
  if (u < .85) { const k = (u - .55) / .3; return { x: lerp(1.7, OLDP.x, k), z: -2.0, ry: -Math.PI / 2 }; }
  return { x: OLDP.x, z: OLDP.z, ry: 0 };
};

ep.beats = [
  { spk: 'june', text: "When I was seven, I made up a little tune. Five notes going up, then one low one. I've hummed it my whole life. I have never heard it anywhere else.", flag: 'SATURDAY · 11:20 PM', hold: .2,
    shots: [
      { set: 'laund', w: 1.3, amb: 'shop', act: (S) => { base(S, { basket: false }); june(S); old(S, { visible: false }); }, cam: { p: [-1.6, 1.8, 2.6], p2: [-1.8, 1.75, 2.3], l: [-4.6, 1.0, 0], fov: 46, ap: .001 }, fx: { fadeIn: .6 } },
      { set: 'laund', w: 1, act: (S) => { base(S, { basket: false }); june(S, { expr: 'happy', head: [Math.sin(S.t * 1.5) * .12, .1] }); old(S, { visible: false }); }, cam: JSEAT },
    ] },
  { spk: 'june', text: 'Saturday night I was alone at the laundromat, waiting on a dryer. Then an old man came in with a basket, and started whistling.', hold: .2,
    shots: [
      { set: 'laund', w: 1.3, act: (S, u) => { base(S, { basket: u > .85 }); june(S, { head: [.4 * smooth(u), .05] }); old(S, { ...walkIn(u), walk: u < .85 ? S.t : null, armL: [-1.0, .1], armR: [-1.0, -.1] }); }, cam: { p: [-2.4, 1.9, 2.6], p2: [-2.4, 1.9, 2.4], l: [1.3, 1.0, -.6], fov: 54, ap: .001 }, sfx: [[.15, 'step', .2], [.35, 'step', .2], [.55, 'step', .2]] },
      { set: 'laund', w: 1, act: (S) => { base(S, { fold: true }); june(S, { visible: false }); old(S, { head: [0, .35] }); }, cam: OFACE, sfx: [[.1, 'paper', .2]] },
    ] },
  { spk: 'june', text: 'It was my tune. Every single note. Even the little wobble I always put at the end.', hold: .4,
    shots: [
      { set: 'laund', w: 1, act: (S, u) => { base(S, { fold: true }); june(S, { expr: u > .3 ? 'shocked' : 'neutral', head: [.5, .05] }); old(S); }, cam: JSEAT, fx: { hum: .6, glitch: [[.35, .2, .5]] }, sfx: [[.35, 'sting', .4]] },
    ] },
  { spk: 'june', text: "I told myself it was a coincidence. But he finished it, and started it over. And again. Exactly the way I do when I can't sleep.",
    shots: [
      { set: 'laund', w: 1, act: (S) => { base(S, { fold: true }); june(S, { visible: false }); old(S, { head: [Math.sin(S.t * 1.2) * .15, .35] }); }, cam: { p: [-1.2, 1.5, -.3], p2: [-1.1, 1.5, -.4], l: [.3, 1.2, -1.6], fov: 44, ap: .003 } },
      { set: 'laund', w: 1, act: (S) => { base(S, { fold: true }); june(S, { expr: 'worried', head: [.5, 0] }); old(S); }, cam: { p: [-2.6, 1.7, 2.4], p2: [-2.5, 1.7, 2.2], l: [-1.6, 1.1, -1.2], fov: 54, ap: .001 } },
    ] },
  { spk: 'june', text: 'Finally I got up and asked him where he had heard it.', hold: .2,
    shots: [
      { set: 'laund', w: 1.2, act: (S, u) => { const k = smooth(seg(u, .1, .9)); base(S, { fold: u < .7 }); june(S, { sit: k < .05, x: lerp(SEAT.x, STAND.x, k), z: lerp(SEAT.z, STAND.z, k), ry: lerp(SEAT.ry, STAND.ry, k), walk: k > .05 && k < .95 ? S.t : null, expr: 'worried' }); old(S, u > .8 ? talk : {}); }, cam: { p: [-.2, 2.0, 3.0], p2: [-.3, 1.95, 2.8], l: S => wp(S.c.june.head, 0, -.5, 0), fov: 54, ap: .001 }, sfx: [[.25, 'step', .2], [.5, 'step', .2]] },
    ] },
  { spk: 'old', text: 'Heard it? Oh, everybody knows that one, dear. You hum it in your sleep.', hold: .4,
    shots: [
      { set: 'laund', w: 1, act: (S) => { base(S); june(S, standJ({ expr: 'worried' })); old(S, talk); }, cam: OTALK },
    ] },
  { spk: 'june', text: 'I live alone. I asked him what he meant by everybody.', hold: .3,
    shots: [
      { set: 'laund', w: 1, act: (S) => { base(S); june(S, standJ({ expr: 'scared' })); old(S, talk); }, cam: JTALK },
    ] },
  { spk: 'old', text: "Every night, at three a.m. We can all hear it. We've been wondering when you'd notice us.", hold: .6,
    shots: [
      { set: 'laund', w: 1, act: (S) => { base(S); june(S, standJ({ expr: 'scared' })); old(S, { ...talk, expr: 'blank', noBlink: true }); }, cam: { p: [.8, 1.7, .8], p2: [.78, 1.7, .6], l: S => wp(S.c.old.head, 0, -.1, 0), fov: 33, ap: .004 }, fx: { hum: .9 } },
    ] },
  { spk: 'june', text: 'Then every dryer in the place started up at once. And under all that noise, I could hear it. My tune. Coming from inside every one of them.', hold: 1.5, tail: .6,
    shots: [
      { set: 'laund', w: 1, act: (S, u) => { base(S, { glow: smooth(seg(u, .1, .5)) }); june(S, standJ({ expr: 'shocked', head: [-.5, .1] })); old(S, { ...talk, expr: 'blank', noBlink: true }); }, cam: TWO, sfx: [[.1, 'drone', .5], [.12, 'buzz', .4]] },
      { set: 'laund', w: 1, act: (S) => { base(S, { glow: 1 }); june(S, { ...STAND, sit: false, expr: 'scared', noBlink: true, head: [-.8, .15] }); old(S, { ...talk, expr: 'blank', noBlink: true }); }, cam: { p: [-3.8, 1.45, 1.6], p2: [-3.6, 1.5, 1.3], l: [-1.5, 1.5, -4.0], fov: 52, ap: .001 }, fx: { hum: 1.0 } },
      { set: 'laund', w: 1.2, act: (S) => { base(S, { glow: 1 }); june(S, { ...STAND, sit: false, expr: 'scared', noBlink: true, head: [-.2, .1] }); old(S, { ...talk, expr: 'blank', noBlink: true }); }, cam: { p: [-1.5, 1.6, -3.2], p2: [-1.48, 1.6, -3.1], l: S => wp(S.c.june.head, 0, -.2, 0), fov: 32, ap: .003 }, fx: { glitch: [[.5, .3, 1.0]] }, sfx: [[.5, 'hit', .8], [.5, 'sting', .6]] },
    ] },
];
ep.end = { l1: 'JUST A TUNE...', l3: 'OR A SIGNAL?', cta: 'Follow for Part 2 ↓', dur: 4.0 };
ep.upload = {
  title: 'A stranger whistled the song I made up as a kid… nobody else knows it 🎵 #shorts',
  description: "I made up a little tune when I was seven and have hummed it my whole life. I never heard it anywhere else.\nThen at the laundromat an old man walked in whistling it, note for note. When I asked where he heard it, he said: everybody knows that one. You hum it in your sleep. Part 2 coming.\n\n#r-shortz #glitchfiles #glitchinthematrix #creepy #scarystories #laundromat #storytime #unexplained #song #shorts",
  tags: 'r-shortz, glitchfiles, glitchinthematrix, creepy, scarystories, laundromat, storytime, unexplained, song, animation, shorts, fyp',
};
export default ep;
