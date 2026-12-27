// Capilorix topical hubs + routine checklists (P0 million-brand batch).
// Inspiration: hub-and-spoke architecture of large beauty publishers.
// Honest labels only: desk research, never "tested" / lab claims.

export const TAGLINE = 'Choose by benefit, not by photo.';

export const hubs = [
  {
    slug: 'hair-care-guide',
    path: '/hair-care-guide',
    name: 'Hair Care',
    kicker: 'Hair Care Hub',
    headline: 'Hair care, chosen by benefit',
    answer:
      'Start with your problem — dryness, breakage, scalp discomfort or thinning-looking hair — then compare routines and products A vs B by ingredients, listed price and who each one suits. Capilorix guides are desk research, not lab testing, and affiliate links are disclosed.',
    description:
      'Hair care guides for dry hair, scalp care, breakage and thinning-looking hair: routines, A vs B comparisons and listed merchant prices, with disclosed affiliate links.',
    image:
      'https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Hair care routine products (illustrative image)',
    categorySlugs: ['haircare', 'hair-tools'],
    checklistSlug: 'hair-reset',
    problems: [
      { q: 'Dry, rough hair?', a: 'Look for gentle cleansing, conditioning and leave-in moisture before adding heat tools or strong actives.' },
      { q: 'Thinning-looking hair?', a: 'Separate temporary shedding (for example after baby) from everyday thinning, and talk to a doctor about supplements or devices.' },
      { q: 'Scalp feels uncomfortable?', a: 'Simplify first: fewer fragranced products, patch-test new formulas, and seek care for persistent itching, pain or sores.' },
    ],
    faqs: [
      { q: 'How does Capilorix choose hair care products?', a: 'We compare published ingredients, features, listed prices and merchant terms, and label guides Researched or Editor\u2019s pick. We do not run a testing laboratory.' },
      { q: 'Are hair supplement claims guaranteed?', a: 'No. Brand claims are labelled as brand claims. Shedding is often temporary, results vary, and a doctor should advise on supplements, especially in pregnancy or nursing.' },
    ],
    match: (p) =>
      ['haircare', 'hair-tools'].includes(p.mainCategory) &&
      !/wig|bundles|crochet|lace frontal|headband virgin|half-price virgin/i.test(`${p.slug} ${p.name}`),
  },
  {
    slug: 'skincare-guide',
    path: '/skincare-guide',
    name: 'Skincare',
    kicker: 'Skincare Hub',
    headline: 'Skincare, chosen by benefit',
    answer:
      'Start with your skin problem — dry barrier, blemish-prone skin, dullness or sensitivity — then compare serums, moisturisers and SPF A vs B by ingredients, listed price and who should skip. Desk research only; patch-test new actives.',
    description:
      'Skincare guides for dry barrier, sensitive, blemish-prone and dull skin: ingredient explainers, A vs B comparisons and listed prices, with disclosed affiliate links.',
    image:
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Skincare serum bottle (illustrative image)',
    categorySlugs: ['skincare', 'k-beauty', 'body-care'],
    checklistSlug: 'winter-barrier',
    problems: [
      { q: 'Dry, tight winter skin?', a: 'Prioritise gentle cleansing, ceramide-style moisturisers and fewer exfoliants until skin feels calm.' },
      { q: 'Blemish-prone skin?', a: 'Keep the routine simple, introduce one active at a time, and do not stack strong exfoliants.' },
      { q: 'Sensitive-feeling skin?', a: 'Fragrance and strong acids are common triggers. Patch-test, start slow, and stop if burning or rash appears.' },
    ],
    faqs: [
      { q: 'Does Capilorix test skincare in a lab?', a: 'No. We are editors doing desk research on published ingredients, features and listed prices. We label brand efficacy claims as brand claims.' },
      { q: 'What should every routine include?', a: 'A gentle cleanser, a moisturiser that suits your skin, and daytime SPF. Actives are optional and should be added one at a time.' },
    ],
    match: (p) => ['skincare', 'k-beauty', 'body-care'].includes(p.mainCategory),
  },
  {
    slug: 'wigs-guide',
    path: '/wigs-guide',
    name: 'Wigs & Hair Pieces',
    kicker: 'Wigs Hub',
    headline: 'Wigs & hair pieces, chosen by benefit',
    answer:
      'Beginners usually choose between a half wig (your own hairline shows, easiest blend), a glueless lace wig (full coverage, more parting freedom) and crochet or bundle installs. Compare cap fit, hair type, listed price and care before buying.',
    description:
      'Beginner wig guides: half wigs vs glueless lace wigs vs crochet hair, cap fit, human vs synthetic hair, A vs B comparisons and listed prices.',
    image:
      'https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Long styled hair (illustrative image)',
    categorySlugs: ['haircare'],
    checklistSlug: 'wig-beginner',
    problems: [
      { q: 'First wig ever?', a: 'A half wig or headband wig is usually the gentlest start: no lace to manage and your own hairline blends the front.' },
      { q: 'Want full coverage?', a: 'Glueless HD lace gives parting freedom; check cap size, lace colour and whether knots are pre-bleached.' },
      { q: 'Protective style on a budget?', a: 'Crochet hair and bundles can cost less up front; budget for install, care products and replacement time.' },
    ],
    faqs: [
      { q: 'Human hair or synthetic?', a: 'Human hair usually lasts longer and can be heat-styled within limits; synthetic is cheaper and holds its style but can tangle and shine. Check the merchant listing for the exact fibre.' },
      { q: 'How do I avoid a bad cap fit?', a: 'Measure your head circumference, compare it with the merchant size chart, and check return terms before ordering — wig returns are often restricted.' },
    ],
    match: (p) => /wig|bundles|crochet|lace frontal|headband virgin|half-price virgin/i.test(`${p.slug} ${p.name}`),
  },
];

