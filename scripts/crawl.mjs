// Step 1 of migration: download the rendered HTML of every page/post in the WordPress sitemaps,
// plus the WP media library listing (all uploads, including ones not used on any page).
// Usage: node scripts/crawl.mjs
import fs from 'node:fs/promises';
import path from 'node:path';

const ROOT = 'https://thelampcamp.com';
const OUT = path.resolve('_migration/raw');
const H = { headers: { 'User-Agent': 'Mozilla/5.0 (site-migration)' } };
await fs.mkdir(OUT, { recursive: true });

const urls = [];
for (const s of ['page', 'post', 'category']) {
  const xml = await (await fetch(`${ROOT}/${s}-sitemap.xml`, H)).text();
  urls.push(...[...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]));
}

const slugOf = (u) => new URL(u).pathname.replace(/^\/|\/$/g, '').replace(/\//g, '__') || 'home';

for (const url of urls) {
  const res = await fetch(url, H);
  await fs.writeFile(path.join(OUT, `${slugOf(url)}.html`), await res.text());
  console.log(res.status, url);
}
await fs.writeFile(path.join(OUT, '_urls.json'), JSON.stringify(urls.map((u) => ({ url: u, slug: slugOf(u) })), null, 2));

// Full media library (paged)
const media = [];
for (let page = 1; ; page++) {
  const res = await fetch(`${ROOT}/wp-json/wp/v2/media?per_page=100&page=${page}&_fields=id,source_url,mime_type,alt_text,title,media_details`, H);
  if (!res.ok) break;
  const batch = await res.json();
  if (!batch.length) break;
  media.push(...batch.map((m) => ({ id: m.id, url: m.source_url, mime: m.mime_type, alt: m.alt_text, title: m.title?.rendered, w: m.media_details?.width, h: m.media_details?.height })));
  if (batch.length < 100) break;
}
await fs.writeFile(path.resolve('_migration/media-library.json'), JSON.stringify(media, null, 2));
console.log('media library items:', media.length);

// Raw page JSON (Elementor content, titles) for reference
const pages = await (await fetch(`${ROOT}/wp-json/wp/v2/pages?per_page=100`, H)).json();
await fs.writeFile(path.join(OUT, '_pages-rest.json'), JSON.stringify(pages, null, 2));
