// Shared building blocks: math helpers, materials, canvas textures, blocky characters, props.
import * as THREE from 'three';

export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = t => { t = clamp(t); return t * t * (3 - 2 * t); };
export const easeInOut = t => { t = clamp(t); return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
export const easeOut = t => 1 - Math.pow(1 - clamp(t), 3);
export const seg = (u, a, b) => clamp((u - a) / (b - a)); // progress of u within [a,b]
export const lerp3 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
// cheap deterministic smooth noise
export const wob = (t, s = 1) => Math.sin(t * 1.3 * s) * .5 + Math.sin(t * 2.7 * s + 1.7) * .3 + Math.sin(t * 5.1 * s + 4.2) * .2;
export function rng(seed) { let s = seed >>> 0 || 1; return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296); }

const matCache = new Map();
export function mat(color, o = {}) {
  const key = color + JSON.stringify(o);
  if (matCache.has(key) && !o.map && !o.unique) return matCache.get(key);
  const m = new THREE.MeshStandardMaterial({
    color, roughness: o.rough ?? .82, metalness: o.metal ?? 0,
    emissive: o.emissive ?? 0x000000, emissiveIntensity: o.ei ?? 1,
    map: o.map ?? null, emissiveMap: o.emap ?? null, transparent: !!o.transparent, opacity: o.opacity ?? 1,
    side: o.double ? THREE.DoubleSide : THREE.FrontSide,
  });
  if (!o.map && !o.unique) matCache.set(key, m);
  return m;
}
export const glow = (color, ei = 2.5) => mat(color, { emissive: color, ei, rough: 1 });

