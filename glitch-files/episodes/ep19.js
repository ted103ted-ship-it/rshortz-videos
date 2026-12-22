// GLITCH FILES · EP 19 — "Background"
// A "the same stranger is in all my photos" story of the kind r/Glitch_in_the_Matrix is known for, retold in our own words; names, places and details are ours.
import * as THREE from 'three';
import { Char, box, cyl, mat, glow, canvasTex, speckle, seg, smooth, lerp, clamp, rng, wp, rel, phone, redraw } from '../engine/lib.js';

// ---------- shared apartment (also used by ep21) ----------
// main room x -4..4, z -3.5..3.5. Back wall (z=-3.5): window x -2.6..-1.0, hallway doorway x -.2..0.8, kitchen x 1.4..4.
// Right wall (x=4): bedroom door z -.7..0.3 -> bedroom x 4..7.5. Street outside the window at y=-.6.
export const WIN = { x0: -2.6, x1: -1.0, y0: .9, y1: 2.4 }, HALL = { x0: -.2, x1: .8, h: 2.3 }, BED = { z0: -.7, z1: .3, h: 2.3 };
function wallX(g, m, z, x0, x1, H, holes, t = .12) { // wall along x at depth z, holes [{a,b,y0,y1}]
  const edges = [x0, x1, ...holes.flatMap(h => [h.a, h.b])].sort((a, b) => a - b);
  for (let i = 0; i < edges.length - 1; i++) { const a = edges[i], b = edges[i + 1]; if (b - a < 1e-3) continue; const mid = (a + b) / 2; const h = holes.find(h => mid > h.a && mid < h.b);
    if (!h) g.add(box(b - a, H, t, m, mid, H / 2, z)); else { if (h.y0 > 0) g.add(box(b - a, h.y0, t, m, mid, h.y0 / 2, z)); g.add(box(b - a, H - h.y1, t, m, mid, (H + h.y1) / 2, z)); } }
}
function wallZ(g, m, x, z0, z1, H, holes, t = .12) {
  const edges = [z0, z1, ...holes.flatMap(h => [h.a, h.b])].sort((a, b) => a - b);
  for (let i = 0; i < edges.length - 1; i++) { const a = edges[i], b = edges[i + 1]; if (b - a < 1e-3) continue; const mid = (a + b) / 2; const h = holes.find(h => mid > h.a && mid < h.b);
    if (!h) g.add(box(t, H, b - a, m, x, H / 2, mid)); else { if (h.y0 > 0) g.add(box(t, h.y0, b - a, m, x, h.y0 / 2, mid)); g.add(box(t, H - h.y1, b - a, m, x, (H + h.y1) / 2, mid)); } }
}
export function buildApartment() {
  const g = new THREE.Group(), ud = g.userData, H = 3.2;
  const woodT = canvasTex(256, 256, (c, w, h) => { const r = rng(4); for (let y = 0; y < 8; y++) { c.fillStyle = `hsl(28,${35 + r() * 10}%,${36 + r() * 8}%)`; c.fillRect(0, y * 32, w, 31); c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(((r() * w) | 0), y * 32, 2, 32); } }, { repeat: [5, 5] });
  g.add(box(11.5, .1, 7, mat('#fff', { map: woodT, rough: .6, unique: true }), 1.75, -.05, 0, { cast: false }));
  const paint = mat('#d8cfc0', { rough: .9 }), paint2 = mat('#a9b8b0', { rough: .9 });
  wallX(g, paint, -3.5, -4, 4, H, [{ a: WIN.x0, b: WIN.x1, y0: WIN.y0, y1: WIN.y1 }, { a: HALL.x0, b: HALL.x1, y0: 0, y1: HALL.h }]);
  wallX(g, paint, 3.5, -4, 4, H, []);
  g.add(box(.12, H, 7, paint2, -4, H / 2, 0));
  wallZ(g, paint, 4, -3.5, 3.5, H, [{ a: BED.z0, b: BED.z1, y0: 0, y1: BED.h }]);
  g.add(box(8, .1, 7, mat('#ece6da'), 0, H + .05, 0, { cast: false }));
  // window frame + sill + crossbar
  const wood = mat('#f2eee6', { rough: .6 });
  g.add(box(WIN.x1 - WIN.x0 + .1, .08, .3, wood, (WIN.x0 + WIN.x1) / 2, WIN.y0 - .02, -3.42)); g.add(box(.05, WIN.y1 - WIN.y0, .06, wood, (WIN.x0 + WIN.x1) / 2, (WIN.y0 + WIN.y1) / 2, -3.5));
  g.add(box(WIN.x1 - WIN.x0, .05, .06, wood, (WIN.x0 + WIN.x1) / 2, (WIN.y0 + WIN.y1) / 2, -3.5));
  // doorway trims
  for (const x of [HALL.x0, HALL.x1]) g.add(box(.08, HALL.h, .16, wood, x, HALL.h / 2, -3.5)); g.add(box(HALL.x1 - HALL.x0 + .16, .08, .16, wood, (HALL.x0 + HALL.x1) / 2, HALL.h, -3.5));
  for (const z of [BED.z0, BED.z1]) g.add(box(.16, BED.h, .08, wood, 4, BED.h / 2, z)); g.add(box(.16, .08, BED.z1 - BED.z0 + .16, wood, 4, BED.h, (BED.z0 + BED.z1) / 2));
  // bedroom door (hinged at z0, opens into the bedroom)
  ud.bedDoor = new THREE.Group(); ud.bedDoor.position.set(4.06, 0, BED.z0); g.add(ud.bedDoor);
  ud.bedDoor.add(box(.05, BED.h - .04, BED.z1 - BED.z0 - .04, mat('#f4f0e6'), 0, BED.h / 2, (BED.z1 - BED.z0) / 2));
  ud.bedDoor.add(new THREE.Mesh(new THREE.SphereGeometry(.04, 8, 6), mat('#c9a64a', { metal: .8, rough: .3 }))); ud.bedDoor.children[1].position.set(-.06, 1.05, BED.z1 - BED.z0 - .12);
  ud.setBedDoor = a => { ud.bedDoor.rotation.y = a; };
  // hallway beyond the back doorway (dark, one dim bulb at the far end)
  g.add(box(1.2, .1, 3, mat('#5a4a3a'), .3, -.05, -5)); for (const x of [-.3, .9]) g.add(box(.1, H, 3, paint, x, H / 2, -5)); g.add(box(1.2, H, .1, paint, .3, H / 2, -6.5)); g.add(box(1.2, .1, 3, paint, .3, H, -5));
  ud.hallLamp = new THREE.PointLight('#ffd8a0', .5, 4, 2); ud.hallLamp.position.set(.3, 2.5, -6.1); g.add(ud.hallLamp);
  // kitchen
  const cab = mat('#3e5a6a', { rough: .5 }), top = mat('#e8e4dc', { rough: .25 });
  g.add(box(2.5, .9, .62, cab, 2.75, .45, -3.15)); g.add(box(2.56, .05, .66, top, 2.75, .925, -3.15));
  g.add(box(2.0, .7, .36, cab, 2.5, 2.25, -3.3)); g.add(box(.6, .05, .4, mat('#9aa4aa', { metal: .7, rough: .3 }), 2.2, .96, -3.15));
  g.add(box(.78, 2.0, .7, mat('#e8e8e4', { rough: .3 }), 3.55, 1.0, -3.1)); g.add(box(.03, .5, .03, mat('#b8b8b8', { metal: .8 }), 3.2, 1.3, -2.74));
  g.add(cyl(.05, .3, mat('#8a8e94', { metal: .8, rough: .2 }), 2.2, 1.1, -3.35, 8));
  ud.kettle = cyl(.13, .22, mat('#d04a3a', { rough: .3 }), 3.0, 1.06, -3.1, 14); g.add(ud.kettle);
  // living room: sofa (faces +z, back to the window), coffee table, floor lamp, rug, shelf on the front wall
  const sofaM = mat('#4a6a8a', { rough: .9 });
  ud.sofa = new THREE.Group(); ud.sofa.position.set(-.6, 0, .1); g.add(ud.sofa);
  ud.sofa.add(box(2.4, .42, .85, sofaM, 0, .21, 0)); ud.sofa.add(box(2.4, .65, .22, sofaM, 0, .62, -.38)); for (const s of [-1, 1]) ud.sofa.add(box(.22, .55, .85, sofaM, s * 1.1, .4, 0));
  ud.sofa.add(box(.95, .1, .62, mat('#5a7a9a', { rough: 1 }), -.55, .47, .06)); ud.sofa.add(box(.95, .1, .62, mat('#5a7a9a', { rough: 1 }), .55, .47, .06));
  g.add(box(3.4, .02, 2.4, mat('#8a3a3a', { rough: 1 }), -.6, .01, 1.4, { cast: false }));
  ud.table = new THREE.Group(); ud.table.position.set(-.6, 0, 1.45); g.add(ud.table);
  ud.table.add(box(1.6, .06, .9, mat('#6a4a30', { rough: .5 }), 0, .45, 0)); for (const [x, z] of [[-.7, -.38], [.7, -.38], [-.7, .38], [.7, .38]]) ud.table.add(box(.06, .42, .06, mat('#4a3020'), x, .21, z));
  g.add(cyl(.03, 1.7, mat('#2a2a2a', { metal: .6 }), -3.3, .85, .6, 8)); g.add(cyl(.22, .3, glow('#ffe2b0', .5), -3.3, 1.75, .6, 14));
  ud.lamp = new THREE.PointLight('#ffcf90', 2.2, 7, 1.6); ud.lamp.position.set(-3.1, 1.7, .7); g.add(ud.lamp);
  g.add(box(2.4, 2.0, .35, mat('#6a4a30'), -1.1, 1.0, 3.3)); const bk = rng(9); for (let s = 0; s < 3; s++) for (let i = 0; i < 12; i++) g.add(box(.08 + bk() * .06, .34, .24, mat(['#c04a3a', '#3a6a9a', '#e0c060', '#4a8a5a', '#eae0d0'][(bk() * 5) | 0]), -2.15 + i * .18, .35 + s * .64, 3.15));
  // kitchen ceiling light (switchable) + general fill
  ud.kitchenLight = new THREE.PointLight('#fff0dc', 2.4, 7, 1.6); ud.kitchenLight.position.set(2.6, 2.9, -1.8); g.add(ud.kitchenLight);
  ud.kitchenBulb = cyl(.25, .06, glow('#fff4e0', .8), 2.6, 3.15, -1.8, 16); g.add(ud.kitchenBulb);
  ud.setKitchen = on => { ud.kitchenLight.intensity = on ? 2.4 : 0; ud.kitchenBulb.material.emissiveIntensity = on ? .8 : 0; };
  g.add(new THREE.HemisphereLight('#c8d4ff', '#4a3a2a', .75));
  ud.fill = new THREE.PointLight('#ffe2c0', 2.6, 8, 1.5); ud.fill.position.set(-.2, 2.8, 2.0); g.add(ud.fill);
  const winGlow = new THREE.PointLight('#9ab0e0', 1.2, 5, 1.6); winGlow.position.set(-1.8, 2.0, -2.9); g.add(winGlow);
  // bedroom
  const bg = new THREE.Group(); g.add(bg); ud.bedroom = bg;
  bg.add(box(.12, H, 4.5, paint2, 7.5, H / 2, -1.25)); wallX(bg, paint2, -3.5, 4, 7.5, H, [{ a: 5.2, b: 6.4, y0: 1.0, y1: 2.3 }]); bg.add(box(3.5, H, .12, paint2, 5.75, H / 2, 1.0)); bg.add(box(3.5, .1, 4.5, mat('#ece6da'), 5.75, H + .05, -1.25, { cast: false }));
  bg.add(box(1.9, .45, 2.3, mat('#e8e2d6', { rough: 1 }), 6.4, .225, -2.2)); bg.add(box(1.9, .9, .1, mat('#6a4a30'), 6.4, .65, -3.4)); bg.add(box(1.85, .12, 1.6, mat('#7a8ab0', { rough: 1 }), 6.4, .5, -1.85));
  for (const x of [5.9, 6.9]) bg.add(box(.6, .14, .4, mat('#f6f4ee', { rough: 1 }), x, .52, -3.05));
  bg.add(box(.5, .55, .45, mat('#6a4a30'), 5.0, .275, -3.1)); bg.add(cyl(.12, .3, glow('#ffe2b0', .15), 5.0, .72, -3.1, 10));
  const moon = new THREE.PointLight('#9ab0ff', 1.6, 6, 1.5); moon.position.set(5.8, 2.0, -3.0); bg.add(moon);
  // outside: street below the window, lamp, facade across the street
  const out = new THREE.Group(); g.add(out); ud.outside = out;
  out.add(box(30, .1, 14, mat('#2a2c30', { rough: .9 }), 0, -.65, -11, { cast: false })); out.add(box(30, .2, 2.4, mat('#5a5a58'), 0, -.5, -5.2, { cast: false }));
  const facT = canvasTex(512, 256, (c, w, h) => { c.fillStyle = '#2a2420'; c.fillRect(0, 0, w, h); const r = rng(12); for (let y = 0; y < 4; y++) for (let x = 0; x < 10; x++) { c.fillStyle = r() < .35 ? '#f0c070' : '#1a1a22'; c.fillRect(14 + x * 50, 14 + y * 60, 30, 40); } });
  const fac = new THREE.Mesh(new THREE.PlaneGeometry(24, 12), new THREE.MeshStandardMaterial({ map: facT, emissive: '#ffffff', emissiveMap: facT, emissiveIntensity: .35 })); fac.position.set(0, 5, -16.5); out.add(fac);
  out.add(cyl(.07, 3.6, mat('#2a2c30', { metal: .6 }), -3.0, 1.2, -10.3, 8)); out.add(box(.5, .14, .3, mat('#2a2c30'), -2.75, 3.0, -10.3)); out.add(box(.36, .06, .2, glow('#ffd890', 1.2), -2.7, 2.92, -10.3, { cast: false }));
  const sl = new THREE.SpotLight('#ffd890', 22, 9, .7, .5, 1.4); sl.position.set(-2.7, 2.85, -10.3); sl.target.position.set(-2.2, -.6, -10.5); out.add(sl); out.add(sl.target);
  out.add(new THREE.HemisphereLight('#4a5a8a', '#101014', .25));
  return g;
}

