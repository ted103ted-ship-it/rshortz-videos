// GLITCH FILES · EP 30 — "Martin"
// A "I came back from lunch and my whole life at work belonged to someone else" story of the kind r/Glitch_in_the_Matrix is known for, retold in our own words; names, office and details are ours.
import * as THREE from 'three';
import { Char, box, cyl, mat, canvasTex, redraw, seg, smooth, lerp, wp } from '../engine/lib.js';
import { buildElevator } from './ep24.js';

// his desk: right-hand row at z=6, chair at x=2.0 facing +x, desk top y=1.0 spans x 2.55..3.35
function beachPhoto(c, w, h) { // him, a woman he's never met, and a dog, at a beach
  c.fillStyle = '#8ad0f0'; c.fillRect(0, 0, w, h); c.fillStyle = '#2a7ab0'; c.fillRect(0, h * .42, w, h * .16); c.fillStyle = '#f0deb0'; c.fillRect(0, h * .58, w, h);
  const fig = (x, skin, hair, top, s = 1) => { c.fillStyle = top; c.fillRect(x - 46 * s, h * .52, 92 * s, h * .4); c.fillStyle = skin; c.fillRect(x - 34 * s, h * .3, 68 * s, 64 * s); c.fillStyle = hair; c.fillRect(x - 36 * s, h * .28, 72 * s, 20 * s); c.fillStyle = '#111'; c.fillRect(x - 18 * s, h * .3 + 30 * s, 8, 8); c.fillRect(x + 10 * s, h * .3 + 30 * s, 8, 8); c.fillRect(x - 12 * s, h * .3 + 48 * s, 24 * s, 4); };
  fig(w * .36, '#c89070', '#1a1a1a', '#e08a3a'); fig(w * .62, '#f0d0b0', '#a0522d', '#4aa0a0', .95);
  c.fillStyle = '#c8a060'; c.fillRect(w * .76, h * .74, 90, 46); c.fillRect(w * .76 + 70, h * .68, 36, 34); c.fillStyle = '#111'; c.fillRect(w * .76 + 90, h * .7, 6, 6);
  c.fillStyle = 'rgba(255,255,255,.9)'; c.font = 'italic 700 30px Georgia'; c.fillText('M + E · Ocean Point', 20, h - 20);
}
function nameplate(c, w, h) { c.fillStyle = '#2a2a2e'; c.fillRect(0, 0, w, h); c.fillStyle = '#e8d8a0'; c.font = '800 54px Georgia'; c.textAlign = 'center'; c.fillText('MARTIN HALE', w / 2, h / 2 + 18); }
const loginScreen = (c, w, h) => { const g = c.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#1a3a6a'); g.addColorStop(1, '#0a1a3a'); c.fillStyle = g; c.fillRect(0, 0, w, h); c.fillStyle = '#d8a888'; c.beginPath(); c.arc(w / 2, h * .34, h * .12, 0, 7); c.fill(); c.fillStyle = '#fff'; c.font = `700 ${h * .09}px Inter`; c.textAlign = 'center'; c.fillText('Welcome back, Martin.', w / 2, h * .62); c.font = `500 ${h * .05}px Inter`; c.fillStyle = '#a8c0e8'; c.fillText('Last sign-in: 11 years ago today', w / 2, h * .74); };
function insertDraw(k) {
  return (c, w, h) => {
    c.fillStyle = '#101014'; c.fillRect(0, 0, w, h);
    if (k === 'photo') { c.fillStyle = '#3a2a1a'; c.fillRect(40, 200, w - 80, h - 400); c.save(); c.translate(70, 230); beachPhoto(c, w - 140, h - 460); c.restore(); }
    if (k === 'login') { c.save(); c.translate(20, 300); loginScreen(c, w - 40, (w - 40) * .62); c.restore(); }
    if (k === 'phone') {
      c.fillStyle = '#2a2c30'; c.fillRect(30, 260, w - 60, 420); c.fillStyle = '#9ac8a0'; c.fillRect(70, 300, w - 140, 220);
      c.fillStyle = '#1a2a1a'; c.font = '800 44px Inter'; c.textAlign = 'center'; c.fillText('INCOMING CALL', w / 2, 370); c.font = '900 84px Inter'; c.fillText('HOME', w / 2, 470);
      c.fillStyle = '#3a3c42'; for (let r = 0; r < 2; r++) for (let i = 0; i < 4; i++) c.fillRect(80 + i * 100, 560 + r * 56, 80, 40);
      c.fillStyle = '#e04040'; c.beginPath(); c.arc(w - 90, 310, 14, 0, 7); c.fill();
    }
  };
}
function buildInsert() {
  const g = new THREE.Group(), ud = g.userData;
  ud.tex = canvasTex(540, 960, insertDraw('photo')); ud.k = 'photo';
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(.9, 1.6), new THREE.MeshBasicMaterial({ map: ud.tex })); scr.position.set(0, 100, 0); g.add(scr);
  ud.show = k => { if (ud.k === k) return; ud.k = k; redraw(ud.tex, insertDraw(k)); };
  g.add(new THREE.AmbientLight('#ffffff', 1));
  return g;
}
const INSERT = { p: [0, 100, 1.75], p2: [0, 100, 1.5], l: [0, 100, 0], fov: 56, ap: .0005 };

