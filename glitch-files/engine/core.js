// Renderer, post-processing, timeline, captions/overlay and the frame API driven by tools/render.mjs
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { clamp, lerp, lerp3, smooth, easeInOut, easeOut, wob, rrect } from './lib.js';

const Q = new URLSearchParams(location.search);
const SCALE = parseFloat(Q.get('scale') || '1');
export const W = Math.round(1080 * SCALE), H = Math.round(1920 * SCALE), FPS = parseFloat(Q.get('fps') || '30');
const U = SCALE; // overlay unit scale (design at 1080x1920)

const GradeShader = {
  uniforms: { tDiffuse: { value: null }, time: { value: 0 }, glitch: { value: 0 }, vig: { value: .55 }, grain: { value: .035 }, aberr: { value: .0018 }, fade: { value: 0 }, flash: { value: 0 }, tint: { value: new THREE.Vector3(1, 1, 1) }, lines: { value: H } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
  fragmentShader: `
  uniform sampler2D tDiffuse; uniform float time,glitch,vig,grain,aberr,fade,flash,lines; uniform vec3 tint; varying vec2 vUv;
  float h(float n){return fract(sin(n)*43758.5453);}
  void main(){
    vec2 uv=vUv; float g=glitch; float ft=floor(time*24.);
    if(g>0.){
      float rows=mix(10.,46.,h(ft*1.7));
      float row=floor(uv.y*rows);
      float r=h(row*1.31+ft*13.7);
      if(r<g*.55) uv.x+=(h(row*3.1+ft)-.5)*.18*g;
      uv.y+= (h(ft*5.3)-.5)*.02*g;
    }
    float ab=aberr+g*.014; vec2 d=uv-.5;
    vec3 c=vec3(texture2D(tDiffuse,uv+d*ab+vec2(g*.006,0.)).r, texture2D(tDiffuse,uv).g, texture2D(tDiffuse,uv-d*ab-vec2(g*.006,0.)).b);
    if(g>0.){ vec2 b=floor(uv*vec2(7.,18.)); float k=h(b.x*7.1+b.y*13.3+ft); if(k<g*.07) c=c.gbr; else if(k<g*.1) c=vec3(1.)-c; }
    c*=tint;
    c*=1.-(.035+.12*g)*(.5+.5*sin(uv.y*lines*1.57));
    float v=smoothstep(1.05,.28,length(d*vec2(1.,.82))); c*=mix(1.,v,vig);
    c+=(h(uv.x*917.3+uv.y*331.7+fract(time)*61.)-.5)*grain;
    c=mix(c,vec3(1.),flash); c*=1.-fade;
    gl_FragColor=vec4(c,1.);
  }`,
};

export class Engine {
  constructor() {
    const r = this.renderer = new THREE.WebGLRenderer({ antialias: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' });
    r.setPixelRatio(1); r.setSize(W, H);
    r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap;
    r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 1.05;
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(35, W / H, .05, 200);
    this.composer = new EffectComposer(r);
    this.composer.addPass(new RenderPass(this.scene, this.camera));
    this.bokeh = new BokehPass(this.scene, this.camera, { focus: 4, aperture: .002, maxblur: .012 });
    this.composer.addPass(this.bokeh);
    this.bloom = new UnrealBloomPass(new THREE.Vector2(W / 2, H / 2), .55, .5, .82);
    this.composer.addPass(this.bloom);
    this.composer.addPass(new OutputPass());
    this.grade = new ShaderPass(GradeShader); this.composer.addPass(this.grade);
    this.out = document.createElement('canvas'); this.out.width = W; this.out.height = H; this.octx = this.out.getContext('2d');
    document.body.appendChild(this.out); this.out.style.width = '270px';
    this.sets = {}; this.cast = {}; this.props = {};
  }

  // ---------- timeline ----------
  load(ep, timings) {
    this.ep = ep; const T = [];
    ep.init(this);
    for (const s of Object.values(this.sets)) { s.visible = false; this.scene.add(s); }
    for (const c of Object.values(this.cast)) { c.root.visible = false; this.scene.add(c.root); }
    let cur = ep.leadIn ?? .25;
    ep.beats.forEach((b, i) => {
      const words = b.text.replace(/\s+/g, ' ').trim().split(' ');
      let wt;
      if (timings && timings[i]) { const off = timings[i].rel ? cur + (timings[i].pad ?? .05) : 0; wt = timings[i].words.map(w => ({ w: w.w, s: off + w.s, e: off + w.e })); b.audioStart = off; }
      else {
        wt = []; let t = cur;
        for (const w of words) {
          const letters = w.replace(/[^A-Za-z0-9]/g, '').length;
          const d = .11 + .052 * Math.max(letters, 1) + (/\d/.test(w) ? .25 : 0);
          wt.push({ w, s: t, e: t + d }); t += d;
          if (/(\.\.\.|…)$/.test(w)) t += .45; else if (/[.?!]["'”’]?$/.test(w)) t += .3; else if (/[,;:—–]$/.test(w)) t += .14;
          else t += .02;
        }
      }
      const speechEnd = wt[wt.length - 1].e;
      const start = cur, end = Math.max(speechEnd + (b.tail ?? .28), start + (b.min ?? 1.2)) + (b.hold ?? 0);
      b.start = start; b.end = end; b.words = wt;
      // shots
      const tw = b.shots.reduce((a, s) => a + (s.w ?? 1), 0); let sc = start;
      b.shots.forEach(s => { const d = (end - start) * (s.w ?? 1) / tw; T.push({ ...s, start: sc, dur: d, beat: b, beatIndex: i }); sc += d; });
      cur = end;
    });
    this.endStart = cur; this.endDur = ep.end ? (ep.end.dur ?? 3.4) : 0;
    this.duration = cur + this.endDur;
    this.shots = T;
    this.chunks = this.buildChunks();
    return { duration: this.duration, frames: Math.ceil(this.duration * FPS), fps: FPS, width: W, height: H };
  }
  buildChunks() {
    const out = [];
    this.ep.beats.forEach((b, bi) => {
      let cur = [];
      const flush = () => { if (cur.length) out.push({ beat: bi, words: cur, s: cur[0].s }); cur = []; };
      b.words.forEach((w, i) => {
        cur.push(w);
        const len = cur.map(x => x.w).join(' ').length;
        if (/[.?!,…:;—]["'”’]?$/.test(w.w) || cur.length >= 3 || len > 15) flush();
      });
      flush();
    });
    out.forEach((c, i) => { const nx = out[i + 1]; const lastE = c.words[c.words.length - 1].e; c.e = nx && nx.beat === c.beat ? nx.s : lastE + .35; if (nx && c.e > nx.s) c.e = nx.s; });
    return out;
  }
  meta() {
    const cues = [];
    this.shots.forEach(s => {
      (s.sfx || []).forEach(([t, name, vol]) => cues.push({ t: s.start + t, name, vol: vol ?? 1 }));
      (s.fx?.glitch || []).forEach(([t, d, a]) => cues.push({ t: s.start + t, name: 'glitch', dur: d, vol: Math.min(1, (a ?? 1)) }));
    });
    const amb = this.shots.filter(s => s.amb).map(s => ({ t0: s.start, t1: s.start + s.dur, name: s.amb }));
    const beats = this.ep.beats.map(b => ({ spk: b.spk, text: b.text, start: b.start, end: b.end, audioStart: b.audioStart ?? null, words: b.words }));
    return { duration: this.duration, endStart: this.endStart, cues, amb, beats, music: this.ep.music || {}, key: this.ep.key };
  }

  // ---------- per-frame ----------
  frame(i) {
    const t = i / FPS; this.t = t;
    let shot = this.shots.find(s => t >= s.start && t < s.start + s.dur);
    const inEnd = t >= this.endStart;
    if (!shot) shot = this.shots[this.shots.length - 1];
    const lt = inEnd ? shot.dur : t - shot.start, u = clamp(lt / shot.dur);
    for (const [k, s] of Object.entries(this.sets)) s.visible = k === shot.set;
    for (const c of Object.values(this.cast)) c.root.visible = false;
    const setObj = this.sets[shot.set];
    if (setObj?.userData.update) setObj.userData.update(t, this);
    const S = { E: this, c: this.cast, set: setObj, p: this.props, t, lt, u, dur: shot.dur };
    if (shot.act) shot.act(S, u, lt);
    // camera
    this.scene.updateMatrixWorld(true);
    const R = v => typeof v === 'function' ? v(S) : v;
    const cm0 = shot.cam; const cm = { ...cm0, p: R(cm0.p), p2: R(cm0.p2), l: R(cm0.l), l2: R(cm0.l2) }; const ef = { io: easeInOut, lin: x => x, out: easeOut, s: smooth }[cm.ease || 'io'];
    const k = ef(u);
    const p = cm.p2 ? lerp3(cm.p, cm.p2, k) : cm.p, l = cm.l2 ? lerp3(cm.l, cm.l2, k) : cm.l;
    const sh = (cm.shake ?? .35) * .02;
    this.camera.position.set(p[0] + wob(t, 1) * sh, p[1] + wob(t + 9, 1.1) * sh, p[2]);
    this.camera.lookAt(l[0] + wob(t + 3, .7) * sh * .6, l[1] + wob(t + 5, .8) * sh * .6, l[2]);
    if (cm.roll) this.camera.rotateZ(cm.roll * (cm.roll2 != null ? lerp(1, cm.roll2 / cm.roll, k) : 1));
    this.camera.fov = cm.fov2 ? lerp(cm.fov ?? 35, cm.fov2, k) : (cm.fov ?? 35); this.camera.updateProjectionMatrix();
    const focus = cm.focus ?? Math.hypot(p[0] - l[0], p[1] - l[1], p[2] - l[2]);
    this.bokeh.uniforms.focus.value = focus; this.bokeh.uniforms.aperture.value = (cm.ap ?? .0025) * (inEnd ? 4 : 1); this.bokeh.uniforms.maxblur.value = inEnd ? .02 : (cm.maxblur ?? .012);
    // fx
    const G = this.grade.uniforms; G.time.value = t;
    let gl = 0, fl = 0, fade = 0;
    (shot.fx?.glitch || []).forEach(([a, d, amt]) => { if (lt >= a && lt < a + d) gl = Math.max(gl, (amt ?? 1) * (1 - .4 * ((lt - a) / d))); });
    (shot.fx?.flash || []).forEach(([a, d]) => { if (lt >= a && lt < a + d) fl = Math.max(fl, 1 - (lt - a) / d); });
    if (shot.fx?.fadeIn) fade = Math.max(fade, 1 - clamp(lt / shot.fx.fadeIn));
    if (shot.fx?.fadeOut) fade = Math.max(fade, clamp((lt - (shot.dur - shot.fx.fadeOut)) / shot.fx.fadeOut));
    if (t < .2) fade = Math.max(fade, 1 - t / .2);
    if (inEnd) fade = Math.max(fade, .62 * clamp((t - this.endStart) / .5));
    G.glitch.value = gl + (shot.fx?.hum ?? 0) * (.5 + .5 * Math.sin(t * 7)) * .15; G.flash.value = fl; G.fade.value = fade;
    const tn = shot.fx?.tint || this.ep.tint || [1, 1, 1]; G.tint.value.set(tn[0], tn[1], tn[2]);
    this.composer.render();
    this.overlay(t, shot, inEnd);
    return this.out;
  }

  // ---------- overlay ----------
  overlay(t, shot, inEnd) {
    const c = this.octx, ep = this.ep;
    c.drawImage(this.renderer.domElement, 0, 0);
    c.save(); c.scale(U, U);
    // brand
    c.font = '800 25px Inter'; c.textBaseline = 'alphabetic'; c.textAlign = 'left';
    c.shadowColor = 'rgba(0,0,0,.65)'; c.shadowBlur = 6; c.fillStyle = 'rgba(255,255,255,.9)';
    c.fillText(`R-SHORTZ · ${ep.brand}`, 40, 76); c.shadowBlur = 0;
    if (Q.get('debug')) { c.fillStyle = '#ff0'; c.font = '800 40px Inter'; c.fillText(`b${shot.beatIndex} s${this.shots.indexOf(shot)} ${t.toFixed(1)}`, 40, 160); }
    if (inEnd) { this.endCard(c, t - this.endStart); c.restore(); return; }
    // episode tag chip at open
    const tagT = t - (ep.tagAt ?? .3);
    if (tagT > 0 && tagT < 3.2) this.chip(c, ep.tag, 380, clamp(tagT / .2) * clamp((3.2 - tagT) / .3), { glitch: tagT < .45 || (tagT > 1.6 && tagT < 1.72), color: '#9dff7a', border: '#9dff7a' });
    // beat flag
    const b = shot.beat;
    if (b.flag && !(tagT > 0 && tagT < 3.2)) { const ft = t - b.start; this.chip(c, b.flag, 380, clamp(ft / .2) * clamp((b.end - t) / .2), { color: '#ffffff', border: b.flagColor || '#8fa4ff' }); }
    // captions
    const ch = this.chunks.find(k => t >= k.s && t < k.e);
    if (ch) this.caption(c, ch, t);
    c.restore();
  }
  chip(c, text, y, a, o = {}) {
    if (a <= 0) return;
    c.save(); c.globalAlpha = a; c.font = '800 30px Inter'; c.textAlign = 'center'; c.textBaseline = 'middle';
    const w = c.measureText(text).width + 56, x = 540 - w / 2;
    let dx = 0; if (o.glitch) dx = (Math.random() - .5) * 22;
    rrect(c, x + dx, y - 27, w, 54, 12); c.fillStyle = 'rgba(14,14,26,.82)'; c.fill(); c.lineWidth = 3.5; c.strokeStyle = o.border || '#8fa4ff'; c.stroke();
    if (o.glitch) { c.fillStyle = 'rgba(255,40,80,.85)'; c.fillText(text, 540 + dx - 4, y + 2); c.fillStyle = 'rgba(40,220,255,.85)'; c.fillText(text, 540 + dx + 4, y + 2); }
    c.fillStyle = o.color || '#fff'; c.fillText(text, 540 + dx, y + 2);
    c.restore();
  }
  caption(c, ch, t) {
    const ep = this.ep, b = ep.beats[ch.beat], spk = ep.speakers[b.spk];
    const pop = easeOut((t - ch.s) / .09); const sc = .86 + .14 * pop;
    const Y = 1395;
    // speaker label
    c.save(); c.font = '800 21px Inter'; c.textAlign = 'center'; c.textBaseline = 'middle';
    const lab = `${spk.name} · ${spk.role}`; const lw = c.measureText(lab).width + 26;
    rrect(c, 540 - lw / 2, Y - 112, lw, 34, 8); c.fillStyle = 'rgba(16,16,30,.72)'; c.fill();
    c.fillStyle = spk.color || '#b9c4ff'; c.fillText(lab, 540, Y - 94); c.restore();
    // words
    c.save(); c.translate(540, Y); c.scale(sc, sc);
    c.font = '900 70px Inter'; c.textBaseline = 'middle'; c.lineJoin = 'round';
    const words = ch.words; const sp = 18;
    const ws = words.map(w => c.measureText(w.w).width);
    // wrap into lines of max 880px
    const lines = [[]]; let lw2 = 0;
    words.forEach((w, i) => { if (lw2 + ws[i] > 880 && lines[lines.length - 1].length) { lines.push([]); lw2 = 0; } lines[lines.length - 1].push(i); lw2 += ws[i] + sp; });
    lines.forEach((ln, li) => {
      const tw = ln.reduce((a, i) => a + ws[i], 0) + sp * (ln.length - 1); let x = -tw / 2; const y = (li - (lines.length - 1) / 2) * 84;
      ln.forEach(i => {
        const w = words[i]; const active = t >= w.s && t < (words[i + 1]?.s ?? ch.e);
        const spoken = t >= w.s;
        c.lineWidth = 14; c.strokeStyle = 'rgba(8,8,14,.95)'; c.strokeText(w.w, x, y);
        c.fillStyle = active ? (spk.hi || '#a9b8ff') : (spoken ? '#ffffff' : 'rgba(255,255,255,.92)');
        c.fillText(w.w, x, y); x += ws[i] + sp;
      });
    });
    c.restore();
  }
  endCard(c, et) {
    const e = this.ep.end; const a = k => clamp((et - k) / .25);
    c.textAlign = 'center'; c.textBaseline = 'middle';
    const line = (txt, y, col, size, k, gl) => {
      if (a(k) <= 0) return; c.save(); c.globalAlpha = a(k); c.font = `900 ${size}px Inter`;
      c.shadowColor = col; c.shadowBlur = 24;
      if (gl && ((et * 24) | 0) % 9 === 0) { c.fillStyle = 'rgba(255,40,80,.9)'; c.fillText(txt, 534, y); c.fillStyle = 'rgba(40,220,255,.9)'; c.fillText(txt, 546, y); }
      c.fillStyle = col; c.fillText(txt, 540, y); c.restore();
    };
    line(e.top || 'PART 1', 700, '#ffffff', 40, .1);
    line(e.l1, 840, '#9dff7a', 66, .35, true);
    line(e.l2 || '...OR', 950, '#ffffff', 50, .8);
    line(e.l2 ? e.l3 : e.l3.replace(/^OR\s+/, ''), 1060, '#ff5a6e', 66, 1.15, true); // the default '...OR' already says OR
    line(e.cta || 'Follow for Part 2 ↓', 1230, '#e8e8f0', 36, 1.6);
  }
}