// travel photos: a scene + the grey-coat man, a little bigger in each
const SCENES = [
  ['LISBON', (c, w, h) => { c.fillStyle = '#8ac0e8'; c.fillRect(0, 0, w, h); for (let i = 0; i < 6; i++) { c.fillStyle = ['#e8c070', '#e09080', '#f0e0c0', '#90b0d0'][i % 4]; c.fillRect(i * 46, 40 + (i % 3) * 14, 44, h); } c.fillStyle = '#f0c020'; c.fillRect(40, 140, 120, 60); c.fillStyle = '#333'; c.fillRect(50, 150, 100, 18); }],
  ['LAKE', (c, w, h) => { c.fillStyle = '#c8dcf0'; c.fillRect(0, 0, w, h); c.fillStyle = '#6a7a8a'; c.beginPath(); c.moveTo(0, 120); c.lineTo(80, 40); c.lineTo(150, 110); c.lineTo(210, 50); c.lineTo(w, 120); c.fill(); c.fillStyle = '#3a6a9a'; c.fillRect(0, 120, w, 120); }],
  ['DESERT', (c, w, h) => { c.fillStyle = '#f0c890'; c.fillRect(0, 0, w, h); c.fillStyle = '#d89a5a'; c.beginPath(); c.ellipse(80, 200, 160, 60, 0, 0, 7); c.fill(); c.fillStyle = '#fff0c0'; c.beginPath(); c.arc(220, 50, 22, 0, 7); c.fill(); }],
  ['SNOW', (c, w, h) => { c.fillStyle = '#dfe8f0'; c.fillRect(0, 0, w, h); c.fillStyle = '#2a5a3a'; for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(20 + i * 60, 160); c.lineTo(45 + i * 60, 60); c.lineTo(70 + i * 60, 160); c.fill(); } c.fillStyle = '#fff'; c.fillRect(0, 160, w, 80); }],
  ['MARKET', (c, w, h) => { c.fillStyle = '#e8d8b8'; c.fillRect(0, 0, w, h); for (let i = 0; i < 5; i++) { c.fillStyle = ['#c84a3a', '#3a8a5a', '#e0a030'][i % 3]; c.fillRect(i * 58, 60, 54, 30); c.fillStyle = '#7a5a3a'; c.fillRect(i * 58 + 4, 90, 46, 70); } }],
  ['BEACH', (c, w, h) => { c.fillStyle = '#9ad0f0'; c.fillRect(0, 0, w, h); c.fillStyle = '#3a8ac0'; c.fillRect(0, 100, w, 50); c.fillStyle = '#f0e0b0'; c.fillRect(0, 150, w, 90); }],
  ['BRIDGE', (c, w, h) => { c.fillStyle = '#f0b890'; c.fillRect(0, 0, w, h); c.fillStyle = '#5a4a5a'; c.fillRect(0, 110, w, 14); for (let i = 0; i < 4; i++) c.fillRect(30 + i * 70, 40, 10, 80); c.fillStyle = '#4a6a8a'; c.fillRect(0, 124, w, 120); }],
  ['TEMPLE', (c, w, h) => { c.fillStyle = '#b8d8c8'; c.fillRect(0, 0, w, h); c.fillStyle = '#b04a3a'; c.fillRect(60, 60, 170, 14); c.fillRect(80, 74, 12, 110); c.fillRect(200, 74, 12, 110); c.fillStyle = '#8a8a7a'; c.fillRect(0, 184, w, 60); }],
];
function photoTex(i) {
  return canvasTex(288, 216, (c, w, h) => {
    c.fillStyle = '#fbfaf6'; c.fillRect(0, 0, w, h);
    c.save(); c.translate(10, 10); c.beginPath(); c.rect(0, 0, w - 20, h - 36); c.clip(); SCENES[i % SCENES.length][1](c, w - 20, h - 36);
    // the man: grey coat, flat cap, facing the camera. scale grows with i
    const s = .5 + i * .22, x = [200, 60, 180, 90, 210, 140, 70, 130][i % 8], y = 178;
    c.fillStyle = '#7a7e84'; c.fillRect(x - 11 * s, y - 52 * s, 22 * s, 40 * s); c.fillStyle = '#2a2a2e'; c.fillRect(x - 8 * s, y - 12 * s, 6 * s, 14 * s); c.fillRect(x + 2 * s, y - 12 * s, 6 * s, 14 * s);
    c.fillStyle = '#e0b090'; c.fillRect(x - 7 * s, y - 66 * s, 14 * s, 14 * s); c.fillStyle = '#4a4a50'; c.fillRect(x - 9 * s, y - 70 * s, 18 * s, 5 * s);
    c.fillStyle = '#111'; c.fillRect(x - 4 * s, y - 61 * s, 2 * s, 2 * s); c.fillRect(x + 2 * s, y - 61 * s, 2 * s, 2 * s);
    c.restore();
    c.fillStyle = '#555'; c.font = '600 14px Inter'; c.fillText(`${SCENES[i % SCENES.length][0]} · ${2020 + Math.min(6, i)}`, 14, h - 10);
  });
}

