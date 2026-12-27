import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://nathanzumbusch.de',
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
  // Keeps the spaces between words and links that Astro 7 would otherwise drop.
  compressHTML: true,
  redirects: {
    '/computer-science': '/#work',
  },
});
