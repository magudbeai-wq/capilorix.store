import React from 'react';
import { ShieldCheck } from 'lucide-react';

// FTC disclosure + honest research label, shown above the first affiliate
// link on every money page. Same block everywhere = brand trust pattern.
export default function TrustNotice({ navigateTo, label = 'Researched' }) {
  const go = (path) => navigateTo && navigateTo(path);
  return (
    <aside
      aria-label="Affiliate disclosure and research method"
      className="rounded-2xl border border-[#D4C3A3] bg-[#FFFFFF] px-4 py-3.5 text-left shadow-xs"
    >
      <p className="flex items-start gap-2 text-xs sm:text-sm leading-relaxed text-[#4F4A46]">
        <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5 text-[#3D7055]" aria-hidden="true" />
        <span>
          <strong className="text-[#211D19]">Ad — affiliate disclosure:</strong>{' '}
          Capilorix is reader-supported. If you buy through links on this page we may
          earn a commission at no extra cost to you. Prices are listed prices and can
          change — confirm at the merchant.{' '}
          <span className="inline-block rounded-full bg-[#FAF7F2] border border-[#D4C3A3] px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#75592F]">
            {label}
          </span>{' '}
          Desk research by editors, not lab testing.{' '}
          <button onClick={() => go('/how-we-review')} className="font-semibold text-[#75592F] underline underline-offset-2 hover:text-[#211D19]">
            How we review
          </button>{' '}
          ·{' '}
          <button onClick={() => go('/authors/capilorix-editorial-team')} className="font-semibold text-[#75592F] underline underline-offset-2 hover:text-[#211D19]">
            Who we are
          </button>
        </span>
      </p>
    </aside>
  );
}