function selfie(c, w, h, man = true) {
  c.fillStyle = '#3a3430'; c.fillRect(0, 0, w, h);
  c.fillStyle = '#5a5048'; c.fillRect(0, 0, w, 300); // back wall
  c.fillStyle = '#0c0e16'; c.fillRect(30, 60, 190, 190); c.fillStyle = '#f2eee6'; c.fillRect(30, 150, 190, 6); c.fillRect(122, 60, 6, 190); c.strokeStyle = '#f2eee6'; c.lineWidth = 8; c.strokeRect(30, 60, 190, 190);
  c.fillStyle = 'rgba(255,216,144,.35)'; c.beginPath(); c.moveTo(70, 160); c.lineTo(40, 245); c.lineTo(110, 245); c.fill(); c.fillStyle = '#ffd890'; c.fillRect(66, 158, 10, 4);
  if (man) { c.fillStyle = '#6e7278'; c.fillRect(70, 212, 12, 24); c.fillStyle = '#e0b090'; c.fillRect(71, 203, 9, 9); c.fillStyle = '#4a4a50'; c.fillRect(69, 200, 13, 4); }
  c.fillStyle = '#2a2420'; c.fillRect(250, 60, 80, 240); // hallway doorway
  // Noor, big in the foreground
  c.fillStyle = '#4a6a8a'; c.fillRect(0, 470, w, 250); c.fillStyle = '#c0504a'; c.fillRect(70, 560, 250, 160);
  c.fillStyle = '#b07a52'; c.fillRect(110, 330, 190, 200); c.fillStyle = '#1a1210'; c.fillRect(95, 300, 220, 60); c.fillRect(95, 300, 30, 140); c.fillRect(285, 300, 30, 140);
  c.fillStyle = '#111'; c.fillRect(150, 410, 22, 22); c.fillRect(240, 410, 22, 22); c.fillRect(175, 480, 60, 8);
}

