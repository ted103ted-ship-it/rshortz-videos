// GLITCH FILES · EP 67 — "Your Move"
// A "the thrift-store game that plays back" story of the kind r/Glitch_in_the_Matrix and late-night forums trade, retold in our own words; names, flat and details are ours.
import * as THREE from 'three';
import { Char, box, cyl, mat, glow, canvasTex, smooth, lerp, seg, clamp, wp } from '../engine/lib.js';
import { pincher, cylPts, lerp3, mixA, phases } from '../engine/hold.js';

const TOP = .76, SEAT = .46;
const TBL = { w: 1.3, d: .9 };
const HEAD = { headScale: .76, neck: true };
const AT = { owen: { x: 0, z: .66, ry: Math.PI } };
const SQ = .075, BZ = .03, BT = .02, PB = TOP + BT;        // square size, board centre z, board thickness, piece base height
const sq = (s) => { const f = s.charCodeAt(0) - 97, r = +s[1]; return [(3.5 - f) * SQ, PB, BZ + (4.5 - r) * SQ]; };   // white sits at +z: the a-file is on his left (+x)
const PHONE = [.5, TOP, .07], LID = [-.5, TOP, .05], BOXP = [-.5, TOP, -.27], TEA = [.47, TOP, -.27];
// piece shapes: [radius, height]; heights kept close so a fingertip pinch over one never sweeps a neighbour's head
const KIND = { p: [.024, .075], r: [.027, .08], n: [.027, .085], b: [.026, .1], q: [.028, .108], k: [.029, .118] };
const HOME = {};
'rnbqkbnr'.split('').forEach((k, i) => { const f = String.fromCharCode(97 + i); HOME[f + '1'] = ['w', k]; HOME[f + '2'] = ['w', 'p']; HOME[f + '7'] = ['b', 'p']; HOME[f + '8'] = ['b', k]; });
// the game: white (Owen) by hand; black on its own
const ORDER = [['g2', 'g3'], ['e7', 'e5'], ['g1', 'f3'], ['b8', 'c6'], ['h2', 'h4'], ['c6', 'd4']];

