// GLITCH FILES · EP 2 — "The Receipt"
// Loosely inspired by a r/TalesFromRetail account of a silent customer; retold in our own words,
// names/places/details changed, and the original's description of his background left out.
import * as THREE from 'three';
import { Char, box, cyl, mat, glow, canvasTex, redraw, speckle, rrect, seg, smooth, easeOut, lerp, clamp, rng, lightbulb, wp, scrawl } from '../engine/lib.js';

function clockFace(h, m, s) {
  return (c, w) => {
    c.fillStyle = '#f6f1e4'; c.beginPath(); c.arc(w / 2, w / 2, w / 2 - 4, 0, 7); c.fill();
    c.lineWidth = 10; c.strokeStyle = '#2a2a2a'; c.stroke();
    c.fillStyle = '#222'; for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; c.fillRect(w / 2 + Math.sin(a) * w * .38 - 4, w / 2 - Math.cos(a) * w * .38 - 10, 8, 20); }
    const hand = (a, len, wd, col) => { c.save(); c.translate(w / 2, w / 2); c.rotate(a); c.fillStyle = col; c.fillRect(-wd / 2, -len, wd, len + 12); c.restore(); };
    hand((h % 12 + m / 60) / 12 * Math.PI * 2, w * .22, 12, '#1b1b1b'); hand(m / 60 * Math.PI * 2, w * .34, 8, '#1b1b1b'); hand(s / 60 * Math.PI * 2, w * .36, 3, '#d22');
  };
}
function receiptTex(c, w, h) {
  c.fillStyle = '#fbfaf5'; c.fillRect(0, 0, w, h);
  c.fillStyle = '#333'; c.textAlign = 'center'; c.font = '800 26px "Liberation Mono", monospace'; c.fillText('NITE OWL MART', w / 2, 46);
  c.font = '500 17px "Liberation Mono", monospace'; c.fillText('OPEN 24 HOURS', w / 2, 72);
  c.textAlign = 'left'; c.font = '500 19px "Liberation Mono", monospace';
  const L = ['TUE 4:04 AM   REG 1', '------------------', 'LED BULB 60W   3.49', 'LED BULB 60W   3.49', 'LED BULB 60W   3.49', '------------------', 'TOTAL         10.47', 'CASH (EXACT)  10.47', 'CHANGE         0.00', '', ' THANK YOU! COME', '   AGAIN SOON :)'];
  L.forEach((l, i) => c.fillText(l, 22, 120 + i * 30));
  for (let x = 30; x < w - 30; x += 7) c.fillRect(x, h - 60, (x * 7 % 4) + 1, 36);
}
function notebookTex(withLine) {
  return (c, w, h) => {
    c.fillStyle = '#f4f1e6'; c.fillRect(0, 0, w, h);
    c.strokeStyle = '#a9c2e0'; c.lineWidth = 2; for (let y = 60; y < h; y += 34) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); }
    c.strokeStyle = '#e39a9a'; c.beginPath(); c.moveTo(60, 0); c.lineTo(60, h); c.stroke(); c.moveTo(w / 2 + 60, 0); c.lineTo(w / 2 + 60, h); c.stroke();
    c.fillStyle = 'rgba(0,0,0,.18)'; c.fillRect(w / 2 - 3, 0, 6, h);
    const lines = ['Mon - restock chips', 'Tue - cooler buzzing', 'Tue 4:04 - him again', '  3 bulbs, exact coins', '  never talks', 'Wed - rain'];
    lines.forEach((l, i) => scrawl(c, l, 70, 52 + i * 34, 23, '#1d2c6e', i + 3));
    if (withLine) { scrawl(c, 'Wed Dec 17', w / 2 + 80, 120, 40, '#111', 41); scrawl(c, '4:04', w / 2 + 120, 196, 58, '#111', 42); }
  };
}
function coinFace(c, w) {
  const g = c.createRadialGradient(w * .4, w * .35, 10, w / 2, w / 2, w / 2); g.addColorStop(0, '#f2f4f7'); g.addColorStop(1, '#8e949c');
  c.fillStyle = g; c.fillRect(0, 0, w, w);
  c.strokeStyle = '#5a5f66'; c.lineWidth = 6; c.beginPath(); c.arc(w / 2, w / 2, w * .44, 0, 7); c.stroke(); c.beginPath(); c.arc(w / 2, w / 2, w * .33, 0, 7); c.stroke();
  // ring of unfamiliar glyphs
  const r = rng(77); c.fillStyle = '#4a4f56';
  for (let i = 0; i < 22; i++) { const a = i / 22 * Math.PI * 2; c.save(); c.translate(w / 2 + Math.cos(a) * w * .385, w / 2 + Math.sin(a) * w * .385); c.rotate(a + Math.PI / 2); const k = r() * 4 | 0; c.fillRect(-6, -9, 3, 18); if (k & 1) c.fillRect(-6, -9, 12, 3); if (k & 2) c.fillRect(3, -2, 3, 11); c.beginPath(); c.arc(4, 6, 3, 0, 7); if (k === 3) c.fill(); c.restore(); }
  // central symbol: an eye-like triangle with three rings
  c.strokeStyle = '#3b4046'; c.lineWidth = 7; c.beginPath(); c.moveTo(w / 2, w * .3); c.lineTo(w * .68, w * .62); c.lineTo(w * .32, w * .62); c.closePath(); c.stroke();
  c.beginPath(); c.arc(w / 2, w * .52, w * .06, 0, 7); c.stroke(); c.fillStyle = '#3b4046'; c.beginPath(); c.arc(w / 2, w * .52, w * .02, 0, 7); c.fill();
  c.font = '900 34px Inter'; c.textAlign = 'center'; c.fillText('2027', w / 2, w * .74);
}

