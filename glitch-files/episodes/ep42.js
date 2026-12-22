// GLITCH FILES · EP 42 — "Emergency Line"
// A "I called for help from a building that no longer exists" story of the kind r/Glitch_in_the_Matrix is known for, retold in our own words; names, building and details are ours.
import * as THREE from 'three';
import { Char, box, mat, canvasTex, smooth, lerp, seg, wp } from '../engine/lib.js';
import { buildElevator } from './ep24.js';

const ep = {
  key: 'ep42', brand: 'GLITCH FILES', tag: 'GLITCH FILES · EP 42', title: 'EMERGENCY LINE', tint: [.99, 1.0, 1.03],
  speakers: {
    wren: { name: 'WREN', role: 'NARRATION', hi: '#ffa0c0' },
    op: { name: 'SECURITY', role: 'EMERGENCY LINE', hi: '#9fe0a0', color: '#9fe0a0' },
  },
  init(E) {
    const el = buildElevator(); E.sets.elev = el; el.userData.setPanel(12);
    // emergency intercom on the right wall, above the button panel's side
    const icT = canvasTex(160, 256, (c, w, h) => {
      c.fillStyle = '#9aa2a8'; c.fillRect(0, 0, w, h); c.strokeStyle = '#5a6066'; c.lineWidth = 6; c.strokeRect(3, 3, w - 6, h - 6);
      c.fillStyle = '#2a2e32'; for (let y = 0; y < 6; y++) for (let x = 0; x < 5; x++) { c.beginPath(); c.arc(30 + x * 25, 34 + y * 18, 5, 0, 7); c.fill(); }
      c.fillStyle = '#d42a2a'; c.beginPath(); c.arc(w / 2, 180, 34, 0, 7); c.fill(); c.fillStyle = '#fff'; c.font = '900 22px Inter'; c.textAlign = 'center'; c.fillText('SOS', w / 2, 188);
      c.fillStyle = '#1a1d20'; c.font = '700 16px Inter'; c.fillText('EMERGENCY', w / 2, 238);
    });
    const ic = new THREE.Mesh(new THREE.PlaneGeometry(.2, .32), new THREE.MeshStandardMaterial({ map: icT, emissive: '#fff', emissiveMap: icT, emissiveIntensity: .3, metalness: .3, roughness: .5 }));
    ic.position.set(1.255, 1.5, .1); ic.rotation.y = -Math.PI / 2; el.add(ic);
    el.userData.sosLed = new THREE.Mesh(new THREE.SphereGeometry(.015, 8, 6), new THREE.MeshBasicMaterial({ color: '#40ff60' })); el.userData.sosLed.position.set(1.25, 1.63, .17); el.add(el.userData.sosLed);
    // a name plate by the doors
    const npT = canvasTex(256, 64, (c, w, h) => { c.fillStyle = '#c9a64a'; c.fillRect(0, 0, w, h); c.fillStyle = '#2a1a0a'; c.font = '800 26px Inter'; c.textAlign = 'center'; c.fillText('HARMON TOWER · CAR 2', w / 2, 42); });
    const np = new THREE.Mesh(new THREE.PlaneGeometry(.5, .125), new THREE.MeshStandardMaterial({ map: npT, metalness: .6, roughness: .35 })); np.position.set(-1.255, 2.1, .7); np.rotation.y = Math.PI / 2; el.add(np);
    const C = E.cast;
    C.wren = new Char({ name: 'wren', skin: '#e8c0a0', hair: '#6a3a20', hairStyle: 'long', top: '#6a2a3a', coat: '#2a2a3a', pants: '#2a2a30', shoes: '#1a1a1a' });
    C.shape = new Char({ name: 'shape', skin: '#2a1c1c', hair: '#060608', hairStyle: 'short', top: '#08080a', pants: '#08080a', shoes: '#08080a' });
    const red = el.userData.redL = new THREE.PointLight('#ff3020', 0, 7, 1.6); red.position.set(0, 2.8, 2.3); el.add(red);
    E.props.bag = box(.32, .26, .1, mat('#4a3020', { rough: .6 })); E.scene.add(E.props.bag);
  },
};

