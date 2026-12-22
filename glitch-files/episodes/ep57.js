// GLITCH FILES · EP 57 — "You Are Here"
// A "my location walked off without me" story of the kind r/Glitch_in_the_Matrix is known for, retold in our own words; names, town and details are ours.
import * as THREE from 'three';
import { Char, box, mat, smooth, lerp, seg, wp, phone, redraw, rrect, clamp } from '../engine/lib.js';
import { buildApartment } from './ep19.js';

// ---------- the map on her phone ----------
// path of the dot, in screen pixels (360 x 720): home -> down her street -> over the bridge -> the rail yard
const PATH = [[118, 560], [118, 492], [200, 492], [200, 400], [262, 400], [262, 300], [262, 214], [292, 150]];
const segLen = PATH.slice(1).map((p, i) => Math.hypot(p[0] - PATH[i][0], p[1] - PATH[i][1]));
const TOTAL = segLen.reduce((a, b) => a + b, 0);
const along = p => { let d = clamp(p) * TOTAL; for (let i = 0; i < segLen.length; i++) { if (d <= segLen[i]) { const k = d / segLen[i]; return [lerp(PATH[i][0], PATH[i + 1][0], k), lerp(PATH[i][1], PATH[i + 1][1], k)]; } d -= segLen[i]; } return PATH[PATH.length - 1]; };
const M = { p: 0, inside: 0, off: false, notif: null, t: 0, miles: 0 };
function drawMap(c, w, h) {
  c.fillStyle = '#1a2029'; c.fillRect(0, 0, w, h);
  // blocks
  c.fillStyle = '#232b37';
  for (let y = 0; y < 9; y++) for (let x = 0; x < 5; x++) c.fillRect(8 + x * 82, 118 + y * 66, 64, 50);
  // park
  c.fillStyle = '#1f3a2a'; c.fillRect(8, 316, 146, 116);
  // river with the bridge
  c.fillStyle = '#1b3e5e'; c.beginPath(); c.moveTo(0, 330); c.lineTo(w, 250); c.lineTo(w, 300); c.lineTo(0, 380); c.closePath(); c.fill();
  c.fillStyle = '#4a5466'; c.fillRect(250, 236, 24, 84);
  // rail yard
  c.fillStyle = '#2e2a26'; c.fillRect(210, 100, 140, 80);
  c.strokeStyle = '#4a4440'; c.lineWidth = 2; for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(214, 110 + i * 15); c.lineTo(346, 104 + i * 15); c.stroke(); }
  // streets
  c.strokeStyle = '#3a4456'; c.lineWidth = 9;
  for (const y of [158, 224, 400, 492, 560, 626]) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
  for (const x of [118, 200, 262]) { c.beginPath(); c.moveTo(x, 100); c.lineTo(x, h); c.stroke(); }
  c.fillStyle = '#8a94a8'; c.font = '600 13px Inter, Arial'; c.fillText('ELM ST', 14, 554); c.fillText('KESTREL BRIDGE', 186, 232); c.fillText('OLD RAIL YARD', 222, 96); c.fillText('LINDEN PARK', 26, 378); c.fillText('LAUNDRY', 210, 486);
  // her building
  c.fillStyle = '#3d4a62'; c.fillRect(92, 566, 52, 40); c.fillStyle = '#e8eef8'; c.font = '700 12px Inter, Arial'; c.fillText('HOME', 102, 590);
  // the dot
  const [x, y] = along(M.p); const pulse = (Math.sin(M.t * 4) + 1) / 2;
  c.fillStyle = `rgba(66,140,255,${.12 + pulse * .1})`; c.beginPath(); c.arc(x, y, 26 + pulse * 6, 0, 7); c.fill();
  c.fillStyle = '#fff'; c.beginPath(); c.arc(x, y, 12, 0, 7); c.fill();
  c.fillStyle = M.off ? '#7a8496' : '#3d8bff'; c.beginPath(); c.arc(x, y, 8.5, 0, 7); c.fill();
  // top: search bar + location toggle
  c.fillStyle = '#0f1319'; c.fillRect(0, 0, w, 84);
  c.fillStyle = '#2a313d'; rrect(c, 14, 26, 250, 42, 21); c.fill(); c.fillStyle = '#9aa4b8'; c.font = '500 17px Inter, Arial'; c.fillText('Search here', 34, 54);
  c.fillStyle = M.off ? '#4a5160' : '#3d8bff'; rrect(c, 280, 32, 62, 30, 15); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(M.off ? 296 : 326, 47, 11, 0, 7); c.fill();
  c.fillStyle = '#c8d0e0'; c.font = '600 10px Inter, Arial'; c.fillText(M.off ? 'LOCATION OFF' : 'LOCATION ON', 276, 80);
  // bottom card
  c.fillStyle = '#0f1319'; c.fillRect(0, 650, w, 70);
  c.fillStyle = '#e8eef8'; c.font = '700 20px Inter, Arial'; c.fillText('Your location', 18, 680);
  c.fillStyle = M.miles > .05 ? '#ff8a7a' : '#9aa4b8'; c.font = '500 16px Inter, Arial'; c.fillText(M.miles > .05 ? `${M.miles.toFixed(1)} mi from home · walking` : 'Home', 18, 704);
  // notification banner
  if (M.notif) { c.fillStyle = 'rgba(40,46,58,.96)'; rrect(c, 12, 92, w - 24, 64, 14); c.fill(); c.fillStyle = '#9aa4b8'; c.font = '600 12px Inter, Arial'; c.fillText('MAPS · now', 28, 114); c.fillStyle = '#fff'; c.font = '700 17px Inter, Arial'; c.fillText(M.notif, 28, 140); }
}

