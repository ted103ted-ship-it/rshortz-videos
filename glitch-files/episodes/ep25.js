// GLITCH FILES · EP 25 — "Read Ahead"
// A "a random book was describing what I was doing, as I did it" story of the kind r/Glitch_in_the_Matrix is known for, retold in our own words; names and details are ours.
import * as THREE from 'three';
import { Char, box, cyl, mat, canvasTex, redraw, seg, smooth, lerp, wp } from '../engine/lib.js';
import { buildLibrary } from './ep14.js';

function wrap(c, text, x, y, maxW, lh) {
  const words = text.split(' '); let line = '';
  for (const w of words) { const t = line ? line + ' ' + w : w; if (c.measureText(t).width > maxW && line) { c.fillText(line, x, y); y += lh; line = w; } else line = t; }
  if (line) c.fillText(line, x, y); return y + lh;
}
const filler = (c, x, y0, y1, w, seed) => { c.fillStyle = 'rgba(60,50,40,.28)'; let s = seed; for (let y = y0; y < y1; y += 26) { s = (s * 9301 + 49297) % 233280; c.fillRect(x, y, w * (.72 + (s / 233280) * .28), 9); } };
const pageL = (c, w, h) => { c.fillStyle = '#efe6d0'; c.fillRect(0, 0, w, h); filler(c, 30, 40, h - 40, w - 60, 7); c.fillStyle = 'rgba(60,50,40,.5)'; c.font = '600 16px Georgia'; c.textAlign = 'center'; c.fillText('213', w / 2, h - 16); };
const pageR = (quote, blankAfter) => (c, w, h) => {
  c.fillStyle = '#efe6d0'; c.fillRect(0, 0, w, h);
  filler(c, 30, 40, 150, w - 60, 3);
  c.fillStyle = '#1e1812'; c.font = 'italic 700 30px Georgia'; c.textAlign = 'left';
  const yEnd = wrap(c, quote, 30, 196, w - 60, 38);
  if (!blankAfter) filler(c, 30, yEnd + 6, h - 50, w - 60, 11);
  c.fillStyle = 'rgba(60,50,40,.5)'; c.font = '600 16px Georgia'; c.textAlign = 'center'; c.fillText('214', w / 2, h - 16);
};
const Q = {
  sat: 'She sat down at the reading table, and opened it to the middle.',
  laugh: 'She laughed, and told herself it was a coincidence.',
  cold: 'Her hands went cold.',
  stamp: 'The librarian stamped three books, and did not look up.',
  last: 'She turned around, and saw the man who had been standing behind her the whole time.',
};

const ep = {
  key: 'ep25', brand: 'GLITCH FILES', tag: 'GLITCH FILES · EP 25', title: 'READ AHEAD', tint: [1.03, 1.0, .97],
  speakers: { mara: { name: 'MARA', role: 'NARRATION', hi: '#ffd08a' }, man: { name: '???', role: 'BEHIND HER', hi: '#ff7a8a', color: '#ff7a8a' } },
  init(E) {
    const lib = E.sets.lib = buildLibrary();
    // reading table + chair by the side bookcases, with its own warm light
    const wood = mat('#6b4628', { rough: .55 });
    lib.add(box(.95, .06, 1.7, mat('#4a3020', { rough: .35 }), -2.7, 1.0, .2)); for (const [x, z] of [[-3.1, -.55], [-2.3, -.55], [-3.1, .95], [-2.3, .95]]) lib.add(box(.07, 1.0, .07, wood, x, .5, z));
    lib.add(box(.55, .08, .55, wood, -1.95, .52, .2)); lib.add(box(.08, .75, .5, wood, -1.68, .92, .2)); for (const [x, z] of [[-2.18, -.02], [-1.72, -.02], [-2.18, .42], [-1.72, .42]]) lib.add(box(.05, .5, .05, wood, x, .25, z));
    const tl = new THREE.PointLight('#ffd8a0', 2.4, 5, 1.6); tl.position.set(-2.5, 2.4, .5); lib.add(tl);
    const C = E.cast;
    C.mara = new Char({ name: 'mara', skin: '#f0cfb4', hair: '#a8562a', hairStyle: 'ponytail', top: '#6a7a4a', pants: '#3a3a44', shoes: '#e8e0d8' });
    C.lib = new Char({ name: 'lib', skin: '#c99a74', hair: '#b8b4ac', hairStyle: 'bun', top: '#4a5a7a', pants: '#2e2a36', glasses: true });
    C.man = new Char({ name: 'man', skin: '#c8a888', hair: '#1e1e22', hairStyle: 'short', top: '#1a1a1e', coat: '#1a1a1e', pants: '#151518', shoes: '#101012' });
    const P = E.props;
    // the open book
    const book = P.book = new THREE.Group(); book.rotation.y = Math.PI / 2;
    book.add(box(.66, .03, .44, mat('#5a5e62', { rough: .6 }), 0, 0, 0));
    P.texL = canvasTex(300, 400, pageL); P.texR = canvasTex(300, 400, pageR(Q.sat)); P.quote = 'sat';
    for (const [x, t, rz] of [[-.155, P.texL, .04], [.155, P.texR, -.04]]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(.3, .4), new THREE.MeshStandardMaterial({ map: t, roughness: .9 })); m.rotation.set(-Math.PI / 2, 0, 0); m.position.set(x, .022, 0); m.rotation.y = rz; book.add(m); }
    E.scene.add(book);
    // the closed grey book (on the shelf / in her hand)
    P.closed = box(.06, .36, .26, mat('#5a5e62', { rough: .6 }), 0, 0, 0); E.scene.add(P.closed);
    // the librarian's stack + stamp
    P.stack = new THREE.Group(); [0, 1, 2].forEach(i => P.stack.add(box(.3, .05, .22, mat(['#7a3a2a', '#2a4a6a', '#5a6a3a'][i]), 0, i * .055, 0))); P.stack.position.set(.3, 1.14, -.9); E.scene.add(P.stack);
  },
};

