/**
 * The app's dot matrix level meter (ui/widgets.rs dot_matrix: 7 bands x 3 columns, 5 rows),
 * drawn on each `canvas[data-mx]`. Each canvas is only stepped and drawn while it is on screen.
 */
import { kick, onFrame, onTheme, st } from './engine';

interface Mx {
  cv: HTMLCanvasElement;
  ctx: CanvasRenderingContext2D;
  l: number[];
  v: number[];
  vis: boolean;
  /** is the voice on for this meter now */
  on: () => boolean;
  /** false skips drawing altogether (the hero's widget while it is hidden) */
  shown: () => boolean;
  /** in the colour of a spoken change (Dots::Edit) */
  edit: boolean;
}
const list: Mx[] = [];
let WC = { on: '#14161a', dim: '#6b7280', off: '#d5dae2' }, EC = WC;
function readWidget() {
  WC = st.dark ? { on: '#14161a', dim: '#6b7280', off: '#d5dae2' } : { on: '#f2f2f2', dim: '#a8a8a8', off: '#2a2a2a' };
  EC = st.dark ? { on: '#2563eb', dim: '#93b4f5', off: '#d5dae2' } : { on: '#6ea8ff', dim: '#3f6fb8', off: '#2a2a2a' };
}
readWidget();
onTheme(readWidget);

const smooth = (x: number) => x * x * (3 - 2 * x);
function waveA(col: number, t: number) { const u = t - col * 70; if (u < 0) return 1; const ph = (u % 2200) / 1100; return ph < 1 ? 1 - 0.55 * smooth(ph) : 0.45 + 0.55 * smooth(ph - 1); }
function voiceLv(t: number, i: number) { return 0.3 + 0.7 * Math.abs(Math.sin(t / 120 + i * 1.7) * Math.sin(t / 260 + i * 0.9 + Math.sin(t / 800 + i))); }
const SIDES = [0.6, 1, 0.6];

function drawMx(m: Mx, t: number) {
  const c = m.ctx, d = st.dpr, w = 92.5, h = 20.5, K = m.edit ? EC : WC;
  if (m.cv.width !== Math.round(w * d)) { m.cv.width = Math.round(w * d); m.cv.height = Math.round(h * d); }
  c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, w, h);
  let quiet = true;
  for (let z = 0; z < 7; z++) if (m.l[z]! >= 0.03) quiet = false;
  for (let col = 0; col < 21; col++) {
    const lc = col % 3 === 1 ? K.on : K.dim, n = 1 + m.l[(col / 3) | 0]! * SIDES[col % 3]! * 4, x = col * 4.5 + 1.25;
    for (let row = 0; row < 5; row++) {
      const y = row * 4.5 + 1.25, dd = Math.abs(row - 2), lit = dd === 0 ? 1 : Math.max(0, Math.min(1, (n - (2 * dd - 1)) / 2));
      c.globalAlpha = 1; c.fillStyle = K.off; c.beginPath(); c.arc(x, y, 1.25, 0, 6.2832); c.fill();
      if (lit > 0) { c.fillStyle = lc; c.globalAlpha = dd === 0 && quiet ? waveA(col, t) : lit; c.beginPath(); c.arc(x, y, 1.25, 0, 6.2832); c.fill(); }
    }
  }
  c.globalAlpha = 1;
}
export function stepMx(m: Mx, dt: number, on: boolean, t: number) {
  let s = Math.min(dt, 48) / 1000;
  const steps = s > 0.02 ? 2 : 1;
  s /= steps;
  for (let k = 0; k < steps; k++)
    for (let i = 0; i < 7; i++) {
      const tg = on ? voiceLv(t, i) : 0, a = 140 * (tg - m.l[i]!) - 20 * m.v[i]!;
      m.v[i]! += a * s;
      m.l[i] = Math.max(0, Math.min(1, m.l[i]! + m.v[i]! * s));
    }
}

const io = 'IntersectionObserver' in window
  ? new IntersectionObserver((es) => { for (const e of es) for (const m of list) if (m.cv === e.target) m.vis = e.isIntersecting; kick(); })
  : null;

export function addMatrix(cv: HTMLCanvasElement, on: () => boolean, shown: () => boolean = () => true, edit = false) {
  const ctx = cv.getContext('2d');
  if (!ctx) return;
  const m: Mx = { cv, ctx, l: [0, 0, 0, 0, 0, 0, 0], v: [0, 0, 0, 0, 0, 0, 0], vis: !io, on, shown, edit };
  list.push(m);
  io?.observe(cv);
}

onFrame((dt, running) => {
  for (const m of list) {
    if (!m.vis) continue;
    const on = m.on();
    if (!m.shown() && !on) continue;
    stepMx(m, st.paused ? 0 : dt, on && !st.paused && running, st.clock);
    drawMx(m, st.clock);
  }
});
