# Enis Azemi: personal site

Website for Enis Azemi, freelance SEO consultant: technical SEO, on-page SEO and link building. Built with [Astro](https://astro.build) and hosted on Vercel at https://enisazemi.me.

## Where the content lives

| What | File |
| --- | --- |
| Homepage copy, numbers, reviews, case studies | `src/data/site.ts` |
| About page | `src/data/about.ts` |
| The day each page last changed (for the sitemap) | `src/data/updated.ts` |
| Service pages and the audit price | `src/data/services.ts` |
| Pricing page: monthly packages | `src/data/pricing.ts` |
| Articles | `src/data/articles.ts` |
| Privacy page and legal notice (Impressum) | `src/data/legal.ts` |
| Styles | `src/styles/global.css` |

### Light and dark mode

The site follows the device setting: light by default, dark when the visitor's device is set to dark. All colors are variables at the top of `src/styles/global.css`: the first block is light, the block inside `@media (prefers-color-scheme: dark)` is dark. Use the variables for new styles instead of fixed colors, so both modes stay correct.

English pages sit at the root, German pages under `/de/`. Articles, case studies and the free check exist in English only.

### Change the prices

Audit: edit `audit` at the top of `src/data/services.ts` (`publicPrice`, `privatePrice`, `hours`, `pages`). `pages` is how many pages are checked by hand.

Monthly packages: edit `prices` at the top of `src/data/pricing.ts` (`small`, `full`, `links`, `linkCount`).

Every page that mentions a price reads it from there. After a change, set today's date for the pages in `src/data/updated.ts`.

### Add an article

Add an object to `articles` in `src/data/articles.ts`. The newest date shows first on `/articles/` and on the homepage. `lead` is the first sentence under the headline: give the answer there, not a teaser. When the text changes later, set `updated`.

### Change a case study

Edit the entry in `campaigns` in `src/data/site.ts`. Set `updated` to the day of the change (`YYYY-MM-DD`): search engines read it from the page markup. `published` stays as it is. `seoDesc` is optional and overrides the meta description.

`title`, `kicker` and `lead` are the browser title, the small line above the heading and the first sentence. AI tools and search engines often read only these, so each one says what was done, for whom and with what result.

### Tell search engines that a page changed

Set the date of the page in `src/data/updated.ts` (articles use `updated` in `articles.ts`, case studies use `updated` in `site.ts`). After each push, the workflow `.github/workflows/indexnow.yml` waits for Vercel and sends the pages dated today or yesterday to Bing and the other IndexNow search engines. Google does not use IndexNow; it reads the same dates from the sitemap. The key file `public/2a0f0fc317824e08a96f1ab87718c2a9.txt` is public by design.

### Add a link inside text

Write `[link text](/services/link-building/)` or `[link text](https://example.com/)` inside the text. This works in articles, in the lists, steps, proof text and FAQ answers of the service pages, and in the homepage FAQ. On German pages, links to English-only pages get an "(EN)" marker automatically.

## Run it locally

```bash
npm install
npm run dev
```

Then open the address the terminal prints (usually http://localhost:4321).

## Deploy

The site redeploys on every push to `main`.

The old GitHub Pages address (`enisazemi-ea.github.io/enis-azemi-site`) only forwards to the main site. `.github/workflows/deploy.yml` builds those forwarding pages.

## Free website check

The tool at `/tools/website-check/` calls a small server function in `api/check.js`. It runs on Vercel.

For Domain Rating in the results: in Ahrefs, create an API key (Account settings → API keys), then add it in Vercel under Settings → Environment Variables as `AHREFS_API_KEY` and redeploy. The key stays on the server and is never sent to visitors.

## Forms

The contact form and the audit order form send through Web3Forms. Set `web3formsKey` in `src/data/site.ts` to a free access key from web3forms.com. Without a key, the forms open the visitor's email app with the message filled in.

## Domain

`enisazemi.me` is registered at Namecheap and points to Vercel with an A record. The Vercel address and the old GitHub Pages address both forward to it.
