// GLITCH FILES · EP 36 — "Last Seen"
// A "found a missing poster of myself" story of the kind r/Glitch_in_the_Matrix is known for, retold in our own words; names, park and details are ours.
import * as THREE from 'three';
import { Char, box, cyl, mat, canvasTex, redraw, smooth, lerp, wp } from '../engine/lib.js';
import { buildPark } from './ep17.js';

// ---------- the poster ----------
const posterDraw = (blank = false) => (c, w, h) => {
  c.fillStyle = '#c9c2b2'; c.fillRect(0, 0, w, h);
  c.fillStyle = '#c8202a'; c.fillRect(0, 0, w, 150); c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = '900 104px Inter'; c.fillText('MISSING', w / 2, 112);
  // photo
  c.fillStyle = blank ? '#e4e2dc' : '#7a9ab0'; c.fillRect(110, 180, w - 220, 330); c.strokeStyle = '#222'; c.lineWidth = 4; c.strokeRect(110, 180, w - 220, 330);
  if (!blank) {
    c.fillStyle = '#3f7a4a'; c.fillRect(170, 410, w - 340, 100);
    c.fillStyle = '#e8bc98'; c.fillRect(200, 240, w - 400, 160);
    c.fillStyle = '#8a3a1e'; c.fillRect(192, 226, w - 384, 40); c.fillRect(w / 2 - 34, 196, 68, 40);
    c.fillStyle = '#1a1a1a'; c.fillRect(232, 300, 22, 26); c.fillRect(w - 254, 300, 22, 26); c.fillRect(w / 2 - 30, 360, 60, 8);
  }
  c.fillStyle = '#1a1a1a'; c.font = '900 58px Inter'; c.fillText('TESS ARDEN', w / 2, 590);
  c.font = '700 28px Inter'; c.fillText('AGE 29  ·  5\'6"  ·  RED HAIR', w / 2, 640); c.fillText('WEARING A GREEN COAT', w / 2, 680);
  c.fillStyle = '#c8202a'; c.font = '800 30px Inter'; c.fillText('LAST SEEN: LARCH PARK', w / 2, 745); c.fillText('BY THE FOUNTAIN', w / 2, 782);
  c.fillStyle = '#1a1a1a'; c.font = '900 40px Inter'; c.fillText('DEC 18, 2023', w / 2, 850);
  c.font = '700 26px Inter'; c.fillText('ANY INFORMATION: 555-0164', w / 2, 905);
};
function buildInsert() {
  const g = new THREE.Group(); const t = canvasTex(540, 960, posterDraw(false)); g.userData.tex = t;
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(.9, 1.6), new THREE.MeshBasicMaterial({ map: t })); scr.position.set(0, 100, 0); g.add(scr);
  g.add(new THREE.AmbientLight('#ffffff', 1)); return g;
}
const ins = blank => S => { const U = S.set.userData; if (U.blank !== blank) { U.blank = blank; redraw(U.tex, posterDraw(blank)); } };
const INS = { p: [0, 100, 1.75], p2: [0, 99.97, 1.55], l: [0, 100, 0], l2: [0, 99.97, 0], fov: 56, ap: .0005 };
const ZOOM = (x, y) => ({ p: [x, 100 + y, .95], p2: [x, 100 + y, .8], l: [x, 100 + y, 0], fov: 56, ap: .0005 });

const ep = {
  key: 'ep36', brand: 'GLITCH FILES', tag: 'GLITCH FILES · EP 36', title: 'LAST SEEN', tint: [1.0, 1.0, 1.02],
  speakers: {
    tess: { name: 'TESS', role: 'NARRATION', hi: '#8fe09a' },
    hank: { name: 'GROUNDSKEEPER', role: 'LARCH PARK', hi: '#ffc070', color: '#ffc070' },
  },
  init(E) {
    E.sets.park = buildPark(); E.sets.insert = buildInsert();
    const C = E.cast;
    C.tess = new Char({ name: 'tess', skin: '#e8bc98', hair: '#8a3a1e', hairStyle: 'bun', top: '#3f7a4a', coat: '#356a40', pants: '#2e3340', shoes: '#4a3020', blush: true });
    C.hank = new Char({ name: 'hank', skin: '#b07a56', hair: '#3a3a3a', hairStyle: 'cap', cap: '#2a4a2a', top: '#e07a20', pants: '#4a4a40', beard: '#6a6a6a' });
    const P = E.props, park = E.sets.park;
    P.tex = canvasTex(270, 480, posterDraw(false));
    const pm = new THREE.MeshStandardMaterial({ map: P.tex, roughness: .8, side: THREE.DoubleSide });
    P.posters = [];
    for (const [x, z, ry] of [[4.6, 1.33, Math.PI], [-4.6, 1.33, Math.PI], [0, -4.73, 0]]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(.42, .75), pm); m.position.set(x, 1.55, z); m.rotation.y = ry; park.add(m); P.posters.push(m); }
    P.blankTex = canvasTex(270, 480, posterDraw(true));
    P.held = new THREE.Mesh(new THREE.PlaneGeometry(.3, .53), new THREE.MeshStandardMaterial({ map: P.tex, roughness: .8, side: THREE.DoubleSide })); E.scene.add(P.held);
    P.rake = new THREE.Group(); P.rake.add(box(.03, 1.6, .03, '#8a6a42', 0, .8, 0)); P.rake.add(box(.45, .04, .06, '#555', 0, 0, 0)); E.scene.add(P.rake);
  },
};