function backOfHead(c, w, h) { // the photo nobody took: Noor at the window, seen from the hallway
  c.fillStyle = '#2a2420'; c.fillRect(0, 0, w, h); c.fillStyle = '#4a4038'; c.fillRect(0, 0, 40, h); c.fillRect(w - 40, 0, 40, h);
  c.fillStyle = '#5a5048'; c.fillRect(40, 0, w - 80, 520); c.fillStyle = '#0c0e16'; c.fillRect(60, 120, 200, 220); c.strokeStyle = '#f2eee6'; c.lineWidth = 8; c.strokeRect(60, 120, 200, 220); c.fillStyle = '#f2eee6'; c.fillRect(156, 120, 6, 220);
  c.fillStyle = '#6a4a30'; c.fillRect(40, 520, w - 80, h - 520);
  c.fillStyle = '#c0504a'; c.fillRect(110, 330, 120, 220); c.fillStyle = '#1a1210'; c.fillRect(115, 230, 110, 110); c.fillStyle = '#2a2e3a'; c.fillRect(120, 550, 45, 130); c.fillRect(175, 550, 45, 130);
}
function screenFrame(img, label) {
  return (c, w, h) => { c.fillStyle = '#08090c'; c.fillRect(0, 0, w, h); c.save(); c.translate(30, 130); img(c, w - 60, h - 300); c.restore();
    c.fillStyle = '#fff'; c.font = '700 30px Inter'; c.fillText('11:58', 40, 70); c.font = '600 26px Inter'; c.fillStyle = '#ccd'; c.fillText(label, 40, h - 110); c.fillStyle = '#fff'; c.beginPath(); c.arc(w / 2, h - 50, 22, 0, 7); c.fill(); };
}
function buildInsert() {
  const g = new THREE.Group(), ud = g.userData;
  ud.tex = canvasTex(540, 960, screenFrame(selfie, 'Photo · 11:52 PM'));
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(.9, 1.6), new THREE.MeshBasicMaterial({ map: ud.tex })); scr.position.set(0, 100, 0); g.add(scr);
  g.add(box(1.0, 1.75, .04, mat('#111318', { rough: .3, metal: .4 }), 0, 100, -.03));
  ud.show = k => { if (ud.k === k) return; ud.k = k; redraw(ud.tex, k === 'new' ? screenFrame(backOfHead, 'New photo added · 11:58 PM') : screenFrame(selfie, 'Photo · 11:52 PM')); };
  g.add(new THREE.AmbientLight('#ffffff', 1));
  return g;
}
const INSERT = { p: [0, 100, 1.75], p2: [0, 100, 1.45], l: [0, 100, 0], fov: 56, ap: .0005, ease: 'out' };

