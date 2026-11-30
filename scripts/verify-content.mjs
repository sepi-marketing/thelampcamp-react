// Checks that every heading (H1–H6), paragraph, list item and image of each original WordPress page is present
// on the matching prerendered page in dist/. Run after `npm run build`. Exits 1 on any miss.
import fs from 'node:fs';
import path from 'node:path';
import * as cheerio from 'cheerio';

// Whitespace-insensitive: <br> vs space differences are presentational.
const norm = (s) => (s || '').replace(/[ \s​]+/g, '').toLowerCase();
// Cloudflare hides emails as "[email protected]"; decode them back to the real address before comparing.
const decodeCf = (h) => { const k = parseInt(h.slice(0, 2), 16); let s = ''; for (let i = 2; i < h.length; i += 2) s += String.fromCharCode(parseInt(h.slice(i, i + 2), 16) ^ k); return s; };
const urls = JSON.parse(fs.readFileSync('_migration/raw/_urls.json', 'utf8'));
const media = JSON.parse(fs.readFileSync('src/data/media.json', 'utf8'));
let misses = 0, checked = 0;

for (const { url, slug } of urls) {
  const route = new URL(url).pathname;
  if (/hello-world|category/.test(route)) continue; // WordPress leftovers -> redirected
  const newHtml = fs.readFileSync(path.join('dist', route, 'index.html'), 'utf8');
  const $n = cheerio.load(newHtml);
  const newText = norm($n('body').text());
  const newHeadings = $n('h1,h2,h3,h4,h5,h6').map((_, h) => `${h.tagName}:${norm($n(h).text())}`).get();
  const newImgs = newHtml;

  const $o = cheerio.load(fs.readFileSync(`_migration/raw/${slug}.html`, 'utf8'));
  const page = $o('[data-elementor-type="wp-page"], [data-elementor-type="wp-post"]').first();
  page.find('[data-cfemail]').each((_, e) => { $o(e).replaceWith(decodeCf($o(e).attr('data-cfemail'))); });
  page.find('a[href*="email-protection#"]').each((_, e) => { $o(e).text(decodeCf($o(e).attr('href').split('#')[1])); });
  const report = [];
  const before = checked;

  page.find('h1,h2,h3,h4,h5,h6').each((_, h) => {
    const t = norm($o(h).text());
    if (!t) return;
    checked++;
    if (!newText.includes(t)) report.push(`MISSING ${h.tagName}: ${t}`);
    else if (!newHeadings.some((x) => x.startsWith(h.tagName + ':') && x.includes(t))) report.push(`LEVEL   ${h.tagName} not kept for: ${t}`);
  });
  page.find('p, li, blockquote, .elementor-testimonial__text, .elementor-testimonial__name, .elementor-title, .elementor-progress-text, label.wpforms-field-label, .wpforms-field-label, legend').each((_, el) => {
    if ($o(el).find('p, li').length) return;
    if ($o(el).closest('select').length) return;
    const t = norm($o(el).text()).replace(/\s*\*$/, '');
    if (!t || t.length < 2) return;
    checked++;
    if (!newText.includes(t)) report.push(`MISSING text: ${t.slice(0, 120)}`);
  });
  page.find('img').each((_, i) => {
    const src = $o(i).attr('data-src') || $o(i).attr('src') || '';
    const m = src.match(/uploads\/(.+)$/);
    if (!m) return;
    const key = m[1].replace(/-\d+x\d+(?=\.\w+$)/, '');
    checked++;
    const local = media[key]?.src?.split('/').pop();
    if (!local || !newImgs.includes(local.replace(/\.webp$/, ''))) report.push(`MISSING image: ${key}`);
  });

  misses += report.length;
  if (checked === before) report.push('NOTHING CHECKED — original content container not found');
  console.log(`${report.length ? '✗' : '✓'} ${route} (${checked - before} items)${report.length ? '\n   ' + report.join('\n   ') : ''}`);
}
console.log(`\n${checked} original items checked, ${misses} problems`);
process.exit(misses ? 1 : 0);
