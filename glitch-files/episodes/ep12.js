// GLITCH FILES · EP 12 — "Mile 47"
// A "highway loop" story of the kind r/Glitch_in_the_Matrix is known for, retold in our own words; names, road and details are ours.
import * as THREE from 'three';
import { Char, box, cyl, mat, glow, canvasTex, redraw, rrect, seg, smooth, lerp, clamp, wp, rel, phone } from '../engine/lib.js';
import { buildHighway } from './ep3.js';

function signTex(c, w, h) {
  c.fillStyle = '#0f6b3a'; rrect(c, 0, 0, w, h, 18); c.fill();
  c.strokeStyle = '#f4f4f4'; c.lineWidth = 8; rrect(c, 10, 10, w - 20, h - 20, 12); c.stroke();
  c.fillStyle = '#f4f4f4'; c.textAlign = 'center'; c.font = '800 44px Inter'; c.fillText('MILE', w / 2, 92); c.font = '900 118px Inter'; c.fillText('47', w / 2, 220);
}
function gps(c, w, h) {
  c.fillStyle = '#e9eef0'; c.fillRect(0, 0, w, h);
  c.strokeStyle = '#cfd8dc'; c.lineWidth = 14; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(-20, 120 + i * 110); c.lineTo(w + 20, 60 + i * 120); c.stroke(); }
  c.strokeStyle = '#3d8bff'; c.lineWidth = 16; c.beginPath(); c.moveTo(w / 2, h - 170); c.lineTo(w / 2, 90); c.stroke();
  c.fillStyle = '#3d8bff'; c.beginPath(); c.moveTo(w / 2, h - 210); c.lineTo(w / 2 - 22, h - 160); c.lineTo(w / 2 + 22, h - 160); c.fill();
  c.fillStyle = '#1d6b3a'; rrect(c, 0, 0, w, 84, 0); c.fill(); c.fillStyle = '#fff'; c.font = '800 26px Inter'; c.textAlign = 'center'; c.fillText('Exit 47 · Hollins Rd', w / 2, 52);
  c.fillStyle = '#fff'; rrect(c, 0, h - 150, w, 150, 0); c.fill();
  c.fillStyle = '#d33'; c.font = '800 40px Inter'; c.fillText('3 hr 02 min', w / 2, h - 92);
  c.fillStyle = '#555'; c.font = '600 22px Inter'; c.fillText('driving time · 0 mi remaining', w / 2, h - 52);
}
function gauge(c, w, h) {
  c.fillStyle = '#05070a'; c.fillRect(0, 0, w, h);
  const dial = (cx, cy, r, a0, a1, k, lab, col) => {
    c.strokeStyle = '#3a4650'; c.lineWidth = 6; c.beginPath(); c.arc(cx, cy, r, a0, a1); c.stroke();
    const a = lerp(a0, a1, k); c.strokeStyle = col; c.lineWidth = 7; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(a) * r * .9, cy + Math.sin(a) * r * .9); c.stroke();
    c.fillStyle = '#cfd8dc'; c.font = '700 22px Inter'; c.textAlign = 'center'; c.fillText(lab, cx, cy + r * .55);
  };
  dial(150, 150, 110, Math.PI * .8, Math.PI * 2.2, .55, '65 mph', '#58d6ff');
  dial(380, 150, 80, Math.PI, Math.PI * 2, .75, 'FUEL', '#ffb84d');
  c.fillStyle = '#ffb84d'; c.font = '700 20px Inter'; c.fillText('E', 305, 170); c.fillText('F', 455, 170);
}

