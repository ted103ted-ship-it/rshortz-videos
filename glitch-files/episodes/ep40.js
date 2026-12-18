// GLITCH FILES · EP 40 — "The Fourth Room"
// A "a door appeared in my apartment that was never there" story of the kind r/Glitch_in_the_Matrix is known for, retold in our own words; names, places and details are ours.
import * as THREE from 'three';
import { Char, box, cyl, mat, glow, canvasTex, redraw, smooth, lerp, wp, phone } from '../engine/lib.js';
import { buildApartment } from './ep19.js';

const H = 3.2, D = { z0: 1.7, z1: 2.7, h: 2.3 };

// ---------- inserts ----------
const planDraw = (c, w, h) => {
  c.fillStyle = '#1c3550'; c.fillRect(0, 0, w, h);
  c.strokeStyle = 'rgba(255,255,255,.08)'; c.lineWidth = 1; for (let x = 0; x < w; x += 24) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); } for (let y = 0; y < h; y += 24) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
  c.fillStyle = '#e8f0ff'; c.textAlign = 'center'; c.font = '900 40px Inter'; c.fillText('UNIT 4C', w / 2, 120); c.font = '700 24px Inter'; c.fillText('FLOOR PLAN · LEASE EXHIBIT A', w / 2, 160);
  c.strokeStyle = '#e8f0ff'; c.lineWidth = 7; c.strokeRect(70, 230, 400, 560);
  c.lineWidth = 4; c.beginPath(); c.moveTo(70, 470); c.lineTo(300, 470); c.moveTo(300, 230); c.lineTo(300, 470); c.moveTo(300, 600); c.lineTo(470, 600); c.moveTo(300, 470); c.lineTo(300, 520); c.stroke();
  c.font = '800 26px Inter'; c.fillText('KITCHEN', 185, 355); c.fillText('BATH', 385, 355); c.fillText('LIVING', 185, 640); c.fillText('BEDROOM', 385, 700);
  c.save(); c.translate(48, 510); c.rotate(-Math.PI / 2); c.fillStyle = '#ffb070'; c.font = '800 20px Inter'; c.fillText('SHARED WALL · UNIT 4B', 0, 0); c.restore();
  c.fillStyle = '#e8f0ff'; c.font = '700 26px Inter'; c.fillText('3 ROOMS  ·  NO OTHER ACCESS', w / 2, 860);
};
const photoDraw = (c, w, h) => {
  c.fillStyle = '#16120e'; c.fillRect(0, 0, w, h);
  c.fillStyle = '#efe6d4'; c.fillRect(50, 170, w - 100, 620);
  const x0 = 80, y0 = 200, W = w - 160, Hh = 480;
  const sky = c.createLinearGradient(0, y0, 0, y0 + 260); sky.addColorStop(0, '#5aa6e0'); sky.addColorStop(1, '#bfe2f4'); c.fillStyle = sky; c.fillRect(x0, y0, W, 260);
  c.fillStyle = '#2a7ab0'; c.fillRect(x0, y0 + 260, W, 70); c.fillStyle = '#e8d29a'; c.fillRect(x0, y0 + 330, W, Hh - 330);
  c.fillStyle = '#fff4c0'; c.beginPath(); c.arc(x0 + W - 70, y0 + 70, 34, 0, 7); c.fill();
  // him (owen's face, hair, yellow jacket)
  c.fillStyle = '#b8892a'; c.fillRect(150, 470, 110, 210); c.fillStyle = '#c99a78'; c.fillRect(160, 360, 90, 100); c.fillStyle = '#3a2616'; c.fillRect(156, 344, 98, 34);
  c.fillStyle = '#111'; c.fillRect(180, 400, 12, 14); c.fillRect(218, 400, 12, 14); c.fillRect(186, 436, 38, 6);
  // her
  c.fillStyle = '#c84a5a'; c.fillRect(280, 480, 100, 200); c.fillStyle = '#e8bc98'; c.fillRect(288, 380, 84, 94); c.fillStyle = '#1a1210'; c.fillRect(280, 362, 100, 30); c.fillRect(280, 380, 18, 110); c.fillRect(362, 380, 18, 110);
  c.fillStyle = '#111'; c.fillRect(308, 418, 11, 13); c.fillRect(342, 418, 11, 13); c.fillRect(314, 452, 32, 6);
  c.fillStyle = '#b8892a'; c.fillRect(250, 490, 50, 26); // his arm around her
  c.fillStyle = '#3a3026'; c.textAlign = 'center'; c.font = 'italic 700 34px Inter'; c.fillText('E + M  ·  summer', w / 2, 750);
};
const callDraw = (c, w, h) => {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#1a2430'); g.addColorStop(1, '#0a0d12'); c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.fillStyle = '#9aa6b4'; c.textAlign = 'center'; c.font = '600 28px Inter'; c.fillText('8:41', w / 2, 70); c.fillText('incoming call', w / 2, 250);
  c.fillStyle = '#3a4a5a'; c.beginPath(); c.arc(w / 2, 400, 90, 0, 7); c.fill(); c.fillStyle = '#e8f0f8'; c.font = '900 90px Inter'; c.fillText('M', w / 2, 432);
  c.font = '800 66px Inter'; c.fillText('Mom', w / 2, 580); c.fillStyle = '#9aa6b4'; c.font = '600 28px Inter'; c.fillText('mobile', w / 2, 625);
  c.fillStyle = '#d43a3a'; c.beginPath(); c.arc(150, 820, 52, 0, 7); c.fill(); c.fillStyle = '#2fb35a'; c.beginPath(); c.arc(w - 150, 820, 52, 0, 7); c.fill();
};
const DRAW = { plan: planDraw, photo: photoDraw, call: callDraw };
function buildInsert() {
  const g = new THREE.Group(); const t = canvasTex(540, 960, planDraw); g.userData.tex = t; g.userData.mode = 'plan';
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(.9, 1.6), new THREE.MeshBasicMaterial({ map: t })); scr.position.set(0, 100, 0); g.add(scr);
  g.add(new THREE.AmbientLight('#ffffff', 1)); return g;
}
const ins = mode => S => { const U = S.set.userData; if (U.mode !== mode) { U.mode = mode; redraw(U.tex, DRAW[mode]); } };
const INS = { p: [0, 100, 1.75], p2: [0, 99.97, 1.55], l: [0, 100, 0], l2: [0, 99.97, 0], fov: 56, ap: .0005 };
const ZOOM = (x, y, z = .95) => ({ p: [x, 100 + y, z], p2: [x, 100 + y, z - .12], l: [x, 100 + y, 0], fov: 56, ap: .0005 });