// ---------- set: a small city flat at night, kitchen table by the window ----------
export function buildFlat() {
  const g = new THREE.Group(), ud = g.userData;
  const boards = canvasTex(512, 512, (c, w, h) => { for (let i = 0; i < 10; i++) { c.fillStyle = ['#8a6a4a', '#806246', '#93704e', '#7a5c40'][i % 4]; c.fillRect(0, i * 51, w, 51); c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(0, i * 51 + 49, w, 2); c.fillRect((i * 173) % w, i * 51, 2, 51); } }, { repeat: [3, 3] });
  g.add(box(6, .1, 6, mat('#fff', { map: boards, rough: .7, unique: true }), 0, -.05, 0));
  const rugT = canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#2e3a4a'; c.fillRect(0, 0, w, h); c.strokeStyle = '#c9a46a'; c.lineWidth = 6; c.strokeRect(14, 14, w - 28, h - 28); c.strokeStyle = '#8a4a3a'; c.lineWidth = 3; c.strokeRect(28, 28, w - 56, h - 56); for (let i = 0; i < 6; i++) { c.fillStyle = 'rgba(200,170,110,.35)'; c.beginPath(); c.arc(64 + (i % 3) * 64, 96 + Math.floor(i / 3) * 64, 14, 0, 7); c.fill(); } });
  g.add(box(2.2, .012, 2.0, mat('#fff', { map: rugT, rough: .95, unique: true }), 0, .006, .1));
  // walls: painted plaster, skirting, a crown line
  const paint = mat('#7d948e', { rough: .9 }), trim = mat('#e8e4da', { rough: .5 });
  const wall = (w, x, z, ry, col = paint) => { const p = new THREE.Group(); p.position.set(x, 0, z); p.rotation.y = ry; g.add(p); p.add(box(w, 2.8, .12, col, 0, 1.4, 0)); p.add(box(w, .1, .03, trim, 0, .05, .075)); p.add(box(w, .06, .05, trim, 0, 2.76, .08)); };
  wall(5, 0, -1.8, 0); wall(5, 0, 2.5, Math.PI); wall(4.3, -2.2, .35, Math.PI / 2); wall(4.3, 2.2, .35, -Math.PI / 2);
  g.add(box(5, .1, 4.4, mat('#e4e0d6'), 0, 2.85, .35, { cast: false }));
  // back wall (-z): the window over the table: night city, lit windows, rain on the glass, a radiator and a plant on the sill
  const city = canvasTex(256, 256, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#0a0e1c'); gr.addColorStop(1, '#1e2438'); c.fillStyle = gr; c.fillRect(0, 0, w, h); for (let b = 0; b < 7; b++) { const x = b * 38 - 6, top = 60 + (b * 47) % 90; c.fillStyle = '#0c0f18'; c.fillRect(x, top, 34, h - top); for (let r = 0; r < 12; r++) for (let k = 0; k < 3; k++) if ((b * 7 + r * 3 + k * 5) % 4 === 0) { c.fillStyle = (r + k) % 3 ? '#e8c070' : '#a8c8e8'; c.fillRect(x + 5 + k * 10, top + 8 + r * 14, 5, 7); } } c.fillStyle = 'rgba(180,200,230,.18)'; for (let i = 0; i < 40; i++) c.fillRect((i * 61) % w, (i * 37) % h, 1, 6 + i % 7); });
  g.add(box(1.5, 1.05, .02, mat('#fff', { map: city, emissive: '#ffffff', emap: city, ei: .55, unique: true }), 0, 1.62, -1.73, { cast: false }));
  for (const [w, h, x, y] of [[1.6, .06, 0, 2.17], [1.6, .06, 0, 1.08], [.06, 1.1, -.78, 1.62], [.06, 1.1, .78, 1.62], [.04, 1.05, 0, 1.62]]) g.add(box(w, h, .07, trim, x, y, -1.7));
  g.add(box(1.7, .04, .2, trim, 0, 1.06, -1.64));
  const curt = mat('#8a4a3a', { rough: .95 });
  for (const x of [-1.0, 1.0]) { const c = box(.36, 1.5, .05, curt, x, 1.55, -1.64); g.add(c); }
  g.add(cyl(.012, 2.3, mat('#2a2a2a', { metal: .6 }), 0, 2.32, -1.64).rotateZ(Math.PI / 2));
  for (let i = 0; i < 9; i++) g.add(box(.035, .5, .06, mat('#d8d4cc', { rough: .4, metal: .3 }), -.45 + i * .11, .45, -1.68));
  const pot = new THREE.Group(); pot.position.set(.55, 1.08, -1.62); g.add(pot); pot.add(cyl(.07, .1, mat('#c86a4a'), 0, .05, 0, 14));
  for (let i = 0; i < 6; i++) { const lf = box(.03, .22, .07, mat('#4a7a3a'), Math.sin(i) * .02, .2, Math.cos(i) * .02); lf.rotation.set(Math.cos(i * 1.7) * .5, i, Math.sin(i * 1.3) * .5); pot.add(lf); }
  g.add(box(.12, .14, .08, mat('#3a3a42'), -.5, 1.15, -1.62)); g.add(box(.1, .1, .01, glow('#ffd890', .8), -.5, 1.15, -1.58));
  // wall clock by the window
  const clockT = canvasTex(128, 128, (c, w, h) => { c.fillStyle = '#f4f0e6'; c.beginPath(); c.arc(64, 64, 58, 0, 7); c.fill(); c.strokeStyle = '#222'; c.lineWidth = 6; c.stroke(); c.lineWidth = 4; c.beginPath(); c.moveTo(64, 64); c.lineTo(52, 30); c.moveTo(64, 64); c.lineTo(64, 14); c.stroke(); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; c.fillStyle = '#222'; c.fillRect(64 + Math.sin(a) * 47 - 2, 64 - Math.cos(a) * 47 - 2, 4, 4); } });
  const cf = new THREE.Mesh(new THREE.CircleGeometry(.14, 28), new THREE.MeshStandardMaterial({ map: clockT, roughness: .6 })); cf.position.set(1.3, 2.05, -1.73); g.add(cf);
  // left wall (+x): a galley kitchen: base cabinets, worktop, kettle, toaster, dish rack, upper cabinets, fridge with magnets
  const cab = mat('#d8d0c0', { rough: .6 }), top = mat('#3a3a3a', { rough: .4 });
  g.add(box(.6, .86, 2.2, cab, 1.88, .43, .2)); g.add(box(.64, .04, 2.24, top, 1.86, .88, .2));
  for (let i = 0; i < 4; i++) { g.add(box(.02, .7, .5, mat('#cfc6b4'), 1.57, .45, -.6 + i * .55)); g.add(box(.02, .02, .14, mat('#8a8a8a', { metal: .8 }), 1.555, .72, -.6 + i * .55)); }
  g.add(box(.4, .7, 2.2, cab, 1.98, 1.95, .2)); for (let i = 0; i < 4; i++) g.add(box(.02, .64, .5, mat('#cfc6b4'), 1.77, 1.95, -.6 + i * .55));
  g.add(box(.02, .03, 2.1, glow('#fff2d0', 1.2), 1.77, 1.58, .2, { cast: false }));
  const kettle = new THREE.Group(); kettle.position.set(1.8, .9, -.45); g.add(kettle); kettle.add(cyl(.09, .2, mat('#b8bcc0', { metal: .7, rough: .3 }), 0, .1, 0, 18)); kettle.add(box(.03, .1, .1, mat('#222'), -.1, .14, 0));
  g.add(box(.2, .16, .26, mat('#c0392b', { rough: .4 }), 1.82, .98, .25)); g.add(box(.02, .01, .18, mat('#111'), 1.82, 1.065, .2)); g.add(box(.02, .01, .18, mat('#111'), 1.82, 1.065, .3));
  for (let i = 0; i < 4; i++) { const pl = cyl(.09, .01, mat('#f0f0f0'), 1.85, 1.0, .7 + i * .045, 18); pl.rotation.x = Math.PI / 2; g.add(pl); }
  g.add(box(.7, 1.85, .7, mat('#e8e8e4', { rough: .35 }), 1.85, .93, 1.75)); g.add(box(.02, .5, .03, mat('#888', { metal: .8 }), 1.49, 1.25, 1.5));
  for (let i = 0; i < 7; i++) g.add(box(.01, .06, .06, mat(['#c0392b', '#2e86c1', '#f1c40f', '#27ae60'][i % 4]), 1.495, 1.0 + (i % 3) * .2, 1.6 + Math.floor(i / 3) * .15));
  // right wall (-x): the front door, a coat hook with a jacket, a tall bookcase full of books, a framed print
  g.add(box(.12, 2.1, .95, mat('#4a3a2e', { rough: .5 }), -2.13, 1.05, -.9)); for (const z of [-1.4, -.4]) g.add(box(.08, 2.16, .06, trim, -2.1, 1.08, z)); g.add(cyl(.025, .06, mat('#c9a64a', { metal: .9 }), -2.05, 1.0, -.55).rotateZ(Math.PI / 2));
  g.add(box(.06, .06, .5, mat('#3a2a1e'), -2.12, 1.75, .1)); const jacket = box(.12, .7, .4, mat('#2a3a2a', { rough: .9 }), -2.06, 1.38, .05); g.add(jacket);
  g.add(box(.36, 2.0, 1.0, mat('#5a3e28', { rough: .6 }), -1.98, 1.0, 1.25));
  for (let s = 0; s < 5; s++) { g.add(box(.32, .025, .96, mat('#4a321e'), -1.96, .2 + s * .4, 1.25)); for (let i = 0; i < 12; i++) { const bh = .22 + ((s * 7 + i * 5) % 9) * .015; g.add(box(.22, bh, .06, mat(['#7a2e2e', '#2e4a6a', '#c9a46a', '#3a5a3a', '#5a3a5a', '#d8d0c0'][(s + i * 2) % 6], { rough: .8 }), -1.9, .21 + s * .4 + bh / 2, .82 + i * .075)); } }
  const print = canvasTex(128, 160, (c, w, h) => { c.fillStyle = '#e8e0cc'; c.fillRect(0, 0, w, h); c.fillStyle = '#2e4a6a'; c.beginPath(); c.arc(64, 70, 36, 0, 7); c.fill(); c.fillStyle = '#c9a46a'; c.fillRect(20, 112, 88, 6); c.fillStyle = '#333'; c.font = 'bold 14px sans-serif'; c.textAlign = 'center'; c.fillText('HARBOUR', 64, 140); });
  g.add(box(.03, .6, .48, mat('#222'), -2.12, 1.75, 0)); g.add(box(.01, .54, .42, mat('#fff', { map: print, rough: .9, unique: true }), -2.1, 1.75, 0));
  // behind Owen (+z): a couch with cushions and a throw, a floor lamp, a TV on a low stand, a poster
  g.add(box(1.9, .42, .8, mat('#4a5a6a', { rough: .9 }), .2, .21, 2.0)); g.add(box(1.9, .55, .2, mat('#4a5a6a', { rough: .9 }), .2, .62, 2.32)); for (const x of [-.8, 1.2]) g.add(box(.18, .6, .8, mat('#43525f', { rough: .9 }), x, .4, 2.0));
  for (const [x, c] of [[-.4, '#c9a46a'], [.7, '#8a4a3a']]) { const cu = box(.38, .34, .12, mat(c, { rough: .95 }), x, .62, 2.14); cu.rotation.z = .1; g.add(cu); }
  g.add(box(.6, .02, .7, mat('#7a6a8a', { rough: .95 }), .55, .43, 1.95));
  g.add(cyl(.12, .03, mat('#222'), 1.55, .015, 2.15, 16)); g.add(cyl(.015, 1.5, mat('#222', { metal: .6 }), 1.55, .76, 2.15)); const shade = new THREE.Mesh(new THREE.CylinderGeometry(.14, .2, .26, 20, 1, true), mat('#f0e2c4', { emissive: '#ffcf8a', ei: .7, double: true })); shade.position.set(1.55, 1.58, 2.15); g.add(shade);
  const fl = new THREE.PointLight('#ffcf90', 1.0, 3.5, 1.6); fl.position.set(1.55, 1.5, 2.0); g.add(fl);
  const poster = canvasTex(128, 180, (c, w, h) => { c.fillStyle = '#1e1e28'; c.fillRect(0, 0, w, h); c.fillStyle = '#c0392b'; c.beginPath(); c.moveTo(64, 30); c.lineTo(110, 130); c.lineTo(18, 130); c.fill(); c.fillStyle = '#e8e0cc'; c.font = 'bold 16px sans-serif'; c.textAlign = 'center'; c.fillText('NIGHT', 64, 156); c.fillText('FERRY', 64, 172); });
  g.add(box(.5, .7, .03, mat('#111'), -.9, 1.75, 2.42)); g.add(box(.44, .64, .01, mat('#fff', { map: poster, rough: .9, unique: true }), -.9, 1.75, 2.4));
  // the table, two chairs (one pushed in on the window side), the open chess box and its lid, the phone, a mug of tea
  const wood = mat('#8a6440', { rough: .5 }), dark = mat('#3e2a1a', { rough: .6 });
  g.add(box(TBL.w, .05, TBL.d, wood, 0, TOP - .025, 0)); for (const sx of [-1, 1]) for (const sz of [-1, 1]) g.add(box(.07, TOP - .05, .07, dark, sx * (TBL.w / 2 - .07), (TOP - .05) / 2, sz * (TBL.d / 2 - .07)));
  const chair = (x, z, ry) => { const c = new THREE.Group(); c.position.set(x, 0, z); c.rotation.y = ry; g.add(c); c.add(box(.46, .05, .44, dark, 0, SEAT - .025, 0)); for (const sx of [-.19, .19]) for (const sz of [-.18, .18]) c.add(box(.04, SEAT - .05, .04, dark, sx, (SEAT - .05) / 2, sz)); for (const sx of [-.19, .19]) c.add(box(.04, .6, .04, dark, sx, SEAT + .3, .2)); c.add(box(.42, .22, .03, dark, 0, SEAT + .45, .2)); return c; };
  chair(0, .76, 0); chair(0, -.7, Math.PI);
  // the board: wood frame, 64 squares
  const bt = canvasTex(512, 512, (c, w, h) => { c.fillStyle = '#4a2e1a'; c.fillRect(0, 0, w, h); const m = 24, s = (w - 2 * m) / 8; for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) { c.fillStyle = (r + f) % 2 ? '#e8d8b0' : '#7a5232'; c.fillRect(m + f * s, m + r * s, s, s); } c.fillStyle = 'rgba(255,240,200,.6)'; c.font = '14px serif'; c.textAlign = 'center'; for (let f = 0; f < 8; f++) c.fillText('abcdefgh'[7 - f], m + f * s + s / 2, w - 6); });
  const BW = 8 * SQ + .05;
  g.add(box(BW, BT, BW, [mat('#4a2e1a'), mat('#4a2e1a'), mat('#fff', { map: bt, rough: .45, unique: true }), mat('#4a2e1a'), mat('#4a2e1a'), mat('#4a2e1a')], 0, TOP + BT / 2, BZ));
  // the box the set came in (open), and its lid lying beside it with the note taped inside; a $4 thrift sticker
  const bw = mat('#5a3a22', { rough: .5 });
  const B = new THREE.Group(); B.position.set(...BOXP); g.add(B); B.add(box(.2, .012, .32, bw, 0, .006, 0)); for (const s of [-1, 1]) { B.add(box(.012, .05, .32, bw, s * .094, .025, 0)); B.add(box(.2, .05, .012, bw, 0, .025, s * .154)); } B.add(box(.18, .004, .3, mat('#6a1e2a', { rough: 1 }), 0, .014, 0));
  const L = new THREE.Group(); L.position.set(...LID); L.rotation.y = .12; g.add(L); L.add(box(.2, .012, .32, bw, 0, .006, 0)); for (const s of [-1, 1]) { L.add(box(.012, .03, .32, bw, s * .094, .015, 0)); L.add(box(.2, .03, .012, bw, 0, .015, s * .154)); } L.add(box(.18, .004, .3, mat('#6a1e2a', { rough: 1 }), 0, .014, 0));
  const noteT = (txt) => canvasTex(256, 160, (c, w, h) => { c.fillStyle = '#efe6c8'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(120,140,180,.4)'; for (let y = 30; y < h; y += 24) { c.beginPath(); c.moveTo(0, y); c.lineTo(w, y); c.stroke(); } c.fillStyle = 'rgba(230,230,210,.7)'; c.fillRect(100, 0, 56, 14); c.fillStyle = '#1e1e2a'; c.font = 'italic bold 34px serif'; c.textAlign = 'center'; c.save(); c.translate(w / 2, h / 2 + 4); c.rotate(-.04); c.fillText(txt, 0, 12); c.restore(); });
  ud.notes = [noteT("Don't play black."), noteT("Don't let it win.")];
  const noteM = new THREE.MeshStandardMaterial({ map: ud.notes[0], roughness: .9 });
  const note = new THREE.Mesh(new THREE.PlaneGeometry(.15, .094), noteM); note.rotation.set(-Math.PI / 2, 0, -Math.PI / 2); note.position.set(0, .018, 0); L.add(note);
  ud.note = (i) => { if (noteM.map !== ud.notes[i]) { noteM.map = ud.notes[i]; noteM.needsUpdate = true; } };
  const stick = canvasTex(64, 40, (c, w, h) => { c.fillStyle = '#f1c40f'; c.fillRect(0, 0, w, h); c.fillStyle = '#222'; c.font = 'bold 24px sans-serif'; c.textAlign = 'center'; c.fillText('$4', w / 2, 30); });
  const st = new THREE.Mesh(new THREE.PlaneGeometry(.05, .032), new THREE.MeshStandardMaterial({ map: stick, roughness: .8 })); st.position.set(-.06, .056, .12); st.rotation.x = -Math.PI / 2; B.add(st);
  // the phone, face up, on speaker
  const ph = new THREE.Group(); ph.position.set(PHONE[0], PHONE[1] + .008, PHONE[2]); ph.rotation.y = -.3; g.add(ph);
  ph.add(box(.13, .014, .26, mat('#111318', { rough: .3, metal: .4 }), 0, 0, 0));
  const scr = canvasTex(180, 360, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#1e2a3e'); gr.addColorStop(1, '#0e121c'); c.fillStyle = gr; c.fillRect(0, 0, w, h); c.fillStyle = '#c9a46a'; c.beginPath(); c.arc(90, 90, 36, 0, 7); c.fill(); c.fillStyle = '#1e2a3e'; c.font = 'bold 40px sans-serif'; c.textAlign = 'center'; c.fillText('T', 90, 104); c.fillStyle = '#fff'; c.font = 'bold 26px sans-serif'; c.fillText('Tess', 90, 160); c.fillStyle = '#9ab'; c.font = '16px sans-serif'; c.fillText('03:12', 90, 186); for (let i = 0; i < 3; i++) { c.fillStyle = i === 1 ? '#3a8a5a' : '#2a3448'; c.beginPath(); c.arc(40 + i * 50, 300, 18, 0, 7); c.fill(); } c.fillStyle = '#fff'; c.font = '12px sans-serif'; c.fillText('speaker', 90, 330); });
  ud.scrM = new THREE.MeshStandardMaterial({ map: scr, emissive: 0xffffff, emissiveMap: scr, emissiveIntensity: .9, roughness: .4 });
  const s2 = new THREE.Mesh(new THREE.PlaneGeometry(.12, .24), ud.scrM); s2.rotation.x = -Math.PI / 2; s2.position.y = .0075; ph.add(s2);
  ud.phoneL = new THREE.PointLight('#8ab0e0', .12, .6, 2); ud.phoneL.position.set(PHONE[0], TOP + .1, PHONE[2]); g.add(ud.phoneL);
  // mug of tea (appears once he has made it)
  ud.tea = new THREE.Group(); ud.tea.position.set(...TEA); g.add(ud.tea); const tm = mat('#e8dcc8', { rough: .35, double: true });
  const tw = new THREE.Mesh(new THREE.CylinderGeometry(.06, .055, .13, 20, 1, true), tm); tw.position.y = .065; ud.tea.add(tw); ud.tea.add(cyl(.055, .006, tm, 0, .003, 0, 20)); const liq = new THREE.Mesh(new THREE.CircleGeometry(.056, 20), mat('#8a5a2a', { rough: .1 })); liq.rotation.x = -Math.PI / 2; liq.position.y = .1; ud.tea.add(liq);
  const hnd = new THREE.Mesh(new THREE.TorusGeometry(.03, .009, 8, 14, Math.PI), tm); hnd.rotation.z = -Math.PI / 2; hnd.position.set(.062, .07, 0); ud.tea.add(hnd);
  g.add(box(.1, .003, .1, mat('#c9a46a', { rough: .9 }), TEA[0], TOP + .0015, TEA[2]));
  // lights: a pendant over the table, the city through the window, the under-cabinet strip, a fill
  g.add(cyl(.006, .9, mat('#222'), 0, 2.4, BZ)); const pend = new THREE.Mesh(new THREE.ConeGeometry(.2, .18, 20, 1, true), mat('#2a3a3a', { rough: .5, double: true })); pend.position.set(0, 1.92, BZ); g.add(pend);
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(.05, 12, 10), glow('#fff0d0', 1.6)); bulb.position.set(0, 1.86, BZ); g.add(bulb); ud.bulb = bulb;
  ud.lamp = new THREE.SpotLight('#ffe0b0', 3.0, 5, .9, .7, 1.4); ud.lamp.position.set(0, 1.85, BZ); ud.lamp.target.position.set(0, 0, BZ); ud.lamp.castShadow = true; ud.lamp.shadow.mapSize.set(1024, 1024); ud.lamp.shadow.bias = -.0005; g.add(ud.lamp); g.add(ud.lamp.target);
  const moon = new THREE.DirectionalLight('#8aa0d8', .3); moon.position.set(.5, 2.4, -5); g.add(moon);
  const kl = new THREE.PointLight('#fff0d0', .5, 2.5, 1.8); kl.position.set(1.65, 1.5, .2); g.add(kl);
  g.add(new THREE.HemisphereLight('#e0e4f0', '#3a3024', .75)); const face = new THREE.PointLight('#ffe2b8', .9, 3.2, 1.6); face.position.set(.35, 1.75, -.45); g.add(face);
  ud.tick = (t, o = {}) => { const d = o.dim ?? 1; ud.lamp.intensity = 3.0 * d; ud.bulb.material.emissiveIntensity = 1.6 * d; ud.tea.visible = !!o.tea; const v = o.voice || 0; ud.scrM.emissiveIntensity = .9 + .5 * v * (.5 + .5 * Math.sin(t * 22)); ud.phoneL.intensity = .12 + .2 * v; ud.note(o.note || 0); };
  return g;
}

// ---------- cast and props ----------
const ep = {
  key: 'ep67', brand: 'GLITCH FILES', tag: 'GLITCH FILES · EP 67', title: 'YOUR MOVE', tint: [1.0, 1.0, 1.03],
  speakers: {
    owen: { name: 'OWEN', role: 'NARRATION', hi: '#ffd59a' },
    tess: { name: 'TESS', role: 'ON SPEAKER', hi: '#f0b8d8', color: '#f0b8d8' },
  },
  init(E) {
    E.sets.flat = buildFlat();
    const C = E.cast;
    C.owen = new Char({ name: 'owen', skin: '#c89070', hair: '#5a3a22', hairStyle: 'short', top: '#3a4a6a', sleeve: '#3a4a6a', pants: '#2a2a30', shoes: '#1e1e22', ...HEAD });
    const P = E.props; P.pieces = {};
    const wm = mat('#efe4cc', { rough: .35 }), bm = mat('#222026', { rough: .3 });
    for (const [sqr, [col, k]] of Object.entries(HOME)) {
      const [r, h] = KIND[k], m = col === 'w' ? wm : bm, p = new THREE.Group();
      const base = new THREE.Mesh(new THREE.CylinderGeometry(r * .8, r, h * .22, 16), m); base.position.y = h * .11; p.add(base);
      const stem = new THREE.Mesh(new THREE.CylinderGeometry(r * .38, r * .62, h * .5, 12), m); stem.position.y = h * .47; p.add(stem);
      if (k === 'p') { const hd = new THREE.Mesh(new THREE.SphereGeometry(r * .62, 12, 10), m); hd.position.y = h - r * .62; p.add(hd); }
      if (k === 'r') { const hd = new THREE.Mesh(new THREE.CylinderGeometry(r * .8, r * .7, h * .28, 14), m); hd.position.y = h * .86; p.add(hd); }
      if (k === 'n') { const hd = box(r * .9, h * .38, r * 1.6, m, 0, h * .8, r * .2); hd.rotation.x = -.35; p.add(hd); p.add(box(r * .5, r * .5, r * .5, m, 0, h - r * .25, -r * .3)); }
      if (k === 'b') { const hd = new THREE.Mesh(new THREE.SphereGeometry(r * .55, 12, 10), m); hd.scale.y = 1.5; hd.position.y = h - r * .85; p.add(hd); p.add(new THREE.Mesh(new THREE.SphereGeometry(r * .18, 8, 6), m)).position.set(0, h - r * .12, 0); }
      if (k === 'q') { const hd = new THREE.Mesh(new THREE.CylinderGeometry(r * .75, r * .4, h * .22, 14), m); hd.position.y = h * .86; p.add(hd); }
      if (k === 'k') { const hd = new THREE.Mesh(new THREE.CylinderGeometry(r * .68, r * .4, h * .2, 14), m); hd.position.y = h * .8; p.add(hd); p.add(box(r * .22, h * .14, r * .22, m, 0, h * .94, 0)); p.add(box(r * .6, r * .22, r * .22, m, 0, h * .95, 0)); }
      p.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
      if (col === 'b' && k === 'n') p.rotation.y = Math.PI;   // knights face the opponent
      E.scene.add(p); P.pieces[sqr] = p;
    }
  },
};

// ---------- staging ----------
const U = S => S.set.userData;
const seat = (S, o = {}) => ({ ...AT.owen, sit: true, seatH: SEAT, t: S.t, expr: o.expr || 'neutral', noBlink: !!o.stare, head: o.head || [0, .3], lean: o.lean ?? .1 });
const restAt = (C, hand, x, z) => C.solveArm(hand, [x, TOP + .07, z], { point: [0, -.34, .04] });
const headOf = (S, dy = 0) => wp(S.c.owen.head, 0, S.c.owen.hs / 2 + .02 + dy, 0);
const R = {};
const rests = (S) => { if (R.ok) return; const C = S.c.owen; C.pose(seat(S)); R.armL = restAt(C, 'L', .42, .41); R.armR = restAt(C, 'R', -.42, .41); R.ok = true; };
const pose = (S, o = {}) => { rests(S); S.c.owen.pose({ ...seat(S, o), armL: R.armL, armR: R.armR, ...(o.arms || {}) }); };
// where every piece stands after the first n moves of the game; over: { homeSquare: [x,y,z] } for one in a hand or sliding
const board = (S, n, over = {}) => {
  const at = {}; for (const s of Object.keys(HOME)) at[s] = s;   // home square -> current square
  for (let i = 0; i < n; i++) { const [a, b] = ORDER[i]; const id = Object.keys(at).find(k => at[k] === a); at[id] = b; }
  for (const [id, cur] of Object.entries(at)) { const p = S.p.pieces[id]; p.position.set(...(over[id] || sq(cur))); }
  return at;
};
const idAt = (n, square) => { const at = {}; for (const s of Object.keys(HOME)) at[s] = s; for (let i = 0; i < n; i++) { const [a, b] = ORDER[i]; const id = Object.keys(at).find(k => at[k] === a); at[id] = b; } return Object.keys(at).find(k => at[k] === square); };
// Owen's right hand moves a white piece: fingertip pinch from above, lift, carry, lower, let go (paths built once)
const HEADB = [-.12, .5], LIFT = .17;
const K = {};
const keys = (S, n) => {
  if (K[n]) return K[n]; rests(S);
  const [from, to] = ORDER[n], id = idAt(n, from), [r, h] = KIND[HOME[id][1]];
  const P = pincher({ C: S.c.owen, hand: 'R', r, h, pts: cylPts(r, h), pose: head => ({ ...seat(S, { head }), armL: R.armL }) });
  const A = sq(from), B = sq(to), A2 = [A[0], A[1] + LIFT, A[2]], B2 = [B[0], B[1] + LIFT, B[2]];
  const k = { P, id, A, B };
  k.grab = P.grab(A, HEADB); k.lift = P.path(k.grab, A, A2, HEADB); k.carry = P.path(k.lift[P.N], A2, B2, HEADB); k.lower = P.path(k.carry[P.N], B2, B, HEADB);
  S.c.owen.pose({ ...seat(S, { head: HEADB }), armL: R.armL, armR: k.lower[P.N] }); const g = P.place(); k.corr2 = [B[0] - g.P[0], B[1] - g.P[1], B[2] - g.P[2]];
  console.log('ep67 move', from + to, 'err grab', k.grab.err.toFixed(3), 'lift', k.lift.worst.toFixed(3), 'carry', k.carry.worst.toFixed(3), 'lower', k.lower.worst.toFixed(3));
  return (K[n] = k);
};
// u in 0..1 over the whole move; o: pose extras (expr, stare)
const play = (S, n, u, o = {}) => {
  const k = keys(S, n), P = k.P;
  const { n: ph, k: e } = phases(u, [[0, .14], [.14, .3], [.3, .64], [.64, .84], [.84, 1]], smooth);
  const arm = [mixA(R.armR, k.grab, e), P.along(k.lift, e), P.along(k.carry, e), P.along(k.lower, e), mixA(k.lower[P.N], R.armR, e)][ph];
  S.c.owen.pose({ ...seat(S, { head: HEADB, expr: o.expr, stare: o.stare }), armL: R.armL, armR: arm });
  const ov = o.over || {};
  if (ph === 0) board(S, n, ov);
  else if (ph === 4) board(S, n + 1, ov);
  else { const g = P.place(), w = ph === 1 ? 1 - e : 0, w2 = ph === 3 ? e : 0, c = k.grab.corr; board(S, n, { ...ov, [k.id]: [g.P[0] + c[0] * w + k.corr2[0] * w2, g.P[1] + c[1] * w + k.corr2[1] * w2, g.P[2] + c[2] * w + k.corr2[2] * w2] }); }
};
// the black knight glides c6 -> d4 along the board, on its own
const slide = (S, u) => { const A = sq('c6'), B = sq('d4'), k = smooth(u); return { b8: [lerp(A[0], B[0], k), PB, lerp(A[2], B[2], k)] }; };
const room = (S, o = {}) => U(S).tick(S.t, o);

// ---------- cameras ----------
const WIDE = { p: [1.55, 1.95, -1.45], p2: [1.4, 1.9, -1.35], l: [-.1, .95, .3], fov: 48, ap: .001, focus: 2.6 };
const OTS = { p: [1.0, 2.2, 1.15], p2: [.94, 2.16, 1.08], l: [-.1, TOP, .05], fov: 40, ap: .002, focus: 2.0 };
const OWENF = { p: [1.15, 1.66, -1.5], p2: [1.08, 1.65, -1.4], l: S => headOf(S, -.12), fov: 34, ap: .003 };
const BOARDLOW = { p: [-.08, 1.08, -.58], p2: [-.05, 1.06, -.52], l: [-.05, TOP + .05, .15], fov: 44, ap: .004, focus: .75 };
const MOVEC = { p: [-1.5, 1.2, .16], p2: [-1.43, 1.19, .16], l: [-.2, TOP + .06, .17], fov: 38, ap: .003, focus: 1.3 };
const FRONTR = { p: [-.95, 1.85, -.95], p2: [-.88, 1.82, -.88], l: [-.15, TOP + .12, .2], fov: 40, ap: .002, focus: 1.6 };
const PHONEC = { p: [.95, 1.25, .45], p2: [.9, 1.22, .41], l: [PHONE[0], TOP, PHONE[2]], fov: 34, ap: .006, focus: .6 };
const NOTEC = { p: [-.88, 1.28, -.3], p2: [-.84, 1.25, -.26], l: [LID[0], TOP, LID[2]], fov: 30, ap: .006, focus: .55 };
const SLIDEC = { p: [.7, 1.2, -.45], p2: [.66, 1.18, -.41], l: [-.06, TOP + .09, .02], fov: 44, ap: .004, focus: .85 };

const HOLD = .64;   // the W3 pawn is held over h4 while the knight slides
ep.beats = [
  { spk: 'owen', text: 'I bought an old chess set at a thrift store for four dollars. Taped inside the lid was a note. Don\'t play black. Easy, I thought. I live alone. I\'d play white, and nobody would play black.', flag: 'THRIFT FIND · 11:40 PM', hold: .4,
    shots: [
      { set: 'flat', w: 1.3, amb: 'room', act: (S) => { room(S); pose(S, { head: [-.1, .45] }); board(S, 0); }, cam: WIDE, fx: { fadeIn: .6 } },
      { set: 'flat', w: 1, act: (S) => { room(S); pose(S, { head: [-.45, .5] }); board(S, 0); }, cam: NOTEC },
      { set: 'flat', w: 1, act: (S) => { room(S); pose(S, { head: [0, .3], expr: 'happy' }); board(S, 0); }, cam: OWENF },
    ] },
  { spk: 'owen', text: 'I set it up on the kitchen table, moved my first pawn, and went to make some tea. When I came back, one of the black pawns had moved forward two squares.', hold: .4,
    shots: [
      { set: 'flat', w: 1.3, act: (S, u) => { room(S); play(S, 0, seg(u, .05, .95)); }, cam: MOVEC, sfx: [[.72, 'tap', .5]] },
      { set: 'flat', w: 1.1, act: (S) => { room(S, { tea: true }); pose(S, { head: [0, .45], expr: 'suspicious' }); board(S, 2); }, cam: BOARDLOW },
      { set: 'flat', w: .9, act: (S) => { room(S, { tea: true }); pose(S, { head: [.05, .4], expr: 'suspicious', stare: true }); board(S, 2); }, cam: OWENF },
    ] },
  { spk: 'owen', text: 'I called my sister on speaker and laughed about it. I moved my knight, and I stared at the board. Nothing. I blinked once, and black\'s knight was already out.', hold: .5,
    shots: [
      { set: 'flat', w: .9, act: (S) => { room(S, { tea: true, voice: .3 }); pose(S, { head: [.3, .45], expr: 'happy' }); board(S, 2); }, cam: PHONEC },
      { set: 'flat', w: 1.3, act: (S, u) => { room(S, { tea: true }); play(S, 2, seg(u, .05, .95)); }, cam: FRONTR, sfx: [[.72, 'tap', .5]] },
      { set: 'flat', w: .8, act: (S) => { room(S, { tea: true }); pose(S, { head: [-.05, .45], expr: 'suspicious', stare: true }); board(S, 3); }, cam: OWENF },
      { set: 'flat', w: .9, act: (S) => { room(S, { tea: true }); pose(S, { head: [-.05, .45], expr: 'shocked' }); board(S, 4); }, cam: BOARDLOW, fx: { glitch: [[0, .12, .5]] }, sfx: [[0, 'tap', .35]] },
    ] },
  { spk: 'tess', text: 'Wait. Who are you playing? Owen, you live alone.', hold: .6,
    shots: [
      { set: 'flat', w: .9, act: (S) => { room(S, { tea: true, voice: 1 }); pose(S, { head: [.35, .5], expr: 'worried' }); board(S, 4); }, cam: PHONEC },
      { set: 'flat', w: 1, act: (S) => { room(S, { tea: true, voice: 1 }); pose(S, { head: [0, .4], expr: 'worried', stare: true }); board(S, 4); }, cam: OWENF, fx: { hum: .3 } },
    ] },
  { spk: 'owen', text: 'I didn\'t answer. I picked up my next pawn, and while it was still in my hand, a black knight slid across the board by itself. Right in front of me. I hadn\'t even finished my move.', hold: .5,
    shots: [
      { set: 'flat', w: 1.2, act: (S, u) => { room(S, { tea: true }); play(S, 4, HOLD * smooth(seg(u, .05, .95)), { expr: 'worried' }); }, cam: MOVEC },
      { set: 'flat', w: 1.3, act: (S, u) => { room(S, { tea: true }); play(S, 4, HOLD, { expr: 'shocked', stare: true, over: slide(S, seg(u, .2, .75)) }); }, cam: SLIDEC, fx: { hum: .4 }, sfx: [[.2, 'scrape', .25]] },
      { set: 'flat', w: 1, act: (S) => { room(S, { tea: true }); play(S, 4, HOLD, { expr: 'shocked', stare: true, over: slide(S, 1) }); }, cam: OWENF, fx: { glitch: [[.1, .15, .5]] } },
    ] },
  { spk: 'owen', text: 'I set the pawn down. And when I looked at the note in the lid again, it didn\'t say don\'t play black anymore. It said, don\'t let it win. So... would you make your move?', hold: 1.6, tail: .6,
    shots: [
      { set: 'flat', w: 1.1, act: (S, u) => { room(S, { tea: true }); play(S, 4, lerp(HOLD, 1, smooth(seg(u, .05, .9))), { expr: 'scared', over: { b8: sq('d4') } }); }, cam: MOVEC, sfx: [[.4, 'tap', .5]] },
      { set: 'flat', w: 1.2, act: (S, u) => { room(S, { tea: true, note: u > .45 ? 1 : 0 }); pose(S, { head: [-.45, .5], expr: 'scared', stare: true }); board(S, 6); }, cam: NOTEC, fx: { glitch: [[.45, .2, .7]], hum: .4 }, sfx: [[.45, 'sting', .5]] },
      { set: 'flat', w: 1.4, act: (S, u) => { room(S, { tea: true, note: 1, dim: 1 - .3 * smooth(seg(u, .1, .6)) }); pose(S, { head: [0, .35], expr: 'scared', stare: true }); board(S, 6); }, cam: OWENF, fx: { hum: .6, glitch: [[.55, .15, .5]] } },
    ] },
];
ep.end = { top: 'YOU DECIDE', l1: 'A) MAKE YOUR MOVE', l2: '...OR', l3: 'B) PUT IT BACK IN THE BOX', cta: 'Comment A or B ↓', dur: 4.5 };
ep.upload = {
  title: 'The thrift store chess set said "don\'t play black"… 😨 #shorts',
  description: "Four dollars at a thrift store. A note taped inside the lid: don't play black. I live alone, so I played white.\nThen black started moving. First when I looked away. Then right in front of me.\nWould you make your move, or put it back in the box? Comment A or B.\n\n#r-shortz #glitchfiles #glitchinthematrix #creepy #scarystories #storytime #unexplained #paranormal #shorts",
  tags: 'r-shortz, glitchfiles, glitchinthematrix, creepy, scarystories, storytime, unexplained, paranormal, chess, thrift store, haunted, animation, shorts, fyp',
};
export default ep;