export function buildShop(E) {
  const g = new THREE.Group(), ud = g.userData;
  const floorT = canvasTex(256, 256, (c, w, h) => { for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { c.fillStyle = (x + y) % 2 ? '#d9d4c7' : '#3c4a5a'; c.fillRect(x * 64, y * 64, 64, 64); } c.globalAlpha = .08; speckle('rgba(0,0,0,0)', ['#000', '#fff'], 900)(c, w, h); }, { repeat: [5, 4] });
  g.add(box(11, .1, 8, mat('#fff', { map: floorT, rough: .55, unique: true }), 0, -.05, -.5));
  const wallM = mat('#9fb09a'), wallT = canvasTex(256, 256, speckle('#9fb09a', ['#93a48e', '#a9b9a3'], 500, 4), { repeat: [4, 2] });
  const wallTM = mat('#fff', { map: wallT, unique: true });
  g.add(box(11, 3.4, .2, wallTM, 0, 1.7, -4.4)); g.add(box(.2, 3.4, 8, wallTM, -5.4, 1.7, -.5)); g.add(box(.2, 3.4, 8, wallTM, 5.4, 1.7, -.5));
  g.add(box(11, .15, 8, '#e9e6dc', 0, 3.45, -.5, { cast: false }));
  // front wall with door and window (rainy night outside)
  const front = new THREE.Group(); g.add(front);
  front.add(box(1.6, 3.4, .2, wallTM, -4.6, 1.7, 3.4)); front.add(box(1.4, 3.4, .2, wallTM, -1.3, 1.7, 3.4)); front.add(box(.6, 3.4, .2, wallTM, 5.1, 1.7, 3.4));
  front.add(box(4.2, .9, .2, wallTM, 2.4, .45, 3.4)); front.add(box(4.2, .6, .2, wallTM, 2.4, 3.1, 3.4)); front.add(box(5.6, .9, .2, wallTM, -2.6 + 1.3, 3.0, 3.4));
  ud.rainTex = canvasTex(256, 512, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#0b1730'); gr.addColorStop(1, '#1b2c4c'); c.fillStyle = gr; c.fillRect(0, 0, w, h); const r = rng(9); c.strokeStyle = 'rgba(170,200,255,.35)'; c.lineWidth = 1.2; for (let i = 0; i < 240; i++) { const x = r() * w, y = r() * h; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 3, y + 18 + r() * 20); c.stroke(); } for (let i = 0; i < 9; i++) { c.fillStyle = `rgba(255,${180 + r() * 60 | 0},120,.5)`; c.beginPath(); c.arc(r() * w, h * .55 + r() * h * .3, 3 + r() * 8, 0, 7); c.fill(); } }, { repeat: [2, 1] });
  const outside = new THREE.Mesh(new THREE.PlaneGeometry(14, 5), new THREE.MeshStandardMaterial({ map: ud.rainTex, emissive: '#fff', emissiveMap: ud.rainTex, emissiveIntensity: .9 }));
  outside.position.set(0, 1.8, 4.6); outside.rotation.y = Math.PI; g.add(outside);
  // window glass + neon OPEN sign
  const glass = new THREE.Mesh(new THREE.PlaneGeometry(4.2, 1.9), new THREE.MeshStandardMaterial({ color: '#89a6c8', transparent: true, opacity: .14, roughness: .05 })); glass.position.set(2.4, 1.85, 3.38); g.add(glass);
  const neonT = canvasTex(256, 96, (c, w, h) => { c.fillStyle = '#000'; c.fillRect(0, 0, w, h); c.font = '900 64px Inter'; c.textAlign = 'center'; c.fillStyle = '#ff3b6b'; c.shadowColor = '#ff3b6b'; c.shadowBlur = 16; c.fillText('OPEN', w / 2, 72); });
  const neon = new THREE.Mesh(new THREE.PlaneGeometry(1.1, .4), new THREE.MeshStandardMaterial({ map: neonT, emissive: '#fff', emissiveMap: neonT, emissiveIntensity: 2.2, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false })); neon.position.set(3.4, 2.3, 3.3); neon.rotation.y = Math.PI; g.add(neon);
  // door (glass with frame) at x=-2.9
  const door = ud.door = new THREE.Group(); door.position.set(-3.65, 0, 3.4); g.add(door);
  door.add(box(.08, 2.6, .08, '#555b63', 0, 1.3, 0)); door.add(box(1.5, .08, .08, '#555b63', .75, 2.6, 0)); door.add(box(1.5, .08, .08, '#555b63', .75, .04, 0)); door.add(box(.08, 2.6, .08, '#555b63', 1.5, 1.3, 0));
  const dg = new THREE.Mesh(new THREE.PlaneGeometry(1.42, 2.5), new THREE.MeshStandardMaterial({ color: '#8aa6c6', transparent: true, opacity: .18 })); dg.position.set(.75, 1.3, 0); door.add(dg);
  g.add(box(1.7, .8, .2, wallTM, -2.9, 3.0, 3.4));
  const bell = new THREE.Mesh(new THREE.SphereGeometry(.07, 10, 8, 0, Math.PI * 2, 0, Math.PI / 2), mat('#d4a53a', { metal: .9, rough: .3 })); bell.position.set(-2.9, 2.5, 3.2); bell.rotation.x = Math.PI; g.add(bell); ud.bell = bell;
  // back shelves full of stock
  const r = rng(21); const colors = ['#e74c3c', '#f1c40f', '#3498db', '#2ecc71', '#e67e22', '#9b59b6', '#ecf0f1', '#1abc9c', '#ff6f91', '#34495e'];
  const shelfRow = (x0, x1, z, rot) => {
    const grp = new THREE.Group(); grp.position.set((x0 + x1) / 2, 0, z); grp.rotation.y = rot; g.add(grp); const L = x1 - x0;
    grp.add(box(L, 2.4, .1, '#6b7078', 0, 1.2, -.25));
    for (let i = 0; i < 5; i++) {
      const y = .15 + i * .5; grp.add(box(L, .04, .5, '#8a9098', 0, y, 0));
      for (let x = -L / 2 + .08; x < L / 2 - .1;) { const w = .1 + r() * .14, h = .18 + r() * .2; grp.add(box(w, h, .14 + r() * .15, mat(colors[r() * colors.length | 0], { rough: .6 }), x + w / 2, y + .02 + h / 2, .02, { cast: false })); x += w + .02; }
    }
  };
  shelfRow(-5, -1.6, -4.0, 0); shelfRow(2.6, 5.2, -4.0, 0);
  { const z0 = -3, z1 = 1.8; const tmp = shelfRow; tmp(-z1, -z0, 0, 0); const grp = g.children[g.children.length - 1]; grp.position.set(-5.05, 0, (z0 + z1) / 2); grp.rotation.y = Math.PI / 2; } // side wall
  // fridge glowing on right
  for (let i = 0; i < 3; i++) {
    const fx = 5.0, fz = -2.6 + i * 1.1;
    g.add(box(.6, 2.5, 1.05, '#d0d4d8', fx, 1.25, fz));
    const fg = new THREE.Mesh(new THREE.PlaneGeometry(.95, 2.1), new THREE.MeshStandardMaterial({ color: '#dff6ff', emissive: '#bfeaff', emissiveIntensity: .9, roughness: .1 })); fg.position.set(fx - .31, 1.3, fz); fg.rotation.y = -Math.PI / 2; g.add(fg);
    for (let k = 0; k < 4; k++) for (let j = 0; j < 4; j++) g.add(box(.12, .26, .12, mat(colors[(i * 4 + j + k) % colors.length]), fx - .38, .5 + k * .5, fz - .3 + j * .2, { cast: false }));
  }
  // counter
  g.add(box(3.4, 1.0, .7, mat('#6e4a2f', { rough: .7 }), .5, .5, -1.0));
  g.add(box(3.5, .06, .78, mat('#bdb6a6', { rough: .6 }), .5, 1.03, -1.0));
  g.add(box(.7, .9, .7, mat('#6e4a2f'), -1.6, .45, -1.7));
  // register
  const reg = new THREE.Group(); reg.position.set(1.45, 1.06, -1.1); g.add(reg);
  reg.add(box(.5, .16, .4, '#2b2e33', 0, .08, 0)); reg.add(box(.42, .1, .3, '#3a3e44', 0, .2, .02));
  const scrT = canvasTex(128, 64, (c, w, h) => { c.fillStyle = '#062'; c.fillRect(0, 0, w, h); c.fillStyle = '#7dff9a'; c.font = '700 26px "Liberation Mono", monospace'; c.fillText('10.47', 18, 42); });
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(.28, .14), new THREE.MeshStandardMaterial({ map: scrT, emissive: '#fff', emissiveMap: scrT, emissiveIntensity: 1.4 })); scr.position.set(0, .42, -.08); scr.rotation.x = -.3; reg.add(scr); reg.add(box(.05, .2, .05, '#2b2e33', 0, .3, -.12));
  // receipt printer
  const pr = new THREE.Group(); pr.position.set(1.95, 1.06, -1.15); g.add(pr); ud.printer = pr;
  pr.add(box(.22, .14, .26, '#d9dade', 0, .07, 0)); pr.add(box(.16, .01, .02, '#111', 0, .145, .06));
  // candy rack + lottery
  for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) g.add(box(.12, .03, .18, mat(colors[(i + j * 3) % colors.length]), -.9 + i * .14, 1.08 + j * .0, -.75 - j * .0, { cast: false }));
  // clock on back wall
  ud.clockTex = canvasTex(256, 256, clockFace(4, 3, 50));
  const clock = new THREE.Mesh(new THREE.CircleGeometry(.36, 40), new THREE.MeshStandardMaterial({ map: ud.clockTex, roughness: .5 })); clock.position.set(.55, 2.85, -4.28); g.add(clock); ud.clock = clock;
  ud.setClock = (h, m, s) => { const k = `${h}:${m}:${s | 0}`; if (ud.clockK !== k) { ud.clockK = k; redraw(ud.clockTex, clockFace(h, m, s | 0)); } };
  // sign above shelves
  const signT = canvasTex(512, 96, (c, w, h) => { c.fillStyle = '#123'; c.fillRect(0, 0, w, h); c.fillStyle = '#ffd54a'; c.font = '900 60px Inter'; c.textAlign = 'center'; c.fillText('NITE OWL MART', w / 2, 70); });
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(2.4, .45), new THREE.MeshStandardMaterial({ map: signT, emissive: '#fff', emissiveMap: signT, emissiveIntensity: .8 })); sign.position.set(-3.2, 2.95, -4.28); g.add(sign);
  // lights: two pendant lamps over the counter + tubes
  for (const x of [-.2, 1.3]) {
    g.add(box(.02, .7, .02, '#222', x, 3.05, -1.0, { cast: false }));
    const shade = new THREE.Mesh(new THREE.ConeGeometry(.28, .22, 16, 1, true), mat('#1f3b2e', { double: true })); shade.position.set(x, 2.62, -1.0); g.add(shade);
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(.07, 12, 8), glow('#fff2cc', 3)); bulb.position.set(x, 2.55, -1.0); g.add(bulb);
    const l = new THREE.PointLight('#ffd9a0', 2.2, 6, 2); l.position.set(x, 2.45, -1.0); g.add(l);
  }
  for (const x of [-3, 3]) g.add(box(1.6, .05, .16, glow('#eaffff', 1.5), x, 3.36, -2.5, { cast: false }));
  const fl = new THREE.PointLight('#d8f2ff', 2.5, 9, 1.6); fl.position.set(-3, 3.0, -2.5); g.add(fl);
  const fr = new THREE.PointLight('#cde8ff', 3, 6, 1.6); fr.position.set(4.3, 1.8, -1.6); g.add(fr);
  g.add(new THREE.HemisphereLight('#a9c0ff', '#3a2a20', .3));
  const key = new THREE.DirectionalLight('#ffe6c2', .55); key.position.set(-2, 6, 3); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); Object.assign(key.shadow.camera, { left: -6, right: 6, top: 6, bottom: -6, near: 1, far: 16 }); key.shadow.bias = -.0008; g.add(key); g.add(key.target);
  const rainL = new THREE.PointLight('#6f8fff', 3, 6, 1.5); rainL.position.set(1, 2, 2.6); g.add(rainL);
  ud.setDoor = o => { door.rotation.y = -o * 1.2; ud.bell.rotation.z = Math.sin(o * 30) * .3 * o; };
  ud.update = t => { ud.rainTex.offset.y = -t * .35; };
  return g;
}

