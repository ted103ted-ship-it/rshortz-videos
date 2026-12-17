// GLITCH FILES · EP 10 — "Two Moons"
// A "something in the sky only I could see" story of the kind r/Glitch_in_the_Matrix is known for, retold in our own words; names and details are ours.
import * as THREE from 'three';
import { Char, box, cyl, mat, glow, canvasTex, redraw, speckle, rrect, seg, smooth, easeOut, lerp, clamp, rng, tree, wp, rel, phone } from '../engine/lib.js';

function moonTex(c, w, h) {
  const gr = c.createRadialGradient(w * .42, h * .4, 10, w / 2, h / 2, w / 2); gr.addColorStop(0, '#fffdf2'); gr.addColorStop(.8, '#e6e1cf'); gr.addColorStop(1, '#c9c3ae');
  c.fillStyle = gr; c.beginPath(); c.arc(w / 2, h / 2, w / 2 - 2, 0, 7); c.fill();
  const r = rng(12); c.fillStyle = 'rgba(150,140,120,.45)';
  for (let i = 0; i < 16; i++) { const a = r() * 7, d = r() * w * .38; c.beginPath(); c.arc(w / 2 + Math.cos(a) * d, h / 2 + Math.sin(a) * d, 6 + r() * 26, 0, 7); c.fill(); }
}
function photo(c, w, h) {
  c.fillStyle = '#05070f'; c.fillRect(0, 0, w, h);
  const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#070a1c'); gr.addColorStop(.75, '#182448'); gr.addColorStop(1, '#0a0c12'); c.fillStyle = gr; c.fillRect(0, 60, w, h - 160);
  const r = rng(3); c.fillStyle = '#fff'; for (let i = 0; i < 60; i++) c.fillRect(r() * w, 60 + r() * (h - 260), 2, 2);
  const moon = (x, y, s) => { const g = c.createRadialGradient(x - s * .2, y - s * .2, 2, x, y, s); g.addColorStop(0, '#fffdf2'); g.addColorStop(1, '#cfc8b0'); c.fillStyle = g; c.beginPath(); c.arc(x, y, s, 0, 7); c.fill(); c.fillStyle = 'rgba(255,250,230,.12)'; c.beginPath(); c.arc(x, y, s * 1.8, 0, 7); c.fill(); };
  moon(120, 250, 34); moon(250, 330, 34);
  c.fillStyle = '#0c0f14'; c.beginPath(); c.moveTo(0, h - 200); for (let x = 0; x <= w; x += 30) c.lineTo(x, h - 230 + Math.sin(x * .03) * 20); c.lineTo(w, h - 100); c.lineTo(0, h - 100); c.fill();
  c.fillStyle = '#fff'; c.font = '600 20px Inter'; c.textAlign = 'center'; c.fillText('Today 11:04 PM', w / 2, 40);
  c.fillStyle = '#9aa0a8'; c.font = '600 22px Inter'; c.fillText('♡      ⤴      🗑', w / 2, h - 50);
}