// ---------- staging ----------
const SEAT = { x: -1.95, z: .2, ry: -Math.PI / 2, sit: true, seatH: .56 };
const BOOK = [-2.5, 1.04, .2];
const base = (S, o = {}) => {
  const P = S.p; P.book.visible = o.book ?? true; P.book.position.set(...BOOK); P.closed.visible = false; P.stack.visible = S.set === S.E.sets.lib;
  const q = o.q ?? 'sat'; if (P.quote !== q) { P.quote = q; redraw(P.texR, pageR(Q[q], q === 'last')); }
  S.c.lib.pose({ x: .6, z: -1.75, ry: 0, t: S.t, expr: 'neutral', head: [0, .45], armR: [-.7, -.1], armL: [-.6, .1], ...(o.lib || {}) });
  S.c.man.pose({ visible: !!o.man, x: -1.2, z: .8, ry: -Math.PI / 2 - .35, t: S.t, expr: 'blank', noBlink: true, head: [0, .35], ...(o.man || {}) });
};
const mara = (S, o = {}) => S.c.mara.pose({ ...SEAT, t: S.t, expr: 'neutral', armL: [-1.05, .15], armR: [-1.05, -.15], head: [0, .55], ...o });
const OTS = { p: [-1.35, 2.95, -.8], p2: [-1.45, 2.9, -.7], l: [-2.5, 1.05, .1], fov: 46, ap: .003 };          // over her right shoulder onto the book
const PAGE = { p: [-1.95, 1.75, .03], p2: [-2.0, 1.68, .03], l: [-2.55, 1.04, .03], fov: 44, ap: .008 };          // the right-hand page, readable
const FACE = { p: [-3.65, 1.9, 1.05], p2: [-3.6, 1.88, .95], l: S => wp(S.c.mara.head, 0, -.25, 0), fov: 60, ap: .004 };

