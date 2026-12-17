// GLITCH FILES · EP 8 — "Caller ID"
// A "call from yourself" story of the kind r/Glitch_in_the_Matrix is known for, retold in our own words; names and details are ours.
import * as THREE from 'three';
import { Char, box, cyl, mat, glow, canvasTex, redraw, rrect, seg, smooth, easeOut, lerp, clamp, wp, rel, phone } from '../engine/lib.js';
import { buildGas } from './ep3.js';

const NUM = '(555) 014-2290';
function callScreen(c, w, h, label) {
  const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#1d2a3a'); gr.addColorStop(1, '#0a0f16'); c.fillStyle = gr; c.fillRect(0, 0, w, h);
  c.fillStyle = '#9fb0c4'; c.font = '600 22px Inter'; c.textAlign = 'center'; c.fillText(label, w / 2, 120);
  c.fillStyle = '#3b4c62'; c.beginPath(); c.arc(w / 2, 240, 70, 0, 7); c.fill(); c.fillStyle = '#c9d6e6'; c.font = '900 64px Inter'; c.fillText('M', w / 2, 262);
  c.fillStyle = '#fff'; c.font = '800 54px Inter'; c.fillText('Me', w / 2, 380);
  c.fillStyle = '#9fb0c4'; c.font = '600 24px Inter'; c.fillText('mobile  ' + NUM, w / 2, 420);
  c.fillStyle = '#e5484d'; c.beginPath(); c.arc(w * .27, 600, 44, 0, 7); c.fill(); c.fillStyle = '#30c25a'; c.beginPath(); c.arc(w * .73, 600, 44, 0, 7); c.fill();
  c.fillStyle = '#fff'; c.font = '700 18px Inter'; c.fillText('Decline', w * .27, 672); c.fillText('Accept', w * .73, 672);
}
function recents(c, w, h) {
  c.fillStyle = '#d4d7dc'; c.fillRect(0, 0, w, h);
  c.fillStyle = '#111'; c.font = '800 40px Inter'; c.textAlign = 'left'; c.fillText('Recents', 24, 90);
  c.fillStyle = '#dfe3e8'; rrect(c, 24, 110, w - 48, 40, 10); c.fill(); c.fillStyle = '#333'; c.font = '600 18px Inter'; c.textAlign = 'center'; c.fillText('All        Missed', w / 2, 137);
  c.fillStyle = '#8a8f98'; c.font = '600 26px Inter'; c.fillText('No Recents', w / 2, 360);
  c.font = '500 18px Inter'; c.fillText('Your call history is empty.', w / 2, 396);
}

