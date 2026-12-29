// Links inside running text.
// Write [link text](/path/) or [link text](https://example.com/) inside a string in src/data,
// and render that string with rich(). Use plain() where the text goes into structured data or meta tags.
import type { Lang } from '../data/site';
import { held } from '../data/hold';

const LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// A page on hold is not public yet. A sentence that points to it is left out until the page is.
const waits = (text: string) => [...text.matchAll(LINK)].some((m) => held(m[2]));
const open = (text: string) => (waits(text) ? text.split(/(?<=[.!?])\s+/).filter((s) => !waits(s)).join(' ') : text);

/** For lists: false when nothing of the item is left, so the item can be skipped. */
export const shown = (text: string) => open(text) !== '';
/** For table cells: a link to a page on hold becomes its plain label, so the row keeps its name. */
export const cell = (text: string) => text.replace(LINK, (whole, label, href) => (held(href) ? label : whole));

interface Options {
  // The site base path, for internal links.
  base?: string;
  // Language of the page the text is shown on.
  lang?: Lang;
}

/** HTML for a string that may contain [text](url) links. Everything else is escaped. */
export function rich(raw: string, { base = '', lang = 'en' }: Options = {}): string {
  const text = open(raw);
  let out = '';
  let last = 0;
  for (const m of text.matchAll(LINK)) {
    const [whole, label, href] = m;
    const at = m.index ?? 0;
    out += esc(text.slice(last, at));
    const external = /^https?:\/\//.test(href);
    // Articles, case studies and the tool exist in English only, so German pages mark those links.
    const english = lang === 'de' && !external && !href.startsWith('/de/');
    const attrs = `${external ? ' rel="noopener"' : ''}${english ? ' hreflang="en"' : ''}`;
    out += `<a class="tl" href="${esc(external ? href : `${base}${href}`)}"${attrs}>${esc(label)}</a>`;
    if (english) out += '<span class="lang-note"> (EN)</span>';
    last = at + whole.length;
  }
  return out + esc(text.slice(last));
}

/** The same string without the link markup. */
export const plain = (text: string) => open(text).replace(LINK, '$1');
