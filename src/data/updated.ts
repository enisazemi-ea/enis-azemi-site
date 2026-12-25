// The day each page last changed in a way a reader would notice, as YYYY-MM-DD.
// The sitemap passes these dates to search engines. Only change a date together with the page.
// Articles and case studies carry their own dates (articles.ts and `campaigns` in site.ts).
import { campaigns } from './site';
import { articles } from './articles';

export const pageUpdated: Record<string, string> = {
  '/': '2026-12-24',
  '/de/': '2026-12-24',
  '/about/': '2026-12-25',
  '/de/ueber-mich/': '2026-12-25',
  '/pricing/': '2026-12-24',
  '/de/preise/': '2026-12-24',
  '/services/': '2026-12-24',
  '/de/leistungen/': '2026-12-24',
  '/services/seo-audit/': '2026-12-24',
  '/de/leistungen/seo-audit/': '2026-12-24',
  '/services/technical-seo/': '2026-12-24',
  '/de/leistungen/technisches-seo/': '2026-12-24',
  '/services/on-page-seo/': '2026-12-24',
  '/de/leistungen/onpage-seo/': '2026-12-24',
  '/services/link-building/': '2026-12-24',
  '/de/leistungen/linkaufbau/': '2026-12-24',
  '/services/german-link-building/': '2026-12-24',
  '/de/leistungen/linkaufbau-dach/': '2026-12-24',
  '/articles/': '2026-12-24',
  '/tools/website-check/': '2026-12-24',
};

export const lastmod: Record<string, string> = {
  ...pageUpdated,
  ...Object.fromEntries(campaigns.map((c) => [`/work/${c.slug}/`, c.updated])),
  ...Object.fromEntries(articles.map((a) => [`/articles/${a.slug}/`, a.updated ?? a.date])),
};
