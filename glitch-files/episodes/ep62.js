// GLITCH FILES · EP 62 — "Model Town"
// A "the miniature showed me, live" story of the kind r/Glitch_in_the_Matrix is known for, retold in our own words; names, shop and details are ours.
import * as THREE from 'three';
import { Char, box, cyl, mat, glow, canvasTex, speckle, smooth, lerp, seg, clamp, wp, rng } from '../engine/lib.js';

const TOP = .9, BASE = .93;                    // table top, model baseboard top
const SHOP = { x: .35, z: .52, w: .3, d: .2, h: .17 };
const LOOP = { cx: -.05, cz: -.25, rx: 1.0, rz: .48 };
const MINI = .055;                              // scale of the little people

function buildHobby() {
  const g = new THREE.Group(), ud = g.userData;
  const floorT = canvasTex(256, 256, speckle('#7a5a3c', ['#6e5034', '#86664a'], 1400, 9), { repeat: [6, 6] });
  g.add(box(9, .1, 9, mat('#fff', { map: floorT, rough: .8, unique: true }), 0, -.05, 0, { cast: false }));
  const wall = mat('#c8bfa8', { rough: .95 });
  g.add(box(9, 3.2, .1, wall, 0, 1.6, -4)); g.add(box(.1, 3.2, 9, wall, -4, 1.6, 0)); g.add(box(.1, 3.2, 9, wall, 4, 1.6, 0)); g.add(box(9, 3.2, .1, wall, 0, 1.6, 4));
  g.add(box(9, .1, 9, mat('#5a5048', { rough: 1 }), 0, 3.2, 0, { cast: false }));
  // shelves of train boxes along the walls
  const r = rng(62), shelfM = mat('#5a3e28', { rough: .8 }), cols = ['#b83a2e', '#2e5ea8', '#e0b040', '#3a7a4a', '#e8e0d0', '#7a3a7a'];
  for (const [x, z, ry, len] of [[0, -3.75, 0, 6], [-3.75, -.5, Math.PI / 2, 5], [3.75, -.5, -Math.PI / 2, 5]]) {
    const s = new THREE.Group(); s.position.set(x, 0, z); s.rotation.y = ry; g.add(s);
    s.add(box(len, 2.4, .05, shelfM, 0, 1.2, -.2));
    for (let k = 0; k < 4; k++) { const y = .45 + k * .55; s.add(box(len, .04, .4, shelfM, 0, y, 0)); let px = -len / 2 + .1; while (px < len / 2 - .4) { const w = .25 + r() * .3, h = .12 + r() * .18; s.add(box(w, h, .3, mat(cols[(r() * cols.length) | 0], { rough: .7 }), px + w / 2, y + .02 + h / 2, 0)); px += w + .03; } }
  }
  // table and the model on it
  const wood = mat('#4a3424', { rough: .7 });
  g.add(box(2.7, .06, 1.9, wood, 0, TOP - .03, -.2));
  for (const sx of [-1.25, 1.25]) for (const sz of [-1.05, .65]) g.add(box(.08, TOP - .06, .08, wood, sx, (TOP - .06) / 2, sz));
  const grassT = canvasTex(256, 256, speckle('#5f8a44', ['#557c3c', '#6a9850', '#4e7436'], 2600, 4), { repeat: [3, 2] });
  g.add(box(2.56, .03, 1.76, mat('#fff', { map: grassT, rough: 1, unique: true }), 0, BASE - .015, -.2));
  const road = mat('#4a4a4e', { rough: .9 });
  g.add(box(2.56, .004, .12, road, 0, BASE + .002, .3)); g.add(box(.12, .004, 1.76, road, -.55, BASE + .002, -.2));
  // the train loop
  const rail = mat('#3a3028', { rough: .7 });
  for (let i = 0; i < 90; i++) { const a = i / 90 * Math.PI * 2; const x = LOOP.cx + Math.cos(a) * LOOP.rx, z = LOOP.cz + Math.sin(a) * LOOP.rz; const t = box(.05, .006, .012, rail, x, BASE + .003, z); t.rotation.y = -a; g.add(t); }
  ud.train = []; const tc = ['#1a1a1e', '#b83a2e', '#2e5ea8', '#e0b040'];
  for (let i = 0; i < 4; i++) { const c = new THREE.Group(); c.add(box(.09, .045, .04, mat(tc[i], { rough: .5 }), 0, .03, 0)); if (!i) c.add(cyl(.012, .03, mat('#1a1a1e'), .03, .065, 0, 8)); g.add(c); ud.train.push(c); }
  ud.runTrain = t => ud.train.forEach((c, i) => { const a = t * .35 - i * .105; const x = LOOP.cx + Math.cos(a) * LOOP.rx, z = LOOP.cz + Math.sin(a) * LOOP.rz; c.position.set(x, BASE + .006, z); c.rotation.y = -Math.atan2(Math.cos(a) * LOOP.rz, -Math.sin(a) * LOOP.rx); });
  // little houses (kept clear of the loop's track and the corner shop)
  const hc = ['#d8c8a8', '#b8c4d0', '#c89a7a', '#e0d8c0', '#a8b890'];
  for (const [x, z] of [[-.9, .52], [-.25, .52], [.85, .52], [-.15, -.25], [.25, -.3], [-.4, -.35], [.6, -.2], [-1.12, -.85], [1.05, -.9], [.1, -.95]]) {
    const hw = .14 + r() * .06, hh = .1 + r() * .05;
    g.add(box(hw, hh, .13, mat(hc[(r() * hc.length) | 0], { rough: .9 }), x, BASE + hh / 2, z));
    const rf = box(hw + .02, .03, .15, mat('#6a3a30', { rough: .9 }), x, BASE + hh + .015, z); g.add(rf);
    g.add(box(.025, .03, .002, glow('#ffd890', 1.2), x - .03, BASE + hh * .55, z + .066, { cast: false }));
  }
  // the corner shop, with a glass front facing the edge of the table
  const sm = mat('#8a5a3c', { rough: .85 });
  const S = SHOP, x0 = S.x, z0 = S.z, fz = z0 + S.d / 2;
  g.add(box(S.w, .004, S.d, mat('#6a5040'), x0, BASE + .002, z0));
  g.add(box(S.w, S.h, .01, sm, x0, BASE + S.h / 2, z0 - S.d / 2));
  for (const s of [-1, 1]) g.add(box(.01, S.h, S.d, sm, x0 + s * S.w / 2, BASE + S.h / 2, z0));
  g.add(box(S.w + .02, .015, S.d + .02, mat('#3a2a20'), x0, BASE + S.h + .007, z0));
  g.add(box(S.w, .04, .01, sm, x0, BASE + S.h - .02, fz));                 // sign band above the window
  const signT = canvasTex(256, 40, (c, w, h) => { c.fillStyle = '#2a4a3a'; c.fillRect(0, 0, w, h); c.fillStyle = '#f0e0b0'; c.font = 'bold 26px sans-serif'; c.textAlign = 'center'; c.fillText('FENNEL ST. MODELS', w / 2, 29); });
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(S.w * .9, .034), new THREE.MeshStandardMaterial({ map: signT, roughness: .6 })); sign.position.set(x0, BASE + S.h - .02, fz + .006); g.add(sign);
  const glass = new THREE.Mesh(new THREE.PlaneGeometry(S.w - .02, S.h - .045), new THREE.MeshStandardMaterial({ color: '#cfe4ff', transparent: true, opacity: .12, roughness: .05 })); glass.position.set(x0, BASE + (S.h - .045) / 2, fz); g.add(glass);
  ud.miniTable = box(.09, .05, .06, mat('#4a3424'), x0, BASE + .025, z0 - .045); g.add(ud.miniTable);   // a tiny table, model-height .9 * MINI
  ud.miniLamp = new THREE.PointLight('#ffd8a0', .07, .3, 2); ud.miniLamp.position.set(x0 - .1, BASE + S.h - .02, z0 - .07); g.add(ud.miniLamp);
  // pendant lamp over the table
  ud.shade = cyl(.25, .22, mat('#2a4a3a', { rough: .5, double: true }), 0, 2.4, -.15, 20); g.add(ud.shade);
  g.add(cyl(.01, .6, mat('#222'), 0, 2.81, -.15, 6));
  ud.bulb = box(.1, .06, .1, glow('#fff0d0', 2), 0, 2.3, -.15, { cast: false }); g.add(ud.bulb);
  ud.lamp = new THREE.SpotLight('#ffe2b8', 12, 6, .9, .55, 1.4); ud.lamp.position.set(0, 2.32, -.15); ud.lamp.target.position.set(0, 0, -.15); ud.lamp.castShadow = true; ud.lamp.shadow.mapSize.set(1024, 1024); g.add(ud.lamp, ud.lamp.target);
  ud.fill = new THREE.HemisphereLight('#d8d0c0', '#4a3a2a', .55); g.add(ud.fill);
  const back = new THREE.PointLight('#ffd8a0', 3, 7, 1.6); back.position.set(-2.5, 2.6, 2.5); g.add(back);
  // the hand reaching into the model (only its lower half is ever in frame)
  ud.hand = new THREE.Group(); g.add(ud.hand); const skin = mat('#d8b8a0', { rough: .7 });
  ud.hand.add(box(.11, 1.4, .1, mat('#6a6a72', { rough: .8 }), 0, .9, 0)); ud.hand.add(box(.1, .14, .05, skin, 0, .13, 0));
  for (let i = 0; i < 4; i++) ud.hand.add(box(.018, .09, .025, skin, -.036 + i * .024, .015, 0));
  ud.hand.visible = false;
  return g;
}