const ep = {
  key: 'ep8', brand: 'GLITCH FILES', tag: 'GLITCH FILES · EP 8', title: 'CALLER ID', tint: [1.02, .99, 1.0],
  speakers: { dana: { name: 'DANA', role: 'NARRATION', hi: '#ffb27a' }, me: { name: 'ME', role: 'CALLER ID', hi: '#7fe3ff', color: '#7fe3ff' } },
  init(E) {
    const G = E.sets.gas = buildGas(), ud = G.userData;
    ud.belt.visible = false; ud.chips.visible = false;
    // road + intersection in front of the station
    const road = mat('#24252a', { rough: .9 });
    G.add(box(120, .02, 8, road, 0, .011, 15));
    for (let x = -58; x < 58; x += 4) G.add(box(2, .021, .14, glow('#e8c547', .6), x, .012, 15, { cast: false }));
    G.add(box(.2, .021, 8, mat('#e8e8e8'), -9, .013, 15)); G.add(box(.2, .021, 8, mat('#e8e8e8'), 6, .013, 15));
    G.add(box(8, .02, 30, road, -1.5, .01, 30));
    // traffic light
    const tl = new THREE.Group(); tl.position.set(4.2, 0, 11.2); G.add(tl);
    tl.add(box(.14, 4.4, .14, '#3a3c40', 0, 2.2, 0)); tl.add(box(2.4, .12, .12, '#3a3c40', -1.1, 4.4, 0));
    tl.add(box(.42, 1.1, .3, '#1a1b1e', -2.2, 4.0, 0));
    ud.red = box(.24, .24, .06, glow('#ff2a1e', 1.3), -2.2, 4.33, -.16, { cast: false }); tl.add(ud.red);
    tl.add(box(.24, .24, .06, '#202a20', -2.2, 4.0, -.16)); tl.add(box(.24, .24, .06, '#2a2618', -2.2, 3.67, -.16));
    const rl = new THREE.PointLight('#ff3a2a', 2, 5, 1.6); rl.position.set(2.0, 4.3, 10.8); G.add(rl);
    const fl = new THREE.PointLight('#ffe2c0', 3, 6, 1.6); fl.position.set(-.6, 2.6, 2.2); G.add(fl);
    G.add(box(.16, 6, .16, '#555', -6.5, 3, 12)); G.add(box(1.2, .12, .3, glow('#ffe0a8', 2), -5.9, 6, 12, { cast: false }));
    const sl = new THREE.PointLight('#ffd8a0', 140, 26, 1.4); sl.position.set(-5.5, 5.8, 13); G.add(sl);
    // fuel truck
    const tr = ud.truck = new THREE.Group(); G.add(tr);
    tr.add(box(2.2, 2.3, 2.3, mat('#d8d8dc', { rough: .4 }), 3.6, 1.55, 0)); tr.add(box(.06, .9, 2.0, new THREE.MeshStandardMaterial({ color: '#223', emissive: '#112', roughness: .1 }), 4.72, 1.95, 0));
    const tank = new THREE.Mesh(new THREE.CylinderGeometry(1.15, 1.15, 6.6, 20), mat('#c9ced4', { metal: .9, rough: .25 })); tank.rotation.z = Math.PI / 2; tank.position.set(-1.0, 1.75, 0); tank.castShadow = true; tr.add(tank);
    tr.add(box(6.8, .22, .1, mat('#e04a1a'), -1.0, 1.75, 1.16)); tr.add(box(6.8, .22, .1, mat('#e04a1a'), -1.0, 1.75, -1.16));
    for (const x of [-3.6, -2.4, 1.4, 3.8]) for (const z of [-1.05, 1.05]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(.5, .5, .35, 14), mat('#141414')); w.rotation.x = Math.PI / 2; w.position.set(x, .5, z); tr.add(w); }
    for (const z of [-.75, .75]) tr.add(box(.06, .22, .4, glow('#fff6d6', 4), 4.72, .9, z, { cast: false }));
    const hl = new THREE.SpotLight('#fff2d0', 40, 30, .5, .5, 1.5); hl.position.set(4.8, 1.2, 0); hl.target.position.set(20, 0, 0); tr.add(hl); tr.add(hl.target);
    tr.position.set(-60, 0, 14.2);
    const C = E.cast;
    C.dana = new Char({ name: 'dana', skin: '#a8714c', hair: '#1a120d', hairStyle: 'long', top: '#5b7f5a', coat: '#c9a27a', pants: '#2b2f3c', blush: true });
    C.shade = new Char({ name: 'shade', skin: '#0c0c10', hair: '#050507', hairStyle: 'long', top: '#0c0c10', pants: '#0c0c10', shoes: '#050507' });
    const P = E.props;
    P.phone = phone((c, w, h) => callScreen(c, w, h, 'incoming call')); P.phone.userData.screen.material.emissiveIntensity = .6;
    P.setScreen = k => { if (P.scrK === k) return; P.scrK = k; redraw(P.phone.userData.tex, k === 'recents' ? recents : (c, w, h) => callScreen(c, w, h, k === 'live' ? '00:04' : 'incoming call')); };
  },
};