function buildYard() {
  const g = new THREE.Group(), ud = g.userData;
  // sky + stars
  const skyT = canvasTex(64, 512, (c, w, h) => { const gr = c.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#02030a'); gr.addColorStop(.55, '#0a1230'); gr.addColorStop(.78, '#1b2850'); gr.addColorStop(1, '#0b0e18'); c.fillStyle = gr; c.fillRect(0, 0, w, h); });
  g.add(new THREE.Mesh(new THREE.SphereGeometry(140, 24, 16), new THREE.MeshBasicMaterial({ map: skyT, side: THREE.BackSide, fog: false })));
  const sp = []; const r = rng(77); for (let i = 0; i < 700; i++) { const th = r() * Math.PI * 2, ph = r() * 1.2; const R = 130; sp.push(R * Math.sin(ph) * Math.cos(th), R * Math.cos(ph), R * Math.sin(ph) * Math.sin(th)); }
  const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3));
  g.add(new THREE.Points(sg, new THREE.PointsMaterial({ color: '#ffffff', size: .5, sizeAttenuation: true, fog: false })));
  // moons
  const mt = canvasTex(256, 256, moonTex);
  const moon = (x, y, z, s) => { const m = new THREE.Group(); m.position.set(x, y, z); m.lookAt(0, 1.6, 0); g.add(m); m.add(new THREE.Mesh(new THREE.CircleGeometry(s, 40), new THREE.MeshBasicMaterial({ map: mt, transparent: true, fog: false }))); const halo = new THREE.Mesh(new THREE.CircleGeometry(s * 2.2, 40), new THREE.MeshBasicMaterial({ color: '#cfd8ff', transparent: true, opacity: .08, fog: false, depthWrite: false })); halo.position.z = -.05; m.add(halo); return m; };
  ud.moon1 = moon(-9, 22, 62, 3.0); ud.moon2 = moon(6, 15, 62, 3.0);
  ud.lid = new THREE.Mesh(new THREE.CircleGeometry(3.06, 40), new THREE.MeshBasicMaterial({ color: '#0e1630', fog: false })); ud.lid.position.z = .05; ud.moon2.add(ud.lid);
  ud.setBlink = k => { ud.lid.visible = k > .01; ud.lid.scale.set(1, Math.max(.001, k), 1); ud.lid.position.y = 3.0 * (1 - k); };
  // hills
  for (let i = 0; i < 9; i++) g.add(box(30 + r() * 30, 8 + r() * 10, 10, mat('#0a0d16', { rough: 1 }), -60 + i * 15, 1, 48 + r() * 10, { cast: false }));
  // ground + fence + trees
  const grass = canvasTex(256, 256, speckle('#2f4228', ['#283a22', '#36492e', '#2a3a26'], 3000, 5), { repeat: [8, 8] });
  g.add(box(40, .1, 40, mat('#fff', { map: grass, rough: 1, unique: true }), 0, -.05, 6));
  const wood = mat('#6a5038', { rough: .9 });
  for (let x = -7; x <= 7; x += .35) g.add(box(.3, 1.6, .06, wood, x, .8, 9));
  g.add(box(14.3, .1, .1, wood, 0, 1.2, 8.95)); g.add(box(14.3, .1, .1, wood, 0, .4, 8.95));
  for (const s of [-1, 1]) { for (let z = -4; z <= 9; z += .35) g.add(box(.06, 1.6, .3, wood, s * 7.1, .8, z)); }
  const t1 = tree(4.5, '#1c2c1c'); t1.position.set(-4.5, 0, 6); g.add(t1); const t2 = tree(3.5, '#1a281a'); t2.position.set(5.5, 0, 7.5); g.add(t2);
  // back of the house
  const siding = canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#8a9ba8'; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(0,0,0,.18)'; for (let y = 0; y < h; y += 16) c.fillRect(0, y, w, 2); }, { repeat: [6, 3] });
  g.add(box(16, 5, .3, mat('#fff', { map: siding, unique: true }), 0, 2.5, -4.15));
  g.add(box(4, .25, 1.6, mat('#6e6a62', { rough: .8 }), 1, .12, -3.2));
  ud.door = new THREE.Group(); ud.door.position.set(.55, 0, -3.98); g.add(ud.door); ud.door.add(box(.92, 2.1, .06, '#e8e2d4', .46, 1.05, 0)); ud.door.add(box(.5, .7, .07, glow('#ffd59a', 1.2), .46, 1.5, 0));
  const win = box(1.4, 1.0, .06, glow('#ffcf8a', 1.4), -2.2, 1.6, -3.98, { cast: false }); g.add(win); g.add(box(.06, 1.0, .08, '#e8e2d4', -2.2, 1.6, -3.96)); g.add(box(1.4, .06, .08, '#e8e2d4', -2.2, 1.6, -3.96));
  const kl = new THREE.PointLight('#ffcf8a', 4, 7, 1.6); kl.position.set(-2.2, 1.6, -3.3); g.add(kl);
  // porch light + bins
  g.add(box(.18, .26, .12, glow('#ffe7b0', 1.0), 2.3, 2.3, -3.95, { cast: false }));
  const pl = new THREE.PointLight('#ffdca0', 5, 10, 1.5); pl.position.set(2.3, 2.2, -3.6); pl.castShadow = true; pl.shadow.mapSize.set(512, 512); g.add(pl);
  for (const [x, c] of [[3.3, '#2a4a7a'], [4.1, '#2f5a32']]) { g.add(box(.65, 1.05, .7, mat(c, { rough: .6 }), x, .53, -3.4)); g.add(box(.7, .06, .75, mat(c), x, 1.08, -3.4)); }
  // moonlight
  g.add(new THREE.HemisphereLight('#6d82c8', '#10141e', .35));
  const ml = new THREE.DirectionalLight('#b8c8ff', .7); ml.position.set(-6, 14, 30); ml.castShadow = true; ml.shadow.mapSize.set(1024, 1024); Object.assign(ml.shadow.camera, { left: -10, right: 10, top: 10, bottom: -10, near: 1, far: 60 }); g.add(ml); g.add(ml.target);
  return g;
}

