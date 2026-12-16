// GLITCH FILES · EP 5 — "Same Joke"
// A time-loop story of the kind r/Glitch_in_the_Matrix is known for, retold in our own words; names and details are ours.
import * as THREE from 'three';
import { Char, box, cyl, mat, glow, canvasTex, redraw, speckle, rrect, seg, smooth, easeOut, lerp, clamp, rng, wp, rel, scrawl, phone } from '../engine/lib.js';

function clockFace(c, w) {
  c.fillStyle = '#fff'; c.beginPath(); c.arc(w / 2, w / 2, w / 2 - 4, 0, 7); c.fill(); c.lineWidth = 10; c.strokeStyle = '#333'; c.stroke();
  c.fillStyle = '#222'; for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; c.fillRect(w / 2 + Math.sin(a) * w * .38 - 4, w / 2 - Math.cos(a) * w * .38 - 10, 8, 20); }
  const hand = (a, len, wd) => { c.save(); c.translate(w / 2, w / 2); c.rotate(a); c.fillRect(-wd / 2, -len, wd, len + 10); c.restore(); };
  hand((9 + 15 / 60) / 12 * Math.PI * 2, w * .22, 12); hand(15 / 60 * Math.PI * 2, w * .34, 8);
}
function noteTex(c, w, h) {
  c.fillStyle = '#ffe769'; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(0,0,0,.06)'; c.fillRect(0, 0, w, 26);
  scrawl(c, "Don't grab", 22, 80, 34, '#1b2a6b', 5); scrawl(c, 'the cup.', 22, 122, 34, '#1b2a6b', 6);
  scrawl(c, 'Last time you', 22, 172, 30, '#1b2a6b', 7); scrawl(c, 'grabbed the cup.', 22, 210, 30, '#1b2a6b', 8);
  scrawl(c, 'DAY 41', 80, 270, 40, '#b0182a', 9); c.strokeStyle = '#b0182a'; c.lineWidth = 3; c.beginPath(); c.moveTo(70, 282); c.lineTo(230, 280); c.stroke();
}
function calScreen(c, w, h) {
  c.fillStyle = '#d9dbe2'; c.fillRect(0, 0, w, h);
  c.fillStyle = '#e2453c'; c.font = '800 26px Inter'; c.textAlign = 'left'; c.fillText('TUESDAY', 24, 70);
  c.fillStyle = '#111'; c.font = '900 120px Inter'; c.fillText('3', 24, 190); c.fillStyle = '#888'; c.font = '600 20px Inter'; c.fillText('March', 24, 226);
  [['9:00', 'Standup'], ['9:15', '(coffee) Greg joke?'], ['12:00', 'Lunch']].forEach(([a, b], i) => { const y = 290 + i * 90; c.fillStyle = i === 1 ? '#ffe0de' : '#e8eefc'; rrect(c, 20, y, w - 40, 70, 12); c.fill(); c.fillStyle = '#333'; c.font = '700 18px Inter'; c.fillText(a, 36, y + 30); c.font = '500 18px Inter'; c.fillText(b, 36, y + 56); });
}

