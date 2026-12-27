import React from 'react';

const FAQS = [
  {
    q: 'How does Capilorix choose products?',
    a: 'We use desk research: published ingredient lists, product features, listed merchant prices and merchant terms. We are editors, not a testing laboratory, and we do not claim clinical trials or lab results.',
  },
  {
    q: 'Are the prices on Capilorix final?',
    a: 'No. Prices shown are the listed prices we recorded when the guide was published. They can change, so always confirm the current price, shipping and returns on the merchant page before buying.',
  },
  {
    q: 'Does Capilorix earn money from links?',
    a: 'Yes, on some links. Where we have an accepted affiliate relationship we may earn a commission if you buy, at no extra cost to you. Affiliate links are disclosed and marked sponsored. Products whose merchant link is currently unavailable show an unavailable notice instead of a buy button.',
  },
  {
    q: 'Which categories does Capilorix cover?',
    a: 'Our focus is hair care and human-hair products, skincare, and beauty devices, with guides written for shoppers in the US, UK, Canada, Australia and Europe. Start with the haircare, skincare and beauty-tools departments below.',
  },
];

export default function HomeFaq({ navigateTo }) {
  return (
    <section className="py-16 bg-[#FAF8F5] border-t border-[#EFE8DA]" aria-labelledby="home-faq-heading">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 id="home-faq-heading" className="text-3xl font-serif font-bold text-[#1A1A1A] mb-3">
          Frequently asked questions
        </h2>
        <p className="text-sm text-[#5A5552] font-light mb-8">
          How our guides work, what listed prices mean, and how affiliate links are disclosed.
          Read more in <button className="underline font-semibold" onClick={() => navigateTo('/how-we-review')}>How We Review</button> and
          our <button className="underline font-semibold" onClick={() => navigateTo('/affiliate-disclosure')}>affiliate disclosure</button>.
        </p>
        <div className="space-y-4">
          {FAQS.map((f) => (
            <details key={f.q} className="bg-white border border-[#EFE8DA] rounded-2xl px-5 py-4">
              <summary className="font-semibold text-sm text-[#1A1A1A] cursor-pointer">{f.q}</summary>
              <p className="mt-2 text-sm text-[#5A5552] leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
        <nav aria-label="Popular departments" className="mt-8 flex flex-wrap gap-2 text-xs font-semibold">
          {[['Haircare', '/haircare'], ['Skincare', '/skincare'], ['Beauty tools', '/beauty-tools'], ['Hair tools', '/hair-tools'], ['All products', '/products'], ['Buying guides', '/guides']].map(([label, path]) => (
            <button key={path} onClick={() => navigateTo(path)} className="px-3.5 py-1.5 rounded-full bg-white border border-[#D4C3A3] hover:bg-[#F2ECE4]">
              {label}
            </button>
          ))}
        </nav>
      </div>
    </section>
  );
}