// ---------- the door and the room behind it ----------
function addRoom(apt, E) {
  const ud = apt.userData;
  // swap the solid left wall for one with a doorway
  const old = apt.children.filter(m => m.isMesh && Math.abs(m.position.x + 4) < .01 && m.geometry.parameters && m.geometry.parameters.depth > 6.9);
  const wm = old[0].material; for (const m of old) apt.remove(m);
  apt.add(box(.12, H, D.z0 + 3.5, wm, -4, H / 2, (D.z0 - 3.5) / 2)); apt.add(box(.12, H, 3.5 - D.z1, wm, -4, H / 2, (D.z1 + 3.5) / 2)); apt.add(box(.12, H - D.h, D.z1 - D.z0, wm, -4, (H + D.h) / 2, (D.z0 + D.z1) / 2));
  const trim = mat('#f2eee6', { rough: .6 });
  for (const z of [D.z0, D.z1]) apt.add(box(.16, D.h, .08, trim, -3.95, D.h / 2, z)); apt.add(box(.16, .08, D.z1 - D.z0 + .16, trim, -3.95, D.h, (D.z0 + D.z1) / 2));
  const door = ud.door4 = new THREE.Group(); door.position.set(-3.92, 0, D.z0); apt.add(door);
  door.add(box(.05, D.h - .04, D.z1 - D.z0 - .04, mat('#f6f3ec', { rough: .5 }), 0, D.h / 2, (D.z1 - D.z0) / 2));
  const knob = new THREE.Mesh(new THREE.SphereGeometry(.045, 10, 8), mat('#c9a64a', { metal: .85, rough: .25 })); knob.position.set(.06, 1.05, D.z1 - D.z0 - .14); door.add(knob);
  ud.setDoor4 = a => { door.rotation.y = -a * 1.75; };
  // the room
  const r = ud.room = new THREE.Group(); apt.add(r);
  const wall = mat('#c9b8a6', { rough: .9 });
  r.add(box(3.6, .1, 4.4, mat('#6a4e36', { rough: .6 }), -5.85, -.05, 1.7, { cast: false }));
  r.add(box(.12, H, 4.4, wall, -7.65, H / 2, 1.7)); r.add(box(3.6, H, .12, wall, -5.85, H / 2, -.5)); r.add(box(3.6, H, .12, wall, -5.85, H / 2, 3.9)); r.add(box(3.6, .1, 4.4, mat('#ece6da'), -5.85, H + .05, 1.7, { cast: false }));
  // bed (head against the far wall), blanket, pillows
  r.add(box(2.2, .45, 1.6, mat('#e8e2d6', { rough: 1 }), -6.5, .225, .9)); r.add(box(.1, .95, 1.6, mat('#5a3a26'), -7.55, .62, .9)); r.add(box(1.5, .12, 1.64, mat('#7a3a3a', { rough: 1 }), -6.15, .5, .9));
  for (const z of [.5, 1.3]) r.add(box(.4, .14, .6, mat('#f6f4ee', { rough: 1 }), -7.2, .52, z));
  // nightstand, lamp, photo frame
  r.add(box(.5, .55, .45, mat('#5a3a26'), -7.3, .275, 2.1)); r.add(cyl(.03, .3, mat('#3a3a3a'), -7.38, .7, 2.0, 8)); r.add(cyl(.12, .16, glow('#ffd8a0', .7), -7.38, .9, 2.0, 12));
  ud.frameTex = canvasTex(270, 480, photoDraw);
  const fr = new THREE.Group(); fr.position.set(-7.22, .7, 2.25); fr.rotation.set(0, Math.PI / 2 - .3, 0); r.add(fr);
  fr.add(box(.17, .26, .02, mat('#2a1a12'))); const ph = new THREE.Mesh(new THREE.PlaneGeometry(.14, .23), new THREE.MeshBasicMaterial({ map: ud.frameTex })); ph.position.z = .011; fr.add(ph); fr.add(box(.03, .2, .1, mat('#2a1a12'), 0, -.03, -.05));
  // chair with the yellow jacket draped over it
  const ch = new THREE.Group(); ch.position.set(-5.1, 0, 3.4); ch.rotation.y = Math.PI; r.add(ch); const cm = mat('#4a3020');
  ch.add(box(.5, .05, .5, cm, 0, .46, 0)); ch.add(box(.5, .55, .05, cm, 0, .75, .23)); for (const [x, z] of [[-.22, -.22], [.22, -.22], [-.22, .22], [.22, .22]]) ch.add(box(.04, .46, .04, cm, x, .23, z));
  const jm = mat('#b8892a', { rough: .9 }); ch.add(box(.56, .5, .1, jm, 0, .8, .3)); ch.add(box(.14, .55, .08, jm, -.24, .62, .3)); ch.add(box(.14, .55, .08, jm, .24, .62, .3)); ch.add(box(.5, .08, .3, jm, 0, 1.03, .22));
  // calendar on the side wall
  const calT = canvasTex(256, 320, (c, w, h) => { c.fillStyle = '#f4f0e6'; c.fillRect(0, 0, w, h); c.fillStyle = '#c8202a'; c.fillRect(0, 0, w, 64); c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = '900 34px Inter'; c.fillText('DECEMBER', w / 2, 46); c.fillStyle = '#333'; c.font = '700 18px Inter'; for (let i = 0; i < 31; i++) { const x = 22 + (i % 7) * 35, y = 100 + ((i / 7) | 0) * 42; c.fillText(String(i + 1), x + 8, y); if (i < 14) { c.strokeStyle = '#c8202a'; c.lineWidth = 3; c.beginPath(); c.moveTo(x - 4, y - 16); c.lineTo(x + 20, y + 4); c.stroke(); } } });
  const cal = new THREE.Mesh(new THREE.PlaneGeometry(.45, .56), new THREE.MeshStandardMaterial({ map: calT, roughness: .8 })); cal.position.set(-6.0, 1.7, 3.83); cal.rotation.y = Math.PI; r.add(cal);
  ud.roomLamp = new THREE.PointLight('#ffcf90', 2.0, 6, 1.6); ud.roomLamp.position.set(-6.8, 1.6, 1.9); r.add(ud.roomLamp);
  const fill = new THREE.PointLight('#ffe2c0', .8, 6, 1.6); fill.position.set(-5.4, 2.8, 2.2); r.add(fill);
}

