// Step 4 of migration: build web-optimized copies of the archived originals into public/media and write
// src/data/media.json (original upload path -> local optimized files + dimensions).
// The hero video is transcoded separately with ffmpeg (see README) because the original is 4K / 74 MB.
// Usage: node scripts/optimize-media.mjs
import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const SRC = path.resolve('_migration/originals');
const OUT = path.resolve('public/media');
const MAP = path.resolve('src/data/media.json');

async function walk(dir) {
  const out = [];
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else out.push(p);
  }
  return out;
}

const files = await walk(SRC);
const map = {};
for (const file of files) {
  const rel = path.relative(SRC, file).split(path.sep).join('/');
  const ext = path.extname(rel).toLowerCase();
  const base = rel.slice(0, -ext.length);
  if (['.jpg', '.jpeg', '.png', '.webp', '.gif'].includes(ext)) {
    const lg = path.join(OUT, `${base}.webp`);
    const sm = path.join(OUT, `${base}-sm.webp`);
    await fs.mkdir(path.dirname(lg), { recursive: true });
    if (!existsSync(lg)) await sharp(file).rotate().resize({ width: 2000, height: 2000, fit: 'inside', withoutEnlargement: true }).webp({ quality: 80 }).toFile(lg);
    if (!existsSync(sm)) await sharp(file).rotate().resize({ width: 760, height: 760, fit: 'inside', withoutEnlargement: true }).webp({ quality: 72 }).toFile(sm);
    const meta = await sharp(lg).metadata();
    map[rel] = { src: `/media/${base}.webp`, sm: `/media/${base}-sm.webp`, w: meta.width, h: meta.height };
    if (ext === '.png') { // keep the transparent PNG too (logos, favicon, social cards)
      await fs.copyFile(file, path.join(OUT, rel));
      map[rel].png = `/media/${rel}`;
    }
  } else if (ext === '.mp4') {
    const b = `/media/${base}`;
    map[rel] = { src: `${b}.mp4`, sm: `${b}-sm.mp4`, poster: `${b}-poster.webp` };
    const poster = path.join(OUT, `${base}-poster.webp`);
    if (!existsSync(poster)) console.log('NOTE: run the ffmpeg poster/transcode step for', rel);
  } else {
    const dest = path.join(OUT, rel);
    await fs.mkdir(path.dirname(dest), { recursive: true });
    if (!existsSync(dest)) await fs.copyFile(file, dest);
    map[rel] = { src: `/media/${rel}` };
    if (ext === '.svg') {
      const svg = await fs.readFile(file, 'utf8');
      const vb = svg.match(/viewBox="[\d.\s-]+?\s([\d.]+)\s([\d.]+)"/);
      if (vb) Object.assign(map[rel], { w: Math.round(+vb[1]), h: Math.round(+vb[2]) });
    }
  }
}

await fs.mkdir(path.dirname(MAP), { recursive: true });
const sorted = Object.fromEntries(Object.keys(map).sort().map((k) => [k, map[k]]));
await fs.writeFile(MAP, JSON.stringify(sorted, null, 1));
console.log('done', Object.keys(map).length, 'entries');
