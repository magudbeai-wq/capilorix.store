import React from 'react';
import { getBenefits } from '../data/benefits';

// Pin-ready creative spec (William 2026-12-27: image alone does not make
// people choose — every Pin carries benefit text).
// Canvas: 1000x1500 (2:3). This component renders a scaled preview;
// hourly runs export the same layout at full size. Rules:
// - Benefit headline 5-8 words, readable on mobile, top third.
// - A vs B split layout for comparisons; single product = benefit bullets.
// - Brand footer + disclosure on the creative; disclosure also first
//   line of the Pin description. Link to the Capilorix guide/comparison
//   page, never a bare merchant link, no shorteners, no before/after,
//   no fake ratings/prices (omit price if it may be stale).
export default function PinTemplate({ productA, productB, headline, navigateTo, comparisonSlug }) {
  const a = productA ? getBenefits(productA) : null;
  const b = productB ? getBenefits(productB) : null;
  const title = headline || (productB ? `${productA.brand} vs ${productB.brand}: which to choose` : a?.pinHeadline);

  const panel = (product, benefits, label) => (
    <div className="flex-1 flex flex-col">
      <div className="relative h-40 sm:h-48 overflow-hidden">
        <img loading="lazy" decoding="async" width="500" height="750"
          src={product.frontImage || product.image}
          alt={product.imageAlt || product.name}
          className="w-full h-full object-cover" />
        {label && (
          <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-[#1A1A1A] text-white text-[10px] font-mono font-bold">{label}</span>
        )}
      </div>
      <div className="p-3 space-y-1.5 bg-white flex-1">
        <p className="text-[10px] font-bold uppercase tracking-wider text-[#A4895C]">{product.brand}</p>
        <p className="text-xs font-serif font-bold leading-snug">{product.name}</p>
        <p className="text-[11px] font-semibold text-[#3D7055]">{benefits.bestFor}</p>
        <ul className="space-y-1 text-[11px] text-[#5A5552]">
          {benefits.bullets.slice(0, 2).map((line, i) => (
            <li key={i}>• {line}</li>
          ))}
        </ul>
      </div>
    </div>
  );

  return (
    <figure className="mx-auto w-full max-w-[340px] aspect-[2/3] rounded-2xl overflow-hidden border border-[#EFE8DA] shadow-sm flex flex-col bg-[#FDFBF7]"
      aria-label={`Pinterest pin preview: ${title}`}>
      <figcaption className="p-4 pb-3 text-center">
        <p className="text-[10px] font-bold uppercase tracking-widest text-[#B85D6A]">Capilorix compares</p>
        <p className="mt-1 text-xl font-serif font-black leading-tight text-[#1A1A1A]">{title}</p>
      </figcaption>
      <div className="flex flex-1 min-h-0">
        {productA && panel(productA, a, productB ? 'A' : null)}
        {productB && panel(productB, b, 'B')}
      </div>
      <div className="p-3 text-center bg-[#1A1A1A] text-white">
        <p className="text-xs font-bold tracking-wide">capilorix.store — compared before you buy</p>
        <p className="text-[10px] text-white/70 mt-0.5">Ad — affiliate links disclosed. Listed prices can change.</p>
        {navigateTo && comparisonSlug && (
          <button onClick={() => navigateTo(`/comparisons/${comparisonSlug}`)}
            className="mt-2 px-4 py-1.5 rounded-full bg-white text-[#1A1A1A] text-[11px] font-bold">
            Read the A vs B comparison
          </button>
        )}
      </div>
    </figure>
  );
}
