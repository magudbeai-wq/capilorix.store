// Capilorix Technical SEO Engine (Step 7)
// Dynamic Document Metadata, Open Graph, Canonical URLs, and JSON-LD Structured Data

import { productService } from './productService';
import { articleService } from './articleService';
import { mainCategories } from '../data/categories';
import { getAuthorById } from '../data/authors';
import { getMerchantStatus } from '../data/merchantStatus';
import { products } from '../data/products';
import { getComparison } from '../data/comparisons';
import { getHub, getChecklist } from '../data/hubs';

const SITE_URL = 'https://www.capilorix.store';
const DEFAULT_IMAGE = 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=1200&q=85';

export const seoService = {
  // Determine SEO metadata based on current pathname
  getMetadataForPath(pathname = '/') {
    const norm = pathname.endsWith('/') && pathname.length > 1 ? pathname.slice(0, -1) : pathname;

    // 1. Homepage
    if (norm === '' || norm === '/') {
      return {
        title: 'Capilorix | Choose by Benefit, Not by Photo — Hair, Skincare & Wig Guides',
        description: 'Hair care, skincare and beauty-device buying guides for US, UK, CA, AU and EU shoppers. Desk research, listed prices, disclosed affiliate links.',
        canonical: `${SITE_URL}/`,
        image: DEFAULT_IMAGE,
        type: 'website',
        schema: this.getHomepageSchema()
      };
    }

    // 2. Products Directory
    if (norm === '/products') {
      return {
        title: 'Beauty Products Directory | Capilorix',
        description: 'Browse skincare, haircare, cosmetics and body-care products compared by ingredients, features and listed merchant prices.',
        canonical: `${SITE_URL}/products`,
        image: DEFAULT_IMAGE,
        type: 'website',
        schema: this.getBreadcrumbSchema([
          { name: 'Home', url: SITE_URL },
          { name: 'Products Directory', url: `${SITE_URL}/products` }
        ])
      };
    }

    // 3. Comparisons Page
    if (norm === '/comparisons') {
      return {
        title: 'Beauty Product Comparisons (2026) | Capilorix',
        description: 'Side-by-side product comparisons evaluating active ingredients, molecular weight, skin tolerance, texture, and pricing across merchant listings.',
        canonical: `${SITE_URL}/comparisons`,
        image: DEFAULT_IMAGE,
        type: 'website',
        schema: this.getBreadcrumbSchema([
          { name: 'Home', url: SITE_URL },
          { name: 'Comparisons', url: `${SITE_URL}/comparisons` }
        ])
      };
    }

    // 3b. Curated A vs B comparison: /comparisons/:slug
    if (norm.startsWith('/comparisons/')) {
      const cmp = getComparison(norm.replace('/comparisons/', ''));
      const a = cmp && products.find((p) => p.slug === cmp.aSlug);
      const b = cmp && products.find((p) => p.slug === cmp.bSlug);
      if (cmp && a && b) {
        return {
          title: `${a.brand} vs ${b.brand}: Which Should You Choose? | Capilorix`,
          description: `${cmp.question} Benefit-first A vs B comparison: who each is for, ingredients, listed prices and verdict by use case. Affiliate links disclosed.`,
          canonical: `${SITE_URL}/comparisons/${cmp.slug}`,
          image: a.frontImage || a.image || DEFAULT_IMAGE,
          type: 'article',
          schema: this.getBreadcrumbSchema([
            { name: 'Home', url: SITE_URL },
            { name: 'Comparisons', url: `${SITE_URL}/comparisons` },
            { name: `${a.brand} vs ${b.brand}`, url: `${SITE_URL}/comparisons/${cmp.slug}` }
          ])
        };
      }
    }

    // 3c. Topical hubs / checklists / author
    const hub = getHub(norm.slice(1));
    if (hub && norm === hub.path) {
      return {
        title: `${hub.name} Guide: Routines, Comparisons & Listed Prices | Capilorix`,
        description: hub.description,
        canonical: `${SITE_URL}${hub.path}`,
        image: hub.image,
        type: 'website',
        schema: { '@context': 'https://schema.org', '@graph': [
          { '@type': 'CollectionPage', name: `${hub.name} hub`, description: hub.description, url: `${SITE_URL}${hub.path}` },
          this.getFaqSchema(hub.faqs),
          { '@type': 'BreadcrumbList', itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
            { '@type': 'ListItem', position: 2, name: hub.name, item: `${SITE_URL}${hub.path}` } ] },
        ].filter(Boolean) }
      };
    }
    if (norm.startsWith('/checklists/')) {
      const checklist = getChecklist(norm.replace('/checklists/', ''));
      if (checklist) return {
        title: `${checklist.title} (Free, No Email Needed) | Capilorix`,
        description: checklist.description,
        canonical: `${SITE_URL}${checklist.path}`,
        image: DEFAULT_IMAGE,
        type: 'article',
        schema: this.getBreadcrumbSchema([
          { name: 'Home', url: SITE_URL },
          { name: checklist.title, url: `${SITE_URL}${checklist.path}` } ])
      };
    }
    if (norm === '/authors/capilorix-editorial-team' || norm === '/authors') {
      return {
        title: 'Capilorix Editorial Team | Independent Beauty Research Editors',
        description: 'Meet the Capilorix Editorial Team: editors doing desk research on ingredients, features and listed prices. Not doctors, not a testing laboratory.',
        canonical: `${SITE_URL}/authors/capilorix-editorial-team`,
        image: `${SITE_URL}/pinterest-avatar.jpg`,
        type: 'profile',
        schema: { '@context': 'https://schema.org', '@graph': [
          { '@type': 'Organization', '@id': `${SITE_URL}/#organization`, name: 'Capilorix Editorial Team',
            url: `${SITE_URL}/authors/capilorix-editorial-team`,
            sameAs: ['https://www.pinterest.com/capilorix/'] },
          { '@type': 'ProfilePage', url: `${SITE_URL}/authors/capilorix-editorial-team` },
        ] }
      };
    }

    // 4. Guides Page
    if (norm === '/guides') {
      return {
        title: 'Beauty & Skincare Buying Guides (2026) | Capilorix Editorial',
        description: 'Plain-language beauty buying guides from the Capilorix Editorial Team: retinoids, ceramides, UV filters, and styling tools explained.',
        canonical: `${SITE_URL}/guides`,
        image: DEFAULT_IMAGE,
        type: 'website',
        schema: this.getBreadcrumbSchema([
          { name: 'Home', url: SITE_URL },
          { name: 'Guides', url: `${SITE_URL}/guides` }
        ])
      };
    }

    // 5. Reviews / Blog Hub
    if (norm === '/reviews' || norm === '/blog') {
      return {
        title: 'Product Guides & Ingredient Explainers | Capilorix',
        description: 'Independent product guides and ingredient explainers, with listed merchant prices and disclosed affiliate links.',
        canonical: `${SITE_URL}/blog`,
        image: DEFAULT_IMAGE,
        type: 'website',
        schema: this.getBreadcrumbSchema([
          { name: 'Home', url: SITE_URL },
          { name: 'Editorial Reviews', url: `${SITE_URL}/blog` }
        ])
      };
    }

    // 6. Individual Article or Review: /blog/:slug or /reviews/:slug
    if (norm.startsWith('/blog/') || norm.startsWith('/reviews/')) {
      const slug = norm.replace(/^\/(blog|reviews)\//, '');
      
      // Check CMS Article first
      const article = articleService.getArticleBySlug(slug);
      if (article) {
        const author = getAuthorById(article.authorId);
        return {
          title: article.metaTitle || `${article.title} | Capilorix`,
          description: article.metaDescription || article.excerpt,
          canonical: article.canonicalUrl || `${SITE_URL}/blog/${article.slug}`,
          image: article.coverImage || DEFAULT_IMAGE,
          type: 'article',
          schema: this.getArticleSchema(article, author)
        };
      }

      // Check Product Review
      const product = productService.getProductBySlug(slug);
      if (product) {
        return {
          title: `${product.name} guide & listed price | Capilorix`,
          description: product.blogSummary || product.description,
          canonical: `${SITE_URL}/reviews/${product.slug}`,
          image: product.frontImage || product.image || DEFAULT_IMAGE,
          type: 'product',
          schema: this.getProductSchema(product)
        };
      }
    }

    // 7. 8 Main Categories
    const matchedCategory = mainCategories.find(c => '/' + c.slug === norm);
    if (matchedCategory) {
      return {
        title: matchedCategory.seoTitle,
        description: matchedCategory.seoDescription,
        canonical: `${SITE_URL}/${matchedCategory.slug}`,
        image: matchedCategory.image || DEFAULT_IMAGE,
        type: 'website',
        schema: this.getCategorySchema(matchedCategory)
      };
    }

    // 8. Trust & Policy Pages
    if (norm === '/editorial-policy') {
      return {
        title: 'Editorial Policy | Capilorix',
        description: 'How Capilorix researches products: commercial independence, honest desk research, and disclosed affiliate links.',
        canonical: `${SITE_URL}/editorial-policy`,
        image: DEFAULT_IMAGE,
        type: 'website',
        schema: null
      };
    }

    if (norm === '/how-we-review') {
      return {
        title: 'How We Review Beauty Products | Capilorix Methodology',
        description: 'How Capilorix researches products: published ingredients, features, listed prices and merchant terms. Desk research by editors, not lab testing.',
        canonical: `${SITE_URL}/how-we-review`,
        image: DEFAULT_IMAGE,
        type: 'website',
        schema: null
      };
    }

    if (norm === '/affiliate-disclosure' || norm === '/disclosure') {
      return {
        title: 'FTC Affiliate Disclosure & Commercial Transparency | Capilorix',
        description: 'Full disclosure of our affiliate relationships with CJ Affiliate, Impact.com, and retail merchants. Reader-supported, editorially independent.',
        canonical: `${SITE_URL}/affiliate-disclosure`,
        image: DEFAULT_IMAGE,
        type: 'website',
        schema: null
      };
    }

    if (norm === '/privacy-policy' || norm === '/privacy') {
      return {
        title: 'Privacy Policy (GDPR / CCPA) | Capilorix',
        description: 'Learn how Capilorix protects your personal data, browser cookies, and privacy rights across our international digital publications.',
        canonical: `${SITE_URL}/privacy-policy`,
        image: DEFAULT_IMAGE,
        type: 'website',
        schema: null
      };
    }

    if (norm === '/terms') {
      return {
        title: 'Terms of Service & Medical Disclaimer | Capilorix',
        description: 'Capilorix website terms of service, acceptable use, and cosmetic/medical informational disclaimers.',
        canonical: `${SITE_URL}/terms`,
        image: DEFAULT_IMAGE,
        type: 'website',
        schema: null
      };
    }

    if (norm === '/contact') {
      return {
        title: 'Contact the Editorial Team | Capilorix',
        description: 'Get in touch with the Capilorix Editorial Team.',
        canonical: `${SITE_URL}/contact`,
        image: DEFAULT_IMAGE,
        type: 'website',
        schema: null
      };
    }

    if (norm === '/about') {
      return {
        title: 'About Capilorix | Independent Beauty Editorial Team',
        description: 'Capilorix is an independent beauty research publication covering hair care, skincare and beauty devices. Desk research by editors, not a testing laboratory.',
        canonical: `${SITE_URL}/about`,
        image: DEFAULT_IMAGE,
        type: 'website',
        schema: this.getBreadcrumbSchema([
          { name: 'Home', url: SITE_URL },
          { name: 'About', url: `${SITE_URL}/about` }
        ])
      };
    }

    // Subcategory pages: /skincare/serums etc. Canonicalise to the parent
    // category to avoid thin duplicate pages competing in search.
    for (const c of mainCategories) {
      if (norm.startsWith(`/${c.slug}/`)) {
        return {
          title: c.seoTitle,
          description: c.seoDescription,
          canonical: `${SITE_URL}/${c.slug}`,
          image: c.image || DEFAULT_IMAGE,
          type: 'website',
          schema: this.getCategorySchema(c)
        };
      }
    }

    // Admin / outbound redirect routes must never be indexed.
    if (norm.startsWith('/admin') || norm.startsWith('/go/')) {
      return {
        title: 'Capilorix',
        description: 'Capilorix beauty guides.',
        canonical: `${SITE_URL}/`,
        image: DEFAULT_IMAGE,
        type: 'website',
        robots: 'noindex, nofollow',
        schema: null
      };
    }

    // Unknown route: real 404 view in App, noindex, and NO canonical —
    // canonicalising a 404 to the homepage confuses indexing (GSC live test).
    return {
      title: 'Page not found | Capilorix',
      description: 'This page could not be found. Browse hair care, skincare and beauty-device guides on Capilorix.',
      canonical: null,
      image: DEFAULT_IMAGE,
      type: 'website',
      robots: 'noindex, follow',
      schema: null
    };
  },

  // Apply metadata to DOM (document.title, meta tags, and JSON-LD script)
  applyMetadata(pathname) {
    if (typeof document === 'undefined') return;

    const meta = this.getMetadataForPath(pathname);

    // 1. Title
    document.title = meta.title;

    // 2. Description (Strictly capped to 155 chars to satisfy Bing & Google SEO guidelines)
    let safeDesc = meta.description || '';
    if (safeDesc.length > 155) {
      safeDesc = safeDesc.substring(0, 152).trim() + '...';
    }
    let descEl = document.querySelector('meta[name="description"]');
    if (!descEl) {
      descEl = document.createElement('meta');
      descEl.name = 'description';
      document.head.appendChild(descEl);
    }
    descEl.setAttribute('content', safeDesc);

    // 3. Canonical
    let canonicalEl = document.querySelector('link[rel="canonical"]');
    if (!canonicalEl) {
      canonicalEl = document.createElement('link');
      canonicalEl.rel = 'canonical';
      document.head.appendChild(canonicalEl);
    }
    if (meta.canonical) {
      canonicalEl.setAttribute('href', meta.canonical);
    } else {
      canonicalEl.remove();
    }

    // 3b. Robots
    let robotsEl = document.querySelector('meta[name="robots"]');
    if (!robotsEl) {
      robotsEl = document.createElement('meta');
      robotsEl.name = 'robots';
      document.head.appendChild(robotsEl);
    }
    robotsEl.setAttribute('content', meta.robots || 'index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1');

    // 4. Open Graph
    this.setMetaProperty('og:title', meta.title);
    this.setMetaProperty('og:description', safeDesc);
    this.setMetaProperty('og:url', meta.canonical || '');
    this.setMetaProperty('og:image', meta.image);
    this.setMetaProperty('og:type', meta.type);
    this.setMetaProperty('og:site_name', 'Capilorix');
    this.setMetaProperty('og:locale', 'en_US');
    this.setMetaProperty('og:image:alt', meta.title);

    // 5. Twitter
    this.setMetaProperty('twitter:title', meta.title);
    this.setMetaProperty('twitter:description', safeDesc);
    this.setMetaProperty('twitter:image', meta.image);
    this.setMetaProperty('twitter:card', 'summary_large_image');
    this.setMetaProperty('twitter:image:alt', meta.title);

    // 6. JSON-LD Structured Data
    let scriptEl = document.getElementById('capilorix-dynamic-jsonld');
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = 'capilorix-dynamic-jsonld';
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }

    if (meta.schema) {
      scriptEl.textContent = JSON.stringify(meta.schema, null, 2);
    } else {
      scriptEl.textContent = '';
    }
  },

  setMetaProperty(property, content) {
    let el = document.querySelector(`meta[property="${property}"]`) || document.querySelector(`meta[name="${property}"]`);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute('property', property);
      document.head.appendChild(el);
    }
    el.setAttribute('content', content || '');
  },

  // Schema Generators
  getHomepageSchema() {
    return {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Organization',
          '@id': `${SITE_URL}/#organization`,
          'name': 'Capilorix',
          'url': SITE_URL,
          'logo': `${SITE_URL}/pinterest-avatar.jpg`,
          'description': 'Independent beauty guide comparing ingredients, features and listed merchant prices. Desk research by editors, not a testing laboratory.',
          'sameAs': [
            'https://www.pinterest.com/capilorix/'
          ]
        },
        {
          '@type': 'WebSite',
          '@id': `${SITE_URL}/#website`,
          'url': SITE_URL,
          'name': 'Capilorix Beauty Editorial',
          'publisher': { '@id': `${SITE_URL}/#organization` },
          'potentialAction': {
            '@type': 'SearchAction',
            'target': `${SITE_URL}/products?search={search_term_string}`,
            'query-input': 'required name=search_term_string'
          }
        }
      ]
    };
  },

  getFaqSchema(faqs = []) {
    if (!faqs.length) return null;
    return {
      '@type': 'FAQPage',
      'mainEntity': faqs.map((f) => ({
        '@type': 'Question',
        'name': f.question || f.q,
        'acceptedAnswer': { '@type': 'Answer', 'text': f.answer || f.a }
      }))
    };
  },

  getBreadcrumbSchema(items = []) {
    return {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      'itemListElement': items.map((item, index) => ({
        '@type': 'ListItem',
        'position': index + 1,
        'name': item.name,
        'item': item.url
      }))
    };
  },

  getArticleSchema(article, author) {
    const graph = [{
      '@type': 'Article',
      'headline': article.title,
      'description': article.excerpt || article.metaDescription,
      'image': article.coverImage,
      'datePublished': article.publishedAt,
      'dateModified': article.updatedAt || article.publishedAt,
      'author': {
        '@type': 'Organization',
        'name': author.name,
        'url': `${SITE_URL}/authors/capilorix-editorial-team`
      },
      'publisher': {
        '@type': 'Organization',
        'name': 'Capilorix',
        'url': SITE_URL
      },
      'mainEntityOfPage': {
        '@type': 'WebPage',
        '@id': article.canonicalUrl || `${SITE_URL}/blog/${article.slug}`
      }
    }];
    const faq = this.getFaqSchema(article.faqs || []);
    if (faq) graph.push(faq);
    graph.push({
      '@type': 'BreadcrumbList',
      'itemListElement': [
        { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': SITE_URL },
        { '@type': 'ListItem', 'position': 2, 'name': 'Guides', 'item': `${SITE_URL}/blog` },
        { '@type': 'ListItem', 'position': 3, 'name': article.title, 'item': article.canonicalUrl || `${SITE_URL}/blog/${article.slug}` }
      ]
    });
    return { '@context': 'https://schema.org', '@graph': graph };
  },

  getProductSchema(product) {
    const status = getMerchantStatus(product.merchant);
    const schema = {
      '@type': 'Product',
      'name': product.name,
      'image': product.frontImage || product.image,
      'description': product.description,
      'brand': { '@type': 'Brand', 'name': product.brand },
      'sku': product.sku || undefined
    };
    // Only advertise an offer when the merchant link is actually live.
    // No aggregateRating: we have no verified review counts.
    if (status !== 'unavailable' && (product.affiliateUrl || product.buyUrl)) {
      schema.offers = {
        '@type': 'Offer',
        'price': product.price,
        'priceCurrency': product.currency === '£' ? 'GBP' : product.currency === '€' ? 'EUR' : 'USD',
        'url': `${SITE_URL}/reviews/${product.slug}`,
        'seller': { '@type': 'Organization', 'name': product.merchant }
      };
    }
    return {
      '@context': 'https://schema.org',
      '@graph': [
        schema,
        {
          '@type': 'BreadcrumbList',
          'itemListElement': [
            { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': SITE_URL },
            { '@type': 'ListItem', 'position': 2, 'name': 'Products', 'item': `${SITE_URL}/products` },
            { '@type': 'ListItem', 'position': 3, 'name': product.name, 'item': `${SITE_URL}/reviews/${product.slug}` }
          ]
        }
      ]
    };
  },

  getCategorySchema(category) {
    const graph = [
      {
        '@type': 'CollectionPage',
        'name': category.name,
        'description': category.seoDescription,
        'url': `${SITE_URL}/${category.slug}`,
        'mainEntity': {
          '@type': 'ItemList',
          'name': `${category.name} product guides`,
          'itemListOrder': 'https://schema.org/ItemListOrderDescending'
        }
      },
      {
        '@type': 'BreadcrumbList',
        'itemListElement': [
          { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': SITE_URL },
          { '@type': 'ListItem', 'position': 2, 'name': category.name, 'item': `${SITE_URL}/${category.slug}` }
        ]
      }
    ];
    const faq = this.getFaqSchema(category.faqs || []);
    if (faq) graph.push(faq);
    return { '@context': 'https://schema.org', '@graph': graph };
  }
};

