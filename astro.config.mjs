import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { lastmod } from './src/data/updated';

// GitHub Pages: SITE_URL and BASE_PATH come from the deploy workflow.
// Vercel: the site is served from the root, and the free website check (which needs /api/check) is switched on.
const onVercel = Boolean(process.env.VERCEL);
const site = process.env.SITE_URL || 'https://enisazemi.me';
const toolOn = onVercel || process.env.PUBLIC_TOOL === '1';
const base = (process.env.BASE_PATH || '').replace(/\/$/, '');

export default defineConfig({
  site,
  base: process.env.BASE_PATH || '/',
  integrations: [
    sitemap({
      // Pages marked noindex stay out of the sitemap: thank-you pages, privacy and legal notice.
      filter: (page) => !/\/(thanks|danke|privacy|legal-notice|datenschutz|impressum)\/$/.test(page) && (toolOn || !/\/tools\//.test(page)),
      // The day each page last changed, from src/data/updated.ts.
      serialize: (item) => {
        const path = new URL(item.url).pathname.slice(base.length);
        if (lastmod[path]) return { ...item, lastmod: lastmod[path] };
        console.warn(`No date for ${path}. Add it to src/data/updated.ts, so the sitemap can say when it changed.`);
        return item;
      },
    }),
  ],
  vite: {
    define: { 'import.meta.env.PUBLIC_TOOL': JSON.stringify(toolOn ? '1' : '') },
  },
});