const ep = {
  key: 'ep2', brand: 'GLITCH FILES', tag: 'GLITCH FILES · EP 2', title: 'THE RECEIPT', tint: [1.02, 1, .98],
  speakers: {
    dev: { name: 'DEV', role: 'NIGHT CLERK', hi: '#a9b8ff' },
    cust: { name: 'THE CUSTOMER', role: '???', hi: '#9dff7a', color: '#9dff7a' },
  },
  init(E) {
    E.sets.shop = buildShop(E);
    const C = E.cast;
    C.dev = new Char({ name: 'dev', skin: '#a8714f', hair: '#14100e', hairStyle: 'curly', top: '#e9e4d8', apron: '#2f7a4a', pants: '#2a2c33', blush: false });
    C.man = new Char({ name: 'man', skin: '#ecdcd0', hair: '#0d0d0f', hairStyle: 'flat', top: '#6b6f77', coat: '#62666e', pants: '#3a3c42', shoes: '#0b0b0b', brow: '#0d0d0f' });
    const P = E.props;
    P.bulbs = [0, 1, 2].map(() => { const b = lightbulb(); b.scale.setScalar(1.25); E.scene.add(b); return b; });
    P.coinMat = new THREE.MeshStandardMaterial({ map: canvasTex(256, 256, coinFace), metalness: .85, roughness: .28 });
    P.coins = []; for (let i = 0; i < 6; i++) { const c = new THREE.Mesh(new THREE.CylinderGeometry(.045, .045, .008, 32), [mat('#a9adb3', { metal: .9, rough: .3 }), P.coinMat, P.coinMat]); c.castShadow = true; E.scene.add(c); P.coins.push(c); }
    P.receiptTex = canvasTex(256, 640, receiptTex);
    P.receipt = new THREE.Mesh(new THREE.PlaneGeometry(.12, .3), new THREE.MeshStandardMaterial({ map: P.receiptTex, side: THREE.DoubleSide, roughness: .9 })); P.receipt.castShadow = true; E.scene.add(P.receipt);
    P.nbTex = canvasTex(1024, 640, notebookTex(false)); P.nbTex2 = canvasTex(1024, 640, notebookTex(true));
    P.nbMat = new THREE.MeshStandardMaterial({ map: P.nbTex, roughness: .9 });
    P.notebook = new THREE.Group(); const pages = new THREE.Mesh(new THREE.PlaneGeometry(.5, .31), P.nbMat); pages.rotation.x = -Math.PI / 2; pages.position.y = .012; P.notebook.add(pages); P.notebook.add(box(.52, .012, .33, '#7a2230', 0, .005, 0)); E.scene.add(P.notebook);
    P.pen = new THREE.Group(); P.pen.add(box(.014, .15, .014, '#1a3a8a', 0, .06, 0)); P.pen.add(box(.008, .02, .008, '#ddd', 0, -.02, 0)); E.scene.add(P.pen);
  },
};

