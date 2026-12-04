/** Keycaps joined by a muted plus, as b4 draws them. */
export function capsHtml(keys: string[]): string {
  return keys.map((k) => `<kbd>${k}</kbd>`).join('<span class="plus" aria-hidden="true">+</span>');
}

/** A group of keycaps; an optional mono label (e.g. Mac) leads it. */
export function keysHtml(keys: string[], label?: string): string {
  return `<span class="keys">${label ? `<span class="or">${label}</span>` : ''}${capsHtml(keys)}</span>`;
}

/** Keycaps joined by a bare plus, as in the shortcut table and the FAQ. */
export function kbdHtml(keys: string[]): string {
  return keys.map((k) => `<kbd>${k}</kbd>`).join('+');
}

export const REPO = 'https://github.com/illien-dev/tiro';
export const RELEASES_LATEST = `${REPO}/releases/latest`;