const ep = {
  key: 'ep62', brand: 'GLITCH FILES', tag: 'GLITCH FILES · EP 62', title: 'MODEL TOWN', tint: [1.03, 1.0, .97],
  speakers: { cal: { name: 'CAL', role: 'NARRATION', hi: '#a8e0a0' } },
  init(E) {
    E.sets.shop = buildHobby();
    const look = { skin: '#d9a27a', hair: '#5a3a20', hairStyle: 'short', top: '#3a6a3a', pants: '#2e3240', shoes: '#4a3424' };
    E.cast.cal = new Char({ name: 'cal', ...look });
    E.cast.mini = new Char({ name: 'mini', ...look });
  },
};

// ---------- staging ----------
const CAL = { x: SHOP.x, z: 1.2, ry: Math.PI };   // facing the table (-z)
// o: pose fields shared by Cal and the little man in the model shop (he copies every move)
const shop = (S, o = {}) => {
  const ud = S.set.userData;
  ud.runTrain(o.trainT ?? S.t);
  const dim = o.dim || 0;
  ud.lamp.intensity = 12 * (1 - dim); ud.bulb.visible = dim < .9; ud.fill.intensity = .55 * (1 - dim * .7);
  ud.miniLamp.intensity = .07 * (1 - dim * .6);
  ud.hand.visible = o.hand != null;
  if (o.hand != null) ud.hand.position.set(SHOP.x + .02, lerp(1.6, BASE + SHOP.h + .1, o.hand), SHOP.z);
};
const cal = (S, o = {}) => {
  const p = { t: S.t, walk: o.walk, expr: o.expr || 'neutral', head: o.head || [0, .3], lean: o.lean ?? 0, noBlink: !!o.stare,
    armL: o.armL || [-.12, .1], armR: o.armR || [-.12, -.1] };
  const dx = o.dx || 0;
  S.c.cal.pose({ ...CAL, x: CAL.x + dx, ...p });
  if (o.mini !== false) S.c.mini.pose({ x: SHOP.x + dx * MINI, y: BASE + .004, z: SHOP.z + .03, ry: Math.PI, scale: MINI, ...p, expr: 'neutral' });
  else S.c.mini.root.visible = false;
};
const head = S => wp(S.c.cal.head, 0, .25, 0);
const ESTAB = { p: [-2.7, 2.1, 2.9], p2: [-2.4, 2.0, 2.6], l: [0, .9, -.1], fov: 52, ap: .0012, focus: 4 };
const MODEL = { p: [-1.1, 1.5, 1.35], p2: [-.8, 1.45, 1.3], l: [.05, .95, -.1], fov: 46, ap: .002, focus: 1.8 };
const TRAIN = { p: [-1.45, 1.08, .25], p2: [-1.4, 1.06, .0], l: [0, .95, -.45], fov: 40, ap: .004, focus: 1.3 };
const WINDOW = { p: [SHOP.x - .05, 1.0, .9], p2: [SHOP.x - .03, .995, .82], l: [SHOP.x, BASE + .07, SHOP.z], fov: 32, ap: .006, focus: .35 };
const FACE = { p: [-.45, 1.6, -.25], p2: [-.4, 1.6, -.1], l: S => head(S), fov: 62, ap: .004 };
const SIDE = { p: [2.6, 2.05, -.7], p2: [2.45, 2.0, -.55], l: [.2, 1.1, .85], fov: 46, ap: .002, focus: 2 };
const HAND = { p: [.95, 1.02, 1.05], p2: [.9, 1.0, .98], l: [SHOP.x, 1.08, SHOP.z], fov: 42, ap: .004, focus: .9 };