const ep = {
  key: 'ep19', brand: 'GLITCH FILES', tag: 'GLITCH FILES · EP 19', title: 'BACKGROUND', tint: [1.0, 1.0, 1.03],
  speakers: { noor: { name: 'NOOR', role: 'NARRATION', hi: '#ffb27a' } },
  init(E) {
    E.sets.apt = buildApartment(); E.sets.insert = buildInsert();
    E.cast.noor = new Char({ name: 'noor', skin: '#b07a52', hair: '#1a1210', hairStyle: 'curly', top: '#c0504a', pants: '#2a2e3a', shoes: '#e8e0d8' });
    E.cast.grey = new Char({ name: 'grey', skin: '#e0b090', hair: '#4a4a50', hairStyle: 'cap', cap: '#4a4a50', top: '#7a7e84', coat: '#6e7278', pants: '#2a2a2e', shoes: '#141414' });
    const P = E.props, apt = E.sets.apt;
    P.photos = [];
    for (let i = 0; i < 8; i++) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(.4, .3), new THREE.MeshStandardMaterial({ map: photoTex(i), roughness: .5 }));
      m.rotation.x = -Math.PI / 2; m.rotation.z = (i % 3 - 1) * .08;
      m.position.set(-.6 + (i % 4) * .42 - .03, .485 + i * .001, -.18 + Math.floor(i / 4) * .36); apt.userData.table.add(m); P.photos.push(m);
    }
    P.phone = phone((c, w, h) => { c.fillStyle = '#101418'; c.fillRect(0, 0, w, h); c.strokeStyle = '#fff'; c.lineWidth = 6; c.beginPath(); c.arc(w / 2, h - 90, 40, 0, 7); c.stroke(); });
    P.phone.userData.screen.material.emissiveIntensity = .5; P.phone.scale.setScalar(1.6);
    P.setScreen = k => { if (P.scrK === k) return; P.scrK = k; redraw(P.phone.userData.tex, k === 'selfie' ? selfie : k === 'empty' ? (c, w, h) => selfie(c, w, h, false) : P.phone.userData.tex.userData.draw); };
  },
};

