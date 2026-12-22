// GLITCH FILES · EP 21 — "In Here"
// A "heard someone call me from the other room, but they weren't home" story of the kind r/Glitch_in_the_Matrix is known for, retold in our own words; names and details are ours.
import * as THREE from 'three';
import { Char, box, cyl, mat, seg, smooth, lerp, clamp, wp, rel, phone } from '../engine/lib.js';
import { buildApartment } from './ep19.js';

const ep = {
  key: 'ep21', brand: 'GLITCH FILES', tag: 'GLITCH FILES · EP 21', title: 'IN HERE', tint: [1.0, 1.0, 1.04],
  speakers: { dev: { name: 'DEV', role: 'NARRATION', hi: '#c6a8ff' }, ana: { name: 'ANA', role: 'FROM THE BEDROOM', hi: '#ffcf5a', color: '#ffcf5a' }, anaph: { name: 'ANA', role: 'ON THE PHONE', hi: '#7fe0c0', color: '#7fe0c0' }, ana2: { name: 'ANA?', role: 'FROM THE KITCHEN', hi: '#ff7a8a', color: '#ff7a8a' } },
  init(E) {
    E.sets.apt = buildApartment();
    E.cast.dev = new Char({ name: 'dev', skin: '#a8724a', hair: '#141010', hairStyle: 'short', top: '#5a5a6a', pants: '#2a2e3a', shoes: '#e8e0d8', beard: true });
    const P = E.props;
    P.phone = phone((c, w, h) => { c.fillStyle = '#0d1a14'; c.fillRect(0, 0, w, h); c.fillStyle = '#7fe0c0'; c.font = '700 44px Inter'; c.textAlign = 'center'; c.fillText('Ana ♥', w / 2, 200); c.font = '500 32px Inter'; c.fillStyle = '#cfe'; c.fillText('00:14', w / 2, 260); });
    P.phone.userData.screen.material.emissiveIntensity = .5; P.phone.scale.setScalar(1.6);
    P.mug = cyl(.07, .14, mat('#e8e0d0', { rough: .4 }), 2.35, 1.02, -3.0, 12); E.scene.add(P.mug);
  },
};

// ---------- staging ----------
const D = S => S.set.userData;
const KITCHEN = { x: 2.4, z: -2.35, ry: Math.PI };
const room = (S, o = {}) => { const d = D(S); d.setKitchen(o.kitchen ?? true); d.setBedDoor(o.door ?? .35); d.lamp.intensity = o.lamp ?? 1.2; d.fill.intensity = o.fill ?? 1.4; d.hallLamp.intensity = 0; S.p.phone.visible = false; S.p.mug.visible = S.set === S.E.sets.apt; };
const dev = (S, o = {}) => {
  const m = o.phone; const arm = m === 'ear' ? { armR: [-2.75, -.55] } : {};
  S.c.dev.pose({ ...KITCHEN, t: S.t, expr: 'neutral', ...arm, ...o });
  if (m) { const ph = S.p.phone; if (ph.parent !== S.c.dev.handR) S.c.dev.hold(ph); ph.visible = true; ph.position.set(.02, -.05, .02); ph.rotation.set(0, Math.PI / 2, 0); }
};
const DOORWAY = { x: 4.45, z: -.2, ry: Math.PI / 2 };
const FACE_BED = { p: [6.6, 1.95, .55], p2: [6.4, 1.93, .5], l: S => wp(S.c.dev.head, 0, .05, 0), fov: 50, ap: .004 };

