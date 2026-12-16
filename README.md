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

## Moving to a custom domain later

In `.github/workflows/deploy.yml`, set `SITE_URL` to the domain (for example `https://example.com`) and `BASE_PATH` to `/`, then add the domain under Settings → Pages.
