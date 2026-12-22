// GLITCH FILES · EP 3 — "Car Two"
// Retold in our own words from the classic r/Glitch_in_the_Matrix "two cars, one person short" account;
// names, places and details changed.
import * as THREE from 'three';
import { Char, box, cyl, mat, glow, canvasTex, redraw, speckle, phone, rrect, seg, smooth, easeOut, lerp, clamp, rng, tree, wp, rel } from '../engine/lib.js';

const FRIENDS = {
  jonah: { skin: '#d9a27a', hair: '#5a3a22', hairStyle: 'short', top: '#d64545', pants: '#2b3550', blush: true },
  priya: { skin: '#a86a48', hair: '#120c0a', hairStyle: 'long', top: '#f2b134', pants: '#3a2f4a' },
  marcus: { skin: '#5c3a26', hair: '#0e0b09', hairStyle: 'fringe', top: '#3d7dd8', pants: '#23262e', glasses: true },
  lena: { skin: '#f1cfb4', hair: '#e2bd55', hairStyle: 'bun', top: '#8a5cc4', pants: '#2a2a33', blush: true },
  theo: { skin: '#e2b08c', hair: '#b5562b', hairStyle: 'cap', cap: '#2f8f5b', top: '#2f8f5b', pants: '#4a4a52' },
};
const PHOTO_COLORS = ['#d64545', '#f2b134', '#3d7dd8', '#8a5cc4', '#2f8f5b'];

function photoScreen(zoom) {
  return (c, w, h) => {
    c.fillStyle = '#0c0c10'; c.fillRect(0, 0, w, h);
    c.fillStyle = '#fff'; c.font = '700 22px Inter'; c.textAlign = 'left'; c.fillText('‹ Photos', 18, 46); c.textAlign = 'right'; c.font = '500 16px Inter'; c.fillStyle = '#aaa'; c.fillText('Today 8:14 AM', w - 18, 46);
    // the photo
    const px = 0, py = 150, pw = w, ph = w * 1.05;
    c.save(); c.beginPath(); c.rect(px, py, pw, ph); c.clip();
    if (zoom) { c.translate(pw * .5, py + ph * .55); c.scale(2.1, 2.1); c.translate(-pw * .82, -(py + ph * .6)); }
    const g = c.createLinearGradient(0, py, 0, py + ph); g.addColorStop(0, '#9fd0f0'); g.addColorStop(.45, '#d6ecf5'); g.addColorStop(.46, '#3f7fa3'); g.addColorStop(.7, '#2b6585'); g.addColorStop(.71, '#6b8f4a'); g.addColorStop(1, '#55743a'); c.fillStyle = g; c.fillRect(px, py, pw, ph);
    c.fillStyle = '#2f5a35'; for (let i = 0; i < 9; i++) { const x = i * pw / 8; c.beginPath(); c.moveTo(x - 30, py + ph * .46); c.lineTo(x, py + ph * .3 - (i % 3) * 12); c.lineTo(x + 30, py + ph * .46); c.fill(); }
    const fig = (x, col, skin, hair, smear) => {
      const by = py + ph * .62, s = pw / 8.2;
      const draw = (ox, a) => {
        c.globalAlpha = a; c.fillStyle = col; c.fillRect(x + ox - s * .38, by, s * .76, s * .95);
        c.fillStyle = skin; c.fillRect(x + ox - s * .3, by - s * .62, s * .6, s * .6);
        c.fillStyle = hair; c.fillRect(x + ox - s * .32, by - s * .7, s * .64, s * .16);
        if (!smear) { c.fillStyle = '#111'; c.fillRect(x + ox - s * .16, by - s * .4, s * .07, s * .1); c.fillRect(x + ox + s * .09, by - s * .4, s * .07, s * .1); c.fillRect(x + ox - s * .08, by - s * .2, s * .16, s * .04); }
      };
      if (smear) { for (let i = 0; i < 14; i++) draw((i - 7) * s * .09, .1); c.globalAlpha = 1; }
      else { draw(0, 1); }
      c.globalAlpha = 1;
    };
    const skins = ['#d9a27a', '#a86a48', '#5c3a26', '#f1cfb4', '#e2b08c'], hairs = ['#5a3a22', '#120c0a', '#0e0b09', '#e2bd55', '#2f8f5b'];
    [0, 1, 2, 3, 4].forEach(i => fig(pw * (.1 + i * .15), PHOTO_COLORS[i], skins[i], hairs[i], false));
    fig(pw * .86, '#3b3b44', '#8a8076', '#222', true);
    c.restore();
    c.fillStyle = '#fff'; c.font = '600 18px Inter'; c.textAlign = 'center'; c.fillText(zoom ? '' : 'Lake trip!! 6 of us', w / 2, py + ph + 44);
  };
}
function textScreen(c, w, h) {
  c.fillStyle = '#0b0b0f'; c.fillRect(0, 0, w, h);
  c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = '800 24px Inter'; c.fillText('Unknown', w / 2, 66); c.fillStyle = '#8a8a96'; c.font = '500 15px Inter'; c.fillText('No Caller ID', w / 2, 92);
  c.beginPath(); c.arc(w / 2, 150, 34, 0, 7); c.fillStyle = '#33333d'; c.fill(); c.fillStyle = '#777'; c.font = '800 34px Inter'; c.fillText('?', w / 2, 162);
  c.fillStyle = '#8a8a96'; c.font = '500 15px Inter'; c.fillText('Today 6:52 PM', w / 2, 240);
  c.textAlign = 'left'; c.font = '600 25px Inter'; const m = 'You left without me.'; const mw = c.measureText(m).width + 40;
  rrect(c, 20, 268, mw, 62, 28); c.fillStyle = '#2e2e38'; c.fill(); c.fillStyle = '#fff'; c.fillText(m, 40, 308);
}
function lockScreen(c, w, h) {
  const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#2b1a3a'); g.addColorStop(1, '#a3482e'); c.fillStyle = g; c.fillRect(0, 0, w, h);
  c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = '800 96px Inter'; c.fillText('6:52', w / 2, 200);
  rrect(c, 20, 280, w - 40, 110, 22); c.fillStyle = 'rgba(255,255,255,.2)'; c.fill();
  c.textAlign = 'left'; c.fillStyle = '#fff'; c.font = '800 22px Inter'; c.fillText('Unknown', 42, 322); c.font = '500 18px Inter'; c.fillStyle = '#eee'; c.fillText('1 new message', 42, 356); c.fillStyle = '#ccc'; c.textAlign = 'right'; c.font = '500 15px Inter'; c.fillText('now', w - 40, 322);
}

