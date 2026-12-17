import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// GitHub Pages: SITE_URL and BASE_PATH come from the deploy workflow.
// Vercel: the site is served from the root, and the free website check (which needs /api/check) is switched on.
const onVercel = Boolean(process.env.VERCEL);
const site = process.env.SITE_URL
  || (onVercel && process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'https://enis-azemi-site.vercel.app');
const toolOn = onVercel || process.env.PUBLIC_TOOL === '1';

export default defineConfig({
  site,
  base: process.env.BASE_PATH || '/',
  integrations: [
    sitemap({
      filter: (page) => !/\/(thanks|danke)\/$/.test(page) && (toolOn || !/\/tools\//.test(page)),
    }),
  ],
  vite: {
    define: { 'import.meta.env.PUBLIC_TOOL': JSON.stringify(toolOn ? '1' : '') },
  },
});