// ---------- staging ----------
const READ = { x: 4.6, z: .45, ry: 0 };
const world = (S, o = {}) => {
  const P = S.p;
  P.posters[0].visible = !o.torn;
  P.held.visible = !!o.held;
  if (o.held) { const t = S.c.tess; if (P.held.parent !== t.handR) t.hold(P.held); P.held.position.set(-.05, -.05, .18); P.held.rotation.set(-.4, Math.PI, 0); P.held.material.map = o.blank ? P.blankTex : P.tex; }
  if (o.hank) { const h = o.hank; S.c.hank.pose({ x: 6.3, z: -.6, ry: -1.02, t: S.t, expr: 'neutral', armR: [-.5, -.1], ...h }); P.rake.visible = true; const v = wp(S.c.hank.handR); P.rake.position.set(v[0], 0, v[2]); P.rake.rotation.set(0, 0, .12); }
  else { S.c.hank.pose({ visible: false }); P.rake.visible = false; }
};
const tess = (S, o = {}) => S.c.tess.pose({ ...READ, t: S.t, expr: 'neutral', head: [0, .05], ...o });
const WIDE = { p: [-1.5, 2.5, -7.5], p2: [-.8, 2.3, -6.8], l: [3, 1.2, .2], fov: 50, ap: .0008, focus: 7 };
const SHOULDER = { p: [3.5, 1.85, -.6], p2: [3.6, 1.83, -.45], l: [4.6, 1.5, 1.35], fov: 46, ap: .003, focus: 2.4 };
const TFACE = { p: [5.6, 1.75, 2.6], p2: [5.5, 1.75, 2.45], l: S => wp(S.c.tess.head, 0, .15, 0), fov: 44, ap: .004, focus: 2.4 };
const HFACE = { p: [4.6, 1.85, .95], p2: [4.75, 1.85, .8], l: S => wp(S.c.hank.head, 0, .15, 0), fov: 44, ap: .004, focus: 2.6 };

