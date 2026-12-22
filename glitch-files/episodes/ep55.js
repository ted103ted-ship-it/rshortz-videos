// GLITCH FILES · EP 55 — "Early"
// A "sounds arrived before the things that made them" story of the kind r/Glitch_in_the_Matrix is known for, retold in our own words; names, apartment and details are ours.
import * as THREE from 'three';
import { Char, box, mat, glow, cyl, smooth, lerp, seg, wp, fall } from '../engine/lib.js';
import { buildApartment } from './ep19.js';

const glassM = () => new THREE.MeshStandardMaterial({ color: '#cfe6ff', transparent: true, opacity: .45, roughness: .05, metalness: .1 });
const ep = {
  key: 'ep55', brand: 'GLITCH FILES', tag: 'GLITCH FILES · EP 55', title: 'EARLY', tint: [.98, 1.0, 1.04],
  speakers: { nolan: { name: 'NOLAN', role: 'NARRATION', hi: '#9fe0c8' } },
  init(E) {
    const g = buildApartment(); E.sets.apt = g; const ud = g.userData;
    // front door at the end of the hallway
    const fd = ud.frontDoor = new THREE.Group(); fd.position.set(.3, 0, -6.42); g.add(fd);
    fd.add(box(.9, 2.15, .06, mat('#6a4a34', { rough: .6 }), 0, 1.08, 0));
    for (const y of [.55, 1.6]) fd.add(box(.6, .5, .02, mat('#5a3e2a', { rough: .6 }), 0, y, .04));
    fd.add(new THREE.Mesh(new THREE.SphereGeometry(.045, 10, 8), mat('#c9a64a', { metal: .8, rough: .3 }))); fd.children[fd.children.length - 1].position.set(.32, 1.0, .07);
    ud.lock = box(.05, .09, .03, mat('#c9a64a', { metal: .8, rough: .3 }), .32, 1.22, .06); fd.add(ud.lock);
    g.add(box(1.0, .06, .12, mat('#f2eee6'), .3, 2.2, -6.4));
    // dish rack with three upside-down glasses, left of the sink
    const rack = new THREE.Group(); rack.position.set(1.72, .955, -3.12); g.add(rack);
    rack.add(box(.5, .02, .34, mat('#b8bcc0', { metal: .7, rough: .3 }), 0, 0, 0));
    for (const x of [-.24, .24]) rack.add(box(.02, .12, .34, mat('#b8bcc0', { metal: .7, rough: .3 }), x, .06, 0));
    for (let i = 0; i < 3; i++) rack.add(cyl(.045, .13, glassM(), -.14 + i * .14, .075, 0, 14));
    // phone on the counter
    const ph = ud.phone = new THREE.Group(); ph.position.set(2.75, .955, -2.98); ph.rotation.y = .3; g.add(ph);
    ph.add(box(.09, .012, .17, mat('#1a1a1e', { rough: .3 }), 0, 0, 0));
    ud.screen = new THREE.Mesh(new THREE.PlaneGeometry(.08, .155), new THREE.MeshStandardMaterial({ color: '#050508', emissive: '#7fb8ff', emissiveIntensity: 0 })); ud.screen.rotation.x = -Math.PI / 2; ud.screen.position.y = .007; ph.add(ud.screen);
    ud.phoneGlow = new THREE.PointLight('#7fb8ff', 0, 1.2, 2); ud.phoneGlow.position.set(2.75, 1.1, -2.98); g.add(ud.phoneGlow);
    ud.towel = box(.2, .012, .3, mat('#c84a3a', { rough: 1 }), 0, 0, 0); g.add(ud.towel);
    E.cast.nolan = new Char({ name: 'nolan', skin: '#dcae8c', hair: '#6a4a2a', hairStyle: 'fringe', top: '#3a5a7a', pants: '#2e2e34', shoes: '#ddd' });
    const P = E.props;
    P.glass = cyl(.045, .13, glassM(), 0, 0, 0, 14); P.glass.rotation.order = 'YXZ'; E.scene.add(P.glass);
    P.shards = new THREE.Group(); E.scene.add(P.shards);
    for (let i = 0; i < 9; i++) { const s = box(.03 + (i % 3) * .015, .008, .02 + (i % 2) * .02, glassM(), Math.cos(i * 2.3) * (.1 + i * .03), .01, Math.sin(i * 2.3) * (.08 + i * .025)); s.rotation.y = i; P.shards.add(s); }
  },
};