// ---------- staging ----------
const SOFA = { x: -.6, z: .25, ry: 0, sit: true, seatH: .5 };
const D = S => S.set.userData;
const scene = (S, o = {}) => { const d = D(S); d.setKitchen(false); d.setBedDoor(.2); S.c.grey.pose({ visible: false }); if (o.grey) S.c.grey.pose({ t: S.t, noBlink: true, expr: 'blank', ...o.grey }); };
const noor = (S, o = {}) => {
  const m = o.phone; const arm = m === 'selfie' ? { armR: [-2.3, -.25] } : m === 'look' ? { armR: [-1.25, .35] } : {};
  S.c.noor.pose({ ...SOFA, t: S.t, ...arm, ...o });
  const ph = S.p.phone; if (!m) { ph.visible = false; return; }
  if (ph.parent !== S.c.noor.handR) S.c.noor.hold(ph); ph.visible = true;
  if (m === 'selfie') { ph.position.set(0, -.08, .02); ph.rotation.set(-.6, Math.PI, 0); } else { ph.position.set(-.02, -.06, .08); ph.rotation.set(1.45, 0, 0); }
};
const PHOTO = (i, push = .04) => ({ p: S => wp(S.p.photos[i], .03, .85, .36), p2: S => wp(S.p.photos[i], .02, .85 - push * 4, .32 - push * 3), l: S => wp(S.p.photos[i], 0, 0, .02), fov: 34, ap: .006 });
const SELFIE = { p: [-.55, 2.0, 1.25], p2: [-.55, 2.0, 1.2], l: [-1.0, 1.15, -2.0], fov: 54, ap: .0015, focus: 1.2 };