const ep = {
  key: 'ep40', brand: 'GLITCH FILES', tag: 'GLITCH FILES · EP 40', title: 'THE FOURTH ROOM', tint: [1.02, 1.0, .98],
  speakers: {
    owen: { name: 'OWEN', role: 'NARRATION', hi: '#ffd070' },
    mom: { name: 'MOM', role: 'ON THE PHONE', hi: '#9ad0ff', color: '#9ad0ff' },
  },
  init(E) {
    const apt = buildApartment(); E.sets.apt = apt; E.sets.insert = buildInsert(); addRoom(apt, E);
    const C = E.cast;
    C.owen = new Char({ name: 'owen', skin: '#c99a78', hair: '#3a2616', hairStyle: 'short', top: '#2f5a6a', pants: '#3a3a40', shoes: '#2a2a2a' });
    E.props.phone = phone(callDraw); E.scene.add(E.props.phone);
  },
};

// ---------- staging ----------
const STAND = { x: -2.5, z: 2.2, ry: -Math.PI / 2 };
const apt = (S, o = {}) => { const u = S.set.userData; u.setDoor4(o.door || 0); if (u.setKitchen) u.setKitchen(true); };
const owen = (S, o = {}) => { const c = S.c.owen; c.pose({ ...STAND, t: S.t, expr: 'neutral', head: [0, .05], ...o }); const P = S.p.phone; P.visible = !!o.call && o.visible !== false;
  if (P.visible) { if (P.parent !== c.handR) c.hold(P); P.position.set(0, -.08, .05); P.rotation.set(0, -Math.PI / 2, 0); } };