// ---------- staging ----------
const U = S => S.set.userData;
const IN = { x: -.2, z: -.6, ry: 0 };
const cab = (S, o = {}) => {
  const d = U(S); d.setDoors(o.doors ?? 0); d.setFloor(o.floor ?? 12); d.setOffice(o.office ?? 'closed');
  const fl = o.flicker ? (Math.sin(S.t * 23) + Math.sin(S.t * 7.3) > .6 ? .25 : 1) : 1;
  d.cabLight.intensity = (o.cabL ?? 2.2) * fl * 1.4; d.cabGlow.material.emissiveIntensity = 1.2 * (o.cabL ?? 2.2) / 2.2 * fl;
  d.redL.intensity = o.red ? 14 * o.red : 0; S.c.shape.pose(o.red ? { x: 0, z: 3.6, ry: Math.PI, t: S.t, expr: 'blank', noBlink: true } : { visible: false });
  d.sosLed.material.color.set(o.sos && Math.sin(S.t * 8) > 0 ? '#ff3030' : '#40ff60');
};
const wren = (S, o = {}) => { const w = S.c.wren; w.pose({ ...IN, t: S.t, expr: 'neutral', ...o }); const b = S.p.bag; if (b.parent !== w.handL) w.hold(b, 'L'); b.position.set(0, -.18, 0); b.visible = o.visible !== false; };
const FACE = (dy = -.15) => ({ p: [.55, 1.95, .95], p2: [.5, 1.93, .88], l: S => wp(S.c.wren.head, 0, dy, 0), fov: 58, ap: .004 });
const CORNER = { p: [-1.0, 2.7, 1.0], p2: [-.95, 2.65, .95], l: [.2, 1.2, -.6], fov: 64, ap: .0015 };
const DISP = { p: [0, 2.55, .25], p2: [0, 2.6, .35], l: [0, 3.18, 1.25], fov: 32, ap: .002 };
const SOS = { p: [.55, 1.62, -.35], p2: [.62, 1.6, -.25], l: [1.26, 1.5, .1], fov: 40, ap: .004, focus: .8 };
const CALL = { x: .6, z: -.25, ry: .7, head: [.25, .05] };
const CFACE = { p: [1.18, 1.95, 1.18], p2: [1.15, 1.94, 1.15], l: S => wp(S.c.wren.head, 0, -.4, 0), fov: 74, ap: .004 };
const CORNER2 = { p: [-1.0, 2.7, 1.0], p2: [-.95, 2.65, .95], l: [.5, 1.25, -.25], fov: 64, ap: .0015 };

