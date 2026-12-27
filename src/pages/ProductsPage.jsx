import React, { useState } from 'react';
import { products, beautyCategories } from '../data/products';
import ProductCard from '../components/ProductCard';
import { sortByEarningPotential } from '../data/merchantStatus';
import { Sparkles, Search, Filter, ArrowUpDown, ShoppingBag } from 'lucide-react';

export default function ProductsPage({ navigateTo, initialCategory = 'All' }) {
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('featured'); // 'featured', 'rating', 'price-low', 'price-high'

  const categories = ['All', ...beautyCategories.map(c => c.name)];

  // Filter & Search
  const filtered = products.filter((p) => {
    const targetSlug = selectedCategory.toLowerCase().replace(/\s+/g, '-');
    const matchesCat = selectedCategory === 'All' || 
      p.category === selectedCategory ||
      p.mainCategory === targetSlug ||
      (p.secondaryCategories && p.secondaryCategories.includes(targetSlug));
      
    const matchesSearch = !searchTerm || 
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (p.keyIngredients && p.keyIngredients.some(k => k.toLowerCase().includes(searchTerm.toLowerCase())));
    return matchesCat && matchesSearch;
  });

  // Sort
  const sorted = (sortBy === 'featured' ? sortByEarningPotential(filtered) : [...filtered]).sort((a, b) => {
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    return 0; // featured handled below
  });

  return (
    <div className="bg-[#FAF7F2] min-h-screen text-[#211D19] py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Breadcrumb & Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 text-xs text-[#6F655B] mb-3">
            <button onClick={() => navigateTo('/')} className="hover:text-[#211D19]">Home</button>
            <span>/</span>
            <span className="text-[#211D19] font-semibold">Products Directory</span>
            {selectedCategory !== 'All' && (
              <>
                <span>/</span>
                <span className="text-[#84683C] font-semibold">{selectedCategory}</span>
              </>
            )}
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E9DFCE] pb-6">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFFFFF] border border-[#D4C3A3] text-xs font-semibold uppercase tracking-wider text-[#75592F] mb-2">
                <ShoppingBag className="w-3.5 h-3.5 text-[#84683C]" />
                <span>The Capilorix Curated Directory</span>
              </div>
              <h1 className="text-3xl sm:text-5xl font-serif font-black text-[#211D19]">
                All compared Beauty Formulas
              </h1>
              <p className="mt-2 text-sm text-[#4F4A46] max-w-2xl font-light">
                Browse {products.length} skincare, haircare, cosmetics, anti-aging, and body-care products compared by ingredients, features and listed merchant prices.
              </p>
            </div>

            <div className="text-xs text-[#6F655B] font-mono">
              Showing <span className="font-bold text-[#211D19]">{sorted.length}</span> of {products.length} Formulas
            </div>
          </div>
        </div>

        {/* Filter and Control Bar */}
        <div className="bg-[#FFFFFF] p-4 sm:p-5 rounded-2xl border border-[#E9DFCE] shadow-xs mb-8 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            
            {/* Search Input */}
            <div className="relative flex-1">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search products by active ingredient, brand, or concern..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#FAF7F2] border border-[#E9DFCE] text-xs sm:text-sm text-[#211D19] placeholder-[#6F655B] focus:outline-none focus:border-[#84683C]"
              />
              <Search className="w-4 h-4 text-[#6F655B] absolute left-3.5 top-1/2 -translate-y-1/2" />
            </div>

            {/* Sort Selector */}
            <div className="flex items-center gap-2 shrink-0">
              <span className="text-xs font-semibold text-[#6F655B] flex items-center gap-1">
                <ArrowUpDown className="w-3.5 h-3.5" />
                <span>Sort By:</span>
              </span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-[#FAF7F2] border border-[#E9DFCE] rounded-xl px-3 py-2 text-xs font-semibold text-[#211D19] focus:outline-none focus:border-[#84683C]"
              >
                <option value="featured">Editorial Rank (Featured)</option>
                <option value="name">Name A–Z</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>

          </div>

          {/* Category Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pt-2 border-t border-[#F5EFE6] scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#211D19] text-white shadow-xs'
                    : 'bg-[#FAF7F2] text-[#4F4A46] hover:text-[#211D19] hover:bg-[#F2ECE4] border border-[#E9DFCE]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards Stack */}
        {sorted.length > 0 ? (
          <div className="space-y-8">
            {sorted.map((product, idx) => (
              <ProductCard
                key={product.id}
                product={product}
                rank={idx + 1}
                navigateTo={navigateTo}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-[#FFFFFF] rounded-2xl border border-dashed border-[#E9DFCE] p-8">
            <h3 className="text-xl font-serif font-bold text-[#211D19] mb-2">No Matching Formulas Found</h3>
            <p className="text-xs text-[#6F655B] mb-4">
              We couldn't find any products matching "{searchTerm}". Try clearing your search query.
            </p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('All');
              }}
              className="px-5 py-2.5 rounded-xl bg-[#211D19] text-white text-xs font-semibold"
            >
              Reset All Filters
            </button>
          </div>
        )}

      </div>
    </div>
  );
}