ep.beats = [
  { spk: 'cal', text: 'There\'s a model train shop on Fennel Street. The owner built a whole miniature of the neighborhood on a big table in the back.', flag: 'SATURDAY · 4:30 PM', hold: .4,
    shots: [
      { set: 'shop', w: 1.3, amb: 'shop', act: (S) => { shop(S); cal(S, { head: [.3, .2] }); }, cam: ESTAB, fx: { fadeIn: .6 } },
      { set: 'shop', w: 1.2, act: (S) => { shop(S); cal(S); }, cam: MODEL },
    ] },
  { spk: 'cal', text: 'Tiny houses, tiny streetlights, a little train that loops around and around. And on the corner, the shop itself, with its little window lit up.', hold: .5,
    shots: [
      { set: 'shop', w: 1.2, act: (S) => { shop(S); cal(S); }, cam: TRAIN, sfx: [[.2, 'tick', .15], [.5, 'tick', .15]] },
      { set: 'shop', w: 1.2, act: (S) => { shop(S); cal(S, { lean: .25, head: [0, .4], expr: 'happy' }); }, cam: SIDE },
    ] },
  { spk: 'cal', text: 'I leaned in to look through the tiny window. There was a tiny man inside, bent over a table. Wearing a green jacket. Like mine.', hold: .6,
    shots: [
      { set: 'shop', w: 1, act: (S, u) => { shop(S); cal(S, { lean: lerp(.25, .5, smooth(u)), head: [0, .45], expr: 'happy' }); }, cam: SIDE },
      { set: 'shop', w: 1.5, act: (S) => { shop(S); cal(S, { lean: .5, head: [0, .45] }); }, cam: WINDOW, fx: { hum: .2 } },
      { set: 'shop', w: .9, act: (S) => { shop(S); cal(S, { lean: .5, head: [0, .45], expr: 'worried' }); }, cam: FACE },
    ] },
  { spk: 'cal', text: 'I straightened up. So did he. I raised my hand. He raised his. Not after me. At exactly the same moment.', hold: .6,
    shots: [
      { set: 'shop', w: 1.1, act: (S, u) => { shop(S); cal(S, { lean: lerp(.5, 0, smooth(seg(u, .1, .6))), head: [0, lerp(.45, .3, u)], expr: 'worried' }); }, cam: { ...WINDOW, fov: 38, l: [SHOP.x, BASE + .085, SHOP.z] } },
      { set: 'shop', w: 1.3, act: (S, u) => { const k = smooth(seg(u, .2, .55)); shop(S); cal(S, { armR: [lerp(-.12, -2.6, k), lerp(-.1, -.25, k)], head: [0, .35], expr: 'scared', stare: true }); }, cam: SIDE, fx: { hum: .3 } },
      { set: 'shop', w: 1, act: (S) => { shop(S); cal(S, { armR: [-2.6, -.25], head: [0, .35], expr: 'scared', stare: true }); }, cam: { ...WINDOW, fov: 40, l: [SHOP.x, BASE + .09, SHOP.z] }, sfx: [[.3, 'glitch', .25]] },
    ] },
  { spk: 'cal', text: 'I stepped to the left. So did he. I faked a step and stopped halfway, to catch him out. He stopped halfway too. Every single time.', hold: .5,
    shots: [
      { set: 'shop', w: 1.2, act: (S, u) => { const dx = -.45 * smooth(seg(u, .2, .7)); shop(S); cal(S, { dx, head: [0, .35], expr: 'scared', walk: u > .2 && u < .7 ? S.t : undefined }); }, cam: SIDE, sfx: [[.3, 'step', .2], [.55, 'step', .2]] },
      { set: 'shop', w: 1.3, act: (S, u) => { const dx = -.45 + .2 * Math.sin(Math.PI * smooth(seg(u, .2, .8))); shop(S); cal(S, { dx, head: [0, .35], expr: 'scared', stare: true }); }, cam: { ...WINDOW, p: [SHOP.x - .06, 1.0, .9], l: [SHOP.x - .02, BASE + .085, SHOP.z], fov: 40 }, fx: { hum: .3 } },
    ] },
  { spk: 'cal', text: 'Then something moved in the model, just outside the little shop. A hand. A huge hand, reaching down from above it, toward the roof.', hold: .6,
    shots: [
      { set: 'shop', w: 1.2, act: (S) => { shop(S); cal(S, { dx: -.45, head: [0, .4], expr: 'scared', stare: true }); }, cam: { ...MODEL, p: [1.25, 1.3, 1.15], p2: [1.2, 1.28, 1.1], l: [SHOP.x, 1.0, SHOP.z], fov: 40 }, fx: { hum: .4 } },
      { set: 'shop', w: 1.5, act: (S, u) => { shop(S, { hand: smooth(seg(u, .15, .85)) }); cal(S, { dx: -.45, head: [0, .45], expr: 'shocked', stare: true }); }, cam: HAND, fx: { hum: .6 }, sfx: [[.3, 'creak', .3]] },
    ] },
  { spk: 'cal', text: 'My hands were at my sides. Nobody else was in the shop. And then the light over my head went dark, like something huge had just leaned over the whole store.', hold: 1.6, tail: .6,
    shots: [
      { set: 'shop', w: 1, act: (S) => { shop(S, { hand: 1 }); cal(S, { dx: -.45, head: [0, .1], expr: 'scared', stare: true }); }, cam: FACE },
      { set: 'shop', w: 1.1, act: (S) => { shop(S, { hand: 1 }); cal(S, { dx: -.45, head: [0, .2], expr: 'scared', stare: true }); }, cam: ESTAB },
      { set: 'shop', w: 1.3, act: (S, u) => { const d = smooth(seg(u, .25, .55)); shop(S, { hand: 1, dim: d }); cal(S, { dx: -.45, head: [0, -.35], expr: 'shocked', stare: true }); }, cam: { ...FACE, p: [-.55, 1.35, -.1], p2: [-.5, 1.34, 0], fov: 56 }, fx: { glitch: [[.55, .35, 1.0]], hum: .9 }, sfx: [[.3, 'buzz', .4], [.55, 'sting', .6]] },
    ] },
];
ep.end = { l1: 'IT COPIED ME...', l3: 'WHO IS PLAYING?', cta: 'Follow for Part 2 ↓', dur: 4.0 };
ep.upload = {
  title: 'The model town had a tiny me inside it… 😨 #shorts',
  description: "A model train shop has a whole miniature of the neighborhood, including the shop itself. Through its tiny window I saw a tiny man in a green jacket like mine.\nHe moved exactly when I moved. Then a huge hand reached down into the model toward the tiny shop… and the light over my head went dark. Part 2 coming.\n\n#r-shortz #glitchfiles #glitchinthematrix #creepy #scarystories #storytime #unexplained #paranormal #shorts",
  tags: 'r-shortz, glitchfiles, glitchinthematrix, creepy, scarystories, storytime, unexplained, paranormal, miniature, animation, shorts, fyp',
};
export default ep;