// ---------- staging ----------
const SINK = { x: 2.2, z: -2.45 };
// o: turn 0..1 (0 = facing the counter, 1 = facing the room) ; dry: drying motion ; drop 0..1 ; shards ; buzz/lit/shake (phone) ; door shake ; lock 0..1 ; hall (hallway lamp)
const apt = (S, o = {}) => {
  const ud = S.set.userData, P = S.p;
  ud.setKitchen(true); ud.setBedDoor(0);
  ud.hallLamp.intensity = o.hallFlicker ? (Math.sin(S.t * 31) > .3 ? 1.5 : .25) : 1.3;
  const lit = o.lit || 0; ud.screen.material.emissiveIntensity = lit * .3; ud.phoneGlow.intensity = 0;
  ud.phone.position.x = 2.75 + (o.shake ? Math.sin(S.t * 90) * .006 : 0);
  ud.frontDoor.position.z = -6.42 + (o.door ? Math.sin(S.t * 70) * .012 * o.door : 0);
  ud.lock.rotation.z = (o.lock || 0) * Math.PI / 2;
  P.shards.visible = !!o.shards; if (o.shards) { const L = landing(S); P.shards.position.set(L[0], 0, L[1]); }
};
const nolanPose = (S, o = {}) => {
  const turn = o.turn || 0, dry = o.dry ? Math.sin(S.t * 5) : 0;
  return { x: SINK.x, z: SINK.z, ry: Math.PI - turn * Math.PI, t: S.t, expr: o.expr || 'neutral', head: o.head || [0, .25],
    armR: o.armR || [-1.25 + dry * .08, -.25], armL: o.armL || [-1.2 - dry * .1, .3 + dry * .05], noBlink: !!o.stare, lean: o.lean || 0 };
};
const GLASS_R = .045, GLASS_H = .065; // radius, half height
// where the glass leaves his hand (the moment it slips: facing the room, hand lowered)
const RELEASE = { turn: 1, armR: [-.7, -.25] };
let landAt = null;
const landing = S => {
  if (!landAt) { const C = S.c.nolan, vis = C.root.visible; C.pose(nolanPose(S, RELEASE)); const g = C.grip('R', GLASS_R); landAt = [g[0], g[2], g[1]]; C.root.visible = vis; }
  return landAt;
};
// o.drop: seconds since the glass slipped (null = still held)
const nolan = (S, o = {}) => {
  const C = S.c.nolan, P = S.p, ud = S.set.userData;
  landing(S); C.pose(nolanPose(S, o)); C.root.updateMatrixWorld(true);
  if (o.noGlass || o.dropped) P.glass.visible = false;
  else if (o.drop != null) {
    const [x, z, y0] = landing(S); const f = fall(o.drop, y0, GLASS_H);
    P.glass.visible = !f.landed; P.glass.position.set(x, f.y, z);
    const k = Math.min(1, o.drop / f.tLand); P.glass.rotation.set(k * 1.1, 0, k * .5);
  } else {
    const g = C.grip('R', GLASS_R); P.glass.visible = true; P.glass.position.set(g[0], g[1], g[2]); P.glass.rotation.set(0, S.t * (o.dry ? 2 : 0), 0);
  }
  // the towel hangs from the left hand
  const t = C.grip('L', .01, 0); ud.towel.position.set(t[0], t[1] - .15, t[2]); ud.towel.rotation.set(Math.PI / 2, (o.dry ? Math.sin(S.t * 5) * .2 : 0) + C.root.rotation.y, 0); ud.towel.visible = !o.noTowel;
};
const head = S => wp(S.c.nolan.head, 0, .05, 0);
const WIDE = { p: [-1.1, 2.35, 1.9], p2: [-.6, 2.2, 1.35], l: [2.3, 1.15, -2.9], fov: 50, ap: .0015 };
const SIDE = { p: [3.75, 2.2, 1.0], p2: [3.6, 2.15, .6], l: [2.2, 1.2, -2.6], fov: 46, ap: .002 };

