import React from 'react';
import { Sparkles, ShieldCheck, Heart, Award, Globe, ExternalLink } from 'lucide-react';
import { mainCategories } from '../data/categories';
import { products } from '../data/products';

export default function Footer({ navigateTo, onOpenQuiz }) {
  const handleNav = (path) => {
    if (navigateTo) {
      navigateTo(path);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#211D19] text-[#FAF7F2] border-t border-[#2D2D2A] text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Top 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#2D2D2A]">
          
          {/* Brand Info (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <div>
              <span className="text-3xl font-serif font-black tracking-widest text-white block">
                CAPILORIX<span className="text-[#D4C3A3]">.</span>
              </span>
              <span className="text-xs tracking-[0.25em] text-[#D4C3A3] uppercase font-semibold block mt-1">
                Choose by benefit, not by photo.
              </span>
            </div>

            <p className="text-sm text-[#CFC6B8] leading-relaxed max-w-sm">
              Capilorix is an independent beauty guide comparing ingredients, features and listed merchant prices for shoppers in the USA, UK, Canada, Australia and Europe. We are editors doing desk research — not doctors or a testing laboratory.
            </p>

            <div className="flex flex-wrap items-center gap-3 text-xs text-[#D4C3A3] pt-1">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#D4C3A3]" />
                Independent Ingredient Guides
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <Globe className="w-4 h-4 text-[#D4C3A3]" />
                US • UK • CA • AU • EU
              </span>
            </div>
          </div>

          {/* Column 1: The 8 Main Departments */}
          <div>
            <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-4 font-mono">
              Shop by concern
            </h3>
            <ul className="space-y-1 text-sm text-[#CFC6B8]">
              {mainCategories.map((c) => (
                <li key={c.slug}>
                  <button onClick={() => handleNav(`/${c.slug}`)} className="hover:text-white transition-colors py-1.5 inline-block">
                    {c.name}
                  </button>
                </li>
              ))}
              {[['/hair-care-guide','Hair Care Hub'],['/skincare-guide','Skincare Hub'],['/wigs-guide','Wigs & Hair Pieces Hub'],['/checklists/hair-reset','Hair Reset Checklist'],['/checklists/winter-barrier','Winter Barrier Checklist'],['/checklists/wig-beginner','Wig Beginner Checklist']].map(([path,label]) => (
                <li key={path}>
                  <button onClick={() => handleNav(path)} className="hover:text-white transition-colors py-1.5 inline-block font-semibold text-[#D4C3A3]">
                    {label}
                  </button>
                </li>
              ))}
              <li className="pt-1">
                <button onClick={() => handleNav('/products')} className="text-[#D4C3A3] hover:underline font-semibold">
                  All Products Directory ({products.length}) &rarr;
                </button>
              </li>
            </ul>
          </div>

          {/* Column 2: Editorial & Reviews */}
          <div>
            <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-4 font-mono">
              Editorial &amp; comparisons
            </h3>
            <ul className="space-y-1 text-sm text-[#CFC6B8]">
              <li>
                <button onClick={() => handleNav('/reviews')} className="hover:text-white transition-colors py-1.5 inline-block">
                  Editorial Review Archive ({products.length} Posts)
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/comparisons')} className="hover:text-white transition-colors py-1.5 inline-block">
                  Side-by-Side Comparison Matrix
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/guides')} className="hover:text-white transition-colors py-1.5 inline-block">
                  Ingredient Buying Guides
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/how-we-review')} className="hover:text-white transition-colors py-1.5 inline-block">
                  How We Review
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/authors/capilorix-editorial-team')} className="hover:text-white transition-colors py-1.5 inline-block">
                  Capilorix Editorial Team
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/editorial-policy')} className="hover:text-white transition-colors py-1.5 inline-block">
                  Editorial &amp; Corrections Policy
                </button>
              </li>
              <li>
                <button onClick={onOpenQuiz} className="hover:text-white transition-colors text-[#E3B8B8] font-semibold">
                  Skin Diagnostic Quiz →
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Trust & Legal */}
          <div>
            <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-4 font-mono">
              Trust &amp; Legal
            </h3>
            <ul className="space-y-1 text-sm text-[#CFC6B8]">
              <li>
                <button onClick={() => handleNav('/about')} className="hover:text-white transition-colors py-1.5 inline-block">
                  About Capilorix
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/affiliate-disclosure')} className="hover:text-white transition-colors py-1.5 inline-block">
                  FTC Affiliate Disclosure
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/privacy-policy')} className="hover:text-white transition-colors py-1.5 inline-block">
                  Privacy Policy (GDPR/CCPA)
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/terms')} className="hover:text-white transition-colors py-1.5 inline-block">
                  Terms of Service &amp; Disclaimer
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('/contact')} className="hover:text-white transition-colors py-1.5 inline-block">
                  Contact Editorial Team
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Transparent FTC Affiliate Disclosure & Compliance Banner */}
        <div className="py-6 border-b border-[#2D2D2A] text-xs text-[#B9AEA0] leading-relaxed space-y-2">
          <p>
            <strong className="text-[#CFC6B8]">FTC Affiliate &amp; Commercial Disclosure:</strong> Capilorix participates in affiliate marketing programs including CJ Affiliate (Commission Junction) and direct merchant programs. When you click links to products from merchant listings and make a purchase, we may earn an affiliate commission at zero additional cost to you. Prices and stock shown here were listed at publication and can change at any time — the merchant page shows the current price.
          </p>
          <p>
            <strong className="text-[#CFC6B8]">Medical &amp; FDA Disclaimer:</strong> The content published on Capilorix is intended exclusively for educational, journalistic, and informational purposes. Our guides are not medical advice, diagnosis, or treatment. Consult a qualified healthcare professional about skin or scalp conditions.
          </p>
        </div>

        {/* Bottom Copyright & Masthead */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#B9AEA0]">
          <div>
            © {new Date().getFullYear()} Capilorix. All rights reserved. Choose by benefit, not by photo.
          </div>
          <div className="flex items-center gap-6">
            <button onClick={() => handleNav('/privacy-policy')} className="hover:text-[#CFC6B8] transition-colors">Privacy</button>
            <button onClick={() => handleNav('/terms')} className="hover:text-[#CFC6B8] transition-colors">Terms</button>
            <button onClick={() => handleNav('/affiliate-disclosure')} className="hover:text-[#CFC6B8] transition-colors">Disclosures</button>
            <button onClick={() => handleNav('/contact')} className="hover:text-[#CFC6B8] transition-colors">Contact</button>
          </div>
        </div>

      </div>
    </footer>
  );
}
