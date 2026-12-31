// Builds the static site into ./dist  —  run: node build.js
const fs = require('fs');
const path = require('path');
const { INSTANT, P, layout, D, IMAGES, SITE_URL, catUrl, styleUrl, indUrl, svcUrl } = require('./src/site');
const PRICING = require('./src/pricing.json');

// node build.js            -> dist/    (for Vercel, clean URLs)
// node build.js --preview  -> preview/ (open index.html directly, all links relative)
const PREVIEW = process.argv.includes('--preview');
const OUT = path.join(__dirname, PREVIEW ? 'preview' : 'dist');
function relativize(html, pagePath) {
  const depth = pagePath === '/' ? 0 : pagePath.split('/').filter(Boolean).length;
  const pre = '../'.repeat(depth);
  return html
    .replace(/(href|src)="\/(?!\/)([^"]*)"/g, (m, attr, v) => {
      let h = '', i = v.indexOf('#');
      if (i >= 0) { h = v.slice(i); v = v.slice(0, i); }
      if (v === '' || v.endsWith('/')) v += 'index.html';
      return `${attr}="${pre}${v}${h}"`;
    })
    .replace('<script src="' + pre + 'assets/pricing.js">', `<script>window.BX_BASE=${JSON.stringify(pre)};</script><script src="${pre}assets/pricing.js">`)
}
const render = p => PREVIEW ? relativize(layout(p), p.path) : layout(p);
fs.rmSync(OUT, { recursive: true, force: true });
const write = (rel, content) => {
  const f = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  fs.writeFileSync(f, content);
};

const pages = [P.home(), P.products(), ...(INSTANT ? [P.instantPrice()] : []), P.quote(), P.industries(), P.options(), P.dielines(), P.search(), P.why(), P.moq(), P.ptimes(), P.blog(), P.about(), P.contact()];
D.CATS.forEach(c => { pages.push(P.category(c)); c.st.forEach((s, i) => pages.push(P.style(c, i))); });
D.IND.forEach(x => pages.push(P.industry(x)));
D.SVC.forEach(x => pages.push(P.service(x)));
D.BLOG.forEach(b => pages.push(P.article(b)));
Object.keys(D.LEGAL).forEach(k => pages.push(P.legal(k, D.LEGAL[k])));

