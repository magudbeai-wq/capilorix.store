import React from 'react';
import { ArrowRight, Check, ClipboardCheck } from 'lucide-react';
import { products } from '../data/products';
import { comparisons } from '../data/comparisons';
import { getBenefits } from '../data/benefits';
import { sortByEarningPotential } from '../data/merchantStatus';
import { hubs, getHub, getChecklist } from '../data/hubs';
import TrustNotice from '../components/TrustNotice';

export default function HubPage({ hubSlug, navigateTo }) {
  const hub = getHub(hubSlug) || hubs[0];
  const checklist = getChecklist(hub.checklistSlug);
  const hubProducts = sortByEarningPotential(products.filter(hub.match));
  const slugs = new Set(hubProducts.map((p) => p.slug));
  const hubComparisons = comparisons.filter((c) => slugs.has(c.aSlug) || slugs.has(c.bSlug));
  const topPicks = hubProducts.slice(0, 5);

  return (
    <div className="bg-[#FAF7F2] min-h-screen text-[#211D19] py-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-[#6F655B]">
          <button onClick={() => navigateTo('/')} className="hover:text-[#211D19]">Home</button>
          <span>/</span>
          <span className="text-[#211D19] font-semibold">{hub.name}</span>
        </nav>

        <header className="space-y-5">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#75592F]">{hub.kicker}</p>
          <h1 className="text-4xl sm:text-5xl font-serif font-semibold leading-tight">{hub.headline}</h1>
          <section aria-label="Quick answer" className="quick-answer space-y-2">
            <h2>Quick answer</h2>
            <p className="text-base sm:text-lg leading-relaxed">{hub.answer}</p>
          </section>
          <TrustNotice navigateTo={navigateTo} />
          <div className="overflow-hidden rounded-3xl border border-[#E9DFCE]">
            <img src={hub.image} alt={hub.imageAlt} width="1200" height="630" loading="lazy" decoding="async"
              className="w-full h-56 sm:h-72 object-cover" />
          </div>
          <p className="text-xs text-[#6F655B]">
            {hubProducts.length} product guides in this hub · {hubComparisons.length} A vs B comparisons ·
            Researched by the{' '}
            <button onClick={() => navigateTo('/authors/capilorix-editorial-team')} className="font-semibold underline underline-offset-2">
              Capilorix Editorial Team
            </button>
          </p>
        </header>

        <section aria-label="Start with your problem" className="space-y-4">
          <h2 className="text-2xl sm:text-3xl font-serif font-semibold">Start with your problem</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {hub.problems.map((p) => (
              <article key={p.q} className="classic-card rounded-2xl border border-[#E9DFCE] bg-[#FFFFFF] p-5 space-y-2">
                <h3 className="font-serif text-lg font-semibold">{p.q}</h3>
                <p className="text-sm text-[#4F4A46] leading-relaxed">{p.a}</p>
              </article>
            ))}
          </div>
        </section>

        {topPicks.length > 0 && (
          <section aria-label="Verdict table" className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-serif font-semibold">Verdict table: start here</h2>
            <p className="text-sm text-[#4F4A46]">
              Ordered by merchant availability and listed price, not by commission. “Researched” means desk
              research on published ingredients, features and listed prices — not lab testing.
            </p>
            <div className="overflow-x-auto rounded-2xl border border-[#E9DFCE] bg-[#FFFFFF]">
              <table className="w-full min-w-[720px] text-left text-sm border-collapse">
                <thead>
                  <tr className="border-b border-[#E9DFCE] text-xs uppercase tracking-wider text-[#75592F]">
                    <th className="p-4">Product</th><th className="p-4">Best for</th>
                    <th className="p-4">Listed price</th><th className="p-4">Who should skip</th><th className="p-4">Guide</th>
                  </tr>
                </thead>
                <tbody>
                  {topPicks.map((p) => (
                    <tr key={p.slug} className="border-b border-[#F5EFE6] align-top">
                      <td className="p-4 font-semibold">{p.brand}<span className="block font-normal text-[#4F4A46]">{p.name}</span></td>
                      <td className="p-4">{getBenefits(p).bestFor.replace('Best for: ', '')}</td>
                      <td className="p-4 whitespace-nowrap">{p.currency}{p.price}<span className="block text-xs text-[#6F655B]">{p.merchant}</span></td>
                      <td className="p-4 text-[#4F4A46]">{(p.cons && p.cons[0]) || 'Check the guide for cautions.'}</td>
                      <td className="p-4">
                        <button onClick={() => navigateTo(`/reviews/${p.slug}`)}
                          className="inline-flex min-h-11 items-center gap-1 rounded-full bg-[#211D19] px-4 py-2 text-xs font-bold text-white hover:bg-[#84683C]">
                          Read guide <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {hubComparisons.length > 0 && (
          <section aria-label="A vs B comparisons" className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-serif font-semibold">A vs B: decide in minutes</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {hubComparisons.map((c) => (
                <button key={c.slug} onClick={() => navigateTo(`/comparisons/${c.slug}`)}
                  className="rounded-2xl border border-[#E9DFCE] bg-[#FFFFFF] p-5 text-left hover:border-[#C9AF82] transition-colors">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#75592F]">A vs B comparison</span>
                  <span className="mt-1 block font-serif text-lg font-semibold leading-snug">{c.question}</span>
                  <span className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-[#75592F]">
                    Choose A if… / Choose B if… <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </button>
              ))}
            </div>
          </section>
        )}

        <section aria-label="All guides in this hub" className="space-y-4">
          <h2 className="text-2xl sm:text-3xl font-serif font-semibold">All {hub.name.toLowerCase()} guides</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {hubProducts.map((p) => (
              <article key={p.slug} className="flex flex-col rounded-2xl border border-[#E9DFCE] bg-[#FFFFFF] overflow-hidden">
                <img src={p.frontImage || p.image} alt={p.imageAlt || p.name} width="800" height="600"
                  loading="lazy" decoding="async" className="h-44 w-full object-cover bg-[#FAF7F2]" />
                <div className="flex flex-1 flex-col gap-2 p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#75592F]">{p.brand} · {p.currency}{p.price} listed</p>
                  <h3 className="font-serif text-lg font-semibold leading-snug">{p.name}</h3>
                  <p className="flex items-start gap-1.5 text-sm text-[#3D7055]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0" /> {getBenefits(p).bestFor}
                  </p>
                  <button onClick={() => navigateTo(`/reviews/${p.slug}`)}
                    className="mt-auto inline-flex min-h-11 items-center justify-center gap-1 rounded-full border border-[#211D19] px-4 py-2 text-xs font-bold hover:bg-[#211D19] hover:text-white transition-colors">
                    Read the guide <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {checklist && (
          <section className="rounded-3xl bg-[#211D19] p-6 sm:p-10 text-[#FAF7F2] space-y-3">
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-[#D4C3A3]">
              <ClipboardCheck className="w-4 h-4" /> Free checklist
            </p>
            <h2 className="text-2xl sm:text-3xl font-serif font-semibold">{checklist.headline}</h2>
            <p className="max-w-2xl text-sm leading-relaxed text-[#CFC6B8]">{checklist.answer}</p>
            <button onClick={() => navigateTo(checklist.path)}
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#FAF7F2] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#211D19] hover:bg-[#D4C3A3] transition-colors">
              Open the checklist <ArrowRight className="w-4 h-4" />
            </button>
            <p className="text-xs text-[#B9AEA0]">No email needed today — the full checklist is on the page. Email updates are coming soon.</p>
          </section>
        )}

        <section aria-label="Frequently asked questions" className="space-y-4">
          <h2 className="text-2xl sm:text-3xl font-serif font-semibold">{hub.name} questions, answered</h2>
          {hub.faqs.map((f) => (
            <article key={f.q} className="rounded-2xl border border-[#E9DFCE] bg-[#FFFFFF] p-5 space-y-1.5">
              <h3 className="font-serif text-lg font-semibold">{f.q}</h3>
              <p className="text-sm text-[#4F4A46] leading-relaxed">{f.a}</p>
            </article>
          ))}
        </section>

        <nav aria-label="Other hubs" className="flex flex-wrap gap-3 border-t border-[#E9DFCE] pt-8">
          {hubs.filter((h) => h.slug !== hub.slug).map((h) => (
            <button key={h.slug} onClick={() => navigateTo(h.path)}
              className="min-h-11 rounded-full border border-[#D4C3A3] bg-[#FFFFFF] px-5 py-2.5 text-xs font-bold hover:bg-[#F2ECE4]">
              {h.name} hub →
            </button>
          ))}
          {hub.categorySlugs.map((s) => (
            <button key={s} onClick={() => navigateTo(`/${s}`)}
              className="min-h-11 rounded-full border border-[#E9DFCE] bg-[#FFFFFF] px-5 py-2.5 text-xs font-semibold capitalize hover:bg-[#F2ECE4]">
              {s.replace('-', ' ')} category
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
}