// ---------- hollow blocky car (faces +z) ----------
export function car(color, name) {
  const g = new THREE.Group(); g.name = name; const body = mat(color, { rough: .35, metal: .3 }), dark = mat('#1b1c20'), trim = mat('#2a2b30');
  g.add(box(1.9, .12, 4.3, dark, 0, .3, 0));                       // floor
  for (const s of [-1, 1]) {
    g.add(box(.1, .62, 4.3, body, s * .95, .65, 0));                // lower sides
    for (const z of [1.0, -.15, -1.35]) g.add(box(.08, .9, .1, body, s * .93, 1.4, z));  // pillars
  }
  g.add(box(1.9, .62, 1.1, body, 0, .65, 1.6));                     // hood block
  g.add(box(1.9, .2, .1, body, 0, 1.0, 1.05));
  g.add(box(1.9, .62, .75, body, 0, .65, -1.78));                   // trunk
  g.add(box(1.94, .09, 2.5, body, 0, 1.86, -.17));                  // roof
  // glass
  const gm = new THREE.MeshStandardMaterial({ color: '#7fa6c4', transparent: true, opacity: .16, roughness: .05, metalness: .3, side: THREE.DoubleSide });
  const ws = new THREE.Mesh(new THREE.PlaneGeometry(1.8, .95), gm); ws.position.set(0, 1.4, 1.02); ws.rotation.x = -.25; g.add(ws);
  const bw = new THREE.Mesh(new THREE.PlaneGeometry(1.8, .85), gm); bw.position.set(0, 1.4, -1.4); g.add(bw);
  for (const s of [-1, 1]) { const sw = new THREE.Mesh(new THREE.PlaneGeometry(2.4, .85), gm); sw.position.set(s * .94, 1.42, -.17); sw.rotation.y = Math.PI / 2; g.add(sw); }
  // lights
  for (const s of [-1, 1]) { g.add(box(.36, .14, .05, glow('#fff6d6', 3.5), s * .62, .78, 2.16, { cast: false })); g.add(box(.36, .12, .05, glow('#ff2a2a', 2.6), s * .62, .8, -2.16, { cast: false })); }
  g.add(box(1.7, .16, .08, trim, 0, .45, 2.17)); g.add(box(1.7, .16, .08, trim, 0, .45, -2.17));
  // wheels
  const wheels = [];
  for (const x of [-.98, .98]) for (const z of [1.35, -1.3]) { const w = new THREE.Group(); w.position.set(x, .38, z); const t = new THREE.Mesh(new THREE.CylinderGeometry(.38, .38, .26, 16), mat('#141414')); t.rotation.z = Math.PI / 2; t.castShadow = true; w.add(t); const hub = box(.27, .14, .14, '#9aa0a8', 0, 0, 0); w.add(hub); g.add(w); wheels.push(w); }
  // interior
  const seatM = mat('#3a3330', { rough: .9 });
  for (const x of [.45, -.45]) { g.add(box(.62, .16, .6, seatM, x, .66, .3)); g.add(box(.62, .75, .14, seatM, x, 1.05, -.02)); g.add(box(.4, .2, .12, seatM, x, 1.5, -.02)); }
  g.add(box(1.7, .16, .62, seatM, 0, .66, -.85)); g.add(box(1.7, .7, .14, seatM, 0, 1.03, -1.18));
  g.add(box(1.8, .3, .4, '#26272c', 0, 1.0, .95));                  // dashboard
  const dashT = canvasTex(256, 64, (c, w, h) => { c.fillStyle = '#05070a'; c.fillRect(0, 0, w, h); c.fillStyle = '#58d6ff'; c.font = '700 30px Inter'; c.fillText('65', 30, 44); c.fillStyle = '#ffb84d'; c.fillRect(120, 24, 100, 10); });
  const dash = new THREE.Mesh(new THREE.PlaneGeometry(.5, .13), new THREE.MeshStandardMaterial({ map: dashT, emissive: '#fff', emissiveMap: dashT, emissiveIntensity: 1.4 })); dash.position.set(.45, 1.16, .74); dash.rotation.x = -.4; dash.rotation.y = Math.PI; g.add(dash);
  const sw2 = new THREE.Mesh(new THREE.TorusGeometry(.17, .03, 8, 20), mat('#111')); sw2.position.set(.45, 1.12, .62); sw2.rotation.x = -.5; g.add(sw2);
  const il = new THREE.PointLight('#ffcf9a', 2.2, 2.5, 2); il.position.set(0, 1.7, -.2); g.add(il);
  // back door (right side, -x) that can open
  const door = new THREE.Group(); door.position.set(-.97, 0, -.2); g.add(door);
  const dp = box(.08, .95, 1.1, body, 0, .82, -.55); door.add(dp);
  g.userData = { wheels, door, seats: { driver: [.45, .35, .3], pass: [-.45, .35, .3], backL: [.5, .35, -.85], backM: [0, .35, -.85], backR: [-.5, .35, -.85] } };
  return g;
}
const seatPos = (carObj, seat) => { const s = carObj.userData.seats[seat]; return [carObj.position.x + s[0], carObj.position.y + s[1], carObj.position.z + s[2]]; };

