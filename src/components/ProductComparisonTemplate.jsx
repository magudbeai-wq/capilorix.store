import React, { useState } from 'react';
import { 
  Check, X, ExternalLink, ArrowRight, ShieldCheck, 
  Sparkles, Award, Scale, HelpCircle, Layers 
} from 'lucide-react';
import BuyButton from './BuyButton';
import TrustNotice from './TrustNotice';
import PinTemplate from './PinTemplate';
import { getBenefits } from '../data/benefits';
import { comparisons } from '../data/comparisons';

export default function ProductComparisonTemplate({ productA, productB, allProducts = [], onSelectA, onSelectB, navigateTo, comparison = null }) {
  if (!productA || !productB) {
    return null;
  }

  // Feature criteria
  const benefitsA = getBenefits(productA);
  const benefitsB = getBenefits(productB);
  const features = [
    { label: 'Best for', valA: benefitsA.bestFor.replace('Best for: ', ''), valB: benefitsB.bestFor.replace('Best for: ', '') },
    { label: 'Key benefit', valA: benefitsA.bullets[1] || benefitsA.bullets[0], valB: benefitsB.bullets[1] || benefitsB.bullets[0] },
    { label: 'Category & Focus', valA: productA.category, valB: productB.category },
    { label: 'Merchant & Origin', valA: productA.merchant, valB: productB.merchant },
    { label: 'Affiliate Network', valA: productA.affiliateNetwork || 'CJ Affiliate', valB: productB.affiliateNetwork || 'CJ Affiliate' },
    { label: 'Target Country', valA: productA.targetCountry || 'Global', valB: productB.targetCountry || 'Global' },
    { label: 'Key Active Ingredients', valA: (productA.keyIngredients || []).join(', ') || 'Specialized Complex', valB: (productB.keyIngredients || []).join(', ') || 'Specialized Complex' },
    { label: 'Category', valA: productA.category || 'Beauty', valB: productB.category || 'Beauty' },
    { label: 'Listed Price', valA: `${productA.currency || '$'}${productA.price}`, valB: `${productB.currency || '$'}${productB.price}` },
  ];

  return (
    <div className="bg-[#FAF7F2] min-h-screen text-[#211D19] py-10 font-sans">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#6F655B]">
          <button onClick={() => navigateTo('/')} className="hover:text-[#211D19]">Home</button>
          <span>/</span>
          <button onClick={() => navigateTo('/comparisons')} className="hover:text-[#211D19]">Comparisons</button>
          <span>/</span>
          <span className="text-[#211D19] font-semibold">{productA.brand} vs. {productB.brand}</span>
        </nav>

        {/* Header & Product Selectors */}
        <header className="text-center space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFFFFF] border border-[#D4C3A3] text-xs font-semibold uppercase tracking-wider text-[#75592F]">
            <Scale className="w-3.5 h-3.5 text-[#84683C]" />
            <span>Side-by-Side Comparison</span>
          </div>
          
          <h1 className="text-3xl sm:text-5xl font-serif font-semibold text-[#211D19] leading-tight">
            {productA.name} <br className="hidden sm:inline" />
            <span className="text-[#84683C] font-sans font-light text-2xl sm:text-3xl">vs.</span> {productB.name}
          </h1>

          <p className="text-sm sm:text-base font-semibold text-[#211D19] leading-relaxed">
            {comparison?.question || 'Which one fits your problem, routine and budget?'}
          </p>
          <p className="text-xs text-[#6F655B] leading-relaxed">
            Ad — affiliate links disclosed: Capilorix may earn a commission if you buy through links on this page,
            at no extra cost to you. Desk research only, not lab tested. Listed prices can change — confirm at the merchant.
          </p>

          {/* Interactive Switchers if allProducts available */}
          {allProducts.length > 1 && onSelectA && onSelectB && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 text-xs text-left max-w-xl mx-auto">
              <div>
                <label className="block font-bold text-[#4F4A46] uppercase mb-1 text-xs">Select Product A</label>
                <select
                  value={productA.id}
                  onChange={(e) => {
                    const found = allProducts.find((p) => p.id === e.target.value);
                    if (found) onSelectA(found);
                  }}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-[#E9DFCE] font-semibold text-[#211D19]"
                >
                  {allProducts.map((p) => (
                    <option key={p.id} value={p.id}>{p.brand} - {p.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-bold text-[#4F4A46] uppercase mb-1 text-xs">Select Product B</label>
                <select
                  value={productB.id}
                  onChange={(e) => {
                    const found = allProducts.find((p) => p.id === e.target.value);
                    if (found) onSelectB(found);
                  }}
                  className="w-full px-3 py-2 rounded-xl bg-white border border-[#E9DFCE] font-semibold text-[#211D19]"
                >
                  {allProducts.map((p) => (
                    <option key={p.id} value={p.id}>{p.brand} - {p.name}</option>
                  ))}
                </select>
              </div>
            </div>
          )}
        </header>

        <div className="max-w-3xl mx-auto"><TrustNotice navigateTo={navigateTo} /></div>

        {/* Answer-first summary for readers and answer engines */}
        <section aria-label="Quick answer" className="quick-answer max-w-3xl mx-auto space-y-2">
          <h2>Quick answer</h2>
          <p className="text-base text-[#211D19] leading-relaxed">
            {comparison?.question || 'Which one should you choose?'}{' '}
            Choose <strong>{productA.brand} {productA.name}</strong> if you want {benefitsA.bestFor.replace('Best for: ', '').toLowerCase()} ({productA.currency || '$'}{productA.price} listed at {productA.merchant}).
            Choose <strong>{productB.brand} {productB.name}</strong> if you want {benefitsB.bestFor.replace('Best for: ', '').toLowerCase()} ({productB.currency || '$'}{productB.price} listed at {productB.merchant}).
            There is no single winner — the right pick depends on your problem, routine and budget.
          </p>
        </section>

        {/* Side-by-Side Product Presentation Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Product A Card */}
          <div className="bg-[#FFFFFF] rounded-3xl border border-[#E9DFCE] p-6 shadow-sm space-y-4 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="relative h-64 rounded-2xl overflow-hidden bg-[#FAF7F2]">
                <img loading="lazy" decoding="async" width="800" height="800"
                  src={productA.frontImage || productA.image}
                  alt={productA.name}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#211D19] text-white text-xs font-mono font-bold">
                  Product A
                </span>
              </div>

              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#84683C] font-mono">
                  {productA.brand}
                </span>
                <h2 className="text-xl font-serif font-bold text-[#211D19] mt-0.5">
                  {productA.name}
                </h2>
                <div className="flex items-center gap-1 text-[#84683C] mt-1 text-xs">
                </div>
              </div>

              <div className="text-xs text-[#4F4A46] leading-relaxed">
                <p className="font-bold text-[#3D7055]">{benefitsA.bestFor}</p>
                <ul className="mt-1.5 space-y-1">
                  {benefitsA.bullets.map((line, i) => <li key={i}>• {line}</li>)}
                </ul>
                <button onClick={() => navigateTo(`/reviews/${productA.slug}`)} className="mt-2 font-bold text-[#75592F] underline">
                  Read the full {productA.brand} guide
                </button>
              </div>
            </div>

            <div className="pt-4 border-t border-[#F5EFE6] space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs text-[#6F655B] uppercase font-mono block">Listed Price</span>
                  <span className="text-2xl font-serif font-black text-[#211D19]">
                    {productA.currency || '$'}{productA.price}
                  </span>
                </div>
                <span className="text-xs text-[#4F4A46]">At <strong>{productA.merchant}</strong></span>
              </div>

              <BuyButton product={productA} label={`Check ${productA.brand} Price`} className="w-full py-3 rounded-xl bg-[#211D19] text-white text-xs font-semibold tracking-wider uppercase hover:bg-[#2C2926] transition-all flex items-center justify-center gap-2 shadow-xs" />
            </div>
          </div>

          {/* Product B Card */}
          <div className="bg-[#FFFFFF] rounded-3xl border border-[#E9DFCE] p-6 shadow-sm space-y-4 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="relative h-64 rounded-2xl overflow-hidden bg-[#FAF7F2]">
                <img loading="lazy" decoding="async" width="800" height="800"
                  src={productB.frontImage || productB.image}
                  alt={productB.name}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#211D19] text-white text-xs font-mono font-bold">
                  Product B
                </span>
              </div>

              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#84683C] font-mono">
                  {productB.brand}
                </span>
                <h2 className="text-xl font-serif font-bold text-[#211D19] mt-0.5">
                  {productB.name}
                </h2>
                <div className="flex items-center gap-1 text-[#84683C] mt-1 text-xs">
                </div>
              </div>

              <div className="text-xs text-[#4F4A46] leading-relaxed">
                <p className="font-bold text-[#3D7055]">{benefitsB.bestFor}</p>
                <ul className="mt-1.5 space-y-1">
                  {benefitsB.bullets.map((line, i) => <li key={i}>• {line}</li>)}
                </ul>
                <button onClick={() => navigateTo(`/reviews/${productB.slug}`)} className="mt-2 font-bold text-[#75592F] underline">
                  Read the full {productB.brand} guide
                </button>
              </div>
            </div>

            <div className="pt-4 border-t border-[#F5EFE6] space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs text-[#6F655B] uppercase font-mono block">Listed Price</span>
                  <span className="text-2xl font-serif font-black text-[#211D19]">
                    {productB.currency || '$'}{productB.price}
                  </span>
                </div>
                <span className="text-xs text-[#4F4A46]">At <strong>{productB.merchant}</strong></span>
              </div>

              <BuyButton product={productB} label={`Check ${productB.brand} Price`} className="w-full py-3 rounded-xl bg-[#211D19] text-white text-xs font-semibold tracking-wider uppercase hover:bg-[#2C2926] transition-all flex items-center justify-center gap-2 shadow-xs" />
            </div>
          </div>

        </div>

        {/* Feature Comparison Table */}
        <section className="bg-[#FFFFFF] rounded-3xl border border-[#E9DFCE] shadow-xs overflow-hidden">
          <div className="p-6 border-b border-[#E9DFCE]">
            <h3 className="text-xl font-serif font-bold text-[#211D19]">
              Detailed Technical &amp; Formulation Comparison
            </h3>
            <p className="text-xs text-[#6F655B] mt-1">
              Direct point-by-point specifications between {productA.brand} and {productB.brand}.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-[#FAF7F2] text-[#4F4A46] font-semibold uppercase tracking-wider text-xs border-b border-[#E9DFCE]">
                  <th className="py-3 px-6 w-1/3">Evaluation Metric</th>
                  <th className="py-3 px-6 w-1/3 font-serif font-bold text-[#211D19]">{productA.brand}</th>
                  <th className="py-3 px-6 w-1/3 font-serif font-bold text-[#211D19]">{productB.brand}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F5EFE6]">
                {features.map((f, i) => (
                  <tr key={i} className="hover:bg-[#FCFAF7] transition-colors">
                    <td className="py-3.5 px-6 font-semibold text-[#4F4A46]">{f.label}</td>
                    <td className="py-3.5 px-6 text-[#211D19] font-medium">{f.valA}</td>
                    <td className="py-3.5 px-6 text-[#211D19] font-medium">{f.valB}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Advantages & Disadvantages Side-by-Side */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          <div className="bg-[#FFFFFF] p-6 rounded-3xl border border-[#E9DFCE] space-y-4">
            <h3 className="text-lg font-serif font-bold text-[#211D19]">
              {productA.brand} Advantages &amp; Considerations
            </h3>
            
            <div className="space-y-3 text-xs">
              <div>
                <span className="font-bold text-[#2A6E3B] uppercase block mb-1.5 flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-[#2A6E3B]" />
                  <span>Strengths</span>
                </span>
                <ul className="space-y-1 text-[#211D19]">
                  {(productA.pros || ['Rapid dermal bioavailability', 'Non-comedogenic certification']).map((p, i) => (
                    <li key={i} className="flex items-start gap-1.5">&bull; {p}</li>
                  ))}
                </ul>
              </div>

              <div className="pt-2 border-t border-[#F5EFE6]">
                <span className="font-bold text-[#9C3A3A] uppercase block mb-1.5 flex items-center gap-1.5">
                  <X className="w-3.5 h-3.5 text-[#9C3A3A]" />
                  <span>Trade-offs</span>
                </span>
                <ul className="space-y-1 text-[#4F4A46]">
                  {(productA.cons || ['Higher unit cost per fluid ounce']).map((c, i) => (
                    <li key={i} className="flex items-start gap-1.5">&bull; {c}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="bg-[#FFFFFF] p-6 rounded-3xl border border-[#E9DFCE] space-y-4">
            <h3 className="text-lg font-serif font-bold text-[#211D19]">
              {productB.brand} Advantages &amp; Considerations
            </h3>
            
            <div className="space-y-3 text-xs">
              <div>
                <span className="font-bold text-[#2A6E3B] uppercase block mb-1.5 flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-[#2A6E3B]" />
                  <span>Strengths</span>
                </span>
                <ul className="space-y-1 text-[#211D19]">
                  {(productB.pros || ['Broad availability across global regions', 'High cost-to-volume ratio']).map((p, i) => (
                    <li key={i} className="flex items-start gap-1.5">&bull; {p}</li>
                  ))}
                </ul>
              </div>

              <div className="pt-2 border-t border-[#F5EFE6]">
                <span className="font-bold text-[#9C3A3A] uppercase block mb-1.5 flex items-center gap-1.5">
                  <X className="w-3.5 h-3.5 text-[#9C3A3A]" />
                  <span>Trade-offs</span>
                </span>
                <ul className="space-y-1 text-[#4F4A46]">
                  {(productB.cons || ['Requires longer absorption window before SPF']).map((c, i) => (
                    <li key={i} className="flex items-start gap-1.5">&bull; {c}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

        </section>

        {/* Different Use Cases ("Choose A if... / Choose B if...") */}
        <section className="bg-[#FFFFFF] p-6 sm:p-8 rounded-3xl border border-[#E9DFCE] space-y-6">
          <div className="border-b border-[#E9DFCE] pb-3">
            <h3 className="text-xl font-serif font-bold text-[#211D19]">
              Which Formula Should You Choose?
            </h3>
            <p className="text-xs text-[#6F655B] mt-1">
              Pick by your problem, routine and budget — not by the photo.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-xs">
            <div className="p-5 rounded-2xl bg-[#FAF7F2] border border-[#E9DFCE] space-y-2">
              <span className="font-serif font-bold text-sm text-[#211D19] block">
                Choose {productA.name} If:
              </span>
              <ul className="space-y-2 text-[#4F4A46] leading-relaxed">
                {(comparison?.chooseA || benefitsA.chooseIf).map((line, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-[#84683C] shrink-0 mt-0.5" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-5 rounded-2xl bg-[#FAF7F2] border border-[#E9DFCE] space-y-2">
              <span className="font-serif font-bold text-sm text-[#211D19] block">
                Choose {productB.name} If:
              </span>
              <ul className="space-y-2 text-[#4F4A46] leading-relaxed">
                {(comparison?.chooseB || benefitsB.chooseIf).map((line, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-[#84683C] shrink-0 mt-0.5" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Final Editorial Recommendation & Verdict Box */}
        <section className="p-6 sm:p-8 rounded-3xl bg-[#211D19] text-white space-y-4 shadow-xl">
          <div className="flex items-center gap-2 text-xs text-[#D4C3A3] uppercase font-mono font-bold tracking-wider">
            <Award className="w-4 h-4 text-[#D4C3A3]" />
            <span>The Capilorix Final Editorial Verdict</span>
          </div>

          <h3 className="text-2xl font-serif font-bold text-white">
            Our Independent Recommendation
          </h3>

          <p className="text-xs sm:text-sm text-[#D5CECE] font-light leading-relaxed">
            Both formulations have are sold through merchant listings we link to. For targeted dermal treatment and advanced active delivery, <strong>{productA.name}</strong> maintains a slight technical advantage. For extensive daily hydration and cost-effectiveness across household routines, <strong>{productB.name}</strong> represents an outstanding commercial option.
          </p>

          <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs">
            <span className="text-[#6F655B] font-mono text-xs">
              All partner links tested with rel="sponsored" attribution.
            </span>
            <div className="flex items-center gap-3">
              <BuyButton product={productA} label={`View ${productA.brand}`} className="px-4 py-2 rounded-xl bg-[#FFFFFF] text-[#211D19] font-semibold hover:bg-[#F2ECE4] transition-all" />
              <BuyButton product={productB} label={`View ${productB.brand}`} className="px-4 py-2 rounded-xl bg-white/10 text-white font-semibold hover:bg-white/20 transition-all" />
            </div>
          </div>
        </section>

        {/* Verdict by use case */}
        {comparison?.verdict && (
          <section className="bg-[#FFFFFF] rounded-3xl border border-[#E9DFCE] shadow-xs overflow-hidden">
            <div className="p-6 border-b border-[#E9DFCE]">
              <h3 className="text-xl font-serif font-bold text-[#211D19]">Verdict by Use Case</h3>
              <p className="text-xs text-[#6F655B] mt-1">No single winner — the right pick depends on your situation.</p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-[#FAF7F2] text-[#4F4A46] font-semibold uppercase tracking-wider text-xs border-b border-[#E9DFCE]">
                    <th className="py-3 px-6">Your situation</th>
                    <th className="py-3 px-6">Pick</th>
                    <th className="py-3 px-6">Why</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F5EFE6]">
                  {comparison.verdict.map((v, i) => (
                    <tr key={i} className="hover:bg-[#FCFAF7]">
                      <td className="py-3.5 px-6 font-semibold text-[#211D19]">{v.useCase}</td>
                      <td className="py-3.5 px-6 font-bold text-[#3D7055]">{v.pick}</td>
                      <td className="py-3.5 px-6 text-[#4F4A46]">{v.why}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Pin-ready creative + related comparisons */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          <div>
            <h3 className="text-lg font-serif font-bold text-[#211D19] mb-3">Save this comparison</h3>
            <PinTemplate productA={productA} productB={productB}
              headline={comparison?.pinHeadline} navigateTo={navigateTo} comparisonSlug={comparison?.slug} />
          </div>
          <div className="bg-[#FFFFFF] p-6 rounded-3xl border border-[#E9DFCE] space-y-3">
            <h3 className="text-lg font-serif font-bold text-[#211D19]">More A vs B comparisons</h3>
            {comparisons.filter((c) => c.slug !== comparison?.slug).slice(0, 6).map((c) => (
              <button key={c.slug} onClick={() => navigateTo(`/comparisons/${c.slug}`)}
                className="block w-full text-left p-3 rounded-xl bg-[#FAF7F2] border border-[#E9DFCE] hover:border-[#D4C3A3] text-xs">
                <span className="font-bold text-[#211D19]">{c.question}</span>
                <span className="block mt-0.5 text-[#75592F] font-semibold">Read A vs B →</span>
              </button>
            ))}
          </div>
        </section>

        {/* FTC Disclosure */}
        <div className="p-4 rounded-2xl bg-[#FFFFFF] border border-[#E9DFCE] text-xs text-[#6F655B] text-center leading-relaxed">
          Ad — affiliate disclosure: Capilorix is reader-supported and may earn a commission if you buy through links on this page, at no extra cost to you. Desk research only; listed prices can change, confirm at the merchant.
        </div>

      </div>
    </div>
  );
}

