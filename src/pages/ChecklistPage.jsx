import React, { useState } from 'react';
import { ArrowRight, Check, Printer, Share2 } from 'lucide-react';
import { getChecklist, getHub } from '../data/hubs';
import TrustNotice from '../components/TrustNotice';

// Honest lead magnet: full checklist on-page, printable/shareable.
// No email form until a real backend exists — never a fake newsletter.
export default function ChecklistPage({ checklistSlug, navigateTo }) {
  const checklist = getChecklist(checklistSlug);
  const [done, setDone] = useState({});
  const [copied, setCopied] = useState(false);
  if (!checklist) return null;
  const hub = getHub(checklist.hubSlug);
  const total = checklist.sections.reduce((n, s) => n + s.items.length, 0);
  const doneCount = Object.values(done).filter(Boolean).length;

  const share = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try { await navigator.share({ title: checklist.title, url }); } catch { /* user cancelled */ }
    } else {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="bg-[#FAF7F2] min-h-screen text-[#211D19] py-10">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-10">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-[#6F655B]">
          <button onClick={() => navigateTo('/')} className="hover:text-[#211D19]">Home</button>
          <span>/</span>
          {hub && <><button onClick={() => navigateTo(hub.path)} className="hover:text-[#211D19]">{hub.name}</button><span>/</span></>}
          <span className="text-[#211D19] font-semibold">{checklist.title}</span>
        </nav>

        <header className="space-y-5">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#75592F]">Free checklist · No email needed</p>
          <h1 className="text-4xl sm:text-5xl font-serif font-semibold leading-tight">{checklist.headline}</h1>
          <section aria-label="Quick answer" className="quick-answer space-y-2">
            <h2>Quick answer</h2>
            <p className="text-base sm:text-lg leading-relaxed">{checklist.answer}</p>
          </section>
          <TrustNotice navigateTo={navigateTo} label="Editor's pick" />
          <div className="flex flex-wrap items-center gap-3">
            <button onClick={() => window.print()}
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#211D19] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#84683C]">
              <Printer className="w-4 h-4" /> Print / save PDF
            </button>
            <button onClick={share}
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#D4C3A3] bg-[#FFFFFF] px-5 py-2.5 text-xs font-bold uppercase tracking-wider hover:bg-[#F2ECE4]">
              <Share2 className="w-4 h-4" /> {copied ? 'Link copied!' : 'Share / pin it'}
            </button>
            <span className="text-xs font-semibold text-[#6F655B]" aria-live="polite">
              {doneCount} of {total} done
            </span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-[#E9DFCE]" role="progressbar"
            aria-valuenow={doneCount} aria-valuemin={0} aria-valuemax={total}>
            <div className="h-full bg-[#3D7055] transition-all" style={{ width: `${total ? (doneCount / total) * 100 : 0}%` }} />
          </div>
        </header>

        {checklist.sections.map((section, si) => (
          <section key={section.title} className="rounded-3xl border border-[#E9DFCE] bg-[#FFFFFF] p-6 sm:p-8 space-y-4">
            <h2 className="text-2xl font-serif font-semibold">{section.title}</h2>
            <ul className="space-y-3">
              {section.items.map((item, ii) => {
                const key = `${si}-${ii}`;
                const checked = !!done[key];
                return (
                  <li key={key}>
                    <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed">
                      <input type="checkbox" checked={checked}
                        onChange={() => setDone((d) => ({ ...d, [key]: !d[key] }))}
                        className="mt-0.5 h-5 w-5 shrink-0 accent-[#3D7055]" />
                      <span className={checked ? 'text-[#6F655B] line-through' : 'text-[#211D19]'}>{item}</span>
                      {checked && <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#3D7055]" />}
                    </label>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}

        <section className="rounded-3xl border border-[#D4C3A3] bg-[#FFFFFF] p-6 sm:p-8 space-y-3">
          <h2 className="text-2xl font-serif font-semibold">Email updates — coming soon</h2>
          <p className="text-sm text-[#4F4A46] leading-relaxed">
            We are building a real Capilorix email list (one useful routine or comparison at a time,
            no spam). It is not open yet, so we will not take your email today. Bookmark or pin this
            checklist, and follow{' '}
            <a href="https://www.pinterest.com/capilorix/" target="_blank" rel="noopener noreferrer"
              className="font-semibold text-[#75592F] underline underline-offset-2">@capilorix on Pinterest</a>{' '}
            for new guides.
          </p>
          {hub && (
            <button onClick={() => navigateTo(hub.path)}
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#211D19] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-[#84683C]">
              Back to the {hub.name} hub <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </section>
      </div>
    </div>
  );
}