const ep = {
  key: 'ep57', brand: 'GLITCH FILES', tag: 'GLITCH FILES · EP 57', title: 'YOU ARE HERE', tint: [.97, .99, 1.05],
  speakers: { mara: { name: 'MARA', role: 'NARRATION', hi: '#a8c8ff' } },
  init(E) {
    const g = buildApartment(); E.sets.apt = g; const ud = g.userData;
    // front door at the end of the hallway behind the sofa
    const fd = ud.frontDoor = new THREE.Group(); fd.position.set(.3, 0, -6.42); g.add(fd);
    fd.add(box(.9, 2.15, .06, mat('#5a3e2e', { rough: .6 }), 0, 1.08, 0));
    for (const y of [.55, 1.6]) fd.add(box(.6, .5, .02, mat('#4a3424', { rough: .6 }), 0, y, .04));
    g.add(box(1.0, .06, .12, mat('#f2eee6'), .3, 2.2, -6.4));
    E.cast.mara = new Char({ name: 'mara', skin: '#c99a78', hair: '#1e1612', hairStyle: 'ponytail', top: '#8a6a9a', pants: '#3a3a44', shoes: '#e8e4dc' });
    const P = E.props;
    P.phone = phone(drawMap); E.scene.add(P.phone);
    P.phone.userData.screen.material.emissiveIntensity = .55;
    P.screenLight = new THREE.PointLight('#8ab0ff', .28, 1.0, 2); E.scene.add(P.screenLight);
  },
};

