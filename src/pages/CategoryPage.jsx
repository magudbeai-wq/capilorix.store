import React, { useState } from 'react';
import { mainCategories } from '../data/categories';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import TrustNotice from '../components/TrustNotice';
import { sortByEarningPotential } from '../data/merchantStatus';
import { 
  Sparkles, 
  Search, 
  Filter, 
  ArrowUpDown, 
  ShoppingBag, 
  ChevronRight, 
  HelpCircle,
  Award,
  CheckCircle2,
  BookOpen
} from 'lucide-react';

export default function CategoryPage({ categorySlug, navigateTo, subCategoryParam = 'All' }) {
  const category = mainCategories.find((c) => c.slug === categorySlug) || mainCategories[0];
  const [selectedSubCategory, setSelectedSubCategory] = useState(subCategoryParam);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('featured');

  // Filter products for this category
  const categoryProducts = products.filter((p) => {
    const inMain = p.mainCategory === category.slug;
    const inSecondary = p.secondaryCategories && p.secondaryCategories.includes(category.slug);
    const matchesCategory = inMain || inSecondary;

    const matchesSub = selectedSubCategory === 'All' || 
      p.subCategory === selectedSubCategory ||
      (p.features && p.features.some(f => f.toLowerCase().includes(selectedSubCategory.toLowerCase()))) ||
      p.name.toLowerCase().includes(selectedSubCategory.toLowerCase());

    const matchesSearch = !searchTerm || 
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (p.keyIngredients && p.keyIngredients.some(k => k.toLowerCase().includes(searchTerm.toLowerCase())));

    return matchesCategory && matchesSub && matchesSearch;
  });

  // Sort
  const sortedProducts = (sortBy === 'featured' ? sortByEarningPotential(categoryProducts) : [...categoryProducts]).sort((a, b) => {
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    return 0; // featured maintains curated ranking
  });

  return (
    <div className="bg-[#FAF7F2] min-h-screen text-[#211D19] py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#6F655B] mb-6">
          <button onClick={() => navigateTo('/')} className="hover:text-[#211D19] transition-colors">
            Home
          </button>
          <span>/</span>
          <button onClick={() => navigateTo('/products')} className="hover:text-[#211D19] transition-colors">
            Departments
          </button>
          <span>/</span>
          <span className="text-[#211D19] font-semibold">{category.name}</span>
          {selectedSubCategory !== 'All' && (
            <>
              <span>/</span>
              <span className="text-[#84683C] font-semibold">{selectedSubCategory}</span>
            </>
          )}
        </nav>

        {/* Category Hero Banner Spread */}
        <header className="relative rounded-3xl bg-[#FFFFFF] border border-[#E9DFCE] p-6 sm:p-10 lg:p-12 shadow-xs mb-10 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF7F2] border border-[#D4C3A3] text-xs font-semibold uppercase tracking-wider text-[#75592F]">
                <Award className="w-3.5 h-3.5 text-[#84683C]" />
                <span>Capilorix Department comparison</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-serif font-black text-[#211D19] tracking-tight">
                {category.name}
              </h1>

              <p className="text-base sm:text-lg text-[#75592F] font-serif italic">
                {category.headline}
              </p>

              <p className="text-xs sm:text-sm text-[#4F4A46] max-w-2xl font-light leading-relaxed">
                {category.description}
              </p>

              <p className="text-sm font-semibold text-[#211D19]">
                Choose by benefit, not by photo: every product below says who it is for and what
                problem it addresses — then compare A vs B before you buy.
              </p>
              <button onClick={() => navigateTo('/comparisons')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#211D19] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#84683C] transition-colors">
                A vs B comparisons
              </button>

              {/* Department Statistics */}
              <div className="pt-2 flex flex-wrap items-center gap-6 text-xs text-[#6F655B]">
                <div>
                  <span className="font-serif font-bold text-lg text-[#211D19] block">
                    {categoryProducts.length}
                  </span>
                  <span className="uppercase text-xs tracking-wider">Products Compared</span>
                </div>
                <div className="w-[1px] h-8 bg-[#E9DFCE] hidden sm:block" />
                <div>
                  <span className="font-serif font-bold text-lg text-[#3D7055] block">
                    100%
                  </span>
                  <span className="uppercase text-xs tracking-wider">Editorial Research</span>
                </div>
                <div className="w-[1px] h-8 bg-[#E9DFCE] hidden sm:block" />
                <div>
                  <span className="font-serif font-bold text-lg text-[#211D19] block">
                    Desk-researched
                  </span>
                  <span className="uppercase text-xs tracking-wider">Direct Merchant Pricing</span>
                </div>
              </div>
            </div>

            {/* Category Visual Artwork */}
            <div className="lg:col-span-4 relative rounded-2xl overflow-hidden aspect-video sm:aspect-square lg:aspect-4/3 bg-[#FAF7F2] border border-[#E9DFCE] shadow-inner">
              <img
                src={category.image}
                alt={`${category.name} Luxury Formulations`}
                className="w-full h-full object-cover"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 text-white text-xs font-mono">
                {category.subcategories.length} Specialized Sub-Categories
              </div>
            </div>
          </div>
        </header>
        <div className="mb-10"><TrustNotice navigateTo={navigateTo} /></div>

        {/* Subcategories Filter Pills Bar */}
        <div className="bg-[#FFFFFF] p-4 sm:p-5 rounded-2xl border border-[#E9DFCE] shadow-xs mb-8 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            
            {/* Search within category */}
            <div className="relative flex-1">
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={`Search ${category.name} formulas, actives, or brands...`}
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

          {/* Subcategory Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pt-2 border-t border-[#F5EFE6] scrollbar-none">
            <button
              onClick={() => setSelectedSubCategory('All')}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                selectedSubCategory === 'All'
                  ? 'bg-[#211D19] text-white shadow-xs'
                  : 'bg-[#FAF7F2] text-[#4F4A46] hover:text-[#211D19] hover:bg-[#F2ECE4] border border-[#E9DFCE]'
              }`}
            >
              All {category.name}
            </button>
            {category.subcategories.map((sub) => (
              <button
                key={sub}
                onClick={() => setSelectedSubCategory(sub)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  selectedSubCategory === sub
                    ? 'bg-[#211D19] text-white shadow-xs'
                    : 'bg-[#FAF7F2] text-[#4F4A46] hover:text-[#211D19] hover:bg-[#F2ECE4] border border-[#E9DFCE]'
                }`}
              >
                {sub}
              </button>
            ))}
          </div>
        </div>

        {/* Product Cards Stack */}
        {sortedProducts.length > 0 ? (
          <div className="space-y-8 mb-16">
            {sortedProducts.map((product, idx) => (
              <ProductCard
                key={product.id}
                product={product}
                rank={idx + 1}
                navigateTo={navigateTo}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-[#FFFFFF] rounded-2xl border border-dashed border-[#E9DFCE] p-8 mb-16">
            <h3 className="text-xl font-serif font-bold text-[#211D19] mb-2">No Matching Formulas</h3>
            <p className="text-xs text-[#6F655B] mb-4">
              We couldn't find any products in {category.name} matching your filter "{selectedSubCategory}".
            </p>
            <button
              onClick={() => {
                setSelectedSubCategory('All');
                setSearchTerm('');
              }}
              className="px-5 py-2.5 rounded-xl bg-[#211D19] text-white text-xs font-semibold"
            >
              Reset {category.name} Filter
            </button>
          </div>
        )}

        {/* Category SEO Editorial Guide & FAQs Section */}
        {category.faqs && category.faqs.length > 0 && (
          <section className="bg-[#FFFFFF] rounded-3xl border border-[#E9DFCE] p-6 sm:p-10 shadow-xs space-y-6">
            <div className="flex items-center gap-2 text-xs font-bold text-[#75592F] uppercase tracking-wider font-mono">
              <HelpCircle className="w-4 h-4 text-[#84683C]" />
              <span>General Guidance &amp; FAQ</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#211D19]">
              Frequently Asked Questions About {category.name}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
              {category.faqs.map((faq, i) => (
                <div key={i} className="p-5 rounded-2xl bg-[#FAF7F2] border border-[#E9DFCE] space-y-2">
                  <h3 className="text-sm font-serif font-bold text-[#211D19] flex items-start gap-2">
                    <span className="text-[#84683C] font-mono">Q:</span>
                    <span>{faq.q}</span>
                  </h3>
                  <p className="text-xs text-[#4F4A46] leading-relaxed font-light pl-5">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-[#F5EFE6] flex flex-wrap items-center justify-between gap-4 text-xs text-[#6F655B]">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#3D7055]" />
                <span>Researched from published ingredient information. Affiliate links are disclosed.</span>
              </div>
              <button
                onClick={() => navigateTo('/editorial-policy')}
                className="text-[#75592F] hover:text-[#211D19] font-semibold underline underline-offset-4"
              >
                Read Our Full Editorial Policy &rarr;
              </button>
            </div>
          </section>
        )}

      </div>
    </div>
  );
}

