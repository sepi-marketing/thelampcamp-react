// Removes applicant uploads (WPForms files: hash-suffixed names, ID photos) from the migration manifests so
// applicant names never reach the repository, and lists them in _private/README.txt (git-ignored).
import fs from 'node:fs';
import path from 'node:path';

const isPrivate = (u) => /-[0-9a-f]{32}(-scaled)?\.[a-z]+$/i.test(u) || /\/IMG_2023110\d_/.test(u);
const files = [];
(function walk(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); e.isDirectory() ? walk(p) : files.push(p); } })('_private/applicant-uploads');

const lib = JSON.parse(fs.readFileSync('_migration/media-library.json', 'utf8'));
const removed = lib.filter((m) => isPrivate(m.url));
fs.writeFileSync('_migration/media-library.json', JSON.stringify(lib.filter((m) => !isPrivate(m.url)), null, 2));
const man = JSON.parse(fs.readFileSync('_migration/media-manifest.json', 'utf8'));
man.urls = man.urls.filter((u) => !isPrivate(u));
man.privateExcluded = removed.length;
fs.writeFileSync('_migration/media-manifest.json', JSON.stringify(man, null, 2));

fs.writeFileSync('_private/README.txt', [
  'PRIVATE - applicant uploads found publicly accessible in the WordPress media library on 2026-11-30.',
  'Not part of the website. This folder is git-ignored. Delete these from WordPress Media Library:',
  '',
  ...removed.map((m) => `${m.url}  (media id ${m.id})`),
  '',
  `Local copies (${files.length}):`,
  ...files.map((f) => f.split(path.sep).slice(2).join('/')),
].join('\r\n'));
console.log('removed from manifests:', removed.length, '| local private files:', files.length);
