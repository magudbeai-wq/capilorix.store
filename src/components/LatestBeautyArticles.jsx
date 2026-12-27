import React from 'react';
import { BookOpen, ArrowRight, Clock, User, Sparkles } from 'lucide-react';
import { products } from '../data/products';

export default function LatestBeautyArticles({ navigateTo }) {
  // Select 4 diverse products with rich review stories
  const featuredArticles = products.slice(0, 4);

  return (
    <section className="py-16 bg-[#FDFBF7] border-b border-[#E9DFCE]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF7F2] border border-[#D4C3A3] text-xs font-semibold uppercase tracking-wider text-[#75592F] mb-3">
              <Sparkles className="w-3.5 h-3.5 text-[#84683C]" />
              <span>The Beauty Dispatch</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#211D19]">
              Latest Editorial Reviews &amp; Articles
            </h2>
            <p className="mt-2 text-sm text-[#4F4A46] max-w-xl font-light">
              independent reviews written by our editorial team, our editorial team.
            </p>
          </div>

          <button
            onClick={() => navigateTo && navigateTo('/blog')}
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#75592F] hover:text-[#211D19] transition-colors self-start md:self-auto"
          >
            <span>View All Curated Reviews</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* 4-Article Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredArticles.map((item) => (
            <article
              key={item.id}
              onClick={() => navigateTo && navigateTo(`/blog/${item.slug}`)}
              className="group cursor-pointer bg-[#FFFFFF] rounded-2xl border border-[#E9DFCE] overflow-hidden shadow-xs hover:shadow-xl hover:border-[#D4C3A3] transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="relative h-48 w-full overflow-hidden bg-[#FAF7F2]">
                  <img
                    src={item.image}
                    alt={item.blogTitle || item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-0.5 rounded-full bg-white/95 backdrop-blur-xs text-xs font-bold text-[#75592F] uppercase tracking-wider">
                      {item.category}
                    </span>
                  </div>
                </div>

                <div className="p-5 space-y-2.5">
                  <div className="flex items-center justify-between text-xs text-[#6F655B]">
                    <span>{item.publishedDate}</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {item.readTime}
                    </span>
                  </div>

                  <h3 className="text-base font-serif font-bold text-[#211D19] leading-snug line-clamp-2 group-hover:text-[#9E4455] transition-colors">
                    {item.blogTitle || item.name}
                  </h3>

                  <p className="text-xs text-[#4F4A46] line-clamp-3 font-light leading-relaxed">
                    {item.blogSummary || item.verdict}
                  </p>
                </div>
              </div>

              <div className="p-5 pt-0">
                <div className="pt-3 border-t border-[#F5EFE6] flex items-center justify-between text-xs font-bold text-[#211D19] group-hover:text-[#9E4455] transition-colors">
                  <span>Read Article</span>
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}