ep.beats = [
  { spk: 'tess', text: 'I cut through Larch Park every day on my lunch break. Same path. Same fountain. Same lamp posts.', flag: 'FRIDAY · 12:15 PM', hold: .2,
    shots: [
      { set: 'park', w: 1.3, amb: 'road', act: (S, u) => { world(S); tess(S, { x: lerp(-3, 2.2, u), z: -.3, ry: Math.PI / 2, walk: S.t, expr: 'happy' }); }, cam: WIDE, fx: { fadeIn: .6 }, sfx: [[.2, 'step', .2], [.5, 'step', .2], [.8, 'step', .2]] },
      { set: 'park', w: 1, act: (S, u) => { world(S); tess(S, { x: lerp(2.2, 3.6, u), z: -.3, ry: Math.PI / 2, walk: S.t, expr: 'neutral', head: [.5, 0] }); }, cam: { p: [6.5, 1.7, -2.4], p2: [6.2, 1.7, -2.2], l: S => wp(S.c.tess.head, 0, -.3, 0), fov: 46, ap: .002, focus: 3 } },
    ] },
  { spk: 'tess', text: 'Last Friday, there were new posters taped to every one of them. The big red kind. Missing person.',
    shots: [
      { set: 'park', w: 1, act: (S) => { world(S); tess(S, { visible: false }); }, cam: { p: [2.4, 1.5, -1.6], p2: [2.7, 1.5, -1.4], l: [4.6, 1.5, 1.35], fov: 44, ap: .003, focus: 3 } },
      { set: 'park', w: 1, act: (S) => { world(S); tess(S, { visible: false }); }, cam: { p: [-3.6, 1.6, -.6], p2: [-3.8, 1.6, -.4], l: [-4.6, 1.5, 1.35], fov: 40, ap: .003, focus: 2 } },
    ] },
  { spk: 'tess', text: 'I stepped closer to read it. And the face on the poster... was mine.',
    shots: [
      { set: 'park', w: 1, act: (S, u) => { world(S); tess(S, { z: lerp(-.2, READ.z, smooth(u)), walk: u < .9 ? S.t : null }); }, cam: SHOULDER, sfx: [[.2, 'step', .2]] },
      { set: 'insert', w: 1.3, act: ins(false), cam: INS, fx: { glitch: [[.5, .3, .8]], hum: .5 }, sfx: [[.5, 'sting', .5]] },
    ] },
  { spk: 'tess', text: 'My name. My height. My green coat. Last seen in Larch Park, by the fountain.',
    shots: [
      { set: 'insert', w: 1, act: ins(false), cam: ZOOM(0, -.18), fx: { hum: .6 } },
      { set: 'park', w: 1, act: (S) => { world(S); tess(S, { expr: 'shocked', head: [0, -.05] }); }, cam: TFACE, fx: { hum: .7 } },
    ] },
  { spk: 'tess', text: 'I figured it was a sick joke. Somebody from work. So I tore it down, to take it with me.',
    shots: [
      { set: 'park', w: 1, act: (S, u) => { const k = u > .6; world(S, { torn: k, held: k }); tess(S, { expr: 'suspicious', armR: k ? [-1.2, -.2] : [-2.3, -.1] }); }, cam: SHOULDER, sfx: [[.6, 'paper', .7]] },
    ] },
  { spk: 'tess', text: 'Then I saw the date at the bottom. December eighteenth... twenty twenty-three. Three years ago. Today.', hold: .3,
    shots: [
      { set: 'insert', w: 1.2, act: ins(false), cam: ZOOM(0, -.62), fx: { hum: .9 }, sfx: [[.2, 'drone', .4]] },
      { set: 'park', w: 1, act: (S) => { world(S, { torn: true, held: true }); tess(S, { expr: 'scared', armR: [-1.2, -.2], head: [0, .35] }); }, cam: TFACE },
    ] },
  { spk: 'tess', text: 'Behind me, someone dropped a rake.',
    shots: [{ set: 'park', w: 1, act: (S, u) => { world(S, { torn: true, held: true, hank: { expr: 'shocked', armR: u > .3 ? [-.2, -.1] : [-.5, -.1] } }); if (u > .3) S.p.rake.rotation.set(0, 0, lerp(.12, 1.5, smooth((u - .3) * 3))); tess(S, { expr: 'scared', armR: [-1.2, -.2], ry: lerp(0, 2.12, smooth(u)) }); }, cam: { p: [3.0, 1.7, -3.4], p2: [3.2, 1.7, -3.2], l: [5.4, 1.3, 0], fov: 50, ap: .002, focus: 2.8 }, sfx: [[.35, 'hit', .5]] }] },
  { spk: 'hank', text: "Miss? You... you look just like her. They called off the search three years ago.",
    shots: [{ set: 'park', w: 1, act: (S) => { world(S, { torn: true, held: true, hank: { expr: 'worried' } }); S.p.rake.rotation.set(0, 0, 1.5); tess(S, { visible: false }); }, cam: HFACE, fx: { hum: 1.0 } }] },
  { spk: 'hank', text: 'All they ever found was her coat. By the fountain. Green, like yours.', hold: .3,
    shots: [
      { set: 'park', w: 1, act: (S) => { world(S, { torn: true, held: true, hank: { expr: 'scared', armR: [-1.0, .3] } }); S.p.rake.rotation.set(0, 0, 1.5); tess(S, { ry: 2.12, expr: 'shocked', armR: [-1.2, -.2] }); }, cam: { p: [3.2, 1.9, -3.9], p2: [3.35, 1.88, -3.7], l: [5.45, 1.35, -.08], fov: 54, ap: .002, focus: 3 }, fx: { hum: 1.1 } },
    ] },
  { spk: 'tess', text: 'I looked down at the poster in my hand. The photo was gone. Just an empty white square, where my face had been.', hold: 1.2, tail: .6,
    shots: [
      { set: 'insert', w: 2, act: ins(true), cam: INS, fx: { glitch: [[1.0, .35, 1.0]] }, sfx: [[1.0, 'hit', .8], [1.0, 'sting', .6]] },
    ] },
];
ep.end = { l1: 'A SICK JOKE...', l3: 'OR A WARNING?', cta: 'Follow for Part 2 ↓', dur: 4.0 };
ep.upload = {
  title: "I found MISSING posters in the park… with MY face on them 😨 #shorts",
  description: "Same park, same lunch break, every day. Then one day every lamp post had a missing person poster, and the face on it was mine.\nMy name, my coat, last seen by the fountain. The date at the bottom was three years ago today.\nThen the groundskeeper saw me, and told me what they found. Part 2 coming.\n\n#r-shortz #glitchfiles #glitchinthematrix #creepy #scarystories #missing #storytime #unexplained #park #shorts",
  tags: 'r-shortz, glitchfiles, glitchinthematrix, creepy, scarystories, missing, storytime, unexplained, park, animation, shorts, fyp',
};
export default ep;