const CALL = { x: -5.6, z: 1.4, ry: -.9, call: true, armR: [-2.6, -.5] };
const WIDE = { p: [1.3, 2.4, 3.2], p2: [1.0, 2.35, 3.15], l: [-3.8, 1.1, 1.8], fov: 54, ap: .001, focus: 5 };
const DOORCAM = { p: [-1.4, 1.6, .4], p2: [-1.6, 1.6, .55], l: [-3.95, 1.15, 2.2], fov: 54, ap: .003, focus: 2.5 };
const OFACE = { p: [-3.65, 1.75, 1.05], p2: [-3.6, 1.75, 1.15], l: S => wp(S.c.owen.head, 0, -.15, 0), fov: 60, ap: .004 };
const INROOM = { p: [-7.1, 1.85, 3.4], p2: [-7.0, 1.82, 3.3], l: [-4.0, 1.25, 2.2], fov: 54, ap: .002, focus: 3 };
const PHONE = { p: [-6.6, 1.75, 3.45], p2: [-6.55, 1.75, 3.35], l: S => wp(S.c.owen.head, 0, -.25, 0), fov: 54, ap: .004 };

ep.beats = [
  { spk: 'owen', text: "I've lived in apartment 4C for four years. I know every inch of it. Which is why, last Tuesday, I noticed the door.", flag: 'TUESDAY · 8:40 PM', hold: .3,
    shots: [
      { set: 'apt', w: 1.3, act: (S, u) => { apt(S); owen(S, { x: lerp(1.6, STAND.x, smooth(u)), z: lerp(2.8, STAND.z, smooth(u)), ry: lerp(-Math.PI * .7, STAND.ry, smooth(u)), walk: u < .92 ? S.t : null }); }, cam: WIDE, fx: { fadeIn: .6 }, sfx: [[.2, 'step', .2], [.45, 'step', .2], [.7, 'step', .2]] },
      { set: 'apt', w: 1, act: (S) => { apt(S); owen(S, { expr: 'suspicious' }); }, cam: OFACE },
    ] },
  { spk: 'owen', text: 'Plain. White. Brass knob. Right in my living room wall, between the lamp and the bookshelf. Like it had always been there.',
    shots: [
      { set: 'apt', w: 1, act: (S) => { apt(S); owen(S, { visible: false }); }, cam: DOORCAM, fx: { hum: .4 } },
      { set: 'apt', w: 1, act: (S) => { apt(S); owen(S, { visible: false }); }, cam: { p: [-2.7, 1.4, 2.3], p2: [-2.8, 1.38, 2.32], l: [-3.88, 1.05, 2.5], fov: 50, ap: .004, focus: 1 } },
      { set: 'apt', w: 1, act: (S) => { apt(S); owen(S, { expr: 'worried' }); }, cam: WIDE },
    ] },
  { spk: 'owen', text: "I pulled up my lease. Kitchen, bedroom, bathroom. That wall is shared with the neighbors. There's nothing behind it.",
    shots: [
      { set: 'insert', w: 1, act: ins('plan'), cam: INS },
      { set: 'insert', w: 1, act: ins('plan'), cam: ZOOM(-.3, -.05, .8), fx: { hum: .5 } },
    ] },
  { spk: 'owen', text: 'So I opened it.', hold: .8,
    shots: [
      { set: 'apt', w: 1, act: (S, u) => { apt(S, { door: smooth(Math.max(0, u - .25) * 1.4) }); owen(S, { x: -3.2, armR: u < .6 ? [-1.2, -.1] : [-.3, -.1] }); }, cam: { p: [-1.2, 2.0, -.4], p2: [-1.3, 2.0, -.25], l: [-3.9, 1.2, 2.2], fov: 50, ap: .003 }, fx: { hum: .7 }, sfx: [[.3, 'creak', .6]] },
    ] },
  { spk: 'owen', text: 'A bedroom. Bed made. Lamp on. And on the chair, my yellow jacket. The one I lost two years ago.',
    shots: [
      { set: 'apt', w: 1.2, act: (S) => { apt(S, { door: 1 }); owen(S, { visible: false }); }, cam: { p: [-3.3, 1.75, 2.3], p2: [-3.7, 1.72, 2.25], l: [-6.9, 1.0, 1.3], fov: 56, ap: .002, focus: 3 } },
      { set: 'apt', w: 1, act: (S) => { apt(S, { door: 1 }); owen(S, { x: -4.6, z: 2.3, expr: 'shocked' }); }, cam: INROOM },
      { set: 'apt', w: 1, act: (S) => { apt(S, { door: 1 }); owen(S, { visible: false }); }, cam: { p: [-4.6, 1.45, 2.3], p2: [-4.65, 1.4, 2.45], l: [-5.1, .85, 3.35], fov: 44, ap: .004, focus: 1.2 } },
    ] },
  { spk: 'owen', text: "On the nightstand there was a photo. Me, on a beach I've never been to, with my arm around a woman I've never met.",
    shots: [
      { set: 'apt', w: 1, act: (S) => { apt(S, { door: 1 }); owen(S, { visible: false }); }, cam: { p: [-6.3, 1.25, 2.5], p2: [-6.45, 1.2, 2.45], l: [-7.22, .72, 2.25], fov: 46, ap: .004, focus: 1.0 } },
      { set: 'insert', w: 1.2, act: ins('photo'), cam: INS, fx: { glitch: [[.4, .25, .6]] }, sfx: [[.4, 'sting', .4]] },
    ] },
  { spk: 'owen', text: 'Then my phone rang. It was my mom.', hold: .3,
    shots: [
      { set: 'insert', w: 1, act: ins('call'), cam: INS, sfx: [[.05, 'buzz', .5], [.45, 'buzz', .5]] },
    ] },
  { spk: 'mom', text: "Hi, sweetheart. Is Elliot home yet? He said he'd be back by nine.", hold: .3,
    shots: [
      { set: 'apt', w: 1, act: (S) => { apt(S, { door: 1 }); owen(S, { ...CALL, expr: 'worried' }); }, cam: PHONE, fx: { hum: .6 } },
    ] },
  { spk: 'owen', text: "I said, Mom, it's me. It's Owen. The line went quiet for a long time.", hold: .4,
    shots: [
      { set: 'apt', w: 1, act: (S) => { apt(S, { door: 1 }); owen(S, { ...CALL, expr: 'scared' }); }, cam: { p: [-6.9, 1.6, 2.6], p2: [-6.85, 1.62, 2.5], l: S => wp(S.c.owen.head, 0, -.05, 0), fov: 44, ap: .004 } },
    ] },
  { spk: 'mom', text: "I'm sorry. I don't know anyone named Owen.", hold: .6,
    shots: [
      { set: 'apt', w: 1, act: (S) => { apt(S, { door: 1 }); owen(S, { ...CALL, expr: 'shocked', noBlink: true }); }, cam: PHONE, fx: { hum: 1.0, glitch: [[.6, .2, .5]] } },
    ] },
  { spk: 'owen', text: "Then I heard keys in my front door. It opened. And a man's voice called out, honey, I'm home.", hold: 1.4, tail: .6,
    shots: [
      { set: 'apt', w: 1, act: (S) => { apt(S, { door: 1 }); owen(S, { x: -5.0, z: 1.9, ry: Math.PI / 2, armR: [-.4, -.1], head: [.2, 0], expr: 'scared', noBlink: true }); }, cam: INROOM, sfx: [[.1, 'clink', .5], [.4, 'doors', .4]] },
      { set: 'apt', w: 1.2, act: (S, u) => { apt(S, { door: 1 - smooth(Math.max(0, u - .35) * 1.6) }); owen(S, { visible: false }); }, cam: { p: [-1.2, 1.7, 1.2], p2: [-1.35, 1.7, 1.3], l: [-4.0, 1.2, 2.2], fov: 46, ap: .002 }, fx: { glitch: [[.75, .3, 1.0]] }, sfx: [[.4, 'creak', .5], [.75, 'hit', .8], [.75, 'sting', .6]] },
    ] },
];
ep.end = { l1: 'A DOOR THAT WAS NEVER THERE...', l3: 'OR A LIFE THAT WAS NEVER MINE?', cta: 'Follow for Part 2 ↓', dur: 4.0 };
ep.upload = {
  title: 'A door appeared in my apartment… behind it was a room with MY stuff 🚪 #shorts',
  description: "Four years in the same apartment, and one night there was a door in my living room wall that had never been there.\nBehind it: a bedroom with my lost jacket on the chair and a photo of me with a woman I have never met.\nThen my mom called asking for someone named Elliot. Part 2 coming.\n\n#r-shortz #glitchfiles #glitchinthematrix #creepy #scarystories #apartment #storytime #unexplained #parallelworld #shorts",
  tags: 'r-shortz, glitchfiles, glitchinthematrix, creepy, scarystories, apartment, storytime, unexplained, parallel world, animation, shorts, fyp',
};
export default ep;