pages.forEach(p => write(p.path === '/' ? 'index.html' : p.path.replace(/^\//, '') + 'index.html', render(p)));
const nf = P.notFound();
write('404.html', render(Object.assign({}, nf, { path: '/' })));

for (const [key, svg] of IMAGES) write('img/' + key + '.svg', svg.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" '));

// Real product photos: copy photos/ -> dist/photos/ (549 views + 183 dielines + 16 covers)
(function copyDir(src, dst) {
  if (!fs.existsSync(src)) return;
  fs.mkdirSync(dst, { recursive: true });
  for (const e of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, e.name), d = path.join(dst, e.name);
    if (e.isDirectory()) copyDir(s, d); else fs.copyFileSync(s, d);
  }
})(path.join(__dirname, 'photos'), path.join(OUT, 'photos'));

write('assets/style.css', fs.readFileSync(path.join(__dirname, 'assets/style.css')));
write('assets/app.js', fs.readFileSync(path.join(__dirname, 'assets/app.js')));
const adminCats = D.CATS.map(c => ({ s: c.s, n: c.n, st: c.st.map(x => [x[0], x[1]]) }));
write('admin/index.html', fs.readFileSync(path.join(__dirname, 'assets/admin.html'), 'utf8').replace('/*BX_CATS*/[]', () => JSON.stringify(adminCats).replace(/</g, '\\u003c')));
write('assets/vendor/xlsx.full.min.js', fs.readFileSync(path.join(__dirname, 'assets/vendor/xlsx.full.min.js')));
write('assets/pricing.js', 'window.BX_PRICING=' + JSON.stringify(PRICING) + ';');

// Search index: every style, category, industry, service, article and key page,
// rebuilt on every build so it never goes stale. Served as /assets/search-index.json
// and fetched lazily the first time a visitor types in the search box.
(function buildSearchIndex() {
  const idx = [];
  const add = (t, n, u, k, extra) => idx.push(Object.assign({ t: t, n: n, u: u, k: k.toLowerCase() }, extra || {}));
  D.CATS.forEach(c => {
    add('category', c.n, catUrl(c), c.n + ' boxes packaging');
    c.st.forEach(s => add('style', s[1], styleUrl(c, s), s[0] + ' ' + s[1] + ' ' + c.n, { c: s[0], cat: c.n }));
  });
  D.IND.forEach(x => add('industry', x[1], indUrl(x), x[1] + ' industry packaging'));
  D.SVC.forEach(x => add('service', x[1], svcUrl(x), x[1] + ' service'));
  D.BLOG.forEach(b => add('article', b[1], '/blog/' + b[0] + '/', b[1] + ' ' + b[2]));
  Object.keys(D.LEGAL).forEach(k => add('page', D.LEGAL[k][0], '/' + k + '/', D.LEGAL[k][0]));
  [['Home', '/', 'custom packaging boxes bags pouches home'],
    ['All products', '/products/', 'products styles all packaging'],
    ['Packaging by industry', '/industries/', 'industries packaging by industry'],
    ['Option library', '/option-library/', 'materials printing finishes coatings options'],
    ['Free dielines', '/free-dielines/', 'free dielines download templates'],
    ['Minimum order quantities', '/minimum-order-quantities/', 'minimum order quantity moq'],
    ['Production times', '/production-times/', 'production times lead time'],
    ['Why us', '/why-us/', 'why choose boxenza'],
    ['About', '/about/', 'about boxenza company'],
    ['Contact', '/contact/', 'contact email phone'],
    ['Packaging guides', '/blog/', 'blog guides articles'],
    ['Request a quote', '/quote/', 'quote price estimate request order']].forEach(p => add('page', p[0], p[1], p[2]));
  write('assets/search-index.json', JSON.stringify(idx));
})();
write('favicon.svg', '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><polygon points="32,6 58,20 32,34 6,20" fill="#F9CFDD"/><polygon points="58,20 32,34 32,60 58,46" fill="#D21F66"/><polygon points="6,20 32,34 32,60 6,46" fill="#141A33"/></svg>');
const favIco = path.join(__dirname, 'favicon.ico');
if (fs.existsSync(favIco)) write('favicon.ico', fs.readFileSync(favIco));

// No lastmod: every page would carry the build date, which is not a real
// modification date, and search engines ignore or distrust inaccurate lastmod.
// Image entries (2026-12-25): the photos actually shown on each page, taken
// from the page body and its preload, checked against the photos folder so a
// missing file can never enter the sitemap. Capped at 10 per page, the page
// hero and its own style photos come first, related tiles after. This helps
// Google Images discover the product photos without waiting for a full crawl
// of every page. Only image:loc is used, the other image tags are deprecated.
const pageImages = p => [...new Set(((p.preload || '') + ' ' + (p.body || ''))
  .match(/\/photos\/[A-Za-z0-9._\/-]+\.(?:jpg|png)/g) || [])]
  .filter(img => fs.existsSync(path.join(__dirname, img)))
  .slice(0, 10);
write('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n' +
  pages.filter(p => p.path !== '/search/').map(p =>
    `  <url><loc>${SITE_URL}${p.path}</loc>` +
    pageImages(p).map(img => `<image:image><image:loc>${SITE_URL}${img}</image:loc></image:image>`).join('') +
    '</url>').join('\n') + '\n</urlset>\n');
// llms.txt: a plain factual summary for AI search tools, built from the same
// data as the site so it cannot drift. No location, no invented prices.
write('llms.txt', [
  '# Boxenza Packaging',
  '',
  '> Custom printed packaging delivered worldwide with production, door to door shipping, import duty and tax in one landed price. Orders start from 250 pieces. Free 3D mockup and free quote within one business day.',
  '',
  'Boxenza makes 183 custom packaging styles across 16 categories, each made to the customer size, stock and print. Every order starts with a free 3D mockup and a digital proof. Production starts only after proof approval, and photos of the finished order are sent before shipping.',
  '',
  '## Key pages',
  '',
  `- [Request a quote](${SITE_URL}/quote/): send style, size, quantity and delivery country for a landed price.`,
  `- [All products](${SITE_URL}/products/): every category and style.`,
  `- [Minimum order quantities](${SITE_URL}/minimum-order-quantities/): typical minimum for each product.`,
  `- [Production times](${SITE_URL}/production-times/): typical lead time by product, counted from proof approval.`,
  `- [Free dielines](${SITE_URL}/free-dielines/): downloadable packaging dieline templates.`,
  `- [Packaging guides](${SITE_URL}/blog/): dielines, printing methods, measuring, minimum order, flexible pouch and choosing custom boxes guides.`,
  `- [Contact](${SITE_URL}/contact/): email and response times.`,
  '',
  '## Categories',
  '',
  ...D.CATS.map(c => `- [${c.n}](${SITE_URL}${catUrl(c)}): ${c.d}`),
  '',
  '## Industries',
  '',
  ...D.IND.map(x => `- [${x[1]} packaging](${SITE_URL}${indUrl(x)})`),
  ''
].join('\n'));
write('robots.txt', `User-agent: *\nAllow: /\nDisallow: /admin/\nSitemap: ${SITE_URL}/sitemap.xml\n`);

console.log(`Built ${pages.length} pages and ${IMAGES.size} images into ${path.basename(OUT)}/`);