const ep = {
  key: 'ep10', brand: 'GLITCH FILES', tag: 'GLITCH FILES · EP 10', title: 'TWO MOONS', tint: [.97, .99, 1.05],
  speakers: { rosa: { name: 'ROSA', role: 'NARRATION', hi: '#b6c6ff' }, teo: { name: 'TEO', role: 'HUSBAND', hi: '#ffcf5a', color: '#ffcf5a' } },
  init(E) {
    E.sets.yard = buildYard();
    const C = E.cast;
    C.rosa = new Char({ name: 'rosa', skin: '#c9906a', hair: '#2a1810', hairStyle: 'long', top: '#b5473f', pants: '#2b2f3c', blush: true });
    C.teo = new Char({ name: 'teo', skin: '#b07a52', hair: '#1a1410', hairStyle: 'short', top: '#5a6a7a', pants: '#3a3d46', shoes: '#e9e9e9', beard: '#2a1d15' });
    const P = E.props;
    P.bag = new THREE.Mesh(new THREE.SphereGeometry(.22, 10, 8), mat('#1a1a1c', { rough: .4 })); P.bag.scale.set(1, 1.2, 1); E.scene.add(P.bag);
    P.phone = phone(photo); P.phone.userData.screen.material.emissiveIntensity = .8;
  },
};

// ---------- staging ----------
const Y = S => S.set.userData;
const ROSA = { x: 2.2, z: -1.9, ry: 0 }, TEO = { x: 1.25, z: -2.05, ry: .1 };
const up = [0, -.55];
const rosa = (S, o = {}) => S.c.rosa.pose({ ...ROSA, t: S.t, head: up, expr: 'neutral', ...o });
const teo = (S, o = {}) => S.c.teo.pose({ ...TEO, t: S.t, head: up, expr: 'neutral', ...o });
const base = (S, o = {}) => { Y(S).setBlink(o.blink ?? 0); Y(S).door.rotation.y = o.door ?? 0; if (!o.bag) S.p.bag.visible = false; if (!o.phone) S.p.phone.visible = false; };
const holdPhone = (S, ch) => { const ph = S.p.phone; if (ph.parent !== ch.handR) ch.hold(ph); ph.visible = true; ph.position.set(-.02, -.06, .08); ph.rotation.set(1.45, 0, 0); };
const MOONS = { p: [1.9, 1.5, -2.6], p2: [1.9, 1.55, -2.3], l: [-1.2, 18.5, 62], fov: 30, ap: .0005, focus: 60 };

