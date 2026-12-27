import React from 'react';
import { ArrowRight, ClipboardCheck, ShieldCheck } from 'lucide-react';
import { hubs, getChecklist, TAGLINE } from '../data/hubs';

// Homepage brand block: 3 hubs + trust bar (million-brand pattern).
export default function HubSection({ navigateTo }) {
  return (
    <section aria-label="Capilorix hubs" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-8">
      <div className="text-center space-y-3">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#75592F]">Start here</p>
        <h2 className="text-3xl sm:text-4xl font-serif font-semibold text-[#211D19]">{TAGLINE}</h2>
        <p className="mx-auto max-w-2xl text-sm text-[#4F4A46] leading-relaxed">
          Three hubs, one honest method: desk research on ingredients, features and listed
          prices, A vs B verdicts by use case, and affiliate links disclosed on every guide.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {hubs.map((hub) => {
          const checklist = getChecklist(hub.checklistSlug);
          return (
            <article key={hub.slug} className="flex flex-col overflow-hidden rounded-3xl border border-[#E9DFCE] bg-[#FFFFFF] shadow-xs">
              <img src={hub.image} alt={hub.imageAlt} width="1200" height="630" loading="lazy" decoding="async"
                className="h-44 w-full object-cover" />
              <div className="flex flex-1 flex-col gap-3 p-6">
                <p className="text-xs font-bold uppercase tracking-wider text-[#75592F]">{hub.kicker}</p>
                <h3 className="font-serif text-2xl font-semibold leading-snug">{hub.headline}</h3>
                <p className="text-sm text-[#4F4A46] leading-relaxed line-clamp-3">{hub.answer}</p>
                <div className="mt-auto flex flex-wrap gap-2 pt-2">
                  <button onClick={() => navigateTo(hub.path)}
                    className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[#211D19] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#84683C]">
                    {hub.name} hub <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  {checklist && (
                    <button onClick={() => navigateTo(checklist.path)}
                      className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[#D4C3A3] px-5 py-2.5 text-xs font-bold uppercase tracking-wider hover:bg-[#F2ECE4]">
                      <ClipboardCheck className="w-3.5 h-3.5" /> Checklist
                    </button>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 rounded-2xl border border-[#E9DFCE] bg-[#FFFFFF] px-5 py-4 text-xs font-semibold text-[#4F4A46]">
        <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-[#3D7055]" /> Disclosed affiliate links</span>
        <span>Researched / Editor&rsquo;s pick labels</span>
        <span>Desk research — not lab tested</span>
        <button onClick={() => navigateTo('/how-we-review')} className="text-[#75592F] underline underline-offset-2 hover:text-[#211D19]">
          How we review
        </button>
        <button onClick={() => navigateTo('/authors/capilorix-editorial-team')} className="text-[#75592F] underline underline-offset-2 hover:text-[#211D19]">
          Who we are
        </button>
      </div>
    </section>
  );
}