// ---------- staging ----------
const D = S => S.set.userData;
const SC = .86;
const DANA = { x: -1.65, z: .4, ry: 0 };
const truckAt = (S, x) => { D(S).truck.position.x = x; };
const holdPhone = (S, mode = 'look') => {
  const P = S.p, ph = P.phone, ch = S.c.dana;
  if (ph.parent !== ch.handR) ch.hold(ph);
  ph.visible = true;
  if (mode === 'ear') { ph.position.set(.02, -.05, .02); ph.rotation.set(0, Math.PI / 2, 0); }
  else { ph.position.set(-.02, -.06, .08); ph.rotation.set(1.45, 0, 0); }
};
const dana = (S, o = {}) => { const m = o.phone; const arm = m === 'look' ? { armR: [-1.25, .35], head: [0, .45] } : m === 'ear' ? { armR: [-2.75, -.55], head: [.25, .05] } : {}; S.c.dana.pose({ ...DANA, t: S.t, scale: SC, expr: 'neutral', ...arm, ...o }); if (m) holdPhone(S, m); else S.p.phone.visible = false; };
const inCar = (S, o = {}) => { const car = D(S).carA; const m = o.phone; const arm = m === 'look' ? { armR: [-1.25, .35], head: [0, .4] } : m === 'ear' ? { armR: [-2.75, -.55], head: [.25, .05] } : { armL: [-1.2, .1], armR: [-1.2, -.1] }; S.c.dana.pose({ x: car.position.x + .45, y: .35, z: .3, ry: 0, sit: true, seatH: .45, scale: SC, t: S.t, ...arm, ...o }); if (m) holdPhone(S, m); else S.p.phone.visible = false; };
const reset = S => { truckAt(S, -60); D(S).carA.userData.door.rotation.y = 0; };

