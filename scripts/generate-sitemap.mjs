// Regenerates public/sitemap.xml from the live data files.
// Canonical URLs only: www host, no trailing slash (except home),
// product guides under /reviews/, articles under /blog/ (no duplicates).
import { readFileSync, writeFileSync } from 'node:fs';
import { products } from '../src/data/products.js';
import { seedArticles } from '../src/data/articles.js';
import { mainCategories } from '../src/data/categories.js';
import { comparisons } from '../src/data/comparisons.js';
import { hubs, checklists } from '../src/data/hubs.js';

const SITE = 'https://www.capilorix.store';
const today = new Date().toISOString().slice(0, 10);

// Sitemap lastmod must be ISO YYYY-MM-DD. Data sources mix ISO dates with
// human dates like "December 2, 2026" — normalize everything, fall back to today.
function isoDate(value) {
  if (!value) return today;
  const s = String(value).trim();
  if (/^\d{4}-\d{2}-\d{2}/.test(s)) return s.slice(0, 10);
  const d = new Date(s);
  if (Number.isNaN(d.getTime())) return today;
  // Local components, not toISOString: "December 2, 2026" must stay 2026-12-02
  // in every timezone, not shift to the previous UTC day.
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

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
    lastmod: isoDate(p.publishedDate),
  })),
  ...seedArticles.map((a) => ({
    path: `/blog/${a.slug}`,
    priority: '0.8',
    changefreq: 'weekly',
    lastmod: isoDate(a.updatedAt || a.publishedAt),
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

// Legacy URL redirects (GSC "Not found" 2026-12-28): an old sitemap listed
// product reviews under /blog/<slug> and Google still tests those URLs,
// e.g. /blog/bgmgirl-natural-texture-crochet-hair-extensions-review (real
// page: /reviews/...). Product and article slugs never overlap, so explicit
// per-slug 308s are safe and cannot shadow a real page. Regenerated here so
// new products/articles are covered automatically; commit vercel.json with
// the sitemap. Two one-off dead slugs with no same-slug page redirect to the
// closest equivalent/hub instead of inventing a product page.
const articleSlugs = new Set(seedArticles.map((a) => a.slug));
const legacyRedirects = [
  ...products
    .filter((p) => !articleSlugs.has(p.slug))
    .map((p) => ({ source: `/blog/${p.slug}`, destination: `/reviews/${p.slug}`, permanent: true })),
  ...seedArticles.map((a) => ({
    source: `/reviews/${a.slug}`,
    destination: `/blog/${a.slug}`,
    permanent: true,
  })),
  {
    source: '/blog/biologique-recherche-lotion-p50-exfoliating-toner-review',
    destination: '/reviews/biologique-recherche-lotion-p50-1970-review',
    permanent: true,
  },
  {
    source: '/reviews/byredo-hair-perfume-review',
    destination: '/haircare',
    permanent: true,
  },
];
const isGeneratedLegacy = (r) =>
  (r.source.startsWith('/blog/') && r.destination.startsWith('/reviews/')) ||
  (r.source.startsWith('/reviews/') && r.destination.startsWith('/blog/')) ||
  r.source === '/reviews/byredo-hair-perfume-review';
const vercelPath = new URL('../vercel.json', import.meta.url);
const vercel = JSON.parse(readFileSync(vercelPath, 'utf8'));
const kept = (vercel.redirects || []).filter((r) => !isGeneratedLegacy(r));
vercel.redirects = [...kept, ...legacyRedirects];
writeFileSync(vercelPath, `${JSON.stringify(vercel, null, 2)}\n`);
console.log(`vercel.json legacy redirects: ${legacyRedirects.length} generated, ${kept.length} kept`);
