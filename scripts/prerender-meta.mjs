// Build-time per-route meta prerender for the SPA.
// After `vite build`, writes dist/<route>/index.html for every canonical
// route with route-specific title, description, canonical, OG/Twitter tags
// and JSON-LD, so crawlers and social scrapers that do not run JS still
// see correct metadata. Vercel serves these static files before the SPA
// rewrite in vercel.json. The React app then hydrates the same shell.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { products } from '../src/data/products.js';
import { seedArticles } from '../src/data/articles.js';
import { mainCategories } from '../src/data/categories.js';
import { getMerchantStatus } from '../src/data/merchantStatus.js';
import { comparisons } from '../src/data/comparisons.js';
import { hubs, checklists } from '../src/data/hubs.js';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const shellPath = join(dist, 'index.html');
if (!existsSync(shellPath)) {
  console.error('prerender-meta: dist/index.html missing, run vite build first');
  process.exit(1);
}
const shell = readFileSync(shellPath, 'utf8');
const SITE = 'https://www.capilorix.store';
const DEFAULT_IMAGE = `${SITE}/pinterest-cover.jpg`;

const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const trimDesc = (s = '') => (s.length > 155 ? `${s.slice(0, 152).trim()}...` : s);

const breadcrumb = (items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: item.name,
    item: item.url,
  })),
});

const faqSchema = (faqs = []) =>
  faqs.length
    ? {
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.question || f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.answer || f.a },
        })),
      }
    : null;

const routes = [];
const add = (path, title, description, image, type, graph, opts = {}) =>
  routes.push({ path, title, description: trimDesc(description), image: image || DEFAULT_IMAGE, type, graph, ...opts });

add('/', 'Capilorix | Hair Care, Skincare & Beauty Device Guides',
  'Hair care, skincare and beauty-device buying guides for US, UK, CA, AU and EU shoppers. Desk research, listed prices, disclosed affiliate links.',
  DEFAULT_IMAGE, 'website', null);
add('/products', 'Beauty Products Directory | Capilorix',
  'Browse hair care, skincare and beauty-device products compared by ingredients, features and listed merchant prices.',
  DEFAULT_IMAGE, 'website', [breadcrumb([{ name: 'Home', url: SITE }, { name: 'Products', url: `${SITE}/products` }])]);
add('/blog', 'Product Guides & Ingredient Explainers | Capilorix',
  'Independent product guides and ingredient explainers, with listed merchant prices and disclosed affiliate links.',
  DEFAULT_IMAGE, 'website', [breadcrumb([{ name: 'Home', url: SITE }, { name: 'Guides', url: `${SITE}/blog` }])]);
add('/reviews', 'Product Reviews & Guides | Capilorix',
  'Hair care, skincare and beauty-device product guides compared by benefit, ingredients, features and listed merchant prices.',
  DEFAULT_IMAGE, 'website', [breadcrumb([{ name: 'Home', url: SITE }, { name: 'Reviews', url: `${SITE}/reviews` }])]);
add('/guides', 'Beauty Buying Guides | Capilorix Editorial',
  'Plain-language hair care, skincare and beauty-device buying guides from the Capilorix Editorial Team.',
  DEFAULT_IMAGE, 'website', [breadcrumb([{ name: 'Home', url: SITE }, { name: 'Guides', url: `${SITE}/guides` }])]);
add('/comparisons', 'Beauty Product Comparisons | Capilorix',
  'Side-by-side comparisons of ingredients, features and listed merchant prices.',
  DEFAULT_IMAGE, 'website', [breadcrumb([{ name: 'Home', url: SITE }, { name: 'Comparisons', url: `${SITE}/comparisons` }])]);

for (const cmp of comparisons) {
  const a = products.find((p) => p.slug === cmp.aSlug);
  const b = products.find((p) => p.slug === cmp.bSlug);
  if (!a || !b) continue;
  add(`/comparisons/${cmp.slug}`,
    `${a.brand} vs ${b.brand}: Which Should You Choose? | Capilorix`,
    `${cmp.question} Benefit-first A vs B comparison: who each is for, ingredients, listed prices and verdict by use case. Affiliate links disclosed.`,
    a.frontImage || a.image, 'article',
    [breadcrumb([
      { name: 'Home', url: SITE },
      { name: 'Comparisons', url: `${SITE}/comparisons` },
      { name: `${a.brand} vs ${b.brand}`, url: `${SITE}/comparisons/${cmp.slug}` },
    ])]);
}

for (const c of mainCategories) {
  const graph = [
    { '@type': 'CollectionPage', name: c.name, description: c.seoDescription, url: `${SITE}/${c.slug}` },
    breadcrumb([{ name: 'Home', url: SITE }, { name: c.name, url: `${SITE}/${c.slug}` }]),
  ];
  const faq = faqSchema(c.faqs || []);
  if (faq) graph.push(faq);
  add(`/${c.slug}`, c.seoTitle, c.seoDescription, c.image, 'website', graph);
}

