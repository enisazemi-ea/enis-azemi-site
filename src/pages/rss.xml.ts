// RSS feed of the articles, with the full text, for feed readers and blog directories.
import type { APIRoute } from 'astro';
import { articles } from '../data/articles';
import { person } from '../data/site';
import { rich } from '../lib/inline';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const abs = (p: string) => new URL(`${base}${p}`, site).href;
  // Absolute links, because the text is read outside the site.
  const text = (s: string) => rich(s, { base: abs('/').replace(/\/$/, '') });
  const day = (d: string) => new Date(`${d}T12:00:00Z`).toUTCString();
  const list = [...articles].sort((a, b) => b.date.localeCompare(a.date));
  const latest = list.map((a) => a.updated ?? a.date).sort().at(-1) as string;

  const items = list.map((a) => {
    const url = abs(`/articles/${a.slug}/`);
    const body = [
      `<p>${text(a.lead)}</p>`,
      ...a.intro.map((p) => `<p>${text(p)}</p>`),
      ...a.blocks.flatMap((b) => [
        b.h ? `<h2>${esc(b.h)}</h2>` : '',
        b.image ? `<figure><img src="${abs(`${b.image.src}-1000.webp`)}" alt="${esc(b.image.alt)}" /><figcaption>${esc(b.image.caption)}</figcaption></figure>` : '',
        b.table
          ? `<table><tr>${b.table.head.map((h) => `<th>${esc(h)}</th>`).join('')}</tr>${b.table.rows.map((r) => `<tr>${r.map((c) => `<td>${text(c)}</td>`).join('')}</tr>`).join('')}</table>`
          : '',
        b.list ? `<${b.ordered ? 'ol' : 'ul'}>${b.list.map((l) => `<li>${text(l)}</li>`).join('')}</${b.ordered ? 'ol' : 'ul'}>` : '',
        ...(b.p ?? []).map((p) => `<p>${text(p)}</p>`),
      ]),
    ].filter(Boolean).join('\n');
    return `<item>
<title>${esc(a.title)}</title>
<link>${url}</link>
<guid isPermaLink="true">${url}</guid>
<pubDate>${day(a.date)}</pubDate>
<dc:creator>${esc(person.name)}</dc:creator>
<category>${esc(a.tag)}</category>
<description>${esc(a.description)}</description>
<content:encoded><![CDATA[${body.replaceAll(']]>', ']]]]><![CDATA[>')}]]></content:encoded>
</item>`;
  });

  return new Response(`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:dc="http://purl.org/dc/elements/1.1/">
<channel>
<title>${esc(person.name)}: SEO tests and case studies</title>
<link>${abs('/articles/')}</link>
<atom:link href="${abs('/rss.xml')}" rel="self" type="application/rss+xml" />
<description>Articles on technical SEO and link building by ${esc(person.name)}, a freelance SEO consultant. Each one comes from a client project or an own test, with its numbers.</description>
<language>en-us</language>
<lastBuildDate>${day(latest)}</lastBuildDate>
${items.join('\n')}
</channel>
</rss>
`, { headers: { 'content-type': 'application/rss+xml; charset=utf-8' } });
};
