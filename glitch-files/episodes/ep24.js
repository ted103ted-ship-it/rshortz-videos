// GLITCH FILES · EP 24 — "Floor 13"
// An "the elevator went to a floor that doesn't exist" story of the kind r/Glitch_in_the_Matrix is known for, retold in our own words; names, building and details are ours.
import * as THREE from 'three';
import { Char, box, mat, glow, canvasTex, redraw, speckle, seg, smooth, lerp, wp } from '../engine/lib.js';

// ---------- elevator cab + office floor ----------
// cab: x -1.3..1.3, z -1.3..1.3, y 0..3.4, doors in the front wall (z=1.3) x -.8...8, up to y 2.8.
// office floor beyond the doors: z 1.34..16, x -7..7, centre aisle along x=0, cubicle rows at z 3, 6, 9, 12.
const ROWS = [3, 6, 9, 12];
function screenDraw(c, w, h) {
  c.fillStyle = '#0c1410'; c.fillRect(0, 0, w, h);
  // CCTV view of the cab: back wall, side walls, floor
  c.fillStyle = '#56605a'; c.fillRect(w * .28, h * .18, w * .44, h * .5);
  c.fillStyle = '#3e4842'; c.beginPath(); c.moveTo(0, 0); c.lineTo(w * .28, h * .18); c.lineTo(w * .28, h * .68); c.lineTo(0, h); c.fill();
  c.beginPath(); c.moveTo(w, 0); c.lineTo(w * .72, h * .18); c.lineTo(w * .72, h * .68); c.lineTo(w, h); c.fill();
  c.fillStyle = '#2a302c'; c.beginPath(); c.moveTo(0, h); c.lineTo(w * .28, h * .68); c.lineTo(w * .72, h * .68); c.lineTo(w, h); c.fill();
  // her, small, from above
  c.fillStyle = '#3a5a8a'; c.fillRect(w * .44, h * .48, w * .12, h * .3);
  c.fillStyle = '#b07a52'; c.fillRect(w * .46, h * .36, w * .08, h * .12);
  c.fillStyle = '#141010'; c.fillRect(w * .455, h * .33, w * .09, h * .05);
  // scanlines + overlay
  c.fillStyle = 'rgba(160,255,190,.08)'; for (let y = 0; y < h; y += 4) c.fillRect(0, y, w, 1);
  c.fillStyle = '#d8ffe0'; c.font = '700 22px Inter'; c.fillText('CAM 2 · ELEV', 14, 30);
  c.fillStyle = '#ff3b3b'; c.beginPath(); c.arc(w - 26, 22, 8, 0, Math.PI * 2); c.fill();
}
function panelDraw(top) {
  return (c, w, h) => {
    c.fillStyle = '#8e969c'; c.fillRect(0, 0, w, h); c.strokeStyle = '#5a6066'; c.lineWidth = 6; c.strokeRect(3, 3, w - 6, h - 6);
    const btn = (label, x, y) => { c.fillStyle = '#d8dcdf'; c.beginPath(); c.arc(x, y, 30, 0, Math.PI * 2); c.fill(); c.strokeStyle = '#4a4f54'; c.lineWidth = 3; c.stroke(); c.fillStyle = '#1a1d20'; c.font = '800 30px Inter'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(label, x, y + 1); };
    btn('L', w / 2, h - 70);
    for (let n = 1; n <= top; n++) { const r = Math.ceil(n / 2) - 1, col = (n - 1) % 2; btn(String(n), w / 2 + (col ? 45 : -45), h - 150 - r * 80); }
    c.fillStyle = '#1a1d20'; c.font = '600 18px Inter'; c.textAlign = 'center'; c.fillText('KESTREL HOUSE', w / 2, 40);
  };
}
export function buildElevator() {
  const g = new THREE.Group(), ud = g.userData, H = 3.4;
  const steel = mat('#a9b0b4', { metal: .7, rough: .35 }), steelD = mat('#7e868b', { metal: .7, rough: .4 });
  // cab
  g.add(box(2.6, .06, 2.6, mat('#3a3a3e', { rough: .8 }), 0, -.03, 0));
  g.add(box(.08, H, 2.6, steel, -1.3, H / 2, 0)); g.add(box(.08, H, 2.6, steel, 1.3, H / 2, 0)); g.add(box(2.6, H, .08, steel, 0, H / 2, -1.3));
  g.add(box(2.6, .06, 2.6, mat('#d8d8d4'), 0, H, 0));
  ud.cabGlow = box(1.6, .03, 1.6, glow('#f4f6ff', 1.2), 0, H - .03, 0, { cast: false }); g.add(ud.cabGlow);
  for (const x of [-1.24, 1.24]) g.add(box(.05, .05, 2.2, steelD, x, 1.05, 0));
  g.add(box(2.2, .05, .05, steelD, 0, 1.05, -1.24));
  // front wall with door opening
  g.add(box(.5, H, .08, steel, -1.05, H / 2, 1.3)); g.add(box(.5, H, .08, steel, 1.05, H / 2, 1.3)); g.add(box(1.6, H - 2.8, .08, steel, 0, 2.8 + (H - 2.8) / 2, 1.3));
  const doorM = mat('#5e666b', { metal: .6, rough: .45 }); ud.doorL = box(.82, 2.8, .05, doorM, -.4, 1.4, 1.25); ud.doorR = box(.82, 2.8, .05, doorM, .4, 1.4, 1.25); g.add(ud.doorL); g.add(ud.doorR);
  ud.setDoors = k => { ud.doorL.position.x = -.4 - k * .8; ud.doorR.position.x = .4 + k * .8; };
  // floor display above the doors (inside)
  ud.dispTex = canvasTex(256, 128, (c, w, h) => {}); ud.floorShown = null;
  const disp = new THREE.Mesh(new THREE.PlaneGeometry(.55, .28), new THREE.MeshStandardMaterial({ map: ud.dispTex, emissive: '#fff', emissiveMap: ud.dispTex, emissiveIntensity: 1.1 })); disp.position.set(0, 3.08, 1.25); disp.rotation.y = Math.PI; g.add(disp);
  ud.setFloor = n => { if (ud.floorShown === n) return; ud.floorShown = n; redraw(ud.dispTex, (c, w, h) => { c.fillStyle = '#120404'; c.fillRect(0, 0, w, h); c.fillStyle = '#ff3a2a'; c.shadowColor = '#ff3a2a'; c.shadowBlur = 16; c.font = '800 92px Inter'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(String(n), w / 2, h / 2 + 4); }); };
  // button panel on the right wall near the doors
  ud.panelTex = canvasTex(256, 640, panelDraw(8)); ud.panelTop = 8;
  const pan = new THREE.Mesh(new THREE.PlaneGeometry(.36, .9), new THREE.MeshStandardMaterial({ map: ud.panelTex, emissive: '#fff', emissiveMap: ud.panelTex, emissiveIntensity: .25, metalness: .3, roughness: .5 })); pan.position.set(1.255, 1.45, .75); pan.rotation.y = -Math.PI / 2; g.add(pan);
  ud.setPanel = top => { if (ud.panelTop === top) return; ud.panelTop = top; redraw(ud.panelTex, panelDraw(top)); };
  ud.cabLight = new THREE.PointLight('#eef2ff', 2.0, 6, 1.6); ud.cabLight.position.set(0, 3.0, -.7); g.add(ud.cabLight);

  // office floor
  const off = ud.office = new THREE.Group(); g.add(off);
  const carpet = canvasTex(256, 256, speckle('#4a5058', ['#40464e', '#555b63'], 1400, 4), { repeat: [6, 6] });
  off.add(box(14, .06, 14.7, mat('#fff', { map: carpet, rough: 1, unique: true }), 0, -.03, 8.7, { cast: false }));
  off.add(box(14, .06, 14.7, mat('#d6d6d0'), 0, H, 8.7, { cast: false }));
  const wallM = mat('#c8ccc4', { rough: .9 });
  off.add(box(.1, H, 14.7, wallM, -7, H / 2, 8.7)); off.add(box(.1, H, 14.7, wallM, 7, H / 2, 8.7)); off.add(box(14, H, .1, wallM, 0, H / 2, 16));
  off.add(box(5.7, H, .1, wallM, -4.15, H / 2, 1.36)); off.add(box(5.7, H, .1, wallM, 4.15, H / 2, 1.36)); off.add(box(2.6, H - 2.8, .1, wallM, 0, 3.1, 1.36));
  ud.strips = []; for (const z of [3, 6, 9, 12, 15]) for (const x of [-3.5, 0, 3.5]) { const s = box(1.6, .03, .5, glow('#f2f6ff', .9), x, H - .03, z, { cast: false }); off.add(s); ud.strips.push(s); }
  const deskM = mat('#d8d2c4', { rough: .6 }), partM = mat('#6a7680', { rough: 1 }), chairM = mat('#2a2c30', { rough: .7 });
  const scrTex = ud.scrTex = canvasTex(320, 200, screenDraw);
  ud.screens = [];
  for (const z of ROWS) for (const s of [-1, 1]) {
    off.add(box(.8, 1.0, 2.2, deskM, s * 2.95, .5, z));
    off.add(box(3.6, 1.55, .08, partM, s * 3.2, .78, z - 1.45)); off.add(box(.08, 1.55, 2.9, partM, s * 3.4 + s * .02, .78, z));
    off.add(box(.55, .1, .55, chairM, s * 2.0, .5, z)); off.add(box(.08, .7, .5, chairM, s * 1.72, .9, z));
    const mon = new THREE.Group(); mon.position.set(s * 3.05, 1.45, z); mon.rotation.y = -s * Math.PI / 2; off.add(mon);
    mon.add(box(.95, .62, .05, mat('#16181a'), 0, 0, -.03)); mon.add(box(.08, .45, .08, mat('#16181a'), 0, -.4, -.06));
    const scr = new THREE.Mesh(new THREE.PlaneGeometry(.88, .55), new THREE.MeshStandardMaterial({ map: scrTex, emissive: '#fff', emissiveMap: scrTex, emissiveIntensity: .9 })); scr.position.z = .005; mon.add(scr); ud.screens.push(scr);
  }
  // her desk (left, last row): jacket on the chair, mug, framed photo
  ud.herDesk = new THREE.Group(); off.add(ud.herDesk);
  ud.herDesk.add(box(.12, .75, .5, mat('#3a5a8a', { rough: .9 }), -1.68, .95, 12));
  ud.herDesk.add(box(.14, .16, .14, mat('#e0a040', { rough: .4 }), -2.75, 1.08, 11.4));
  const ph = canvasTex(64, 80, (c, w, h) => { c.fillStyle = '#e8dcc0'; c.fillRect(0, 0, w, h); c.fillStyle = '#7ab0d0'; c.fillRect(6, 6, w - 12, h * .5); c.fillStyle = '#b07a52'; c.fillRect(24, 30, 16, 16); c.fillStyle = '#3a5a8a'; c.fillRect(20, 46, 24, 28); });
  const frame = new THREE.Mesh(new THREE.BoxGeometry(.04, .3, .24), [mat('#3a2a1a'), new THREE.MeshStandardMaterial({ map: ph }), mat('#3a2a1a'), mat('#3a2a1a'), mat('#3a2a1a'), mat('#3a2a1a')]); frame.position.set(-3.0, 1.15, 12.55); frame.rotation.z = -.12; ud.herDesk.add(frame);
  ud.deskLight = new THREE.PointLight('#ffe8c0', 1.8, 4, 1.6); ud.deskLight.position.set(-2.3, 2.4, 12); off.add(ud.deskLight);
  ud.offLights = []; for (const z of [3.5, 8, 12.5]) { const p = new THREE.PointLight('#eef4ff', 3, 9, 1.5); p.position.set(0, 3.0, z); off.add(p); ud.offLights.push(p); }
  ud.hemi = new THREE.HemisphereLight('#eef2ff', '#4a4a50', .7); g.add(ud.hemi);
  // modes: 'night8' = her real floor after hours (dim, empty); 'f13' = the floor that shouldn't exist; 'closed' = doors shut, office unseen
  ud.setOffice = m => {
    const on = m === 'f13'; off.visible = m !== 'closed';
    ud.strips.forEach((s, i) => { s.material.emissiveIntensity = on ? .9 : (i % 5 === 1 ? .5 : 0); });
    ud.offLights.forEach((p, i) => p.intensity = on ? 3 : (i === 0 ? .9 : 0));
    ud.screens.forEach(s => { s.material.emissiveIntensity = on ? .9 : 0; s.material.color.set(on ? '#fff' : '#111'); });
    ud.herDesk.visible = on; ud.deskLight.intensity = on ? 1.8 : 0; ud.hemi.intensity = on ? .7 : .35;
  };
  ud.update = t => { if (ud.office.visible && ud.strips[7]) ud.strips[7].visible = Math.sin(t * 19) + Math.sin(t * 6.1) > -.9; };
  return g;
}

