import React, { useState } from 'react';
import { 
  
  Check, 
  X, 
  ExternalLink, 
  BookOpen, 
  Tag, 
  Copy, 
  ShieldCheck, 
  ChevronDown, 
  ChevronUp, 
  Sparkles,
  Award
} from 'lucide-react';
import BuyButton from './BuyButton';
import { getMerchantStatus } from '../data/merchantStatus';
import { getBenefits } from '../data/benefits';

export default function ProductCard({ product, rank, navigateTo }) {
  const [expanded, setExpanded] = useState(false);
  const [currentImg, setCurrentImg] = useState(product.frontImage || product.image);

  return (
    <article className="bg-[#FFFFFF] rounded-3xl border border-[#E9DFCE] hover:border-[#C9AF82] shadow-[0_2px_14px_-4px_rgba(33,29,25,0.08)] hover:shadow-[0_16px_36px_-14px_rgba(33,29,25,0.22)] transition-all duration-300 overflow-hidden text-[#211D19] flex flex-col justify-between">
      
      {/* 1. Card Top Ribbon */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-5 sm:px-6 py-3 bg-[#FDFBF7] border-b border-[#E9DFCE]">
        <div className="flex items-center gap-2.5">
          <span className="w-6 h-6 rounded-full bg-[#211D19] text-[#FDFBF7] font-bold text-xs flex items-center justify-center font-serif">
            #{rank}
          </span>
          <span className="text-xs font-semibold px-3 py-0.5 rounded-full bg-[#FAF7F2] border border-[#D4C3A3] text-[#75592F] tracking-wider uppercase">
            {product.badge}
          </span>
        </div>

        <div className="flex items-center gap-2 text-xs font-medium text-[#6F655B] uppercase tracking-wider">
          <span className="font-semibold text-[#211D19]">{product.merchant}</span>
          <span>•</span>
          <span>{product.category}</span>
        </div>
      </div>

      {/* 2. Main Body Content Grid */}
      <div className="p-5 sm:p-6 lg:p-7">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Column A: Listing photos & Quick Action */}
          <div className="lg:col-span-4 flex flex-col gap-3">
            <div className="relative rounded-xl overflow-hidden bg-[#FAF7F2] aspect-[4/3] sm:aspect-square w-full border border-[#E9DFCE] group">
              <img
                src={currentImg}
                alt={product.imageAlt || product.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                loading="lazy"
                decoding="async"
                width="800"
                height="600"
                onError={(e) => { if (!e.currentTarget.src.endsWith('/placeholder-beauty.svg')) e.currentTarget.src = '/placeholder-beauty.svg'; }}
              />
              
              <div className="absolute bottom-3 left-3 px-2 py-0.5 rounded-md bg-black/55 text-xs font-semibold text-white">
                Illustrative image
              </div>
            </div>

            {/* Gallery Thumbnails (Front Image, Texture, Angle) */}
            {product.galleryImages && product.galleryImages.length > 1 && (
              <div className="flex items-center gap-2">
                {product.galleryImages.map((imgUrl, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentImg(imgUrl)}
                    className={`relative w-11 h-11 rounded-lg overflow-hidden border transition-all ${
                      currentImg === imgUrl ? 'border-[#84683C] ring-2 ring-[#D4C3A3]' : 'border-[#E9DFCE] opacity-70 hover:opacity-100'
                    }`}
                    title={`View product angle ${i + 1}`}
                  >
                    <img loading="lazy" decoding="async" width="800" height="800" src={imgUrl} alt={`Thumbnail ${i + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Price Row */}
            <div className="flex items-baseline justify-between p-3 rounded-xl bg-[#FAF7F2] border border-[#E9DFCE]">
              <div>
                <span className="text-2xl font-serif font-black text-[#211D19]">
                  {product.currency}{product.price.toFixed(2)}
                </span>
                {product.originalPrice > product.price && (
                  <span className="text-xs text-[#6F655B] line-through ml-2">
                    {product.currency}{product.originalPrice.toFixed(2)}
                  </span>
                )}
              </div>
              <span className="text-xs font-bold text-[#75592F] uppercase tracking-wider">
                Listed price — confirm at merchant
              </span>
            </div>
          </div>

          {/* Column B: Editorial Breakdown & Specs */}
          <div className="lg:col-span-8 flex flex-col justify-between h-full space-y-4">
            
            {/* Header: Brand */}
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2 text-xs">
                <span className="font-bold tracking-widest text-[#9E4455] uppercase font-mono">
                  {product.brand}
                </span>

                <span className="text-xs text-[#6F655B]">Desk-researched guide</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#211D19] leading-snug hover:text-[#75592F] transition-colors">
                <a 
                  href={`/blog/${product.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    if (navigateTo) navigateTo(`/blog/${product.slug}`);
                  }}
                >
                  {product.name}
                </a>
              </h3>

              {/* Benefit-first: who it is for + why choose it (not image-only) */}
              <div className="mt-4 p-4 rounded-2xl bg-[#FBF6EC] border border-[#E3D3B4]">
                <p className="text-sm font-bold text-[#35634A]">{getBenefits(product).bestFor}</p>
                <ul className="mt-2 space-y-1.5 text-sm text-[#4F4A46] leading-relaxed">
                  {getBenefits(product).bullets.map((line, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <Check className="w-3.5 h-3.5 text-[#3D7055] shrink-0 mt-0.5" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Key Active Ingredients */}
            {product.keyIngredients && (
              <div>
                <span className="text-xs font-bold text-[#75592F] uppercase tracking-wider block mb-1.5">
                  Key ingredients:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {product.keyIngredients.map((ing) => (
                    <span 
                      key={ing}
                      className="px-2.5 py-1 rounded-md bg-[#FAF7F2] border border-[#E9DFCE] text-xs text-[#4F4A46] font-medium"
                    >
                      {ing}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Pros and Cons Matrix */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="p-3 rounded-xl bg-[#FAF7F2] border border-[#E9DFCE]">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#3D7055] uppercase tracking-wider mb-2">
                  <Check className="w-3.5 h-3.5" />
                  <span>Pros</span>
                </div>
                <ul className="space-y-1.5 text-sm text-[#4F4A46] leading-relaxed">
                  {product.pros.map((pro, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="text-[#3D7055] font-bold">•</span>
                      <span>{pro}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-3 rounded-xl bg-[#FAF7F2] border border-[#E9DFCE]">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#9E4455] uppercase tracking-wider mb-2">
                  <X className="w-3.5 h-3.5" />
                  <span>Nuances &amp; Notes</span>
                </div>
                <ul className="space-y-1.5 text-sm text-[#4F4A46] leading-relaxed">
                  {product.cons.map((con, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="text-[#9E4455] font-bold">•</span>
                      <span>{con}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Editorial Verdict Excerpt */}
            <div className="pt-2 text-xs text-[#4F4A46] leading-relaxed italic border-t border-[#F5EFE6]">
              "{product.verdict}"
            </div>

            {/* Dual CTAs: Read Full Editorial Review + Shop Partner Deal */}
            <div className="pt-3 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                onClick={() => navigateTo && navigateTo(`/blog/${product.slug}`)}
                className="w-full py-3.5 min-h-12 px-4 rounded-full bg-[#FAF7F2] hover:bg-[#F2ECE4] border border-[#E9DFCE] text-[#211D19] text-sm font-bold tracking-wide transition-colors flex items-center justify-center gap-2"
              >
                <BookOpen className="w-4 h-4 text-[#75592F]" />
                <span>Read the guide</span>
              </button>

              <BuyButton product={product} label="Check Price at Merchant" className="w-full py-3.5 min-h-12 px-4 rounded-full bg-[#211D19] hover:bg-[#84683C] text-white text-sm font-bold tracking-wide transition-colors flex items-center justify-center gap-2 shadow-md" />
            </div>
            <p className="text-xs text-[#6F655B]">
              {getMerchantStatus(product.merchant) === 'unavailable' ? 'Merchant link currently unavailable — guide kept for reference. Listed price may be out of date.' : 'Affiliate link: we may earn a commission if you buy, at no extra cost to you. Listed price can change — confirm at the merchant.'}
            </p>

          </div>

        </div>
      </div>

    </article>
  );
}