const slugify = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
for (const c of mainCategories) {
  for (const sub of c.subcategories || []) {
    add(`/${c.slug}/${slugify(sub)}`, `${sub} | ${c.name} Guides | Capilorix`,
      `${sub} guides within ${c.name.toLowerCase()} at Capilorix: benefit-first comparisons, ingredients and listed merchant prices.`,
      c.image, 'website', null, { canonicalPath: `/${c.slug}` });
  }
}

for (const p of products) {
  const status = getMerchantStatus(p.merchant);
  const schema = {
    '@type': 'Product',
    name: p.name,
    image: p.frontImage || p.image,
    description: p.description,
    brand: { '@type': 'Brand', name: p.brand },
    sku: p.sku || undefined,
  };
  if (status !== 'unavailable' && p.affiliateUrl) {
    schema.offers = {
      '@type': 'Offer',
      price: p.price,
      priceCurrency: p.currency === '£' ? 'GBP' : p.currency === '€' ? 'EUR' : 'USD',
      url: `${SITE}/reviews/${p.slug}`,
      seller: { '@type': 'Organization', name: p.merchant },
    };
  }
  add(`/reviews/${p.slug}`, `${p.name} guide & listed price | Capilorix`,
    p.blogSummary || p.description, p.frontImage || p.image, 'product',
    [schema, breadcrumb([
      { name: 'Home', url: SITE },
      { name: 'Products', url: `${SITE}/products` },
      { name: p.name, url: `${SITE}/reviews/${p.slug}` },
    ])]);
}

for (const a of seedArticles) {
  const graph = [{
    '@type': 'Article',
    headline: a.title,
    description: a.excerpt || a.metaDescription,
    image: a.coverImage,
    datePublished: a.publishedAt,
    dateModified: a.updatedAt || a.publishedAt,
    author: { '@type': 'Organization', name: 'Capilorix Editorial Team', url: `${SITE}/authors/capilorix-editorial-team` },
    publisher: { '@type': 'Organization', name: 'Capilorix', url: SITE },
    mainEntityOfPage: { '@type': 'WebPage', '@id': `${SITE}/blog/${a.slug}` },
  }];
  const faq = faqSchema(a.faqs || []);
  if (faq) graph.push(faq);
  graph.push(breadcrumb([
    { name: 'Home', url: SITE },
    { name: 'Guides', url: `${SITE}/blog` },
    { name: a.title, url: `${SITE}/blog/${a.slug}` },
  ]));
  add(`/blog/${a.slug}`, a.metaTitle || `${a.title} | Capilorix`,
    a.metaDescription || a.excerpt, a.coverImage, 'article', graph);
}

for (const hub of hubs) {
  const graph = [
    { '@type': 'CollectionPage', name: `${hub.name} hub`, description: hub.description, url: `${SITE}${hub.path}` },
    breadcrumb([{ name: 'Home', url: SITE }, { name: hub.name, url: `${SITE}${hub.path}` }]),
  ];
  const faq = faqSchema(hub.faqs || []);
  if (faq) graph.push(faq);
  add(hub.path, `${hub.name} Guide: Routines, Comparisons & Listed Prices | Capilorix`,
    hub.description, hub.image, 'website', graph);
}
for (const c of checklists) {
  add(c.path, `${c.title} (Free, No Email Needed) | Capilorix`, c.description,
    DEFAULT_IMAGE, 'article',
    [{ '@type': 'Article', headline: c.headline, description: c.description,
       author: { '@type': 'Organization', name: 'Capilorix Editorial Team', url: `${SITE}/authors/capilorix-editorial-team` },
       publisher: { '@type': 'Organization', name: 'Capilorix', url: SITE, sameAs: ['https://www.pinterest.com/capilorix/'] } },
     breadcrumb([{ name: 'Home', url: SITE }, { name: c.title, url: `${SITE}${c.path}` }])]);
}
add('/authors/capilorix-editorial-team',
  'Capilorix Editorial Team | Independent Beauty Research Editors',
  'Meet the Capilorix Editorial Team: editors doing desk research on ingredients, features and listed prices. Not doctors, not a testing laboratory.',
  `${SITE}/pinterest-avatar.jpg`, 'profile',
  [{ '@type': 'Organization', '@id': `${SITE}/#organization`, name: 'Capilorix Editorial Team',
     url: `${SITE}/authors/capilorix-editorial-team`, sameAs: ['https://www.pinterest.com/capilorix/'] },
   { '@type': 'ProfilePage', url: `${SITE}/authors/capilorix-editorial-team` },
   breadcrumb([{ name: 'Home', url: SITE }, { name: 'Capilorix Editorial Team', url: `${SITE}/authors/capilorix-editorial-team` }])]);