const ep = {
  key: 'ep24', brand: 'GLITCH FILES', tag: 'GLITCH FILES · EP 24', title: 'FLOOR 13', tint: [1.0, 1.02, 1.0],
  speakers: { priya: { name: 'PRIYA', role: 'NARRATION', hi: '#9fc8ff' }, ray: { name: '???', role: 'FLOOR 13', hi: '#b8ff9a', color: '#b8ff9a' } },
  init(E) {
    E.sets.elev = buildElevator();
    const C = E.cast;
    C.priya = new Char({ name: 'priya', skin: '#b07a52', hair: '#141010', hairStyle: 'bun', top: '#3a5a8a', coat: '#3a5a8a', pants: '#2a2e3a', shoes: '#1a1a1a' });
    C.ray = new Char({ name: 'ray', skin: '#e8c4a4', hair: '#7a7a7a', hairStyle: 'short', top: '#e8e8e0', pants: '#3a3a44', shoes: '#1a1a1a', glasses: true });
    const looks = [
      { skin: '#efcfb0', hair: '#c9a060', hairStyle: 'ponytail', top: '#8a9aaa', pants: '#2a2e3a' },
      { skin: '#7a4a30', hair: '#141010', hairStyle: 'short', top: '#e0e0d8', pants: '#4a4a52' },
      { skin: '#e2b08c', hair: '#8a8a8a', hairStyle: 'bald', top: '#6a6a7a', pants: '#3a3a3a', glasses: true },
      { skin: '#d9a27a', hair: '#3a2010', hairStyle: 'bun', top: '#c8c0b0', pants: '#5a5a5a' },
      { skin: '#a8714c', hair: '#1a1410', hairStyle: 'curly', top: '#5a6a7a', pants: '#22232b' },
      { skin: '#f0d0b8', hair: '#5a3a22', hairStyle: 'short', top: '#d8d8d0', pants: '#33333a' },
    ];
    looks.forEach((o, i) => { C['w' + i] = new Char({ name: 'w' + i, ...o }); });
  },
};

