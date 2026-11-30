# The Lamp Camp — React rebuild of thelampcamp.com

Redesign of the WordPress/Elementor site as a fast, static React site. Every original URL, heading (H1–H6 levels kept),
paragraph, image and video is preserved; all media is hosted in this repo (`public/media`).

**Stack:** React 19 · Vite 8 · React Router 8 · Motion (scroll/entrance animations) · Lenis (smooth scroll) ·
self-hosted Bayon + Ruda fonts. Every route is prerendered to static HTML at build time (SEO, instant first paint),
then hydrated. Deploys to GitHub Pages via `.github/workflows/deploy.yml` on every push to `main`.

## Develop

```bash
npm install
npm run dev          # http://localhost:5174
npm run build        # dist/ — static site, one folder per original URL + sitemap.xml, robots.txt, 404.html
npm run verify:content   # after build: checks every original heading/paragraph/image is on the new pages
```

Requires Node 22.22+.

## Where things are

| Path | What |
|---|---|
| `src/data/content.js` | All page copy, verbatim from the WordPress site |
| `src/data/site.js` | Phone, email, address, menu, footer text, booking URL |
| `src/data/seo.json` | Original `<title>` + meta description of every page (Rank Math) |
| `src/pages/*` | One component per page |
| `public/media/` | Web-optimized images (WebP + small variant), hero video (1080p + mobile), SVG icons |
| `_migration/originals/` | Archive of every original upload at full resolution (incl. the 4K hero video) |
| `_migration/raw/`, `_migration/content/` | Crawled HTML and per-page content outlines of the old site |
| `scripts/` | Migration (crawl → dump → download → optimize), prerender and verification scripts |

## Forms

The static site posts forms to endpoints set as GitHub repository **variables** (Settings → Secrets and variables →
Actions → Variables) or in a local `.env` (see `.env.example`):

- `VITE_CONTACT_FORM_ENDPOINT` — Contact Us
- `VITE_NEWSLETTER_FORM_ENDPOINT` — footer newsletter
- `VITE_HOST_FORM_ENDPOINT` — Host Opportunities application (multipart, includes résumé + cover letter files)

Any form service that accepts JSON / multipart POSTs works (Formspree, Web3Forms, Basin, a serverless function).
Until an endpoint is set, submitting opens the visitor's email app pre-filled to david@thelampcamp.com.

## Going live on thelampcamp.com

1. Settings → Pages → Custom domain: `thelampcamp.com` (the workflow then builds for the domain root automatically).
2. At the DNS provider, point the domain to GitHub Pages (A records `185.199.108–111.153`, `www` CNAME to `<owner>.github.io`).
3. Booking stays on `lamp.bookmysites.com` — no change needed.
