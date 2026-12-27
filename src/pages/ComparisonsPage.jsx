import React, { useState } from 'react';
import { products } from '../data/products';
import { mainCategories } from '../data/categories';
import ProductComparisonTemplate from '../components/ProductComparisonTemplate';
import { 
  Award, 
  
  ExternalLink, 
  BookOpen, 
  Scale,
  Sparkles, 
  ArrowRight,
  Filter,
  Layers
} from 'lucide-react';
import BuyButton from '../components/BuyButton';
import { comparisons, getComparison } from '../data/comparisons';
import { getBenefits } from '../data/benefits';

export default function ComparisonsPage({ navigateTo, slug = null }) {
  const comparison = slug ? getComparison(slug) : null;
  const bySlug = (s) => products.find((p) => p.slug === s);
  const [viewMode, setViewMode] = useState('sideBySide'); // 'sideBySide' | 'matrix'
  const [selectedCat, setSelectedCat] = useState('All');
  const [productA, setProductA] = useState(
    (comparison && bySlug(comparison.aSlug)) || bySlug(comparisons[0].aSlug) || products[0]);
  const [productB, setProductB] = useState(
    (comparison && bySlug(comparison.bSlug)) || bySlug(comparisons[0].bSlug) || products[1] || products[0]);

  const filtered = selectedCat === 'All' 
    ? products 
    : products.filter(p => p.mainCategory === selectedCat || (p.secondaryCategories && p.secondaryCategories.includes(selectedCat)));

  return (
    <div className="bg-[#FAF7F2] min-h-screen text-[#211D19] py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#6F655B] mb-6">
          <button onClick={() => navigateTo('/')} className="hover:text-[#211D19]">Home</button>
          <span>/</span>
          <span className="text-[#211D19] font-semibold">A vs B comparisons</span>
        </nav>

        {/* View Mode Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8 pb-4 border-b border-[#E9DFCE]">
          <div>
            <h1 className="text-2xl sm:text-4xl font-serif font-black text-[#211D19]">
              A vs B: Choose by Benefit
            </h1>
            <p className="text-sm text-[#4F4A46] mt-2 max-w-2xl">
              {comparisons.length} head-to-head comparisons — who each product is for, what problem it
              addresses, ingredients, listed prices and verdict by use case. Affiliate links disclosed.
            </p>
          </div>

          <div className="flex items-center gap-1.5 p-1 rounded-xl bg-[#FFFFFF] border border-[#E9DFCE]">
            <button
              onClick={() => setViewMode('sideBySide')}
              className={`flex items-center gap-1.5 px-3.5 py-2 min-h-10 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                viewMode === 'sideBySide'
                  ? 'bg-[#211D19] text-white shadow-xs'
                  : 'text-[#4F4A46] hover:text-[#211D19]'
              }`}
            >
              <Scale className="w-3.5 h-3.5" />
              <span>Side-by-Side (A vs B)</span>
            </button>

            <button
              onClick={() => setViewMode('matrix')}
              className={`flex items-center gap-1.5 px-3.5 py-2 min-h-10 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                viewMode === 'matrix'
                  ? 'bg-[#211D19] text-white shadow-xs'
                  : 'text-[#4F4A46] hover:text-[#211D19]'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Full Catalog Matrix</span>
            </button>
          </div>
        </div>

        {/* Curated A/B index */}
        <section aria-label="Curated comparisons" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
          {comparisons.map((c) => {
            const a = bySlug(c.aSlug); const b = bySlug(c.bSlug);
            if (!a || !b) return null;
            return (
              <button key={c.slug} onClick={() => navigateTo(`/comparisons/${c.slug}`)}
                className={`text-left p-5 rounded-2xl bg-[#FFFFFF] border transition-all hover:shadow-lg ${comparison?.slug === c.slug ? 'border-[#84683C] ring-2 ring-[#D4C3A3]' : 'border-[#E9DFCE] hover:border-[#D4C3A3]'}`}>
                <p className="text-xs font-bold uppercase tracking-widest text-[#9E4455]">A vs B</p>
                <p className="mt-1 font-serif font-bold text-[#211D19] leading-snug">{c.question}</p>
                <p className="mt-2 text-xs text-[#4F4A46]">{a.brand} {a.currency}{a.price} · {b.brand} {b.currency}{b.price} (listed)</p>
                <p className="mt-1 text-xs font-semibold text-[#3D7055]">{getBenefits(a).bestFor}</p>
                <p className="text-xs font-semibold text-[#3D7055]">{getBenefits(b).bestFor}</p>
              </button>
            );
          })}
        </section>

        {/* MODE 1: Side-by-Side Dual Audit */}
        {viewMode === 'sideBySide' && (
          <ProductComparisonTemplate
            key={comparison?.slug || 'custom'}
            productA={productA}
            productB={productB}
            allProducts={products}
            onSelectA={setProductA}
            onSelectB={setProductB}
            navigateTo={navigateTo}
            comparison={comparison}
          />
        )}

        {/* MODE 2: Full Catalog Matrix */}
        {viewMode === 'matrix' && (
          <div className="space-y-6">
            {/* Category Filter Bar */}
            <div className="flex items-center justify-start gap-2 overflow-x-auto pb-3 scrollbar-none">
              <button
                onClick={() => setSelectedCat('All')}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                  selectedCat === 'All'
                    ? 'bg-[#211D19] text-white shadow-xs'
                    : 'bg-[#FFFFFF] text-[#4F4A46] hover:text-[#211D19] border border-[#E9DFCE]'
                }`}
              >
                All Departments ({products.length})
              </button>
              {mainCategories.map((c) => (
                <button
                  key={c.slug}
                  onClick={() => setSelectedCat(c.slug)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                    selectedCat === c.slug
                      ? 'bg-[#211D19] text-white shadow-xs'
                      : 'bg-[#FFFFFF] text-[#4F4A46] hover:text-[#211D19] border border-[#E9DFCE]'
                  }`}
                >
                  {c.name}
                </button>
              ))}
            </div>

            {/* Matrix Table */}
            <div className="overflow-x-auto rounded-3xl border border-[#E9DFCE] shadow-xs bg-[#FFFFFF]">
              <table className="w-full text-left border-collapse min-w-[900px]">
                <thead>
                  <tr className="bg-[#FDFBF7] border-b border-[#E9DFCE] text-xs text-[#75592F] uppercase tracking-wider font-mono">
                    <th className="py-4 px-6 font-semibold">Formula &amp; Brand</th>
                    <th className="py-4 px-4 font-semibold">Category</th>
                    <th className="py-4 px-4 font-semibold">Merchant</th>
                    <th className="py-4 px-4 font-semibold">Key Actives</th>
                    <th className="py-4 px-4 font-semibold">Price</th>
                    <th className="py-4 px-6 text-right font-semibold">Quick Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F5EFE6] text-xs">
                  {filtered.map((p) => (
                    <tr key={p.id} className="hover:bg-[#FAF7F2] transition-colors">
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-3">
                          <img loading="lazy" decoding="async" width="800" height="800"
                            src={p.frontImage || p.image}
                            alt={p.name}
                            className="w-12 h-12 object-cover rounded-xl bg-[#FAF7F2] border border-[#E9DFCE] shrink-0"
                          />
                          <div>
                            <span className="text-xs font-bold text-[#84683C] uppercase tracking-wider font-mono block">
                              {p.brand}
                            </span>
                            <span className="font-serif font-bold text-sm text-[#211D19] block max-w-xs truncate" title={p.name}>
                              {p.name}
                            </span>
                            <span className="text-xs text-[#6F655B] mt-0.5 block font-mono">
                              Merchant: {p.merchant} ({p.targetCountry || 'Global'})
                            </span>
                          </div>
                        </div>
                      </td>

                      <td className="py-4 px-4 whitespace-nowrap">
                        <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#FAF7F2] border border-[#E9DFCE] text-[#4F4A46]">
                          {p.subCategory || p.category}
                        </span>
                      </td>

                      <td className="py-4 px-4 whitespace-nowrap">
                        <span className="text-xs text-[#4F4A46]">{p.merchant}</span>
                      </td>

                      <td className="py-4 px-4">
                        <span className="text-xs text-[#4F4A46] block line-clamp-2">
                          {p.keyIngredients ? p.keyIngredients.slice(0, 2).join(', ') : 'Specialized Complex'}
                        </span>
                      </td>

                      <td className="py-4 px-4 whitespace-nowrap">
                        <span className="font-serif font-bold text-base text-[#211D19]">
                          {p.currency}{p.price}
                        </span>
                      </td>

                      <td className="py-4 px-6 text-right whitespace-nowrap">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => {
                              setProductA(p);
                              setViewMode('sideBySide');
                              window.scrollTo({ top: 0, behavior: 'smooth' });
                            }}
                            className="px-2.5 py-1.5 rounded-lg bg-[#FAF7F2] hover:bg-[#F2ECE4] border border-[#E9DFCE] text-xs font-semibold text-[#75592F] transition-colors"
                          >
                            Compare A/B
                          </button>

                          <button
                            onClick={() => navigateTo && navigateTo(`/blog/${p.slug}`)}
                            className="p-1.5 rounded-lg bg-[#FAF7F2] hover:bg-[#F2ECE4] border border-[#E9DFCE] text-[#211D19] transition-colors"
                            title="Read Review"
                          >
                            <BookOpen className="w-3.5 h-3.5 text-[#75592F]" />
                          </button>

                          <BuyButton product={p} label="Shop" className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#211D19] hover:bg-[#84683C] text-white text-xs font-semibold transition-colors shadow-xs" />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