ep.beats = [
  { spk: 'dana', text: 'I got a phone call from my own number. And the voice on the other end was mine.', hold: .2,
    shots: [
      { set: 'gas', w: 1.2, amb: 'gas', act: (S) => { reset(S); dana(S, { head: [Math.sin(S.t * .8) * .3, 0] }); },
        cam: { p: [6.5, 2.3, 9], p2: [4.8, 2.0, 7.4], l: [-1.6, 1.3, 0], fov: 42, ap: .0012 }, fx: { fadeIn: .4 } },
      { set: 'gas', w: 1, act: (S) => { reset(S); S.p.setScreen('in'); dana(S, { phone: 'look', expr: 'worried' }); },
        cam: { p: S => rel(S.p.phone, S.c.dana, .1, .4, .48), p2: S => rel(S.p.phone, S.c.dana, .05, .3, .36), l: S => wp(S.p.phone), fov: 32, ap: .008 }, fx: { glitch: [[.7, .2, .7]] }, sfx: [[.05, 'buzz', .6], [.5, 'buzz', .6]] },
    ] },
  { spk: 'dana', text: "I'd stopped for gas on the way home from work. Empty station, empty road. Nobody around but the clerk inside.", flag: 'FRIDAY · 7:48 PM',
    shots: [
      { set: 'gas', w: 1, act: (S) => { reset(S); dana(S, { head: [-.4, 0] }); },
        cam: { p: [-1.0, 1.95, -1.6], p2: [-1.1, 1.9, -1.2], l: [-1.6, 1.4, 9], fov: 38, ap: .003 } },
      { set: 'gas', w: 1, act: (S) => { reset(S); dana(S, { ry: -Math.PI / 2, x: -1.7, head: [Math.sin(S.t * .7) * .4, 0] }); },
        cam: { p: [-7.5, 1.6, 5.5], p2: [-6.5, 1.7, 4.6], l: [-1.5, 1.3, -.5], fov: 38, ap: .002 } },
    ] },
  { spk: 'dana', text: 'My phone buzzed. The caller ID said: Me. My own number.',
    shots: [
      { set: 'gas', w: 1, act: (S) => { reset(S); S.p.setScreen('in'); dana(S, { phone: 'look', expr: 'worried' }); },
        cam: { p: S => rel(S.c.dana.head, S.c.dana, .35, .05, 2.4), p2: S => rel(S.c.dana.head, S.c.dana, .25, .08, 1.9), l: S => wp(S.c.dana.head, 0, .15, 0), fov: 36, ap: .005 }, sfx: [[.05, 'buzz', .6]] },
      { set: 'gas', w: 1, act: (S) => { reset(S); S.p.setScreen('in'); dana(S, { phone: 'look', expr: 'shocked' }); },
        cam: { p: S => rel(S.p.phone, S.c.dana, .04, .3, .32), p2: S => rel(S.p.phone, S.c.dana, .02, .26, .26), l: S => wp(S.p.phone), fov: 32, ap: .01 }, fx: { glitch: [[.55, .25, .9]] }, sfx: [[.55, 'sting', .5]] },
    ] },
  { spk: 'dana', text: 'I answered. And I heard myself, out of breath, say,',
    shots: [{ set: 'gas', w: 1, act: (S) => { reset(S); S.p.setScreen('live'); dana(S, { phone: 'ear', expr: 'worried' }); },
      cam: { p: S => rel(S.c.dana.head, S.c.dana, -.6, .05, 2.3), p2: S => rel(S.c.dana.head, S.c.dana, -.45, .08, 1.8), l: S => wp(S.c.dana.head, 0, .15, 0), fov: 36, ap: .005 }, fx: { hum: .8 } }] },
  { spk: 'me', text: '"Don\'t get back in the car yet. Wait for the truck."',
    shots: [{ set: 'gas', w: 1, act: (S) => { reset(S); S.p.setScreen('live'); dana(S, { phone: 'ear', expr: 'scared' }); },
      cam: { p: S => rel(S.c.dana.head, S.c.dana, -.4, .1, 1.7), p2: S => rel(S.c.dana.head, S.c.dana, -.3, .12, 1.35), l: S => wp(S.c.dana.head, 0, .17, 0), fov: 34, ap: .007 }, fx: { hum: 1.6, tint: [.9, .98, 1.12] }, sfx: [[0, 'drone', .6]] }] },
  { spk: 'dana', text: 'Then the line went dead. I just stood there by the pump, feeling stupid, wondering if it was some kind of prank.',
    shots: [
      { set: 'gas', w: 1, act: (S) => { reset(S); dana(S, { phone: 'look', expr: 'sad' }); S.p.setScreen('in'); },
        cam: { p: [1.5, 2.2, 5.6], p2: [.9, 2.0, 4.6], l: [-1.8, 1.2, .2], fov: 40, ap: .002 }, fx: { glitch: [[0, .15, .6]] }, sfx: [[0, 'glitch', .4]] },
    ] },
  { spk: 'dana', text: 'Ten seconds later, a fuel truck tore through the intersection. Straight through the red light.',
    shots: [
      { set: 'gas', w: .7, act: (S) => { reset(S); },
        cam: { p: [.4, 3.2, 7.0], p2: [.7, 3.4, 7.6], l: [2.0, 4.2, 11.04], fov: 36, ap: .004 }, sfx: [[.2, 'drone', .4]] },
      { set: 'gas', w: 1.5, act: (S, u) => { truckAt(S, lerp(-16, 16, seg(u, .22, .78))); dana(S, { ry: .1, expr: u > .35 ? 'shocked' : 'neutral', head: [lerp(.5, -.5, seg(u, .25, .5)), 0] }); },
        cam: { p: [-1.1, 1.85, -2.1], p2: [-1.15, 1.8, -1.7], l: [-1.6, 1.4, 14], fov: 44, ap: .002, shake: .03 }, sfx: [[.38, 'whoosh', 1], [.45, 'hit', .5], [.45, 'drone', .6]] },
    ] },
  { spk: 'dana', text: "Right where I would have been, if I'd pulled out.",
    shots: [{ set: 'gas', w: 1, act: (S) => { reset(S); dana(S, { expr: 'shocked' }); },
      cam: { p: [-2.9, 7.5, 3.5], p2: [-2.9, 6.6, 6.5], l: [-2.9, 0, 14], fov: 40, ap: .001 }, fx: { hum: .8 } }] },
  { spk: 'dana', text: 'I checked my recent calls. Nothing. No call. Not from me. Not from anyone. As if it never happened.',
    shots: [
      { set: 'gas', w: 1.1, act: (S) => { reset(S); S.p.setScreen('recents'); dana(S, { phone: 'look', expr: 'scared' }); },
        cam: { p: S => rel(S.p.phone, S.c.dana, .04, .3, .32), p2: S => rel(S.p.phone, S.c.dana, .02, .27, .27), l: S => wp(S.p.phone), fov: 32, ap: .01 } },
      { set: 'gas', w: 1, act: (S) => { reset(S); S.p.setScreen('recents'); dana(S, { phone: 'look', expr: 'worried', head: [-.3, .2] }); },
        cam: { p: S => rel(S.c.dana.head, S.c.dana, -.5, .05, 2.4), p2: S => rel(S.c.dana.head, S.c.dana, -.4, .08, 1.9), l: S => wp(S.c.dana.head, 0, .15, 0), fov: 36, ap: .005 } },
    ] },
  { spk: 'dana', text: 'I got back in the car and locked the doors. My hands were shaking so hard I could barely hold the keys.',
    shots: [
      { set: 'gas', w: 1, act: (S, u) => { reset(S); const car = D(S).carA; car.userData.door.rotation.y = 0; S.c.dana.pose({ x: lerp(-1.5, -1.75, u), z: lerp(.6, .35, u), ry: lerp(-Math.PI / 2, 0, u), walk: u < .7 ? S.t : null, scale: SC, t: S.t, expr: 'worried' }); S.p.phone.visible = false; },
        cam: { p: [1.2, 1.7, 3.6], p2: [.8, 1.6, 3.0], l: [-2.4, 1.1, .2], fov: 40, ap: .002 }, sfx: [[.7, 'cardoor', .8]] },
      { set: 'gas', w: 1, act: (S) => { reset(S); inCar(S, { armL: [-1.2, .1 + Math.sin(S.t * 30) * .03], armR: [-1.2, -.1 + Math.sin(S.t * 27) * .03], expr: 'scared' }); },
        cam: { p: [-3.75, 1.5, 1.45], p2: [-3.7, 1.48, 1.25], l: S => wp(S.c.dana.head, 0, .05, 0), fov: 38, ap: .004 }, fx: { hum: .5 } },
    ] },
  { spk: 'dana', text: 'Then my phone buzzed again. Me.',
    shots: [{ set: 'gas', w: 1, act: (S) => { reset(S); S.p.setScreen('in'); inCar(S, { phone: 'look', expr: 'scared' }); },
      cam: { p: S => rel(S.p.phone, S.c.dana, .04, .28, .3), p2: S => rel(S.p.phone, S.c.dana, .02, .24, .25), l: S => wp(S.p.phone), fov: 32, ap: .01 }, fx: { glitch: [[.4, .3, 1]] }, sfx: [[.05, 'buzz', .7], [.45, 'buzz', .7]] }] },
  { spk: 'me', text: '"Okay. Now don\'t look in the back seat."', hold: 1.3, tail: .6,
    shots: [
      { set: 'gas', w: 1, act: (S) => { reset(S); S.p.setScreen('live'); inCar(S, { phone: 'ear', expr: 'scared', noBlink: true }); },
        cam: { p: S => rel(S.c.dana.head, S.c.dana, .05, .05, 2.1), p2: S => rel(S.c.dana.head, S.c.dana, .03, .08, 1.7), l: S => wp(S.c.dana.head, 0, .15, 0), fov: 34, ap: .006 }, fx: { hum: 1.6, tint: [.9, .98, 1.12] }, sfx: [[0, 'drone', .7]] },
      { set: 'gas', w: .9, act: (S, u) => { reset(S); inCar(S, { phone: 'ear', expr: 'shocked' }); const car = D(S).carA; S.c.shade.pose({ x: car.position.x, y: .35, z: -.85, ry: 0, sit: true, seatH: .45, scale: SC, t: S.t, expr: 'blank', noBlink: true, glitch: u > .45 && u < .62 ? .2 : 1 }); },
        cam: { p: [-2.9, 1.5, .75], p2: [-2.9, 1.48, .6], l: [-2.9, 1.15, -.9], fov: 40, ap: .004 }, fx: { glitch: [[.45, .2, 1.3]] }, sfx: [[.45, 'hit', 1]] },
    ] },
];
ep.end = { l1: 'FUTURE ME...', l3: 'OR NOT ME AT ALL?', cta: 'Follow for Part 2 ↓', dur: 3.6 };
ep.upload = {
  title: 'I got a call from my own number… and it was my voice 📞😨 #shorts',
  description: "I stopped for gas on the way home and my phone lit up: caller ID \"Me\". My own number. 📞\nMy own voice said, \"Don't get back in the car yet. Wait for the truck.\" Ten seconds later a fuel truck blew through the red light, right where I'd have been.\nNo call in my history. Then it rang again. 👇 Part 2 coming.\n\n#r-shortz #glitchfiles #glitchinthematrix #creepy #scarystories #phonecall #storytime #unexplained #animation #shorts #fyp",
  tags: 'r-shortz, glitchfiles, glitchinthematrix, creepy, scarystories, phonecall, storytime, unexplained, animation, shorts, fyp',
};
export default ep;
