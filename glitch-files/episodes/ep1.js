// GLITCH FILES · EP 1 — "Thirty Minutes"
// Retold in our own words from a r/Glitch_in_the_Matrix-style account; names, places and details changed.
import * as THREE from 'three';
import { Char, box, cyl, plane, mat, glow, canvasTex, redraw, speckle, phone, rrect, seg, smooth, easeInOut, lerp, clamp, rng } from '../engine/lib.js';

// ---------- textures ----------
const CLUE_GRID = 'CROSSWALK#APRON##ELM#T#MAYOR#S##E#OVAL#TRAIN#R#WEST#A##R#ORBIT#N##NOON#S#M#APEX#';
function crossword(filled) {
  return (c, w, h) => {
    c.fillStyle = '#ece6d6'; c.fillRect(0, 0, w, h);
    // newspaper columns
    c.fillStyle = '#2a2622'; c.font = '900 34px Georgia'; c.fillText('THE EVENING LINE', 22, 44);
    c.fillStyle = '#8a8478'; for (let i = 0; i < 22; i++) c.fillRect(22, 70 + i * 14, 150 + (i * 37 % 60), 6);
    const N = 9, S = 34, x0 = w - N * S - 22, y0 = 64;
    for (let r = 0; r < N; r++) for (let q = 0; q < N; q++) {
      const ch = CLUE_GRID[(r * N + q) % CLUE_GRID.length];
      const blk = ch === '#' && !filled;
      c.fillStyle = blk ? '#1d1a17' : '#fbf8ee'; c.fillRect(x0 + q * S, y0 + r * S, S, S);
      c.strokeStyle = '#1d1a17'; c.lineWidth = 1.5; c.strokeRect(x0 + q * S, y0 + r * S, S, S);
      let L = null;
      if (filled) L = 'MAYA'[(r * N + q) % 4];
      else if (ch !== '#' && (r * 7 + q * 3) % 5 < 2) L = ch;
      if (L) { c.fillStyle = filled ? '#14204f' : '#1d2b6b'; c.font = `${filled ? 800 : 700} 24px Georgia`; c.textAlign = 'center'; c.fillText(L, x0 + q * S + S / 2, y0 + r * S + 26); c.textAlign = 'left'; }
    }
    c.fillStyle = '#5c564c'; c.font = '700 15px Georgia'; c.fillText('ACROSS  1 Where you are going  5 Where you were', x0, y0 + N * S + 26);
  };
}
function phoneScreen(mode) {
  return (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#1b2350'); g.addColorStop(1, '#4a1f4a'); c.fillStyle = g; c.fillRect(0, 0, w, h);
    c.textAlign = 'center'; c.fillStyle = '#fff';
    if (mode === '942' || mode === '912') {
      c.font = '300 22px Inter'; c.fillText('Tuesday, November 18', w / 2, 120);
      c.font = '800 118px Inter'; c.fillText(mode === '942' ? '9:42' : '9:12', w / 2, 240);
      rrect(c, 24, 300, w - 48, 92, 18); c.fillStyle = 'rgba(255,255,255,.16)'; c.fill();
      c.textAlign = 'left'; c.fillStyle = '#fff'; c.font = '700 20px Inter'; c.fillText('Messages', 44, 334); c.font = '400 19px Inter'; c.fillStyle = '#dde';
      c.fillText(mode === '942' ? 'You: almost home, save me pasta' : 'No new messages', 44, 366);
    } else {
      c.fillStyle = '#101018'; c.fillRect(0, 0, w, h);
      c.fillStyle = '#fff'; c.font = '800 24px Inter'; c.fillText('Jess (sister)', w / 2, 70);
      c.fillStyle = '#888'; c.font = '400 16px Inter'; c.fillText('Today 9:12 PM', w / 2, 110);
      const msgs = ['on the train, 20 min', 'save me some pasta', 'wait something is weird'];
      msgs.forEach((m, i) => {
        const y = 160 + i * 120; c.textAlign = 'left'; c.font = '500 22px Inter'; const mw = c.measureText(m).width + 36;
        rrect(c, w - 24 - mw, y, mw, 56, 24); c.fillStyle = '#3a6df0'; c.fill(); c.fillStyle = '#fff'; c.fillText(m, w - 24 - mw + 18, y + 36);
        c.fillStyle = '#ff4d5e'; c.beginPath(); c.arc(w - 24 - mw - 22, y + 28, 13, 0, 7); c.fill(); c.fillStyle = '#fff'; c.font = '900 18px Inter'; c.textAlign = 'center'; c.fillText('!', w - 24 - mw - 22, y + 35);
        c.fillStyle = '#ff6b78'; c.font = '600 15px Inter'; c.textAlign = 'right'; c.fillText('Not Delivered', w - 26, y + 82);
      });
    }
  };
}
function tiles(color, grout) { return (c, w, h) => { c.fillStyle = grout; c.fillRect(0, 0, w, h); const r = rng(5); for (let y = 0; y < 8; y++) for (let x = 0; x < 4; x++) { const v = 235 + r() * 18 | 0; c.fillStyle = color === 'white' ? `rgb(${v},${v},${v - 6})` : color; c.fillRect(x * 64 + 3, y * 32 + 3, 58, 26); } }; }