ep.beats = [
  { spk: 'mara', text: 'On Saturday I was killing time at the library, so I grabbed a random novel off the shelf. Plain grey cover. No author.', flag: 'SATURDAY · 4:30 PM', hold: .2,
    shots: [
      { set: 'lib', w: 1.2, act: (S, u) => { base(S, { book: false }); const k = smooth(seg(u, 0, .6)); S.c.mara.pose({ x: lerp(-1.0, -3.45, k), z: lerp(2.4, 1.6, k), ry: u < .62 ? -2.2 : -Math.PI / 2, walk: u < .6 ? S.t : null, t: S.t, armR: u > .7 ? [-2.2, -.1] : undefined, head: [0, -.2], expr: 'neutral' }); }, cam: { p: [1.6, 2.6, 2.9], p2: [1.3, 2.5, 2.7], l: [-3.0, 1.4, .8], fov: 50, ap: .0012 }, fx: { fadeIn: .5 }, sfx: [[.3, 'step', .2], [.8, 'step', .2], [1.3, 'step', .2]] },
      { set: 'lib', w: 1, act: (S) => { base(S, { book: false }); S.c.mara.pose({ x: -3.45, z: 1.6, ry: -Math.PI / 2, t: S.t, armR: [-1.0, -.1], head: [0, .3], expr: 'suspicious' }); const b = S.p.closed; b.visible = true; b.position.copy(new THREE.Vector3(...wp(S.c.mara.handR, -.08, -.05, 0))); b.rotation.set(0, .3, .5); }, cam: { p: [-2.2, 2.0, 2.6], p2: [-2.3, 1.98, 2.45], l: S => wp(S.c.mara.head, -.2, -.35, 0), fov: 48, ap: .004 }, sfx: [[.3, 'paper', .4]] },
    ] },
  { spk: 'mara', text: 'I sat down at a reading table and opened it to the middle. The first line I read was this.',
    shots: [
      { set: 'lib', w: 1.1, act: (S) => { base(S); mara(S); }, cam: { p: [-.6, 2.4, 1.9], p2: [-.8, 2.35, 1.7], l: [-2.3, 1.2, .2], fov: 46, ap: .002 }, sfx: [[.4, 'paper', .5]] },
      { set: 'lib', w: 1, act: (S) => { base(S); mara(S); }, cam: OTS },
    ] },
  { spk: 'mara', text: 'She sat down at the reading table, and opened it to the middle.',
    shots: [{ set: 'lib', w: 1, act: (S) => { base(S); mara(S, { visible: false }); }, cam: PAGE, fx: { hum: .5 } }] },
  { spk: 'mara', text: 'I laughed. Coincidence, right? I kept reading. She laughed, and told herself it was a coincidence.',
    shots: [
      { set: 'lib', w: 1, act: (S) => { base(S, { q: 'laugh' }); mara(S, { expr: 'happy', head: [0, .5] }); }, cam: FACE },
      { set: 'lib', w: 1.2, act: (S) => { base(S, { q: 'laugh' }); mara(S, { visible: false }); }, cam: PAGE, fx: { hum: .6 } },
    ] },
  { spk: 'mara', text: 'My hands went cold. And the next line said... her hands went cold.',
    shots: [
      { set: 'lib', w: 1, act: (S) => { base(S, { q: 'cold' }); mara(S, { armL: [-1.1, .1], armR: [-1.1, -.1], expr: 'worried' }); }, cam: { p: [-3.3, 2.3, -1.0], p2: [-3.25, 2.25, -.9], l: [-2.1, 1.2, .2], fov: 54, ap: .004 } },
      { set: 'lib', w: 1, act: (S) => { base(S, { q: 'cold' }); mara(S, { visible: false }); }, cam: PAGE, fx: { hum: .8 } },
    ] },
  { spk: 'mara', text: 'I looked up. The librarian was at the front desk. The book said: the librarian stamped three books, and did not look up. She stamped three books. She never looked up.',
    shots: [
      { set: 'lib', w: 1, act: (S) => { base(S, { q: 'stamp' }); mara(S, { head: [.9, .05], expr: 'worried' }); }, cam: FACE },
      { set: 'lib', w: 1, act: (S) => { base(S, { q: 'stamp' }); mara(S, { visible: false,  head: [.9, .05] }); }, cam: PAGE },
      { set: 'lib', w: 1.6, act: (S, u) => { base(S, { q: 'stamp', lib: { armR: [-.7 - .35 * Math.max(0, Math.sin(S.lt * 5.2)), -.1] } }); mara(S, { head: [.9, .05], expr: 'scared' }); }, cam: { p: [-1.2, 2.2, .9], p2: [-1.0, 2.15, .6], l: [.6, 1.3, -1.4], fov: 40, ap: .002 }, sfx: [[.32, 'knock', .35], [1.53, 'knock', .35], [2.74, 'knock', .35]] },
    ] },
  { spk: 'mara', text: 'So I flipped ahead, to the last written page. After it, the rest of the book was blank.',
    shots: [
      { set: 'lib', w: 1, act: (S) => { base(S, { q: 'last' }); mara(S, { armR: [-1.2, -.3] }); }, cam: OTS, sfx: [[.3, 'paper', .6], [.7, 'paper', .5]] },
    ] },
  { spk: 'mara', text: 'The last line said: She turned around, and saw the man who had been standing behind her the whole time.',
    shots: [
      { set: 'lib', w: 1.4, act: (S) => { base(S, { q: 'last' }); mara(S, { visible: false }); }, cam: { p: [-1.95, 1.75, .03], p2: [-2.05, 1.55, .03], l: [-2.55, 1.04, .03], fov: 44, ap: .008 }, fx: { hum: 1 } },
      { set: 'lib', w: 1, act: (S) => { base(S, { q: 'last' }); mara(S, { head: [0, .1], expr: 'scared', noBlink: true }); }, cam: { p: [-3.65, 1.85, .7], p2: [-3.6, 1.84, .6], l: S => wp(S.c.mara.head, 0, -.2, 0), fov: 60, ap: .004 }, fx: { hum: 1 } },
    ] },
  { spk: 'mara', text: "I didn't turn around. But I could hear him breathing. Right behind my chair.",
    shots: [
      { set: 'lib', w: 1.2, act: (S) => { base(S, { q: 'last', man: {} }); mara(S, { head: [0, .1], expr: 'scared', noBlink: true }); }, cam: { p: [-3.7, 1.55, .3], p2: [-3.65, 1.55, .3], l: [-1.6, 1.95, .3], fov: 62, ap: .006 }, fx: { hum: 1.2 } },
      { set: 'lib', w: 1, act: (S) => { base(S, { q: 'last', man: {} }); mara(S, { head: [.15, .1], expr: 'scared', noBlink: true }); }, cam: { p: [-1.5, 2.3, -2.4], p2: [-1.55, 2.28, -2.25], l: [-1.6, 1.5, .3], fov: 50, ap: .004 }, fx: { hum: 1.3 } },
    ] },
  { spk: 'mara', text: 'So I closed the book. And a quiet voice, right behind my ear, said...',
    shots: [{ set: 'lib', w: 1, act: (S, u) => { base(S, { q: 'last', book: u < .3, man: { head: [0, .45] } }); mara(S, { head: [0, .1], expr: 'scared', noBlink: true }); if (u >= .3) { const b = S.p.closed; b.visible = true; b.position.set(-2.5, 1.06, .2); b.rotation.set(0, 0, Math.PI / 2); } }, cam: { p: [-3.7, 1.55, .3], p2: [-3.6, 1.56, .3], l: [-1.6, 1.95, .3], fov: 60, ap: .006 }, fx: { hum: 1.4 }, sfx: [[.3, 'knock', .4]] }] },
  { spk: 'man', text: 'You skipped ahead.',
    shots: [{ set: 'lib', w: 1, act: (S) => { base(S, { q: 'last', book: false, man: { head: [0, .5], lean: .25 } }); const b = S.p.closed; b.visible = true; b.position.set(-2.5, 1.06, .2); b.rotation.set(0, 0, Math.PI / 2); mara(S, { head: [0, .05], expr: 'shocked', noBlink: true }); }, cam: { p: [-3.7, 1.6, .25], p2: [-3.3, 1.65, .25], l: [-1.6, 2.0, .3], fov: 58, ap: .006 }, fx: { hum: 1.6, glitch: [[1.1, .35, 1.0]] }, sfx: [[1.1, 'sting', .6]] }] },
];
ep.end = { l1: 'A STRANGE BOOK...', l3: 'OR SOMEONE WRITING ME?', cta: 'Follow for Part 2 ↓', dur: 3.6 };
ep.upload = {
  title: 'I opened a random library book… and it was describing exactly what I was doing 📖 #shorts',
  description: "Plain grey cover, no author. I opened it to the middle and read: \"She sat down at the reading table, and opened it to the middle.\" 📖\nEvery line I read was happening as I read it. So I skipped to the last written page.\nIt said a man had been standing behind me the whole time... Part 2 coming.\n\n#r-shortz #glitchfiles #glitchinthematrix #creepy #scarystories #library #books #storytime #unexplained #animation #shorts #fyp",
  tags: 'r-shortz, glitchfiles, glitchinthematrix, creepy, scarystories, library, books, storytime, unexplained, animation, shorts, fyp',
};
export default ep;