function buildOffice() {
  const g = new THREE.Group(), ud = g.userData;
  const carpet = canvasTex(256, 256, speckle('#56606e', ['#4c5563', '#626c7a', '#5a4f62'], 4000, 4), { repeat: [8, 8] });
  g.add(box(14, .1, 11, mat('#fff', { map: carpet, rough: 1, unique: true }), 0, -.05, -.5));
  g.add(box(14, .12, 11, '#f0f0ec', 0, 3.2, -.5, { cast: false }));
  for (let x = -5; x <= 5; x += 2.5) for (let z = -4; z <= 3; z += 2.3) g.add(box(1.2, .03, 1.2, glow('#f6fbff', 1.1), x, 3.13, z, { cast: false }));
  const wall = mat('#e4e1d8');
  g.add(box(.2, 3.2, 11, wall, -7, 1.6, -.5)); g.add(box(.2, 3.2, 11, wall, 7, 1.6, -.5)); g.add(box(14, 3.2, .2, wall, 0, 1.6, 5));
  // back wall of windows with city
  const city = canvasTex(1024, 512, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#8fc3ee'); gr.addColorStop(1, '#dcefff'); c.fillStyle = gr; c.fillRect(0, 0, w, h); const r = rng(2); for (let i = 0; i < 26; i++) { const bw = 30 + r() * 70, bh = 120 + r() * 300, x = r() * w; c.fillStyle = ['#7d8ca3', '#93a2b8', '#6b7a90', '#a8b4c6'][i % 4]; c.fillRect(x, h - bh, bw, bh); c.fillStyle = 'rgba(255,255,255,.35)'; for (let y = h - bh + 10; y < h - 10; y += 18) for (let xx = x + 6; xx < x + bw - 6; xx += 14) c.fillRect(xx, y, 7, 9); } });
  const outM = new THREE.Mesh(new THREE.PlaneGeometry(16, 6), new THREE.MeshStandardMaterial({ map: city, emissive: '#fff', emissiveMap: city, emissiveIntensity: .9 })); outM.position.set(0, 1.6, -7); g.add(outM);
  g.add(box(14, .5, .2, wall, 0, .25, -6)); g.add(box(14, .4, .2, wall, 0, 3.0, -6));
  for (let x = -7; x <= 7; x += 2) g.add(box(.12, 2.4, .22, '#c9ccd2', x, 1.7, -6));
  // cubicle pair (Imani faces +z at z=-1.3, Greg faces -z at z=1.3), divider at z=0
  const fab = mat('#6f8fa8', { rough: 1 });
  const cubicle = (x0, d) => {
    g.add(box(2.2, .05, .75, mat('#d9cdb4', { rough: .6 }), x0, .75, d));  // desk against the divider
    g.add(box(.05, .73, .7, '#9a9da3', x0 - 1.05, .37, d)); g.add(box(.05, .73, .7, '#9a9da3', x0 + 1.05, .37, d));
    g.add(box(.08, 1.35, 1.6, fab, x0 - 1.12, .68, d * 2));
  };
  g.add(box(4.6, 1.35, .08, fab, 0, .68, 0)); g.add(box(4.62, .04, .1, '#b8bcc2', 0, 1.37, 0));
  cubicle(0, -.4); cubicle(0, .4);
  // monitors (offset sideways so faces read over the divider)
  ud.screens = [];
  const monitor = (x, z, ry) => { const m = new THREE.Group(); m.position.set(x, .78, z); m.rotation.y = ry; g.add(m); m.add(box(.12, .25, .12, '#2a2b30', 0, .12, 0)); m.add(box(.7, .42, .04, '#1d1e22', 0, .45, 0)); const sT = canvasTex(256, 160, (c, w, h) => { c.fillStyle = '#e9eef6'; c.fillRect(0, 0, w, h); c.fillStyle = '#3a6df0'; c.fillRect(0, 0, w, 22); c.fillStyle = '#9aa6b8'; for (let i = 0; i < 8; i++) c.fillRect(14, 36 + i * 14, 80 + (i * 37 % 120), 6); }); const sc = new THREE.Mesh(new THREE.PlaneGeometry(.64, .37), new THREE.MeshStandardMaterial({ map: sT, emissive: '#fff', emissiveMap: sT, emissiveIntensity: .8 })); sc.position.set(0, .45, .022); m.add(sc); return m; };
  ud.monI = monitor(-.55, -.25, Math.PI); ud.monG = monitor(.55, .25, 0);
  // keyboards
  g.add(box(.45, .03, .15, '#2a2b30', 0, .79, -.6)); ud.kbG = box(.45, .03, .15, '#2a2b30', .1, .79, .6); g.add(ud.kbG);
  // chairs
  for (const [x, z] of [[0, -1.35], [0, 1.35]]) { g.add(cyl(.05, .4, '#333', x, .2, z)); g.add(box(.55, .1, .55, '#26272c', x, .45, z)); g.add(box(.55, .6, .08, '#26272c', x, .85, z + (z < 0 ? -.3 : .3))); }
  // other cubicles + extras
  for (const x of [-4.2, 4.2]) { g.add(box(2.2, 1.35, .08, fab, x, .68, 0)); g.add(box(2.2, .05, .75, mat('#d9cdb4'), x, .75, -.4)); monitor(x, -.25, Math.PI); }
  // break area: coffee machine with day display, plant, clock
  g.add(box(1.6, .95, .6, '#d4d0c6', 5.6, .48, -3.6)); const cm = new THREE.Group(); cm.position.set(5.6, .96, -3.6); g.add(cm); cm.add(box(.5, .7, .4, '#2b2c31', 0, .35, 0));
  ud.cmT = canvasTex(128, 64, (c, w, h) => { c.fillStyle = '#031020'; c.fillRect(0, 0, w, h); c.fillStyle = '#58d6ff'; c.font = '800 26px Inter'; c.fillText('TUE', 12, 30); c.font = '700 20px Inter'; c.fillText('9:15', 64, 30); c.fillStyle = '#ffb84d'; c.font = '600 14px Inter'; c.fillText('READY', 12, 54); });
  const cms = new THREE.Mesh(new THREE.PlaneGeometry(.3, .15), new THREE.MeshStandardMaterial({ map: ud.cmT, emissive: '#fff', emissiveMap: ud.cmT, emissiveIntensity: 1.3 })); cms.position.set(0, .55, .205); cm.add(cms); ud.cmScreen = cms;
  const pot = cyl(.25, .5, '#c9653a', -6.2, .25, -4.5); g.add(pot); for (let i = 0; i < 6; i++) g.add(box(.12, .8, .12, '#3f7d3a', -6.2 + Math.sin(i) * .18, .9, -4.5 + Math.cos(i) * .18).rotateZ(Math.sin(i * 2) * .4));
  const clk = new THREE.Mesh(new THREE.CircleGeometry(.35, 40), new THREE.MeshStandardMaterial({ map: canvasTex(256, 256, clockFace) })); clk.position.set(-2.6, 2.4, 4.88); clk.rotation.y = Math.PI; g.add(clk); ud.clock = clk;
  g.add(new THREE.HemisphereLight('#eaf2ff', '#7a7468', .9));
  const sun = new THREE.DirectionalLight('#fff6e8', 1.6); sun.position.set(-3, 6, -8); sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: 1, far: 25 }); sun.shadow.bias = -.0008; g.add(sun); g.add(sun.target);
  for (const z of [-2, 2]) { const l = new THREE.PointLight('#f4f8ff', 3, 8, 1.6); l.position.set(0, 2.9, z); g.add(l); }
  return g;
}

