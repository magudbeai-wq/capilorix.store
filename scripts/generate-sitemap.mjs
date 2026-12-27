// Regenerates public/sitemap.xml from the live data files.
// Canonical URLs only: www host, no trailing slash (except home),
// product guides under /reviews/, articles under /blog/ (no duplicates).
import { writeFileSync } from 'node:fs';
import { products } from '../src/data/products.js';
import { seedArticles } from '../src/data/articles.js';
import { mainCategories } from '../src/data/categories.js';
import { comparisons } from '../src/data/comparisons.js';
import { hubs, checklists } from '../src/data/hubs.js';

const SITE = 'https://www.capilorix.store';
const today = new Date().toISOString().slice(0, 10);

const entries = [
  { path: '/', priority: '1.0', changefreq: 'daily' },
  { path: '/products', priority: '0.9', changefreq: 'daily' },
  { path: '/haircare', priority: '0.9', changefreq: 'weekly' },
  { path: '/skincare', priority: '0.9', changefreq: 'weekly' },
  { path: '/beauty-tools', priority: '0.9', changefreq: 'weekly' },
  { path: '/hair-tools', priority: '0.8', changefreq: 'weekly' },
  { path: '/blog', priority: '0.9', changefreq: 'daily' },
  { path: '/guides', priority: '0.8', changefreq: 'weekly' },
  { path: '/comparisons', priority: '0.8', changefreq: 'weekly' },
  ...comparisons.map((c) => ({
    path: `/comparisons/${c.slug}`,
    priority: '0.8',
    changefreq: 'weekly',
  })),
  ...mainCategories
    .filter((c) => !['haircare', 'skincare', 'beauty-tools', 'hair-tools'].includes(c.slug))
    .map((c) => ({ path: `/${c.slug}`, priority: '0.7', changefreq: 'weekly' })),
  ...products.map((p) => ({
    path: `/reviews/${p.slug}`,
    priority: '0.8',
    changefreq: 'weekly',
    lastmod: (p.publishedDate || today).slice(0, 10),
  })),
  ...seedArticles.map((a) => ({
    path: `/blog/${a.slug}`,
    priority: '0.8',
    changefreq: 'weekly',
    lastmod: (a.updatedAt || a.publishedAt || today).slice(0, 10),
  })),
  ...hubs.map((h) => ({ path: h.path, priority: '0.9', changefreq: 'weekly' })),
  ...checklists.map((c) => ({ path: c.path, priority: '0.8', changefreq: 'monthly' })),
  { path: '/authors/capilorix-editorial-team', priority: '0.6', changefreq: 'monthly' },
  { path: '/about', priority: '0.5', changefreq: 'monthly' },
  { path: '/how-we-review', priority: '0.5', changefreq: 'monthly' },
  { path: '/editorial-policy', priority: '0.4', changefreq: 'monthly' },
  { path: '/affiliate-disclosure', priority: '0.4', changefreq: 'monthly' },
  { path: '/privacy-policy', priority: '0.3', changefreq: 'monthly' },
  { path: '/terms', priority: '0.3', changefreq: 'monthly' },
  { path: '/contact', priority: '0.4', changefreq: 'monthly' },
];

const seen = new Set();
const urls = entries.filter((e) => {
  if (seen.has(e.path)) return false;
  seen.add(e.path);
  return true;
});

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (e) => `  <url>
    <loc>${SITE}${e.path}</loc>
    <lastmod>${e.lastmod || today}</lastmod>
    <changefreq>${e.changefreq}</changefreq>
    <priority>${e.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

writeFileSync(new URL('../public/sitemap.xml', import.meta.url), xml);
console.log(`sitemap.xml written: ${urls.length} URLs`);
