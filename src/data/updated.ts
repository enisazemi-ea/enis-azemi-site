// The day each page last changed in a way a reader would notice, as YYYY-MM-DD.
// The sitemap passes these dates to search engines. Only change a date together with the page.
// Articles and case studies carry their own dates (articles.ts and `campaigns` in site.ts).
import { campaigns } from './site';
import { articles } from './articles';
import { articlesBaseDe, articlesDe } from './articles-de';

export const pageUpdated: Record<string, string> = {
  '/': '2026-12-26',
  '/de/': '2026-12-26',
  '/about/': '2026-12-26',
  '/de/ueber-mich/': '2026-12-26',
  '/pricing/': '2026-12-26',
  '/de/preise/': '2026-12-26',
  '/services/': '2026-12-24',
  '/de/leistungen/': '2026-12-24',
  '/services/seo-audit/': '2026-12-24',
  '/de/leistungen/seo-audit/': '2026-12-24',
  '/services/technical-seo/': '2026-12-24',
  '/de/leistungen/technisches-seo/': '2026-12-24',
  '/services/on-page-seo/': '2026-12-24',
  '/de/leistungen/onpage-seo/': '2026-12-24',
  '/services/link-building/': '2026-12-26',
  '/de/leistungen/linkaufbau/': '2026-12-26',
  '/services/german-link-building/': '2026-12-24',
  '/de/leistungen/linkaufbau-dach/': '2026-12-24',
  '/services/ecommerce-seo/': '2026-12-28',
  '/de/leistungen/seo-fuer-onlineshops/': '2026-12-28',
  '/articles/': '2026-12-28',
  '/de/artikel/': '2026-12-28',
  '/tools/': '2026-12-28',
  '/tools/website-check/': '2026-12-26',
  '/tools/hreflang-generator/': '2026-12-27',
  '/tools/seo-roi-calculator/': '2026-12-28',
};

export const lastmod: Record<string, string> = {
  ...pageUpdated,
  ...Object.fromEntries(campaigns.map((c) => [`/work/${c.slug}/`, c.updated])),
  ...Object.fromEntries(articlesDe.map((a) => [`${articlesBaseDe}${a.slug}/`, a.updated ?? a.date])),
  ...Object.fromEntries(articles.map((a) => [`/articles/${a.slug}/`, a.updated ?? a.date])),
};