const ep = {
  key: 'ep30', brand: 'GLITCH FILES', tag: 'GLITCH FILES · EP 30', title: 'MARTIN', tint: [1.0, 1.01, 1.03],
  speakers: {
    sam: { name: 'SAM', role: 'NARRATION', hi: '#9ae0c0' },
    dee: { name: 'DEE', role: 'NEXT CUBICLE', hi: '#ffcf5a', color: '#ffcf5a' },
    wife: { name: 'HOME', role: 'ON THE PHONE', hi: '#ff7a8a', color: '#ff7a8a' },
  },
  init(E) {
    const el = E.sets.office = buildElevator(), ud = el.userData;
    E.sets.insert = buildInsert();
    // his monitor gets its own screen
    const scr = ud.screens.find(s => { const p = new THREE.Vector3(); s.getWorldPosition(p); return p.x > 2 && Math.abs(p.z - 6) < .3; });
    ud.myTex = canvasTex(320, 200, (c, w, h) => { c.fillStyle = '#e8ecf0'; c.fillRect(0, 0, w, h); c.fillStyle = '#3a6ab0'; c.fillRect(0, 0, w, 22); c.fillStyle = '#9aa4b0'; for (let i = 0; i < 8; i++) c.fillRect(16, 36 + i * 18, 120 + (i * 53) % 150, 8); });
    ud.myScr = scr; scr.material = new THREE.MeshStandardMaterial({ map: ud.myTex, emissive: '#fff', emissiveMap: ud.myTex, emissiveIntensity: .9 });
    ud.setMine = k => { if (ud.mineK === k) return; ud.mineK = k; if (k === 'login') redraw(ud.myTex, loginScreen); };
    // the desk that isn't his: jacket, plant, framed photo, nameplate, desk phone
    const d = ud.martin = new THREE.Group(); el.add(d);
    d.add(box(.14, .78, .52, mat('#5a6a3a', { rough: .9 }), 1.67, .95, 6));
    d.add(cyl(.1, .16, mat('#b0603a'), 3.1, 1.08, 6.85, 12)); for (let i = 0; i < 5; i++) { const l = box(.06, .32, .12, mat('#3a8a4a'), 3.1 + Math.sin(i * 1.3) * .06, 1.3, 6.85 + Math.cos(i * 1.3) * .06); l.rotation.z = Math.sin(i * 2.1) * .4; d.add(l); }
    const fr = new THREE.Group(); fr.position.set(3.05, 1.17, 6.55); fr.rotation.y = -Math.PI / 2; fr.rotation.x = -.12; d.add(fr);
    fr.add(box(.34, .27, .03, mat('#3a2a1a'), 0, 0, -.016)); const pm = new THREE.Mesh(new THREE.PlaneGeometry(.3, .23), new THREE.MeshStandardMaterial({ map: canvasTex(400, 300, beachPhoto), roughness: .6 })); fr.add(pm);
    const np = new THREE.Mesh(new THREE.BoxGeometry(.05, .09, .36), [mat('#2a2a2e'), new THREE.MeshStandardMaterial({ map: canvasTex(400, 100, nameplate) }), mat('#2a2a2e'), mat('#2a2a2e'), mat('#2a2a2e'), mat('#2a2a2e')]); np.position.set(2.62, 1.05, 5.45); d.add(np);
    ud.deskPhone = new THREE.Group(); ud.deskPhone.position.set(2.85, 1.0, 5.3); d.add(ud.deskPhone);
    ud.deskPhone.add(box(.24, .06, .22, mat('#2a2c30'), 0, .03, 0)); ud.deskPhone.add(box(.06, .05, .2, mat('#1a1c20'), .08, .085, 0));
    ud.phoneLed = box(.05, .015, .08, mat('#9ac8a0', { emissive: '#9ac8a0', ei: 0 }), -.06, .065, 0); ud.deskPhone.add(ud.phoneLed);
    const C = E.cast;
    C.sam = new Char({ name: 'sam', skin: '#c89070', hair: '#1a1a1a', hairStyle: 'short', top: '#e8e8ec', pants: '#3a3a44', shoes: '#2a2a2a' });
    C.dee = new Char({ name: 'dee', skin: '#8a5a3a', hair: '#1a1210', hairStyle: 'curly', top: '#b04a6a', pants: '#2a2a3a', shoes: '#1a1a1a', glasses: true });
    const looks = [['#e0b090', '#6a4a2a', 'short', '#4a6a9a'], ['#f0d0b0', '#c09040', 'long', '#8a8a5a'], ['#b07a52', '#2a1a10', 'bun', '#5a7a5a']];
    looks.forEach(([skin, hair, hs, top], i) => { C['w' + i] = new Char({ name: 'w' + i, skin, hair, hairStyle: hs, top, pants: '#333840' }); });
  },
};