const ep = {
  key: 'ep5', brand: 'GLITCH FILES', tag: 'GLITCH FILES · EP 5', title: 'SAME JOKE', tint: [.99, 1, 1.02],
  speakers: { imani: { name: 'IMANI', role: 'NARRATION', hi: '#a9b8ff' }, greg: { name: 'GREG', role: 'DESK NEIGHBOR', hi: '#ffcf5a', color: '#ffcf5a' } },
  init(E) {
    E.sets.office = buildOffice();
    const C = E.cast;
    C.imani = new Char({ name: 'imani', skin: '#7a4a30', hair: '#120c0a', hairStyle: 'curly', top: '#e0c14a', pants: '#2b2f3c', blush: true });
    C.greg = new Char({ name: 'greg', skin: '#efc4a0', hair: '#c79a4a', hairStyle: 'fringe', top: '#7fa6d6', stripe: '#c8302a', pants: '#3a3d46', glasses: true });
    C.x1 = new Char({ name: 'x1', skin: '#d9a27a', hair: '#2a1a12', hairStyle: 'bun', top: '#9b4f8a', pants: '#2a2a33' });
    C.x2 = new Char({ name: 'x2', skin: '#9a6a4a', hair: '#0e0b09', hairStyle: 'short', top: '#3c8a6a', pants: '#2b2b30' });
    const P = E.props;
    const mug = P.mug = new THREE.Group(); mug.add(cyl(.06, .15, mat('#f4f4f4', { rough: .3 }), 0, .075, 0, 16)); const liq = cyl(.055, .01, mat('#5a3016', { rough: .2 }), 0, .148, 0, 16); mug.add(liq); const hdl = new THREE.Mesh(new THREE.TorusGeometry(.035, .012, 6, 12), mat('#f4f4f4')); hdl.position.set(.07, .08, 0); mug.add(hdl); E.scene.add(mug);
    P.puddle = new THREE.Mesh(new THREE.CircleGeometry(.3, 24), mat('#4a2610', { rough: .1, metal: .1 })); P.puddle.rotation.x = -Math.PI / 2; E.scene.add(P.puddle);
    P.note = new THREE.Mesh(new THREE.PlaneGeometry(.15, .15), new THREE.MeshStandardMaterial({ map: canvasTex(300, 300, noteTex), roughness: .9 })); E.scene.add(P.note);
    P.phone = phone(calScreen); P.phone.traverse(o => { if (o.material && o.material.emissiveMap) o.material.emissiveIntensity = .55; });
  },
};

