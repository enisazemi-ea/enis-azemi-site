import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// SITE_URL and BASE_PATH are set by the GitHub Pages workflow.
// With a custom domain later: set SITE_URL to it and BASE_PATH to "/".
export default defineConfig({
  site: process.env.SITE_URL || 'https://enisazemi-ea.github.io',
  base: process.env.BASE_PATH || '/',
  integrations: [sitemap({ filter: (page) => !/\/(thanks|danke)\/$/.test(page) })],
});
