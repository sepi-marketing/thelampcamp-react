// Copies each original page's <title> and meta description (Rank Math) into src/data/seo.json verbatim.
import fs from 'node:fs';
import * as cheerio from 'cheerio';

const urls = JSON.parse(fs.readFileSync('_migration/raw/_urls.json', 'utf8'));
const out = {};
for (const { url, slug } of urls) {
  const $ = cheerio.load(fs.readFileSync(`_migration/raw/${slug}.html`, 'utf8'));
  out[new URL(url).pathname] = {
    title: $('head > title').text().trim(),
    description: $('meta[name="description"]').attr('content') || '',
  };
}
fs.writeFileSync('src/data/seo.json', JSON.stringify(out, null, 2));
console.log(out);
