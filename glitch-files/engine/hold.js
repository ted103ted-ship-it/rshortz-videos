// Holding and moving props without clipping (the ep65 baseline, shared).
// - The arm is solved once per key pose, and lift paths are built at init with every sample warm-started
//   from the previous one, so at render time the arm only eases along a fixed path: no per-frame re-solving, no shake.
// - The prop is placed FROM the hand: pushed out along the thumb side until no sample point of it is inside
//   the hand or forearm. It stays upright (liquids stay level), and a handle points away from the fist.
import * as THREE from 'three';
import { lerp, clamp } from './lib.js';

const _v = new THREE.Vector3();
const inBox = (p, inv, c, hx, hy, hz, m) => { _v.copy(p).applyMatrix4(inv); return Math.abs(_v.x - c[0]) < hx + m && Math.abs(_v.y - c[1]) < hy + m && Math.abs(_v.z - c[2]) < hz + m; };
export const lerp3 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
export const mixA = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));

// sample points of an upright cylinder (bottom centre P, radius r, height h, taper k0 at the base), plus an optional handle
export function cylPts(r, h, { k0 = 1, handle = false } = {}) {
  return (P, yaw) => {
    const c = Math.cos(yaw), s = Math.sin(yaw), pts = [];
    const W = (x, y, z) => new THREE.Vector3(P[0] + x * c + z * s, P[1] + y, P[2] - x * s + z * c);
    for (let i = 0; i < 20; i++) { const a = i / 20 * 2 * Math.PI; for (let j = 0; j <= 4; j++) { const y = h * j / 4, k = lerp(k0, 1, j / 4); pts.push(W(Math.cos(a) * r * k, y, Math.sin(a) * r * k)); } }
    if (handle) { const hr = h * .26; for (let i = 0; i <= 8; i++) { const a = -Math.PI / 2 + i / 8 * Math.PI; pts.push(W(r + .002 + Math.cos(a) * (hr + .008), h * .52 + Math.sin(a) * (hr + .008), 0)); } }
    return pts;
  };
}

// C: the character; hand 'R' | 'L'; r, h: prop radius and height; pts: cylPts(...);
// pose(head) -> the character's pose WITHOUT this arm (other arm included); level: keep the fist upright
export function holder({ C, hand = 'R', r, h, pts, pose, level = .05, N = 24 }) {
  const R = hand === 'R', key = R ? 'armR' : 'armL', side = R ? 1 : -1;
  const fore = () => (R ? C.armR : C.armL).userData.fore, H = () => (R ? C.handR : C.handL);
  const H0 = { ...pose([0, .3]) };
  const place = () => {
    C.root.updateMatrixWorld(true);
    const inv = fore().matrixWorld.clone().invert();
    const A = new THREE.Vector3(0, .04, .02); H().localToWorld(A);
    const X = new THREE.Vector3(side, 0, 0).transformDirection(H().matrixWorld); X.y = 0; X.normalize();   // thumb side, toward the body's centre line
    const yaw = Math.atan2(-X.z, X.x);
    const at = d => [A.x + X.x * d, A.y - h / 2, A.z + X.z * d];
    const hit = d => pts(at(d), yaw).some(p => inBox(p, inv, [0, -.3, 0], .085, .07, .095, .004) || inBox(p, inv, [0, -.12, 0], .09, .13, .105, .004));
    let lo = r * .5, hi = r + .25;
    for (let i = 0; i < 18; i++) { const mid = (lo + hi) / 2; if (hit(mid)) lo = mid; else hi = mid; }
    return { P: at(hi), yaw, d: hi };
  };
  const posed = (head, a) => C.pose({ ...pose(head), t: 0, [key]: a });
  // one solve whose prop (as PLACED) lands on the goal (bottom centre)
  const solve = (head, goal, start) => {
    let rr = r + .012, a = start, e = [0, 0, 0], tgt = [...goal];
    for (let it = 0; it < (start ? 4 : 8); it++) {
      posed(head, [-1, -.1 * side]);
      a = C.solveArm(hand, [tgt[0], tgt[1] + h / 2, tgt[2]], { level, point: [side * (.09 + rr), -.3, .06], start: start ? (a || start) : undefined, cont: .05 });
      posed(head, a);
      const hm = place(); e = [goal[0] - hm.P[0], goal[1] - hm.P[1], goal[2] - hm.P[2]];
      tgt = [tgt[0] + e[0], tgt[1] + e[1], tgt[2] + e[2]]; rr = Math.max(.02, hm.d - .09);
    }
    a = [...a]; a.err = Math.hypot(...e); return a;
  };
  // the prop moves on a straight line from goalA to goalB (goalB may be a function of the head pose)
  const path = (a0, goalA, goalB, pitchA = .3, pitchB = .3, yawA = 0, yawB = 0) => {
    const out = [a0]; let a = a0, worst = 0;
    for (let i = 1; i <= N; i++) { const k = i / N, head = [lerp(yawA, yawB, k), lerp(pitchA, pitchB, k)]; a = solve(head, typeof goalB === 'function' ? lerp3(goalA, goalB(head), k) : lerp3(goalA, goalB, k), a); worst = Math.max(worst, a.err); out.push(a); }
    out.worst = worst; return out;
  };
  const along = (p, k) => { const x = clamp(k) * N, i = Math.min(N - 1, Math.floor(x)); return p[i].map((v, j) => lerp(v, p[i + 1][j], x - i)); };
  // the grab pose for a prop resting at spot, plus the tiny correction so it meets the spot exactly
  const grab = (spot, head = [0, .3]) => { const a = solve(head, spot); posed(head, a); const g = place(); a.yaw = g.yaw; a.corr = [spot[0] - g.P[0], spot[1] - g.P[1], spot[2] - g.P[2]]; return a; };
  // put the prop where the hand holds it now (after the character is posed for the frame); w blends the grab correction in
  const set = (prop, corr, w = 0) => { const g = place(); prop.position.set(g.P[0] + corr[0] * w, g.P[1] + corr[1] * w, g.P[2] + corr[2] * w); prop.rotation.set(0, g.yaw, 0); return g; };
  return { solve, path, along, grab, set, place, N };
}

