# Enis Azemi: personal site

One-page site for link building and cold email outreach services. Built with [Astro](https://astro.build), deployed to GitHub Pages.

## Edit the content

All copy, numbers, reviews and links live in `src/data/site.ts`. Styles are in `src/styles/global.css`. The page layout is `src/pages/index.astro`.

## Run it locally

```bash
npm install
npm run dev
```

Then open the address the terminal prints (usually http://localhost:4321).

## Deploy

The main site is hosted on Vercel at https://enis-azemi-site.vercel.app and redeploys on every push to `main`.

The old GitHub Pages address (`enisazemi-ea.github.io/enis-azemi-site`) only forwards to the main site. `.github/workflows/deploy.yml` builds those forwarding pages.

## Free website check

The tool at `/tools/website-check/` calls a small server function in `api/check.js`. It runs on Vercel.

For Domain Rating in the results: in Ahrefs, create an API key (Account settings → API keys), then add it in Vercel under Settings → Environment Variables as `AHREFS_API_KEY` and redeploy. The key stays on the server and is never sent to visitors.

## Contact form

Set `web3formsKey` in `src/data/site.ts` to a free access key from web3forms.com. Without a key, the form opens the visitor's email app with the message filled in.

## Moving to a custom domain later

Add the domain in Vercel under Settings → Domains and follow the DNS steps shown there. Then update the address in `.github/workflows/deploy.yml` so the old GitHub Pages address forwards to the new domain.