export function box(w, h, d, m, x = 0, y = 0, z = 0, o = {}) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), typeof m === 'number' || typeof m === 'string' ? mat(m) : m);
  mesh.position.set(x, y, z);
  mesh.castShadow = o.cast ?? true; mesh.receiveShadow = o.recv ?? true;
  return mesh;
}
export function cyl(r, h, m, x = 0, y = 0, z = 0, seg = 12) {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, seg), typeof m === 'number' ? mat(m) : m);
  mesh.position.set(x, y, z); mesh.castShadow = true; mesh.receiveShadow = true; return mesh;
}
export function plane(w, h, m, x = 0, y = 0, z = 0) {
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); mesh.position.set(x, y, z); mesh.receiveShadow = true; return mesh;
}
export function canvasTex(w, h, draw, o = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const ctx = c.getContext('2d'); draw(ctx, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  if (o.repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(o.repeat[0], o.repeat[1]); }
  if (o.nearest) { t.magFilter = THREE.NearestFilter; }
  t.userData.canvas = c; t.userData.ctx = ctx; t.userData.draw = draw;
  return t;
}
export function redraw(tex, draw) { const c = tex.userData.canvas; const ctx = tex.userData.ctx; ctx.clearRect(0, 0, c.width, c.height); (draw || tex.userData.draw)(ctx, c.width, c.height); tex.needsUpdate = true; }
export function speckle(base, dots, n = 900, seed = 3) {
  return (ctx, w, h) => { ctx.fillStyle = base; ctx.fillRect(0, 0, w, h); const r = rng(seed); for (let i = 0; i < n; i++) { ctx.fillStyle = dots[i % dots.length]; const s = 1 + r() * 3; ctx.fillRect(r() * w, r() * h, s, s); } };
}
export function rrect(ctx, x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }

// ---------------- faces ----------------
const faceCache = new Map();
function drawFace(ctx, S, skin, expr, blink, o) {
  ctx.fillStyle = skin; ctx.fillRect(0, 0, S, S);
  const k = S / 128;
  const eyeY = 60 * k, ex = [42 * k, 86 * k];
  const black = '#15110f';
  const brow = (x, y, ang, len = 22) => { ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.fillStyle = o.browColor || '#2a1d16'; ctx.fillRect(-len * k / 2, -2.6 * k, len * k, 5.2 * k); ctx.restore(); };
  const B = {
    neutral: [0, 0], worried: [-.28, .28], scared: [-.38, .38], shocked: [.1, -.1], suspicious: [.25, -.05], angry: [.32, -.32], happy: [0, 0], sad: [-.3, .3], blank: null, think: [.15, -.2],
  }[expr];
  // eyes
  const er = { shocked: 9, scared: 8.5, blank: 4.2, happy: 7 }[expr] || 7.5;
  ex.forEach((x, i) => {
    if (blink) { ctx.fillStyle = black; ctx.fillRect(x - 8 * k, eyeY - 1.5 * k, 16 * k, 3.5 * k); return; }
    ctx.fillStyle = black; ctx.beginPath(); ctx.ellipse(x, eyeY, er * .85 * k, er * 1.12 * k, 0, 0, 7); ctx.fill();
    if (expr !== 'blank') { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x + 2.2 * k, eyeY - 3 * k, 2.4 * k, 0, 7); ctx.fill(); }
    else { ctx.fillStyle = 'rgba(160,220,255,.9)'; ctx.beginPath(); ctx.arc(x, eyeY, 1.4 * k, 0, 7); ctx.fill(); }
  });
  if (B) { brow(ex[0], eyeY - 17 * k, B[0]); brow(ex[1], eyeY - 17 * k, B[1]); }
  // blush
  if (o.blush) { ctx.fillStyle = 'rgba(230,110,110,.25)'; ctx.beginPath(); ctx.ellipse(30 * k, 82 * k, 10 * k, 5 * k, 0, 0, 7); ctx.ellipse(98 * k, 82 * k, 10 * k, 5 * k, 0, 0, 7); ctx.fill(); }
  // mouth
  ctx.strokeStyle = black; ctx.fillStyle = black; ctx.lineWidth = 4 * k; ctx.lineCap = 'round';
  const my = 92 * k, mx = 64 * k;
  ctx.beginPath();
  switch (expr) {
    case 'happy': ctx.arc(mx, my - 8 * k, 12 * k, .2 * Math.PI, .8 * Math.PI); ctx.stroke(); break;
    case 'worried': case 'sad': ctx.arc(mx, my + 10 * k, 9 * k, 1.2 * Math.PI, 1.8 * Math.PI); ctx.stroke(); break;
    case 'scared': ctx.ellipse(mx, my, 5 * k, 6 * k, 0, 0, 7); ctx.fill(); break;
    case 'shocked': ctx.ellipse(mx, my + 2 * k, 7 * k, 10 * k, 0, 0, 7); ctx.fill(); break;
    case 'suspicious': ctx.moveTo(mx - 9 * k, my + 2 * k); ctx.lineTo(mx + 8 * k, my - 1 * k); ctx.stroke(); break;
    case 'angry': ctx.moveTo(mx - 10 * k, my + 3 * k); ctx.quadraticCurveTo(mx, my - 4 * k, mx + 10 * k, my + 3 * k); ctx.stroke(); break;
    case 'blank': break;
    default: ctx.moveTo(mx - 7 * k, my); ctx.lineTo(mx + 7 * k, my); ctx.stroke();
  }
  if (o.beard) { ctx.fillStyle = o.beard; ctx.fillRect(14 * k, 98 * k, 100 * k, 30 * k); ctx.fillRect(14 * k, 74 * k, 14 * k, 30 * k); ctx.fillRect(100 * k, 74 * k, 14 * k, 30 * k); ctx.fillRect(44 * k, 82 * k, 40 * k, 8 * k); }
  if (o.glasses) { ctx.strokeStyle = '#1b1b1b'; ctx.lineWidth = 3.2 * k; ctx.strokeRect(ex[0] - 15 * k, eyeY - 12 * k, 30 * k, 24 * k); ctx.strokeRect(ex[1] - 15 * k, eyeY - 12 * k, 30 * k, 24 * k); ctx.beginPath(); ctx.moveTo(ex[0] + 15 * k, eyeY - 4 * k); ctx.lineTo(ex[1] - 15 * k, eyeY - 4 * k); ctx.stroke(); }
}
function faceTex(skin, expr, blink, o) {
  const key = [skin, expr, blink, JSON.stringify(o)].join('|');
  if (faceCache.has(key)) return faceCache.get(key);
  const t = canvasTex(256, 256, (ctx, S) => drawFace(ctx, S, skin, expr, blink, o));
  faceCache.set(key, t); return t;
}