// ---------- staging ----------
const sitI = (S, o = {}) => S.c.imani.pose({ x: 0, z: -1.35, ry: 0, sit: true, seatH: .48, t: S.t, armL: [-1.1, .1], armR: [-1.1, -.1], head: [0, .05], ...o });
const sitG = (S, o = {}) => S.c.greg.pose({ x: 0, z: 1.35, ry: Math.PI, sit: true, seatH: .48, t: S.t, armL: [-1.1, .1], armR: [-1.1, -.1], head: [0, .05], ...o });
const leanG = (S, k, o = {}) => S.c.greg.pose({ x: 0, z: lerp(1.35, .45, k), ry: Math.PI, t: S.t, lean: .45 * k, armL: [lerp(-.2, -1.4, k), .2], armR: [lerp(-.2, -1.4, k), -.2], head: [0, -.1], expr: 'happy', ...o });
const extras = S => { S.c.x1.pose({ x: -4.2, z: -1.35, ry: 0, sit: true, seatH: .48, t: S.t, armL: [-1.1, .1], armR: [-1.1 + Math.sin(S.t * 9) * .05, -.1] }); S.c.x2.pose({ x: 4.2, z: -1.35, ry: 0, sit: true, seatH: .48, t: S.t, armL: [-1.1, .1], armR: [-1.1, -.1], head: [.3, 0] }); };
const mugOn = (S, k = 0) => { const m = S.p.mug; if (m.parent !== S.E.scene) S.E.scene.add(m); m.visible = true; m.position.set(.25, .775, .3); m.rotation.set(-k * 1.45, 0, 0); m.children[1].visible = k < .5; const p = S.p.puddle; p.visible = k > .4; const s = clamp((k - .4) * 1.7); p.scale.setScalar(.05 + s * .6); p.position.set(.2, .778, .55); };
const noteOn = (S, v = true) => { const n = S.p.note; n.visible = v; n.position.set(-.3, 1.08, -.28); n.rotation.set(0, Math.PI, 0); };
const laughHead = (S) => [Math.sin(S.t * 5) * .1, Math.sin(S.t * 14) * .08 - .1];