ep.beats = [
  { spk: 'dev', text: 'My girlfriend works night shifts at the hospital. So most nights, it\'s just me in the apartment.', flag: 'WEDNESDAY · 1:20 AM', hold: .2,
    shots: [
      { set: 'apt', w: 1.2, act: (S) => { room(S); dev(S, { armL: [-.9, .1], armR: [-.9, -.1], head: [0, .3] }); }, cam: { p: [-3.3, 2.5, 3.0], p2: [-2.9, 2.4, 2.6], l: [2.4, 1.2, -2.5], fov: 50, ap: .0012 }, fx: { fadeIn: .5 } },
      { set: 'apt', w: 1, act: (S) => { room(S); dev(S, { armL: [-.9, .1], armR: [-.9, -.1], head: [0, .3] }); }, cam: { p: [-.4, 2.1, -1.8], p2: [-.2, 2.08, -1.85], l: S => wp(S.c.dev.head, 0, -.2, 0), fov: 56, ap: .003 } },
    ] },
  { spk: 'dev', text: 'Last night I was making tea when I heard her voice. From our bedroom.',
    shots: [
      { set: 'apt', w: 1, act: (S, u) => { room(S); dev(S, { armL: [-.9, .1], armR: [-.9, -.1], head: [lerp(0, -.9, smooth(seg(u, .5, .8))), lerp(.3, 0, smooth(seg(u, .5, .8)))], expr: u > .6 ? 'suspicious' : 'neutral' }); }, cam: { p: [-.2, 2.05, -1.9], p2: [.1, 2.03, -1.95], l: S => wp(S.c.dev.head, 0, -.05, 0), fov: 52, ap: .004 }, sfx: [[.45, 'step', .0]] },
    ] },
  { spk: 'ana', text: 'Dev? Can you come here a second?', hold: .5,
    shots: [{ set: 'apt', w: 1, act: (S) => { room(S); dev(S, { head: [-.9, 0], expr: 'suspicious' }); }, cam: { p: [2.5, 1.95, -2.2], p2: [2.75, 1.9, -1.85], l: [4.0, 1.2, -.2], fov: 46, ap: .002 }, fx: { hum: .5 } }] },
  { spk: 'dev', text: 'I figured she\'d come home early. So I walked in. The bed was made. The room was empty.',
    shots: [
      { set: 'apt', w: 1.3, act: (S, u) => { const k = smooth(seg(u, 0, .7)); room(S, { door: lerp(.35, 1.5, smooth(seg(u, .7, 1))) }); dev(S, { x: lerp(KITCHEN.x, 3.7, k), z: lerp(KITCHEN.z, -.2, k), ry: lerp(Math.PI * .75, Math.PI / 2, k), walk: u < .7 ? S.t : null, armR: u > .7 ? [-1.4, -.2] : null, expr: 'neutral' }); }, cam: { p: [.2, 2.3, -1.4], p2: [.9, 2.2, -1.0], l: [4.0, 1.3, -.2], fov: 50, ap: .0015 }, sfx: [[.15, 'step', .4], [.4, 'step', .4], [.75, 'doors', .4]] },
      { set: 'apt', w: 1.2, act: (S, u) => { room(S, { door: 1.5 }); dev(S, { ...DOORWAY, head: [lerp(.5, -.5, smooth(u)), 0], expr: 'worried' }); }, cam: { p: [6.3, 1.7, .6], p2: [6.1, 1.7, .55], l: [4.5, 1.4, -.3], fov: 56, ap: .001 } },
    ] },
  { spk: 'dev', text: 'So I called her. She picked up on the first ring. I could hear the hospital behind her. Monitors beeping.',
    shots: [
      { set: 'apt', w: 1.2, act: (S) => { room(S, { door: 1.5 }); dev(S, { ...DOORWAY, phone: 'ear', head: [.25, .05], expr: 'worried' }); }, cam: FACE_BED, sfx: [[.1, 'buzz', .3], [.6, 'tick', .25], [.8, 'tick', .25]] },
    ] },
  { spk: 'anaph', text: 'I\'m at work, babe. I\'ve been here since seven. Why?', hold: .4,
    shots: [{ set: 'apt', w: 1, act: (S) => { room(S, { door: 1.5 }); dev(S, { ...DOORWAY, phone: 'ear', head: [.25, .05], expr: 'scared' }); }, cam: { ...FACE_BED, p: [6.2, 1.95, .45], p2: [6.0, 1.94, .4], fov: 46 }, sfx: [[.3, 'tick', .25], [.7, 'tick', .25]] }] },
  { spk: 'dev', text: 'Before I could answer, I heard her voice again. From the kitchen. Right behind me.',
    shots: [
      { set: 'apt', w: 1, act: (S, u) => { room(S, { door: 1.5, kitchen: u < .4 }); dev(S, { ...DOORWAY, phone: 'ear', head: [.25, .05], expr: 'scared', noBlink: true }); }, cam: { p: [6.6, 1.9, -.35], p2: [6.4, 1.9, -.3], l: [2.5, 1.4, -.55], fov: 46, ap: .0015, focus: 2.4 }, fx: { hum: 1 }, sfx: [[.4, 'buzz', .5], [.42, 'drone', .5]] },
    ] },
  { spk: 'ana2', text: 'Dev? Who are you talking to?', hold: .7,
    shots: [{ set: 'apt', w: 1, act: (S) => { room(S, { door: 1.5, kitchen: false, lamp: .5, fill: .5 }); dev(S, { ...DOORWAY, phone: 'ear', expr: 'scared', noBlink: true, visible: false }); }, cam: { p: [4.2, 1.9, -.1], p2: [3.9, 1.88, -.3], l: [2.4, 1.2, -2.6], fov: 50, ap: .0015 }, fx: { hum: 1.4 }, sfx: [[0, 'drone', .6]] }] },
  { spk: 'dev', text: 'On the phone, Ana went completely silent. Then she whispered.',
    shots: [{ set: 'apt', w: 1, act: (S, u) => { room(S, { door: 1.5, kitchen: false, lamp: .5, fill: .5 }); dev(S, { ...DOORWAY, phone: 'ear', head: [.25, .05], expr: 'scared', noBlink: true }); }, cam: { ...FACE_BED, p: [6.5, 1.95, .5], p2: [6.0, 1.94, .4], fov: 46 } }] },
  { spk: 'anaph', text: 'Dev... whatever that is, don\'t answer it.', hold: 1.2, tail: .6,
    shots: [
      { set: 'apt', w: 1.2, act: (S) => { room(S, { door: 1.5, kitchen: false, lamp: .5, fill: .5 }); dev(S, { ...DOORWAY, phone: 'ear', head: [.25, .05], expr: 'shocked', noBlink: true }); }, cam: { p: S => rel(S.c.dev.head, S.c.dev, -.35, .08, 1.7), p2: S => rel(S.c.dev.head, S.c.dev, -.3, .1, 1.4), l: S => wp(S.c.dev.head, 0, .15, 0), fov: 48, ap: .004 }, fx: { hum: 1.2 } },
      { set: 'apt', w: .9, act: (S) => { room(S, { door: 1.5, kitchen: false, lamp: .5, fill: .5 }); dev(S, { ...DOORWAY, phone: 'ear', expr: 'shocked', visible: false }); }, cam: { p: [4.2, 1.9, -.1], p2: [3.6, 1.85, -.6], l: [2.4, 1.2, -2.6], fov: 50, ap: .0015 }, fx: { glitch: [[.5, .4, 1.2]] }, sfx: [[.5, 'hit', .8], [.5, 'sting', .6]] },
    ] },
];
ep.end = { l1: 'A PRANK...', l3: 'OR SOMETHING IN THE HOUSE?', cta: 'Follow for Part 2 ↓', dur: 3.6 };
ep.upload = {
  title: 'My girlfriend called me from the bedroom… but she was at work 📞 #shorts',
  description: "1 AM. I'm making tea and I hear my girlfriend call me from our bedroom. 📞\nThe room is empty. I call her: she's at the hospital, been there since seven.\nThen her voice comes from the kitchen behind me: \"Who are you talking to?\" Part 2 coming.\n\n#r-shortz #glitchfiles #glitchinthematrix #creepy #scarystories #voices #nightshift #storytime #unexplained #animation #shorts #fyp",
  tags: 'r-shortz, glitchfiles, glitchinthematrix, creepy, scarystories, voices, nightshift, storytime, unexplained, animation, shorts, fyp',
};
export default ep;
