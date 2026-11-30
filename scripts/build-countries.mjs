// Copies the WPForms country list from the original Host Opportunities form into src/data/countries.json.
import fs from 'node:fs';
import * as cheerio from 'cheerio';

const $ = cheerio.load(fs.readFileSync('_migration/raw/host-opportunities.html', 'utf8'));
const list = $('select[name="wpforms[fields][7][country]"] option').map((_, o) => $(o).text().trim()).get().filter((t) => t && !t.startsWith('---'));
fs.writeFileSync('src/data/countries.json', JSON.stringify(list));
console.log(list.length, 'countries');