// ---------- staging ----------
const SEAT = { x: -.95, z: .3, h: .52 }; // sofa cushion top is .52; sitting near the front edge so the shins hang clear of the seat
const apt = (S, o = {}) => {
  const ud = S.set.userData; S.p.phone.visible = false; S.p.screenLight.intensity = 0;
  ud.setKitchen(false); ud.setBedDoor(0);
  ud.lamp.intensity = o.lamp ?? 1.1; ud.fill.intensity = .7;
  ud.hallLamp.intensity = o.hallOff ? 0 : o.hallFlicker ? (Math.sin(S.t * 29) > .2 ? .9 : .1) : .9;
};
// o.look: 0 = at the phone, 1 = up at the window/room ; o.screen: map state
const mara = (S, o = {}) => {
  const C = S.c.mara, P = S.p;
  const look = o.look || 0;
  const base = { x: SEAT.x, z: SEAT.z, ry: 0, sit: true, seatH: SEAT.h, t: S.t, lean: o.lean ?? -.06, expr: o.expr || 'neutral', noBlink: !!o.stare };
  // left hand rests on the top of her thigh: solve the arm angle from the shoulder height
  C.pose({ ...base, armR: [-1.2, -.32], armL: [-.8, .12] });
  const sy = C.shoulder('L')[1], lapTop = SEAT.h + .25 + .07;
  const rest = Math.acos(clamp((sy - lapTop) / .64, -1, 1));
  const up = o.raise || 0; // brings the phone higher toward her face
  C.pose({ ...base, armL: [-rest, .12], armR: [lerp(-1.2, -1.45, up), -.32], head: o.head || [lerp(0, .25, look), lerp(.42 - up * .2, -.05, look)] });
  // phone beside the right fist, screen turned to her eyes
  const gp = C.grip('R', .045, .02); P.phone.position.set(gp[0], gp[1], gp[2]);
  P.phone.lookAt(...wp(C.head, 0, .3, .25));
  P.phone.visible = o.phone !== false;
  P.screenLight.position.set(gp[0], gp[1] + .05, gp[2] + .12);
  P.screenLight.intensity = o.phone === false ? 0 : .28;
};
const screen = (S, o) => { Object.assign(M, { p: 0, off: false, notif: null, miles: 0 }, o, { t: S.t }); redraw(S.p.phone.userData.tex, drawMap); };
const head = S => wp(S.c.mara.head, 0, .25, 0);
const scr = S => wp(S.p.phone, 0, 0, 0);
// over-the-shoulder onto the screen (camera sits above and behind her right shoulder, clear of the head)
const OTS = { p: S => { const h = wp(S.c.mara.head); return [h[0] + 1.05, h[1] - .12, h[2] + 1.45]; }, l: S => { const h = wp(S.c.mara.head), q = scr(S); return [lerp(h[0], q[0], .5), lerp(h[1], q[1], .5), lerp(h[2], q[2], .5)]; }, fov: 40, ap: .004 }; // her right side: face lit by the screen
const SCREEN = { p: S => { const s = scr(S), h = wp(S.c.mara.head, 0, .3, .2); return [lerp(s[0], h[0], .62) + .03, lerp(s[1], h[1], .62) + .02, lerp(s[2], h[2], .62)]; }, l: S => wp(S.p.phone, 0, -.004, 0), fov: 28, ap: 0 };
const FACE = { p: [-.75, 1.6, 3.1], p2: [-.8, 1.56, 2.85], l: S => wp(S.c.mara.head, 0, .1, 0), fov: 38, ap: .004 };
const WIDE = { p: [1.6, 2.2, 3.0], p2: [1.3, 2.1, 2.7], l: [-.9, 1.0, .1], fov: 48, ap: .0015 };
const BACKDOOR = { p: [-3.2, 1.5, 3.2], p2: [-3.05, 1.48, 3.0], l: [-.48, 1.3, -1.0], fov: 40, ap: .002, focus: 3.6 }; // her in front, the dark hallway doorway behind her
const WINDOW = { p: [-1.55, 1.6, -1.6], p2: [-1.75, 1.58, -2.2], l: [-2.6, .2, -9], fov: 46, ap: .002 };
const HALLC = { p: [.35, 1.6, -2.6], p2: [.33, 1.58, -3.4], l: [.3, 1.2, -6.4], fov: 40, ap: .002, focus: 3.6 };

