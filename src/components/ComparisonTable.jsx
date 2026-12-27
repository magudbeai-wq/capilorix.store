import React from 'react';
import { products } from '../data/products';
import { sortByEarningPotential } from '../data/merchantStatus';
import { Check, ExternalLink, Award, BookOpen, ArrowRight } from 'lucide-react';
import BuyButton from './BuyButton';

export default function ComparisonTable({ navigateTo }) {
  // Showcase top 8 compared products for clean matrix readability
  const comparisonProducts = sortByEarningPotential(products).slice(0, 8);

  return (
    <section id="compare-section" className="py-16 bg-[#FAF7F2] border-b border-[#E9DFCE] text-[#211D19]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFFFFF] border border-[#D4C3A3] text-xs font-semibold uppercase tracking-wider text-[#75592F] mb-3">
            <Award className="w-3.5 h-3.5 text-[#84683C]" />
            <span>Side-by-Side Matrix</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#211D19]">
            Product Comparison Section
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#4F4A46] font-light">
            Compare active delivery mechanisms, ingredients and features, listed merchant pricing, and honest pros and cons side-by-side.
          </p>
        </div>

        {/* Matrix Container */}
        <div className="overflow-x-auto rounded-2xl border border-[#E9DFCE] shadow-sm bg-[#FFFFFF]">
          <table className="w-full text-left border-collapse min-w-[850px]">
            <thead>
              <tr className="bg-[#FDFBF7] border-b border-[#E9DFCE] text-xs text-[#75592F] uppercase tracking-wider">
                <th className="py-4 px-6 font-semibold">Formula &amp; Brand</th>
                <th className="py-4 px-4 font-semibold">Merchant</th>
                <th className="py-4 px-4 font-semibold">Category</th>
                <th className="py-4 px-4 font-semibold">Key Actives</th>
                <th className="py-4 px-4 font-semibold">Listed Price</th>
                <th className="py-4 px-6 text-right font-semibold">Merchant Link</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F5EFE6] text-sm">
              {comparisonProducts.map((p, index) => (
                <tr 
                  key={p.id} 
                  className={`hover:bg-[#FAF7F2] transition-colors ${
                    index === 0 ? 'bg-[#FDFBF7]' : ''
                  }`}
                >
                  {/* Product Thumbnail & Title */}
                  <td className="py-4 px-6">
                    <div className="flex items-center gap-3">
                      <img 
                        src={p.image} 
                        alt={p.name} 
                        className="w-12 h-12 rounded-lg object-cover border border-[#E9DFCE] shrink-0" 
                        loading="lazy"
                      />
                      <div>
                        <span className="text-xs uppercase font-bold text-[#9E4455] block tracking-wider font-mono">
                          {p.brand}
                        </span>
                        <a
                          href={`/blog/${p.slug}`}
                          onClick={(e) => {
                            e.preventDefault();
                            if (navigateTo) navigateTo(`/blog/${p.slug}`);
                          }}
                          className="font-serif font-bold text-[#211D19] hover:text-[#75592F] transition-colors block text-sm line-clamp-1"
                        >
                          {p.name}
                        </a>
                        <span className="text-xs text-[#6F655B] block">
                          {p.badge}
                        </span>
                      </div>
                    </div>
                  </td>

                  <td className="py-4 px-4 whitespace-nowrap">
                    <span className="text-xs text-[#4F4A46]">{p.merchant}</span>
                  </td>

                  {/* Category */}
                  <td className="py-4 px-4">
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#FAF7F2] border border-[#E9DFCE] text-[#4F4A46] whitespace-nowrap">
                      {p.category}
                    </span>
                  </td>

                  {/* Key Actives */}
                  <td className="py-4 px-4">
                    <span className="text-xs text-[#4F4A46] block line-clamp-2">
                      {p.keyIngredients ? p.keyIngredients.slice(0, 2).join(', ') : p.features[0]}
                    </span>
                  </td>

                  {/* Price */}
                  <td className="py-4 px-4 whitespace-nowrap">
                    <span className="font-serif font-bold text-base text-[#211D19]">
                      {p.currency}{p.price.toFixed(2)}
                    </span>
                    {p.discountPercent > 0 && (
                      <span className="block text-xs text-[#9E4455] font-bold">
                        Listed {p.discountPercent}% off
                      </span>
                    )}
                  </td>

                  {/* Actions */}
                  <td className="py-4 px-6 text-right whitespace-nowrap">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={() => navigateTo && navigateTo(`/blog/${p.slug}`)}
                        className="p-2 rounded-lg bg-[#FAF7F2] hover:bg-[#F2ECE4] border border-[#E9DFCE] text-[#211D19] transition-colors"
                        title="Read In-Depth Review"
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

        {/* Matrix Footer CTA */}
        <div className="mt-6 text-center">
          <button
            onClick={() => navigateTo && navigateTo('/products')}
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#75592F] hover:text-[#211D19] transition-colors"
          >
            <span>View All {products.length} Formulas in Interactive Catalog</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
}
