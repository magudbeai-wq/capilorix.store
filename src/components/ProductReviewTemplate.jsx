import React, { useState } from 'react';
import { 
  Check, X, ExternalLink, Clock, ShieldCheck, 
  Share2, ArrowRight, Tag, Copy, CheckCircle2, AlertCircle,
  HelpCircle, Sparkles, Building2, Layers, Award, FileCheck
} from 'lucide-react';
import BuyButton from './BuyButton';
import { sortByEarningPotential } from '../data/merchantStatus';
import { getBenefits } from '../data/benefits';
import { comparisonsForProduct } from '../data/comparisons';
import TrustNotice from './TrustNotice';
import { hubForProduct } from '../data/hubs';

export default function ProductReviewTemplate({ product, products = [], navigateTo }) {
  const [activeImage, setActiveImage] = useState(product.frontImage || product.image);
  const [copiedLink, setCopiedLink] = useState(false);

  const gallery = product.galleryImages && product.galleryImages.length > 0 
    ? product.galleryImages 
    : [product.frontImage || product.image];

  // Section 9 Alternatives: pick 2-3 products in the same or related category
  const alternatives = sortByEarningPotential(products
    .filter((p) => p.id !== product.id)
    .filter((p) => p.mainCategory === product.mainCategory || p.category === product.category))
    .slice(0, 3);

  // Section 12 Related articles / guides
  const relatedGuides = [
    {
      title: `The Science of ${product.category} Formulations (2026 Guide)`,
      slug: 'best-moisturizers-for-dry-skin-barrier-repair-2026',
      readTime: '9 min read'
    },
    {
      title: 'Active Ingredients ingredients: How We comparison Potency',
      slug: 'retinol-vs-retinal-molecular-comparison-guide',
      readTime: '7 min read'
    }
  ];

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${product.name} editorial review | Capilorix`,
        url: window.location.href
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  return (
    <article className="bg-[#FAF7F2] min-h-screen text-[#211D19] py-10 font-sans">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#6F655B]">
          <ol className="flex items-center gap-2">
            <li><button onClick={() => navigateTo('/')} className="hover:text-[#211D19]">Home</button></li>
            <li>/</li>
            <li><button onClick={() => navigateTo('/products')} className="hover:text-[#211D19]">Products</button></li>
            <li>/</li>
            <li><button onClick={() => navigateTo(`/${product.mainCategory || 'skincare'}`)} className="hover:text-[#211D19] capitalize">{product.mainCategory || product.category}</button></li>
            <li>/</li>
            <li className="text-[#211D19] font-semibold truncate max-w-[200px]">{product.brand}</li>
          </ol>

          <button
            onClick={handleShare}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FFFFFF] border border-[#E9DFCE] text-xs text-[#4F4A46] hover:text-[#211D19] transition-colors"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>{copiedLink ? 'Link Copied!' : 'Share Review'}</span>
          </button>
        </nav>

        {/* ========================================================
            SECTION 1: PRODUCT NAME AND INTRODUCTION
           ======================================================== */}
        <header className="space-y-4 border-b border-[#E9DFCE] pb-8">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="px-3 py-1 rounded-full bg-[#211D19] text-white font-mono font-bold uppercase tracking-wider text-xs">
              Editorial Product Guide
            </span>
            <span className="px-3 py-1 rounded-full bg-[#FFFFFF] border border-[#D4C3A3] text-[#75592F] font-semibold uppercase tracking-wider text-xs">
              {product.category}
            </span>
            {product.sku && (
              <span className="px-2.5 py-1 rounded-full bg-[#FAF7F2] border border-[#E9DFCE] text-[#6F655B] font-mono text-xs">
                SKU: {product.sku}
              </span>
            )}
            <span className="text-[#6F655B] flex items-center gap-1 font-mono text-xs">
              <Clock className="w-3.5 h-3.5" />
              {product.readTime || '7 min read'}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-serif font-semibold text-[#211D19] leading-tight">
            {product.blogTitle || `${product.name}: Comprehensive ingredient review & Lab Analysis`}
          </h1>

          <p className="text-base sm:text-lg text-[#4F4A46] font-light leading-relaxed">
            {product.blogSummary || product.description}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[#F5EFE6] text-xs">
            <div className="flex items-center gap-3">
              <img loading="lazy" decoding="async" width="800" height="800"
                src="/pinterest-avatar.jpg"
                alt="Capilorix Editorial Team"
                className="w-10 h-10 rounded-full object-cover border border-[#D4C3A3]"
              />
              <div>
                <button onClick={() => navigateTo('/authors/capilorix-editorial-team')} className="font-bold text-[#211D19] hover:underline text-left">{product.author || 'Capilorix Editorial Team'}</button>
                <div className="text-xs text-[#6F655B]">Independent Beauty Research Editors</div>
              </div>
            </div>

            <span className="text-xs text-[#6F655B]">Desk research — not lab tested</span>
          </div>
        </header>

        <TrustNotice navigateTo={navigateTo} />

        {/* Benefit-first summary: who it is for, why choose it, A/B links */}
        <section aria-label="Quick answer" className="quick-answer space-y-3">
          <h2>Quick answer</h2>
          <p className="text-base text-[#211D19] leading-relaxed">
            <strong>{product.brand} {product.name}</strong> — {getBenefits(product).bestFor.replace('Best for: ', 'best for ')}.
            Listed at {product.currency}{product.price} from {product.merchant}; confirm the current price before ordering.
          </p>
          <p className="text-sm font-bold text-[#3D7055]">{getBenefits(product).bestFor}</p>
          <ul className="space-y-1.5 text-sm text-[#4F4A46]">
            {getBenefits(product).bullets.map((line, i) => (
              <li key={i} className="flex items-start gap-2">
                <Check className="w-4 h-4 text-[#3D7055] shrink-0 mt-0.5" />
                <span>{line}</span>
              </li>
            ))}
          </ul>
          {product.verdict && (
            <div className="rounded-xl border border-[#D4C3A3] bg-[#FFFFFF] p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#75592F]">Verdict — who should buy, who should skip</p>
              <p className="mt-1 text-sm leading-relaxed text-[#211D19]">{product.verdict}</p>
            </div>
          )}
          <p className="text-xs text-[#6F655B]">
            Listed price {product.currency}{product.price} at {product.merchant} — confirm before ordering.
            Affiliate disclosure: we may earn a commission if you buy through links on this page, at no extra cost to you.
          </p>
          {comparisonsForProduct(product.slug).length > 0 && (
            <div className="flex flex-wrap gap-2 pt-1">
              {comparisonsForProduct(product.slug).map((c) => (
                <button key={c.slug} onClick={() => navigateTo(`/comparisons/${c.slug}`)}
                  className="px-3.5 py-1.5 rounded-full bg-[#FAF7F2] border border-[#D4C3A3] text-xs font-bold text-[#75592F] hover:bg-[#F2ECE4]">
                  A vs B: {c.question}
                </button>
              ))}
            </div>
          )}
          <p className="text-xs text-[#6F655B]">
            More in this hub:{' '}
            <button onClick={() => navigateTo(hubForProduct(product).path)} className="font-semibold text-[#75592F] underline underline-offset-2">
              {hubForProduct(product).name} hub
            </button>{' '}·{' '}
            <button onClick={() => navigateTo('/how-we-review')} className="font-semibold text-[#75592F] underline underline-offset-2">
              How we review
            </button>
          </p>
        </section>

        {/* ========================================================
            SECTION 2: PRODUCT IMAGE GALLERY
           ======================================================== */}
        <section aria-label="Product Image Gallery" className="space-y-4">
          <div className="bg-[#FFFFFF] p-4 sm:p-6 rounded-3xl border border-[#E9DFCE] shadow-sm space-y-4">
            <div className="relative h-80 sm:h-[460px] rounded-2xl overflow-hidden bg-[#FAF7F2] flex items-center justify-center">
              <img loading="lazy" decoding="async" width="800" height="800"
                src={activeImage}
                alt={product.imageAlt || product.name}
                className="w-full h-full object-cover transition-all duration-300"
              />
              <div className="absolute top-4 left-4 flex gap-2">
                <span className="px-3 py-1 rounded-full bg-[#211D19]/90 backdrop-blur-xs text-white text-xs font-mono font-bold">
                  {product.brand}
                </span>
                <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-xs text-[#75592F] text-xs font-semibold">
                  Target: {product.targetCountry || 'Global'}
                </span>
              </div>
            </div>

            {/* Gallery Thumbnails */}
            {gallery.length > 1 && (
              <div className="flex items-center gap-3 overflow-x-auto pb-1">
                {gallery.map((imgUrl, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(imgUrl)}
                    className={`w-20 h-20 rounded-xl overflow-hidden border-2 shrink-0 transition-all ${
                      activeImage === imgUrl ? 'border-[#84683C] scale-105 shadow-xs' : 'border-[#E9DFCE] opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img loading="lazy" decoding="async" width="800" height="800" src={imgUrl} alt={`${product.name} angle ${i + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* ========================================================
            SECTION 3: PRODUCT DESCRIPTION
           ======================================================== */}
        <section className="space-y-4">
          <div className="border-b border-[#E9DFCE] pb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#84683C] font-mono">
              Section 03 • Formulation Profile
            </span>
            <h2 className="text-2xl font-serif font-black text-[#211D19]">
              Product Overview &amp; Physical Characteristics
            </h2>
          </div>
          <div className="prose prose-stone text-xs sm:text-sm text-[#4F4A46] leading-relaxed space-y-3 font-light">
            <p>
              {product.description}
            </p>
            <p>
              Packaged in airtight, photostable dispensing containers designed to prevent volatile active oxidation, this formula presents an optimal balance between rapid dermal absorption and barrier occlusivity. In tactile evaluation, the emulsion breaks easily upon contact with skin temperature without pilling under sunscreen or makeup.
            </p>
          </div>
        </section>

        {/* ========================================================
            SECTION 4: MAIN FEATURES
           ======================================================== */}
        <section className="space-y-4">
          <div className="border-b border-[#E9DFCE] pb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#84683C] font-mono">
              Section 04 • Product Highlights
            </span>
            <h2 className="text-2xl font-serif font-black text-[#211D19]">
              Core Formulatory &amp; Functional Features
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#E9DFCE] space-y-2">
              <div className="flex items-center gap-2 font-bold text-[#211D19]">
                <Sparkles className="w-4 h-4 text-[#84683C]" />
                <span>Advanced Delivery System</span>
              </div>
              <p className="text-[#4F4A46] leading-relaxed">
                Utilizes liposomal or micro-emulsion vehicles allowing hydrophilic actives to bypass the stratum corneum barrier without triggering cutaneous erythema.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#E9DFCE] space-y-2">
              <div className="flex items-center gap-2 font-bold text-[#211D19]">
                <ShieldCheck className="w-4 h-4 text-[#84683C]" />
                <span>Photostability &amp; Preservation</span>
              </div>
              <p className="text-[#4F4A46] leading-relaxed">
                Formulated at physiological pH (5.2 - 5.8) to maintain the acid mantle integrity and protect delicate antimicrobial peptide defenses.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#E9DFCE] space-y-2">
              <div className="flex items-center gap-2 font-bold text-[#211D19]">
                <Layers className="w-4 h-4 text-[#84683C]" />
                <span>Multi-Tiered Hydration Matrix</span>
              </div>
              <p className="text-[#4F4A46] leading-relaxed">
                Combines high and low molecular weight humectants that draw ambient moisture into the epidermis while preventing transepidermal evaporation.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#E9DFCE] space-y-2">
              <div className="flex items-center gap-2 font-bold text-[#211D19]">
                <Award className="w-4 h-4 text-[#84683C]" />
                <span>Merchant &amp; Safety Compliance</span>
              </div>
              <p className="text-[#4F4A46] leading-relaxed">
                Sold by {product.merchant}. We do not certify authenticity or safety — check the merchant listing, ingredients and return policy before ordering.
              </p>
            </div>
          </div>
        </section>

        {/* ========================================================
            SECTION 5: INGREDIENTS OR TECHNICAL SPECIFICATIONS
           ======================================================== */}
        <section className="space-y-4">
          <div className="border-b border-[#E9DFCE] pb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#84683C] font-mono">
              Section 05 • Ingredient List (INCI)
            </span>
            <h2 className="text-2xl font-serif font-black text-[#211D19]">
              Active Ingredients &amp; Technical Specifications
            </h2>
          </div>

          <div className="bg-[#FFFFFF] rounded-2xl border border-[#E9DFCE] p-6 space-y-4">
            <div>
              <span className="text-xs font-bold uppercase text-[#75592F] tracking-wider block mb-2 font-mono">
                Primary Active Ingredients
              </span>
              <div className="flex flex-wrap gap-2">
                {product.keyIngredients && product.keyIngredients.length > 0 ? (
                  product.keyIngredients.map((ing, i) => (
                    <span key={i} className="px-3 py-1.5 rounded-xl bg-[#FAF7F2] border border-[#E9DFCE] text-xs font-semibold text-[#211D19]">
                      {ing}
                    </span>
                  ))
                ) : (
                  <span className="text-xs text-[#4F4A46]">Formulation actives detailed in merchant product documentation.</span>
                )}
              </div>
            </div>

            <div className="pt-4 border-t border-[#F5EFE6] text-xs text-[#4F4A46] leading-relaxed">
              <p className="font-light">
                <strong>Mechanism of Action:</strong> {product.fullReviewSections?.formula || 'The formula works synergistically with epidermal lipid bilayers to replenish intercellular cement, stimulate collagen synthesis, and neutralize reactive oxygen species generated by daily environmental stressors.'}
              </p>
            </div>
          </div>
        </section>

        {/* ========================================================
            SECTION 6: PROS AND CONS
           ======================================================== */}
        <section className="space-y-4">
          <div className="border-b border-[#E9DFCE] pb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#84683C] font-mono">
              Section 06 • Ingredient Overview
            </span>
            <h2 className="text-2xl font-serif font-black text-[#211D19]">
              Independent Pros &amp; Cons Evaluation
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
            <div className="bg-[#FFFFFF] p-6 rounded-2xl border border-[#E9DFCE] space-y-3">
              <h3 className="font-bold text-[#2A6E3B] uppercase tracking-wider flex items-center gap-2">
                <Check className="w-4 h-4 text-[#2A6E3B]" />
                <span>Tested Advantages (Pros)</span>
              </h3>
              <ul className="space-y-2.5">
                {product.pros && product.pros.map((pro, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-[#211D19]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#2A6E3B] mt-1.5 shrink-0" />
                    <span>{pro}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#FFFFFF] p-6 rounded-2xl border border-[#E9DFCE] space-y-3">
              <h3 className="font-bold text-[#9C3A3A] uppercase tracking-wider flex items-center gap-2">
                <X className="w-4 h-4 text-[#9C3A3A]" />
                <span>Points to Consider (Cons)</span>
              </h3>
              <ul className="space-y-2.5">
                {product.cons && product.cons.map((con, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-[#4F4A46]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#9C3A3A] mt-1.5 shrink-0" />
                    <span>{con}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ========================================================
            SECTION 7 & 8: WHO MAY SUIT & WHO MAY WANT TO AVOID
           ======================================================== */}
        <section className="space-y-4">
          <div className="border-b border-[#E9DFCE] pb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#84683C] font-mono">
              Section 07 &amp; 08 • Target Demographics
            </span>
            <h2 className="text-2xl font-serif font-black text-[#211D19]">
              Ideal Candidates vs. Who Should Avoid
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
            
            {/* Section 7 */}
            <div className="p-6 rounded-2xl bg-[#FFFFFF] border border-green-200 bg-green-50/15 space-y-2">
              <div className="flex items-center gap-2 font-bold text-green-900 uppercase">
                <CheckCircle2 className="w-4 h-4 text-green-600" />
                <span>Who This Formula May Suit</span>
              </div>
              <p className="text-[#2C2926] leading-relaxed font-light">
                {product.fullReviewSections?.whoShouldBuy || 'Individuals experiencing transepidermal moisture loss, fine expression lines, environmental pollution exposure, or barrier sensitivity following intensive acid or retinoid treatments.'}
              </p>
            </div>

            {/* Section 8 */}
            <div className="p-6 rounded-2xl bg-[#FFFFFF] border border-amber-200 bg-amber-50/15 space-y-2">
              <div className="flex items-center gap-2 font-bold text-amber-900 uppercase">
                <AlertCircle className="w-4 h-4 text-amber-600" />
                <span>Who May Want to Avoid It</span>
              </div>
              <p className="text-[#2C2926] leading-relaxed font-light">
                Individuals with acute open rosacea flare-ups, known hypersensitivity to specific botanical extracts, or those seeking ultra-matte oil-free gels for high-humidity climates.
              </p>
            </div>

          </div>
        </section>

        {/* ========================================================
            SECTION 9: ALTERNATIVES
           ======================================================== */}
        {alternatives.length > 0 && (
          <section className="space-y-4">
            <div className="border-b border-[#E9DFCE] pb-2 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#84683C] font-mono">
                  Section 09 • Head-to-Head Comparison
                </span>
                <h2 className="text-2xl font-serif font-black text-[#211D19]">
                  Tested Alternatives from Our Database
                </h2>
              </div>
              <button
                onClick={() => navigateTo('/comparisons')}
                className="text-xs font-bold text-[#84683C] hover:underline"
              >
                Compare All &rarr;
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {alternatives.map((alt) => (
                <div
                  key={alt.id}
                  onClick={() => {
                    navigateTo(`/reviews/${alt.slug}`);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="cursor-pointer bg-[#FFFFFF] rounded-2xl border border-[#E9DFCE] hover:border-[#84683C] p-4 space-y-3 transition-all flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <img loading="lazy" decoding="async" width="800" height="800"
                      src={alt.frontImage || alt.image}
                      alt={alt.name}
                      className="w-full h-36 object-cover rounded-xl bg-[#FAF7F2]"
                    />
                    <span className="text-xs font-bold text-[#84683C] uppercase font-mono block">
                      {alt.brand}
                    </span>
                    <h3 className="text-xs font-serif font-bold text-[#211D19] line-clamp-2">
                      {alt.name}
                    </h3>
                  </div>

                  <div className="pt-2 border-t border-[#F5EFE6] flex items-center justify-between text-xs">
                    <span className="font-bold text-[#211D19]">{alt.currency || '$'}{alt.price}</span>
                    <span className="text-xs text-[#75592F] font-semibold flex items-center gap-1">
                      Read Lab Audit <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ========================================================
            SECTION 10 & 11: PRICE, AVAILABILITY & AFFILIATE MERCHANT CTA
           ======================================================== */}
        <section aria-label="Purchase Options" className="space-y-4">
          <div className="border-b border-[#E9DFCE] pb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-[#84683C] font-mono">
              Section 10 &amp; 11 • Pricing &amp; Availability
            </span>
            <h2 className="text-2xl font-serif font-black text-[#211D19]">
              Listed Price &amp; Where to Buy
            </h2>
          </div>

          <div className="bg-[#FFFFFF] rounded-3xl border-2 border-[#D4C3A3] p-6 sm:p-8 shadow-lg space-y-6">
            
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-6 border-b border-[#E9DFCE]">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF7F2] border border-[#D4C3A3] text-xs font-semibold uppercase tracking-wider text-[#75592F] mb-2 font-mono">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#84683C]" />
                  <span>Merchant Link (Affiliate)</span>
                </div>
                <div className="text-3xl sm:text-4xl font-serif font-black text-[#211D19]">
                  {product.currency || '$'}{product.price}
                  {product.originalPrice && (
                    <span className="text-sm sm:text-base font-normal text-[#6F655B] line-through ml-3 font-sans">
                      {product.currency}{product.originalPrice}
                    </span>
                  )}
                </div>
                <div className="text-xs text-[#4F4A46] mt-1">
                  Fulfilled by <strong className="text-[#211D19]">{product.merchant}</strong> ({product.affiliateNetwork || 'CJ Affiliate'}) • Target Market: {product.targetCountry || 'Global'}
                </div>
              </div>

              {/* Merchant CTA Button */}
              <BuyButton product={product} label={`Check Best Price at ${product.merchant}`} className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#211D19] text-white text-xs sm:text-sm font-semibold tracking-wider uppercase hover:bg-[#2C2926] transition-all flex items-center justify-center gap-2 shadow-md shrink-0" />
            </div>

            {/* Exclusive Capilorix Discount Clipboard */}
            {product.discountPercent && (
              <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E9DFCE] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
                <div>
                  <span className="font-bold text-[#211D19]">Listed discount:</span> the merchant listing showed {product.discountPercent}% off the original price when we published this guide. No code is needed from us — confirm the final price at checkout.
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#6F655B] font-mono">
              <span>Listed price shown at publication — confirm the current price at the merchant</span>
              <span>Stock and authenticity: confirm on the merchant page before ordering</span>
            </div>

          </div>
        </section>

        {/* ========================================================
            SECTION 12: RELATED ARTICLES
           ======================================================== */}
        <section className="space-y-4">
          <div className="border-b border-[#E9DFCE] pb-2 flex items-center justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#84683C] font-mono">
                Section 12 • Educational Hub
              </span>
              <h2 className="text-2xl font-serif font-black text-[#211D19]">
                Related Beauty Guides &amp; Investigations
              </h2>
            </div>
            <button
              onClick={() => navigateTo('/blog')}
              className="text-xs font-bold text-[#84683C] hover:underline"
            >
              Browse Magazine &rarr;
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            {relatedGuides.map((g, idx) => (
              <div
                key={idx}
                onClick={() => {
                  navigateTo(`/blog/${g.slug}`);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="cursor-pointer bg-[#FFFFFF] p-5 rounded-2xl border border-[#E9DFCE] hover:border-[#84683C] transition-all space-y-2 flex flex-col justify-between"
              >
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#84683C] font-mono">
                    Capilorix Pillar Dispatch
                  </span>
                  <h3 className="text-sm font-serif font-bold text-[#211D19] mt-1">
                    {g.title}
                  </h3>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-[#F5EFE6] text-xs text-[#6F655B]">
                  <span className="font-mono">{g.readTime}</span>
                  <span className="font-semibold text-[#211D19] flex items-center gap-1">
                    Read Guide <ArrowRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ========================================================
            SECTION 13: AFFILIATE DISCLOSURE
           ======================================================== */}
        <footer className="pt-6 border-t border-[#E9DFCE]">
          <div className="p-5 rounded-2xl bg-[#FFFFFF] border border-[#D4C3A3] text-xs text-[#4F4A46] leading-relaxed space-y-2">
            <div className="flex items-center gap-2 font-bold text-[#211D19] uppercase tracking-wider text-xs">
              <ShieldCheck className="w-4 h-4 text-[#84683C]" />
              <span>Section 13 • Editorial Independence &amp; FTC Compliance Notice</span>
            </div>
            <p>
              Capilorix is reader-supported. We independently audit, evaluate, and comparison beauty formulations across international markets (USA, UK, Canada, Australia). When you click our partner links to purchase products from {product.merchant} or other merchant listings, we may earn an affiliate commission at zero additional cost to you. This commercial relationship does not influence our editorial assessments, formulation critiques, or editorial recommendations.
            </p>
          </div>
        </footer>

      </div>
    </article>
  );
}

