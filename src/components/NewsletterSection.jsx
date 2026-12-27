import React from 'react';
import { Sparkles, ShieldCheck } from 'lucide-react';

export default function NewsletterSection() {
  return (
    <section className="py-16 bg-[#FAF8F5] border-b border-[#EFE8DA] text-[#1A1A1A]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-gradient-to-br from-[#FFFFFF] via-[#FDFBF7] to-[#F5EFE6] border border-[#D4C3A3] p-8 sm:p-12 shadow-xl overflow-hidden text-center">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#F6EAE8]/40 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#EFE8DA]/40 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 space-y-4 max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF8F5] border border-[#D4C3A3] text-xs font-semibold uppercase tracking-wider text-[#8A7147]">
              <Sparkles className="w-3.5 h-3.5 text-[#A4895C]" />
              <span>Coming Soon</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-black text-[#1A1A1A] tracking-tight">
              The Capilorix Beauty Dispatch
            </h2>
            <p className="text-sm sm:text-base text-[#5A5552] font-light leading-relaxed">
              We are preparing a simple email roundup of new ingredient guides and
              price finds. It is not live yet, so we are not collecting email
              addresses here. In the meantime, browse the latest guides on the site.
            </p>
            <div className="pt-3 flex items-center justify-center gap-2 text-xs text-[#8A847F]">
              <ShieldCheck className="w-4 h-4 text-[#3D7055]" />
              <span>No fake signups: this form will only appear once the newsletter actually works.</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