// ---------------- characters ----------------
// Proportions: shoes 0.06, legs 0.74, torso 0.68, head 0.52  ->  ~2.0 tall
export class Char {
  constructor(o) {
    this.o = o; this.name = o.name;
    const g = this.root = new THREE.Group(); g.name = o.name;
    const skin = o.skin || '#e8b48c';
    this.skin = skin;
    const top = mat(o.top || '#3b4fa0'), pants = mat(o.pants || '#22232b'), shoes = mat(o.shoes || '#141414'), skinM = mat(skin);
    this.hips = new THREE.Group(); this.hips.position.y = .8; g.add(this.hips);
    // legs
    this.legL = new THREE.Group(); this.legR = new THREE.Group();
    [[this.legL, -.135], [this.legR, .135]].forEach(([L, x]) => {
      // thigh + shin (with a knee) so sitting puts the feet down instead of sticking the legs straight out
      L.position.set(x, 0, 0); this.hips.add(L);
      L.add(box(.25, .38, .3, pants, 0, -.19, 0));
      const shin = new THREE.Group(); shin.position.y = -.37; L.add(shin); L.userData.shin = shin;
      shin.add(box(.25, .38, .3, pants, 0, -.18, 0));
      shin.add(box(.27, .08, .36, shoes, 0, -.39, .03));
    });
    // torso
    this.chest = new THREE.Group(); this.hips.add(this.chest);
    this.chest.add(box(.56, .68, .32, top, 0, .34, 0));
    if (o.coat) { this.coat = box(.6, .46, .36, mat(o.coat), 0, -.18, 0); this.hips.add(this.coat); }
    if (o.apron) this.chest.add(box(.44, .62, .02, mat(o.apron), 0, .22, .17));
    if (o.stripe) this.chest.add(box(.57, .08, .33, mat(o.stripe), 0, .46, 0));
    // arms
    this.armL = new THREE.Group(); this.armR = new THREE.Group();
    [[this.armL, -.37], [this.armR, .37]].forEach(([A, x]) => {
      A.position.set(x, .62, 0); this.chest.add(A);
      // upper arm + forearm (elbow at -.3) so a hand can reach the ear or the mouth without the arm passing through the head
      A.add(box(.19, .32, .22, mat(o.sleeve || o.top || '#3b4fa0'), 0, -.14, 0));
      const fore = new THREE.Group(); fore.position.y = -.3; A.add(fore); A.userData.fore = fore;
      fore.add(box(.18, .26, .21, mat(o.sleeve || o.top || '#3b4fa0'), 0, -.12, 0));
      fore.add(box(.17, .14, .19, skinM, 0, -.3, 0));
    });
    if (o.castL) { this.castL = box(.24, .5, .27, mat('#f2f0ea'), 0, -.36, 0); this.armL.add(this.castL); }
    this.handR = new THREE.Group(); this.handR.position.set(0, -.34, .04); this.armR.userData.fore.add(this.handR);
    this.handL = new THREE.Group(); this.handL.position.set(0, -.34, .04); this.armL.userData.fore.add(this.handL);
    // head
    this.head = new THREE.Group(); this.head.position.y = .7; this.chest.add(this.head);
    const hs = this.hs = .52 * (o.headScale ?? 1);
    // neck: joins the head to the torso so a smaller head never looks like it floats
    if (o.neck) { this.neck = box(.17, .14, .17, skinM, 0, .68, 0); this.chest.add(this.neck); this.head.position.y = .74; }
    this.headBox = box(hs, hs, hs, skinM, 0, hs / 2 + .02, 0); this.head.add(this.headBox);
    this.faceMat = new THREE.MeshStandardMaterial({ map: faceTex(skin, 'neutral', false, this.faceOpts()), roughness: .85 });
    const face = new THREE.Mesh(new THREE.PlaneGeometry(hs, hs), this.faceMat); face.position.set(0, hs / 2 + .02, hs / 2 + .002); this.head.add(face);
    this.face = face;
    this.buildHair(o, hs);
    this.expr = 'neutral'; this.blinkSeed = (o.name || 'x').charCodeAt(0) * 1.37;
    this.allMeshes = []; g.traverse(m => { if (m.isMesh) this.allMeshes.push(m); });
  }
  faceOpts() { const o = this.o; return { beard: o.beard, glasses: o.glasses, blush: o.blush, browColor: o.brow }; }
  buildHair(o, hs) {
    const hm = mat(o.hair || '#2b1b12'); const y = hs + .02; const h = this.head;
    const st = o.hairStyle || 'short';
    if (st === 'bald') { h.add(box(hs + .02, .06, hs * .5, hm, 0, y - .02, -hs * .25)); return; }
    if (st === 'cap') { h.add(box(hs + .04, .14, hs + .04, mat(o.cap || '#c0392b'), 0, y + .03, 0)); h.add(box(hs * .8, .04, .22, mat(o.cap || '#c0392b'), 0, y - .02, hs / 2 + .1)); h.add(box(hs + .03, .2, .1, hm, 0, y - .2, -hs / 2 + .03)); return; }
    if (st === 'hood') { h.add(box(hs + .12, hs + .12, hs + .08, mat(o.hood || o.top), 0, y / 2 + .04, -.05)); h.add(box(hs + .02, .1, hs, hm, 0, y + .02, 0)); return; }
    h.add(box(hs + .04, .13, hs + .04, hm, 0, y + .03, 0));           // top
    h.add(box(hs + .04, hs * .55, .1, hm, 0, y - hs * .27, -hs / 2 - .01)); // back
    h.add(box(.07, hs * .35, hs * .7, hm, -hs / 2 - .01, y - .14, -.06)); h.add(box(.07, hs * .35, hs * .7, hm, hs / 2 + .01, y - .14, -.06));
    if (st === 'flat') { this.head.add(box(hs + .05, .05, hs + .05, mat('#0e0e10', { rough: .3 }), 0, y + .1, 0)); }
    if (st === 'fringe') h.add(box(hs + .04, .1, .08, hm, 0, y - .06, hs / 2 + .01));
    if (st === 'long') { h.add(box(hs + .06, .55, .12, hm, 0, y - .5, -hs / 2 - .02)); }
    if (st === 'ponytail') { h.add(box(.16, .34, .14, hm, 0, y - .3, -hs / 2 - .1)); }
    if (st === 'bun') { h.add(box(.22, .2, .22, hm, 0, y + .16, -.08)); }
    if (st === 'curly') { for (let i = -1; i <= 1; i++) h.add(box(.2, .14, .2, hm, i * .18, y + .12, (i % 2) * .08)); }
  }
  setExpr(e) { this.expr = e; }
  // pose: x,y,z, ry, walk (phase seconds or null), sit, armL/armR [rx,rz], head [yaw,pitch], lean, expr, t (time for blink/idle)
  pose(p) {
    const r = this.root, t = p.t ?? 0;
    r.visible = p.visible ?? true;
    r.position.set(p.x ?? 0, p.y ?? 0, p.z ?? 0); r.rotation.y = p.ry ?? 0;
    const sc = p.scale ?? 1; r.scale.setScalar(sc);
    const breath = Math.sin(t * 2.1 + this.blinkSeed) * .012;
    let lL = 0, lR = 0, aL = 0, aR = 0, bob = 0;
    if (p.walk != null) {
      const ph = p.walk * (p.walkSpeed ?? 7.5);
      lL = Math.sin(ph) * .55; lR = -lL; aL = -lL * .7; aR = -lR * .7; bob = Math.abs(Math.cos(ph)) * .05;
    }
    this.hips.position.y = .8 + bob + breath * .3;
    // sit: seatH is the seat SURFACE height; the hips rest on it (thigh half-thickness .15) and the shins hang down from the knee
    let kL = 0, kR = 0;
    if (p.walk != null) { kL = Math.max(0, -lL) * .9; kR = Math.max(0, -lR) * .9; }
    if (p.sit) { this.hips.position.y = (p.seatH ?? .5) + .15; lL = lR = -Math.PI / 2; kL = kR = Math.PI / 2; }
    this.legL.rotation.set(lL, 0, 0); this.legR.rotation.set(lR, 0, 0);
    this.legL.userData.shin.rotation.set(kL, 0, 0); this.legR.userData.shin.rotation.set(kR, 0, 0);
    const A = (g, v, base) => { g.rotation.set(v ? v[0] : base, v && v[2] ? v[2] : 0, v ? (v[1] ?? 0) : 0); g.userData.fore.rotation.set(v && v[3] ? v[3] : 0, 0, 0); };
    A(this.armL, p.armL, aL + Math.sin(t * 1.7 + 1) * .03); A(this.armR, p.armR, aR + Math.sin(t * 1.9) * .03);
    if (!p.armL) this.armL.rotation.z = -.06; if (!p.armR) this.armR.rotation.z = .06;
    this.chest.rotation.set((p.lean ?? 0) + breath, p.twist ?? 0, 0);
    this.chest.scale.y = 1 + breath * .6;
    const hd = p.head || [0, 0];
    this.head.rotation.set(hd[1] + Math.sin(t * .9 + this.blinkSeed) * .015, hd[0] + Math.sin(t * .6 + this.blinkSeed) * .02, hd[2] ?? 0);
    // expression + blink
    const e = p.expr || this.expr;
    const bl = (p.noBlink || e === 'blank') ? false : ((t + this.blinkSeed) % 3.7) < .12;
    const tex = faceTex(this.skin, e, bl, this.faceOpts());
    if (this.faceMat.map !== tex) { this.faceMat.map = tex; this.faceMat.needsUpdate = true; }
    // glitch dissolve: 0 = solid, 1 = gone
    const gl = p.glitch ?? 0;
    if (gl > 0) {
      const flick = (Math.floor(t * 24) * 7919 + this.blinkSeed * 100) % 10 / 10;
      r.visible = r.visible && flick > gl;
      r.position.x += (flick - .5) * gl * .25;
    }
  }
  // world position for the CENTRE of a held object of radius r: beside the fist on the thumb side, never inside the hand
  grip(hand = 'R', r = .05, up = 0) {
    this.root.updateMatrixWorld(true);
    const h = hand === 'R' ? this.handR : this.handL, v = new THREE.Vector3((hand === 'R' ? -1 : 1) * (.09 + r), .04 + up, .02);
    h.localToWorld(v); return [v.x, v.y, v.z];
  }
  // world position of a shoulder (for reaching a point at a given height)
  shoulder(hand = 'R') { this.root.updateMatrixWorld(true); const v = new THREE.Vector3(); (hand === 'R' ? this.armR : this.armL).getWorldPosition(v); return [v.x, v.y, v.z]; }
  // ---- arm IK (chest space) ----
  // a point given in FOREARM space, for arm angles a = [rx, rz, ry, elbow] (same order as pose armL/armR)
  armPoint(hand, a, p) {
    const sx = hand === 'R' ? .37 : -.37, [rx, rz, ry, e] = a;
    let x = p[0], y = p[1], z = p[2];
    // forearm bend about x
    let c = Math.cos(e), s = Math.sin(e); [y, z] = [y * c - z * s, y * s + z * c]; y -= .3;
    // arm rotation, three.js XYZ order: v' = Rx * Ry * Rz * v
    c = Math.cos(rz); s = Math.sin(rz); [x, y] = [x * c - y * s, x * s + y * c];
    c = Math.cos(ry); s = Math.sin(ry); [x, z] = [x * c + z * s, -x * s + z * c];
    c = Math.cos(rx); s = Math.sin(rx); [y, z] = [y * c - z * s, y * s + z * c];
    return [x + sx, y + .62, z];
  }
  // arm angles that bring a forearm-space point (default: the grip point for a held object of radius r) to a WORLD target,
  // keeping the upper arm, forearm and hand clear of the head and the torso. Call after pose() (without that arm).
  solveArm(hand, target, o = {}) {
    this.root.updateMatrixWorld(true);
    const v = this.chest.worldToLocal(new THREE.Vector3(...target));
    const r = o.r ?? .05, pt = o.point || [(hand === 'R' ? -1 : 1) * (.09 + r), -.3 + (o.up ?? 0), .06];
    const key = hand + [v.x, v.y, v.z, ...pt, o.level || 0, o.down || 0, ...(o.start || [])].map(n => n.toFixed(3)).join(',');
    this._ik = this._ik || new Map(); if (this._ik.has(key)) return this._ik.get(key);
    const hs = this.hs, hy = this.head.position.y + .02 + hs / 2, side = hand === 'R' ? 1 : -1;
    // clearance of a point from a box (centre c, half sizes h); negative inside
    const clr = (q, cx, cy, cz, h0, h1, h2) => Math.max(Math.abs(q[0] - cx) - h0, Math.abs(q[1] - cy) - h1, Math.abs(q[2] - cz) - h2);
    const samples = [[0, 0, 0, .1], [0, -.15, 0, .1], [0, -.3, 0, .09]], fsamp = [[0, -.06, 0], [0, -.16, 0], [0, -.26, 0], [0, -.34, .04]];
    const cost = a => {
      const q = this.armPoint(hand, a, pt); let c = (q[0] - v.x) ** 2 + (q[1] - v.y) ** 2 + (q[2] - v.z) ** 2;
      const pts = [];
      // upper arm points (forearm-space trick: elbow at y=0 in forearm space is the elbow; shoulder handled separately)
      for (const f of fsamp) pts.push([this.armPoint(hand, a, f), .1]);
      const elbow = this.armPoint(hand, a, [0, 0, 0]); pts.push([elbow, .1]);
      const mid = [(elbow[0] + side * .37) / 2, (elbow[1] + .62) / 2, elbow[2] / 2]; pts.push([mid, .1]);
      for (const [q2, m] of pts) {
        const dh = clr(q2, 0, hy, 0, hs / 2, hs / 2, hs / 2) - m; if (dh < 0) c += 40 * dh * dh;
        const dt = clr(q2, 0, .34, 0, .28, .34, .16) - m + .005; if (dt < 0) c += 40 * dt * dt;
        if (this.neck) { const dn = clr(q2, 0, .68, 0, .085, .07, .085) - m; if (dn < 0) c += 40 * dn * dn; }
      }
      // elbows bend forward only, and only so far
      if (a[3] > .05) c += 10 * a[3] ** 2; if (a[3] < -2.6) c += 10 * (a[3] + 2.6) ** 2;
      // o.level: keep the fist's knuckle axis horizontal (how a hand holds a mug upright)
      if (o.level) { const p0 = this.armPoint(hand, a, [0, -.3, 0]), p1 = this.armPoint(hand, a, [1, -.3, 0]); c += o.level * (p1[1] - p0[1]) ** 2; }
      // o.down: point the forearm toward the floor (picking a small thing up from above, fingertips first)
      if (o.down) { const p0 = this.armPoint(hand, a, [0, 0, 0]), p1 = this.armPoint(hand, a, [0, -.3, 0]); c += o.down * ((p1[1] - p0[1]) / .3 + 1) ** 2; }
      // o.start: continue from a previous pose (smooth paths: no jumping between solutions)
      if (o.start) for (let i = 0; i < 4; i++) c += (o.cont ?? .02) * (a[i] - o.start[i]) ** 2;
      return c;
    };
    let best = null, bc = 1e9;
    const starts = [[-.4, .1 * side, 0, -1.4], [-1.2, .3 * side, .4 * side, -1.8], [-2.4, .6 * side, 0, -1.2], [-.8, -.2 * side, -.6 * side, -2.2], [-1.6, .9 * side, 1.2 * side, -2.0], [-.2, .2 * side, .3 * side, -.4]];
    for (const st of (o.start ? [o.start] : starts)) {
      let a = st.slice(), c = cost(a), step = o.start ? .08 : .4;
      while (step > .002) {
        let moved = false;
        for (let i = 0; i < 4; i++) for (const d of [1, -1]) { const b = a.slice(); b[i] += d * step; const cb = cost(b); if (cb < c) { a = b; c = cb; moved = true; } }
        if (!moved) step *= .5;
      }
      if (c < bc) { bc = c; best = a; }
    }
    best.err = Math.sqrt(bc); this._ik.set(key, best); return best;
  }
  hold(prop, hand = 'R') { const h = hand === 'R' ? this.handR : this.handL; h.add(prop); return prop; }
  drop(prop) { prop.parent && prop.parent.remove(prop); }
}