ep.beats = [
  { spk: 'noor', text: 'On Sunday night I printed my favorite travel photos. Six years of trips, spread out across my coffee table.', flag: 'SUNDAY · 10:40 PM', hold: .2,
    shots: [
      { set: 'apt', w: 1.2, act: (S) => { scene(S); noor(S, { lean: .25, head: [0, .45], armL: [-.7, .1], armR: [-.7, -.1], expr: 'happy' }); }, cam: { p: [1.9, 2.4, 3.0], p2: [1.6, 2.25, 2.7], l: [-1.2, .9, .6], fov: 50, ap: .0015 }, fx: { fadeIn: .5 } },
      { set: 'apt', w: 1, act: (S) => { scene(S); noor(S, { lean: .25, head: [0, .45], armL: [-.7, .1], armR: [-.7, -.1] }); }, cam: { p: [-.7, 1.7, 2.6], p2: [-.85, 1.6, 2.45], l: [-1.1, .48, 1.45], fov: 40, ap: .004 } },
    ] },
  { spk: 'noor', text: 'In the one from Lisbon, there is a man in the background. Grey coat. Flat cap. Looking straight at the camera.',
    shots: [
      { set: 'apt', w: 1.6, act: (S) => { scene(S); noor(S, { lean: .3, head: [0, .5] }); }, cam: PHOTO(0), sfx: [[.6, 'paper', .4]] },
      { set: 'apt', w: .8, act: (S) => { scene(S); noor(S, { lean: .3, head: [0, .5], expr: 'suspicious' }); }, cam: { p: [-.1, 1.0, 2.05], p2: [-.15, 1.0, 1.95], l: S => wp(S.c.noor.head, 0, .2, 0), fov: 52, ap: .004 } },
    ] },
  { spk: 'noor', text: 'Then I found him in the photo from the lake. Same coat. Same cap. Same stare. Two years earlier.',
    shots: [
      { set: 'apt', w: 1.6, act: (S) => { scene(S); noor(S, { lean: .3, head: [0, .5], expr: 'worried' }); }, cam: PHOTO(1), fx: { hum: .6 }, sfx: [[.3, 'paper', .4]] },
      { set: 'apt', w: .8, act: (S) => { scene(S); noor(S, { lean: .1, head: [0, .2], expr: 'worried' }); }, cam: { p: [-1.0, 1.6, 2.4], p2: [-1.05, 1.58, 2.2], l: S => wp(S.c.noor.head, 0, .15, 0), fov: 42, ap: .004 } },
    ] },
  { spk: 'noor', text: 'I went through every single one. He is in all of them. Different countries, different years. He never gets any older.',
    shots: [
      { set: 'apt', w: 1.4, act: (S) => { scene(S); noor(S, { lean: .3, head: [0, .5], expr: 'worried', armR: [-.8, -.1] }); }, cam: { p: [-1.1, 2.4, 1.6], p2: [-1.1, 2.0, 1.5], l: [-1.1, .48, 1.45], fov: 40, ap: .003 }, sfx: [[.2, 'paper', .3], [.6, 'paper', .3]] },
      { set: 'apt', w: 1, act: (S) => { scene(S); noor(S, { lean: .3, head: [0, .5] }); }, cam: PHOTO(3), fx: { glitch: [[.6, .1, .6]] } },
    ] },
  { spk: 'noor', text: 'And in every photo, he is standing a little closer to the camera than in the one before.',
    shots: [
      { set: 'apt', w: .9, act: (S) => { scene(S); noor(S, { lean: .3, head: [0, .5] }); }, cam: PHOTO(5, .02) },
      { set: 'apt', w: .9, act: (S) => { scene(S); noor(S, { lean: .3, head: [0, .5] }); }, cam: PHOTO(6, .02), sfx: [[0, 'tick', .4]] },
      { set: 'apt', w: 1, act: (S) => { scene(S); noor(S, { lean: .3, head: [0, .5] }); }, cam: PHOTO(7, .06), fx: { hum: 1 }, sfx: [[0, 'tick', .5], [.5, 'drone', .4]] },
    ] },
  { spk: 'noor', text: 'I told myself it was a coincidence. So I took a selfie right there on the couch, just to prove nobody was behind me.',
    shots: [
      { set: 'apt', w: 1.3, act: (S, u) => { scene(S); noor(S, { phone: u > .3 ? 'selfie' : 'look', head: [0, 0], expr: 'neutral' }); }, cam: { p: [.9, 1.7, 2.6], p2: [.7, 1.68, 2.4], l: S => wp(S.c.noor.head, 0, .05, 0), fov: 44, ap: .003 } },
      { set: 'insert', w: .9, act: (S) => { S.set.userData.show('selfie'); }, cam: INSERT, fx: { flash: [[0, .45]] }, sfx: [[0, 'tick', .7]] },
    ] },
  { spk: 'noor', text: 'Nobody in the room. Just the window behind me. But down in the street, under the lamp, a man in a grey coat was looking up at my window.',
    shots: [
      { set: 'insert', w: 1.3, act: (S) => { S.set.userData.show('selfie'); }, cam: { p: [0, 100, 1.45], p2: [-.19, 100.33, .6], l: [0, 100, 0], l2: [-.19, 100.33, 0], fov: 56, ap: .0005 }, fx: { hum: 1 } },
      { set: 'apt', w: 1.1, act: (S) => { scene(S, { grey: { x: -2.1, y: -.6, z: -10.5, ry: 0, head: [0, -.25] } }); noor(S, { phone: 'selfie' }); }, cam: { p: [-1.4, 2.0, -2.7], p2: [-1.42, 1.98, -2.85], l: [-2.1, .9, -10.5], fov: 34, ap: .001, focus: 6 }, sfx: [[.2, 'drone', .6]] },
    ] },
  { spk: 'noor', text: 'I ran to the window. The street was empty.',
    shots: [{ set: 'apt', w: 1, act: (S, u) => { scene(S); S.p.phone.visible = false; S.c.noor.pose({ x: -1.8, z: -2.75, ry: Math.PI, t: S.t, armL: [-1.4, .2], armR: [-1.4, -.2], head: [0, .3], expr: 'scared' }); }, cam: { p: [-2.1, .5, -9.5], p2: [-2.0, .55, -9.0], l: [-1.8, 1.6, -3.3], fov: 32, ap: .0008 }, sfx: [[0, 'step', .5]] }] },
  { spk: 'noor', text: 'Then my phone buzzed. A new photo had just been added to my camera roll. Taken from my hallway. Of the back of my head.', hold: 1.2, tail: .6,
    shots: [
      { set: 'apt', w: 1.2, act: (S) => { scene(S); S.c.noor.pose({ x: -1.8, z: -2.75, ry: Math.PI, t: S.t, armR: [-1.25, .35], head: [0, .45], expr: 'worried' }); const ph = S.p.phone; if (ph.parent !== S.c.noor.handR) S.c.noor.hold(ph); ph.visible = true; ph.position.set(-.02, -.06, .08); ph.rotation.set(1.45, 0, 0); },
        cam: { p: [.4, 1.9, -1.2], p2: [.3, 1.88, -1.35], l: S => wp(S.c.noor.head, 0, -.2, 0), fov: 46, ap: .003 }, sfx: [[.05, 'buzz', .6], [.4, 'buzz', .6]] },
      { set: 'insert', w: 1.3, act: (S) => { S.set.userData.show('new'); }, cam: { p: [0, 100, 1.75], p2: [0, 100.1, 1.2], l: [0, 100, 0], l2: [0, 100.1, 0], fov: 56, ap: .0005 }, fx: { flash: [[0, .3]], glitch: [[.9, .2, .8]] }, sfx: [[0, 'buzz', .5], [.4, 'hit', .8], [.4, 'sting', .6]] },
      { set: 'apt', w: .8, act: (S) => { scene(S); S.p.phone.visible = false; S.c.noor.pose({ x: -1.8, z: -2.75, ry: Math.PI, t: S.t, head: [-.6, .1], expr: 'shocked', noBlink: true }); },
        cam: { p: [-.5, 1.95, -3.0], p2: [-.55, 1.95, -3.05], l: S => wp(S.c.noor.head, 0, .15, 0), fov: 52, ap: .004 }, fx: { glitch: [[.5, .4, 1.2]] }, sfx: [[.5, 'glitch', .6]] },
    ] },
];
ep.end = { l1: 'A COINCIDENCE...', l3: 'OR GETTING CLOSER?', cta: 'Follow for Part 2 ↓', dur: 3.6 };
ep.upload = {
  title: 'The same stranger is in ALL my travel photos… and now he\'s outside 📸 #shorts',
  description: "I printed six years of travel photos and found the same man in the background of every single one. 📸\nGrey coat. Flat cap. Never older. Always a little closer.\nSo I took a selfie to prove no one was behind me... Part 2 coming.\n\n#r-shortz #glitchfiles #glitchinthematrix #creepy #scarystories #photos #stranger #storytime #unexplained #animation #shorts #fyp",
  tags: 'r-shortz, glitchfiles, glitchinthematrix, creepy, scarystories, photos, stranger, storytime, unexplained, animation, shorts, fyp',
};
export default ep;