// ---------- sets ----------
export function buildSubway(E) {
  const g = new THREE.Group(); const ud = g.userData;
  const wallM = mat('#c3c9d2', { rough: .45, metal: .35 }), floorT = canvasTex(256, 256, speckle('#5b5f66', ['#4a4e55', '#70747c', '#393c42'], 1600), { repeat: [10, 2] });
  const floorM = mat('#ffffff', { map: floorT, rough: .9, unique: true });
  g.add(box(18.4, .1, 3.1, floorM, 0, -.05, 0));
  g.add(box(18.4, .12, 3.2, '#d8dde3', 0, 2.78, 0));                 // ceiling
  g.add(box(18.4, .2, 3.4, '#9aa0a8', 0, 2.94, 0, { cast: false }));
  // walls with window openings and door gaps on both sides
  const doors = [-4, 4];
  for (const zs of [-1, 1]) {
    const z = zs * 1.55;
    const spans = [[-9.2, -4.6], [-3.4, 3.4], [4.6, 9.2]];
    for (const [a, b] of spans) {
      const L = b - a, cx = (a + b) / 2;
      g.add(box(L, .92, .1, wallM, cx, .46, z));              // lower panel
      g.add(box(L, .56, .1, wallM, cx, 2.5, z));              // upper panel
      for (let x = a; x <= b + .01; x += L / Math.max(1, Math.round(L / 1.6))) g.add(box(.16, 1.3, .1, wallM, x, 1.57, z));
      // exterior stripe
      g.add(box(L, .14, .02, '#7b2fbe', cx, .72, z + zs * .06, { cast: false }));
      // glass
      const glass = new THREE.Mesh(new THREE.PlaneGeometry(L, 1.3), new THREE.MeshStandardMaterial({ color: '#9fc3d6', transparent: true, opacity: .12, roughness: .05, metalness: .2 }));
      glass.position.set(cx, 1.57, z); g.add(glass);
    }
    // door frames + leaves
    for (const dx of doors) {
      g.add(box(.08, 2.3, .14, '#8b929b', dx - .62, 1.15, z)); g.add(box(.08, 2.3, .14, '#8b929b', dx + .62, 1.15, z)); g.add(box(1.32, .5, .12, wallM, dx, 2.53, z));
      const lL = box(.6, 2.25, .06, mat('#b4bac3', { rough: .4, metal: .4 }), dx - .3, 1.13, z), lR = box(.6, 2.25, .06, mat('#b4bac3', { rough: .4, metal: .4 }), dx + .3, 1.13, z);
      [lL, lR].forEach(l => { l.add(box(.4, .7, .065, mat('#24303a', { rough: .1 }), 0, .35, 0, { cast: false })); g.add(l); });
      (ud.doors ||= []).push({ lL, lR, dx, side: zs });
    }
  }
  // end walls
  g.add(box(.1, 2.8, 3.1, wallM, -9.2, 1.4, 0)); g.add(box(.1, 2.8, 3.1, wallM, 9.2, 1.4, 0));
  // LED sign on end wall
  ud.ledTex = canvasTex(512, 96, (c, w, h) => { c.fillStyle = '#080503'; c.fillRect(0, 0, w, h); c.fillStyle = '#ff9a1f'; c.font = '800 54px Inter'; c.textAlign = 'center'; c.fillText(ud.ledText || '7  ·  QUEENSWAY', w / 2, 66); });
  const led = new THREE.Mesh(new THREE.PlaneGeometry(1.6, .3), new THREE.MeshStandardMaterial({ map: ud.ledTex, emissive: '#ffffff', emissiveMap: ud.ledTex, emissiveIntensity: 1.6 }));
  led.position.set(9.13, 2.32, 0); led.rotation.y = -Math.PI / 2; g.add(led); ud.led = led;
  // speaker grille
  g.add(box(.02, .22, .5, '#2b2e33', 9.13, 1.95, 0));
  // benches
  const seatM = mat('#d96b2b', { rough: .5 }), seat2 = mat('#2f6fb3', { rough: .5 });
  for (const zs of [-1, 1]) for (const [a, b] of [[-8.9, -4.9], [-3.1, 3.1], [4.9, 8.9]]) {
    const L = b - a, cx = (a + b) / 2;
    g.add(box(L, .1, .5, zs < 0 ? seatM : seat2, cx, .47, zs * 1.22));
    g.add(box(L, .55, .08, zs < 0 ? seatM : seat2, cx, .8, zs * 1.47));
    g.add(box(L, .42, .4, '#6d737b', cx, .21, zs * 1.25));
  }
  // poles + rails
  const chrome = mat('#e6e9ee', { metal: 1, rough: .18 });
  for (const x of [-6.8, -2, 2, 6.8]) g.add(cyl(.035, 2.8, chrome, x, 1.4, 0));
  for (const zs of [-1, 1]) { const rail = new THREE.Mesh(new THREE.CylinderGeometry(.025, .025, 18, 8), chrome); rail.rotation.z = Math.PI / 2; rail.position.set(0, 2.32, zs * .75); g.add(rail); }
  // ceiling light strips
  for (const zs of [-1, 1]) for (let x = -8; x <= 8; x += 2.2) g.add(box(1.8, .04, .22, glow('#eef5ff', 1.3), x, 2.71, zs * .55, { cast: false }));
  // ads above windows
  const ads = [['MIND THE GAP', '#ffcf3a', '#1a1a1a'], ['LOST SOMETHING?', '#ffffff', '#2350c8'], ['DR. LANE DENTAL', '#ffffff', '#1f8a5a'], ['NIGHT SCHOOL NOW', '#ffe0f0', '#b02a6a'], ['SEE IT? SAY IT.', '#ffffff', '#c8233a'], ['7 MINUTES OR LESS', '#1a1a1a', '#f0c23a']];
  let ai = 0;
  for (const zs of [-1, 1]) for (let x = -8; x <= 8; x += 2.4) {
    if (Math.abs(Math.abs(x) - 4) < .9) continue;
    const [txt, fg, bg] = ads[ai++ % ads.length];
    const t = canvasTex(256, 64, (c, w, h) => { c.fillStyle = bg; c.fillRect(0, 0, w, h); c.fillStyle = fg; c.font = '900 26px Inter'; c.textAlign = 'center'; c.fillText(txt, w / 2, 42); });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1.4, .35), new THREE.MeshStandardMaterial({ map: t, roughness: .6, emissive: '#ffffff', emissiveMap: t, emissiveIntensity: .25 }));
    m.position.set(x, 2.45, zs * 1.49); m.rotation.y = zs < 0 ? 0 : Math.PI; g.add(m);
  }
  // route map above doors
  for (const dx of doors) for (const zs of [-1, 1]) {
    const t = canvasTex(512, 64, (c, w, h) => { c.fillStyle = '#f4f4f4'; c.fillRect(0, 0, w, h); c.fillStyle = '#7b2fbe'; c.fillRect(20, 28, w - 40, 8); ['HALE', 'MILL', 'CLARK', 'BAY', 'ORR'].forEach((s, i) => { const x = 40 + i * 108; c.fillStyle = s === 'CLARK' ? '#ff3b30' : '#7b2fbe'; c.beginPath(); c.arc(x, 32, s === 'CLARK' ? 12 : 8, 0, 7); c.fill(); c.fillStyle = '#222'; c.font = '700 14px Inter'; c.fillText(s, x - 18, 60); }); });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1.2, .15), new THREE.MeshStandardMaterial({ map: t, roughness: .6 })); m.position.set(dx, 2.62, zs * 1.47); m.rotation.y = zs < 0 ? 0 : Math.PI; g.add(m);
  }
  // interior lights
  for (const x of [-6, 0, 6]) { const l = new THREE.PointLight('#e8f0ff', 9, 9, 1.6); l.position.set(x, 2.5, 0); g.add(l); }
  g.add(new THREE.HemisphereLight('#b8c8ff', '#2a2420', .55));
  const key = new THREE.DirectionalLight('#fff4e6', 1.1); key.position.set(3, 8, 4); key.castShadow = true; key.shadow.mapSize.set(1024, 1024);
  Object.assign(key.shadow.camera, { left: -10, right: 10, top: 8, bottom: -8, near: 1, far: 20 }); key.shadow.bias = -.0008; g.add(key); g.add(key.target);

  // tunnel walls + moving lights
  const tunnel = new THREE.Group(); g.add(tunnel); ud.tunnel = tunnel;
  for (const zs of [-1, 1]) tunnel.add(box(60, 6, .3, '#1b1d20', 0, 1.5, zs * 2.4, { cast: false }));
  ud.streaks = [];
  for (let i = 0; i < 32; i++) { const zs = i % 2 ? 1 : -1; const s = box(.9, .05, .05, glow(i % 5 ? '#ffd9a0' : '#9fd8ff', 3), -30 + i * 2, 1.0 + (i % 3) * .5, zs * 2.22, { cast: false }); tunnel.add(s); ud.streaks.push(s); }
  // platform (station mode)
  const plat = new THREE.Group(); g.add(plat); ud.platform = plat;
  plat.add(box(30, .4, 5.5, mat('#ffffff', { map: canvasTex(256, 256, speckle('#8d8a84', ['#7a7771', '#9f9c95', '#66635e'], 1800, 9), { repeat: [12, 2] }), unique: true }), 0, -.2, 4.35));
  plat.add(box(30, .02, .35, glow('#f2c418', .35), 0, .01, 1.85, { cast: false }));
  const tileT = canvasTex(256, 256, tiles('white', '#7a7f80'), { repeat: [24, 4] });
  plat.add(box(30, 4.4, .2, mat('#ffffff', { map: tileT, rough: .35, unique: true }), 0, 2.2, 7.1));
  // station name band
  const nameT = canvasTex(1024, 128, (c, w, h) => { c.fillStyle = '#245e4c'; c.fillRect(0, 0, w, h); c.strokeStyle = '#d9b44a'; c.lineWidth = 10; c.strokeRect(8, 8, w - 16, h - 16); c.fillStyle = '#f4efe0'; c.font = '900 78px Georgia'; c.textAlign = 'center'; c.fillText('CLARK ST', w / 2, 92); });
  for (const x of [-8, 3, 12]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(3.2, .4), new THREE.MeshStandardMaterial({ map: nameT, roughness: .5 })); m.position.set(x, 2.3, 6.99); m.rotation.y = Math.PI; plat.add(m); }
  plat.add(box(30, .3, .05, '#2d6b57', 0, 1.25, 6.99, { cast: false }));
  for (let x = -10; x <= 10; x += 4) { plat.add(box(.32, 4.4, .32, '#2f5f52', x, 2.2, 4.2)); plat.add(box(.5, .12, .5, '#244a40', x, 4.3, 4.2)); }
  plat.add(box(30, .2, 5.6, '#3c3f44', 0, 4.5, 4.35, { cast: false }));
  for (let x = -12; x <= 12; x += 3) plat.add(box(1.6, .06, .2, glow('#dfffe9', 2), x, 4.33, 3.2, { cast: false }));
  // bench + trash can on platform
  plat.add(box(1.6, .08, .45, '#6b4a2e', -2, .48, 6.4)); plat.add(box(1.6, .5, .08, '#6b4a2e', -2, .78, 6.65)); plat.add(box(.08, .45, .4, '#333', -2.7, .23, 6.4)); plat.add(box(.08, .45, .4, '#333', -1.3, .23, 6.4));
  plat.add(cyl(.25, .8, mat('#3a5a48'), 7.2, .4, 6.4));
  for (const x of [-9, 0, 9]) { const l = new THREE.PointLight('#d8ffe8', 14, 12, 1.5); l.position.set(x, 3.8, 4); plat.add(l); }

  ud.mode = 'tunnel';
  ud.setMode = m => { ud.mode = m; tunnel.visible = m === 'tunnel'; plat.visible = m === 'station'; };
  ud.setDoors = (open, side = 1) => { ud.doors.forEach(d => { const o = d.side === side ? open : 0; d.lL.position.x = d.dx - .3 - o * .56; d.lR.position.x = d.dx + .3 + o * .56; }); };
  ud.setLed = txt => { if (ud.ledText !== txt) { ud.ledText = txt; redraw(ud.ledTex); } };
  ud.update = (t) => { ud.streaks.forEach((s, i) => { s.position.x = ((i * 2 - t * 38) % 64 + 64) % 64 - 32; }); };
  ud.setMode('tunnel'); ud.setDoors(0);
  return g;
}

