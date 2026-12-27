import React from 'react';
import { ArrowRight, ExternalLink, ShieldCheck } from 'lucide-react';
import { authors } from '../data/authors';
import { hubs } from '../data/hubs';

// Real editorial identity page. Honest: editors doing desk research,
// no invented credentials, photos of people, or medical authority.
export default function AuthorPage({ navigateTo }) {
  const author = authors[0];
  return (
    <div className="bg-[#FAF7F2] min-h-screen text-[#211D19] py-10">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-10">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-[#6F655B]">
          <button onClick={() => navigateTo('/')} className="hover:text-[#211D19]">Home</button>
          <span>/</span><span>Authors</span><span>/</span>
          <span className="text-[#211D19] font-semibold">{author.name}</span>
        </nav>

        <header className="space-y-5 text-center">
          <img src={author.avatar} alt="Capilorix brand mark" width="112" height="112"
            className="mx-auto h-28 w-28 rounded-full border border-[#D4C3A3] object-cover" />
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#75592F]">{author.title}</p>
          <h1 className="text-4xl sm:text-5xl font-serif font-semibold leading-tight">{author.name}</h1>
          <p className="text-base sm:text-lg leading-relaxed text-[#4F4A46]">{author.bio}</p>
        </header>

        <section className="rounded-3xl border border-[#E9DFCE] bg-[#FFFFFF] p-6 sm:p-8 space-y-4">
          <h2 className="text-2xl font-serif font-semibold">What we do — and what we do not do</h2>
          <ul className="space-y-2.5 text-sm leading-relaxed text-[#4F4A46]">
            {author.qualifications.map((q) => (
              <li key={q} className="flex items-start gap-2">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#3D7055]" /> {q}
              </li>
            ))}
            <li className="flex items-start gap-2">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#3D7055]" />
              Labels on every guide: <strong>Researched</strong> (desk research) or{' '}
              <strong>Editor&rsquo;s pick</strong> (our curation). We never claim lab testing we did not do.
            </li>
            <li className="flex items-start gap-2">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#3D7055]" />
              Not doctors, dermatologists or a testing laboratory. Health questions belong with a
              qualified professional.
            </li>
          </ul>
          <div className="flex flex-wrap gap-3 pt-2">
            <button onClick={() => navigateTo('/how-we-review')}
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#211D19] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#84683C]">
              How we review <ArrowRight className="w-4 h-4" />
            </button>
            <button onClick={() => navigateTo('/editorial-policy')}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#D4C3A3] bg-[#FFFFFF] px-6 py-3 text-xs font-bold uppercase tracking-wider hover:bg-[#F2ECE4]">
              Editorial policy
            </button>
            <a href="https://www.pinterest.com/capilorix/" target="_blank" rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#D4C3A3] bg-[#FFFFFF] px-6 py-3 text-xs font-bold uppercase tracking-wider hover:bg-[#F2ECE4]">
              Pinterest @capilorix <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-serif font-semibold">Guides by hub</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {hubs.map((h) => (
              <button key={h.slug} onClick={() => navigateTo(h.path)}
                className="rounded-2xl border border-[#E9DFCE] bg-[#FFFFFF] p-5 text-left hover:border-[#C9AF82] transition-colors">
                <span className="text-xs font-bold uppercase tracking-wider text-[#75592F]">{h.kicker}</span>
                <span className="mt-1 block font-serif text-lg font-semibold">{h.headline}</span>
              </button>
            ))}
          </div>
          <p className="text-sm text-[#4F4A46]">
            Corrections welcome:{' '}
            <button onClick={() => navigateTo('/contact')} className="font-semibold text-[#75592F] underline underline-offset-2">
              contact the editorial team
            </button>{' '}
            and we will fix verified errors and note the update.
          </p>
        </section>
      </div>
    </div>
  );
}
