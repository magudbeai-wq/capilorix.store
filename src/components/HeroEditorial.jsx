import React from 'react';
import { Sparkles, ArrowRight, ShieldCheck, Award, ExternalLink, BookOpen } from 'lucide-react';
import { products } from '../data/products';
import BuyButton from './BuyButton';
import { getBenefits } from '../data/benefits';

export default function HeroEditorial({ onOpenQuiz, navigateTo, featuredProduct }) {
  const product = featuredProduct || {
    id: "revolve-rael-microcrystal-activated-pm-serum-2000",
    slug: "rael-microcrystal-activated-pm-serum-2000-review",
    name: "Rael Microcrystal Activated PM Serum 2000",
    brand: "Rael Beauty",
    merchant: "REVOLVE (CJ Affiliate)",
    price: 23.00,
    originalPrice: 32.00,
    discountPercent: 28,
    currency: "$",
    badge: "Micro-Spicule Serum • Editor's pick",
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=1000&q=85",
    affiliateUrl: "https://www.anrdoezrs.net/click-101917646-13237228?url=http%3A%2F%2Fwww.revolve.com%2Fcontent%2Fdeeplink%2Fwomens%2Fproduct%2FRUHL-WU33&sid=capilorix_hero_rael",
  };

  return (
    <section className="relative overflow-hidden bg-[#FAF7F2] border-b border-[#E9DFCE] py-10 sm:py-14 lg:py-20 text-[#211D19]">
      {/* Subtle Editorial Watermark & Grid Background */}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Edition Badge */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8 pb-4 border-b border-[#E9DFCE]">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF7F2] border border-[#D4C3A3] text-xs font-semibold text-[#75592F] tracking-wider uppercase">
            <Award className="w-3.5 h-3.5 text-[#84683C]" />
            <span>Winter 2026–27 beauty guides</span>
          </div>

          <div className="text-[10px] sm:text-xs text-[#6F655B] tracking-wide sm:tracking-wider uppercase font-mono">
            Audience: USA • UK • Canada • Australia • EU
          </div>
        </div>

        {/* Hero Grid: Editorial Story (Left) + Magazine Feature Showcase (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          {/* Left Column: Cover Story & Headline */}
          <div className="lg:col-span-7 space-y-6 min-w-0">
            
            <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-[#9E4455] uppercase">
              <span className="w-8 h-[1px] bg-[#9E4455]"></span>
              <span>Independent Beauty Research</span>
            </div>

            <h1 className="text-[2.55rem] sm:text-5xl lg:text-6xl font-serif font-semibold tracking-tight text-[#211D19] leading-[1.12]">
              Choose by Benefit, <br className="hidden sm:inline" />
              <span className="italic font-normal font-editorial text-[#75592F]">
                Not by Photo.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#4F4A46] leading-relaxed max-w-2xl font-light">
              Dry hair or thinning? Barrier or breakouts? We compare hair care, skincare and beauty devices A vs B — who each product is for, what problem it addresses, ingredients and listed prices across {products.length} products — so you buy the benefit, not the picture.
            </p>

            {/* Author Byline */}
            <div className="flex items-center gap-4 py-2">
              <div className="w-11 h-11 rounded-full bg-[#E9DFCE] border-2 border-white shadow-xs overflow-hidden shrink-0">
                <img loading="lazy" decoding="async" width="800" height="800" 
                  src="/pinterest-avatar.jpg" 
                  alt="Capilorix Editorial Team"
                  className="w-full h-full object-cover" 
                />
              </div>
              <div className="text-xs">
                <div className="font-semibold text-[#211D19] flex items-center gap-1.5">
                  <span>Curated by the Capilorix Editorial Team</span>
                  <ShieldCheck className="w-3.5 h-3.5 text-[#3D7055]" />
                </div>
                <div className="text-[#6F655B]">
                  Desk research • Affiliate links disclosed • Prices change — confirm at the merchant
                </div>
              </div>
            </div>

            {/* Action Callouts */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
              <button
                onClick={() => {
                  const el = document.getElementById('trending-reviews-section');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                  else if (navigateTo) navigateTo('/products');
                }}
                className="px-7 py-3.5 rounded-full bg-[#211D19] hover:bg-[#2D2D2A] text-[#FDFBF7] text-sm font-semibold tracking-wide transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 group"
              >
                <span>Explore All {products.length} Product Guides</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                onClick={onOpenQuiz}
                className="px-7 py-3.5 rounded-full bg-[#F6EAE8] hover:bg-[#EBD6D4] border border-[#E3B8B8] text-[#8C3D49] text-sm font-semibold tracking-wide transition-all flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-[#9E4455]" />
                <span>Take Beauty Match Quiz</span>
              </button>
            </div>

            {/* Trust Highlights */}
            <div className="pt-4 grid grid-cols-3 gap-3 border-t border-[#E9DFCE] text-center sm:text-left">
              <div>
                <span className="block text-xl sm:text-2xl font-serif font-black text-[#211D19]">{products.length}</span>
                <span className="block text-[10px] sm:text-xs text-[#6F655B] uppercase tracking-wide sm:tracking-wider">Products compared</span>
              </div>
              <div>
                <span className="block text-xl sm:text-2xl font-serif font-black text-[#211D19]">Desk</span>
                <span className="block text-[10px] sm:text-xs text-[#6F655B] uppercase tracking-wide sm:tracking-wider">Research, not lab testing</span>
              </div>
              <div>
                <span className="block text-xl sm:text-2xl font-serif font-black text-[#211D19]">Affiliate</span>
                <span className="block text-[10px] sm:text-xs text-[#6F655B] uppercase tracking-wide sm:tracking-wider">Links disclosed</span>
              </div>
            </div>

          </div>

          {/* Right Column: Featured Product Cover Showcase */}
          <div className="lg:col-span-5 min-w-0">
            <div className="relative bg-[#FFFFFF] rounded-2xl border border-[#E9DFCE] p-5 sm:p-6 shadow-[0_18px_44px_-24px_rgba(33,29,25,0.35)] overflow-hidden group">
              
              {/* Gold Ribbon Sticker */}
              <div className="absolute top-4 left-4 z-20">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF7F2] border border-[#D4C3A3] text-xs font-bold text-[#75592F] tracking-wider uppercase shadow-xs">
                  <span>Featured A vs B guide</span>
                </span>
              </div>

              {/* Product Image */}
              <div className="relative h-72 sm:h-80 w-full rounded-xl overflow-hidden bg-[#FAF7F2] mb-5 border border-[#F2ECE4]">
                <img loading="lazy" decoding="async" width="800" height="800"
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                
                {/* Floating Image Caption */}
                <div className="absolute bottom-3 left-3 right-3 text-white text-xs flex items-center justify-between">
                  <span className="bg-black/60 backdrop-blur-xs px-2.5 py-1 rounded-md font-mono text-xs">
                    Illustrative photo
                  </span>
                  <span className="bg-white/90 backdrop-blur-xs text-[#211D19] px-2.5 py-1 rounded-md font-bold text-xs">
                    {String(product.merchant).replace(' (CJ Affiliate)','')}
                  </span>
                </div>
              </div>

              {/* Card Meta & Details */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-[#6F655B]">
                  <span className="font-semibold uppercase tracking-wider text-[#9E4455]">{product.brand}</span>
                </div>

                <h3 className="text-xl font-serif font-bold text-[#211D19] leading-snug">
                  {product.name}
                </h3>

                <p className="text-xs text-[#4F4A46] line-clamp-2">
                  {getBenefits(product).bestFor}. Compared A vs B — who each option is for, and when the alternative wins.
                </p>

                {/* Pricing & Deals */}
                <div className="flex items-baseline gap-2 pt-1 border-t border-[#F2ECE4]">
                  <span className="text-2xl font-serif font-bold text-[#211D19]">
                    {product.currency}{product.price.toFixed(2)}
                  </span>
                  {product.originalPrice > product.price && (
                    <span className="text-sm text-[#6F655B] line-through">
                      {product.currency}{product.originalPrice.toFixed(2)}
                    </span>
                  )}
                  <span className="text-xs font-semibold text-[#3D7055] ml-auto">
                    Check price &amp; stock at merchant
                  </span>
                </div>

                {/* Dual Buttons: Read Editorial Review + Shop Deal */}
                <div className="grid grid-cols-2 gap-2 pt-2">
                  <button
                    onClick={() => navigateTo && navigateTo(`/blog/${product.slug}`)}
                    className="px-3 py-3 min-h-12 rounded-xl bg-[#FAF7F2] hover:bg-[#F2ECE4] border border-[#E9DFCE] text-[#211D19] text-xs font-bold tracking-wide transition-colors flex items-center justify-center gap-1.5"
                  >
                    <BookOpen className="w-3.5 h-3.5 text-[#75592F]" />
                    <span>Read Review</span>
                  </button>

                  <BuyButton product={product} label="Check Price" className="px-3 py-3 min-h-12 rounded-xl bg-[#211D19] hover:bg-[#84683C] text-white text-xs font-bold tracking-wide transition-colors flex items-center justify-center gap-1.5 shadow-xs" />
                </div>

              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

