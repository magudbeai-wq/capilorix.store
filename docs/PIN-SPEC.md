# Capilorix Pin spec — benefit text, never image-only

William's order 2026-12-27: existing Pins have no impressions; people
choose the benefit, not the photo. Every Pin must carry text.

## Canvas
- 1000x1500 (2:3), JPG/PNG. Preview component: `src/components/PinTemplate.jsx`
  (renders scaled; export same layout at full size for Pinterest).
- Safe margins 60px. Headline readable at mobile thumbnail size.

## Layout (A vs B comparison Pin)
1. Top band: "CAPILORIX COMPARES" eyebrow + benefit headline 5-8 words
   (from `comparisons.js` pinHeadline, e.g. "Half wig vs lace wig: beginners choose").
2. Split panels A | B: product image, brand, short name, "Best for: ..."
   label, 2 benefit bullets (from `src/data/benefits.js` getBenefits).
3. Footer band: "capilorix.store — compared before you buy" +
   "Ad — affiliate links disclosed. Listed prices can change."

## Layout (single product Pin)
Same, one panel: headline = benefits.pinHeadline, Best-for label,
2-3 benefit bullets, brand footer + disclosure.

## Copy rules
- Benefit first: who it is for, problem it addresses, why choose it.
- No before/after, no regrowth/cure claims, no fake ratings/reviews,
  no lab/trial claims, no stale exact price on the creative.
- Disclosure first line of Pin description:
  "Ad — affiliate link: Capilorix may earn a commission if you buy
  through links on this page, at no extra cost to you."
- Link to the Capilorix guide/comparison page (claimed domain),
  not a bare merchant link; no shorteners/cloaking.
- Fresh creative per Pin; same URL again only after ~7-10 days with
  genuinely new image/headline. 1 fresh Pin/day weeks 1-2, then 2-3/day.
- Boards: search-shaped names from research-2026-12-27.md.
