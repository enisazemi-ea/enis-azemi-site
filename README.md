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

Every push to `main` builds and publishes the site through `.github/workflows/deploy.yml`.

One-time setup in the repository: **Settings → Pages → Source → GitHub Actions**.

## Free website check (needs Vercel)

The tool at `/tools/website-check/` calls a small server function in `api/check.js`. GitHub Pages cannot run server functions, so the tool stays hidden there and switches on automatically when the site is deployed on Vercel.

1. Sign in at vercel.com with GitHub and import this repository. No settings need changing.
2. Optional, for Domain Rating in the results: in Ahrefs, create an API key (Account settings → API keys), then add it in Vercel under Settings → Environment Variables as `AHREFS_API_KEY` and redeploy. The key stays on the server and is never sent to visitors.

## Contact form

Set `web3formsKey` in `src/data/site.ts` to a free access key from web3forms.com. Without a key, the form opens the visitor's email app with the message filled in.

## Moving to a custom domain later

In `.github/workflows/deploy.yml`, set `SITE_URL` to the domain (for example `https://example.com`) and `BASE_PATH` to `/`, then add the domain under Settings → Pages.
