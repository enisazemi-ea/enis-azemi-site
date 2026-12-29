// Basic website check: fetches one page and reports on-page and technical SEO basics.
// Runs on the server (Vercel function), so API keys never reach the visitor's browser.

const UA = 'Mozilla/5.0 (compatible; EnisAzemiSiteCheck/1.0; +https://www.linkedin.com/in/enis-azemi/)';
const MAX_BYTES = 1_500_000;

const PRIVATE_HOST = /^(localhost|.*\.local|.*\.internal|0\.0\.0\.0|127\.|10\.|192\.168\.|169\.254\.|172\.(1[6-9]|2\d|3[01])\.|\[?::1\]?|\[?f[cd][0-9a-f]{2}:)/i;

export function normalizeUrl(input, { allowPrivate = false } = {}) {
  let raw = String(input || '').trim();
  if (!raw || raw.length > 300) throw new Error('Enter a website address.');
  if (!/^https?:\/\//i.test(raw)) raw = `https://${raw}`;
  let url;
  try { url = new URL(raw); } catch { throw new Error('That does not look like a website address.'); }
  if (!['http:', 'https:'].includes(url.protocol)) throw new Error('Only http and https addresses can be checked.');
  if (!allowPrivate && (PRIVATE_HOST.test(url.hostname) || !url.hostname.includes('.'))) {
    throw new Error('That address cannot be checked.');
  }
  if (url.port && !allowPrivate) throw new Error('Addresses with a port cannot be checked.');
  url.hash = '';
  return url;
}

async function get(url, { timeout = 9000, redirect = 'follow' } = {}) {
  const started = Date.now();
  const res = await fetch(url, {
    redirect,
    signal: AbortSignal.timeout(timeout),
    headers: { 'user-agent': UA, accept: 'text/html,application/xhtml+xml,*/*;q=0.8' },
  });
  return { res, ms: Date.now() - started };
}

async function readText(res) {
  const reader = res.body?.getReader();
  if (!reader) return '';
  const chunks = [];
  let size = 0;
  while (size < MAX_BYTES) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(value);
    size += value.length;
  }
  try { await reader.cancel(); } catch {}
  return Buffer.concat(chunks).toString('utf8');
}

const strip = (s) => s.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
const attr = (tag, name) => {
  const m = tag.match(new RegExp(`\\s${name}\\s*=\\s*("([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i'));
  return m ? (m[2] ?? m[3] ?? m[4] ?? '').trim() : null;
};
const metaContent = (html, key, value) => {
  for (const tag of html.match(/<meta\b[^>]*>/gi) || []) {
    if ((attr(tag, key) || '').toLowerCase() === value) return attr(tag, 'content') || '';
  }
  return null;
};

export function inspectHtml(html) {
  const head = html.slice(0, 400_000);
  const title = strip((head.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || '');
  const h1s = (html.match(/<h1\b[^>]*>[\s\S]*?<\/h1>/gi) || []).map(strip).filter(Boolean);
  const imgs = html.match(/<img\b[^>]*>/gi) || [];
  const imgsNoAlt = imgs.filter((t) => { const a = attr(t, 'alt'); return a === null; }).length;
  let canonical = null;
  for (const tag of head.match(/<link\b[^>]*>/gi) || []) {
    if ((attr(tag, 'rel') || '').toLowerCase().split(/\s+/).includes('canonical')) canonical = attr(tag, 'href');
  }
  return {
    title,
    description: metaContent(head, 'name', 'description'),
    h1s,
    imgs: imgs.length,
    imgsNoAlt,
    canonical,
    lang: attr((html.match(/<html\b[^>]*>/i) || [''])[0], 'lang'),
    viewport: metaContent(head, 'name', 'viewport'),
    robotsMeta: metaContent(head, 'name', 'robots'),
    ogTitle: metaContent(head, 'property', 'og:title'),
    ogImage: metaContent(head, 'property', 'og:image'),
    structuredData: /<script\b[^>]*type\s*=\s*["']application\/ld\+json["']/i.test(html),
  };
}

const check = (group, id, label, status, detail) => ({ group, id, label, status, detail });

export async function analyze(input, { ahrefsKey = '', allowPrivate = false } = {}) {
  const url = normalizeUrl(input, { allowPrivate });
  const checks = [];

  let page;
  try {
    page = await get(url);
  } catch (err) {
    throw new Error(err.name === 'TimeoutError' ? 'The site took too long to respond.' : 'The site could not be reached.');
  }
  const { res, ms } = page;
  const finalUrl = new URL(res.url || url);
  const type = res.headers.get('content-type') || '';
  if (!/html/i.test(type) && res.ok) throw new Error('That address did not return a web page.');
  const html = await readText(res);
  const d = inspectHtml(html);
  const origin = finalUrl.origin;

  // On-page
  const tl = d.title.length;
  checks.push(check('onpage', 'title', 'Page title',
    !tl ? 'fail' : tl < 15 || tl > 60 ? 'warn' : 'pass',
    !tl ? 'No title tag found.' : `"${d.title.slice(0, 90)}" (${tl} characters${tl > 60 ? ', may be cut off in search results' : tl < 15 ? ', quite short' : ''})`));
  const dl = (d.description || '').length;
  checks.push(check('onpage', 'description', 'Meta description',
    !dl ? 'fail' : dl < 70 || dl > 160 ? 'warn' : 'pass',
    !dl ? 'No meta description found. Search engines will pick their own snippet.' : `${dl} characters${dl > 160 ? ', may be cut off in search results' : dl < 70 ? ', quite short' : ''}`));
  checks.push(check('onpage', 'h1', 'Main heading (H1)',
    d.h1s.length === 1 ? 'pass' : d.h1s.length === 0 ? 'fail' : 'warn',
    d.h1s.length === 0 ? 'No H1 heading found.' : d.h1s.length === 1 ? `"${d.h1s[0].slice(0, 90)}"` : `${d.h1s.length} H1 headings found. One clear main heading is easier to read for search engines.`));
  checks.push(check('onpage', 'alt', 'Image alt text',
    d.imgs === 0 || d.imgsNoAlt === 0 ? 'pass' : d.imgsNoAlt / d.imgs > 0.3 ? 'fail' : 'warn',
    d.imgs === 0 ? 'No images in the page source.' : `${d.imgs - d.imgsNoAlt} of ${d.imgs} images have an alt attribute.`));
  checks.push(check('onpage', 'social', 'Social share preview',
    d.ogTitle && d.ogImage ? 'pass' : d.ogTitle || d.ogImage ? 'warn' : 'fail',
    d.ogTitle && d.ogImage ? 'Open Graph title and image are set.' : 'Open Graph title or image is missing, so shared links may show no preview.'));
  checks.push(check('onpage', 'lang', 'Page language',
    d.lang ? 'pass' : 'warn', d.lang ? `Declared as "${d.lang}".` : 'No lang attribute on the html tag.'));

  // Technical
  checks.push(check('technical', 'status', 'Page loads',
    res.status === 200 ? 'pass' : 'fail', `HTTP status ${res.status}.`));
  checks.push(check('technical', 'https', 'Secure connection (HTTPS)',
    finalUrl.protocol === 'https:' ? 'pass' : 'fail',
    finalUrl.protocol === 'https:' ? 'The page is served over HTTPS.' : 'The page is not served over HTTPS.'));
  checks.push(check('technical', 'speed', 'Server response time',
    ms < 800 ? 'pass' : ms < 2000 ? 'warn' : 'fail', `${ms} ms to deliver the HTML (measured from our server).`));
  const noindex = /noindex/i.test(d.robotsMeta || '') || /noindex/i.test(res.headers.get('x-robots-tag') || '');
  checks.push(check('technical', 'indexable', 'Allowed in search results',
    noindex ? 'fail' : 'pass', noindex ? 'The page is marked noindex, so search engines will not show it.' : 'No noindex directive found.'));
  checks.push(check('technical', 'canonical', 'Canonical tag',
    d.canonical ? 'pass' : 'warn', d.canonical ? d.canonical.slice(0, 120) : 'No canonical tag found.'));
  checks.push(check('technical', 'viewport', 'Mobile viewport',
    d.viewport ? 'pass' : 'fail', d.viewport ? 'Viewport meta tag is set.' : 'No viewport meta tag, so the page may not scale on phones.'));
  checks.push(check('technical', 'schema', 'Structured data',
    d.structuredData ? 'pass' : 'warn', d.structuredData ? 'JSON-LD structured data found.' : 'No JSON-LD structured data found.'));

  // robots.txt and sitemap
  let robotsText = '';
  try {
    const r = await get(`${origin}/robots.txt`, { timeout: 5000 });
    if (r.res.ok && !/html/i.test(r.res.headers.get('content-type') || '')) robotsText = await readText(r.res);
  } catch {}
  checks.push(check('technical', 'robots', 'robots.txt',
    robotsText ? 'pass' : 'warn', robotsText ? 'robots.txt found.' : 'No robots.txt found.'));
  let sitemap = (robotsText.match(/^\s*sitemap:\s*(\S+)/im) || [])[1] || '';
  if (!sitemap) {
    for (const path of ['/sitemap.xml', '/sitemap_index.xml', '/sitemap-index.xml']) {
      try {
        const s = await get(`${origin}${path}`, { timeout: 4000 });
        if (s.res.ok && /xml/i.test(s.res.headers.get('content-type') || '')) { sitemap = `${origin}${path}`; break; }
      } catch {}
    }
  }
  checks.push(check('technical', 'sitemap', 'XML sitemap',
    sitemap ? 'pass' : 'warn', sitemap ? sitemap.slice(0, 120) : 'No sitemap found in robots.txt or at the usual addresses.'));

  // Authority: Domain Rating by Ahrefs (free endpoint, key stays on the server), today and as a preview of DR4.
  const rating = async (version) => {
    if (!ahrefsKey) return { value: null, status: 'no_key' }; // the status helps with setup; never includes the key
    try {
      const api = `https://api.ahrefs.com/v3/public/domain-rating-free?target=${encodeURIComponent(finalUrl.hostname)}${version ? `&version=${version}` : ''}`;
      const r = await fetch(api, {
        signal: AbortSignal.timeout(6000),
        headers: { authorization: `Bearer ${ahrefsKey.trim()}`, accept: 'application/json' },
      });
      if (!r.ok) return { value: null, status: `ahrefs_http_${r.status}` };
      const j = await r.json();
      const v = j?.domain_rating?.domain_rating ?? j?.domain_rating?.targets?.[0]?.domain_rating;
      return typeof v === 'number' ? { value: Math.round(v), status: 'ok' } : { value: null, status: 'unexpected_response' };
    } catch (err) {
      return { value: null, status: err.name === 'TimeoutError' ? 'ahrefs_timeout' : 'ahrefs_unreachable' };
    }
  };
  const [dr, dr4] = await Promise.all([rating(''), rating('dr4')]);

  const counts = { pass: 0, warn: 0, fail: 0 };
  for (const c of checks) counts[c.status] += 1;
  return {
    url: finalUrl.href,
    host: finalUrl.hostname,
    score: Math.round(((counts.pass + counts.warn * 0.5) / checks.length) * 100),
    counts,
    domainRating: dr.value,
    domainRatingStatus: dr.status,
    dr4: dr4.value,
    dr4Status: dr4.status,
    checks,
  };
}