// ---------- staging ----------
const DEV = { x: .3, z: -1.85, ry: 0 }, MAN = { x: .3, z: -.05, ry: Math.PI };
const dev = (S, o = {}) => S.c.dev.pose({ ...DEV, t: S.t, ...o });
const man = (S, o = {}) => S.c.man.pose({ ...MAN, t: S.t, expr: 'blank', noBlink: true, scale: 1.06, ...o });
const counterProps = (S, o = {}) => {
  const P = S.p;
  if (o.clock !== false) S.set.userData.setClock(4, 4, (S.t * 2) % 60);
  if (o.door == null) S.set.userData.setDoor(0);
  P.bulbs.forEach((b, i) => { b.visible = o.bulbs ?? true; b.position.set(.05 + i * .16, 1.07, -.85); b.rotation.set(0, 0, Math.PI / 2); });
  P.coins.forEach((c, i) => { c.visible = o.coins ?? true; c.position.set(.65 + (i % 3) * .002, 1.065 + i * .009, -.8); c.rotation.set(0, i, 0); });
  P.notebook.visible = o.notebook ?? true; P.notebook.position.set(-.45, 1.06, -1.05); P.notebook.rotation.set(0, .05, 0);
  P.receipt.visible = false; P.pen.visible = o.pen ?? false; P.nbMat.map = o.nb2 ? P.nbTex2 : P.nbTex;
};
const snap = (t, rate = .9) => { const k = Math.floor(t * rate); return [Math.sin(k * 12.9) * .35, Math.sin(k * 4.1) * .12]; }; // twitchy head snaps
const handTo = (S, obj, hand, ox = 0, oy = 0, oz = 0, rot) => { const p = wp(hand, ox, oy, oz); obj.position.set(p[0], p[1], p[2]); if (rot) obj.rotation.set(rot[0], rot[1], rot[2]); obj.visible = true; };