const ep = {
  key: 'ep12', brand: 'GLITCH FILES', tag: 'GLITCH FILES · EP 12', title: 'MILE 47', tint: [1.03, 1.0, .97],
  speakers: { leo: { name: 'LEO', role: 'NARRATION', hi: '#ffd27a' }, lady: { name: 'WOMAN', role: 'MILE 47', hi: '#ff5a5a', color: '#ff5a5a' } },
  init(E) {
    E.sets.road = buildHighway();
    const C = E.cast;
    C.leo = new Char({ name: 'leo', skin: '#c68a5e', hair: '#2a1a10', hairStyle: 'short', top: '#3f5f4a', pants: '#2b2f3a', beard: '#2a1a10' });
    const ladyO = { skin: '#ecc9a8', hair: '#c9c3b8', hairStyle: 'bun', top: '#6e5a72', coat: '#6e5a72', pants: '#3a3340', shoes: '#2a2026', blush: true };
    for (const k of ['lady', 'l1', 'l2', 'l3', 'l4']) C[k] = new Char({ name: k, ...ladyO });
    const P = E.props;
    const umb = () => { const g = new THREE.Group(); g.add(cyl(.018, 1.0, mat('#222'), 0, .2, 0, 6)); const cn = new THREE.Mesh(new THREE.ConeGeometry(.62, .32, 10), mat('#d81e26', { rough: .5 })); cn.position.y = .78; cn.castShadow = true; g.add(cn); E.scene.add(g); return g; };
    P.umbs = ['lady', 'l1', 'l2', 'l3', 'l4'].map(umb);
    const sT = canvasTex(256, 256, signTex);
    const sign = () => { const g = new THREE.Group(); g.add(box(.08, 1.6, .08, '#8a8f94', 0, .8, 0)); const pnl = new THREE.Mesh(new THREE.BoxGeometry(.62, .62, .04), [mat('#0f6b3a'), mat('#0f6b3a'), mat('#0f6b3a'), mat('#0f6b3a'), new THREE.MeshStandardMaterial({ map: sT, roughness: .6 }), mat('#0f6b3a')]); pnl.position.set(0, 1.75, 0); pnl.rotation.y = 0; g.add(pnl); E.scene.add(g); return g; };
    P.signs = Array.from({ length: 9 }, sign);
    P.gps = phone(gps); P.gps.userData.screen.material.emissiveIntensity = .32; E.scene.add(P.gps);
    const gT = canvasTex(512, 256, gauge);
    P.gauge = new THREE.Mesh(new THREE.PlaneGeometry(.5, .25), new THREE.MeshStandardMaterial({ map: gT, emissive: '#fff', emissiveMap: gT, emissiveIntensity: .9 })); E.scene.add(P.gauge);
  },
};

// ---------- staging ----------
const R = S => S.set.userData;
const SX = 5.0; // shoulder line for signs + the woman
const base = (S, o = {}) => {
  const U = R(S); U.carB.visible = false; U.carA.position.z = 4;
  S.c.leo.pose({ x: 2.35, y: .35 + U.carA.position.y, z: 4.3, ry: 0, sit: true, seatH: .45, scale: .86, t: S.t, armR: [-1.1, .1], armL: [-1.1, -.1], expr: 'neutral', ...(o.leo || {}) });
  S.p.signs.forEach(s => s.visible = false); S.p.umbs.forEach(u => u.visible = false);
  const g = S.p.gps; g.visible = true; g.position.set(1.95, 1.33, 4.86); g.rotation.set(-.15, Math.PI, 0);
  const ga = S.p.gauge; ga.visible = true; ga.position.set(2.35, 1.17, 4.725); ga.rotation.set(-.4, Math.PI, 0);
};
// the marker + the woman at road position z
const marker = (S, z, i = 0, o = {}) => { const s = S.p.signs[i]; s.visible = true; s.position.set(SX + .2, 0, z); s.rotation.y = Math.PI + .3; };
const woman = (S, z, k = 'lady', i = 0, o = {}) => {
  const ch = S.c[k]; ch.pose({ x: SX - .1, z: z - 1.3, ry: -Math.PI / 2 + .35, t: S.t, armR: [-1.5, .15], expr: 'neutral', noBlink: true, ...o });
  const u = S.p.umbs[i]; if (u.parent !== ch.handR) ch.hold(u); u.visible = true; u.position.set(0, .05, 0); u.rotation.set(Math.PI / 2 - .05, 0, 0);
};
const face = (dx, dz, dy = -.1, fov = 48) => ({ p: S => rel(S.c.leo.head, S.c.leo, dx, dy, dz), p2: S => rel(S.c.leo.head, S.c.leo, dx * .85, dy, dz - .08), l: S => wp(S.c.leo.head, 0, .16, 0), fov, ap: .004 });
const POV = { p: [2.3, 1.62, 4.45], p2: [2.3, 1.62, 4.5], l: [3.1, 1.15, 34], fov: 52, ap: .0008, focus: 20 };
const CHASE = { p: [-1.4, 1.5, 10], p2: [-1.0, 1.35, 8], l: [1.9, 1, 3], l2: [1.9, 1, 1], fov: 40, ap: .0015 };

