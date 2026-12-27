import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://nathanzumbusch.de',
  integrations: [tailwind(), sitemap()],
  redirects: {
    '/computer-science': '/#work',
  },
});
