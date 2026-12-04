/** A raw dictation as words: `~` marks a filler ('f'), `!` a misheard word ('x'), the rest are kept ('k'). */
export interface Word { w: string; t: 'f' | 'x' | 'k' }

export function parseRaw(s: string): Word[] {
  return s.split(' ').map((w) => {
    const t = w[0] === '~' ? 'f' : w[0] === '!' ? 'x' : 'k';
    return { w: t === 'k' ? w : w.slice(1), t };
  });
}