// ---------- highway ----------
export function buildHighway() {
  const g = new THREE.Group(), ud = g.userData;
  const roadT = canvasTex(256, 512, (c, w, h) => { speckle('#3b3c40', ['#333438', '#46474b', '#2c2d31'], 2500, 8)(c, w, h); c.fillStyle = '#f2f2f2'; c.fillRect(w / 2 - 5, 0, 10, h * .45); c.fillStyle = '#e8c12e'; c.fillRect(8, 0, 8, h); c.fillRect(w - 16, 0, 8, h); }, { repeat: [1, 20] });
  ud.roadT = roadT;
  g.add(box(8, .1, 220, mat('#fff', { map: roadT, rough: .8, unique: true }), 0, -.05, 0, { cast: false }));
  const grass = canvasTex(256, 256, speckle('#5e7a3a', ['#4f6a30', '#6f8a46', '#56713a'], 2500, 2), { repeat: [10, 60] });
  ud.grassT = grass;
  g.add(box(120, .05, 220, mat('#fff', { map: grass, rough: 1, unique: true }), 0, -.12, 0, { cast: false }));
  // sky + sun
  const skyT = canvasTex(64, 512, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#1d1d4a'); gr.addColorStop(.45, '#7a3f7a'); gr.addColorStop(.72, '#f07a4a'); gr.addColorStop(.86, '#ffcf7a'); gr.addColorStop(1, '#ffe3a8'); c.fillStyle = gr; c.fillRect(0, 0, w, h); });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(150, 24, 16), new THREE.MeshBasicMaterial({ map: skyT, side: THREE.BackSide, fog: false })); g.add(sky);
  const sun = new THREE.Mesh(new THREE.CircleGeometry(7, 32), new THREE.MeshBasicMaterial({ color: '#fff0c0', fog: false })); sun.position.set(-20, 9, 120); sun.rotation.y = Math.PI; g.add(sun);
  // hills
  const r = rng(4);
  for (let i = 0; i < 16; i++) { const z = 40 + r() * 80, x = (r() - .5) * 200; g.add(box(20 + r() * 30, 6 + r() * 14, 12, mat(i % 2 ? '#3b3a5c' : '#4a3f62'), x, 2, z, { cast: false })); }
  // scrolling trees + posts
  ud.movers = [];
  for (let i = 0; i < 44; i++) { const side = i % 2 ? 1 : -1; const tr = tree(2.6 + r() * 2.2, r() < .5 ? '#2f5d3a' : '#24492f'); tr.position.set(side * (6.5 + r() * 14), 0, -60 + i * 3); g.add(tr); ud.movers.push(tr); }
  for (let i = 0; i < 12; i++) { const p = box(.1, 1, .1, '#d9d9d9', (i % 2 ? 1 : -1) * 4.4, .5, -60 + i * 10, { cast: false }); p.add(box(.12, .1, .06, glow('#ff9a2a', 1.5), 0, .45, -.06, { cast: false })); g.add(p); ud.movers.push(p); }
  g.add(new THREE.HemisphereLight('#ffb48a', '#2c2240', .55));
  const sunL = new THREE.DirectionalLight('#ffb070', 2.0); sunL.position.set(-10, 6, 30); sunL.castShadow = true; sunL.shadow.mapSize.set(1024, 1024); Object.assign(sunL.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: 1, far: 60 }); sunL.target.position.set(0, 0, -4); g.add(sunL); g.add(sunL.target);
  ud.carA = car('#b8342c', 'carA'); ud.carA.position.set(1.9, 0, 4); g.add(ud.carA);
  ud.carB = car('#2a7f8f', 'carB'); ud.carB.position.set(1.9, 0, -6); g.add(ud.carB);
  ud.update = t => {
    const v = 22; roadT.offset.y = -t * v / 11; grass.offset.y = -t * v / 3.6;
    ud.movers.forEach(m => { m.position.z = ((m.userData.z0 ??= m.position.z) - t * v + 6000 - (-60)) % 132 + -60; });
    [ud.carA, ud.carB].forEach((c, i) => { c.userData.wheels.forEach(w => w.rotation.x = t * v / .38); c.position.y = Math.sin(t * 9 + i) * .012; });
  };
  return g;
}

