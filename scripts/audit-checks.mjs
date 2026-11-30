// Audit helper: heading structure, image alt coverage, outbound link health, page weight.
import fs from 'node:fs';
import * as cheerio from 'cheerio';

const urls = JSON.parse(fs.readFileSync('_migration/raw/_urls.json', 'utf8'));
const links = new Map();
for (const { url, slug } of urls) {
  const $ = cheerio.load(fs.readFileSync(`_migration/raw/${slug}.html`, 'utf8'));
  const body = $('[data-elementor-type="wp-page"], [data-elementor-type="wp-post"], main').first();
  const hs = {};
  body.find('h1,h2,h3,h4,h5,h6').each((_, h) => { hs[h.tagName] = (hs[h.tagName] || 0) + 1; });
  const imgs = body.find('img');
  const noAlt = imgs.filter((_, i) => !($(i).attr('alt') || '').trim()).length;
  const scripts = $('script[src]').length, css = $('link[rel=stylesheet]').length;
  console.log(slug.padEnd(26), 'H1 anywhere:', $('h1').length, '| headings', JSON.stringify(hs), `| imgs ${imgs.length} noAlt ${noAlt}`, `| scripts ${scripts} css ${css}`, '| title:', $('head > title').text());
  $('a[href]').each((_, a) => { const h = $(a).attr('href'); if (/^https?:/.test(h) && !h.includes('thelampcamp.com/wp-')) links.set(h, slug); });
}
const results = await Promise.all([...links.keys()].map(async (u) => {
  try {
    const r = await fetch(u, { method: 'GET', redirect: 'follow', headers: { 'User-Agent': 'Mozilla/5.0' }, signal: AbortSignal.timeout(15000) });
    return `${r.status} ${u}${r.url !== u ? ' -> ' + r.url : ''}`;
  } catch (e) { return `ERR ${u} (${e.cause?.code || e.name})`; }
}));
console.log('\nLINKS\n' + results.sort().join('\n'));
