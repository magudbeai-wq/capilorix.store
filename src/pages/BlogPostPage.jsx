import React, { useState } from 'react';
import { articleService } from '../services/articleService';
import { productService } from '../services/productService';
import { authors, getAuthorById } from '../data/authors';
import ProductReviewTemplate from '../components/ProductReviewTemplate';
import {
  Check,
  X,
  ExternalLink,
  Clock,
  Calendar,
  ShieldCheck,
  Award,
  Tag,
  ArrowLeft,
  ArrowRight,
  Share2,
  CheckCircle2,
  Sparkles,
  ShoppingBag,
  HelpCircle,
  FileCheck
} from 'lucide-react';
import BuyButton from '../components/BuyButton';

export default function BlogPostPage({ slug, navigateTo }) {
  // Check if slug matches a CMS Article or a Product Review
  const article = articleService.getArticleBySlug(slug);
  const products = productService.getProducts();
  const product = productService.getProductBySlug(slug) || products[0];

  const [shared, setShared] = useState(false);
  const [heroImg, setHeroImg] = useState(product ? (product.frontImage || product.image) : '');

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: article ? article.title : (product.blogTitle || product.name),
        url: window.location.href
      }).catch(() => { });
    } else {
      navigator.clipboard.writeText(window.location.href);
      setShared(true);
      setTimeout(() => setShared(false), 2500);
    }
  };

  // If this is an editorial CMS article (Roundup, Comparison, Guide)
  if (article) {
    const author = getAuthorById(article.authorId);
    const reviewer = getAuthorById(article.reviewerId || 'capilorix-editorial-team');
    
    // Resolve assigned products
    const assignedProducts = (article.assignedProductIds || [])
      .map((id) => productService.getProductById(id) || productService.getProductBySlug(id))
      .filter(Boolean);

    const relatedArticles = articleService.getPublishedArticles()
      .filter((a) => a.id !== article.id)
      .slice(0, 3);

    return (
      <article className="bg-[#FAF7F2] min-h-screen text-[#211D19] py-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Breadcrumb Navigation */}
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#6F655B] mb-6">
            <div className="flex items-center gap-2">
              <button onClick={() => navigateTo('/')} className="hover:text-[#211D19]">Home</button>
              <span>/</span>
              <button onClick={() => navigateTo('/blog')} className="hover:text-[#211D19]">Editorial</button>
              <span>/</span>
              <span className="capitalize">{article.category}</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleShare}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FFFFFF] border border-[#E9DFCE] text-xs text-[#4F4A46] hover:text-[#211D19] transition-colors"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>{shared ? 'Link Copied!' : 'Share'}</span>
              </button>
            </div>
          </div>

          {/* Article Header & Masthead */}
          <header className="mb-8 space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="px-3 py-1 rounded-full bg-[#211D19] text-white font-mono font-bold uppercase tracking-wider text-xs">
                {article.articleType}
              </span>
              <span className="px-3 py-1 rounded-full bg-[#FFFFFF] border border-[#D4C3A3] text-[#75592F] font-semibold uppercase tracking-wider text-xs capitalize">
                {article.category}
              </span>
              <span className="text-[#6F655B] flex items-center gap-1 font-mono">
                <Clock className="w-3.5 h-3.5" />
                {article.readTime}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-serif font-black text-[#211D19] leading-tight">
              {article.title}
            </h1>

            {article.subtitle && (
              <p className="text-base sm:text-lg text-[#4F4A46] font-light leading-relaxed">
                {article.subtitle}
              </p>
            )}

            {/* E-E-A-T Author & Reviewer Badge */}
            <div className="pt-4 border-t border-[#E9DFCE] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <img loading="lazy" decoding="async" width="800" height="800"
                  src={author.avatar}
                  alt={author.name}
                  className="w-11 h-11 rounded-full object-cover border border-[#D4C3A3]"
                />
                <div>
                  <div className="text-xs font-bold text-[#211D19]">{author.name}</div>
                  <div className="text-xs text-[#6F655B]">{author.title}</div>
                </div>
              </div>

              <div className="flex items-center gap-2 p-2.5 rounded-xl bg-[#FFFFFF] border border-[#E9DFCE] text-xs text-[#4F4A46]">
                <FileCheck className="w-4 h-4 text-[#2A6E3B] shrink-0" />
                <div>
                  <span className="font-semibold text-[#211D19]">Medically Reviewed:</span> {reviewer.name}
                </div>
              </div>
            </div>
          </header>

          {/* Hero Cover Image */}
          <div className="mb-10 rounded-3xl overflow-hidden border border-[#E9DFCE] shadow-md bg-[#FAF7F2]">
            <img loading="lazy" decoding="async" width="800" height="800"
              src={article.coverImage}
              alt={article.title}
              className="w-full h-80 sm:h-[450px] object-cover"
            />
          </div>

          {/* FTC Editorial Transparency Notice */}
          <div className="mb-10 p-4 rounded-2xl bg-[#FFFFFF] border border-[#D4C3A3] text-xs text-[#4F4A46] flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-[#84683C] shrink-0 mt-0.5" />
            <div className="leading-relaxed">
              <span className="font-bold text-[#211D19]">Reader-supported:</span> Our editorial research is independent. When you purchase through our affiliate links, we may receive a commission at no extra cost to you.
            </div>
          </div>

          {/* Assigned Products Showcase / Decision Matrix */}
          {assignedProducts.length > 0 && (
            <section className="mb-12 space-y-6">
              <div className="border-b border-[#E9DFCE] pb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-[#84683C] font-mono">
                  Editorial Selections
                </span>
                <h2 className="text-2xl font-serif font-black text-[#211D19]">
                  Formulas Compared in this Guide
                </h2>
              </div>

              <div className="space-y-6">
                {assignedProducts.map((p, idx) => (
                  <div key={p.id} className="bg-[#FFFFFF] rounded-2xl border border-[#E9DFCE] p-6 shadow-xs space-y-4">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        <span className="w-8 h-8 rounded-full bg-[#211D19] text-white flex items-center justify-center font-serif font-bold text-sm shrink-0">
                          #{idx + 1}
                        </span>
                        <div>
                          <div className="text-xs font-mono text-[#84683C] uppercase font-bold">{p.brand}</div>
                          <h3 className="text-lg font-serif font-bold text-[#211D19]">{p.name}</h3>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <div className="text-right">
                          <div className="text-lg font-serif font-black text-[#211D19]">
                            {p.currency || '$'}{p.price}
                          </div>
                          <div className="text-xs text-[#6F655B] font-mono">
                            Partner: {p.merchant}
                          </div>
                        </div>

                        <BuyButton product={p} label="Check Price" className="px-4 py-2.5 rounded-xl bg-[#211D19] text-white text-xs font-semibold hover:bg-[#2C2926] transition-all flex items-center gap-1.5 shadow-sm" />
                      </div>
                    </div>

                    <p className="text-xs text-[#4F4A46] leading-relaxed">
                      {p.description}
                    </p>

                    {/* Pros & Cons pills */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs">
                      {p.pros && p.pros.length > 0 && (
                        <div className="p-3 rounded-xl bg-green-50/50 border border-green-100 space-y-1">
                          <div className="font-bold text-green-900 text-xs uppercase">Key Advantage</div>
                          <div className="text-green-800 text-xs">{p.pros[0]}</div>
                        </div>
                      )}
                      {p.cons && p.cons.length > 0 && (
                        <div className="p-3 rounded-xl bg-amber-50/50 border border-amber-100 space-y-1">
                          <div className="font-bold text-amber-900 text-xs uppercase">Consideration</div>
                          <div className="text-amber-800 text-xs">{p.cons[0]}</div>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Article Content Sections */}
          <div className="space-y-8 text-sm text-[#2C2926] leading-relaxed">
            {article.contentSections && article.contentSections.map((sec, idx) => (
              <div key={idx} className="space-y-3">
                <h2 className="text-2xl font-serif font-bold text-[#211D19]">
                  {sec.heading}
                </h2>
                <div className="whitespace-pre-line text-xs sm:text-sm text-[#4F4A46] font-light leading-relaxed">
                  {sec.body}
                </div>
              </div>
            ))}
          </div>

          {/* Pros & Cons Summary Matrix */}
          {((article.pros && article.pros.length > 0) || (article.cons && article.cons.length > 0)) && (
            <div className="my-10 p-6 rounded-3xl bg-[#FFFFFF] border border-[#E9DFCE] space-y-4">
              <h3 className="text-xl font-serif font-bold text-[#211D19]">
                Capilorix Pros &amp; Cons
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
                <div>
                  <h4 className="font-bold text-[#2A6E3B] uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <Check className="w-4 h-4 text-[#2A6E3B]" />
                    <span>Tested Advantages</span>
                  </h4>
                  <ul className="space-y-2">
                    {article.pros.map((pro, i) => (
                      <li key={i} className="flex items-start gap-2 text-[#2C2926]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#2A6E3B] mt-1.5 shrink-0" />
                        <span>{pro}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-bold text-[#9C3A3A] uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <X className="w-4 h-4 text-[#9C3A3A]" />
                    <span>Tested Considerations</span>
                  </h4>
                  <ul className="space-y-2">
                    {article.cons.map((con, i) => (
                      <li key={i} className="flex items-start gap-2 text-[#4F4A46]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#9C3A3A] mt-1.5 shrink-0" />
                        <span>{con}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* FAQ Accordion (with FAQPage schema compatibility) */}
          {article.faqs && article.faqs.length > 0 && (
            <section className="my-10 space-y-4">
              <div className="border-b border-[#E9DFCE] pb-3">
                <span className="text-xs font-bold uppercase tracking-wider text-[#84683C] font-mono">
                  Common Questions
                </span>
                <h3 className="text-2xl font-serif font-bold text-[#211D19]">
                  Frequently Asked Questions
                </h3>
              </div>

              <div className="space-y-3">
                {article.faqs.map((faq, i) => (
                  <div key={i} className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#E9DFCE] space-y-2">
                    <h4 className="text-sm font-serif font-bold text-[#211D19]">
                      {faq.question}
                    </h4>
                    <p className="text-xs text-[#4F4A46] leading-relaxed font-light">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Comprehensive E-E-A-T Author Bio Card */}
          <div className="my-12 p-6 sm:p-8 rounded-3xl bg-[#FFFFFF] border border-[#E9DFCE] shadow-xs flex flex-col sm:flex-row items-start gap-6">
            <img loading="lazy" decoding="async" width="800" height="800"
              src={author.avatar}
              alt={author.name}
              className="w-20 h-20 rounded-2xl object-cover border border-[#D4C3A3] shrink-0"
            />
            <div className="space-y-3 text-xs">
              <div>
                <span className="text-xs font-bold text-[#84683C] uppercase tracking-wider font-mono">
                  Written by
                </span>
                <h4 className="text-lg font-serif font-bold text-[#211D19]">{author.name}</h4>
                <div className="text-xs text-[#4F4A46] font-medium">{author.title}</div>
              </div>
              <p className="text-xs text-[#4F4A46] leading-relaxed font-light">
                {author.bio}
              </p>
              {author.qualifications && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {author.qualifications.map((q, idx) => (
                    <span key={idx} className="px-2.5 py-1 rounded-md bg-[#FAF7F2] border border-[#E9DFCE] text-xs font-mono text-[#75592F]">
                      {q}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Related Articles */}
          {relatedArticles.length > 0 && (
            <div className="mt-12 pt-8 border-t border-[#E9DFCE] space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-serif font-bold text-[#211D19]">
                  Related Editorial Analyses
                </h3>
                <button
                  onClick={() => navigateTo('/blog')}
                  className="text-xs font-bold text-[#84683C] hover:underline"
                >
                  View All &rarr;
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {relatedArticles.map((rel) => (
                  <div
                    key={rel.id}
                    onClick={() => {
                      navigateTo(`/blog/${rel.slug}`);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="cursor-pointer bg-white rounded-2xl border border-[#E9DFCE] overflow-hidden p-4 space-y-3 hover:border-[#84683C] transition-all flex flex-col justify-between"
                  >
                    <div className="space-y-2">
                      <img loading="lazy" decoding="async" width="800" height="800"
                        src={rel.coverImage}
                        alt={rel.title}
                        className="w-full h-32 object-cover rounded-xl"
                      />
                      <span className="text-xs font-bold uppercase tracking-wider text-[#84683C] font-mono">
                        {rel.category}
                      </span>
                      <h4 className="text-xs font-serif font-bold text-[#211D19] line-clamp-2">
                        {rel.title}
                      </h4>
                    </div>
                    <div className="text-xs text-[#6F655B] pt-2 border-t border-[#F5EFE6]">
                      {rel.readTime}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </article>
    );
  }

  // Fallback: Individual Product Review Page (for any catalog product) with complete 13-Section Specification
  return (
    <ProductReviewTemplate
      product={product}
      products={products}
      navigateTo={navigateTo}
    />
  );
}
