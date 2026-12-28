// A plain overview of the site in the llms.txt format (llmstxt.org), built from the same data as the pages.
import type { APIRoute } from 'astro';
import { campaigns, person } from '../data/site';
import { articles } from '../data/articles';
import { services, servicePath, servicesBase } from '../data/services';
import { about, aboutPath } from '../data/about';
import { pricing, pricingPath } from '../data/pricing';
import { plain } from '../lib/inline';

export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const abs = (p: string) => new URL(`${base}${p}`, site).href;
  const line = (name: string, path: string, text: string) => `- [${name}](${abs(path)}): ${plain(text)}`;
  const body = [
    `# ${person.name}`,
    '',
    `> ${plain(about.en.lead)}`,
    '',
    'The site is available in English and German. Case studies and articles are in English.',
    '',
    '## Services',
    line('All services', servicesBase.en, 'Overview of the services.'),
    ...services.map((s) => line(s.name.en, servicePath(s, 'en'), s.seoDesc.en)),
    line('Pricing', pricingPath.en, pricing.en.seoDesc),
    '',
    '## Case studies',
    ...campaigns.map((c) => line(c.title, `/work/${c.slug}/`, c.lead)),
    '',
    '## Articles',
    ...articles.map((a) => line(a.title, `/articles/${a.slug}/`, a.description)),
    '',
    '## About and contact',
    line('About', aboutPath.en, about.en.seoDesc),
    line('Contact', '/#contact', 'Contact form on the homepage.'),
    '',
    '## Optional',
    line('SEO ROI calculator', '/tools/seo-roi-calculator/', 'Shows cost and profit of SEO month by month and the break-even month.'),
    line('Hreflang generator', '/tools/hreflang-generator/', 'Writes hreflang tags for HTML, HTTP header or sitemap and marks codes that Google ignores.'),
    ...(import.meta.env.PUBLIC_TOOL ? [line('Free website check', '/tools/website-check/', 'A free on-page and technical check of one page.')] : []),
    line('German version', '/de/', 'The homepage in German.'),
    line('Article feed', '/rss.xml', 'RSS feed with the full text of the articles.'),
    '',
  ];
  return new Response(body.join('\n'), { headers: { 'content-type': 'text/plain; charset=utf-8' } });
};
