// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

/** One latin variable file per family, copied from @fontsource-variable/* (OFL-1.1). */
const variable = (/** @type {string} */ file, /** @type {string} */ weight) => ({
  src: /** @type {[string]} */ ([`./src/assets/fonts/${file}`]),
  weight,
  style: /** @type {const} */ ('normal'),
  display: /** @type {const} */ ('swap'),
});

export default defineConfig({
  site: 'https://tiro.illien.dev',
  // b4's hand-tuned CSS was written without scoping: `where` keeps its specificity unchanged.
  scopedStyleStrategy: 'where',
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'en', locales: { en: 'en', es: 'es' } },
    }),
  ],
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Space Grotesk',
      cssVariable: '--astro-font-grotesk',
      // b4's own fallback chain, led by a metric-matched Arial face limited to the latin range
      // (global.css), so glyphs the subset lacks (the → in the buttons) still use the system face.
      optimizedFallbacks: false,
      fallbacks: ['Tiro Grotesk Fallback', 'ui-sans-serif', 'sans-serif'],
      options: { variants: [variable('space-grotesk-latin-wght-normal.woff2', '300 700')] },
    },
    {
      provider: fontProviders.local(),
      name: 'Inter',
      cssVariable: '--astro-font-inter',
      // b4's own fallback chain, led by a metric-matched Arial face limited to the latin range
      // (global.css), so glyphs the subset lacks (the → in the buttons) still use the system face.
      optimizedFallbacks: false,
      fallbacks: ['Tiro Inter Fallback', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      options: { variants: [variable('inter-latin-wght-normal.woff2', '100 900')] },
    },
    {
      provider: fontProviders.local(),
      name: 'JetBrains Mono',
      cssVariable: '--astro-font-mono',
      // b4's own fallback chain, led by a metric-matched Arial face limited to the latin range
      // (global.css), so glyphs the subset lacks (the → in the buttons) still use the system face.
      optimizedFallbacks: false,
      fallbacks: ['Tiro Mono Fallback', 'ui-monospace', 'monospace'],
      options: { variants: [variable('jetbrains-mono-latin-wght-normal.woff2', '100 800')] },
    },
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