// ---------- gas station ----------
export function buildGas() {
  const g = new THREE.Group(), ud = g.userData;
  const asph = canvasTex(256, 256, speckle('#3a3b3f', ['#323337', '#45464b', '#2b2c30'], 2500, 12), { repeat: [16, 16] });
  g.add(box(80, .1, 80, mat('#fff', { map: asph, rough: .85, unique: true }), 0, -.05, 0, { cast: false }));
  const skyT = canvasTex(64, 512, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#141436'); gr.addColorStop(.5, '#5b2f6b'); gr.addColorStop(.78, '#d8603e'); gr.addColorStop(1, '#f3a65a'); c.fillStyle = gr; c.fillRect(0, 0, w, h); });
  g.add(new THREE.Mesh(new THREE.SphereGeometry(120, 24, 16), new THREE.MeshBasicMaterial({ map: skyT, side: THREE.BackSide, fog: false })));
  // canopy
  g.add(box(12, .5, 8, mat('#e8e8ea'), 0, 4.6, 0));
  g.add(box(12.1, .35, 8.1, mat('#d42a2a'), 0, 4.95, 0));
  for (const x of [-3, 3]) for (const z of [-2, 2]) g.add(box(.25, 4.4, .25, '#cfd3d8', x * 1.4, 2.2, z * 1.2));
  for (let x = -5; x <= 5; x += 2.5) for (const z of [-2.5, 0, 2.5]) g.add(box(1.4, .04, .7, glow('#f3fbff', 1.4), x, 4.33, z, { cast: false }));
  for (const x of [-3, 3]) { const l = new THREE.PointLight('#eef6ff', 5, 14, 1.6); l.position.set(x, 4.0, 0); g.add(l); }
  // pumps
  for (const x of [-5.8, 0, 5.8]) {
    g.add(box(1.2, .2, 3, '#9aa0a8', x, .1, 0));
    for (const z of [-.7, .7]) { const p = new THREE.Group(); p.position.set(x, .2, z); g.add(p); p.add(box(.6, 1.7, .5, '#e9e9ec', 0, .85, 0)); p.add(box(.62, .4, .52, '#d42a2a', 0, 1.6, 0)); const sT = canvasTex(64, 48, (c, w, h) => { c.fillStyle = '#021'; c.fillRect(0, 0, w, h); c.fillStyle = '#7dff9a'; c.font = '700 16px monospace'; c.fillText('$0.00', 6, 28); }); const s = new THREE.Mesh(new THREE.PlaneGeometry(.36, .22), new THREE.MeshStandardMaterial({ map: sT, emissive: '#fff', emissiveMap: sT, emissiveIntensity: 1.2 })); s.position.set(0, 1.15, z > 0 ? .26 : -.26); if (z < 0) s.rotation.y = Math.PI; p.add(s); }
  }
  // store
  g.add(box(16, 3.6, 6, mat('#d9cdb8'), 0, 1.8, -12));
  g.add(box(16.2, .6, 6.2, mat('#d42a2a'), 0, 3.7, -12));
  for (let x = -6; x <= 6; x += 3) { const w = box(2.4, 1.8, .05, glow('#fff0c8', 1.6), x, 1.5, -8.97, { cast: false }); g.add(w); }
  const sT = canvasTex(512, 96, (c, w, h) => { c.fillStyle = '#d42a2a'; c.fillRect(0, 0, w, h); c.fillStyle = '#fff'; c.font = '900 66px Inter'; c.textAlign = 'center'; c.fillText('QUIK FUEL', w / 2, 72); });
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(5, .6), new THREE.MeshStandardMaterial({ map: sT, emissive: '#fff', emissiveMap: sT, emissiveIntensity: 1 })); sign.position.set(0, 3.7, -8.88); g.add(sign);
  const pl = new THREE.PointLight('#ffd9a0', 4, 12, 1.6); pl.position.set(0, 2, -7.5); g.add(pl);
  // price sign
  g.add(box(.3, 7, .3, '#888', -11, 3.5, 6));
  const pT = canvasTex(256, 320, (c, w, h) => { c.fillStyle = '#111'; c.fillRect(0, 0, w, h); c.fillStyle = '#d42a2a'; c.fillRect(0, 0, w, 70); c.fillStyle = '#fff'; c.font = '900 50px Inter'; c.textAlign = 'center'; c.fillText('FUEL', w / 2, 52); c.fillStyle = '#ffcf3a'; c.font = '700 64px monospace'; c.fillText('3.69', w / 2, 160); c.fillText('3.99', w / 2, 260); });
  const ps = new THREE.Mesh(new THREE.BoxGeometry(2.4, 3, .3), new THREE.MeshStandardMaterial({ map: pT, emissive: '#fff', emissiveMap: pT, emissiveIntensity: 1.1 })); ps.position.set(-11, 7.5, 6); g.add(ps);
  // trees + lamp posts silhouettes
  const r = rng(31);
  for (let i = 0; i < 20; i++) { const t = tree(3 + r() * 3, '#1d2f2a'); t.position.set((r() - .5) * 60, 0, -22 - r() * 25); g.add(t); }
  g.add(new THREE.HemisphereLight('#8f6fc0', '#2a2030', .35));
  const fill = new THREE.PointLight('#ffc89a', 5, 14, 1.5); fill.position.set(1, 3.2, 8); g.add(fill);
  const sunL = new THREE.DirectionalLight('#ff9a5a', 1.4); sunL.position.set(-18, 7, 20); sunL.castShadow = true; sunL.shadow.mapSize.set(1024, 1024); Object.assign(sunL.shadow.camera, { left: -12, right: 12, top: 10, bottom: -10, near: 1, far: 60 }); g.add(sunL); g.add(sunL.target);
  ud.carA = car('#b8342c', 'carA2'); ud.carA.position.set(-2.9, 0, 0); g.add(ud.carA);
  ud.carB = car('#2a7f8f', 'carB2'); ud.carB.position.set(2.9, 0, 0); g.add(ud.carB);
  // seatbelt + chips in car B back seat (right side, the door side)
  const belt = ud.belt = new THREE.Group(); ud.carB.add(belt);
  const strap = box(.06, .85, .02, '#1c1c1c', 0, 0, 0); strap.rotation.z = .75; strap.position.set(-.48, 1.0, -1.05); belt.add(strap);
  belt.add(box(.06, .5, .02, '#1c1c1c', -.5, .8, -1.06).rotateZ(-1.2));
  belt.add(box(.09, .06, .05, '#b8b8c0', -.22, .78, -1.04));
  const chips = ud.chips = new THREE.Group(); ud.carB.add(chips); chips.position.set(-.5, .76, -.8); chips.rotation.set(-.2, .4, 0);
  const cT = canvasTex(128, 160, (c, w, h) => { c.fillStyle = '#f2c230'; c.fillRect(0, 0, w, h); c.fillStyle = '#d42a2a'; c.fillRect(0, 50, w, 50); c.fillStyle = '#fff'; c.font = '900 30px Inter'; c.textAlign = 'center'; c.fillText('CRUNCH', w / 2, 85); });
  const bag = new THREE.Mesh(new THREE.BoxGeometry(.28, .05, .36), [mat('#f2c230'), mat('#f2c230'), new THREE.MeshStandardMaterial({ map: cT, roughness: .5, metalness: .3 }), mat('#f2c230'), mat('#f2c230'), mat('#f2c230')]); bag.castShadow = true; chips.add(bag);
  for (let i = 0; i < 6; i++) chips.add(box(.05, .015, .05, '#e8b84a', -.2 + r() * .1, -.02, .2 + r() * .15).rotateY(r() * 3));
  return g;
}

