// Step 3 of migration: download every upload (referenced on pages + full WP media library) at full size into
// _migration/originals, mirroring /wp-content/uploads/YYYY/MM/. Also stores resized variants that pages
// reference directly when no original exists.
// Usage: node scripts/download-media.mjs
import fs from 'node:fs/promises';
import { createWriteStream, existsSync } from 'node:fs';
import path from 'node:path';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';

const OUT = path.resolve('_migration/originals');
const refs = JSON.parse(await fs.readFile('_migration/media.json', 'utf8'));
const library = JSON.parse(await fs.readFile('_migration/media-library.json', 'utf8')).map((m) => m.url);
const extra = [
  'https://thelampcamp.com/wp-content/uploads/2023/01/production-ID_5192705.mp4',
  'https://thelampcamp.com/wp-content/uploads/2024/03/qr.png',
];

const toOriginal = (u) => u.replace(/-\d+x\d+(?=\.(jpe?g|png|gif|webp)$)/i, '');
const all = [...new Set([...refs, ...library, ...extra])].filter((u) => !/\/(elementor|wpforms)\//.test(u));
const urls = [...new Set(all.map(toOriginal))];

const failed = [];
const sizes = [];
let done = 0;
async function get(url) {
  const rel = decodeURIComponent(url.split('/wp-content/uploads/')[1]);
  const dest = path.join(OUT, rel);
  if (existsSync(dest)) { done++; return; }
  await fs.mkdir(path.dirname(dest), { recursive: true });
  let res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (site-migration)' } });
  if (!res.ok) {
    // No original on the server: fall back to the sized variant the page actually used.
    const variant = all.find((u) => toOriginal(u) === url && u !== url);
    if (variant) { res = await fetch(variant); if (res.ok) { failed.push(`(used variant) ${variant}`); } }
  }
  if (!res.ok) { failed.push(`${res.status} ${url}`); return; }
  await pipeline(Readable.fromWeb(res.body), createWriteStream(dest));
  sizes.push((await fs.stat(dest)).size);
  done++;
}

const queue = [...urls];
await Promise.all(Array.from({ length: 6 }, async () => { while (queue.length) { const u = queue.shift(); try { await get(u); } catch (e) { failed.push(`ERR ${u} ${e.message}`); } } }));
console.log(`downloaded/present: ${done} / ${urls.length}  (${(sizes.reduce((a, b) => a + b, 0) / 1e6).toFixed(1)} MB new)`);
if (failed.length) console.log('NOTES:\n' + failed.join('\n'));
await fs.writeFile('_migration/media-manifest.json', JSON.stringify({ urls, failed }, null, 2));