// a timeline of phases: [[u0, u1, fn(k)], ...] -> runs the phase u falls in with an eased k
export function phases(u, list, ease) {
  let n = list.findIndex(p => u < p[1]); if (n < 0) n = list.length - 1;
  const [a, b] = list[n], k = ease(clamp((u - a) / Math.max(1e-6, b - a)));
  return { n, k };
}

// A fingertip pinch from above, for small things (chess pieces, keys): the piece hangs just under the fist,
// upright, and is pushed down until no sample point of it is inside the hand or forearm.
export function pincher({ C, hand = 'R', r, h, pts, pose, down = .6, N = 20 }) {
  const R = hand === 'R', key = R ? 'armR' : 'armL', side = R ? 1 : -1;
  const fore = () => (R ? C.armR : C.armL).userData.fore;
  const TIP = [0, -.385, .02];
  const place = () => {
    C.root.updateMatrixWorld(true);
    const F = fore(), inv = F.matrixWorld.clone().invert();
    const T = new THREE.Vector3(...TIP); F.localToWorld(T);
    const at = d => [T.x, T.y - h - d, T.z];
    const hit = d => pts(at(d), 0).some(p => inBox(p, inv, [0, -.3, 0], .085, .07, .095, .003) || inBox(p, inv, [0, -.12, 0], .09, .13, .105, .003));
    let lo = 0, hi = .2;
    if (!hit(0)) return { P: at(0), yaw: 0, d: 0 };
    for (let i = 0; i < 16; i++) { const mid = (lo + hi) / 2; if (hit(mid)) lo = mid; else hi = mid; }
    return { P: at(hi), yaw: 0, d: hi };
  };
  const posed = (head, a) => C.pose({ ...pose(head), t: 0, [key]: a });
  const solve = (head, goal, start) => {
    let a = start, e = [0, 0, 0], tgt = [...goal];
    for (let it = 0; it < (start ? 7 : 8); it++) {
      posed(head, [-1, -.1 * side]);
      a = C.solveArm(hand, [tgt[0], tgt[1] + h, tgt[2]], { point: TIP, down, start: start ? (a || start) : undefined, cont: .05 });
      const ik = a.err; posed(head, a);
      var g = place(); e = [goal[0] - g.P[0], goal[1] - g.P[1], goal[2] - g.P[2]];
      tgt = [tgt[0] + e[0], tgt[1] + e[1], tgt[2] + e[2]]; var ikl = ik;
    }
    a = [...a]; a.err = Math.hypot(...e); a.ik = ikl; a.d = g.d; return a;
  };
  const path = (a0, goalA, goalB, head = [0, .5]) => {
    const out = [a0]; let a = a0, worst = 0;
    for (let i = 1; i <= N; i++) { a = solve(head, lerp3(goalA, goalB, i / N), a); worst = Math.max(worst, a.err); out.push(a); }
    out.worst = worst; return out;
  };
  const along = (p, k) => { const x = clamp(k) * N, i = Math.min(N - 1, Math.floor(x)); return p[i].map((v, j) => lerp(v, p[i + 1][j], x - i)); };
  const grab = (spot, head = [0, .5]) => { const a = solve(head, spot); posed(head, a); const g = place(); a.corr = [spot[0] - g.P[0], spot[1] - g.P[1], spot[2] - g.P[2]]; return a; };
  return { solve, path, along, grab, place, N };
}