// ---------- episode ----------
const ep = {
  key: 'ep1', brand: 'GLITCH FILES', tag: 'GLITCH FILES · EP 1', title: 'THIRTY MINUTES',
  tint: [.98, 1, 1.03],
  speakers: {
    maya: { name: 'MAYA', role: 'NARRATION', hi: '#a9b8ff' },
  },
  music: { key: 'D', mood: 'eerie' },
  init(E) {
    E.sets.subway = buildSubway(E);
    const C = E.cast;
    C.maya = new Char({ name: 'maya', skin: '#c68d67', hair: '#1c1310', hairStyle: 'ponytail', top: '#2f6b52', pants: '#283049', shoes: '#ececec', blush: true });
    C.old = new Char({ name: 'old', skin: '#e3b99a', hair: '#d9d6d0', hairStyle: 'hood', hood: '#e2b11b', top: '#e2b11b', coat: '#d9a816', pants: '#3a3a40', beard: '#ebe8e2', glasses: true, brow: '#cfcac2' });
    C.bike = new Char({ name: 'bike', skin: '#8c5a3c', hair: '#151515', hairStyle: 'cap', cap: '#c43b2b', top: '#1f2a44', pants: '#55606e', shoes: '#c43b2b' });
    C.p1 = new Char({ name: 'p1', skin: '#f0c7a5', hair: '#b5652d', hairStyle: 'long', top: '#7a3f9a', pants: '#20222a' });
    C.p2 = new Char({ name: 'p2', skin: '#6e4a33', hair: '#0f0f0f', hairStyle: 'short', top: '#9a8a6a', pants: '#2b2b30', glasses: true });
    C.p3 = new Char({ name: 'p3', skin: '#e9c09a', hair: '#3a2a1a', hairStyle: 'bun', top: '#c0504d', pants: '#333a55' });
    // props
    const P = E.props;
    P.phone = phone(phoneScreen('942'));
    P.paper = new THREE.Group();
    P.paperTex = canvasTex(640, 448, crossword(false));
    P.paperTexFilled = canvasTex(640, 448, crossword(true));
    P.paperMat = new THREE.MeshStandardMaterial({ map: P.paperTex, roughness: .9, side: THREE.DoubleSide });
    const sheet = new THREE.Mesh(new THREE.PlaneGeometry(.62, .43), P.paperMat); sheet.castShadow = true; P.paper.add(sheet);
    P.pen = box(.012, .14, .012, '#1a3a8a', 0, 0, 0);
    // bike
    const bk = P.bikeObj = new THREE.Group();
    for (const x of [-.48, .48]) { const w = new THREE.Mesh(new THREE.TorusGeometry(.3, .04, 8, 20), mat('#1a1a1a')); w.position.set(x, .33, 0); w.castShadow = true; bk.add(w); }
    bk.add(box(.9, .05, .05, '#c43b2b', 0, .6, 0)); bk.add(box(.05, .5, .05, '#c43b2b', -.15, .45, 0)); bk.add(box(.24, .05, .12, '#111', -.15, .72, 0)); bk.add(box(.05, .12, .42, '#ccc', .42, .85, 0));
    E.scene.add(bk); bk.visible = false;
  },
};