export function getHub(slug) {
  return hubs.find((h) => h.slug === slug);
}

export function hubForProduct(product) {
  return hubs.find((h) => h.match(product)) || hubs[1];
}

export const checklists = [
  {
    slug: 'hair-reset',
    path: '/checklists/hair-reset',
    hubSlug: 'hair-care-guide',
    title: 'Hair Reset Checklist',
    headline: 'The 4-week hair reset checklist',
    answer:
      'A simple reset for dry, rough or over-styled hair: simplify cleansing, condition every wash, reduce heat, and change one product at a time so you know what helped.',
    description:
      'Free hair reset checklist: 4 weeks of gentle cleansing, conditioning, heat reduction and scalp basics. Save it, print it, pin it.',
    sections: [
      { title: 'Week 1 — Simplify', items: ['List every product you use; pause anything that stings, itches or leaves heavy build-up.', 'Wash with a gentle shampoo; condition mid-lengths to ends every wash.', 'Detangle gently on damp, conditioned hair — never rip through dry tangles.'] },
      { title: 'Week 2 — Moisture', items: ['Add one leave-in or hair mask; use it twice this week.', 'Sleep on a smooth pillowcase or with hair loosely braided to reduce friction.', 'Cut heat styling to twice a week maximum; always use heat protectant.'] },
      { title: 'Week 3 — Scalp basics', items: ['Massage shampoo into the scalp with fingertips, not nails.', 'Rinse thoroughly; product left on the scalp can feel like dandruff.', 'Persistent itching, pain, sores or patchy loss: see a doctor or dermatologist.'] },
      { title: 'Week 4 — Decide', items: ['Keep only products your hair clearly liked; note them down.', 'Trim split ends if ends feel rough no matter what you apply.', 'Compare your next purchase A vs B by benefit and listed price before buying.'] },
    ],
  },
  {
    slug: 'winter-barrier',
    path: '/checklists/winter-barrier',
    hubSlug: 'skincare-guide',
    title: 'Winter Barrier Checklist',
    headline: 'The winter skin barrier checklist',
    answer:
      'For dry, tight, flaky winter skin: gentler cleansing, richer moisturiser, fewer exfoliants, daily SPF, and one new product at a time with patch-testing.',
    description:
      'Free winter barrier checklist: gentle cleansing, ceramide moisturisers, exfoliant breaks and SPF basics for dry, sensitive-feeling skin.',
    sections: [
      { title: 'Cleanse gently', items: ['Use lukewarm water, not hot; keep showers shorter in winter.', 'Choose a gentle, low-foam cleanser; skin should not feel squeaky after.', 'Pat dry, then moisturise within a few minutes on slightly damp skin.'] },
      { title: 'Moisturise for the barrier', items: ['Look for ceramides, glycerin, panthenol or urea in published ingredient lists.', 'Layer: hydrating serum first if you use one, then cream to seal it in.', 'Very dry patches: a thicker balm at night can help; patch-test first.'] },
      { title: 'Pause the harsh stuff', items: ['Cut exfoliating acids and scrubs to once a week or pause for 2 weeks.', 'Do not start retinol and a new acid in the same week.', 'Burning, rash or swelling: stop the new product and seek medical advice if it persists.'] },
      { title: 'Protect daily', items: ['SPF every morning, even in winter and on cloudy days.', 'Reapply after long outdoor time; makeup SPF alone is rarely enough.', 'Compare SPF and moisturisers A vs B by finish, listed price and who should skip.'] },
    ],
  },
  {
    slug: 'wig-beginner',
    path: '/checklists/wig-beginner',
    hubSlug: 'wigs-guide',
    title: 'Wig Beginner Checklist',
    headline: 'The beginner wig checklist',
    answer:
      'Before your first wig: measure your head, choose half wig vs glueless lace vs crochet, check hair type and return terms, and budget for care — not just the wig.',
    description:
      'Free wig beginner checklist: head measurement, cap fit, half wig vs lace wig, human vs synthetic hair, care kit and return-policy checks.',
    sections: [
      { title: 'Measure first', items: ['Measure head circumference with a soft tape; note the number in inches and cm.', 'Compare with the merchant size chart before ordering any cap.', 'Check return terms — many wig sellers restrict returns for hygiene reasons.'] },
      { title: 'Choose your type', items: ['Half wig / headband: easiest blend, your hairline shows, beginner-friendly.', 'Glueless HD lace: full coverage and parting freedom, more to learn.', 'Crochet / bundles: protective styles; budget time or money for install.'] },
      { title: 'Check the hair', items: ['Human hair: longer life, heat styling within limits, higher listed price.', 'Synthetic: cheaper, holds style, can tangle/shine; check heat limits.', 'Confirm length, density, colour and lace type on the merchant listing.'] },
      { title: 'Care kit ready', items: ['Wide-tooth comb or wig brush, spray bottle, wig stand for storage.', 'Sulfate-free shampoo and conditioner if the merchant recommends washing.', 'Compare two finalists A vs B by benefit, fit and listed price before buying.'] },
    ],
  },
];

export function getChecklist(slug) {
  return checklists.find((c) => c.slug === slug);
}