ep.beats = [
  { spk: 'leo', text: 'Last night I drove past mile marker forty-seven three times. On a straight highway. Going one direction.', flag: 'ROUTE 9 WEST · 7:30 PM', hold: .2,
    shots: [
      { set: 'road', w: 1.2, amb: 'road', act: (S, u) => { base(S); marker(S, lerp(26, -8, u)); }, cam: CHASE, fx: { fadeIn: .5 } },
      { set: 'road', w: 1, act: (S) => { base(S, { leo: { expr: 'worried', head: [.35, 0] } }); }, cam: { p: [4.15, 1.5, 4.55], p2: [4.0, 1.5, 4.5], l: S => wp(S.c.leo.head, 0, .1, 0), fov: 34, ap: .004 }, sfx: [[.3, 'sting', .4]] },
    ] },
  { spk: 'leo', text: 'The first time, I only noticed her because of the umbrella. A woman standing on the shoulder, holding a bright red umbrella. Not a cloud in the sky.',
    shots: [
      { set: 'road', w: 1.3, act: (S, u) => { base(S); const z = lerp(48, 6, u); marker(S, z); woman(S, z); }, cam: POV },
      { set: 'road', w: 1.1, act: (S, u) => { base(S, { leo: { head: [.9, 0], expr: 'neutral' } }); const z = lerp(6.2, 5.2, u); marker(S, z - 3); woman(S, z); },
        cam: { p: [5.6, 1.8, 9.6], p2: [5.5, 1.75, 9.1], l: [4.1, 1.4, 4.3], fov: 50, ap: .0015 } },
    ] },
  { spk: 'leo', text: 'Ten minutes later, there she was again. Same marker, forty-seven. Same red umbrella. Same exact spot.', flag: '7:41 PM',
    shots: [
      { set: 'road', w: 1.2, act: (S, u) => { base(S); const z = lerp(48, 6, u); marker(S, z); woman(S, z); }, cam: POV, sfx: [[.1, 'drone', .4]] },
      { set: 'road', w: 1, act: (S) => { base(S, { leo: { expr: 'worried', head: [.7, 0] } }); }, cam: { p: [4.15, 1.5, 4.55], p2: [4.0, 1.5, 4.5], l: S => wp(S.c.leo.head, 0, .1, 0), fov: 34, ap: .004 } },
    ] },
  { spk: 'leo', text: 'I told myself it was a different woman. Different sign. Highways repeat. Then, as I passed, she raised her free hand and waved. Like she knew me.',
    shots: [
      { set: 'road', w: 1, act: (S, u) => { base(S, { leo: { expr: 'suspicious' } }); }, cam: { p: [1.9, 1.55, 5.95], p2: [1.9, 1.55, 5.8], l: [2.1, 1.25, 3.4], fov: 52, ap: .002 } },
      { set: 'road', w: 1.4, act: (S, u) => { base(S, { leo: { head: [1.0, 0], expr: 'scared' } }); const z = lerp(6.0, 5.2, u); marker(S, z - 3); woman(S, z, 'lady', 0, { armL: [-2.6 + Math.sin(S.t * 8) * .25, -.3], expr: 'happy' }); },
        cam: { p: [5.6, 1.8, 9.6], p2: [5.5, 1.75, 9.1], l: [4.1, 1.4, 4.3], fov: 50, ap: .0015 }, fx: { hum: .7 } },
    ] },
  { spk: 'leo', text: 'The third time, I slowed down and rolled my window down. I don\'t know why. I just needed to hear her say something.', flag: '7:49 PM',
    shots: [
      { set: 'road', w: 1, act: (S, u) => { base(S); const z = lerp(40, 9, smooth(u)); marker(S, z); woman(S, z); }, cam: POV, sfx: [[.2, 'brake', .4]] },
      { set: 'road', w: 1, act: (S) => { base(S, { leo: { head: [.9, 0], expr: 'worried' } }); marker(S, 5.6); woman(S, 5.6); },
        cam: { p: [6.6, 1.6, 2.0], p2: [6.3, 1.6, 2.3], l: [3.0, 1.4, 4.4], fov: 40, ap: .003 } },
    ] },
  { spk: 'lady', text: 'You keep missing the exit, honey.', hold: .5,
    shots: [
      { set: 'road', w: 1, act: (S) => { base(S, { leo: { head: [1.1, 0], expr: 'scared' } }); marker(S, 5.6); woman(S, 5.6, 'lady', 0, { expr: 'happy', head: [.25, .05] }); },
        cam: { p: S => rel(S.c.lady.head, S.c.lady, .3, -.25, 2.1), p2: S => rel(S.c.lady.head, S.c.lady, .2, -.2, 1.75), l: S => wp(S.c.lady.head, 0, .15, 0), fov: 36, ap: .004 }, fx: { glitch: [[.85, .12, .6]] }, sfx: [[.85, 'glitch', .5]] },
    ] },
  { spk: 'leo', text: 'I floored it. I looked at the GPS. It said I had been driving for three hours. The fuel gauge hadn\'t moved. And the sun was sitting exactly where it was when I left.',
    shots: [
      { set: 'road', w: .8, act: (S) => { base(S, { leo: { expr: 'scared', head: [0, .1] } }); }, cam: { ...CHASE, p: [-2.2, .6, 8], p2: [-1.6, .5, 6.5], fov: 44 }, sfx: [[.05, 'riser', .5]] },
      { set: 'road', w: 1, act: (S) => { base(S); }, cam: { p: [2.05, 1.42, 4.45], p2: [2.0, 1.4, 4.55], l: [1.95, 1.33, 4.86], fov: 36, ap: .008 } },
      { set: 'road', w: .9, act: (S) => { base(S); }, cam: { p: [2.23, 1.47, 4.36], p2: [2.23, 1.45, 4.42], l: [2.23, 1.17, 4.73], fov: 34, ap: .008 } },
      { set: 'road', w: 1, act: (S) => { base(S, { leo: { expr: 'worried', head: [-.2, -.15] } }); }, cam: { p: [3.8, 1.3, -2], p2: [3.7, 1.35, -1.6], l: [-20, 9, 120], fov: 46, ap: .0006, focus: 60 } },
    ] },
  { spk: 'leo', text: 'Then, up ahead, I saw the signs. Mile forty-seven. Mile forty-seven. Mile forty-seven. As far as I could see.',
    shots: [
      { set: 'road', w: 1.2, act: (S, u) => { base(S); for (let i = 0; i < 9; i++) marker(S, 14 + i * 9 - u * 6, i); }, cam: POV, fx: { hum: 1 }, sfx: [[0, 'drone', .6]] },
      { set: 'road', w: 1, act: (S) => { base(S, { leo: { expr: 'shocked', noBlink: true, head: [.65, 0] } }); }, cam: { p: [4.15, 1.5, 4.55], p2: [4.0, 1.5, 4.5], l: S => wp(S.c.leo.head, 0, .1, 0), fov: 34, ap: .004 } },
    ] },
  { spk: 'leo', text: 'And beside every single one of them... a red umbrella.', hold: 1.2, tail: .6,
    shots: [
      { set: 'road', w: 1.4, act: (S, u) => { base(S); const ks = ['lady', 'l1', 'l2', 'l3', 'l4']; for (let i = 0; i < 9; i++) { const z = 14 + i * 9 - u * 6; marker(S, z, i); if (i < 5) woman(S, z, ks[i], i, { head: [.6, 0] }); } },
        cam: { p: [1.9, 5.5, -1], p2: [1.9, 6.2, -2], l: [3.6, .5, 40], fov: 40, ap: .0006, focus: 30 }, fx: { hum: 1.3, glitch: [[.7, .15, .8]] }, sfx: [[.7, 'hit', .8]] },
      { set: 'road', w: .7, act: (S) => { base(S); woman(S, 8, 'lady', 0, { expr: 'happy', head: [.25, 0] }); marker(S, 8); },
        cam: { p: S => rel(S.c.lady.head, S.c.lady, 0, -.2, 1.7), p2: S => rel(S.c.lady.head, S.c.lady, 0, -.18, 1.35), l: S => wp(S.c.lady.head, 0, .15, 0), fov: 34, ap: .005 }, fx: { glitch: [[.45, .45, 1.2]] }, sfx: [[.45, 'sting', .8]] },
    ] },
];
ep.end = { l1: 'STUCK IN A LOOP...', l3: 'OR SOMEWHERE ELSE?', cta: 'Follow for Part 2 ↓', dur: 3.6 };
ep.upload = {
  title: 'I passed mile marker 47 three times… and the same woman was standing at it 🌂 #shorts',
  description: "Straight highway. One direction. Mile marker 47, three times in twenty minutes. 🛣️\nEvery time, the same woman on the shoulder with a red umbrella. No clouds. Third time I rolled the window down and she said: \"You keep missing the exit, honey.\"\nThe GPS said I'd been driving 3 hours. Part 2 coming. 🌂\n\n#r-shortz #glitchfiles #glitchinthematrix #creepy #scarystories #timeloop #highway #storytime #unexplained #animation #shorts #fyp",
  tags: 'r-shortz, glitchfiles, glitchinthematrix, creepy, scarystories, timeloop, highway, storytime, unexplained, animation, shorts, fyp',
};
export default ep;
