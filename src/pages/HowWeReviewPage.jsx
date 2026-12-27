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
    <div className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-left bg-[#FAF7F2] text-[#211D19]">
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFFFFF] border border-[#D4C3A3] text-[#75592F] text-xs font-semibold uppercase tracking-wider mb-4">
          <Search className="w-3.5 h-3.5 text-[#84683C]" />
          <span>Our Research Method</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-serif font-black text-[#211D19] mb-4">
          How We Research Beauty Products
        </h1>
        <p className="text-sm text-[#4F4A46] max-w-2xl mx-auto font-light leading-relaxed">
          Capilorix is a small independent editorial site. We do desk research —
          ingredients, features, listed prices and merchant terms. We are not
          doctors, dermatologists or a testing laboratory, and we do not run
          clinical trials or participant panels.
        </p>
      </div>
      <div className="space-y-8 text-[#2D2D2A] text-sm leading-relaxed">
        {stages.map((s) => (
          <div key={s.n} className="p-8 rounded-3xl bg-[#FFFFFF] border border-[#E9DFCE] shadow-xs space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-[#84683C] uppercase tracking-wider font-mono">
              <span className="w-6 h-6 rounded-full bg-[#211D19] text-white flex items-center justify-center">{s.n}</span>
              <span>{s.kicker}</span>
            </div>
            <h2 className="text-2xl font-serif font-bold text-[#211D19]">{s.title}</h2>
            <p className="text-[#4F4A46]">{s.body}</p>
          </div>
        ))}
        <div className="p-8 rounded-3xl bg-[#FFFFFF] border border-[#D4C3A3] shadow-xs space-y-4">
          <h2 className="text-2xl font-serif font-bold text-[#211D19]">Our labels — what they mean</h2>
          <ul className="space-y-3 text-[#4F4A46]">
            <li><strong className="text-[#211D19]">Researched</strong> — desk research: published ingredients, features, listed prices, merchant terms and visible buyer signals. This is most Capilorix guides.</li>
            <li><strong className="text-[#211D19]">Editor&rsquo;s pick</strong> — our curation: we chose it for a clear benefit, routine fit or value at its listed price. Still desk research, still disclosed.</li>
            <li><strong className="text-[#211D19]">Tested by us</strong> — only if we personally used the product, with dates and notes on the page. We do not use this label today, and we never claim laboratory or clinical testing.</li>
          </ul>
          <h2 className="text-2xl font-serif font-bold text-[#211D19] pt-2">How products are chosen</h2>
          <p className="text-[#4F4A46]">We start from a reader problem (dry hair, winter barrier, first wig), shortlist products that plausibly address it, then compare A vs B by benefit, ingredients or features, listed price and who should skip. Commission rate does not decide the verdict, and unavailable merchants have their buy buttons hidden rather than promoted.</p>
          <h2 className="text-2xl font-serif font-bold text-[#211D19] pt-2">Prices, updates &amp; corrections</h2>
          <p className="text-[#4F4A46]">Listed prices are noted at publication and can change at any time — the merchant page always shows the current price and stock. We update guides when prices, formulas or merchant availability change materially, and we correct verified errors. Found a mistake? Contact the editorial team and we will check it.</p>
          <h2 className="text-2xl font-serif font-bold text-[#211D19] pt-2">Disclosure</h2>
          <p className="text-[#4F4A46]">Capilorix is reader-supported. Links marked as affiliate links may earn us a commission if you buy, at no extra cost to you. Disclosure appears at the top of every guide, above the first affiliate link, and on our Pinterest Pins.</p>
          <div className="flex flex-wrap gap-3 pt-2">
            <button onClick={() => navigateTo && navigateTo('/authors/capilorix-editorial-team')} className="min-h-11 rounded-full bg-[#211D19] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#84683C]">Meet the editorial team</button>
            <button onClick={() => navigateTo && navigateTo('/affiliate-disclosure')} className="min-h-11 rounded-full border border-[#D4C3A3] px-6 py-3 text-xs font-bold uppercase tracking-wider hover:bg-[#F2ECE4]">Full affiliate disclosure</button>
            <button onClick={() => navigateTo && navigateTo('/editorial-policy')} className="min-h-11 rounded-full border border-[#D4C3A3] px-6 py-3 text-xs font-bold uppercase tracking-wider hover:bg-[#F2ECE4]">Editorial policy</button>
          </div>
        </div>
      </div>
    </div>
  );
}
