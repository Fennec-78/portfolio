// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Le site est servi sur https://fennec-78.github.io/portfolio
export default defineConfig({
  site: 'https://fennec-78.github.io',
  base: '/portfolio',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
});