// ---------- staging ----------
const U = S => S.set.userData;
const SEATS = [[-1, 3], [1, 6], [-1, 6], [1, 9], [-1, 9], [1, 12]];   // w0..w5 ; ray sits at [1, 3] ; [-1, 12] is "her" desk
const IN = { x: 0, z: -.7, ry: 0 };                                   // priya inside the cab, facing the doors
const cab = (S, o = {}) => {
  const d = U(S); d.setDoors(o.doors ?? 0); d.setFloor(o.floor ?? 8); d.setPanel(o.top ?? 8); d.setOffice(o.office ?? 'closed');
  d.cabLight.intensity = o.cabL ?? 2.2;
  const on = (o.office ?? 'closed') === 'f13';
  SEATS.forEach(([s, z], i) => S.c['w' + i].pose({ visible: on, x: s * 2.0, z, ry: s * Math.PI / 2, sit: true, seatH: .55, t: S.t + i, armL: [-1.25, .12], armR: [-1.25, -.12], head: [s * 1.35 * (o.turn ?? 0), -.05], expr: 'blank', noBlink: true }));
  if (!o.rayFree) S.c.ray.pose({ visible: on, x: 2.0, z: 3, ry: Math.PI / 2, sit: true, seatH: .55, t: S.t, armL: [-1.25, .12], armR: [-1.25, -.12], head: [1.35 * (o.turn ?? 0), -.05], expr: 'blank', noBlink: true });
};
const priya = (S, o = {}) => S.c.priya.pose({ ...IN, t: S.t, expr: 'neutral', ...o });
const RAY = { x: 1.0, z: 2.7, ry: -2.8 };
const faceP = (o = {}) => ({ p: o.p ?? [.55, 2.05, 1.17], p2: o.p2 ?? [.5, 2.03, 1.1], l: S => wp(S.c.priya.head, 0, o.dy ?? -.15, 0), fov: o.fov ?? 58, ap: .004 });