ep.beats = [
  { spk: 'imani', text: 'At 9:15, my coworker told the same joke he told yesterday. Word for word. Then he spilled his coffee, exactly like yesterday.', hold: .2,
    shots: [
      { set: 'office', w: 1.2, amb: 'shop', act: (S, u) => { sitI(S, { expr: 'worried' }); leanG(S, 1, { head: laughHead(S) }); mugOn(S); noteOn(S, false); extras(S); },
        cam: { p: [-1.05, 2.15, -3.4], p2: [-.85, 2.1, -2.95], l: [0, 1.5, .7], fov: 38, ap: .003 } },
      { set: 'office', w: 1, act: (S, u) => { sitI(S); sitG(S, { expr: 'happy', head: laughHead(S), armR: [-1.3, .2] }); mugOn(S, smooth(seg(u, .1, .5))); noteOn(S, false); },
        cam: { p: [1.35, 1.4, .95], p2: [1.1, 1.3, .8], l: [.22, .82, .38], fov: 36, ap: .006 }, fx: { glitch: [[.2, .3, .8]] }, sfx: [[.25, 'paper', .3]] },
    ] },
  { spk: 'imani', text: "I sit across from Greg. Every morning, he brings a coffee that's way too full.", flag: 'TUESDAY · 9:14 AM',
    shots: [
      { set: 'office', w: 1.2, act: (S) => { sitI(S); sitG(S); mugOn(S); noteOn(S, false); extras(S); }, cam: { p: [-5.5, 2.6, 3.8], p2: [-3.5, 2.3, 3.2], l: [0, 1.0, 0], fov: 40, ap: .0015 } },
      { set: 'office', w: 1, act: (S, u, lt) => { sitI(S); sitG(S); mugOn(S); S.p.mug.rotation.z = Math.sin(lt * 4) * .03; noteOn(S, false); }, cam: { p: [-.2, 1.5, .06], p2: [-.08, 1.42, .1], l: [.25, .86, .3], fov: 32, ap: .008 } },
    ] },
  { spk: 'imani', text: 'Tuesday, he told me a joke about a penguin, laughed, and knocked his coffee all over his keyboard.',
    shots: [
      { set: 'office', w: 1, act: (S) => { sitI(S, { expr: 'happy' }); sitG(S, { expr: 'happy', head: laughHead(S) }); mugOn(S); noteOn(S, false); }, cam: { p: [-.95, 2.1, -3.1], p2: [-.8, 2.0, -2.7], l: [0, 1.4, 1.35], fov: 36, ap: .004 } },
      { set: 'office', w: 1, act: (S, u) => { sitI(S, { expr: 'shocked' }); sitG(S, { expr: 'shocked', armR: [-1.3, .2] }); mugOn(S, smooth(seg(u, .05, .45))); noteOn(S, false); }, cam: { p: [1.35, 1.4, .95], p2: [1.1, 1.3, .8], l: [.22, .82, .38], fov: 36, ap: .006 }, sfx: [[.2, 'paper', .3]] },
    ] },
  { spk: 'imani', text: 'Wednesday, 9:15 on the dot, he leaned over the divider.', flag: 'WEDNESDAY · 9:15 AM', flagColor: '#ffcf5a',
    shots: [
      { set: 'office', w: .8, act: (S) => { mugOn(S); noteOn(S, false); }, cam: { p: [-2.6, 2.3, 2.9], p2: [-2.6, 2.35, 3.4], l: [-2.6, 2.4, 4.9], fov: 34, ap: .006 }, sfx: [[0, 'tick', .7]] },
      { set: 'office', w: 1.2, act: (S, u) => { sitI(S, { expr: 'neutral' }); leanG(S, smooth(seg(u, .1, .8)), { expr: 'happy' }); mugOn(S); noteOn(S, false); extras(S); }, cam: { p: [2.2, 1.7, -1.9], p2: [1.8, 1.65, -1.7], l: [0, 1.55, .6], fov: 38, ap: .003 } },
    ] },
  { spk: 'greg', text: '"Hey. Want to hear a joke about a penguin?"',
    shots: [{ set: 'office', w: 1, act: (S) => { leanG(S, 1); mugOn(S); noteOn(S, false); }, cam: { p: S => rel(S.c.greg.head, S.c.greg, .35, .1, 2.6), p2: S => rel(S.c.greg.head, S.c.greg, .25, .1, 2.1), l: S => wp(S.c.greg.head, 0, .25, 0), fov: 34, ap: .005 } }] },
  { spk: 'imani', text: 'Same words. Same pause. Same laugh.',
    shots: [
      { set: 'office', w: 1, act: (S) => { sitI(S, { expr: 'worried' }); leanG(S, 1, { visible: false }); mugOn(S); noteOn(S, false); }, cam: { p: S => rel(S.c.imani.head, S.c.imani, -.35, .75, 2.6), p2: S => rel(S.c.imani.head, S.c.imani, -.25, .7, 2.1), l: S => wp(S.c.imani.head, 0, .15, 0), fov: 34, ap: .005 } },
      { set: 'office', w: 1, act: (S) => { sitI(S, { expr: 'scared' }); leanG(S, 1, { head: laughHead(S) }); mugOn(S); noteOn(S, false); }, cam: { p: [-1.05, 2.15, -3.4], p2: [-.85, 2.1, -2.95], l: [0, 1.5, .7], fov: 38, ap: .003 }, fx: { glitch: [[.5, .35, .9]] }, sfx: [[.5, 'sting', .5]] },
    ] },
  { spk: 'imani', text: 'So I grabbed his cup before he could knock it over.',
    shots: [{ set: 'office', w: 1, act: (S, u) => { const k = smooth(seg(u, .1, .6)); S.c.imani.pose({ x: 0, z: -1.0, ry: 0, t: S.t, lean: .35 * k, armR: [lerp(-.3, -1.65, k), -.15], expr: 'angry' }); leanG(S, .4, { expr: 'shocked' }); const m = S.p.mug; if (k > .95) { if (m.parent !== S.c.imani.handR) { S.c.imani.hold(m); m.position.set(0, -.08, .05); m.rotation.set(Math.PI / 2 - 1.65, 0, 0); } } else mugOn(S); noteOn(S, false); },
      cam: { p: [.95, 2.2, 1.95], p2: [.8, 2.1, 1.65], l: [0, 1.05, -.3], fov: 40, ap: .003 }, sfx: [[.35, 'whoosh', .5]] }] },
  { spk: 'imani', text: 'He froze. Then he whispered,',
    shots: [{ set: 'office', w: 1, act: (S) => { S.c.imani.pose({ x: 0, z: -1.0, ry: 0, t: S.t, lean: .35, armR: [-1.65, -.15], expr: 'worried', visible: false }); leanG(S, .4, { expr: 'blank', noBlink: true }); }, cam: { p: S => rel(S.c.greg.head, S.c.greg, .2, .1, 2.6), p2: S => rel(S.c.greg.head, S.c.greg, .1, .15, 2.1), l: S => wp(S.c.greg.head, 0, .25, 0), fov: 34, ap: .005 }, fx: { hum: 1 } }] },
  { spk: 'greg', text: '"You did that yesterday too."', hold: .3,
    shots: [{ set: 'office', w: 1, act: (S) => { S.c.imani.pose({ x: 0, z: -1.0, ry: 0, t: S.t, lean: .35, armR: [-1.65, -.15], expr: 'shocked', visible: false }); leanG(S, .4, { expr: 'blank', noBlink: true }); }, cam: { p: S => rel(S.c.greg.head, S.c.greg, .05, .1, 2.0), p2: S => rel(S.c.greg.head, S.c.greg, .02, .15, 1.55), l: S => wp(S.c.greg.head, 0, .27, 0), fov: 32, ap: .007 }, fx: { glitch: [[0, .15, .6]], hum: 2 }, sfx: [[0, 'drone', .7]] }] },
  { spk: 'imani', text: 'I checked my phone. It said Tuesday. My calendar. My email. The coffee machine. All Tuesday.',
    shots: [
      { set: 'office', w: 1.2, act: (S) => { sitI(S, { armR: [-1.25, .35], head: [0, .45], expr: 'scared' }); sitG(S); const P = S.p; if (P.phone.parent !== S.c.imani.handR) S.c.imani.hold(P.phone); P.phone.position.set(-.02, -.06, .08); P.phone.rotation.set(1.45, 0, 0); P.phone.visible = true; P.mug.visible = false; P.puddle.visible = false; noteOn(S, false); },
        cam: { p: S => rel(S.p.phone, S.c.imani, .12, .4, .5), p2: S => rel(S.p.phone, S.c.imani, .06, .32, .38), l: S => wp(S.p.phone), fov: 32, ap: .008 } },
      { set: 'office', w: 1, act: (S) => { S.p.phone.visible = false; }, cam: { p: [5.3, 1.75, -2.6], p2: [5.45, 1.6, -3.0], l: [5.6, 1.5, -3.4], fov: 34, ap: .008 }, fx: { glitch: [[1.0, .25, .7]] } },
    ] },
  { spk: 'imani', text: 'And stuck to my monitor was a note in my own handwriting.',
    shots: [{ set: 'office', w: 1, act: (S) => { sitI(S, { expr: 'scared', head: [-.3, .1] }); noteOn(S); S.p.mug.visible = false; S.p.puddle.visible = false; S.p.phone.visible = false; }, cam: { p: [-1.05, 1.5, -1.0], p2: [-.8, 1.38, -.78], l: [-.3, 1.08, -.3], fov: 36, ap: .006 } }] },
  { spk: 'imani', text: '"Don\'t grab the cup. Last time you grabbed the cup."',
    shots: [{ set: 'office', w: 1, act: (S) => { noteOn(S); S.p.mug.visible = false; S.p.puddle.visible = false; }, cam: { p: [-.3, 1.1, -.9], p2: [-.3, 1.09, -.8], l: [-.3, 1.08, -.28], fov: 32, ap: .007 } }] },
  { spk: 'imani', text: 'And at the bottom: Day 41.', hold: 1.4, tail: .6,
    shots: [
      { set: 'office', w: 1, act: (S) => { noteOn(S); S.p.mug.visible = false; S.p.puddle.visible = false; }, cam: { p: [-.29, 1.04, -.72], p2: [-.29, 1.04, -.64], l: [-.29, 1.04, -.28], fov: 30, ap: .008 }, fx: { glitch: [[1.0, .3, .8]] } },
      { set: 'office', w: .8, act: (S) => { sitI(S, { expr: 'shocked', head: [0, 0] }); noteOn(S); }, cam: { p: S => rel(S.c.imani.head, S.c.imani, 0, .15, 2.2), p2: S => rel(S.c.imani.head, S.c.imani, 0, .2, 1.7), l: S => wp(S.c.imani.head, 0, .27, 0), fov: 32, ap: .006 }, fx: { glitch: [[.5, .5, 1.2]] }, sfx: [[.5, 'hit', 1]] },
    ] },
];
ep.end = { l1: 'TIME LOOP...', l3: 'OR A WARNING?', cta: 'Follow for Part 2 ↓', dur: 3.6 };
ep.upload = {
  title: 'My coworker told the same joke 2 days in a row… word for word ☕🔁 #shorts',
  description: "Tuesday at 9:15 Greg told a penguin joke and spilled his coffee. Wednesday at 9:15… same joke. Same pause. Same laugh. ☕\nSo I grabbed his cup. He whispered, \"You did that yesterday too.\" Then I found a note in my own handwriting. 🔁\nTime loop… or a warning? 👇 Part 2 coming.\n\n#r-shortz #glitchfiles #glitchinthematrix #creepy #scarystories #timeloop #officelife #storytime #unexplained #animation #shorts #fyp",
  tags: 'r-shortz, glitchfiles, glitchinthematrix, creepy, scarystories, timeloop, officelife, storytime, unexplained, animation, shorts, fyp',
};
export default ep;