const staticPages = [
  ['/about', 'About Capilorix | Independent Beauty Editorial Team', 'Capilorix is an independent beauty research publication covering hair care, skincare and beauty devices. Desk research by editors, not a testing laboratory.'],
  ['/how-we-review', 'How We Review | Capilorix Methodology', 'How Capilorix researches products: published ingredients, features, listed prices and merchant terms. Desk research by editors, not lab testing.'],
  ['/editorial-policy', 'Editorial Policy | Capilorix', 'How Capilorix researches products: commercial independence, honest desk research, and disclosed affiliate links.'],
  ['/affiliate-disclosure', 'Affiliate Disclosure | Capilorix', 'Disclosure of Capilorix affiliate relationships. Reader-supported, editorially independent.'],
  ['/privacy-policy', 'Privacy Policy | Capilorix', 'How Capilorix handles personal data, cookies and privacy rights.'],
  ['/terms', 'Terms of Service | Capilorix', 'Capilorix terms of service and cosmetic/medical informational disclaimers.'],
  ['/contact', 'Contact the Editorial Team | Capilorix', 'Get in touch with the Capilorix Editorial Team.'],
];
for (const [path, title, description] of staticPages) {
  add(path, title, description, DEFAULT_IMAGE, 'website',
    [breadcrumb([{ name: 'Home', url: SITE }, { name: title.split('|')[0].trim(), url: `${SITE}${path}` }])]);
}

function render(route) {
  const canonical = route.canonicalPath ? `${SITE}${route.canonicalPath}`
    : route.path === '/' ? `${SITE}/` : `${SITE}${route.path}`;
  let html = shell;
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${esc(route.title)}</title>`);
  html = html.replace(/(<meta name="title" content=")[^"]*(")/, `$1${esc(route.title)}$2`);
  html = html.replace(/(<meta name="description"\s+content=")[^"]*(")/, `$1${esc(route.description)}$2`);
  html = html.replace(/(<link rel="canonical" href=")[^"]*(")/, `$1${canonical}$2`);
  html = html.replace(/(<meta name="robots" content=")[^"]*(")/,
    '$1index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1$2');
  html = html.replace(/(<meta property="og:type" content=")[^"]*(")/, `$1${route.type}$2`);
  html = html.replace(/(<meta property="og:url" content=")[^"]*(")/, `$1${canonical}$2`);
  html = html.replace(/(<meta property="og:title" content=")[^"]*(")/, `$1${esc(route.title)}$2`);
  html = html.replace(/(<meta property="og:description"\s+content=")[^"]*(")/, `$1${esc(route.description)}$2`);
  html = html.replace(/(<meta property="og:image" content=")[^"]*(")/, `$1${esc(route.image)}$2`);
  html = html.replace(/(<meta property="twitter:url" content=")[^"]*(")/, `$1${canonical}$2`);
  html = html.replace(/(<meta property="twitter:title" content=")[^"]*(")/, `$1${esc(route.title)}$2`);
  html = html.replace(/(<meta property="twitter:description"\s+content=")[^"]*(")/, `$1${esc(route.description)}$2`);
  html = html.replace(/(<meta property="twitter:image" content=")[^"]*(")/, `$1${esc(route.image)}$2`);
  if (route.graph) {
    const jsonld = JSON.stringify({ '@context': 'https://schema.org', '@graph': route.graph });
    html = html.replace('</head>', `  <script type="application/ld+json">${jsonld}</script>\n</head>`);
  }
  return html;
}

let written = 0;
for (const route of routes) {
  if (route.path === '/') {
    writeFileSync(shellPath, render(route));
  } else {
    const dir = join(dist, route.path);
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, 'index.html'), render(route));
  }
  written += 1;
}
// True 404: Vercel serves dist/404.html with a 404 status for unknown routes
// (vercel.json no longer rewrites everything to the homepage shell).
let notFound = shell;
notFound = notFound.replace(/<title>[^<]*<\/title>/, '<title>Page not found | Capilorix</title>');
notFound = notFound.replace(/(<meta name="robots" content=")[^"]*(")/, '$1noindex, follow$2');
notFound = notFound.replace(/\s*<link rel="canonical"[^>]*>/, '');
notFound = notFound.replace(/(<meta property="og:url" content=")[^"]*(")/, '$1$2');
notFound = notFound.replace(/(<meta property="twitter:url" content=")[^"]*(")/, '$1$2');
writeFileSync(join(dist, '404.html'), notFound);

console.log(`prerender-meta: wrote ${written} route HTML files + 404.html`);