// ---------- staging ----------
const U = S => S.set.userData;
const OTHERS = [[-1, 3], [1, 9], [-1, 9]];
const office = (S, o = {}) => {
  const d = U(S); d.setDoors(0); d.setFloor(4); d.setPanel(4); d.setOffice('f13'); d.cabLight.intensity = 0;
  d.martin.visible = !!o.martin; d.setMine(o.martin ? 'login' : 'work');
  d.phoneLed.material.emissiveIntensity = o.ring ? (Math.sin(S.t * 18) > 0 ? 2 : .2) : 0;
  OTHERS.forEach(([s, z], i) => S.c['w' + i].pose({ x: s * 2.0, z, ry: s * Math.PI / 2, sit: true, seatH: .55, t: S.t + i * 1.7, armL: [-1.25 + Math.sin(S.t * 11 + i) * .05, .12], armR: [-1.25 + Math.sin(S.t * 13 + i * 2) * .05, -.12], head: [0, .05], expr: 'neutral' }));
  S.c.dee.pose({ visible: false });
};
const sam = (S, o = {}) => S.c.sam.pose({ x: 2.0, z: 6, ry: Math.PI / 2, sit: true, seatH: .55, t: S.t, armL: [-1.25, .12], armR: [-1.25, -.12], head: [0, .05], expr: 'neutral', ...o });
const dee = (S, o = {}) => S.c.dee.pose({ x: .55, z: 4.9, ry: .9, t: S.t, expr: 'happy', ...o });
const SAM_F = { p: [2.85, 2.25, 7.35], p2: [2.8, 2.22, 7.25], l: S => wp(S.c.sam.head, 0, -.25, 0), fov: 60, ap: .003 };   // across the corner of the desk onto him