// ---------- staging helpers ----------
const MAYA_SEAT = { x: 1.0, z: -1.18, ry: 0 };
const OLD_SEAT = { x: 1.6, z: 1.18, ry: Math.PI };
const sitMaya = (S, o = {}) => S.c.maya.pose({ ...MAYA_SEAT, sit: true, t: S.t, head: [0, 0], ...o });
const sitOld = (S, o = {}) => {
  const c = S.c.old; c.pose({ ...OLD_SEAT, sit: true, t: S.t, armR: [-1.05, -.25], armL: [-1.05, .25], head: [0, .18], expr: 'neutral', noBlink: false, ...o });
  if (!o.noPaper) { const p = S.p.paper; if (p.parent !== c.handR) { c.hold(p); p.position.set(-.3, -.05, .1); p.rotation.set(-.55, 0, 0); } p.visible = true; }
};
const extras = (S, show = true) => {
  if (!show) return;
  S.c.p1.pose({ x: -2.3, z: 1.18, ry: Math.PI, sit: true, t: S.t, head: [.25, .1], expr: 'neutral' });
  S.c.p2.pose({ x: -1.2, z: -1.18, ry: 0, sit: true, t: S.t, head: [-.1, .35], expr: 'neutral' });
  S.c.p3.pose({ x: 6.2, z: 1.18, ry: Math.PI, sit: true, t: S.t, head: [0, .2] });
};
const phoneInHand = (S, mode, o = {}) => {
  const P = S.p, ph = P.phone, m = S.c.maya;
  if (P.phoneMode !== mode) { P.phoneMode = mode; redraw(ph.userData.tex, phoneScreen(mode)); }
  if (ph.parent !== m.handR) { m.hold(ph); }
  ph.position.set(-.02, -.06, .08); ph.rotation.set(o.rx ?? 1.45, 0, 0); ph.visible = true;
};
const wp = (obj, dx = 0, dy = 0, dz = 0) => { const v = new THREE.Vector3(); obj.getWorldPosition(v); return [v.x + dx, v.y + dy, v.z + dz]; };
const hidePaper = S => { S.p.paper.visible = false; };
const oldStand = (S, k) => S.c.old.pose({ x: 4, z: 4.9, ry: Math.PI, t: S.t, expr: 'blank', head: [0, 0], armR: [lerp(-.15, -1.45, k), lerp(0, -.35, k)], armL: [lerp(-.15, -1.45, k), lerp(0, .35, k)] });
const paperUp = (S, k) => { const p = S.p.paper; if (p.parent !== S.E.scene) S.E.scene.add(p); p.visible = true; p.position.set(lerp(3.85, 4.1, k), lerp(1.05, 1.98, k), lerp(4.5, 4.48, k)); p.rotation.set(lerp(-1.1, 0, k), Math.PI, lerp(1.2, 0, k)); S.p.paperMat.map = S.p.paperTexFilled; };

