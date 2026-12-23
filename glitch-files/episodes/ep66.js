// GLITCH FILES · EP 66 — "Plus One"
// A "my family insists on a relative who doesn't exist" story of the kind r/Glitch_in_the_Matrix is known for, retold in our own words; names, farmhouse and details are ours.
import * as THREE from 'three';
import { Char, box, cyl, mat, glow, canvasTex, smooth, lerp, seg, clamp, wp } from '../engine/lib.js';
import { holder, cylPts, lerp3, mixA, phases } from '../engine/hold.js';

const TOP = .76, SEAT = .46;
const TBL = { w: 1.4, d: .8 };
const HEAD = { headScale: .76, neck: true };
const AT = { maya: { x: 0, z: .78, ry: Math.PI }, mom: { x: 0, z: -.78, ry: 0 }, dad: { x: 1.02, z: 0, ry: -Math.PI / 2 } };
const EMPTY = { x: -1.02, z: 0 };                    // the fourth chair ("Danny's")
const BOWL0 = [-.24, TOP, -.27];                     // potatoes, by Mom's left hand
const DEST = [-.44, TOP, -.15];                      // set down beside the empty place's plate
const GLASS = [-.44, TOP, .16];                      // water glass at the empty place

// ---------- set: a farmhouse dining room at dusk ----------
export function buildDining() {
  const g = new THREE.Group(), ud = g.userData;
  const boards = canvasTex(512, 512, (c, w, h) => { for (let i = 0; i < 8; i++) { c.fillStyle = ['#6e4a2c', '#664428', '#755030', '#6a4629'][i % 4]; c.fillRect(0, i * 64, w, 64); c.fillStyle = 'rgba(0,0,0,.3)'; c.fillRect(0, i * 64 + 62, w, 2); for (let k = 0; k < 5; k++) { c.fillStyle = 'rgba(40,25,10,.25)'; c.beginPath(); c.ellipse((i * 97 + k * 151) % w, i * 64 + 30, 16, 3, 0, 0, 6.3); c.fill(); } } }, { repeat: [3, 3] });
  g.add(box(7, .1, 7, mat('#fff', { map: boards, rough: .7, unique: true }), 0, -.05, 0));
  // oval-ish braided rug under the table
  const rugT = canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#5a2e2a'; c.fillRect(0, 0, w, h); for (let i = 0; i < 9; i++) { c.strokeStyle = ['#8a5a3a', '#c9a46a', '#3a4a5a', '#e0d2b0'][i % 4]; c.lineWidth = 9; c.strokeRect(10 + i * 13, 10 + i * 13, w - 20 - i * 26, h - 20 - i * 26); } });
  g.add(box(3.0, .012, 2.4, mat('#fff', { map: rugT, rough: .95, unique: true }), 0, .006, 0));
  // walls: floral wallpaper above a wood wainscot, crown moulding
  const paper = canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#d9cba8'; c.fillRect(0, 0, w, h); for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) { const cx = x * 64 + (y % 2) * 32 + 16, cy = y * 64 + 32; c.fillStyle = 'rgba(150,70,70,.35)'; for (let k = 0; k < 5; k++) { c.beginPath(); c.arc(cx + Math.cos(k * 1.26) * 7, cy + Math.sin(k * 1.26) * 7, 5, 0, 7); c.fill(); } c.fillStyle = 'rgba(80,110,70,.4)'; c.fillRect(cx - 1, cy + 8, 2, 14); } c.fillStyle = 'rgba(120,90,60,.12)'; for (let x = 0; x < w; x += 32) c.fillRect(x, 0, 2, h); }, { repeat: [5, 2] });
  const wallM = mat('#fff', { map: paper, rough: .9, unique: true }), wain = mat('#6a4a2e', { rough: .6 }), trim = mat('#efe6d2', { rough: .5 });
  const wall = (w, x, z, ry) => { const p = new THREE.Group(); p.position.set(x, 0, z); p.rotation.y = ry; g.add(p); p.add(box(w, 2.9, .12, wallM, 0, 1.45, 0)); p.add(box(w, .9, .03, wain, 0, .45, .075)); p.add(box(w, .05, .05, trim, 0, .92, .09)); p.add(box(w, .1, .08, trim, 0, 2.85, .08)); p.add(box(w, .12, .04, wain, 0, .06, .09)); };
  wall(6.4, 0, -3, 0); wall(6.4, 0, 3, Math.PI); wall(6, -3.2, 0, Math.PI / 2); wall(6, 3.2, 0, -Math.PI / 2);
  g.add(box(6.4, .1, 6.4, mat('#e8e0cc'), 0, 2.95, 0, { cast: false }));
  // back wall (-z): window with dusk fields, curtains, a sideboard with a lamp, a pie, stacked plates
  const dusk = canvasTex(256, 256, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#3a3a6a'); gr.addColorStop(.55, '#c9785a'); gr.addColorStop(.6, '#2a2a1e'); gr.addColorStop(1, '#14140e'); c.fillStyle = gr; c.fillRect(0, 0, w, h); c.fillStyle = '#0e0e0a'; c.fillRect(160, 120, 40, 34); c.beginPath(); c.moveTo(150, 122); c.lineTo(180, 100); c.lineTo(210, 122); c.fill(); for (let i = 0; i < 12; i++) c.fillRect(i * 22, 150 - (i % 3) * 3, 2, 8); });
  g.add(box(1.4, 1.1, .02, mat('#fff', { map: dusk, emissive: '#ffffff', emap: dusk, ei: .45, unique: true }), -1.2, 1.7, -2.93, { cast: false }));
  for (const [w, h, x, y] of [[1.5, .07, -1.2, 2.27], [1.5, .07, -1.2, 1.13], [.07, 1.1, -1.94, 1.7], [.07, 1.1, -.46, 1.7], [.04, 1.1, -1.2, 1.7], [1.5, .04, -1.2, 1.7]]) g.add(box(w, h, .06, trim, x, y, -2.9));
  const lace = canvasTex(64, 64, (c, w, h) => { c.fillStyle = '#f2ead8'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(150,130,100,.5)'; for (let i = 0; i < 8; i++) { c.beginPath(); c.arc(i * 8 + 4, (i % 2) * 8 + 8, 4, 0, 7); c.stroke(); } }, { repeat: [2, 5] });
  for (const x of [-2.05, -.35]) g.add(box(.35, 1.4, .03, mat('#fff', { map: lace, rough: .9, unique: true }), x, 1.65, -2.86));
  g.add(cyl(.015, 2.0, mat('#4a3020'), -1.2, 2.38, -2.86).rotateZ(Math.PI / 2));
  g.add(box(1.6, .8, .45, mat('#5a3a22', { rough: .5 }), 1.4, .4, -2.7)); g.add(box(1.66, .04, .5, mat('#4a2e1a'), 1.4, .82, -2.69));
  for (let i = 0; i < 3; i++) { g.add(box(.48, .3, .02, mat('#6a4628'), .9 + i * .5, .52, -2.47)); g.add(cyl(.02, .02, mat('#c9a64a', { metal: .9 }), .9 + i * .5, .52, -2.45).rotateX(Math.PI / 2)); }
  const lampB = cyl(.1, .3, mat('#7a8a9a', { rough: .3 }), 2.0, .99, -2.7, 16); g.add(lampB);
  const shadeL = new THREE.Mesh(new THREE.CylinderGeometry(.13, .2, .22, 20, 1, true), mat('#f2e2c0', { emissive: '#ffcf8a', ei: .5, double: true })); shadeL.position.set(2.0, 1.3, -2.7); g.add(shadeL);
  const lampL = new THREE.PointLight('#ffcf90', 1.2, 3.5, 1.6); lampL.position.set(2.0, 1.25, -2.6); g.add(lampL);
  g.add(cyl(.16, .05, mat('#d8a860', { rough: .6 }), 1.3, .865, -2.68, 20)); g.add(cyl(.17, .01, mat('#f2efe8'), 1.3, .845, -2.68, 20));
  for (let i = 0; i < 5; i++) g.add(cyl(.12, .012, mat('#f2efe8'), .75, .85 + i * .014, -2.68, 18));
  // front wall (+z): china hutch with plates and cups, framed family photos (three people), a doorway to the hall
  g.add(box(1.5, 2.1, .5, mat('#5a3a22', { rough: .5 }), -1.3, 1.05, 2.72)); g.add(box(1.4, .9, .02, mat('#2a1e14'), -1.3, 1.6, 2.465));
  for (const y of [1.3, 1.62, 1.94]) g.add(box(1.38, .03, .4, mat('#6a4628'), -1.3, y, 2.7));
  for (let s = 0; s < 3; s++) for (let i = 0; i < 5; i++) { const pl = cyl(.1, .015, mat(i % 2 ? '#e8ecf0' : '#d8e4ee'), -1.85 + i * .27, 1.42 + s * .32, 2.6, 18); pl.rotation.x = Math.PI / 2 - .25; g.add(pl); }
  g.add(box(1.5, .7, .5, mat('#5a3a22'), -1.3, .35, 2.72)); for (const x of [-1.65, -.95]) g.add(box(.6, .55, .02, mat('#6a4628'), x, .36, 2.465));
  const famT = canvasTex(128, 160, (c, w, h) => { c.fillStyle = '#c9b48a'; c.fillRect(0, 0, w, h); c.fillStyle = '#7a9a6a'; c.fillRect(0, 100, w, 60); for (const [x, s, col] of [[34, 1, '#4a6a5a'], [64, .8, '#7a3a4a'], [94, 1.05, '#5a4a3a']]) { c.fillStyle = '#e8c09a'; c.beginPath(); c.arc(x, 70 - s * 10, 10 * s, 0, 7); c.fill(); c.fillStyle = col; c.fillRect(x - 11 * s, 82 - s * 10, 22 * s, 50 * s); } });
  for (const [x, y, s] of [[.4, 1.8, 1], [.95, 1.65, .8], [1.35, 1.95, .7]]) { g.add(box(.36 * s, .45 * s, .03, mat('#3a2614'), x, y, 2.93)); const ph = box(.3 * s, .38 * s, .005, mat('#fff', { map: famT, rough: .8, unique: true }), x, y, 2.91); g.add(ph); }
  g.add(box(1.0, 2.2, .14, mat('#1a140e'), 2.3, 1.1, 2.95)); for (const x of [1.78, 2.82]) g.add(box(.06, 2.25, .1, trim, x, 1.12, 2.92)); g.add(box(1.12, .06, .1, trim, 2.3, 2.24, 2.92));
  // left wall (-x, behind the empty chair): tall clock, a plant on a stand, a framed sampler
  g.add(box(.5, 2.0, .35, mat('#4a2e1a', { rough: .5 }), -3.0, 1.0, -1.4));
  ud.clockT = canvasTex(128, 128, (c, w, h) => { c.fillStyle = '#f2ead6'; c.beginPath(); c.arc(64, 64, 58, 0, 7); c.fill(); c.strokeStyle = '#2a1e14'; c.lineWidth = 5; c.stroke(); c.lineWidth = 4; c.beginPath(); c.moveTo(64, 64); c.lineTo(64 + 26, 64 + 18); c.moveTo(64, 64); c.lineTo(64 - 6, 64 - 44); c.stroke(); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; c.fillStyle = '#2a1e14'; c.fillRect(64 + Math.sin(a) * 46 - 2, 64 - Math.cos(a) * 46 - 2, 4, 4); } });
  const face = new THREE.Mesh(new THREE.CircleGeometry(.17, 28), new THREE.MeshStandardMaterial({ map: ud.clockT, roughness: .6 })); face.position.set(-2.82, 1.62, -1.4); face.rotation.y = Math.PI / 2; g.add(face);
  ud.pend = box(.03, .4, .03, mat('#c9a64a', { metal: .9, rough: .3 }), -2.82, 1.05, -1.4); g.add(ud.pend);
  g.add(cyl(.18, .7, mat('#3a2614'), -2.9, .35, 1.4, 12)); const pot = new THREE.Group(); pot.position.set(-2.9, .7, 1.4); g.add(pot); pot.add(cyl(.16, .24, mat('#a85a3a'), 0, .12, 0, 16));
  for (let i = 0; i < 8; i++) { const lf = box(.05, .45, .13, mat('#3a6a3a', { rough: .7 }), Math.sin(i) * .05, .45, Math.cos(i) * .05); lf.rotation.set(Math.cos(i * 1.7) * .45, i, Math.sin(i * 1.3) * .45); pot.add(lf); }
  const samp = canvasTex(128, 96, (c, w, h) => { c.fillStyle = '#efe6cc'; c.fillRect(0, 0, w, h); c.fillStyle = '#7a2e2e'; c.font = 'bold 18px serif'; c.textAlign = 'center'; c.fillText('HOME SWEET', 64, 40); c.fillText('HOME', 64, 64); c.fillStyle = '#4a6a3a'; for (let i = 0; i < 10; i++) c.fillRect(8 + i * 12, 80, 6, 6); });
  g.add(box(.03, .42, .55, mat('#3a2614'), -3.12, 1.9, .2)); g.add(box(.01, .36, .48, mat('#fff', { map: samp, rough: .9, unique: true }), -3.1, 1.9, .2));
  // right wall (+x, behind Dad): kitchen doorway glowing, a calendar, coat of the season on a hook
  g.add(box(.14, 2.2, 1.0, mat('#3a2a1a'), 3.13, 1.1, -1.2)); g.add(box(.02, 2.1, .9, glow('#ffe0a8', .5), 3.1, 1.05, -1.2, { cast: false }));
  const kit = new THREE.PointLight('#ffd8a0', .8, 3, 1.6); kit.position.set(2.8, 1.6, -1.2); g.add(kit);
  const cal = canvasTex(96, 128, (c, w, h) => { c.fillStyle = '#f4f0e6'; c.fillRect(0, 0, w, h); c.fillStyle = '#7a3a2a'; c.fillRect(0, 0, w, 50); c.fillStyle = '#ddd'; for (let r = 0; r < 5; r++) for (let k = 0; k < 7; k++) c.fillRect(6 + k * 12.5, 58 + r * 13, 10, 10); c.fillStyle = '#c0392b'; c.fillRect(6 + 6 * 12.5, 58 + 2 * 13, 10, 10); });
  g.add(box(.01, .5, .38, mat('#fff', { map: cal, rough: .9, unique: true }), 3.12, 1.6, .7));
  // the table: cloth, runner, roast chicken on a platter, gravy boat, bread basket, candles, salt and pepper
  const wood = mat('#6a4428', { rough: .5 }), dark = mat('#4a2e1a', { rough: .6 });
  g.add(box(TBL.w, .05, TBL.d, wood, 0, TOP - .03, 0)); for (const sx of [-1, 1]) for (const sz of [-1, 1]) g.add(box(.08, TOP - .05, .08, dark, sx * (TBL.w / 2 - .08), (TOP - .05) / 2, sz * (TBL.d / 2 - .08)));
  g.add(box(TBL.w + .1, .004, TBL.d + .1, mat('#b4aa96', { rough: .95 }), 0, TOP - .003, 0)); g.add(box(TBL.w + .12, .2, .004, mat('#f2ece0', { rough: .9 }), 0, TOP - .1, TBL.d / 2 + .05)); g.add(box(TBL.w + .12, .2, .004, mat('#f2ece0', { rough: .9 }), 0, TOP - .1, -TBL.d / 2 - .05));
  g.add(box(.3, .003, TBL.d + .1, mat('#7a2e2e', { rough: .9 }), .2, TOP + .001, 0));
  const platter = new THREE.Group(); platter.position.set(.22, TOP, 0); g.add(platter);
  platter.add(cyl(.2, .015, mat('#f4f0e8'), 0, .008, 0, 24)); const chick = new THREE.Mesh(new THREE.SphereGeometry(.11, 16, 12), mat('#c07a3a', { rough: .45 })); chick.scale.set(1.2, .7, .9); chick.position.y = .09; platter.add(chick);
  for (const s of [-1, 1]) { const leg = new THREE.Mesh(new THREE.SphereGeometry(.045, 10, 8), mat('#b06a2e', { rough: .45 })); leg.position.set(.11, .07, s * .06); platter.add(leg); }
  for (let i = 0; i < 6; i++) { const v = new THREE.Mesh(new THREE.SphereGeometry(.025, 8, 6), mat(i % 2 ? '#d88a3a' : '#5a8a3a')); v.position.set(Math.cos(i) * .16, .03, Math.sin(i) * .16); platter.add(v); }
  g.add(cyl(.05, .05, mat('#f4f0e8'), .5, TOP + .025, -.15, 14)); g.add(box(.05, .015, .02, mat('#f4f0e8'), .56, TOP + .045, -.15));
  const bread = new THREE.Group(); bread.position.set(.48, TOP, .17); g.add(bread); bread.add(cyl(.1, .06, mat('#a8804a', { rough: .9 }), 0, .03, 0, 14)); for (let i = 0; i < 3; i++) { const r = new THREE.Mesh(new THREE.SphereGeometry(.04, 10, 8), mat('#d8a860')); r.position.set(Math.cos(i * 2) * .04, .07, Math.sin(i * 2) * .04); bread.add(r); }
  ud.flames = [];
  for (const z of [-.12, .12]) { g.add(cyl(.03, .02, mat('#c9a64a', { metal: .9, rough: .3 }), -.1, TOP + .01, z, 12)); g.add(cyl(.014, .2, mat('#f4f0e0'), -.1, TOP + .12, z, 10)); const f = new THREE.Mesh(new THREE.SphereGeometry(.012, 8, 6), glow('#ffcf6a', 3)); f.scale.set(1, 1.8, 1); f.position.set(-.1, TOP + .24, z); g.add(f); ud.flames.push(f); }
  ud.candle = new THREE.PointLight('#ffb860', .35, 2.0, 2); ud.candle.position.set(-.1, TOP + .3, 0); g.add(ud.candle);
  g.add(cyl(.016, .06, mat('#f2f2f2'), .05, TOP + .03, -.25, 10)); g.add(cyl(.016, .06, mat('#2a2a2a'), .1, TOP + .03, -.25, 10));
  // four place settings: plate, napkin, fork, knife, water glass (the fourth one is at the empty chair)
  const setting = (x, z, ry) => { const p = new THREE.Group(); p.position.set(x, TOP, z); p.rotation.y = ry; g.add(p); p.add(cyl(.12, .012, mat('#f4f0e8'), 0, .006, 0, 22)); p.add(cyl(.085, .004, mat('#e0d8c8'), 0, .014, 0, 22)); p.add(box(.1, .006, .14, mat('#7a2e2e', { rough: .9 }), -.2, .004, 0)); p.add(box(.012, .004, .15, mat('#c8ccd0', { metal: .8, rough: .3 }), -.17, .009, 0)); p.add(box(.014, .004, .17, mat('#c8ccd0', { metal: .8, rough: .3 }), .16, .003, 0)); return p; };
  setting(0, .26, 0); setting(0, -.26, Math.PI); setting(.5, 0, -Math.PI / 2); setting(-.5, .02, Math.PI / 2);
  const glass = (x, z, fill) => { const gg = new THREE.Group(); gg.position.set(x, TOP, z); g.add(gg); const gm = new THREE.MeshStandardMaterial({ color: '#e8f2f8', transparent: true, opacity: .4, roughness: .05, side: THREE.DoubleSide, depthWrite: false }); const w = new THREE.Mesh(new THREE.CylinderGeometry(.04, .034, .13, 18, 1, true), gm); w.position.y = .065; gg.add(w); const b = new THREE.Mesh(new THREE.CylinderGeometry(.034, .034, .008, 18), gm); b.position.y = .004; gg.add(b); const wa = new THREE.Mesh(new THREE.CylinderGeometry(.036, .033, 1, 18), new THREE.MeshStandardMaterial({ color: '#4a8ec4', transparent: true, opacity: .8, roughness: .05 })); wa.renderOrder = 1; gg.add(wa); const top = new THREE.Mesh(new THREE.CircleGeometry(.0355, 18), new THREE.MeshStandardMaterial({ color: '#9ad0f0', roughness: .02, metalness: .2 })); top.rotation.x = -Math.PI / 2; gg.add(top); gg.userData.set = f => { const hh = .005 + .11 * clamp(f); wa.scale.y = hh; wa.position.y = .008 + hh / 2; wa.visible = top.visible = f > .02; top.position.y = .008 + hh + .001; top.scale.setScalar(.93 + .07 * clamp(f)); }; gg.userData.set(fill); return gg; };
  glass(.18, .38, .7); glass(-.18, -.38, .6); glass(.42, -.28, .5); ud.dannyGlass = glass(...[GLASS[0], GLASS[2]], .9);
  // chairs: three in use, the fourth (Danny's) can slide back on its own
  const chair = (x, z, ry) => { const c = new THREE.Group(); c.position.set(x, 0, z); c.rotation.y = ry; g.add(c); c.add(box(.46, .05, .44, dark, 0, SEAT - .025, 0)); for (const sx of [-.19, .19]) for (const sz of [-.18, .18]) c.add(box(.04, SEAT - .05, .04, dark, sx, (SEAT - .05) / 2, sz)); for (const sx of [-.19, .19]) c.add(box(.04, .6, .04, dark, sx, SEAT + .3, .2)); for (let i = 0; i < 3; i++) c.add(box(.02, .45, .02, dark, -.1 + i * .1, SEAT + .27, .2)); c.add(box(.42, .08, .04, dark, 0, SEAT + .58, .2)); c.add(box(.38, .03, .36, mat('#7a3a3a', { rough: .9 }), 0, SEAT + .015, 0)); return c; };
  chair(0, .86, 0); chair(0, -.86, Math.PI); chair(1.1, 0, Math.PI / 2); ud.emptyChair = chair(EMPTY.x - .08, EMPTY.z, -Math.PI / 2);
  // lights: brass chandelier over the table, candles, dusk through the window, warm room fill
  const ch = new THREE.Group(); ch.position.set(0, 2.3, 0); g.add(ch); ch.add(cyl(.006, .6, mat('#2a2a2a'), 0, .35, 0, 6)); ch.add(cyl(.05, .1, mat('#c9a64a', { metal: .9, rough: .3 }), 0, 0, 0, 12));
  ud.bulbs = []; for (let i = 0; i < 5; i++) { const a = i / 5 * 6.283; ch.add(box(.24, .015, .015, mat('#c9a64a', { metal: .9, rough: .3 }), Math.cos(a) * .12, -.02, Math.sin(a) * .12).rotateY(-a)); const b = new THREE.Mesh(new THREE.SphereGeometry(.03, 10, 8), glow('#ffe2a8', 1.4)); b.position.set(Math.cos(a) * .24, .03, Math.sin(a) * .24); ch.add(b); ud.bulbs.push(b); }
  ud.lamp = new THREE.SpotLight('#ffdaa8', 3.2, 6, 1.1, .8, 1.4); ud.lamp.position.set(0, 2.25, 0); ud.lamp.target.position.set(0, 0, 0); ud.lamp.castShadow = true; ud.lamp.shadow.mapSize.set(1024, 1024); g.add(ud.lamp); g.add(ud.lamp.target);
  const fill = new THREE.PointLight('#ffcf98', 1.2, 6, 1.5); fill.position.set(0, 1.9, 1.6); g.add(fill);
  const fill2 = new THREE.PointLight('#ffcf98', .9, 6, 1.5); fill2.position.set(.3, 1.9, -1.7); g.add(fill2);
  const dl = new THREE.DirectionalLight('#9aa8d8', .35); dl.position.set(-1.2, 2.2, -6); dl.target.position.set(0, 0, 0); g.add(dl); g.add(dl.target);
  g.add(new THREE.HemisphereLight('#ffe8d0', '#2a1e14', .5));
  ud.tick = (t, dim = 1) => { ud.flames.forEach((f, i) => { const k = .8 + .2 * Math.sin(t * 13 + i * 2) * Math.sin(t * 7.3 + i); f.scale.set(1, 1.8 * k, 1); }); ud.candle.intensity = .35 * (.85 + .15 * Math.sin(t * 11)) * dim; ud.pend.rotation.z = Math.sin(t * 2.4) * .15; ud.lamp.intensity = 3.2 * dim; ud.bulbs.forEach(b => b.material.emissiveIntensity = 1.4 * dim); };
  return g;
}

// ---------- cast and props ----------
const ep = {
  key: 'ep66', brand: 'GLITCH FILES', tag: 'GLITCH FILES · EP 66', title: 'PLUS ONE', tint: [1.04, 1.0, .96],
  speakers: {
    maya: { name: 'MAYA', role: 'NARRATION', hi: '#ffd59a' },
    mom: { name: 'MOM', role: '', hi: '#b8f0c8', color: '#b8f0c8' },
    dad: { name: 'DAD', role: '', hi: '#9fd0ff', color: '#9fd0ff' },
  },
  init(E) {
    E.sets.dining = buildDining();
    const C = E.cast;
    C.maya = new Char({ name: 'maya', skin: '#e8b898', hair: '#5a3420', hairStyle: 'long', top: '#7a3a4a', sleeve: '#7a3a4a', pants: '#2a2a34', shoes: '#2a2018', blush: true, ...HEAD });
    C.mom = new Char({ name: 'mom', skin: '#e0b090', hair: '#8a7a6a', hairStyle: 'bun', top: '#4a6a5a', sleeve: '#4a6a5a', pants: '#3a3a40', shoes: '#2a2018', glasses: true, ...HEAD });
    C.dad = new Char({ name: 'dad', skin: '#d8a888', hair: '#9a9a96', hairStyle: 'short', beard: '#8a8a86', top: '#5a4a3a', sleeve: '#5a4a3a', pants: '#2a3040', shoes: '#1a1410', ...HEAD });
    const P = E.props;
    // serving bowl of potatoes (character scale): the potatoes are children, so they travel with it
    P.bowl = new THREE.Group(); const bm = mat('#e8e2d4', { rough: .35, double: true });
    const bw = new THREE.Mesh(new THREE.CylinderGeometry(.1, .075, .08, 22, 1, true), bm); bw.position.y = .04; P.bowl.add(bw);
    const bb = new THREE.Mesh(new THREE.CircleGeometry(.075, 22), bm); bb.rotation.x = -Math.PI / 2; bb.position.y = .004; P.bowl.add(bb);
    for (let i = 0; i < 9; i++) { const p = new THREE.Mesh(new THREE.SphereGeometry(.03, 10, 8), mat('#e8d090', { rough: .6 })); p.scale.set(1.1, .8, 1); p.position.set(Math.cos(i * 2.4) * (i < 5 ? .05 : .02), .05 + (i >= 5 ? .025 : 0), Math.sin(i * 2.4) * (i < 5 ? .05 : .02)); P.bowl.add(p); }
    const sp = box(.015, .005, .16, mat('#c8ccd0', { metal: .8, rough: .3 }), .03, .1, 0); sp.rotation.x = -.5; P.bowl.add(sp);
    E.scene.add(P.bowl);
  },
};

// ---------- staging ----------
const U = S => S.set.userData;
const seat = (who, S, o = {}) => ({ ...AT[who], sit: true, seatH: SEAT, t: S.t, expr: o.expr || 'neutral', noBlink: !!o.stare, head: o.head || [0, .2], lean: o.lean ?? .08 });
const restAt = (C, hand, x, z) => C.solveArm(hand, [x, TOP + .07, z], { point: [0, -.34, .04] });
const headOf = (S, who, dy = 0) => wp(S.c[who].head, 0, S.c[who].hs / 2 + .02 + dy, 0);
const R = {};   // resting arm poses, solved once
const rests = (S) => {
  if (R.ok) return;
  const C = S.c;
  C.maya.pose(seat('maya', S)); R.maya = { armL: restAt(C.maya, 'L', .24, .58), armR: restAt(C.maya, 'R', -.24, .58) };
  C.mom.pose(seat('mom', S)); R.mom = { armL: restAt(C.mom, 'L', -.5, -.54), armR: restAt(C.mom, 'R', .26, -.56) };
  C.dad.pose(seat('dad', S)); R.dad = { armL: restAt(C.dad, 'L', .8, -.22), armR: restAt(C.dad, 'R', .8, .22) };
  R.ok = true;
};
const pose = (S, who, o = {}) => { rests(S); S.c[who].pose({ ...seat(who, S, o), ...R[who], ...(o.arms || {}) }); };
// Mom's left hand carries the bowl: grab -> up -> across -> down -> let go (paths built once)
const K = {};
const keys = (S) => {
  if (K.ok) return; rests(S);
  const C = S.c.mom;
  const H = holder({ C, hand: 'L', r: .1, h: .08, pts: cylPts(.1, .08, { k0: .75 }), pose: head => ({ ...seat('mom', S, { head, lean: .16 }), armR: R.mom.armR }) });
  K.H = H; K.rest = R.mom.armL;
  K.grab = H.grab(BOWL0, [.15, .3]);
  const UP1 = [BOWL0[0], TOP + .16, BOWL0[2]], OVER = [DEST[0], TOP + .16, DEST[2]];
  K.lift = H.path(K.grab, BOWL0, UP1, .3, .3, .15, .15);
  K.carry = H.path(K.lift[H.N], UP1, OVER, .3, .3, .15, .35);
  K.lower = H.path(K.carry[H.N], OVER, DEST, .3, .3, .35, .35);
  C.pose({ ...seat('mom', S, { head: [.35, .3], lean: .16 }), armR: R.mom.armR, armL: K.lower[H.N] }); const g = H.place(); K.corr2 = [DEST[0] - g.P[0], DEST[1] - g.P[1], DEST[2] - g.P[2]]; K.yaw2 = g.yaw;
  K.ok = true;
  console.log('ep66 bowl err grab', K.grab.err.toFixed(3), 'lift', K.lift.worst.toFixed(3), 'carry', K.carry.worst.toFixed(3), 'lower', K.lower.worst.toFixed(3));
};
const bowlRest = (S, where, yaw) => { const b = S.p.bowl; b.position.set(...where); b.rotation.set(0, yaw, 0); };
const others = (S, o = {}) => { pose(S, 'maya', o.maya || {}); pose(S, 'dad', o.dad || {}); };
// the whole pass, u in 0..1 (mom's head follows the bowl)
const passBowl = (S, u) => {
  keys(S); const H = K.H;
  const { n, k } = phases(u, [[0, .1], [.1, .3], [.3, .62], [.62, .82], [.82, 1]], smooth);
  const arm = [mixA(K.rest, K.grab, k), H.along(K.lift, k), H.along(K.carry, k), H.along(K.lower, k), mixA(K.lower[H.N], K.rest, k)][n];
  const yaw = n <= 1 ? .15 : n === 2 ? lerp(.15, .35, k) : .35;
  S.c.mom.pose({ ...seat('mom', S, { head: [yaw, .3], lean: .16 }), armR: R.mom.armR, armL: arm });
  if (n === 0) bowlRest(S, BOWL0, K.grab.yaw);
  else if (n === 4) bowlRest(S, DEST, K.yaw2);
  else { const w = n === 1 ? 1 - k : 0, w2 = n === 3 ? k : 0; const g = H.place(); const c = K.grab.corr; S.p.bowl.position.set(g.P[0] + c[0] * w + K.corr2[0] * w2, g.P[1] + c[1] * w + K.corr2[1] * w2, g.P[2] + c[2] * w + K.corr2[2] * w2); S.p.bowl.rotation.set(0, g.yaw, 0); }
};
const bowlAt = (S, where) => { keys(S); if (where === 'start') bowlRest(S, BOWL0, K.grab.yaw); else bowlRest(S, DEST, K.yaw2); };
const room = (S, o = {}) => { U(S).tick(S.t, o.dim ?? 1); U(S).dannyGlass.userData.set(o.glass ?? .9); const c = U(S).emptyChair; c.position.set(EMPTY.x - .08 - (o.chair ?? 0), 0, EMPTY.z); };

// ---------- cameras ----------
const WIDE = { p: [-2.8, 2.4, -1.2], p2: [-2.65, 2.35, -1.1], l: [0, .9, .4], fov: 50, ap: .001, focus: 3.2 };
const PLACES = { p: [-.25, 2.55, .42], p2: [-.22, 2.5, .36], l: [-.2, TOP, -.08], fov: 50, ap: .002, focus: 1.8 };
const MAYAF = { p: [-1.6, 1.7, -1.1], p2: [-1.5, 1.7, -1.0], l: S => headOf(S, 'maya', -.12), fov: 34, ap: .003 };
const MOMSHOT = { p: [1.55, 1.9, 1.45], p2: [1.45, 1.88, 1.38], l: [-.25, 1.0, -.45], fov: 44, ap: .002, focus: 2.6 };
const MOMF = { p: [1.35, 1.7, 1.45], p2: [1.25, 1.7, 1.35], l: S => headOf(S, 'mom', -.12), fov: 34, ap: .003 };
const DADF = { p: [-1.4, 1.75, -.25], p2: [-1.3, 1.74, -.22], l: S => headOf(S, 'dad', -.12), fov: 34, ap: .003 };
const EMPTYC = { p: [.9, 1.62, .3], p2: [.8, 1.6, .27], l: [-1.0, .75, .02], fov: 46, ap: .002, focus: 1.6 };
const BOWLC = { p: [.12, 1.2, .2], p2: [.08, 1.18, .16], l: [DEST[0], TOP + .05, DEST[2]], fov: 36, ap: .005, focus: .7 };
const GLASSC = { p: [.02, 1.05, .25], p2: [-.02, 1.04, .24], l: [GLASS[0], TOP + .07, GLASS[2]], fov: 34, ap: .006, focus: .5 };
const TWO = { p: [-1.9, 1.85, .95], p2: [-1.82, 1.84, .88], l: [.5, 1.3, -.45], fov: 46, ap: .002, focus: 2.6 };

ep.beats = [
  { spk: 'maya', text: 'Every Sunday I drive out to my parents\' farmhouse for dinner. Same table, same roast chicken. Just the three of us, like always. Except this time, Mom had set four places.', flag: 'SUNDAY · 6:40 PM', hold: .4,
    shots: [
      { set: 'dining', w: 1.3, amb: 'room', act: (S) => { room(S); others(S, { maya: { head: [0, .25] }, dad: { head: [.2, .2] } }); pose(S, 'mom', { head: [0, .2] }); bowlAt(S, 'start'); }, cam: WIDE, fx: { fadeIn: .6 } },
      { set: 'dining', w: 1.1, act: (S) => { room(S); others(S, { maya: { head: [-.3, .45] } }); pose(S, 'mom', {}); bowlAt(S, 'start'); }, cam: PLACES },
      { set: 'dining', w: .9, act: (S) => { room(S); others(S, { maya: { head: [-.45, .3], expr: 'suspicious' } }); pose(S, 'mom', {}); bowlAt(S, 'start'); }, cam: MAYAF },
    ] },
  { spk: 'mom', text: 'Danny, have some potatoes, before your sister eats them all.', hold: .5,
    shots: [
      { set: 'dining', w: 1.6, act: (S, u) => { room(S); others(S, { maya: { head: [-.25, .3], expr: 'suspicious' }, dad: { head: [-.4, .2], expr: 'happy' } }); passBowl(S, u); }, cam: MOMSHOT },
      { set: 'dining', w: .8, act: (S) => { room(S); others(S, { maya: { head: [-.4, .4] } }); pose(S, 'mom', { head: [.35, .25], expr: 'happy' }); bowlAt(S, 'dest'); }, cam: BOWLC },
    ] },
  { spk: 'maya', text: 'Danny. I don\'t know anyone named Danny. Then Dad laughed at the empty chair, like it had just told the best joke of the night, and asked it how work was going.', hold: .4,
    shots: [
      { set: 'dining', w: .9, act: (S) => { room(S); others(S, { maya: { head: [-.3, .25], expr: 'worried' } }); pose(S, 'mom', { head: [.4, .2], expr: 'happy' }); bowlAt(S, 'dest'); }, cam: MAYAF },
      { set: 'dining', w: 1.3, act: (S, u) => { room(S); const lf = Math.max(0, Math.sin(S.t * 9)) * .06 * (u > .2 && u < .7 ? 1 : 0); others(S, { maya: { head: [.3, .25], expr: 'worried' }, dad: { head: [.05, .1 - lf], lean: .06 + lf, expr: 'happy' } }); pose(S, 'mom', { head: [.4, .2], expr: 'happy' }); bowlAt(S, 'dest'); }, cam: DADF },
      { set: 'dining', w: 1, act: (S) => { room(S); others(S, { maya: { head: [-.4, .3], expr: 'worried' }, dad: { head: [.02, .15], expr: 'happy' } }); pose(S, 'mom', { head: [.45, .2], expr: 'happy' }); bowlAt(S, 'dest'); }, cam: EMPTYC },
    ] },
  { spk: 'maya', text: 'I asked, Mom, who\'s Danny? They both went quiet and looked at me like I was sick. I don\'t have a brother. I\'m an only child. I have been my whole life.', hold: .5,
    shots: [
      { set: 'dining', w: 1.1, act: (S) => { room(S); others(S, { maya: { head: [0, .25], expr: 'worried' }, dad: { head: [-.5, .15], expr: 'suspicious' } }); pose(S, 'mom', { head: [0, .2], expr: 'worried' }); bowlAt(S, 'dest'); }, cam: TWO },
      { set: 'dining', w: .9, act: (S) => { room(S); others(S, { maya: { head: [0, .25], expr: 'worried' }, dad: { head: [-.5, .15], expr: 'suspicious' } }); pose(S, 'mom', { head: [0, .2], expr: 'sad', stare: true }); bowlAt(S, 'dest'); }, cam: MOMF },
      { set: 'dining', w: 1, act: (S) => { room(S); others(S, { maya: { head: [.05, .3], expr: 'scared' }, dad: { head: [-.5, .15] } }); pose(S, 'mom', { head: [0, .2], expr: 'sad' }); bowlAt(S, 'dest'); }, cam: MAYAF },
    ] },
  { spk: 'dad', text: 'Maya, stop it. Your brother drove two hours to be here. Tell him you\'re sorry.', hold: .6,
    shots: [
      { set: 'dining', w: 1.1, act: (S) => { room(S); others(S, { maya: { head: [.4, .25], expr: 'scared' }, dad: { head: [-.45, .15], expr: 'angry', lean: .14 } }); pose(S, 'mom', { head: [0, .2], expr: 'sad' }); bowlAt(S, 'dest'); }, cam: DADF },
      { set: 'dining', w: .8, act: (S) => { room(S); others(S, { maya: { head: [-.5, .3], expr: 'scared' }, dad: { head: [-.45, .15], expr: 'angry' } }); pose(S, 'mom', { head: [.4, .2], expr: 'sad' }); bowlAt(S, 'dest'); }, cam: EMPTYC },
    ] },
  { spk: 'maya', text: 'Then the water in the glass at his place started going down, a little at a time, like someone was drinking it. His chair scraped back from the table. And Mom leaned over and whispered, he says you\'re in his seat. So... would you move?', hold: 1.6, tail: .6,
    shots: [
      { set: 'dining', w: 1.2, act: (S, u) => { room(S, { glass: lerp(.9, .25, smooth(seg(u, .15, .9))) }); others(S, { maya: { head: [-.5, .35], expr: 'scared', stare: true }, dad: { head: [.02, .15], expr: 'happy' } }); pose(S, 'mom', { head: [.45, .2], expr: 'happy' }); bowlAt(S, 'dest'); }, cam: GLASSC, fx: { hum: .3 } },
      { set: 'dining', w: 1, act: (S, u) => { const k = smooth(seg(u, .25, .55)); room(S, { glass: .25, chair: .45 * k }); others(S, { maya: { head: [-.5, .3], expr: 'shocked', stare: true }, dad: { head: [.02, .15], expr: 'happy' } }); pose(S, 'mom', { head: [.45, .2], expr: 'happy' }); bowlAt(S, 'dest'); }, cam: EMPTYC, fx: { glitch: [[.25, .18, .5]] }, sfx: [[.25, 'scrape', .6]] },
      { set: 'dining', w: 1.1, act: (S, u) => { const k = smooth(seg(u, .1, .45)); room(S, { glass: .25, chair: .45, dim: 1 - .25 * k }); others(S, { maya: { head: [0, .3], expr: 'scared', stare: true }, dad: { head: [-.5, .15], expr: 'blank', stare: true } }); pose(S, 'mom', { head: [0, .1 + .1 * k], expr: 'blank', stare: true, lean: .08 + .22 * k }); bowlAt(S, 'dest'); }, cam: MOMF, fx: { hum: .4 } },
      { set: 'dining', w: 1.3, act: (S, u) => { room(S, { glass: .25, chair: .45, dim: .75 }); others(S, { maya: { head: [.05, .3], expr: 'shocked', stare: true }, dad: { head: [-.5, .15], expr: 'blank', stare: true } }); pose(S, 'mom', { head: [0, .2], expr: 'blank', stare: true, lean: .3 }); bowlAt(S, 'dest'); }, cam: MAYAF, fx: { glitch: [[.3, .2, .6]], hum: .6 }, sfx: [[.3, 'sting', .5]] },
    ] },
];
ep.end = { top: 'YOU DECIDE', l1: 'A) GIVE HIM THE SEAT', l2: '...OR', l3: 'B) STAY WHERE YOU ARE', cta: 'Comment A or B ↓', dur: 4.5 };
ep.upload = {
  title: 'My family set a plate for a brother I never had… 😨 #shorts',
  description: "Sunday dinner at my parents' farmhouse, just the three of us like always. Except Mom set four places, and passed the potatoes to \"Danny.\"\nI'm an only child. Then the water at his place started going down on its own.\nWould you give him the seat, or stay where you are? Comment A or B.\n\n#r-shortz #glitchfiles #glitchinthematrix #creepy #scarystories #storytime #unexplained #paranormal #shorts",
  tags: 'r-shortz, glitchfiles, glitchinthematrix, creepy, scarystories, storytime, unexplained, paranormal, family dinner, only child, animation, shorts, fyp',
};
export default ep;