ep.beats = [
  { spk: 'mara', text: "Almost one in the morning. I opened the map on my phone to plan tomorrow's drive. The little blue dot was right where it should be. Home. On my couch.", flag: 'SUNDAY · 12:54 AM', hold: .5,
    shots: [
      { set: 'apt', w: 1.1, amb: 'shop', act: (S) => { apt(S); mara(S); screen(S, {}); }, cam: WIDE, fx: { fadeIn: .5 } },
      { set: 'apt', w: 1, act: (S) => { apt(S); mara(S); screen(S, {}); }, cam: OTS },
      { set: 'apt', w: .9, act: (S) => { apt(S); mara(S); screen(S, {}); }, cam: FACE },
    ] },
  { spk: 'mara', text: 'Then it moved. The dot slid out of my building and turned down Elm Street. I was still sitting right here. I hadn\'t moved an inch.', hold: .6,
    shots: [
      { set: 'apt', w: 1.2, act: (S, u) => { apt(S); mara(S); screen(S, { p: .12 * smooth(seg(u, .2, 1)), miles: .1 * smooth(seg(u, .2, 1)) }); }, cam: SCREEN, sfx: [[.2, 'tick', .35]] },
      { set: 'apt', w: 1, act: (S, u) => { apt(S); mara(S, { expr: 'worried', look: smooth(seg(u, .3, .7)) }); screen(S, { p: .14, miles: .1 }); }, cam: FACE },
      { set: 'apt', w: 1, act: (S) => { apt(S); }, cam: WINDOW, fx: { hum: .3 } },
    ] },
  { spk: 'mara', text: 'I restarted the phone. When the map came back, the dot was already four blocks away. Walking. Past the laundromat. Over the bridge.', hold: .6,
    shots: [
      { set: 'apt', w: .9, act: (S, u) => { apt(S); mara(S, { expr: 'worried', raise: .4 }); screen(S, u < .45 ? { p: 0 } : { p: .38, miles: .4 }); if (u < .45) { S.p.phone.userData.screen.material.emissiveIntensity = u < .3 ? 0 : .55; } else S.p.phone.userData.screen.material.emissiveIntensity = .55; }, cam: SCREEN, sfx: [[.3, 'buzz', .4]] },
      { set: 'apt', w: 1.3, act: (S, u) => { apt(S); mara(S, { expr: 'scared', raise: .4 }); screen(S, { p: lerp(.38, .78, u), miles: lerp(.4, 1.1, u) }); }, cam: SCREEN, sfx: [[.3, 'step', .2], [.6, 'step', .2], [.9, 'step', .2]] },
      { set: 'apt', w: .8, act: (S) => { apt(S); mara(S, { expr: 'scared', raise: .4, stare: true }); screen(S, { p: .8, miles: 1.1 }); }, cam: FACE },
    ] },
  { spk: 'mara', text: 'It stopped at the old rail yard across the river and just stood there. I switched location off. The dot stayed. Grey now. Still there.', hold: .7,
    shots: [
      { set: 'apt', w: 1, act: (S) => { apt(S); mara(S, { expr: 'scared', raise: .4 }); screen(S, { p: 1, miles: 1.4 }); }, cam: SCREEN, fx: { hum: .4 } },
      { set: 'apt', w: 1, act: (S, u) => { apt(S); mara(S, { expr: 'worried', raise: .4 }); screen(S, { p: 1, miles: 1.4, off: u > .5 }); }, cam: SCREEN, sfx: [[.5, 'tick', .5]] },
      { set: 'apt', w: 1.1, act: (S) => { apt(S); mara(S, { expr: 'scared', raise: .4, stare: true }); screen(S, { p: 1, miles: 1.4, off: true }); }, cam: SCREEN, fx: { glitch: [[.7, .15, .3]] } },
    ] },
  { spk: 'mara', text: 'Then it turned around. Back over the bridge. Up Elm Street. Into my building. And my phone said, you have arrived.', hold: .8,
    shots: [
      { set: 'apt', w: 1.4, act: (S, u) => { apt(S); mara(S, { expr: 'scared', raise: .4 }); const k = smooth(seg(u, .05, .95)); screen(S, { p: 1 - k, miles: 1.4 * (1 - k), off: true }); }, cam: SCREEN, fx: { hum: .6 }, sfx: [[.2, 'step', .25], [.45, 'step', .3], [.7, 'step', .35], [.9, 'step', .4]] },
      { set: 'apt', w: .9, act: (S) => { apt(S, { hallFlicker: true }); }, cam: HALLC, fx: { hum: .7 } },
      { set: 'apt', w: 1, act: (S) => { apt(S); mara(S, { expr: 'shocked', raise: .4, stare: true }); screen(S, { p: 0, off: true, notif: 'You have arrived.' }); }, cam: SCREEN, sfx: [[.05, 'buzz', .5]] },
    ] },
  { spk: 'mara', text: "Except I'd been home the whole time. The dot is right on top of me now. And it's still moving. Slowly. Behind the couch.", hold: 1.6, tail: .6,
    shots: [
      { set: 'apt', w: 1, act: (S) => { apt(S); mara(S, { expr: 'scared', raise: .4, stare: true }); screen(S, { p: 0, off: true }); }, cam: FACE, fx: { hum: .8 } },
      { set: 'apt', w: 1.1, act: (S, u) => { apt(S, { hallOff: u > .6 }); mara(S, { expr: 'scared', raise: .4, stare: true }); screen(S, { p: 0, off: true }); }, cam: BACKDOOR, fx: { hum: 1, glitch: [[.6, .3, .8]] }, sfx: [[.6, 'hit', .5]] },
      { set: 'apt', w: 1, act: (S) => { apt(S, { hallOff: true }); mara(S, { expr: 'shocked', raise: .4, stare: true, head: [0, -.05] }); screen(S, { p: 0, off: true }); }, cam: { p: [-.95, 1.55, 2.25], p2: [-.95, 1.56, 2.0], l: S => wp(S.c.mara.head, 0, .1, 0), fov: 42, ap: .004 }, fx: { glitch: [[.5, .35, 1.0]] }, sfx: [[.5, 'sting', .6]] },
    ] },
];
ep.end = { l1: 'I NEVER LEFT THE COUCH...', l3: 'SO WHAT CAME HOME?', cta: 'Follow for Part 2 ↓', dur: 4.0 };
ep.upload = {
  title: 'My location walked out the door without me… 😨 #shorts',
  description: "At 1 a.m. I opened the map on my phone. The blue dot, me, left my building and walked across town while I sat on my couch.\nI switched location off. The dot stayed. Then it turned around and came home… Part 2 coming.\n\n#r-shortz #glitchfiles #glitchinthematrix #creepy #scarystories #storytime #unexplained #paranormal #shorts",
  tags: 'r-shortz, glitchfiles, glitchinthematrix, creepy, scarystories, storytime, unexplained, paranormal, gps, animation, shorts, fyp',
};
export default ep;