const ep = {
  key: 'ep3', brand: 'GLITCH FILES', tag: 'GLITCH FILES · EP 3', title: 'CAR TWO', tint: [1.03, .99, .97],
  speakers: {
    jonah: { name: 'JONAH', role: 'NARRATION', hi: '#a9b8ff' },
    theo: { name: 'THEO', role: 'DRIVER, CAR TWO', hi: '#8ff0b0', color: '#8ff0b0' },
    unk: { name: 'UNKNOWN NUMBER', role: 'TEXT', hi: '#ff7a8a', color: '#ff7a8a' },
  },
  init(E) {
    E.sets.road = buildHighway(); E.sets.gas = buildGas();
    for (const [k, o] of Object.entries(FRIENDS)) E.cast[k] = new Char({ name: k, ...o });
    E.cast.six = new Char({ name: 'six', skin: '#4a4650', hair: '#0a0a0c', hairStyle: 'short', top: '#1b1b22', pants: '#141418', shoes: '#0b0b0b' });
    const P = E.props;
    P.phone = phone(lockScreen); P.phoneMode = 'lock';
  },
};

// ---------- staging ----------
const SC = .86;
const inCar = (S, who, carObj, seat, o = {}) => { const p = seatPos(carObj, seat); S.c[who].pose({ x: p[0], y: p[1] + carObj.position.y, z: p[2], ry: 0, sit: true, seatH: .45, scale: SC, t: S.t, ...o }); };
const laugh = (S, k) => ({ expr: 'happy', head: [Math.sin(S.t * 3 + k) * .25, Math.sin(S.t * 9 + k) * .06 - .05] });
const carsDriving = (S, o = {}) => {
  const ud = S.set.userData;
  inCar(S, 'jonah', ud.carA, 'driver', { armR: [-1.1, .1], armL: [-1.1, -.1], ...(o.jonah || {}) });
  inCar(S, 'priya', ud.carA, 'pass', o.priya || laugh(S, 1));
  inCar(S, 'marcus', ud.carA, 'backM', o.marcus || laugh(S, 2));
  inCar(S, 'theo', ud.carB, 'driver', { armR: [-1.1, .1], armL: [-1.1, -.1], ...(o.theo || laugh(S, 3)) });
  inCar(S, 'lena', ud.carB, 'pass', o.lena || laugh(S, 4));
  if (o.six !== false) inCar(S, 'six', ud.carB, 'backR', { expr: 'blank', noBlink: true, glitch: o.sixGlitch ?? .35, ...laugh(S, 5), ...(o.six || {}) });
};
// standing circle at the gas station (z ~ 4.2 in front of the cars)
const RING = { jonah: [-.2, 5.6, Math.PI], priya: [-1.6, 4.6, 2.2], marcus: [-1.2, 3.3, .7], lena: [.9, 3.2, -.6], theo: [1.5, 4.6, -2.0] };
const stand = (S, who, o = {}) => { const [x, z, ry] = RING[who]; S.c[who].pose({ x, z, ry, t: S.t, ...o }); };
const ringAll = (S, o = {}) => Object.keys(RING).forEach(k => stand(S, k, { expr: o.expr ?? 'neutral', ...(o[k] || {}) }));
const phoneIn = (S, who, mode, o = {}) => {
  const P = S.p, ph = P.phone, c = S.c[who];
  if (P.phoneMode !== mode) { P.phoneMode = mode; redraw(ph.userData.tex, mode === 'photo' ? photoScreen(false) : mode === 'zoom' ? photoScreen(true) : mode === 'text' ? textScreen : lockScreen); }
  if (ph.parent !== c.handR) c.hold(ph);
  ph.position.set(-.02, -.06, .08); ph.rotation.set(o.rx ?? 1.45, 0, 0); ph.visible = true;
};
const roadAmb = 'car';

