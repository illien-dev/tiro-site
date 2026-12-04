/**
 * The page's one animation engine, ported from the approved prototype (b4).
 * It owns the page clock, the dot field (#field), the particle layer (#fx), glyph sampling and
 * the single requestAnimationFrame loop. Components register their ticks and lifecycle hooks here,
 * so the hero, the before/after stage and the section titles all run on the same clock.
 *
 * The loop stops when the tab is hidden, when motion is reduced, and between frames when nothing
 * asks for one; each component also gates its own tick on being on screen.
 */
import type { Dict } from '../i18n/types';

export type Copy = Dict['client'];
export type OS = 'win' | 'mac' | 'other';

const D = document;
export const R = D.documentElement;
const W = window;

export const copy: Copy = JSON.parse(D.getElementById('tiro-copy')?.textContent || '{}') as Copy;
export const lang: 'en' | 'es' = R.lang === 'es' ? 'es' : 'en';

/* ---------- dev-only switches, for screenshot parity with the prototype ----------
   ?at=<ms>&ex=<0-2>   freeze the hero scene at a time in an example
   ?bat=<ms>&bex=<0-2> freeze the before/after stage
   ?still=1            render as with reduced motion
   #os=win|mac|other   force the download button's system */
interface Dev { at: number | null; ex: number; bat: number | null; bex: number; still: boolean; os: OS | null }
function parseDev(): Dev {
  const href = location.href;
  const num = (k: string) => { const m = new RegExp(`[?&#,]${k}=(\\d+)`).exec(href); return m ? +m[1]! : null; };
  const os = /[?&#,]os=(win|mac|other)/.exec(href);
  return { at: num('at'), ex: (num('ex') ?? 0) % 3, bat: num('bat'), bex: (num('bex') ?? 0) % 3, still: /[?&#,]still=1/.test(href), os: os ? (os[1] as OS) : null };
}
export const dev: Dev = import.meta.env.DEV ? parseDev() : { at: null, ex: 0, bat: null, bex: 0, still: false, os: null };

const RM = W.matchMedia('(prefers-reduced-motion: reduce)');

export const st = {
  clock: 0,
  paused: RM.matches || dev.still,
  /** a dev freeze-frame: the loop draws once and stops */
  frozen: false,
  visible: !D.hidden,
  sy: W.scrollY,
  vw: 0,
  vh: 0,
  dpr: 1,
  /** dot grid step */
  S: 16,
  r0: 1.2,
  dark: true,
  /** true once the display face is loaded and checked: titles may be rasterised from it */
  fontOK: false,
};

export const $ = <T extends Element = HTMLElement>(s: string, c: ParentNode = D) => c.querySelector<T>(s);
export const $$ = <T extends Element = HTMLElement>(s: string, c: ParentNode = D) => Array.from(c.querySelectorAll<T>(s));
export const cl = (p: number) => (p < 0 ? 0 : p > 1 ? 1 : p);
export const ease = (p: number) => (p >= 1 ? 1 : 1 - Math.pow(2, -10 * p));
export const easeC = (p: number) => 1 - Math.pow(1 - p, 3);
export function fmtClock(ms: number) { const s = Math.max(0, Math.floor(ms / 1000)); return '00:' + (s < 10 ? '0' : '') + s; }

/* ---------- hooks ---------- */
type Tick = (dt: number, running: boolean) => void;
const ticks: Tick[] = [];
const pauseHooks: ((p: boolean) => void)[] = [];
const resizeHooks: ((widthChanged: boolean) => void)[] = [];
const themeHooks: (() => void)[] = [];
const bootHooks: (() => void)[] = [];
let booted = false;
/** Runs every frame, after the page clock moved by dt (0 when not running). */
export const onFrame = (fn: Tick) => { ticks.push(fn); };
export const onPause = (fn: (p: boolean) => void) => { pauseHooks.push(fn); };
export const onResize = (fn: (widthChanged: boolean) => void) => { resizeHooks.push(fn); };
export const onTheme = (fn: () => void) => { themeHooks.push(fn); };
/** Runs once the fonts are ready (or after a timeout), when live motion may start. */
export const onBoot = (fn: () => void) => { if (booted) fn(); else bootHooks.push(fn); };

/* ---------- timers on the page clock ---------- */
let timers: { at: number; fn: () => void }[] = [];
export function after(ms: number, fn: () => void) { timers.push({ at: st.clock + ms, fn }); }
function runTimers() {
  for (let i = timers.length - 1; i >= 0; i--) { const t = timers[i]!; if (t.at <= st.clock) { timers.splice(i, 1); t.fn(); } }
}

/* ---------- canvas setup ---------- */
const field = D.getElementById('field') as HTMLCanvasElement | null;
const fx = D.getElementById('fx') as HTMLCanvasElement | null;
const fc = field?.getContext('2d') ?? null;
const xc = fx?.getContext('2d') ?? null;
export const canOK = !!(fc && xc);

type RGB = [number, number, number];
interface Colors { bg: string; dot: RGB; hi: RGB; lit: RGB; fall: RGB; bucketsB: string[]; bucketsH: string[]; litS: string; fallS: string }
let C: Colors;
let pat: CanvasPattern | null = null;
const rgb = (a: RGB) => `rgb(${a[0]},${a[1]},${a[2]})`;
const mix = (a: RGB, b: RGB, f: number) =>
  `rgb(${Math.round(a[0] + (b[0] - a[0]) * f)},${Math.round(a[1] + (b[1] - a[1]) * f)},${Math.round(a[2] + (b[2] - a[2]) * f)})`;

function readColors() {
  st.dark = R.getAttribute('data-theme') === 'dark';
  const base = st.dark
    ? { bg: '#14161a', dot: [43, 48, 56] as RGB, hi: [96, 104, 116] as RGB, lit: [207, 224, 90] as RGB, fall: [125, 133, 144] as RGB }
    : { bg: '#f8fafd', dot: [209, 216, 227] as RGB, hi: [143, 154, 171] as RGB, lit: [20, 22, 26] as RGB, fall: [150, 160, 175] as RGB };
  const bucketsB: string[] = [], bucketsH: string[] = [];
  for (let i = 0; i < 8; i++) { const f = i / 7; bucketsB.push(mix(base.dot, base.hi, f)); bucketsH.push(mix(base.dot, base.lit, Math.min(1, f * 1.1))); }
  C = { ...base, bucketsB, bucketsH, litS: rgb(base.lit), fallS: rgb(base.fall) };
  buildPatterns();
}
function buildPatterns() {
  if (!fc) return;
  const t = D.createElement('canvas'), n = Math.round(st.S * st.dpr);
  t.width = t.height = n;
  const c = t.getContext('2d');
  if (!c) return;
  c.fillStyle = rgb(C.dot); c.beginPath(); c.arc(n / 2, n / 2, st.r0 * st.dpr, 0, 7); c.fill();
  pat = fc.createPattern(t, 'repeat');
}
function resize() {
  st.vw = W.innerWidth; st.vh = W.innerHeight; st.dpr = Math.min(W.devicePixelRatio || 1, 2);
  st.S = st.vw < 700 ? 12 : 18; st.r0 = st.vw < 700 ? 1 : 1.25;
  if (field && fx) for (const c of [field, fx]) { c.width = Math.round(st.vw * st.dpr); c.height = Math.round(st.vh * st.dpr); }
  readColors();
}
const mod = (a: number, n: number) => ((a % n) + n) % n;

/* ---------- ambient field ---------- */
let raf = 0, last = 0;
const mouse = { x: -999, y: -999, on: 0, s: 0 };
let twinkles: { i: number; j: number; t0: number; d: number }[] = [];
function bandF(x: number, t: number) {
  const period = 11000, Wd = Math.max(180, st.vw * 0.14);
  const bx = ((t % period) / period) * (st.vw + Wd * 2) - Wd;
  const d = Math.abs(x - bx);
  return d > Wd ? 0 : 0.5 + 0.5 * Math.cos((Math.PI * d) / Wd);
}
function drawDotsRect(c: CanvasRenderingContext2D, x0: number, x1: number, t: number) {
  const S = st.S, oy = mod(S / 2 - st.sy, S), i0 = Math.max(0, Math.floor(x0 / S)), i1 = Math.ceil(x1 / S), jN = Math.ceil(st.vh / S) + 1;
  const mx = mouse.x, my = mouse.y, RH = st.vw < 700 ? 90 : 140, ms = mouse.s;
  const paths: (Path2D | null)[] = new Array(16).fill(null);
  for (let i = i0; i <= i1; i++) {
    const x = i * S + S / 2, fb = bandF(x, t);
    for (let j = -1; j < jN; j++) {
      const y = oy + j * S, dx = x - mx, dy = y - my;
      let fh = 0, px = x, py = y;
      if (ms > 0) {
        const d2 = dx * dx + dy * dy;
        if (d2 < RH * RH) { const d = Math.sqrt(d2), k = 1 - d / RH; fh = k * k * ms; if (d > 0.1) { px += (dx / d) * fh * S * 0.45; py += (dy / d) * fh * S * 0.45; } }
      }
      const r = Math.max(0.3, st.r0 * (1 + fb * 0.9 + fh * 2.3));
      const idx = fh > fb * 0.5 ? 8 + Math.min(7, Math.round(fh * 7)) : Math.min(7, Math.round(fb * 7));
      const p = paths[idx] ?? (paths[idx] = new Path2D());
      p.moveTo(px + r, py); p.arc(px, py, r, 0, 6.2832);
    }
  }
  for (let q = 0; q < 16; q++) { const p = paths[q]; if (!p) continue; c.fillStyle = q < 8 ? C.bucketsB[q]! : C.bucketsH[q - 8]!; c.fill(p); }
}
function drawField(t: number) {
  const c = fc!;
  c.setTransform(st.dpr, 0, 0, st.dpr, 0, 0);
  c.fillStyle = C.bg; c.fillRect(0, 0, st.vw, st.vh);
  const S = st.S, oy = mod(S / 2 - st.sy, S);
  if (pat) { pat.setTransform(new DOMMatrix().translate(0, oy - S / 2).scale(1 / st.dpr)); c.fillStyle = pat; c.fillRect(0, 0, st.vw, st.vh); }
  if (st.paused) return;
  const Wd = Math.max(180, st.vw * 0.14), period = 11000, bx = ((t % period) / period) * (st.vw + Wd * 2) - Wd;
  const x0 = bx - Wd - S, x1 = bx + Wd + S, RH = st.vw < 700 ? 90 : 140;
  let hx0 = 1e9, hx1 = -1e9;
  if (mouse.s > 0.01) { hx0 = mouse.x - RH - S; hx1 = mouse.x + RH + S; }
  let spans: [number, number][] = [];
  if (x1 > 0 && x0 < st.vw) spans.push([x0, x1]);
  if (hx1 > hx0) spans.push([hx0, hx1]);
  if (spans.length === 2 && spans[0]![1] >= spans[1]![0] - S && spans[1]![1] >= spans[0]![0] - S)
    spans = [[Math.min(spans[0]![0], spans[1]![0]), Math.max(spans[0]![1], spans[1]![1])]];
  for (const sp of spans) { const a = Math.max(0, sp[0]), b = Math.min(st.vw, sp[1]); c.fillStyle = C.bg; c.fillRect(a, 0, b - a, st.vh); drawDotsRect(c, a, b, t); }
  /* twinkles: the voice lighting single dots */
  for (let k = twinkles.length - 1; k >= 0; k--) {
    const tw = twinkles[k]!, age = (t - tw.t0) / tw.d;
    if (age >= 1) { twinkles.splice(k, 1); continue; }
    if (age <= 0) continue;
    const y = tw.j * S + S / 2 - st.sy;
    if (y < -S || y > st.vh + S) continue;
    const a = Math.sin(Math.PI * age);
    c.globalAlpha = a; c.fillStyle = C.litS; c.beginPath(); c.arc(tw.i * S + S / 2, y, Math.max(0.3, st.r0 + a * S * 0.16), 0, 6.2832); c.fill(); c.globalAlpha = 1;
  }
}
function spawnTwinkle(t: number) {
  if (twinkles.length > 14) return;
  const S = st.S, cols = Math.floor(st.vw / S), rows = Math.floor(st.vh / S);
  const i = Math.floor(Math.random() * cols), j = Math.floor(st.sy / S) + Math.floor(Math.random() * rows);
  /* short runs: a spoken word lights 2-5 dots in a row */
  const n = 2 + Math.floor(Math.random() * 4), d = 900 + Math.random() * 900;
  for (let q = 0; q < n; q++) twinkles.push({ i: i + q, j, t0: t + q * 70, d });
}

/* ---------- particles (fx layer), in page coordinates ---------- */
export interface Part {
  x: number; y: number; r: number; a: number;
  /** 0 lit, 2 falling grey */
  c: number;
  m: 'hold' | 'seek' | 'drift' | 'fall' | 'fade';
  /** owner tag: 't' titles, 'ba' before/after */
  o: string;
  sx: number; sy: number; tx: number; ty: number; t0: number; dur: number; dl: number; r0: number; r2: number;
  loose: boolean; wob: boolean; ph: number; bx: number; by: number;
  vx: number; vy: number; dk: number; fd: number; fa: number; ft: number;
}
export let parts: Part[] = [];
export function setParts(p: Part[]) { parts = p; }
export function addPart(o: Partial<Part> & { x: number; y: number }): Part {
  const p: Part = {
    r: 1.4, a: 1, c: 0, m: 'hold', o: '', sx: 0, sy: 0, tx: 0, ty: 0, t0: 0, dur: 1, dl: 0, r0: 0, r2: 0,
    loose: false, wob: false, ph: 0, bx: 0, by: 0, vx: 0, vy: 0, dk: 0, fd: 500, fa: 1, ft: 0, ...o,
  };
  parts.push(p);
  return p;
}
export function seek(p: Part, tx: number, ty: number, dur: number, delay = 0, r2?: number) {
  p.sx = p.x; p.sy = p.y; p.tx = tx; p.ty = ty; p.t0 = st.clock; p.dur = dur; p.dl = delay; p.m = 'seek'; p.r0 = p.r; p.r2 = r2 ?? p.r;
}
export function fall(p: Part) { p.m = 'fall'; p.vx = (Math.random() - 0.5) * 60; p.vy = -40 - Math.random() * 90; p.c = 2; }
export function fade(p: Part, ms = 500, vx = 0) { p.m = 'fade'; p.fd = ms; p.fa = p.a; p.ft = st.clock; p.vx = vx; p.vy = 0; }
function updParts(dt: number) {
  const s = dt / 1000, bottom = st.sy + st.vh, clock = st.clock;
  for (let i = parts.length - 1; i >= 0; i--) {
    const p = parts[i]!;
    if (p.m === 'seek') {
      const q = (clock - p.t0 - p.dl) / p.dur;
      if (q < 0) { if (p.wob) p.x += Math.sin(clock / 300 + p.ph) * 0.15; continue; }
      const e = p.loose ? easeC(Math.min(1, q)) : ease(Math.min(1, q));
      p.x = p.sx + (p.tx - p.sx) * e; p.y = p.sy + (p.ty - p.sy) * e; p.r = p.r0 + (p.r2 - p.r0) * e;
      if (p.loose && q >= 1) { p.m = 'drift'; p.bx = p.x; p.by = p.y; }
    } else if (p.m === 'drift') {
      p.x = p.bx + Math.sin(clock / 520 + p.ph) * 3; p.y = p.by + Math.cos(clock / 610 + p.ph) * 3;
    } else if (p.m === 'fall') {
      p.vy += 900 * s; if (p.dk) p.a -= s * p.dk; p.x += p.vx * s; p.y += p.vy * s;
      if (p.y > bottom - st.S * 1.5) p.a -= s * 2.4;
      if (p.a <= 0 || p.y > bottom + 20) parts.splice(i, 1);
    } else if (p.m === 'fade') {
      const f = (clock - p.ft) / p.fd; p.x += p.vx * s; p.a = p.fa * (1 - f);
      if (f >= 1) parts.splice(i, 1);
    }
  }
}
function drawFx() {
  const c = xc!;
  c.setTransform(st.dpr, 0, 0, st.dpr, 0, 0); c.clearRect(0, 0, st.vw, st.vh);
  if (!parts.length) return;
  const groups = new Map<string, Path2D>();
  for (const p of parts) {
    const y = p.y - st.sy;
    if (y < -10 || y > st.vh + 10 || p.a <= 0.02) continue;
    const key = p.c + '_' + Math.min(5, Math.round(p.a * 5));
    let g = groups.get(key);
    if (!g) { g = new Path2D(); groups.set(key, g); }
    g.moveTo(p.x + p.r, y); g.arc(p.x, y, p.r, 0, 6.2832);
  }
  for (const [k, g] of groups) { const bits = k.split('_'); c.globalAlpha = +bits[1]! / 5; c.fillStyle = bits[0] === '2' ? C.fallS : C.litS; c.fill(g); }
  c.globalAlpha = 1;
}

/* ---------- glyph sampling: an element's text, drawn offscreen, read back as dot positions ---------- */
const off = D.createElement('canvas');
const oc = off.getContext('2d', { willReadFrequently: true });
export function sampleEl(el: HTMLElement, step: number): [number, number][] {
  const r = el.getBoundingClientRect();
  if (!r.width || !oc) return [];
  const cs = getComputedStyle(el), w = Math.ceil(r.width) + 8, h = Math.ceil(r.height) + 8;
  off.width = w; off.height = h; oc.clearRect(0, 0, w, h);
  oc.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
  try { oc.letterSpacing = (cs.letterSpacing === 'normal' ? 0 : parseFloat(cs.letterSpacing) || 0) + 'px'; } catch { /* older engines */ }
  oc.textBaseline = 'alphabetic'; oc.fillStyle = '#000';
  const m = oc.measureText('Hg'), fs = parseFloat(cs.fontSize);
  const asc = m.fontBoundingBoxAscent || fs * 0.8, des = m.fontBoundingBoxDescent || fs * 0.2;
  const base = 4 + (r.height - (asc + des)) / 2 + asc;
  oc.fillText(el.textContent ?? '', 4, base);
  const d = oc.getImageData(0, 0, w, h).data, out: [number, number][] = [], ox = r.left - 4, oy = r.top + st.sy - 4;
  for (let y = step / 2; y < h; y += step) for (let x = step / 2; x < w; x += step) { if (d[((y | 0) * w + (x | 0)) * 4 + 3]! > 110) out.push([ox + x, oy + y]); }
  return out;
}

/* ---------- fonts: the dot titles are sampled from Space Grotesk, never from a fallback ---------- */
/** The first family of a font-family list, quotes kept, e.g. `"Space Grotesk-1a2b3c"`. */
function firstFamily(list: string) { return (list.split(',')[0] ?? '').trim(); }
/** The family name Astro's Fonts API registered for the display face (it carries a hash). */
export const displayFamily = firstFamily(getComputedStyle(R).getPropertyValue('--astro-font-grotesk')) || '"Space Grotesk"';
async function loadFonts(): Promise<boolean> {
  const fonts = D.fonts;
  if (!fonts?.load) return false;
  const mono = firstFamily(getComputedStyle(R).getPropertyValue('--astro-font-mono')) || '"JetBrains Mono"';
  try {
    await Promise.all([fonts.load(`700 100px ${displayFamily}`), fonts.load(`500 100px ${displayFamily}`), fonts.load(`400 16px ${mono}`)]);
    await fonts.ready;
    /* check() is also true for a family no @font-face declares, so the face itself must be loaded */
    const name = displayFamily.replace(/^["']|["']$/g, '');
    let loaded = false;
    fonts.forEach((f) => { if (f.family.replace(/^["']|["']$/g, '') === name && f.status === 'loaded') loaded = true; });
    return loaded && fonts.check(`700 100px ${displayFamily}`);
  } catch {
    return false;
  }
}

/* ---------- loop ---------- */
let twAcc = 0;
function frame(now: number) {
  raf = 0;
  if (!st.visible) return;
  const dt = last ? Math.min(64, now - last) : 16;
  last = now;
  const running = !st.paused && !st.frozen;
  if (running) {
    st.clock += dt;
    mouse.s += ((mouse.on ? 1 : 0) - mouse.s) * Math.min(1, dt / 180);
    twAcc += dt;
    if (twAcc > 260) { twAcc = 0; spawnTwinkle(st.clock); }
  }
  runTimers();
  for (const t of ticks) t(running ? dt : 0, running);
  updParts(running ? dt : 0);
  if (canOK) { drawField(st.clock); drawFx(); }
  if (running) raf = requestAnimationFrame(frame);
  else last = 0;
}
/** Ask for a frame; the loop keeps going by itself while motion runs. */
export function kick() { if (!raf && st.visible) raf = requestAnimationFrame(frame); }

/** Dev only: run the page clock forward by ms in 16 ms steps, then hold that frame. */
export function advance(ms: number) {
  for (let t = 0; t < ms; t += 16) { st.clock += 16; runTimers(); for (const tk of ticks) tk(16, true); updParts(16); }
  st.frozen = true;
  kick();
}

/* ---------- events ---------- */
function setPaused(p: boolean) {
  st.paused = p;
  R.classList.toggle('still', p); R.classList.toggle('motion', !p);
  timers = [];
  if (p) { parts = []; twinkles = []; }
  for (const h of pauseHooks) h(p);
  kick();
}
RM.addEventListener('change', (e) => setPaused(e.matches));
W.addEventListener('pointermove', (e) => { if (e.pointerType === 'touch') return; mouse.x = e.clientX; mouse.y = e.clientY; mouse.on = 1; if (!st.paused) kick(); }, { passive: true });
D.addEventListener('pointerleave', () => { mouse.on = 0; });
R.addEventListener('mouseleave', () => { mouse.on = 0; });
W.addEventListener('scroll', () => { st.sy = W.scrollY; kick(); }, { passive: true });
D.addEventListener('visibilitychange', () => { st.visible = !D.hidden; last = 0; if (st.visible) kick(); });
let rt = 0;
W.addEventListener('resize', () => {
  clearTimeout(rt);
  rt = W.setTimeout(() => { const w0 = st.vw; resize(); const changed = Math.abs(w0 - st.vw) >= 2; for (const h of resizeHooks) h(changed); kick(); }, 140);
});
/* the theme toggle (Nav) announces a change; colours are re-read from it */
D.addEventListener('tiro:theme', () => { readColors(); for (const h of themeHooks) h(); kick(); });

/* ---------- start ---------- */
resize();
R.classList.toggle('still', st.paused); R.classList.toggle('motion', !st.paused);
kick();

/* every component's module has run by DOMContentLoaded; live motion starts once the fonts are in */
const domReady = new Promise<void>((res) => {
  if (D.readyState === 'complete') res();
  else { D.addEventListener('DOMContentLoaded', () => res(), { once: true }); W.addEventListener('load', () => res(), { once: true }); }
});
export const fontsReady: Promise<boolean> = loadFonts().then((ok) => (st.fontOK = ok));
function boot() {
  if (booted) return;
  booted = true;
  for (const h of bootHooks.splice(0)) h();
  kick();
}
domReady.then(() => Promise.race([fontsReady, new Promise((r) => setTimeout(r, 2500))])).then(boot, boot);
