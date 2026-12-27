import React from 'react';
import { Award, ShieldCheck, CheckCircle2, FileText, Scale } from 'lucide-react';

export default function EditorialPolicyPage({ navigateTo }) {
  return (
    <div className="py-16 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-left bg-[#FAF7F2] text-[#211D19]">
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFFFFF] border border-[#D4C3A3] text-[#75592F] text-xs font-semibold uppercase tracking-wider mb-4">
          <Scale className="w-3.5 h-3.5 text-[#84683C]" />
          <span>Journalistic Integrity</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-serif font-black text-[#211D19] mb-4">
          Editorial &amp; Review Policy
        </h1>
        <p className="text-sm text-[#4F4A46] max-w-2xl mx-auto font-light leading-relaxed">
          How Capilorix maintains unwavering journalistic independence, rigorous editorial care, and total transparency in our beauty comparisons.
        </p>
      </div>

      <div className="space-y-8 text-[#2D2D2A] text-sm leading-relaxed">
        
        {/* Core Principles */}
        <div className="p-8 rounded-3xl bg-[#FFFFFF] border border-[#E9DFCE] shadow-xs space-y-4">
          <h2 className="text-2xl font-serif font-bold text-[#211D19] flex items-center gap-2">
            <Award className="w-5 h-5 text-[#84683C]" />
            <span>Our Five Editorial Cornerstones</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E9DFCE] space-y-1">
              <span className="font-bold text-xs uppercase tracking-wider text-[#84683C] font-mono">1. Independence</span>
              <p className="text-xs text-[#4F4A46]">We never accept payment or incentives to write positive reviews, and we do not publish invented ratings.</p>
            </div>
            <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E9DFCE] space-y-1">
              <span className="font-bold text-xs uppercase tracking-wider text-[#84683C] font-mono">2. Evidence-Based</span>
              <p className="text-xs text-[#4F4A46]">Brand efficacy claims are labelled as brand claims. Our own contribution is ingredient, feature and price research in plain language.</p>
            </div>
            <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E9DFCE] space-y-1">
              <span className="font-bold text-xs uppercase tracking-wider text-[#84683C] font-mono">3. Commercial Separation</span>
              <p className="text-xs text-[#4F4A46]">Editorial choices are made independently of affiliate networks and merchants.</p>
            </div>
            <div className="p-4 rounded-2xl bg-[#FAF7F2] border border-[#E9DFCE] space-y-1">
              <span className="font-bold text-xs uppercase tracking-wider text-[#84683C] font-mono">4. Real Experience</span>
              <p className="text-xs text-[#4F4A46]">We are clear about what we are: desk research by editors, not doctors, dermatologists or a testing laboratory.</p>
            </div>
          </div>
        </div>

        {/* Commercial Transparency */}
        <div className="p-8 rounded-3xl bg-[#FFFFFF] border border-[#E9DFCE] shadow-xs space-y-3">
          <h2 className="text-xl font-serif font-bold text-[#211D19]">
            Commercial Affiliate Relationships
          </h2>
          <p className="text-[#4F4A46]">
            Capilorix participates in affiliate marketing networks including CJ Affiliate (Commission Junction) and direct merchant programs. When our readers purchase products through our links, we may receive an affiliate commission at zero extra cost to the buyer.
          </p>
          <p className="text-[#4F4A46]">
            Our commercial relationships have no bearing on which products we cover or the pros and cons we highlight. If a product does not meet our editorial criteria, our review states that plainly.
          </p>
        </div>

        {/* Corrections Policy */}
        <div className="p-8 rounded-3xl bg-[#FFFFFF] border border-[#E9DFCE] shadow-xs space-y-3">
          <h2 className="text-xl font-serif font-bold text-[#211D19]">
            Corrections &amp; Updates Policy
          </h2>
          <p className="text-[#4F4A46]">
            Beauty formulations change, prices fluctuate, and products are periodically reformulated. Our team regularly re-evaluates previously published reviews. If you notice an outdated price, discontinued item, or factual error, please contact us at <strong>editorial@capilorix.store</strong>.
          </p>
        </div>

      </div>
    </div>
  );
}