ep.beats = [
  { spk: 'sam', text: "Three weeks ago, I started a new desk job. Fourth floor. Nobody there really knew me yet.", flag: 'THURSDAY · 1:05 PM', hold: .2,
    shots: [
      { set: 'office', w: 1.3, amb: 'station', act: (S) => { office(S); sam(S, { armL: [-1.25 + Math.sin(S.t * 12) * .05, .12], armR: [-1.25 + Math.sin(S.t * 14) * .05, -.12] }); }, cam: { p: [-1.6, 2.9, 2.0], p2: [-1.2, 2.8, 2.4], l: [2.2, 1.0, 6.5], fov: 50, ap: .0015 }, fx: { fadeIn: .5 } },
    ] },
  { spk: 'sam', text: "On Thursday, I came back from lunch, and my desk was different. Someone's jacket on my chair. A plant. A framed photo.",
    shots: [
      { set: 'office', w: 1.2, act: (S, u) => { const k = smooth(seg(u, .05, .7)); office(S, { martin: true }); sam(S, { sit: false, x: lerp(0, .8, k), z: lerp(2.4, 5.6, k), ry: lerp(0, 1.2, k), walk: u < .7 ? S.t : null, armL: null, armR: null, expr: u > .7 ? 'suspicious' : 'neutral' }); }, cam: { p: [-1.1, 2.6, 8.7], p2: [-.95, 2.55, 8.5], l: [1.4, 1.3, 5.4], fov: 54, ap: .002 } },
      { set: 'office', w: 1, act: (S) => { office(S, { martin: true }); sam(S, { sit: false, x: .8, z: 5.6, ry: 1.2, armL: null, armR: null, expr: 'suspicious' }); }, cam: { p: [2.3, 1.6, 6.3], p2: [2.35, 1.55, 6.25], l: [3.0, 1.12, 6.7], fov: 50, ap: .005 }, fx: { hum: .5 } },
    ] },
  { spk: 'sam', text: "The photo was of me. Hugging a woman I'd never met, on a beach I've never been to.",
    shots: [
      { set: 'insert', w: 1.3, act: (S) => { S.set.userData.show('photo'); }, cam: INSERT, fx: { hum: .7 } },
      { set: 'office', w: 1, act: (S) => { office(S, { martin: true }); sam(S, { sit: false, x: .8, z: 5.6, ry: 1.2, armL: null, armR: null, expr: 'worried', noBlink: true }); }, cam: SAM_F },
    ] },
  { spk: 'sam', text: 'The nameplate said Martin Hale. My badge said Martin Hale. And when I sat down, my computer said, welcome back, Martin.',
    shots: [
      { set: 'office', w: 1, act: (S) => { office(S, { martin: true }); sam(S, { sit: false, x: .8, z: 5.6, ry: 1.2, armL: null, armR: null }); }, cam: { p: [1.75, 1.32, 5.45], p2: [1.85, 1.28, 5.45], l: [2.62, 1.05, 5.45], fov: 44, ap: .005 } },
      { set: 'office', w: 1, act: (S) => { office(S, { martin: true }); sam(S, { sit: false, x: .8, z: 5.6, ry: 1.2, armL: [-.6, .1], head: [0, .5], expr: 'worried' }); }, cam: SAM_F },
      { set: 'insert', w: 1.2, act: (S) => { S.set.userData.show('login'); }, cam: INSERT, fx: { glitch: [[.5, .12, .5]] } },
    ] },
  { spk: 'sam', text: 'I asked the woman in the next cubicle what kind of joke this was.',
    shots: [{ set: 'office', w: 1, act: (S) => { office(S, { martin: true }); sam(S, { head: [-1.0, 0], expr: 'worried' }); dee(S, { expr: 'neutral' }); }, cam: { p: [2.7, 2.9, 7.5], p2: [2.65, 2.85, 7.4], l: [1.2, 1.6, 5.3], fov: 54, ap: .002 } }] },
  { spk: 'dee', text: "You okay, Martin? You've been sitting at that desk for eleven years.",
    shots: [{ set: 'office', w: 1, act: (S) => { office(S, { martin: true }); sam(S, { head: [-1.0, 0], expr: 'worried' }); dee(S, { head: [0, .15], expr: 'happy' }); }, cam: { p: [2.6, 2.75, 7.0], p2: [2.55, 2.72, 6.9], l: S => wp(S.c.dee.head, 0, -.3, 0), fov: 50, ap: .003 } }] },
  { spk: 'sam', text: 'I told her my name was Sam. She laughed, like I was kidding. Then the phone on my desk rang. The screen said, Home.',
    shots: [
      { set: 'office', w: 1, act: (S) => { office(S, { martin: true }); sam(S, { head: [-1.0, 0], expr: 'scared' }); dee(S, { head: [0, .15 + Math.sin(S.t * 8) * .05], expr: 'happy' }); }, cam: SAM_F },
      { set: 'office', w: 1, act: (S) => { office(S, { martin: true, ring: true }); sam(S, { head: [.3, .5], expr: 'shocked' }); dee(S, { expr: 'neutral' }); }, cam: { p: [2.4, 1.4, 4.9], p2: [2.45, 1.37, 4.95], l: [2.85, 1.05, 5.3], fov: 46, ap: .005 }, sfx: [[0, 'buzz', .6], [.5, 'buzz', .6]] },
      { set: 'insert', w: 1, act: (S) => { S.set.userData.show('phone'); }, cam: INSERT, sfx: [[0, 'buzz', .6]] },
    ] },
  { spk: 'sam', text: 'I picked it up. It was the woman from the photo. And she was whispering.',
    shots: [{ set: 'office', w: 1, act: (S) => { office(S, { martin: true }); sam(S, { armL: [-2.7, -.35], head: [-.9, .1], expr: 'scared', noBlink: true }); dee(S, { expr: 'neutral' }); }, cam: SAM_F, fx: { hum: 1 } }] },
  { spk: 'wife', text: "Martin, please come home. That man is back in our kitchen. He keeps saying his name is Sam.", hold: 1.2, tail: .6,
    shots: [
      { set: 'office', w: 1, act: (S) => { office(S, { martin: true }); sam(S, { armL: [-2.7, -.35], head: [-.9, .1], expr: 'scared', noBlink: true }); dee(S, { expr: 'blank', noBlink: true, head: [0, .15] }); }, cam: { ...SAM_F, p: [2.75, 2.15, 7.05], fov: 54 }, fx: { hum: 1.3 } },
      { set: 'office', w: 1, act: (S) => { office(S, { martin: true }); sam(S, { armL: [-2.6, .5], head: [-1.0, 0], expr: 'shocked', noBlink: true }); dee(S, { expr: 'blank', noBlink: true, head: [0, .15] }); }, cam: { p: [2.6, 2.75, 7.0], p2: [2.57, 2.72, 6.92], l: S => wp(S.c.dee.head, 0, -.3, 0), fov: 46, ap: .003 }, fx: { hum: 1.5, glitch: [[1.1, .35, 1.0]] }, sfx: [[1.1, 'hit', .8], [1.1, 'sting', .6]] },
    ] },
];
ep.end = { l1: 'A MIX-UP...', l3: 'OR SOMEONE ELSE\'S LIFE?', cta: 'Follow for Part 2 ↓', dur: 3.6 };
ep.upload = {
  title: 'I came back from lunch and my desk belonged to "Martin"… then HOME called 📞 #shorts',
  description: "Three weeks into a new job, I came back from lunch to someone else's desk. 📞\nMy nameplate, my badge and my login all said Martin Hale. My coworker said I'd sat there for eleven years.\nThen the desk phone rang. The screen said HOME. Part 2 coming.\n\n#r-shortz #glitchfiles #glitchinthematrix #creepy #scarystories #office #identity #storytime #unexplained #shorts",
  tags: 'r-shortz, glitchfiles, glitchinthematrix, creepy, scarystories, office, identity, storytime, unexplained, animation, shorts, fyp',
};
export default ep;
