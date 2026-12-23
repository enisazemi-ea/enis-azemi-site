import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// GitHub Pages: SITE_URL and BASE_PATH come from the deploy workflow.
// Vercel: the site is served from the root, and the free website check (which needs /api/check) is switched on.
const onVercel = Boolean(process.env.VERCEL);
const site = process.env.SITE_URL || 'https://enisazemi.me';
const toolOn = onVercel || process.env.PUBLIC_TOOL === '1';

export default defineConfig({
  site,
  base: process.env.BASE_PATH || '/',
  integrations: [
    sitemap({
      // Pages marked noindex stay out of the sitemap: thank-you pages, privacy and legal notice.
      filter: (page) => !/\/(thanks|danke|privacy|legal-notice|datenschutz|impressum)\/$/.test(page) && (toolOn || !/\/tools\//.test(page)),
    }),
  ],
  vite: {
    define: { 'import.meta.env.PUBLIC_TOOL': JSON.stringify(toolOn ? '1' : '') },
  },
});
