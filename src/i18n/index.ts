import { en } from './en';
import { es } from './es';
import type { Dict, Lang } from './types';

export type { Dict, Lang };
export const dicts: Record<Lang, Dict> = { en, es };
export const langs: Lang[] = ['en', 'es'];
