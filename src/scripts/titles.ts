/**
 * Section titles assemble from field dots rasterised from Space Grotesk 700, and `.rv` blocks rise
 * in as they enter the viewport. Nothing is hidden ahead of time: an element only leaves its
 * visible default at the moment it enters the viewport, and always comes back on a timer.
 */
import { $$, addPart, after, canOK, dev, fade, onBoot, onPause, parts, sampleEl, seek, st } from './engine';

type Title = HTMLElement & { _asm?: boolean };
const visWords = (h: HTMLElement) => $$('.w', h).filter((w) => w.getClientRects().length);

function assemble(h: Title) {
  if (h._asm) return;
  h._asm = true;
  /* without the real face the dots would spell a fallback font: show the plain title instead */
  if (!st.fontOK) return;
  h.classList.add('pending');
  const step = st.vw < 700 ? 3.5 : 4.5, rad = st.vw < 700 ? 1.15 : 1.45, S = st.S;
  const left = h.getBoundingClientRect().left;
  for (const w of visWords(h)) {
    for (const pt of sampleEl(w, step)) {
      const gx = Math.floor(Math.random() * (st.vw / S)) * S + S / 2, gy = st.sy + Math.floor(Math.random() * (st.vh / S)) * S + S / 2;
      const p = addPart({ x: gx, y: gy, r: rad * 0.8, a: 0.9, o: 't' });
      seek(p, pt[0], pt[1], 1000 + Math.random() * 250, ((pt[0] - left) / Math.max(1, st.vw)) * 700 + Math.random() * 120, rad);
    }
  }
  after(1550, () => {
    h.classList.remove('pending');
    for (const p of parts) if (p.o === 't' && p.m === 'seek' && st.clock - p.t0 > 1400) fade(p, 450);
  });
  setTimeout(() => h.classList.remove('pending'), 3200);
}

export function revealAll() {
  for (const h of $$('h2.dt')) h.classList.remove('pending');
  for (const e of $$('.rv')) e.classList.remove('pre');
}

onPause((p) => { if (p) revealAll(); });
window.addEventListener('beforeprint', revealAll);

onBoot(() => {
  if (!('IntersectionObserver' in window) || !canOK || dev.at != null || dev.bat != null) return;
  const io = new IntersectionObserver((es) => {
    for (const e of es) {
      const el = e.target as Title & { _done?: boolean };
      if (!e.isIntersecting || el._done) continue;
      el._done = true;
      io.unobserve(el);
      if (st.paused) continue;
      if (el.matches('h2.dt')) assemble(el);
      else { el.classList.add('pre'); void el.offsetWidth; setTimeout(() => el.classList.remove('pre'), 40); }
    }
  });
  for (const el of $$('h2.dt,.rv')) io.observe(el);
});