// ---------------- props ----------------
export function phone(drawScreen, w = 360, h = 720) {
  const g = new THREE.Group();
  g.add(box(.085, .17, .012, mat('#111318', { rough: .3, metal: .4 }), 0, 0, 0));
  const tex = canvasTex(w, h, drawScreen);
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(.078, .158), new THREE.MeshStandardMaterial({ map: tex, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 1.3, roughness: .4 }));
  scr.position.z = .0065; g.add(scr);
  g.userData.tex = tex; g.userData.screen = scr;
  return g;
}
// an upright mug: open walls (seen inside), a bottom, a handle and a LEVEL liquid disc. Origin at the bottom centre.
// Keep it upright (rotate it only about y) so the liquid stays level; ud.setFill(0..1) moves the liquid surface.
export function mug(color = '#e9e4da', liquid = '#3b2416', r = .045, h = .1) {
  const g = new THREE.Group(), ud = g.userData; ud.r = r; ud.h = h;
  const m = new THREE.MeshStandardMaterial({ color, roughness: .35, side: THREE.DoubleSide });
  const wall = new THREE.Mesh(new THREE.CylinderGeometry(r, r * .92, h, 24, 1, true), m); wall.position.y = h / 2; wall.castShadow = true; g.add(wall);
  const base = new THREE.Mesh(new THREE.CircleGeometry(r * .92, 24), m); base.rotation.x = -Math.PI / 2; base.position.y = .006; g.add(base);
  const handle = new THREE.Mesh(new THREE.TorusGeometry(h * .26, .008, 8, 16, Math.PI), m); handle.rotation.z = -Math.PI / 2; handle.position.set(r + .002, h * .52, 0); g.add(handle);
  ud.liquid = new THREE.Mesh(new THREE.CircleGeometry(r * .93, 24), new THREE.MeshStandardMaterial({ color: liquid, roughness: .15 }));
  ud.liquid.rotation.x = -Math.PI / 2; g.add(ud.liquid);
  ud.setFill = f => { ud.liquid.visible = f > .02; ud.liquid.position.y = .008 + (h - .022) * clamp(f); const k = .92 + .08 * clamp(f); ud.liquid.scale.setScalar(k); };
  ud.setFill(.85);
  return g;
}
export function lightbulb() {
  const g = new THREE.Group();
  const s = new THREE.Mesh(new THREE.SphereGeometry(.05, 14, 10), mat('#fff6d8', { emissive: '#fff1c0', ei: .4, rough: .2 })); s.position.y = .05; g.add(s);
  g.add(cyl(.022, .04, mat('#b8b8b8', { metal: .8, rough: .3 }), 0, -.005, 0));
  return g;
}
export function coin(face) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(.03, .03, .004, 28), [mat('#c9a64a', { metal: .9, rough: .25 }), face, face]);
  m.castShadow = true; return m;
}

