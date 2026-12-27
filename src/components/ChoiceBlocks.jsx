import React from 'react';
import { ArrowRight, Scale } from 'lucide-react';
import { comparisons } from '../data/comparisons';
import { products } from '../data/products';

// Benefit-led A/B choice blocks: people choose by problem, not by image.
// Each block asks the buyer's question and links to the comparison/guide.
const CHOICES = [
  {
    question: 'Dry, tight skin or clogged, textured skin?',
    benefit: 'Repair the barrier first, or resurface — the order matters.',
    path: '/comparisons/rael-microcrystal-serum-vs-ceramide-barrier-serum',
    cta: 'Serum A vs B',
  },
  {
    question: 'First wig: half wig or full lace?',
    benefit: 'Beginner ease vs full coverage, compared honestly.',
    path: '/comparisons/isee-half-wig-vs-isee-m-cap-9x6',
    cta: 'Wig A vs B',
  },
  {
    question: 'Rough bumpy legs or cracked winter skin?',
    benefit: 'KP smoothing and barrier rescue are different jobs.',
    path: '/comparisons/first-aid-beauty-kp-lotion-vs-barrier-balm',
    cta: 'Body care A vs B',
  },
  {
    question: 'No routine yet — SPF or starter kit?',
    benefit: 'Where a beginner budget works hardest first.',
    path: '/comparisons/beauty-of-joseon-spf-vs-first-aid-beauty-kit',
    cta: 'Beginner A vs B',
  },
];

export default function ChoiceBlocks({ navigateTo }) {
  return (
    <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-label="Choose by benefit">
      <div className="mb-8">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFFFFF] border border-[#D4C3A3] text-xs font-semibold uppercase tracking-wider text-[#75592F] mb-3">
          <Scale className="w-3.5 h-3.5 text-[#84683C]" />
          <span>Choose by benefit, not by photo</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#211D19]">
          Dry hair or thinning? Barrier or breakouts? Start here.
        </h2>
        <p className="mt-2 text-sm text-[#4F4A46] max-w-2xl font-light">
          Every Capilorix guide says who a product is for, what problem it addresses, and when the
          alternative is the better buy. {comparisons.length} head-to-head A vs B comparisons across{' '}
          {products.length} products — affiliate links disclosed, listed prices to confirm at the merchant.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {CHOICES.map((c) => (
          <button key={c.path} onClick={() => navigateTo(c.path)}
            className="text-left p-5 rounded-2xl bg-[#FFFFFF] border border-[#E9DFCE] hover:border-[#D4C3A3] hover:shadow-lg transition-all">
            <p className="font-serif font-bold text-[#211D19] leading-snug">{c.question}</p>
            <p className="mt-2 text-xs text-[#4F4A46] leading-relaxed">{c.benefit}</p>
            <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#75592F]">
              {c.cta} <ArrowRight className="w-3.5 h-3.5" />
            </span>
          </button>
        ))}
      </div>
      <div className="mt-6">
        <button onClick={() => navigateTo('/comparisons')}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#211D19] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#84683C] transition-colors">
          All A vs B comparisons <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
}
