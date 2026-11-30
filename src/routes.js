import seo from './data/seo.json';

// Every original WordPress URL, with its original <title> and meta description (Rank Math), verbatim.
const page = (path, pageKey) => ({ path, page: pageKey, ...seo[path] });

export const routes = [
  page('/', 'home'),
  page('/guide-to-the-lamp-camp/', 'guide'),
  page('/amenities/', 'amenities'),
  page('/site-map/', 'sitemap'),
  page('/visit-long-beach/', 'visit'),
  page('/partners/', 'partners'),
  page('/contact-us/', 'contact'),
  page('/our-tribe/', 'tribe'),
  page('/host-opportunities/', 'host'),
  // WordPress leftovers ("Hello world!" sample posts, empty category) -> home, noindex.
  { ...page('/hello-world/', 'redirect'), to: '/' },
  { ...page('/hello-world-2/', 'redirect'), to: '/' },
  { ...page('/category/uncategorized/', 'redirect'), to: '/' },
];

const norm = (p) => (p.endsWith('/') ? p : `${p}/`);
export const findRoute = (pathname) => routes.find((r) => r.path === norm(pathname));