// blocky pine/tree
export function tree(h = 3, c = '#1f4a2e') {
  const g = new THREE.Group();
  g.add(box(.25, h * .3, .25, '#4a3020', 0, h * .15, 0));
  for (let i = 0; i < 3; i++) { const s = 1.6 - i * .45; g.add(box(s, h * .25, s, c, 0, h * .3 + i * h * .22, 0)); }
  return g;
}

// world position of an object plus an offset (for cameras that track props/heads)
export function wp(obj, dx = 0, dy = 0, dz = 0) { const v = new THREE.Vector3(); obj.getWorldPosition(v); return [v.x + dx, v.y + dy, v.z + dz]; }
// handwriting-ish text
export function scrawl(c, text, x, y, size = 28, color = '#1b2a6b', seed = 1) {
  const r = rng(seed); c.fillStyle = color; c.font = `italic 600 ${size}px Georgia`;
  let cx = x; for (const ch of text) { c.save(); c.translate(cx, y + (r() - .5) * 3); c.rotate((r() - .5) * .12); c.fillText(ch, 0, 0); c.restore(); cx += c.measureText(ch).width + (r() - .5) * 1.5; }
}
// offset expressed in a character's own frame (x = their left/right, z = in front of them), added to obj's world position
export function rel(obj, ch, dx = 0, dy = 0, dz = 0) {
  const v = new THREE.Vector3(); obj.getWorldPosition(v); const th = ch.root.rotation.y, c = Math.cos(th), s = Math.sin(th);
  return [v.x + dx * c + dz * s, v.y + dy, v.z - dx * s + dz * c];
}

// free fall from rest under gravity: height after t seconds, stopping on the floor/surface at yMin
export const G = 9.81;
export function fall(t, y0, yMin = 0) { const y = y0 - .5 * G * Math.max(0, t) * Math.max(0, t); return { y: Math.max(yMin, y), landed: y <= yMin, tLand: Math.sqrt(Math.max(0, 2 * (y0 - yMin) / G)) }; }