ep.beats = [
  { spk: 'wren', text: 'I work in an old office tower downtown. Twelfth floor. Last Thursday, I was the last one to leave.', flag: 'THURSDAY · 11:48 PM', hold: .2,
    shots: [
      { set: 'elev', w: 1.3, amb: 'station', act: (S, u) => { const k = smooth(seg(u, 0, .7)); cab(S, { doors: u < .78 ? 1 : 1 - smooth(seg(u, .78, 1)), office: 'night8' }); wren(S, { z: lerp(3.4, IN.z, k), ry: u < .72 ? Math.PI : lerp(Math.PI, Math.PI * 2, smooth(seg(u, .72, .95))), walk: u < .7 ? S.t : null }); }, cam: { p: [.7, 2.35, -1.1], p2: [.6, 2.3, -1.05], l: [0, 1.3, 3.0], fov: 60, ap: .0015 }, fx: { fadeIn: .6 }, sfx: [[.2, 'step', .2], [.4, 'step', .2], [.6, 'step', .2], [.8, 'doors', .4]] },
    ] },
  { spk: 'wren', text: 'Somewhere between nine and eight, the elevator lurched. Then it just stopped. And the lights went dim.', hold: .3,
    shots: [
      { set: 'elev', w: 1, act: (S, u) => { cab(S, { floor: u < .5 ? 9 : 8 }); wren(S, { expr: 'neutral', head: [0, -.25] }); }, cam: DISP },
      { set: 'elev', w: 1.2, act: (S, u) => { cab(S, { floor: 8, cabL: u > .3 ? .9 : 2.2, flicker: u > .3 }); wren(S, { expr: u > .3 ? 'worried' : 'neutral', head: [-.3 * smooth(seg(u, .3, .6)), .1] }); }, cam: CORNER, fx: { glitch: [[.3, .15, .4]] }, sfx: [[.3, 'brake', .5], [.3, 'hit', .4]] },
    ] },
  { spk: 'wren', text: 'I pressed the emergency button. It rang for a long, long time. Then, finally, a man picked up.', hold: .2,
    shots: [
      { set: 'elev', w: 1, act: (S, u) => { cab(S, { floor: 8, cabL: 1.5, sos: u > .3 }); wren(S, { ...CALL, armR: u > .25 ? [-1.5, -.1] : [-.3, 0], expr: 'worried' }); }, cam: SOS, sfx: [[.3, 'buzz', .5], [.6, 'buzz', .4]] },
      { set: 'elev', w: 1, act: (S) => { cab(S, { floor: 8, cabL: 1.5, sos: true }); wren(S, { ...CALL, expr: 'worried' }); }, cam: CFACE, fx: { hum: .3 } },
    ] },
  { spk: 'op', text: 'Building security. Go ahead.', hold: .3,
    shots: [
      { set: 'elev', w: 1, act: (S) => { cab(S, { floor: 8, cabL: 1.5, sos: true }); wren(S, { ...CALL, expr: 'neutral' }); }, cam: { p: [.15, 1.7, .55], p2: [.2, 1.68, .5], l: [1.26, 1.52, .1], fov: 46, ap: .004, focus: 1.1 } },
    ] },
  { spk: 'wren', text: "I told him I was stuck in car two, at Harmon Tower. Between the ninth floor and the eighth. He didn't say anything for a while.", hold: .2,
    shots: [
      { set: 'elev', w: 1, act: (S) => { cab(S, { floor: 8, cabL: 1.5, sos: true }); wren(S, { ...CALL, expr: 'neutral' }); }, cam: CFACE },
      { set: 'elev', w: 1, act: (S) => { cab(S, { floor: 8, cabL: 1.5, sos: true }); wren(S, { ...CALL, expr: 'suspicious' }); }, cam: { p: [-.3, 2.0, .85], p2: [-.35, 2.0, .8], l: [-1.255, 2.1, .7], fov: 34, ap: .002 } },
    ] },
  { spk: 'op', text: "Ma'am, Harmon Tower was demolished in two thousand nine. It's a parking lot now.", hold: .6,
    shots: [
      { set: 'elev', w: 1, act: (S) => { cab(S, { floor: 8, cabL: 1.5, sos: true }); wren(S, { ...CALL, expr: 'shocked', noBlink: true }); }, cam: CFACE, fx: { hum: .7, glitch: [[.55, .2, .6]] }, sfx: [[.55, 'sting', .4]] },
    ] },
  { spk: 'wren', text: 'I laughed. I told him to check his cameras. I could hear him typing. Then he said, very quietly...', hold: .2,
    shots: [
      { set: 'elev', w: 1, act: (S) => { cab(S, { floor: 8, cabL: 1.5, sos: true }); wren(S, { ...CALL, expr: 'worried' }); }, cam: CORNER2, fx: { hum: .6 }, sfx: [[.4, 'tick', .25], [.5, 'tick', .25], [.6, 'tick', .25]] },
    ] },
  { spk: 'op', text: "I'm looking at the lot right now. There's nothing there. Where are you, really?", hold: .6,
    shots: [
      { set: 'elev', w: 1, act: (S) => { cab(S, { floor: 8, cabL: 1.5, sos: true }); wren(S, { ...CALL, expr: 'scared', noBlink: true }); }, cam: { p: [.15, 1.7, .55], p2: [.1, 1.72, .45], l: [1.26, 1.52, .1], fov: 40, ap: .004, focus: 1.1 }, fx: { hum: .9 } },
    ] },
  { spk: 'wren', text: 'Then the elevator started moving again. Down. Past eight. Past the lobby. And the numbers just kept going.', hold: .3,
    shots: [
      { set: 'elev', w: 1, act: (S, u) => { cab(S, { floor: u < .4 ? 8 : u < .7 ? 'L' : 'B1', cabL: 1.4 }); wren(S, { ...IN, head: [0, -.3], expr: 'scared' }); }, cam: CORNER, sfx: [[.05, 'drone', .4]] },
      { set: 'elev', w: 1.1, act: (S, u) => { const f = ['B2', 'B3', 'B5', 'B8', 'B13', 'B21', 'B34'][Math.min(6, Math.floor(u * 7))]; cab(S, { floor: f, cabL: 1.4 }); wren(S, { ...IN, head: [0, -.3], expr: 'scared' }); }, cam: DISP, fx: { hum: 1.0 }, sfx: [[.15, 'tick', .3], [.3, 'tick', .3], [.45, 'tick', .3], [.6, 'tick', .3], [.75, 'tick', .3]] },
    ] },
  { spk: 'wren', text: 'When it finally stopped, the doors opened. And someone out there was already saying my name.', hold: 1.5, tail: .6,
    shots: [
      { set: 'elev', w: 1, act: (S) => { cab(S, { floor: 'B??', cabL: 1.4 }); wren(S, { ...IN, expr: 'scared', noBlink: true }); }, cam: FACE(-.1), sfx: [[.2, 'bell', .4]] },
      { set: 'elev', w: 1.3, act: (S, u) => { cab(S, { floor: 'B??', cabL: 1.4 * (1 - .3 * u), doors: smooth(seg(u, .05, .45)), red: smooth(seg(u, .1, .6)) }); wren(S, { ...IN, expr: 'scared', noBlink: true }); }, cam: { p: [.95, 1.9, -1.15], p2: [.9, 1.88, -1.0], l: [-.1, 1.5, 3.5], fov: 56, ap: .0012 }, fx: { glitch: [[.6, .3, 1.0]] }, sfx: [[.05, 'doors', .5], [.6, 'hit', .8], [.6, 'sting', .6]] },
    ] },
];
ep.end = { l1: 'A WRONG NUMBER...', l3: 'OR A BUILDING THAT IS GONE?', cta: 'Follow for Part 2 ↓', dur: 4.0 };
ep.upload = {
  title: 'I called for help from an elevator… in a building that was torn down years ago 🛗 #shorts',
  description: "Working late, my elevator got stuck between floors, so I hit the emergency button.\nThe security guard told me the tower I was standing in was demolished in 2009 and is a parking lot now. He checked the cameras. Nothing there.\nThen the elevator started going down. Past the lobby. And it did not stop. Part 2 coming.\n\n#r-shortz #glitchfiles #glitchinthematrix #creepy #scarystories #elevator #storytime #unexplained #liminal #shorts",
  tags: 'r-shortz, glitchfiles, glitchinthematrix, creepy, scarystories, elevator, storytime, unexplained, liminal, animation, shorts, fyp',
};
export default ep;