ep.beats = [
  { spk: 'maya', text: 'At 9:42, I stepped off the train for two seconds. When I stepped back on, my phone said 9:12.', hold: .5,
    shots: [
      { set: 'subway', w: 1.1, amb: 'train', act: (S) => { S.set.userData.setMode('tunnel'); S.set.userData.setDoors(0); sitMaya(S, { armR: [-1.25, .35], head: [0, .45], expr: 'neutral' }); phoneInHand(S, '942'); extras(S); hidePaper(S); },
        cam: { p: S => wp(S.p.phone, .12, .28, .35), p2: S => wp(S.p.phone, .05, .2, .22), l: S => wp(S.p.phone), fov: 32, ap: .006 }, sfx: [[.1, 'tick', .6]] },
      { set: 'subway', w: 1.2, act: (S, u) => { const sd = S.set.userData; sd.setMode('station'); sd.setDoors(1); S.c.maya.pose({ x: 4 + u * .2, z: lerp(.9, 2.6, smooth(u * 1.4)), ry: 0, walk: S.t, t: S.t, expr: 'neutral' }); S.p.phone.visible = false; hidePaper(S); },
        cam: { p: [6.2, 1.5, 5.2], p2: [5.6, 1.4, 4.4], l: [4, 1.3, 1.6], l2: [4.1, 1.3, 2.4], fov: 38 }, sfx: [[0, 'doors', .8]] },
      { set: 'subway', w: 1.3, act: (S, u, lt) => { const sd = S.set.userData; sd.setMode('tunnel'); sd.setDoors(0); sitMaya(S, { armR: [-1.25, .35], head: [0, .45], expr: u > .45 ? 'shocked' : 'neutral' }); phoneInHand(S, u > .45 ? '912' : '942'); extras(S); },
        cam: { p: S => wp(S.p.phone, -.1, .25, .3), p2: S => wp(S.p.phone, -.03, .16, .16), l: S => wp(S.p.phone), fov: 30, ap: .007 }, fx: { glitch: [[.45, .5, 1]] }, sfx: [[.45, 'hit', .9]] },
    ] },
  { spk: 'maya', text: 'I take the same train home every night. Same car. Same seat.', flag: '9:40 PM · THE 7 TRAIN',
    shots: [
      { set: 'subway', w: 1.4, amb: 'train', act: (S) => { S.set.userData.setMode('tunnel'); S.set.userData.setDoors(0); sitMaya(S, { head: [.2, .05], expr: 'neutral' }); S.p.phone.visible = false; sitOld(S); extras(S); },
        cam: { p: [-7.5, 1.9, 0], p2: [-3.5, 1.75, .2], l: [1.2, 1.1, 0], fov: 40, ap: .002 } },
      { set: 'subway', w: 1, act: (S) => { sitMaya(S, { head: [-.15, .1], expr: 'neutral' }); sitOld(S); extras(S); },
        cam: { p: [1.9, 1.5, .6], p2: [1.5, 1.45, .3], l: [1.0, 1.35, -1.2], fov: 36, ap: .004 } },
    ] },
  { spk: 'maya', text: 'Across from me sat an old man in a yellow raincoat, doing a crossword in pen.',
    shots: [
      { set: 'subway', w: 1.3, act: (S, u) => { sitMaya(S, { head: [0, 0] }); sitOld(S, { head: [0, .25] }); extras(S); },
        cam: { p: [.8, 1.25, -.9], p2: [1.2, 1.3, -.2], l: [1.6, 1.35, 1.1], fov: 34, ap: .005 } },
      { set: 'subway', w: 1, act: (S, u) => { sitMaya(S); sitOld(S, { head: [0, u > .5 ? -.05 : .25], expr: 'neutral' }); extras(S); },
        cam: { p: S => wp(S.c.old.head, -.45, .05, -2.0), p2: S => wp(S.c.old.head, -.3, .12, -1.6), l: S => wp(S.c.old.head, 0, .2, 0), fov: 32, ap: .006 } },
    ] },
  { spk: 'maya', text: 'At Clark Street, a guy with a bike needed off, so I stepped out onto the platform to let him by.', flag: 'CLARK STREET',
    shots: [
      { set: 'subway', w: 1, amb: 'station', act: (S, u) => { const sd = S.set.userData; sd.setMode('station'); sd.setDoors(smooth(u * 2)); sd.setLed('CLARK ST'); sitMaya(S, { head: [.6, 0] }); sitOld(S); extras(S); },
        cam: { p: [7.5, 1.8, -.6], p2: [6.8, 1.7, -.4], l: [4, 1.3, 1.5], fov: 36 }, sfx: [[.1, 'doors', 1]] },
      { set: 'subway', w: 1.4, act: (S, u) => {
          const sd = S.set.userData; sd.setMode('station'); sd.setDoors(1);
          const k = smooth(u); const mx = lerp(1.0, 4.0, smooth(u * 1.6)), mz = lerp(-.6, 2.5, smooth((u - .25) * 1.6));
          S.c.maya.pose({ x: mx, z: mz, ry: Math.atan2(4 - 1, 2.5 + .6) * (u < .7 ? 1 : 0), walk: S.t, t: S.t, expr: 'neutral' });
          const b = S.c.bike; b.pose({ x: lerp(2.2, 4.0, smooth(u * 1.4 - .1)), z: lerp(0.1, 3.2, smooth(u * 1.3 - .3)), ry: .6, walk: S.t + 1, t: S.t, armR: [-.6, 0], armL: [-.6, 0] });
          const bk = S.p.bikeObj; bk.visible = true; bk.position.set(b.root.position.x - .1, 0, b.root.position.z + .5); bk.rotation.y = Math.PI / 2 - .6;
          sitOld(S); extras(S);
        },
        cam: { p: [6.8, 1.9, 5.6], p2: [5.6, 1.8, 5.0], l: [3.6, 1.2, 1.0], l2: [4, 1.2, 2.4], fov: 40, ap: .002 } },
      { set: 'subway', w: 1, act: (S, u) => { S.set.userData.setMode('station'); S.c.maya.pose({ x: 4.1, z: 2.6, ry: Math.PI * .85, t: S.t, head: [.3, 0], expr: 'neutral' }); const b = S.c.bike; b.pose({ x: lerp(5, 8, u), z: 4.2, ry: Math.PI / 2, walk: S.t, t: S.t, armR: [-.6, 0], armL: [-.6, 0] }); const bk = S.p.bikeObj; bk.visible = true; bk.position.set(b.root.position.x + .5, 0, 4.0); bk.rotation.y = 0; },
        cam: { p: [2.2, 1.6, 6.2], p2: [2.6, 1.55, 5.6], l: [4.2, 1.5, 2.6], fov: 38, ap: .004 } },
    ] },
  { spk: 'maya', text: 'Two seconds. I stepped right back in.',
    shots: [
      { set: 'subway', w: 1, act: (S, u) => { const sd = S.set.userData; sd.setMode('station'); sd.setDoors(1); S.c.maya.pose({ x: 4, z: lerp(2.6, .4, smooth(u)), ry: Math.PI, walk: S.t, t: S.t }); sitOld(S, { visible: false, noPaper: true }); S.c.old.root.visible = false; extras(S); hidePaper(S); },
        cam: { p: [5.4, 2.25, 5.8], p2: [4.9, 2.05, 4.6], l: [4, 1.2, .4], fov: 42 }, sfx: [[.2, 'step', .6]] },
    ] },
  { spk: 'maya', text: 'The old man was gone. His newspaper, gone. Nobody had walked past me.',
    shots: [
      { set: 'subway', w: 1.2, act: (S, u) => { const sd = S.set.userData; sd.setMode('station'); sd.setDoors(1); extras(S); hidePaper(S); S.c.maya.pose({ x: 3.6, z: .2, ry: -2.4, t: S.t, head: [0, 0], expr: 'scared' }); },
        cam: { p: [4.6, 1.85, -.9], p2: [4.0, 1.75, -.7], l: [1.6, .8, 1.1], fov: 38, ap: .003 }, fx: { glitch: [[0, .35, .8]] } },
      { set: 'subway', w: 1, act: (S, u) => { S.set.userData.setMode('station'); extras(S); S.c.maya.pose({ x: 3.6, z: .2, ry: -2.4, t: S.t, head: [lerp(-.3, .3, smooth(u)), .05], expr: 'shocked' }); },
        cam: { p: S => wp(S.c.maya.head, -1.5, .25, -.9), p2: S => wp(S.c.maya.head, -1.25, .24, -.75), l: S => wp(S.c.maya.head, 0, .25, 0), fov: 30, ap: .006 }, sfx: [[.05, 'sting', .7]] },
    ] },
  { spk: 'maya', text: 'Then the speaker crackled. "Next stop... Clark Street."', flag: 'NEXT STOP',
    shots: [
      { set: 'subway', w: 1, amb: 'train', act: (S, u, lt) => { const sd = S.set.userData; sd.setMode('tunnel'); sd.setDoors(0); sd.setLed(((lt * 3) | 0) % 2 ? 'NEXT: CLARK ST' : 'NEXT:'); sitMaya(S, { head: [.9, .1], expr: 'scared' }); extras(S); },
        cam: { p: [5.0, 1.6, .5], p2: [6.3, 1.8, .25], l: [9.1, 2.2, 0], fov: 40, ap: .002 }, sfx: [[.1, 'crackle', .9]], fx: { glitch: [[1.2, .2, .5]] } },
    ] },
  { spk: 'maya', text: 'We were pulling into the station I had just stepped out of.',
    shots: [
      { set: 'subway', w: 1, act: (S, u) => { const sd = S.set.userData; sd.setMode(u < .55 ? 'tunnel' : 'station'); sd.setLed('CLARK ST'); sitMaya(S, { head: [.5, 0], expr: 'scared' }); extras(S); },
        cam: { p: [-1.2, 1.75, -.7], p2: [-.6, 1.7, -.5], l: [3.2, 1.45, 1.55], fov: 40, ap: .002 }, sfx: [[.4, 'brake', .8]] },
      { set: 'subway', w: 1, act: (S, u) => { S.set.userData.setMode('station'); sitMaya(S, { head: [.4, -.05], expr: 'shocked' }); extras(S); },
        cam: { p: S => wp(S.c.maya.head, .3, .25, 2.0), p2: S => wp(S.c.maya.head, .2, .26, 1.6), l: S => wp(S.c.maya.head, 0, .25, 0), fov: 30, ap: .006 } },
    ] },
  { spk: 'maya', text: 'My phone said 9:12. The texts I sent my sister were still sitting there. Not delivered. Like I never typed them.',
    shots: [
      { set: 'subway', w: 1, act: (S) => { S.set.userData.setMode('station'); sitMaya(S, { armR: [-1.25, .35], head: [0, .45], expr: 'worried' }); phoneInHand(S, '912'); extras(S); },
        cam: { p: S => wp(S.p.phone, .08, .22, .2), p2: S => wp(S.p.phone, .03, .15, .14), l: S => wp(S.p.phone), fov: 30, ap: .007 } },
      { set: 'subway', w: 1.4, act: (S) => { S.set.userData.setMode('station'); sitMaya(S, { armR: [-1.25, .35], head: [0, .45], expr: 'worried' }); phoneInHand(S, 'msgs'); extras(S); },
        cam: { p: S => wp(S.p.phone, -.06, .2, .12), p2: S => wp(S.p.phone, -.02, .14, .08), l: S => wp(S.p.phone), fov: 30, ap: .008 }, sfx: [[.3, 'error', .6], [1.1, 'error', .5]] },
      { set: 'subway', w: 1, act: (S) => { S.set.userData.setMode('station'); sitMaya(S, { armR: [-1.0, .35], head: [.2, .1], expr: 'worried' }); phoneInHand(S, 'msgs'); extras(S); },
        cam: { p: [2.6, 1.3, .9], p2: [2.2, 1.3, .7], l: [1, 1.2, -1.1], fov: 34, ap: .004 } },
    ] },
  { spk: 'maya', text: 'The doors opened. And there he was, out on the platform. Yellow raincoat. Staring right at me.', flag: 'CLARK STREET · AGAIN', flagColor: '#ff5a6e',
    shots: [
      { set: 'subway', w: 1.1, amb: 'station', act: (S, u) => { const sd = S.set.userData; sd.setMode('station'); sd.setDoors(smooth(u * 2)); S.p.phone.visible = false; sitMaya(S, { head: [.55, 0], expr: 'scared' }); extras(S); const o = S.c.old; o.pose({ x: 4, z: 4.9, ry: Math.PI, t: S.t, expr: 'blank', head: [0, 0], armR: [-.15, 0], armL: [-.15, 0] }); if (S.p.paper.parent !== o.handR) o.hold(S.p.paper); S.p.paper.position.set(-.05, -.12, .05); S.p.paper.rotation.set(0, -Math.PI / 2, Math.PI / 2); S.p.paper.visible = true; },
        cam: { p: [.6, 1.45, -1.0], p2: [1.4, 1.5, -.6], l: [4, 1.6, 4.7], fov: 34, ap: .0035 }, sfx: [[.05, 'doors', 1]] },
      { set: 'subway', w: 1, act: (S, u) => { S.set.userData.setMode('station'); S.set.userData.setDoors(1); const o = S.c.old; o.pose({ x: 4, z: 4.9, ry: Math.PI, t: S.t, expr: 'blank', head: [0, 0], armR: [-.15, 0], armL: [-.15, 0] }); S.p.paper.visible = true; sitMaya(S, { head: [.55, 0], expr: 'scared' }); },
        cam: { p: S => wp(S.c.old.head, -.5, -.1, -2.8), p2: S => wp(S.c.old.head, -.25, 0, -1.9), l: S => wp(S.c.old.head, 0, .28, 0), fov: 30, ap: .007 }, fx: { hum: 1 }, sfx: [[.2, 'drone', .7]] },
    ] },
  { spk: 'maya', text: 'He held up his crossword. Every single square was filled in with the same four letters.',
    shots: [
      { set: 'subway', w: 1, act: (S, u) => { S.set.userData.setMode('station'); S.set.userData.setDoors(1); const k = smooth(u * 1.6); oldStand(S, k); paperUp(S, k); },
        cam: { p: [4.3, 1.75, 1.2], p2: [4.15, 1.8, 2.3], l: [4, 1.75, 4.7], fov: 34, ap: .004 }, sfx: [[.3, 'paper', .8]] },
      { set: 'subway', w: 1.2, act: (S, u) => { S.set.userData.setMode('station'); oldStand(S, 1); paperUp(S, 1); },
        cam: { p: [4.15, 2.0, 3.2], p2: [4.08, 1.98, 3.65], l: [4.1, 1.96, 4.55], fov: 32, ap: .006 } },
    ] },
  { spk: 'maya', text: 'M. A. Y. A. My name.', hold: 1.2, tail: .5,
    shots: [
      { set: 'subway', w: 1, act: (S, u) => { S.set.userData.setMode('station'); oldStand(S, 1); paperUp(S, 1); },
        cam: { p: [4.2, 2.03, 3.75], p2: [4.18, 2.02, 3.95], l: [4.18, 2.0, 4.48], fov: 30, ap: .008 }, fx: { glitch: [[0, .2, .6], [1.1, .25, .8]] } },
      { set: 'subway', w: 1, act: (S, u) => { S.set.userData.setMode('station'); oldStand(S, 0); S.p.paper.visible = false; },
        cam: { p: S => wp(S.c.old.head, 0, .2, -1.3), p2: S => wp(S.c.old.head, 0, .25, -.95), l: S => wp(S.c.old.head, 0, .27, 0), fov: 30, ap: .008 }, fx: { glitch: [[1.0, .6, 1.2]], hum: 1 }, sfx: [[1.0, 'hit', 1]] },
    ] },
];
ep.end = { l1: 'GLITCH IN TIME...', l3: 'SOMETHING ELSE?', cta: 'Follow for Part 2 ↓', dur: 3.6 };
ep.upload = {
  title: 'I stepped off the subway for 2 seconds… and lost 30 minutes 🚇⏪ #shorts',
  description: 'At 9:42 I stepped off the train for two seconds. When I got back on, my phone said 9:12… and the man across from me was gone. 🚇⏪\nThen I saw him again. On the platform. Holding his crossword.\nGLITCH… or something else? 👇 Part 2 coming.\n\n#r-shortz #glitchfiles #glitchinthematrix #creepy #scarystories #subway #timeslip #storytime #unexplained #animation #shorts #fyp',
  tags: 'r-shortz, glitchfiles, glitchinthematrix, creepy, scarystories, subway, timeslip, storytime, unexplained, animation, shorts, fyp',
};
export default ep;
