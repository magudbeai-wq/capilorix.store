import React from 'react';
import { Award, ShieldCheck, Microscope, Users, Sparkles, Globe } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-left bg-[#FAF7F2] text-[#211D19]">
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFFFFF] border border-[#D4C3A3] text-[#75592F] text-xs font-semibold uppercase tracking-wider mb-4">
          <Microscope className="w-3.5 h-3.5 text-[#84683C]" />
          <span>Our Editorial Mission</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-serif font-black text-[#211D19] mb-4">
          About Capilorix
        </h1>
        <p className="text-base text-[#4F4A46] max-w-2xl mx-auto font-light leading-relaxed">
          Discover Better Beauty. Make Smarter Choices. We are an independent beauty guide dedicated to ingredient analysis, ingredient and feature reviews, and listed merchant prices.
        </p>
      </div>

      <div className="space-y-8 text-[#2D2D2A] text-sm leading-relaxed">
        <div className="p-8 rounded-3xl bg-[#FFFFFF] border border-[#E9DFCE] shadow-xs">
          <h2 className="text-2xl font-bold text-[#211D19] font-serif mb-4 flex items-center gap-2">
            <Award className="w-5 h-5 text-[#84683C]" />
            <span>Why Capilorix Was Founded</span>
          </h2>
          <p className="mb-4 text-[#4F4A46]">
            The international beauty and cosmetics industry is flooded with exaggerated marketing claims, counterfeit products, and confusing price fluctuations. <strong>Capilorix (capilorix.store)</strong> was built to serve as an independent guide for discerning consumers across the USA, UK, Canada, and Australia.
          </p>
          <p className="text-[#4F4A46]">
            Whether we are evaluating microcrystal spicule serums from REVOLVE, bio-identical ceramide restoratives from NOTINO Europe, Cindy Crawford's melon stem cell elixirs on OnBuy, or K-beauty cushions from Amorepacific, our mission is unwavering: empower readers with clear ingredient information and links to merchant listings.
          </p>
        </div>

        <div className="p-8 rounded-3xl bg-[#FFFFFF] border border-[#E9DFCE] shadow-xs">
          <h2 className="text-2xl font-bold text-[#211D19] font-serif mb-4 flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#3D7055]" />
            <span>How We Research</span>
          </h2>
          <ul className="space-y-4 text-[#4F4A46]">
            <li className="flex items-start gap-3">
              <span className="font-bold text-[#84683C] shrink-0 font-mono">1. Active Ingredient Research:</span>
              <span>We read published ingredient lists and plain-language explanations of common actives (for example urea, niacinamide or salicylic acid) so readers can see what is in a formula. We are editors, not doctors or a laboratory.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="font-bold text-[#84683C] shrink-0 font-mono">2. What to Check Before Buying:</span>
              <span>We flag things shoppers may want to check first — fragrance, strong actives, allergens and usage warnings from the merchant listing. We cannot certify a product's safety or authenticity.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="font-bold text-[#84683C] shrink-0 font-mono">3. Buyer Signals:</span>
              <span>We point readers to recent buyer reviews on the merchant page for texture, scent and wear, and we never invent ratings or review counts.</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="font-bold text-[#84683C] shrink-0 font-mono">4. Listed Prices & Merchant Links:</span>
              <span>We note the listed price when we publish and link to the merchant listing through affiliate networks such as CJ Affiliate. The merchant page always shows the current price.</span>
            </li>
          </ul>
        </div>

        <div className="p-8 rounded-3xl bg-[#FFFFFF] border border-[#E9DFCE] shadow-xs">
          <h2 className="text-2xl font-bold text-[#211D19] font-serif mb-4 flex items-center gap-2">
            <Globe className="w-5 h-5 text-[#9E4455]" />
            <span>Serving Global Beauty Connoisseurs</span>
          </h2>
          <p className="text-[#4F4A46]">
            Capilorix proudly serves readers in the United States, United Kingdom, Canada, Australia, and European Union. Our editorial team curates products with international availability, merchant links, and transparent currency localization.
          </p>
        </div>
      </div>
    </div>
  );
}