ep.beats = [
  { spk: 'rosa', text: 'Last night, there were two moons in the sky. And I was the only one who could see the second one.', hold: .2,
    shots: [
      { set: 'yard', w: 1.2, amb: 'road', act: (S) => { base(S); rosa(S); },
        cam: { p: [.9, .8, -3.6], p2: [1.1, .95, -3.1], l: [1, 11, 50], fov: 52, ap: .0008 }, fx: { fadeIn: .5 } },
      { set: 'yard', w: 1, act: (S) => { base(S); }, cam: MOONS, fx: { hum: .6 }, sfx: [[.3, 'sting', .4]] },
    ] },
  { spk: 'rosa', text: 'I was taking out the trash around eleven. Our backyard faces the hills, and the sky was perfectly clear. Not a single cloud.', flag: 'SATURDAY · 11:02 PM',
    shots: [
      { set: 'yard', w: 1.2, act: (S, u) => { const k = smooth(u); base(S, { bag: true, door: lerp(.9, 0, smooth(seg(u, .2, .6))) }); S.c.rosa.pose({ x: lerp(1.0, 2.9, k), z: lerp(-3.5, -2.7, k), ry: lerp(1.3, 1.9, k), walk: u < .9 ? S.t : null, t: S.t, armR: [-.25, .1], expr: 'neutral' }); const b = S.p.bag; if (b.parent !== S.c.rosa.handR) S.c.rosa.hold(b); b.visible = true; b.position.set(0, -.28, 0); },
        cam: { p: [-1.8, 1.75, 1.6], p2: [-1.2, 1.7, 1.0], l: [2.2, 1.1, -3], fov: 40, ap: .002 }, sfx: [[.15, 'cardoor', .4], [.5, 'step', .3], [.75, 'step', .3]] },
      { set: 'yard', w: 1, act: (S, u) => { base(S); rosa(S, { head: [0, lerp(0, -.55, smooth(seg(u, .2, .8)))], expr: u > .6 ? 'shocked' : 'neutral' }); },
        cam: { p: S => rel(S.c.rosa.head, S.c.rosa, .35, -.35, 2.4), p2: S => rel(S.c.rosa.head, S.c.rosa, .25, -.3, 1.95), l: S => wp(S.c.rosa.head, 0, .2, 0), fov: 36, ap: .004 } },
    ] },
  { spk: 'rosa', text: 'The full moon was right where it always is. And next to it, a little lower, there was another one. Same size. Same craters.',
    shots: [
      { set: 'yard', w: 1.2, act: (S) => { base(S); }, cam: { ...MOONS, p: [1.9, 1.5, -2.8], p2: [1.9, 1.5, -2.2], fov: 32, fov2: 26 }, fx: { hum: .5 } },
      { set: 'yard', w: 1, act: (S) => { base(S); rosa(S, { expr: 'shocked' }); },
        cam: { p: S => rel(S.c.rosa.head, S.c.rosa, -.3, -.3, 2.2), p2: S => rel(S.c.rosa.head, S.c.rosa, -.2, -.25, 1.8), l: S => wp(S.c.rosa.head, 0, .2, 0), fov: 36, ap: .004 } },
    ] },
  { spk: 'rosa', text: 'I yelled for my husband, Teo. He came out in his socks, looked up, and said,',
    shots: [{ set: 'yard', w: 1, act: (S, u) => { const k = smooth(seg(u, .15, .85)); base(S, { door: lerp(1.0, .3, k) }); rosa(S, { ry: -.6, head: [0, 0], expr: 'scared', armR: [-.6, .1] }); S.c.teo.pose({ x: lerp(1.0, TEO.x, k), z: lerp(-3.5, TEO.z, k), ry: lerp(.6, TEO.ry, k), walk: u < .85 ? S.t : null, t: S.t, head: [0, lerp(0, -.5, k)], expr: 'neutral' }); },
      cam: { p: [.4, 1.6, 3.6], p2: [.5, 1.6, 2.8], l: [1.6, 1.3, -3.2], fov: 38, ap: .002 }, sfx: [[.1, 'cardoor', .5], [.4, 'step', .25], [.65, 'step', .25]] }] },
  { spk: 'teo', text: '"Okay... I see one moon, Rosa. Where am I supposed to look?"',
    shots: [{ set: 'yard', w: 1, act: (S) => { base(S); rosa(S, { visible: false }); teo(S, { head: [Math.sin(S.t * 1.4) * .25, -.45], expr: 'think' }); },
      cam: { p: S => rel(S.c.teo.head, S.c.teo, .3, -.45, 2.3), p2: S => rel(S.c.teo.head, S.c.teo, .2, -.4, 1.85), l: S => wp(S.c.teo.head, 0, .2, 0), fov: 36, ap: .004 } }] },
  { spk: 'rosa', text: 'I pointed right at it. He stood next to me, looking exactly where I was pointing, and saw nothing.',
    shots: [
      { set: 'yard', w: 1.1, act: (S, u) => { base(S); rosa(S, { armR: [lerp(-.3, -2.45, smooth(seg(u, .1, .4))), -.1], expr: 'worried' }); teo(S, { head: [0, -.5] }); },
        cam: { p: [3.3, 1.3, -3.0], p2: [3.2, 1.4, -2.8], l: [-.5, 9, 40], fov: 50, ap: .001 } },
      { set: 'yard', w: 1, act: (S) => { base(S); rosa(S, { armR: [-2.45, -.1], expr: 'worried' }); teo(S, { head: [.2, -.5], expr: 'neutral' }); },
        cam: { p: [-.7, 1.45, .7], p2: [-.4, 1.5, .4], l: [1.6, 1.6, -2.0], fov: 40, ap: .003 } },
    ] },
  { spk: 'rosa', text: 'So I took a photo. On my screen, both moons were there. Clear as day.',
    shots: [
      { set: 'yard', w: 1, act: (S) => { base(S, { phone: true }); rosa(S, { armR: [-1.25, .35], head: [0, .45], expr: 'worried' }); holdPhone(S, S.c.rosa); teo(S); },
        cam: { p: S => rel(S.p.phone, S.c.rosa, .1, .4, .48), p2: S => rel(S.p.phone, S.c.rosa, .05, .3, .36), l: S => wp(S.p.phone), fov: 32, ap: .008 }, sfx: [[.25, 'paper', .3]] },
    ] },
  { spk: 'rosa', text: 'I showed it to him. He squinted at it for a long time, and then he said the picture only had one.',
    shots: [{ set: 'yard', w: 1, act: (S) => { base(S, { phone: true }); S.c.rosa.pose({ ...ROSA, ry: -.9, t: S.t, armR: [-1.4, .2], head: [-.2, .2], expr: 'worried' }); holdPhone(S, S.c.rosa); teo(S, { ry: .9, head: [Math.sin(S.t * 2) * .2, .35], expr: 'suspicious' }); },
      cam: { p: [1.72, 1.65, 1.4], p2: [1.72, 1.6, 1.0], l: [1.72, 1.4, -2.0], fov: 30, ap: .002 } }] },
  { spk: 'rosa', text: 'So I looked back up. The second moon was still there, hanging over the hills. Waiting.',
    shots: [
      { set: 'yard', w: 1, act: (S) => { base(S); rosa(S, { expr: 'scared', head: [0, -.45] }); teo(S, { ry: -.5, head: [.3, .2] }); },
        cam: { p: S => rel(S.c.rosa.head, S.c.rosa, .35, -.6, 2.3), p2: S => rel(S.c.rosa.head, S.c.rosa, .3, -.55, 1.9), l: S => wp(S.c.rosa.head, 0, .2, 0), fov: 36, ap: .004 } },
      { set: 'yard', w: 1, act: (S) => { base(S); }, cam: { ...MOONS, l: [6, 15, 62], fov: 16, fov2: 13 }, fx: { hum: 1 }, sfx: [[0, 'drone', .6]] },
    ] },
  { spk: 'rosa', text: 'And then, very slowly, it blinked.', hold: 1.4, tail: .6,
    shots: [
      { set: 'yard', w: 1.2, act: (S, u) => { const k = u < .5 ? smooth(seg(u, .2, .5)) : 1 - smooth(seg(u, .55, .8)); base(S, { blink: k }); },
        cam: { ...MOONS, l: [6, 15, 62], fov: 10, fov2: 9 }, fx: { hum: 1.4, glitch: [[.5, .15, .8]] }, sfx: [[.45, 'hit', .9]] },
      { set: 'yard', w: .8, act: (S) => { base(S); rosa(S, { expr: 'shocked', noBlink: true }); },
        cam: { p: S => rel(S.c.rosa.head, S.c.rosa, 0, -.25, 2.0), p2: S => rel(S.c.rosa.head, S.c.rosa, 0, -.2, 1.6), l: S => wp(S.c.rosa.head, 0, .22, 0), fov: 34, ap: .006 }, fx: { glitch: [[.4, .5, 1.2]] }, sfx: [[.4, 'sting', .8]] },
    ] },
];
ep.end = { l1: 'A SECOND MOON...', l3: 'OR AN EYE?', cta: 'Follow for Part 2 ↓', dur: 3.6 };
ep.upload = {
  title: 'There were two moons last night… and only I could see the second one 🌕🌕 #shorts',
  description: "Taking out the trash at 11 PM, I looked up: two full moons. Same size, same craters. 🌕🌕\nMy husband looked exactly where I pointed and saw one. My photo shows two. He says it shows one.\nThen the second moon blinked. 👁️ Part 2 coming.\n\n#r-shortz #glitchfiles #glitchinthematrix #creepy #scarystories #twomoons #nightsky #storytime #unexplained #animation #shorts #fyp",
  tags: 'r-shortz, glitchfiles, glitchinthematrix, creepy, scarystories, twomoons, nightsky, storytime, unexplained, animation, shorts, fyp',
};
export default ep;