ep.beats = [
  { spk: 'jonah', text: 'Six of us drove to the lake for my birthday. Halfway there, we realized there were only five.', hold: .3,
    shots: [
      { set: 'road', w: 1.3, amb: 'road', act: (S, u) => { carsDriving(S); },
        cam: { p: [-2.6, 2.6, -14], p2: [-1.8, 2.2, -9], l: [1.9, 1.0, -2], l2: [1.9, 1.0, 1], fov: 40, ap: .0015 } },
      { set: 'gas', w: 1, amb: 'gas', act: (S, u) => { ringAll(S, { expr: 'worried' }); },
        cam: { p: [4.6, 3.4, 8.8], p2: [3.3, 3.0, 7.9], l: [0, 1.2, 4.3], fov: 40, ap: .002 }, fx: { glitch: [[1.5, .4, 1]] }, sfx: [[1.5, 'hit', .7]] },
    ] },
  { spk: 'jonah', text: "Too many for one car, so we took two. Me, Priya and Marcus in mine. Lena, Theo... and someone else in Theo's.",
    shots: [
      { set: 'road', w: 1, amb: 'road', act: (S) => carsDriving(S),
        cam: { p: [6, 9, -16], p2: [4.5, 8, -10], l: [1.9, .5, -2], fov: 42, ap: .001 } },
      { set: 'road', w: 1.1, amb: roadAmb, act: (S) => carsDriving(S, { jonah: { expr: 'happy', head: [-.4, 0] } }),
        cam: { p: [1.9, 1.55, 4 + 1.95], p2: [1.9, 1.55, 4 + 1.8], l: [1.9, 1.15, 4 - .7], fov: 56, ap: .002 } },
      { set: 'road', w: 1.4, amb: roadAmb, act: (S, u) => carsDriving(S, { sixGlitch: .25 + .4 * smooth(u) }),
        cam: { p: [1.9, 1.5, -6 + .75], p2: [1.88, 1.45, -6 + .55], l: [1.4, 1.25, -6 - .85], fov: 46, ap: .004 }, fx: { hum: 1 } },
    ] },
  { spk: 'jonah', text: 'Three hours of music, snacks, jokes. Everybody laughing.', flag: '3 HOURS IN',
    shots: [
      { set: 'road', w: 1, amb: roadAmb, act: (S, u) => carsDriving(S, { lena: { expr: 'happy', armR: [-1.4, .6], twist: .6, head: [1.2, 0] } }),
        cam: { p: [-.4, 1.5, -6 - .2], p2: [-.2, 1.45, -6 - .5], l: [1.55, 1.3, -6 - .3], fov: 40, ap: .003 }, sfx: [[.4, 'chips', .7]] },
      { set: 'road', w: 1, amb: 'road', act: (S) => carsDriving(S),
        cam: { p: [-1.4, 1.2, 9], p2: [-1.0, 1.0, 6], l: [1.9, 1, 2], l2: [1.9, 1, -3], fov: 38, ap: .0015 } },
    ] },
  { spk: 'jonah', text: 'We pulled into a gas station at sunset, and everyone got out to stretch.', flag: 'QUIK FUEL · 6:47 PM',
    shots: [
      { set: 'gas', w: 1.2, amb: 'gas', act: (S, u) => { const ud = S.set.userData; const k = easeOut(u * 1.15); ud.carA.position.z = lerp(-16, 0, k); ud.carB.position.z = lerp(-24, 0, easeOut(u * 1.05)); [ud.carA, ud.carB].forEach(c => c.userData.wheels.forEach(w => w.rotation.x = c.position.z * -2.6)); ud.carB.userData.door.rotation.y = 0; },
        cam: { p: [9, 1.6, 9], p2: [7, 1.8, 8], l: [0, 1.0, -2], l2: [1, 1.0, 0], fov: 42, ap: .0015 } },
      { set: 'gas', w: 1, act: (S, u) => { const ud = S.set.userData; ud.carA.position.z = 0; ud.carB.position.z = 0; const k = smooth(u); ringAll(S, { expr: 'happy', jonah: { armL: [-2.8 * k, -.2], armR: [-2.8 * k, .2] }, theo: { armL: [-2.7 * k, -.3], armR: [-2.7 * k, .3] } }); },
        cam: { p: [2.5, 1.9, 10.5], p2: [1.6, 1.8, 9.3], l: [0, 1.4, 4.3], fov: 40, ap: .0025 }, sfx: [[.1, 'cardoor', .8], [.5, 'cardoor', .7], [.8, 'cardoor', .6]] },
    ] },
  { spk: 'jonah', text: 'I counted heads for snacks. Five.',
    shots: [
      { set: 'gas', w: 1.6, act: (S, u) => { ringAll(S, { expr: 'happy', jonah: { armR: [-1.5, 0], ry: Math.PI + lerp(-.9, .9, u), expr: 'neutral' } }); },
        cam: { p: [-.2, 2.05, 5.95], l: S => { const a = lerp(-.9, .9, smooth(S.u)); return [-.2 + Math.sin(Math.PI + a) * 3, 1.55, 5.6 + Math.cos(Math.PI + a) * 3]; }, fov: 44, ap: .0025, shake: .6 } },
      { set: 'gas', w: 1, act: (S) => ringAll(S, { expr: 'neutral' }),
        cam: { p: [0, 8.5, 6.5], p2: [0, 7.8, 5.6], l: [0, 0, 4.3], fov: 42, ap: .001 }, fx: { glitch: [[.25, .25, .7]] }, sfx: [[.25, 'sting', .5]] },
    ] },
  { spk: 'jonah', text: 'Theo laughed.',
    shots: [{ set: 'gas', w: 1, act: (S) => ringAll(S, { theo: { expr: 'happy', head: [0, -.1] } }), cam: { p: S => rel(S.c.theo.head, S.c.theo, .4, .15, 2.0), p2: S => rel(S.c.theo.head, S.c.theo, .25, .2, 1.6), l: S => wp(S.c.theo.head, 0, .22, 0), fov: 34, ap: .005 } }] },
  { spk: 'theo', text: '"Who\'s still in my car?"',
    shots: [{ set: 'gas', w: 1, act: (S, u) => ringAll(S, { theo: { expr: 'happy', ry: lerp(-2.0, -.4, smooth(u)), armR: [-1.4, .2] } }), cam: { p: [-.5, 1.9, 7.6], p2: [-.1, 1.85, 7.1], l: [1.6, 1.8, 4.5], fov: 36, ap: .003 } }] },
  { spk: 'jonah', text: 'He opened the back door.',
    shots: [{ set: 'gas', w: 1, act: (S, u) => { const ud = S.set.userData; ringAll(S, { theo: { visible: false } }); const k = smooth(seg(u, .35, .8)); ud.carB.userData.door.rotation.y = k * 1.1; S.c.theo.pose({ x: 1.15, z: lerp(2.4, -1.5, smooth(seg(u, 0, .45))), ry: u < .45 ? Math.PI : Math.PI / 2, walk: u < .45 ? S.t : null, t: S.t, armR: [-1.0 * k, .3], expr: 'neutral' }); },
      cam: { p: [-.1, 2.6, -3.6], p2: [.3, 2.4, -3.1], l: [1.9, 1.0, -.7], fov: 40, ap: .003 }, sfx: [[.4, 'cardoor', .9]] }] },
  { spk: 'jonah', text: 'Nobody. But the seatbelt was still buckled. And there was an open bag of chips on the seat.',
    shots: [
      { set: 'gas', w: 1, act: (S) => { S.set.userData.carB.userData.door.rotation.y = 1.1; S.c.theo.pose({ x: 1.15, z: -1.5, ry: Math.PI / 2 - .3, t: S.t, expr: 'shocked', armR: [-1.0, .3], head: [-.3, .3] }); },
        cam: { p: [.8, 2.7, -3.5], p2: [1.0, 2.45, -3.1], l: [2.45, .85, -.9], fov: 40, ap: .003 }, fx: { glitch: [[0, .18, .5]] } },
      { set: 'gas', w: 1.1, act: (S) => { S.set.userData.carB.userData.door.rotation.y = 1.1; },
        cam: { p: [1.45, 1.4, -.95], p2: [1.7, 1.28, -.97], l: [2.6, .82, -1.02], fov: 38, ap: .007 }, sfx: [[.4, 'seatbelt', .9]] },
      { set: 'gas', w: 1, act: (S) => { S.set.userData.carB.userData.door.rotation.y = 1.1; },
        cam: { p: [1.6, 1.3, -.6], p2: [1.8, 1.15, -.65], l: [2.4, .76, -.8], fov: 36, ap: .008 }, sfx: [[.2, 'chips', .8]] },
    ] },
  { spk: 'jonah', text: "Here's the thing. All five of us remember a sixth person. Sitting back there. Laughing at our jokes.", flag: 'WHAT WE REMEMBER', flagColor: '#ffcf5a',
    shots: [
      { set: 'gas', w: 1, act: (S, u) => { ringAll(S, { expr: 'worried' }); }, cam: { p: [0, 2.2, 9.5], p2: [0, 2.0, 8.2], l: [0, 1.4, 4.3], fov: 38, ap: .002 } },
      { set: 'road', w: 1.6, amb: roadAmb, act: (S, u) => carsDriving(S, { six: { expr: 'happy', head: [Math.sin(S.t * 3) * .25, Math.sin(S.t * 9) * .08] }, sixGlitch: .15 + .35 * smooth(u) }),
        cam: { p: [1.9, 1.5, -6 + .55], p2: [1.85, 1.48, -6 + .4], l: [1.4, 1.3, -6 - .85], fov: 46, ap: .004 }, fx: { tint: [1.12, 1.0, .82], hum: 1, glitch: [[2.2, .3, .8]] } },
    ] },
  { spk: 'jonah', text: 'Nobody can remember a name. Or a face.',
    shots: [
      { set: 'gas', w: 1, act: (S) => ringAll(S, { expr: 'worried' }), cam: { p: S => rel(S.c.lena.head, S.c.lena, .35, .15, 2.0), p2: S => rel(S.c.lena.head, S.c.lena, .2, .2, 1.6), l: S => wp(S.c.lena.head, 0, .25, 0), fov: 34, ap: .005 } },
      { set: 'gas', w: 1, act: (S) => ringAll(S, { expr: 'scared' }), cam: { p: S => rel(S.c.marcus.head, S.c.marcus, -.3, .15, 2.0), p2: S => rel(S.c.marcus.head, S.c.marcus, -.2, .2, 1.6), l: S => wp(S.c.marcus.head, 0, .25, 0), fov: 34, ap: .005 }, fx: { glitch: [[.6, .3, .8]] } },
    ] },
  { spk: 'jonah', text: 'Then Priya pulled up the group photo we took that morning. Six people.',
    shots: [
      { set: 'gas', w: 1, act: (S, u) => { ringAll(S, { expr: 'worried', priya: { armR: [-1.3, .4], head: [0, .4], expr: 'worried' } }); phoneIn(S, 'priya', 'photo'); },
        cam: { p: S => rel(S.c.priya.head, S.c.priya, .75, .05, 1.4), p2: S => rel(S.c.priya.head, S.c.priya, .6, .05, 1.1), l: S => wp(S.p.phone, 0, .15, 0), fov: 38, ap: .004 } },
      { set: 'gas', w: 1.2, act: (S) => { ringAll(S, { priya: { armR: [-1.3, .4], head: [0, .4], expr: 'worried' } }); phoneIn(S, 'priya', 'photo'); },
        cam: { p: S => rel(S.p.phone, S.c.priya, .1, .26, .3), p2: S => rel(S.p.phone, S.c.priya, .05, .2, .22), l: S => wp(S.p.phone), fov: 30, ap: .008 } },
    ] },
  { spk: 'jonah', text: 'Five of us are sharp. The sixth is smeared, like he moved during the shot.',
    shots: [
      { set: 'gas', w: 1, act: (S) => { ringAll(S, { priya: { armR: [-1.3, .4], head: [0, .4], expr: 'worried' } }); phoneIn(S, 'priya', 'photo'); },
        cam: { p: S => rel(S.p.phone, S.c.priya, .04, .19, .2), p2: S => rel(S.p.phone, S.c.priya, .03, .15, .16), l: S => wp(S.p.phone), fov: 30, ap: .009 } },
      { set: 'gas', w: 1.1, act: (S) => { ringAll(S, { priya: { armR: [-1.3, .4], head: [0, .4], expr: 'scared' } }); phoneIn(S, 'priya', 'zoom'); },
        cam: { p: S => rel(S.p.phone, S.c.priya, .03, .15, .16), p2: S => rel(S.p.phone, S.c.priya, .02, .13, .13), l: S => wp(S.p.phone), fov: 30, ap: .01 }, fx: { glitch: [[.5, .25, .6]] }, sfx: [[.5, 'sting', .6]] },
    ] },
  { spk: 'jonah', text: "That's when my phone buzzed. Unknown number.",
    shots: [
      { set: 'gas', w: 1, act: (S, u, lt) => { ringAll(S, { jonah: { armR: [-1.3, .4], head: [0, .4], expr: 'scared' } }); phoneIn(S, 'jonah', 'lock'); S.p.phone.position.x = -.02 + Math.sin(lt * 70) * .004 * (Math.sin(lt * 16) > 0); },
        cam: { p: S => rel(S.p.phone, S.c.jonah, .12, .28, .35), p2: S => rel(S.p.phone, S.c.jonah, .06, .2, .24), l: S => wp(S.p.phone), fov: 32, ap: .007 }, sfx: [[0, 'buzz', 1]] },
    ] },
  { spk: 'unk', text: '"You left without me."', hold: 1.4, tail: .6,
    shots: [
      { set: 'gas', w: 1, act: (S) => { ringAll(S, { jonah: { armR: [-1.3, .4], head: [0, .4], expr: 'scared' } }); phoneIn(S, 'jonah', 'text'); },
        cam: { p: S => rel(S.p.phone, S.c.jonah, .04, .2, .2), p2: S => rel(S.p.phone, S.c.jonah, .02, .15, .15), l: S => wp(S.p.phone), fov: 30, ap: .009 }, fx: { glitch: [[.1, .2, .6]] } },
      { set: 'gas', w: .9, act: (S) => { ringAll(S, { jonah: { expr: 'shocked', head: [0, 0] } }); S.p.phone.visible = false; },
        cam: { p: S => rel(S.c.jonah.head, S.c.jonah, .2, .2, 1.9), p2: S => rel(S.c.jonah.head, S.c.jonah, .1, .25, 1.45), l: S => wp(S.c.jonah.head, 0, .27, 0), fov: 32, ap: .006 }, fx: { glitch: [[.9, .6, 1.2]] }, sfx: [[.9, 'hit', 1]] },
    ] },
];
ep.end = { l1: 'GLITCH IN MEMORY...', l3: 'SOMEONE LEFT BEHIND?', cta: 'Follow for Part 2 ↓', dur: 3.6 };
ep.upload = {
  title: 'Six of us drove to the lake… only five arrived 🚗👤 #shorts',
  description: 'Six friends, two cars, three hours of jokes. At the gas station we counted heads: five. 🚗\nThe back seat was empty… but the seatbelt was still buckled. Then we looked at the group photo. 👤\nGlitch in memory… or someone left behind? 👇 Part 2 coming.\n\n#r-shortz #glitchfiles #glitchinthematrix #creepy #scarystories #roadtrip #missingperson #storytime #unexplained #animation #shorts #fyp',
  tags: 'r-shortz, glitchfiles, glitchinthematrix, creepy, scarystories, roadtrip, storytime, unexplained, animation, shorts, fyp',
};
export default ep;
