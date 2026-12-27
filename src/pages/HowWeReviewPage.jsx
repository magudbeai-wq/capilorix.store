import React from 'react';
import { Search, ShieldCheck, Scale, Tag } from 'lucide-react';

const stages = [
  {
    n: '1', kicker: 'Stage One: Ingredient Research', icon: Search,
    title: 'What the Ingredient List Tells Us',
    body: 'We read the published ingredient list (INCI) and product description for each product we cover. We note the headline ingredients, how the product is meant to be used, and anything a shopper should check first — for example fragrance, strong actives, or allergens. We are editors, not chemists or doctors, so we describe ingredients in plain language and never present our reading as laboratory analysis.',
  },
  {
    n: '2', kicker: 'Stage Two: Feature Comparison', icon: Scale,
    title: 'Comparing Like With Like',
    body: 'We compare similar products side by side: size, format, key ingredients, how often they are used, and who they seem designed for. Where a brand makes an efficacy claim, we label it as the brand\'s claim — we do not repeat marketing percentages as if we measured them ourselves.',
  },
  {
    n: '3', kicker: 'Stage Three: Buyer Signals', icon: ShieldCheck,
    title: 'What Recent Buyers Say',
    body: 'Because we do not run a testing laboratory or a trial panel, we point readers to recent buyer reviews on the merchant page and flag common complaints we can see there, such as scent, texture, sizing or shipping. If a product has few or no buyer reviews, we say so rather than inventing a rating.',
  },
  {
    n: '4', kicker: 'Stage Four: Price & Merchant Check', icon: Tag,
    title: 'Listed Prices and Merchant Terms',
    body: 'We note the listed price when we publish a guide and link to the merchant listing. Prices, stock and discounts change often, so the merchant page always shows the current price. We also remind readers to check delivery costs and the return policy before ordering, especially for international shipping.',
  },
];

export default function HowWeReviewPage({ navigateTo }) {
  return (
    <div className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-left bg-[#FAF8F5] text-[#1A1A1A]">
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFFFFF] border border-[#D4C3A3] text-[#8A7147] text-xs font-semibold uppercase tracking-wider mb-4">
          <Search className="w-3.5 h-3.5 text-[#A4895C]" />
          <span>Our Research Method</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-serif font-black text-[#1A1A1A] mb-4">
          How We Research Beauty Products
        </h1>
        <p className="text-sm text-[#5A5552] max-w-2xl mx-auto font-light leading-relaxed">
          Capilorix is a small independent editorial site. We do desk research —
          ingredients, features, listed prices and merchant terms. We are not
          doctors, dermatologists or a testing laboratory, and we do not run
          clinical trials or participant panels.
        </p>
      </div>
      <div className="space-y-8 text-[#2D2D2A] text-sm leading-relaxed">
        {stages.map((s) => (
          <div key={s.n} className="p-8 rounded-3xl bg-[#FFFFFF] border border-[#EFE8DA] shadow-xs space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-[#A4895C] uppercase tracking-wider font-mono">
              <span className="w-6 h-6 rounded-full bg-[#1A1A1A] text-white flex items-center justify-center">{s.n}</span>
              <span>{s.kicker}</span>
            </div>
            <h2 className="text-2xl font-serif font-bold text-[#1A1A1A]">{s.title}</h2>
            <p className="text-[#5A5552]">{s.body}</p>
          </div>
        ))}
        <p className="text-xs text-[#8A847F] text-center">
          Affiliate disclosure: some links on this site are affiliate links. If you
          buy through them we may earn a commission at no extra cost to you.
        </p>
      </div>
    </div>
  );
}