ep.beats = [
  { spk: 'dev', text: "A customer at my store had never seen a receipt in his life. And I'm starting to think he's not from here.", hold: .3,
    shots: [
      { set: 'shop', w: 1.2, amb: 'shop', act: (S, u) => { counterProps(S, { bulbs: false, coins: false }); dev(S, { head: [0, -.1], expr: 'suspicious' }); man(S, { armR: [-2.5, -.2], head: [0, -.35] }); handTo(S, S.p.receipt, S.c.man.handR, 0, .17, 0, [0, Math.PI, 0]); },
        cam: { p: S => wp(S.p.receipt, -.45, -.45, -1.1), p2: S => wp(S.p.receipt, -.3, -.32, -.8), l: S => wp(S.p.receipt, 0, -.05, 0), fov: 34, ap: .006 } },
      { set: 'shop', w: 1, act: (S, u) => { counterProps(S); man(S, { head: [0, 0] }); },
        cam: { p: S => wp(S.c.man.head, .35, .1, -2.8), p2: S => wp(S.c.man.head, .12, .2, -2.1), l: S => wp(S.c.man.head, 0, .28, 0), fov: 30, ap: .007 }, fx: { glitch: [[1.4, .35, .9]] }, sfx: [[1.4, 'sting', .6]] },
    ] },
  { spk: 'dev', text: 'I work nights at a corner shop. Every Tuesday at 4:04, the same man walks in.', flag: 'TUESDAY · 4:04 AM',
    shots: [
      { set: 'shop', w: 1.2, amb: 'shop', act: (S, u) => { counterProps(S, { bulbs: false, coins: false }); S.set.userData.setDoor(0); dev(S, { head: [-.3, .05], expr: 'neutral', armR: [-.5, 0] }); },
        cam: { p: [-2.4, 2.4, 2.6], p2: [-1.2, 2.0, 1.4], l: [.5, 1.4, -1.6], fov: 42, ap: .002 } },
      { set: 'shop', w: .8, act: (S, u, lt) => { counterProps(S, { clock: false }); S.set.userData.setClock(4, lt < 1.1 ? 3 : 4, (50 + lt * 8) % 60); },
        cam: { p: [.35, 2.6, -2.5], p2: [.45, 2.75, -2.85], l: [.55, 2.85, -4.3], fov: 34, ap: .006 }, sfx: [[0, 'tick', .7]] },
      { set: 'shop', w: 1.1, act: (S, u) => { counterProps(S, { bulbs: false, coins: false }); const o = smooth(seg(u, 0, .4)) * (1 - smooth(seg(u, .75, 1))); S.set.userData.setDoor(o); man(S, { x: lerp(-2.9, -2.2, u), z: lerp(3.6, 2.2, u), ry: Math.PI - .3, walk: S.t, walkSpeed: 6 }); dev(S, { head: [-.4, 0] }); },
        cam: { p: [-.4, 1.7, .6], p2: [-.8, 1.6, .9], l: [-2.6, 1.6, 2.8], fov: 38, ap: .003 }, sfx: [[.1, 'bell', 1]] },
    ] },
  { spk: 'dev', text: 'Gray coat. Perfect hair. He never says a word.',
    shots: [
      { set: 'shop', w: 1, act: (S, u) => { counterProps(S, { bulbs: false, coins: false }); S.set.userData.setDoor(0); man(S, { x: lerp(-1.6, -.4, u), z: lerp(1.6, .6, u), ry: Math.PI - .7, walk: S.t, walkSpeed: 6 }); },
        cam: { p: S => wp(S.c.man.root, -1.6, .5, -3.6), p2: S => wp(S.c.man.root, -1.4, 2.0, -3.3), l: S => wp(S.c.man.root, 0, .45, 0), l2: S => wp(S.c.man.root, 0, 2.05, 0), fov: 38, ap: .003 } },
      { set: 'shop', w: 1, act: (S, u) => { counterProps(S, { bulbs: false, coins: false }); man(S, { head: snap(S.t) }); dev(S, { expr: 'neutral' }); },
        cam: { p: [.4, 1.9, -1.6], p2: [.35, 2.0, -1.3], l: [.3, 2.05, 0], fov: 34, ap: .005 } },
    ] },
  { spk: 'dev', text: 'He buys three light bulbs and pays in coins. Always exact.',
    shots: [
      { set: 'shop', w: 1.1, act: (S, u) => { counterProps(S, { coins: false }); S.p.bulbs.forEach((b, i) => { const k = smooth(seg(u, i * .25, i * .25 + .25)); b.visible = k > 0; b.position.y = 1.07 + (1 - k) * .3; b.position.z = -.85 + (1 - k) * .25; }); man(S, { armR: [-1.0 + Math.sin(u * 18) * .1, -.2], lean: .2 }); dev(S); },
        cam: { p: [1.0, 1.75, -.3], p2: [.7, 1.6, -.45], l: [.2, 1.08, -.88], fov: 34, ap: .006 } },
      { set: 'shop', w: 1, act: (S, u) => { counterProps(S); S.p.coins.forEach((c, i) => { const k = smooth(seg(u, i * .12, i * .12 + .12)); c.visible = k > 0; c.position.y = 1.065 + i * .009 + (1 - k) * .2; }); man(S, { armR: [-1.0, -.1], lean: .2 }); dev(S); },
        cam: { p: [.85, 1.22, -.55], p2: [.78, 1.18, -.62], l: [.65, 1.1, -.8], fov: 30, ap: .012 }, sfx: [[.15, 'coin', .5], [.5, 'coin', .5], [.85, 'coin', .5], [1.3, 'coin', .6]] },
    ] },
  { spk: 'dev', text: 'The first time I handed him a receipt, he froze. He held it up to the light. He smelled it.',
    shots: [
      { set: 'shop', w: 1, act: (S, u) => { counterProps(S); const P = S.p; const k = smooth(seg(u, .1, .7)); P.receipt.visible = true; P.receipt.scale.y = Math.max(.05, k); P.receipt.position.set(1.95, 1.21 + .15 * k, -1.09); P.receipt.rotation.set(-.2, 0, 0); dev(S, { armR: [-.6, 0], head: [.5, .1] }); man(S); },
        cam: { p: [2.3, 1.4, -.5], p2: [2.15, 1.35, -.65], l: [1.95, 1.28, -1.1], fov: 32, ap: .008 }, sfx: [[.2, 'register', .7], [.4, 'printer', .8]] },
      { set: 'shop', w: 1, act: (S, u) => { counterProps(S); const k = smooth(u * 1.4); man(S, { armR: [lerp(-.5, -2.55, k), -.2], head: [0, lerp(0, -.4, k)] }); handTo(S, S.p.receipt, S.c.man.handR, 0, .17, 0, [0, Math.PI, 0]); S.p.receipt.scale.y = 1; dev(S, { expr: 'suspicious' }); },
        cam: { p: [-1.4, 1.45, -2.7], p2: [-1.2, 1.5, -2.45], l: [.35, 2.35, -.1], fov: 38, ap: .003 } },
      { set: 'shop', w: 1, act: (S, u) => { counterProps(S); man(S, { armR: [-1.65, .45], head: [0, .05] }); handTo(S, S.p.receipt, S.c.man.handR, 0, .1, .05, [-.2, Math.PI, 0]); dev(S, { expr: 'shocked', head: [0, -.05] }); },
        cam: { p: S => wp(S.c.man.head, .9, .1, -.9), p2: S => wp(S.c.man.head, .7, .1, -.75), l: S => wp(S.c.man.head, 0, .2, 0), fov: 32, ap: .006 }, sfx: [[.3, 'paper', .4]] },
    ] },
  { spk: 'dev', text: 'Then he folded it like it was money and slid it into his coat.',
    shots: [
      { set: 'shop', w: 1, act: (S, u) => { counterProps(S); const k = smooth(seg(u, .1, .5)), k2 = smooth(seg(u, .55, .95)); man(S, { armR: [lerp(-1.3, -.7, k2), lerp(.2, .9, k2)], armL: [-1.2 * (1 - k2), .3] }); handTo(S, S.p.receipt, S.c.man.handR, 0, .06, .04, [0, Math.PI, 0]); S.p.receipt.scale.set(1, lerp(1, .35, k), 1); S.p.receipt.visible = k2 < .9; dev(S, { expr: 'suspicious' }); },
        cam: { p: [-.65, 1.85, -2.5], p2: [-.5, 1.8, -2.25], l: [.35, 1.5, -.05], fov: 34, ap: .004 }, sfx: [[.3, 'paper', .5]] },
    ] },
  { spk: 'dev', text: "Last week I was writing in my notebook, and he just stared at it. Like he'd never seen paper with lines.", flag: 'LAST WEEK',
    shots: [
      { set: 'shop', w: 1, act: (S, u, lt) => { counterProps(S, { bulbs: false, coins: false, pen: true }); dev(S, { x: -.45, armR: [-.95, .15], lean: .25, head: [0, .4] }); handTo(S, S.p.pen, S.c.dev.handR, 0, -.02, .02, [.6 + Math.sin(lt * 14) * .1, 0, Math.sin(lt * 9) * .15]); },
        cam: { p: [-.15, 1.65, -.45], p2: [-.3, 1.55, -.55], l: [-.45, 1.07, -1.05], fov: 34, ap: .007 }, sfx: [[.1, 'pen', .7]] },
      { set: 'shop', w: 1.2, act: (S, u) => { counterProps(S, { bulbs: false, coins: false, pen: true }); dev(S, { x: -.45, armR: [-.95, .15], lean: .25, head: [0, .2], expr: 'suspicious' }); handTo(S, S.p.pen, S.c.dev.handR, 0, -.02, .02, [.6, 0, 0]); man(S, { x: -.45, lean: lerp(0, .45, smooth(u)), head: [0, .5, lerp(0, .5, smooth(u))] }); },
        cam: { p: [-1.6, 1.6, .9], p2: [-1.3, 1.55, .6], l: [-.45, 1.4, -.6], fov: 36, ap: .004 } },
    ] },
  { spk: 'dev', text: 'After he left, I finally looked at his coins.',
    shots: [
      { set: 'shop', w: 1, act: (S, u) => { counterProps(S, { bulbs: false }); S.set.userData.setDoor(smooth(seg(u, 0, .3)) * (1 - smooth(seg(u, .5, .9)))); const k = smooth(seg(u, .35, 1)); dev(S, { armR: [lerp(-.3, -1.9, k), -.1], head: [0, lerp(.3, -.25, k)], expr: 'think' }); if (k > 0) handTo(S, S.p.coins[5], S.c.dev.handR, 0, .02, .05, [Math.PI / 2, 0, 0]); },
        cam: { p: [1.6, 1.8, .9], p2: [1.2, 1.9, .5], l: [.3, 2.0, -1.7], fov: 38, ap: .003 }, sfx: [[0, 'bell', .6]] },
    ] },
  { spk: 'dev', text: 'No country. No face. Just a symbol I had never seen. And a date. Next year.', hold: .3,
    shots: [
      { set: 'shop', w: 1.2, act: (S, u, lt) => { counterProps(S, { bulbs: false }); dev(S, { armR: [-1.9, -.1], head: [0, -.25], expr: 'think' }); handTo(S, S.p.coins[5], S.c.dev.handR, 0, .02, .05, [Math.PI / 2 + Math.sin(lt * .8) * .2, Math.sin(lt * .6) * .3, 0]); },
        cam: { p: S => wp(S.p.coins[5], .03, -.02, .32), p2: S => wp(S.p.coins[5], .01, -.01, .2), l: S => wp(S.p.coins[5]), fov: 30, ap: .012, maxblur: .02 }, sfx: [[.2, 'coin', .4]] },
      { set: 'shop', w: 1, act: (S, u, lt) => { counterProps(S, { bulbs: false }); dev(S, { armR: [-1.9, -.1], head: [0, -.25], expr: 'shocked' }); handTo(S, S.p.coins[5], S.c.dev.handR, 0, .02, .05, [Math.PI / 2, 0, 0]); },
        cam: { p: S => wp(S.p.coins[5], 0, -.03, .14), p2: S => wp(S.p.coins[5], 0, -.025, .1), l: S => wp(S.p.coins[5], 0, -.025, 0), fov: 30, ap: .014, maxblur: .02 }, fx: { glitch: [[.9, .35, .9]] }, sfx: [[.9, 'hit', .8]] },
    ] },
  { spk: 'dev', text: 'This Tuesday, he spoke for the first time. He pointed at my notebook and asked,', flag: 'THIS TUESDAY', flagColor: '#ff5a6e',
    shots: [
      { set: 'shop', w: 1, amb: 'shop', act: (S, u, lt) => { counterProps(S, { bulbs: true, coins: true }); dev(S, { x: -.45, expr: 'scared', head: [0, .1] }); man(S, { x: -.3, armR: [lerp(-.2, -1.2, smooth(seg(u, .4, .8))), -.15], head: [0, lerp(0, .4, smooth(seg(u, .4, .8)))] }); },
        cam: { p: [.95, 2.35, -3.2], p2: [.75, 2.3, -2.9], l: [-.3, 1.85, -.05], fov: 38, ap: .003 }, fx: { hum: 1 } },
    ] },
  { spk: 'cust', text: '"Is that where you keep the days?"', hold: .4,
    shots: [
      { set: 'shop', w: 1, act: (S, u) => { counterProps(S); man(S, { x: -.3, armR: [-1.2, -.15], head: [0, 0] }); },
        cam: { p: S => wp(S.c.man.head, .08, .15, -2.7), p2: S => wp(S.c.man.head, .03, .22, -2.0), l: S => wp(S.c.man.head, 0, .27, 0), fov: 30, ap: .008 }, fx: { glitch: [[0, .15, .7]], hum: 2 }, sfx: [[0, 'drone', .8]] },
    ] },
  { spk: 'dev', text: 'Then he took my pen, wrote one line, and walked out.',
    shots: [
      { set: 'shop', w: 1, act: (S, u, lt) => { counterProps(S, { pen: true, nb2: u > .6 }); dev(S, { x: -1.1, expr: 'scared', head: [.4, .3] }); man(S, { x: -.45, armR: [-.95, -.1], lean: .3, head: [0, .4] }); handTo(S, S.p.pen, S.c.man.handR, 0, -.02, .02, [.6 + Math.sin(lt * 16) * .1, 0, Math.sin(lt * 11) * .2]); },
        cam: { p: [.1, 1.7, -.1], p2: [-.05, 1.6, -.25], l: [-.45, 1.1, -1.0], fov: 34, ap: .006 }, sfx: [[.1, 'pen', .8]] },
      { set: 'shop', w: 1, act: (S, u) => { counterProps(S, { nb2: true }); S.set.userData.setDoor(smooth(seg(u, .5, .8)) * (1 - smooth(seg(u, .9, 1)))); man(S, { x: lerp(-.2, -2.9, smooth(u)), z: lerp(.3, 3.4, smooth(u)), ry: -.7 + Math.PI * 0, walk: S.t, walkSpeed: 6 }); S.c.man.root.rotation.y = Math.atan2(-2.7, 3.1); dev(S, { x: -1.1, expr: 'scared', head: [-.6, 0] }); },
        cam: { p: [.8, 2.2, -1.7], p2: [.4, 2.1, -1.5], l: [-2.2, 1.3, 2.4], fov: 40, ap: .002 }, sfx: [[.6, 'bell', .9]] },
    ] },
  { spk: 'dev', text: "Tomorrow's date. And a time. 4:04.", hold: 1.4, tail: .5,
    shots: [
      { set: 'shop', w: 1.1, act: (S, u) => { counterProps(S, { nb2: true }); },
        cam: { p: [-.25, 1.55, -.85], p2: [-.2, 1.38, -.95], l: [-.32, 1.07, -1.04], fov: 32, ap: .01 } },
      { set: 'shop', w: 1, act: (S, u, lt) => { counterProps(S, { nb2: true, clock: false }); S.set.userData.setClock(4, lt < 1.3 ? 3 : 4, lt < 1.3 ? 59 : 0); },
        cam: { p: [.5, 2.8, -3.0], p2: [.55, 2.85, -3.35], l: [.55, 2.85, -4.3], fov: 32, ap: .008 }, fx: { glitch: [[1.3, .6, 1.2]] }, sfx: [[0, 'tick', .8], [1.3, 'hit', 1]] },
    ] },
];
ep.end = { l1: 'TIME TRAVELER...', l3: 'OR SOMETHING WORSE?', cta: 'Follow for Part 2 ↓', dur: 3.6 };
ep.upload = {
  title: 'A customer at my store had never seen a receipt… 🧾👁️ #shorts',
  description: 'Every Tuesday at 4:04 the same silent man buys three light bulbs and pays in exact coins. 🧾\nThe first time I gave him a receipt, he held it up to the light… and smelled it. Then I looked at his coins. 👁️\nTime traveler… or something worse? 👇 Part 2 coming.\n\n#r-shortz #glitchfiles #glitchinthematrix #creepy #scarystories #retailstories #timetraveler #storytime #unexplained #animation #shorts #fyp',
  tags: 'r-shortz, glitchfiles, glitchinthematrix, creepy, scarystories, retailstories, timetraveler, storytime, unexplained, animation, shorts, fyp',
};
export default ep;
