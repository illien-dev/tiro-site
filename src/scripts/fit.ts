/** App crops are drawn at the app's own size and scaled to the room they get. */
import { $$ } from './engine';

export function fitAll() {
  for (const f of $$('.fit')) {
    const w = +(f.dataset.w ?? 0), h = +(f.dataset.h ?? 0), mn = +(f.dataset.min || 0), cw = f.clientWidth;
    const i = f.firstElementChild as HTMLElement | null;
    if (!cw || !i) continue;
    const k = Math.min(1, Math.max(mn, cw / w));
    i.style.width = w + 'px';
    i.style.height = h + 'px';
    i.style.transform = `scale(${k})`;
    i.style.left = (w * k > cw && f.dataset.align === 'right' ? cw - w * k : Math.max(0, (cw - w * k) / 2)) + 'px';
    f.style.height = Math.ceil(h * k) + 'px';
  }
}

/** The hero's desktop is drawn at a fixed size and scaled to its frame. */
export function fitScene(scene: HTMLElement, desk: HTMLElement) {
  if (desk.offsetWidth) desk.style.setProperty('--k', String(scene.clientWidth / desk.offsetWidth));
}