ep.beats = [
  { spk: 'priya', text: 'I work late on the eighth floor of an old office building. Eight floors. One elevator. I have ridden it home a thousand times.', flag: 'TUESDAY · 11:48 PM', hold: .2,
    shots: [
      { set: 'elev', w: 1.3, act: (S, u) => { cab(S, { doors: 1, office: 'night8' }); const k = smooth(seg(u, 0, .7)); priya(S, { z: lerp(3.4, -.7, k), ry: u < .72 ? Math.PI : lerp(Math.PI, Math.PI * 2, smooth(seg(u, .72, .95))), walk: u < .7 ? S.t : null }); }, cam: { p: [.9, 2.4, 6.2], p2: [.7, 2.3, 5.4], l: [0, 1.4, .3], fov: 46, ap: .0015 }, fx: { fadeIn: .5 }, sfx: [[.3, 'step', .2], [.8, 'step', .2], [1.3, 'step', .2], [1.8, 'step', .2]] },
      { set: 'elev', w: 1, act: (S) => { cab(S, { doors: 1, office: 'night8' }); priya(S, { head: [-.4, 0], expr: 'neutral' }); }, cam: { p: [-1.05, 2.2, 1.15], p2: [-.95, 2.18, 1.1], l: [.3, 1.4, -.6], fov: 60, ap: .0015 } },
    ] },
  { spk: 'priya', text: 'Last night, I pressed L. The doors closed. And the elevator started going up.',
    shots: [
      { set: 'elev', w: 1, act: (S) => { cab(S, { doors: 1, office: 'night8' }); priya(S, { x: .45, z: .05, ry: .6, armR: [-1.3, -.2], head: [.3, .1] }); }, cam: { p: [.15, 1.75, -.05], p2: [.25, 1.7, .05], l: [1.26, 1.3, .78], fov: 42, ap: .003 }, sfx: [[.5, 'tick', .5]] },
      { set: 'elev', w: 1.1, act: (S, u) => { cab(S, { doors: 1 - smooth(seg(u, .05, .55)), office: u < .55 ? 'night8' : 'closed' }); priya(S, {}); }, cam: { p: [-.7, 2.0, -1.05], p2: [-.6, 2.05, -1.0], l: [0, 2.2, 1.3], fov: 56, ap: .0015 }, sfx: [[.1, 'doors', .5]] },
      { set: 'elev', w: 1, act: (S, u) => { cab(S, { floor: 9 }); priya(S, { head: [0, -.25 * smooth(seg(u, .3, .7))], expr: 'suspicious' }); }, cam: faceP(), fx: { hum: .3 } },
    ] },
  { spk: 'priya', text: 'Nine. Ten. Eleven. Twelve. The building only has eight floors. It stopped on thirteen.',
    shots: [
      { set: 'elev', w: 1.4, act: (S, u) => { cab(S, { floor: 9 + Math.min(4, Math.floor(u * 5.2)) }); priya(S, { head: [0, -.3], expr: 'worried' }); }, cam: { p: [0, 2.55, .25], p2: [0, 2.6, .35], l: [0, 3.18, 1.25], fov: 32, ap: .002 }, sfx: [[.1, 'tick', .4], [.7, 'tick', .4], [1.3, 'tick', .4], [1.9, 'tick', .4], [2.6, 'bell', .5]] },
      { set: 'elev', w: 1, act: (S) => { cab(S, { floor: 13 }); priya(S, { head: [0, -.3], expr: 'scared', noBlink: true }); }, cam: faceP({ dy: -.05 }), fx: { hum: .6 } },
    ] },
  { spk: 'priya', text: 'The doors opened onto an office. Same carpet. Same cubicles. Same buzzing lights. And everyone was still at their desks. At midnight.',
    shots: [
      { set: 'elev', w: 1.2, act: (S, u) => { cab(S, { floor: 13, doors: smooth(seg(u, .05, .5)), office: 'f13' }); priya(S, { expr: 'scared' }); }, cam: { p: [-.6, 2.55, -1.2], p2: [-.5, 2.45, -1.15], l: [0, 1.3, 7], fov: 56, ap: .0012 }, sfx: [[.1, 'doors', .5]] },
      { set: 'elev', w: 1.2, act: (S) => { cab(S, { floor: 13, doors: 1, office: 'f13' }); priya(S, { expr: 'scared' }); }, cam: { p: [-.5, 2.6, 4.2], p2: [-.3, 2.5, 5.6], l: [0, 1.2, 13], fov: 52, ap: .001 } },
    ] },
  { spk: 'priya', text: 'Nobody was typing. They were all just staring at their screens. And every screen showed the same thing. The inside of this elevator. Me.',
    shots: [
      { set: 'elev', w: 1, act: (S) => { cab(S, { floor: 13, doors: 1, office: 'f13' }); priya(S, { expr: 'scared' }); }, cam: { p: [1.1, 2.15, 7.4], p2: [1.25, 2.1, 7.2], l: [2.9, 1.45, 6.0], fov: 42, ap: .003 } },
      { set: 'elev', w: 1, act: (S) => { cab(S, { floor: 13, doors: 1, office: 'f13' }); priya(S, { expr: 'scared' }); }, cam: { p: [2.25, 1.5, 6.0], p2: [2.4, 1.48, 6.0], l: [3.05, 1.45, 6.0], fov: 40, ap: .002 }, fx: { hum: .5 } },
      { set: 'elev', w: 1, act: (S) => { cab(S, { floor: 13, doors: 1, office: 'f13' }); priya(S, { expr: 'shocked', noBlink: true }); }, cam: { p: [.4, 2.0, 3.6], p2: [.3, 1.98, 3.2], l: S => wp(S.c.priya.head, 0, -.2, 0), fov: 44, ap: .004 } },
    ] },
  { spk: 'priya', text: 'Then the man in the closest cubicle stood up, turned around, and smiled at me. Like he had been expecting me.',
    shots: [
      { set: 'elev', w: 1.3, act: (S, u) => { cab(S, { floor: 13, doors: 1, office: 'f13', rayFree: true }); priya(S, { expr: 'shocked' }); const a = smooth(seg(u, 0, .3)), b = smooth(seg(u, .3, .85));
        S.c.ray.pose({ x: lerp(2.0, RAY.x, b), z: lerp(3, RAY.z, b), ry: lerp(Math.PI / 2, RAY.ry, a), sit: a < .5, seatH: .55, walk: b > 0 && b < 1 ? S.t : null, t: S.t, expr: 'neutral' }); },
        cam: { p: [-1.2, 2.1, 5.4], p2: [-1.0, 2.05, 5.1], l: [1.4, 1.5, 2.9], fov: 50, ap: .002 } },
      { set: 'elev', w: 1, act: (S) => { cab(S, { floor: 13, doors: 1, office: 'f13', rayFree: true }); priya(S, { expr: 'shocked' }); S.c.ray.pose({ ...RAY, t: S.t, expr: 'happy', noBlink: true }); }, cam: { p: [.15, 2.1, 1.05], p2: [.2, 2.08, 1.15], l: S => wp(S.c.ray.head, 0, -.1, 0), fov: 46, ap: .004 }, fx: { hum: .7 } },
    ] },
  { spk: 'ray', text: "You're early, Priya. Your desk is ready.",
    shots: [
      { set: 'elev', w: 1, act: (S) => { cab(S, { floor: 13, doors: 1, office: 'f13', rayFree: true }); priya(S, { expr: 'shocked', noBlink: true }); S.c.ray.pose({ ...RAY, t: S.t, expr: 'happy', noBlink: true, head: [0, .05] }); }, cam: { p: [-.35, 2.05, .75], p2: [-.3, 2.04, .85], l: S => wp(S.c.ray.head, 0, -.25, 0), fov: 48, ap: .004 }, fx: { hum: .8 } },
    ] },
  { spk: 'priya', text: 'He pointed down the aisle. At the very end, there was an empty desk. My jacket on the chair. My mug. My photo, in a frame.',
    shots: [
      { set: 'elev', w: 1, act: (S, u) => { cab(S, { floor: 13, doors: 1, office: 'f13', rayFree: true }); priya(S, { expr: 'shocked' }); S.c.ray.pose({ ...RAY, ry: RAY.ry + 1.1 * smooth(seg(u, 0, .4)), armR: [-1.55 * smooth(seg(u, .1, .5)), -.1], t: S.t, expr: 'happy' }); }, cam: { p: [-.6, 2.2, .5], p2: [-.55, 2.18, .55], l: [1.2, 1.6, 4.0], fov: 52, ap: .002 } },
      { set: 'elev', w: 1.3, act: (S) => { cab(S, { floor: 13, doors: 1, office: 'f13', rayFree: true }); S.c.ray.pose({ ...RAY, ry: RAY.ry + 1.1, armR: [-1.55, -.1], t: S.t, expr: 'happy' }); priya(S, {}); }, cam: { p: [-.2, 2.3, 6.5], p2: [-.6, 1.9, 9.4], l: [-2.6, 1.15, 12.1], fov: 44, ap: .003 } },
      { set: 'elev', w: 1, act: (S) => { cab(S, { floor: 13, doors: 1, office: 'f13', rayFree: true }); S.c.ray.pose({ ...RAY, ry: RAY.ry + 1.1, armR: [-1.55, -.1], t: S.t, expr: 'happy' }); priya(S, { expr: 'scared', noBlink: true }); }, cam: faceP({ p: [.45, 2.05, 1.17], p2: [.4, 2.03, 1.1] }), fx: { hum: .9 } },
    ] },
  { spk: 'priya', text: 'I hit the close button until my thumb hurt. And as the doors finally slid shut, every person on that floor turned their head to watch me go.',
    shots: [
      { set: 'elev', w: 1.1, act: (S) => { cab(S, { floor: 13, doors: 1, office: 'f13', rayFree: true }); S.c.ray.pose({ ...RAY, t: S.t, expr: 'happy' }); priya(S, { x: .45, z: .05, ry: Math.PI / 2 - .5, armR: [-1.35 + Math.abs(Math.sin(S.lt * 9)) * .15, -.1], expr: 'scared', noBlink: true }); }, cam: { p: [-.95, 2.1, .25], p2: [-.9, 2.08, .3], l: [1.1, 1.4, .8], fov: 54, ap: .002 }, sfx: [[.2, 'tick', .5], [.55, 'tick', .5], [.9, 'tick', .5], [1.25, 'tick', .5], [1.6, 'tick', .5], [1.95, 'tick', .5]] },
      { set: 'elev', w: 1.4, act: (S, u) => { const k = smooth(seg(u, .15, .6)); cab(S, { floor: 13, doors: 1 - smooth(seg(u, .35, 1)), office: 'f13', turn: k, rayFree: true }); S.c.ray.pose({ ...RAY, t: S.t, expr: 'happy', noBlink: true }); priya(S, { expr: 'scared', noBlink: true }); }, cam: { p: [-.55, 2.5, -1.2], p2: [-.5, 2.45, -1.15], l: [0, 1.3, 6.5], fov: 54, ap: .001 }, fx: { hum: 1.1 }, sfx: [[1.2, 'doors', .5]] },
    ] },
  { spk: 'priya', text: 'The next morning, my badge would not open the eighth floor. And the elevator buttons only go up to seven.', flag: 'WEDNESDAY · 8:55 AM',
    shots: [
      { set: 'elev', w: 1.1, act: (S) => { cab(S, { floor: 1, top: 7, cabL: 2.6 }); priya(S, { x: .45, z: .05, ry: .6, armR: [-1.3, -.2], head: [.3, .1], expr: 'worried' }); }, cam: { p: [.15, 1.75, -.05], p2: [.2, 1.72, .02], l: [1.26, 1.3, .78], fov: 42, ap: .003 } },
      { set: 'elev', w: 1, act: (S) => { cab(S, { floor: 1, top: 7, cabL: 2.6 }); priya(S, { ry: -.3, head: [.2, .05], expr: 'shocked', noBlink: true }); }, cam: faceP({ p: [-.45, 2.1, 1.17], p2: [-.4, 2.08, 1.1] }), fx: { hum: 1.2, glitch: [[1.6, .35, 1.0]] }, sfx: [[1.6, 'sting', .6]] },
    ] },
];
ep.end = { l1: 'FLOOR 13...', l3: 'OR MY NEW DESK?', cta: 'Follow for Part 2 ↓', dur: 3.6 };
ep.upload = {
  title: 'My office building has 8 floors. Last night the elevator stopped on 13… 🛗 #shorts',
  description: "I've taken the same elevator home a thousand times. Last night I pressed L and it went up. 9, 10, 11, 12... 13. 🛗\nThe doors opened on an office where everyone was still at their desks at midnight, watching me on their screens.\nOne of them knew my name. \"Your desk is ready.\" Part 2 coming.\n\n#r-shortz #glitchfiles #glitchinthematrix #creepy #scarystories #elevator #floor13 #storytime #unexplained #animation #shorts #fyp",
  tags: 'r-shortz, glitchfiles, glitchinthematrix, creepy, scarystories, elevator, floor13, storytime, unexplained, animation, shorts, fyp',
};
export default ep;
