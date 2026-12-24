# Enis Azemi: personal site

Website for Enis Azemi, freelance SEO consultant: technical SEO, on-page SEO and link building. Built with [Astro](https://astro.build) and hosted on Vercel at https://enisazemi.me.

## Where the content lives

| What | File |
| --- | --- |
| Homepage copy, numbers, reviews, case studies | `src/data/site.ts` |
| Service pages and the audit price | `src/data/services.ts` |
| Articles | `src/data/articles.ts` |
| Privacy page and legal notice (Impressum) | `src/data/legal.ts` |
| Styles | `src/styles/global.css` |

English pages sit at the root, German pages under `/de/`. Articles, case studies and the free check exist in English only.

### Change the audit price

Edit `audit` at the top of `src/data/services.ts` (`publicPrice`, `privatePrice`, `hours`). Every page that mentions the price reads it from there.

### Add an article

Add an object to `articles` in `src/data/articles.ts`. The newest date shows first on `/articles/` and on the homepage.

### Change a case study

Edit the entry in `campaigns` in `src/data/site.ts`. Set `updated` to the day of the change (`YYYY-MM-DD`): search engines read it from the page markup. `published` stays as it is. `seoDesc` is optional and overrides the meta description.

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