const FACE = { p: [2.5, 1.75, -.05], p2: [2.4, 1.72, -.3], l: head, fov: 42, ap: .004 };
const HALL = { p: [.35, 1.65, -1.2], p2: [.32, 1.6, -2.1], l: [.3, 1.25, -6.4], fov: 40, ap: .002, focus: 4.5 };
const DOORWAY = { p: [.5, 1.9, -3.25], p2: [.62, 1.86, -3.1], l: S => wp(S.c.nolan.head, 0, -.1, 0), fov: 54, ap: .003 };
const DOOR = { p: [.25, 1.5, -3.95], p2: [.28, 1.45, -4.4], l: [.3, 1.15, -6.42], fov: 50, ap: .004 };

ep.beats = [
  { spk: 'nolan', text: 'Tuesday night. Alone in my apartment, drying the dishes. Then I heard a glass shatter, right behind me.', flag: 'TUESDAY · 11:52 PM', hold: .5,
    shots: [
      { set: 'apt', w: 1.1, amb: 'shop', act: (S) => { apt(S); nolan(S, { dry: true }); }, cam: WIDE, fx: { fadeIn: .5 } },
      { set: 'apt', w: 1, act: (S) => { apt(S); nolan(S, { dry: true, head: [0, .45] }); }, cam: { p: [.55, 1.95, -.4], p2: [.75, 1.9, -.75], l: [2.1, 1.25, -2.75], fov: 40, ap: .003 } },
      { set: 'apt', w: .9, act: (S, u) => { apt(S); nolan(S, { dry: u < .45, head: [lerp(0, .7, smooth(seg(u, .5, .8))), .2], expr: u > .5 ? 'shocked' : 'neutral' }); }, cam: SIDE, sfx: [[.42, 'hit', .7], [.43, 'clink', 1], [.47, 'clink', .7]] },
    ] },
  { spk: 'nolan', text: 'I spun around. Nothing on the floor. Every glass was still in the rack. Three seconds later, the one in my hand slipped and smashed on the tiles. Without a sound.', hold: .7,
    shots: [
      { set: 'apt', w: 1, act: (S, u) => { apt(S); nolan(S, { turn: smooth(seg(u, 0, .35)), expr: 'shocked', head: [Math.sin(u * 6) * .3 * smooth(seg(u, .3, .6)), .45] }); }, cam: FACE },
      { set: 'apt', w: .8, act: (S, u) => { apt(S); nolan(S, { turn: 1 - .3 * smooth(seg(u, .1, .5)), expr: 'worried', head: [-.4 * smooth(seg(u, .2, .6)), .35] }); }, cam: { p: [1.35, 1.5, -2.35], p2: [1.4, 1.42, -2.5], l: [1.72, 1.0, -3.12], fov: 40, ap: .006 } },
      { set: 'apt', w: 1.1, act: (S, u) => { apt(S, { shards: S.lt - .3 * S.dur > fall(0, landing(S)[2], GLASS_H).tLand }); const rel = S.lt - .3 * S.dur; nolan(S, { turn: lerp(.7, 1, smooth(seg(u, 0, .2))), drop: rel >= 0 ? rel : null, expr: rel > .4 ? 'shocked' : 'worried', head: [0, .55], armR: rel >= 0 ? RELEASE.armR : [lerp(-1.25, -.7, smooth(seg(u, 0, .3))), -.25] }); }, cam: { p: [2.75, .85, -.55], p2: [2.7, .7, -.65], l: [2.2, 1.0, -2.1], l2: [2.12, .15, -2.0], fov: 50, ap: .004 }, fx: { glitch: [[.56, .12, .3]] } },
    ] },
  { spk: 'nolan', text: 'Like the sound had already been used up. Then my phone buzzed on the counter, but the screen stayed dark. Three seconds later, it lit up and shook. Silent.', hold: .7,
    shots: [
      { set: 'apt', w: 1, act: (S) => { apt(S, { shards: true }); nolan(S, { dropped: true, expr: 'worried', head: [0, .6], noTowel: false }); }, cam: SIDE },
      { set: 'apt', w: 1.1, act: (S, u) => { apt(S, { shards: true, lit: u > .62 ? 1 : 0, shake: u > .62 }); nolan(S, { dropped: true, expr: 'suspicious', head: [.35, .5] }); }, cam: { p: [3.1, 1.4, -2.35], p2: [3.02, 1.3, -2.5], l: [2.75, .96, -2.98], fov: 36, ap: .008 }, sfx: [[.12, 'buzz', .55], [.2, 'buzz', .45]] },
      { set: 'apt', w: .8, act: (S) => { apt(S, { shards: true, lit: 1, shake: true }); nolan(S, { dropped: true, expr: 'scared', head: [.35, .45] }); }, cam: SIDE },
    ] },
  { spk: 'nolan', text: "Everything was arriving early. So when I heard a knock at my front door, I didn't move. I counted. One. Two. Three.", hold: .9,
    shots: [
      { set: 'apt', w: 1, act: (S, u) => { apt(S, { shards: true }); nolan(S, { dropped: true, turn: smooth(seg(u, .3, .8)) * 1.66, expr: 'scared', head: [0, .2] }); }, cam: WIDE, sfx: [[.45, 'knock', .9]] },
      { set: 'apt', w: 1, act: (S) => { apt(S, { shards: true }); }, cam: HALL, fx: { hum: .4 } },
      { set: 'apt', w: 1.1, act: (S, u) => { apt(S, { shards: true }); nolan(S, { dropped: true, turn: 1.66, expr: 'scared', head: [0, .15], stare: true }); }, cam: DOORWAY, sfx: [[.25, 'tick', .4], [.55, 'tick', .4], [.85, 'tick', .45]] },
    ] },
  { spk: 'nolan', text: 'The door shook in its frame. No sound at all. Then I heard my lock turn, and footsteps, coming down the hall toward me. The hallway was empty.', hold: .9,
    shots: [
      { set: 'apt', w: 1, act: (S, u) => { apt(S, { shards: true, door: u > .15 && u < .6 ? 1 : 0 }); }, cam: DOOR, fx: { hum: .6 } },
      { set: 'apt', w: 1, act: (S, u) => { apt(S, { shards: true, lock: 0 }); nolan(S, { dropped: true, turn: 1.66, expr: 'scared', head: [0, .1], stare: true, lean: -.1 }); }, cam: DOORWAY, sfx: [[.3, 'drawer', .6]] },
      { set: 'apt', w: 1.3, act: (S, u) => { apt(S, { shards: true, hallFlicker: true }); }, cam: { ...HALL, p: [.32, 1.6, -2.4], p2: [.31, 1.58, -3.1] }, fx: { hum: .8 }, sfx: [[.1, 'step', .5], [.3, 'step', .55], [.5, 'step', .6], [.7, 'step', .7], [.88, 'step', .8]] },
    ] },
  { spk: 'nolan', text: 'Then I heard myself scream. Right here, in this kitchen. And I started counting.', hold: 1.6, tail: .6,
    shots: [
      { set: 'apt', w: 1, act: (S) => { apt(S, { shards: true }); nolan(S, { dropped: true, turn: 1.66, expr: 'shocked', head: [0, .1], stare: true }); }, cam: DOORWAY, fx: { hum: 1, glitch: [[.15, .3, .8]] }, sfx: [[.12, 'riser', .5], [.15, 'hit', .6]] },
      { set: 'apt', w: 1.1, act: (S) => { apt(S, { shards: true, hallFlicker: true }); nolan(S, { dropped: true, turn: 1.66, expr: 'scared', head: [0, .1], stare: true }); }, cam: { p: [.7, .55, -3.25], p2: [.85, .62, -3.1], l: S => wp(S.c.nolan.head, 0, -.15, 0), fov: 58, ap: .002 }, fx: { glitch: [[.55, .35, 1.0]] }, sfx: [[.55, 'sting', .6]] },
    ] },
];
ep.end = { l1: "IT HASN'T HAPPENED YET...", l3: 'IT ALREADY DID', cta: 'Follow for Part 2 ↓', dur: 4.0 };
ep.upload = {
  title: 'I heard every sound 3 seconds before it happened… 😨 #shorts',
  description: "Alone in my apartment at midnight, I heard a glass shatter behind me. Nothing was broken. Three seconds later, the glass in my hand fell and smashed without a sound.\nEverything was arriving early. Then I heard my lock turn, footsteps in the empty hallway… and my own scream. Part 2 coming.\n\n#r-shortz #glitchfiles #glitchinthematrix #creepy #scarystories #storytime #unexplained #paranormal #shorts",
  tags: 'r-shortz, glitchfiles, glitchinthematrix, creepy, scarystories, storytime, unexplained, paranormal, apartment, animation, shorts, fyp',
};
export default ep;
