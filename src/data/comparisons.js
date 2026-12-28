// Curated A/B comparisons for earning + pending-merchant products.
// William's order 2026-12-27: "A/B isbarbardhiga waxwalba" — compare
// everything, benefit-first, so people can choose. Each pair answers one
// buyer question with Choose A if / Choose B if + verdict by use case.
// Copy is derived from products.js fields only; no ratings, no lab/trial
// claims, prices are listed prices to confirm at the merchant.
// Routes: /comparisons/<slug> (sitemap + prerender read this file).

export const comparisons = [
  {
    slug: 'isee-half-wig-vs-isee-m-cap-9x6',
    aSlug: 'isee-hair-wear-go-3-in-1-glueless-half-wig-review',
    bSlug: 'isee-hair-m-cap-9x6-wear-go-lace-wig-review',
    question: 'Half wig or full glueless lace wig — which is easier for beginners?',
    pinHeadline: 'Half wig vs lace wig: beginners choose',
    chooseA: [
      'You want your own hairline showing for the most natural blend.',
      'You want the lower listed price and a throw-on routine in minutes.',
      'You like switching styles (3-in-1) without lace to manage.',
    ],
    chooseB: [
      'You want deep 6-inch parting space and more styling freedom.',
      'You want full coverage with a pre-cut, pre-bleached HD lace hairline.',
      'You do not want to blend leave-out hair every morning.',
    ],
    verdict: [
      { useCase: 'First wig ever', pick: 'A', why: 'Half wig blends with your hairline and needs no lace skills.' },
      { useCase: 'Most natural full coverage', pick: 'B', why: '9x6 HD lace with pre-bleached knots, still glueless.' },
      { useCase: 'Tightest budget', pick: 'A', why: 'Lower listed price at the same merchant.' },
    ],
  },
  {
    slug: 'isee-half-wig-vs-beauty-forever-v-part',
    aSlug: 'isee-hair-wear-go-3-in-1-glueless-half-wig-review',
    bSlug: 'beauty-forever-v-part-glueless-virgin-wig-review',
    question: 'ISEE half wig vs Beauty Forever V-part — which glueless wig blends better?',
    pinHeadline: 'Half wig vs V-part: which blends better',
    chooseA: [
      'You want the lower listed price from an approved merchant today.',
      'You want 3-in-1 styling versatility from one unit.',
      'Your hairline is healthy and blends easily with leave-out.',
    ],
    chooseB: [
      'Your scalp is sensitive and you want zero adhesive contact.',
      'You want minimal to no leave-out with a narrow V opening.',
      'You prefer clip-in security (9 silicone-coated clips).',
    ],
    verdict: [
      { useCase: 'Buy today, earn-safe link', pick: 'A', why: 'ISEE is an active merchant; Beauty Forever approval is pending.' },
      { useCase: 'Sensitive scalp, no glue at all', pick: 'B', why: 'V-part design avoids lace and adhesive entirely.' },
      { useCase: 'Least daily blending work', pick: 'B', why: 'Minimal leave-out means less styling each morning.' },
    ],
  },
  {
    slug: 'isee-m-cap-9x6-vs-beauty-forever-bye-bye-knots',
    aSlug: 'isee-hair-m-cap-9x6-wear-go-lace-wig-review',
    bSlug: 'beauty-forever-bye-bye-knots-glueless-hd-lace-wig-review',
    question: 'ISEE M-Cap 9x6 vs Beauty Forever Bye Bye Knots — which glueless HD lace wig?',
    pinHeadline: 'Glueless HD lace wigs compared honestly',
    chooseA: [
      'You want the lower listed price and deep parting space.',
      'You want pre-cut zig-zag hairline with zero lace cutting.',
      'You want to buy from an already-approved merchant.',
    ],
    chooseB: [
      'You want pre-bleached invisible micro-knots for the closest scalp look.',
      'You want high-density virgin hair with a snug anti-slip band.',
      'You can wait for merchant approval or accept a pending link.',
    ],
    verdict: [
      { useCase: 'Best value glueless lace', pick: 'A', why: 'Lower listed price, 9x6 parting, wear-and-go cap.' },
      { useCase: 'Closest-to-scalp hairline', pick: 'B', why: 'Invisible micro-knots are its headline feature.' },
      { useCase: 'Beginner, no customization', pick: 'Either', why: 'Both are pre-cut and glueless; choose by budget.' },
    ],
  },
  {
    slug: 'beauty-forever-13x4-vs-bye-bye-knots-7x5',
    aSlug: 'beauty-forever-13x4-hd-lace-frontal-wig-review',
    bSlug: 'beauty-forever-bye-bye-knots-glueless-hd-lace-wig-review',
    question: '13x4 frontal vs 7x5 glueless — how much lace do you actually need?',
    pinHeadline: '13x4 vs 7x5 lace: which you need',
    chooseA: [
      'You want ear-to-ear parting freedom and updo styling.',
      'You (or your stylist) are comfortable installing a frontal.',
      'Body wave texture with pre-plucked baby hairs is your look.',
    ],
    chooseB: [
      'You want glueless wear-and-go with no install appointment.',
      'You mostly wear middle/side parts, not full updos.',
      'You want the lower listed price of the two.',
    ],
    verdict: [
      { useCase: 'Maximum styling freedom', pick: 'A', why: '13x4 frontal gives ear-to-ear parting.' },
      { useCase: 'Daily throw-on routine', pick: 'B', why: 'Glueless 7x5, pre-cut, no glue or salon.' },
      { useCase: 'First lace wig', pick: 'B', why: 'Less lace to manage while you learn.' },
    ],
  },
  {
    slug: 'beauty-forever-headband-vs-isee-half-wig',
    aSlug: 'beauty-forever-headband-virgin-human-hair-wig-review',
    bSlug: 'isee-hair-wear-go-3-in-1-glueless-half-wig-review',
    question: 'Headband wig vs half wig — fastest beginner routine?',
    pinHeadline: 'Headband wig vs half wig for beginners',
    chooseA: [
      'You travel, work out, or want a chic routine with no blending.',
      'You like the headband look and deep wave texture.',
      'You want comb anchors and an adjustable nape closure.',
    ],
    chooseB: [
      'You want your own hairline visible for the most natural finish.',
      'You want 3-in-1 styling from one unit.',
      'You want the lower listed price from an active merchant.',
    ],
    verdict: [
      { useCase: 'Gym / travel / zero fuss', pick: 'A', why: 'Headband covers the hairline, nothing to blend.' },
      { useCase: 'Most natural hairline', pick: 'B', why: 'Your own edges show, half wig adds length/volume.' },
      { useCase: 'Budget first wig', pick: 'B', why: 'Lower listed price, approved merchant link.' },
    ],
  },
  {
    slug: 'isee-bundles-vs-isee-crochet-braiding-hair',
    aSlug: 'isee-hair-raw-virgin-human-hair-bundles-review',
    bSlug: 'isee-hair-crochet-human-hair-braiding-bundles-review',
    question: 'Virgin bundles or crochet braiding hair — sew-in or protective style?',
    pinHeadline: 'Bundles vs crochet hair: choose your style',
    chooseA: [
      'You want a sew-in or custom wig with length you choose.',
      'You plan to bleach or dye (listed as bleachable virgin hair).',
      'You want the lowest listed entry price and will pay install separately.',
    ],
    chooseB: [
      'You want a protective style that rests your natural hair.',
      'You want pre-looped, reusable human-hair crochet braids.',
      'You want bohemian/island curl looks without a sew-in.',
    ],
    verdict: [
      { useCase: 'Sleek sew-in or custom unit', pick: 'A', why: 'Bundles give length, fullness and color freedom.' },
      { useCase: 'Protective style, low manipulation', pick: 'B', why: 'Crochet installs over cornrows and is reusable.' },
      { useCase: 'Color experiment', pick: 'A', why: 'Virgin bundles are listed as bleachable.' },
    ],
  },
  {
    slug: 'rael-microcrystal-serum-vs-ceramide-barrier-serum',
    aSlug: 'rael-microcrystal-activated-pm-serum-2000-review',
    bSlug: 'beauty-formulas-ceramides-restorative-serum-review',
    question: 'Resurfacing serum or barrier serum — what does your skin need first?',
    pinHeadline: 'Resurface or repair? Serum choice explained',
    chooseA: [
      'Your concern is texture, visible pores and congestion.',
      'You want overnight resurfacing without acids, 2-3x weekly.',
      'Your barrier feels strong, not tight or flaky.',
    ],
    chooseB: [
      'Your skin feels tight, dry, sensitized or barrier-depleted.',
      'You want ceramides for daily barrier support first.',
      'You want the lowest listed price to start a routine.',
    ],
    verdict: [
      { useCase: 'Dry, tight, reactive skin', pick: 'B', why: 'Repair the barrier before any resurfacing.' },
      { useCase: 'Congested, textured, resilient skin', pick: 'A', why: 'Micro-spicule night serum targets texture/pores.' },
      { useCase: 'Both concerns', pick: 'B first', why: 'Barrier first for 2-4 weeks, then add resurfacing slowly.' },
    ],
  },
  {
    slug: 'first-aid-beauty-barrier-balm-vs-ceramide-serum',
    aSlug: 'first-aid-beauty-ultra-repair-rescue-barrier-balm-review',
    bSlug: 'beauty-formulas-ceramides-restorative-serum-review',
    question: 'Barrier balm or ceramide serum for dry, compromised winter skin?',
    pinHeadline: 'Winter barrier: balm vs ceramide serum',
    chooseA: [
      'Skin is cracked, chapped, peeling or windburned right now.',
      'You want a rich balm with colloidal oatmeal and dimethicone.',
      'Retinoid irritation is your main problem.',
    ],
    chooseB: [
      'Skin is dehydrated and tight but not cracked.',
      'You prefer a light serum layer under moisturizer.',
      'Budget is tight — lowest listed price wins.',
    ],
    verdict: [
      { useCase: 'Cracked / peeling emergency', pick: 'A', why: 'Balm texture seals and protects better.' },
      { useCase: 'Daily prevention, layering', pick: 'B', why: 'Serum layers under cream without heaviness.' },
      { useCase: 'Winter routine for both', pick: 'Both', why: 'Serum first, balm on top at night.' },
    ],
  },
  {
    slug: 'biologique-p50-vs-rael-microcrystal-serum',
    aSlug: 'biologique-recherche-lotion-p50-1970-review',
    bSlug: 'rael-microcrystal-activated-pm-serum-2000-review',
    question: 'Acid exfoliating lotion vs micro-spicule serum — which resurfacing route?',
    pinHeadline: 'Acid exfoliation vs micro-spicule serum',
    chooseA: [
      'You want a classic AHA/BHA/PHA exfoliating lotion step.',
      'Oily/combination skin and oil control are your concerns.',
      'You accept a premium listed price for a cult formula.',
    ],
    chooseB: [
      'Acids sting or sensitize your skin.',
      'You want a night serum format, 2-3x weekly, lower listed price.',
      'Texture and pore appearance are the target, not oil control.',
    ],
    verdict: [
      { useCase: 'Acid-tolerant, oily/combination', pick: 'A', why: 'P50 is built for that profile.' },
      { useCase: 'Acid-sensitive, textured skin', pick: 'B', why: 'No-acid resurfacing route, far lower listed price.' },
      { useCase: 'Budget resurfacing', pick: 'B', why: 'Listed price is a fraction of P50.' },
    ],
  },
  {
    slug: 'first-aid-beauty-kp-lotion-vs-barrier-balm',
    aSlug: 'first-aid-beauty-kp-smoothing-body-lotion-review',
    bSlug: 'first-aid-beauty-ultra-repair-rescue-barrier-balm-review',
    question: 'Rough bumpy body skin or cracked dry skin — which First Aid Beauty pick?',
    pinHeadline: 'Bumpy skin vs cracked skin: choose right',
    chooseA: [
      'Rough, bumpy keratosis pilaris or strawberry legs bother you.',
      'You want 10% lactic acid smoothing for arms/legs.',
      'Body texture, not face dryness, is the problem.',
    ],
    chooseB: [
      'Skin is cracked, chapped or retinoid-irritated.',
      'You need a face-and-body rescue balm for winter.',
      'Exfoliating acids currently sting your skin.',
    ],
    verdict: [
      { useCase: 'KP / strawberry legs', pick: 'A', why: 'AHA body lotion is made for that texture.' },
      { useCase: 'Cracked, sensitive, winter skin', pick: 'B', why: 'Barrier balm, no exfoliating acid.' },
      { useCase: 'Both, different areas', pick: 'Both', why: 'KP lotion on limbs, balm on face/hands.' },
    ],
  },
  {
    slug: 'beauty-of-joseon-spf-vs-first-aid-beauty-kit',
    aSlug: 'beauty-of-joseon-relief-sun-rice-probiotics-spf50-review',
    bSlug: 'first-aid-beauty-cleanse-hydrate-soothe-kit-review',
    question: 'One perfect SPF or a full starter kit — where should beginners spend first?',
    pinHeadline: 'Beginner skincare: SPF or starter kit',
    chooseA: [
      'You already cleanse/moisturize but skip sunscreen.',
      'You hate white cast, grease and eye sting in SPF.',
      'You want the lowest listed price, highest daily payoff.',
    ],
    chooseB: [
      'You have no routine yet and want cleanse + hydrate + pads in one box.',
      'Sensitive, reactive skin needs a simple, gentle system.',
      'You prefer one brand kit over mixing products.',
    ],
    verdict: [
      { useCase: 'No SPF habit yet', pick: 'A', why: 'Daily SPF protects every other step.' },
      { useCase: 'No routine at all', pick: 'B', why: 'Kit removes guesswork for sensitive skin.' },
      { useCase: 'Complete beginner budget', pick: 'A + basics', why: 'SPF first, add cleanser/moisturizer next.' },
    ],
  },
  {
    slug: 'medicube-booster-pro-vs-rael-serum',
    aSlug: 'medicube-age-r-booster-pro-review',
    bSlug: 'rael-microcrystal-activated-pm-serum-2000-review',
    question: 'Beauty device or serum — where does the money work harder?',
    pinHeadline: 'Device vs serum: spend smarter first',
    chooseA: [
      'You already own serums and want a device step at home.',
      'You enjoy gadgets and will actually use it several times a week.',
      'A premium listed price fits your budget.',
    ],
    chooseB: [
      'You want a visible routine change for a low listed price first.',
      'Texture/pores are the concern and acids sensitize you.',
      'You are not sure you will stick to a device routine.',
    ],
    verdict: [
      { useCase: 'First purchase, tight budget', pick: 'B', why: 'Serum first; devices only pay off with consistent use.' },
      { useCase: 'Skincare maximalist with basics covered', pick: 'A', why: 'Device adds a step serums cannot.' },
      { useCase: 'Unsure about consistency', pick: 'B', why: 'Test the habit cheaply before a device.' },
    ],
  },
  {
    slug: 'epicutis-lipid-serum-vs-beauty-formulas-ceramide',
    aSlug: 'epicutis-lipid-serum-review',
    bSlug: 'beauty-formulas-ceramides-restorative-serum-review',
    question: 'Premium 8-ingredient serum or budget ceramide serum — which barrier serum fits your skin?',
    pinHeadline: 'Barrier serum: premium or budget pick',
    chooseA: [
      'Your skin is sensitive, stressed or post-procedure and reacts to long ingredient lists.',
      'You want only eight ingredients with Epicutis patented TSC.',
      'The $250 listed price for 1 oz fits your budget.',
    ],
    chooseB: [
      'Your barrier is mainly dry and tight and you want ceramide support first.',
      'You want the lowest listed price before spending on premium skincare.',
      'You prefer a classic ceramide complex (NP, AP, EOP) in a 30ml serum.',
    ],
    verdict: [
      { useCase: 'Reactive / post-procedure skin', pick: 'A', why: 'Shortest ingredient list, made for sensitive and stressed skin.' },
      { useCase: 'Dry barrier on a budget', pick: 'B', why: 'Ceramide complex at a fraction of the listed price.' },
      { useCase: 'First barrier serum ever', pick: 'B', why: 'Test the habit cheaply; upgrade only if minimalism matters.' },
    ],
  },
  {
    slug: 'nutrafol-postpartum-vs-nutrafol-women',
    aSlug: 'nutrafol-postpartum-review',
    bSlug: 'nutrafol-women-review',
    question: 'Nutrafol Postpartum vs Women — which one after baby?',
    pinHeadline: 'After baby shedding? Choose by life stage',
    chooseA: [
      'You gave birth within the last year and shedding peaked around month 4.',
      'You are nursing — Postpartum is the only Nutrafol formula labeled suitable for nursing (still check with your doctor).',
      'You want shatavari, DHA omega-3 and L-theanine, with no ashwagandha or saw palmetto.',
    ],
    chooseB: [
      'Thinning is an everyday, hormonal-feeling concern, not postpartum shedding.',
      'You are not pregnant or nursing and want the original formula.',
      'You specifically want ashwagandha and saw palmetto in the blend.',
    ],
    verdict: [
      { useCase: 'First year after baby / nursing', pick: 'A', why: 'Nursing-labeled life-stage formula; shedding usually settles within a year, no regrowth promise.' },
      { useCase: 'Everyday thinning, not nursing', pick: 'B', why: 'Original Synergen Complex made for women 18-44.' },
      { useCase: 'Lowest commitment start', pick: 'B', why: 'Single bottle listed at $79; Postpartum single bottle is also $79, 3-pack $209 — confirm at eCosmetics.' },
    ],
  },
  {
    slug: 'skinceuticals-ce-ferulic-vs-triple-lipid-restore',
    aSlug: 'skinceuticals-ce-ferulic-review',
    bSlug: 'skinceuticals-triple-lipid-restore-review',
    question: 'SkinCeuticals C E Ferulic vs Triple Lipid Restore — which first?',
    pinHeadline: 'Dull or dry? SkinCeuticals first pick',
    chooseA: [
      'Dullness and uneven tone are your main concern and your barrier feels comfortable.',
      'You want 15% pure vitamin C with 1% vitamin E and 0.5% ferulic acid each morning.',
      'You will wear SPF daily — vitamin C never replaces it.',
    ],
    chooseB: [
      'Your skin is dry, tight or mature-feeling and actives sting.',
      'You want 2% ceramides, 4% cholesterol and 2% fatty acids for comfort first.',
      'Winter dryness is the problem to solve before brightening.',
    ],
    verdict: [
      { useCase: 'Dull, uneven tone, comfortable skin', pick: 'A', why: 'Morning antioxidant step; 1 oz listed $185, 0.5 oz $82 to test.' },
      { useCase: 'Dry, tight, mature-feeling skin', pick: 'B', why: 'Lipid moisturizer first; 1.6 oz listed $155, 0.5 oz $65 to test.' },
      { useCase: 'Both concerns', pick: 'B', why: 'Comfort first, then add C E Ferulic once skin tolerates actives.' },
    ],
  },
  {
    slug: 'nutrafol-womens-balance-vs-hair-serum',
    aSlug: 'nutrafol-womens-balance-review',
    bSlug: 'nutrafol-hair-serum-review',
    question: 'Nutrafol Women\'s Balance vs Hair Serum — capsules or topical first?',
    pinHeadline: '45+ thinning: capsules or scalp serum?',
    chooseA: [
      'You are 45+ and thinning tracks peri- or postmenopause.',
      'You want inside support: maca, astaxanthin, saw palmetto, ashwagandha and marine collagen.',
      'You will take 4 capsules daily for at least 3-6 months ($79 listed).',
    ],
    chooseB: [
      'You want topical, vegan and capsule-free, applied once daily to the scalp.',
      'You want to avoid biotin lab-test interference and hormone-therapy questions.',
      'You prefer starting at the scalp/part/crown where thinning shows ($69 listed, 1.7 oz).',
    ],
    verdict: [
      { useCase: 'Menopause thinning, 45+', pick: 'A', why: 'Life-stage formula made for peri/postmenopause; check doctor if on hormone/thyroid meds.' },
      { useCase: 'Topical-first / vegan', pick: 'B', why: 'Leave-in scalp serum, no capsules, microbiome-friendly per brand.' },
      { useCase: 'Both concerns, budget allows', pick: 'B', why: 'Start serum for consistency, add Balance only if you will sustain both costs.' },
    ],
  },
  {
    slug: 'isee-water-wave-vs-kinky-straight-half-wig',
    aSlug: 'isee-highlight-water-wave-half-wig-review',
    bSlug: 'isee-kinky-straight-half-wig-review',
    question: 'ISEE Highlight Water Wave vs Kinky Straight half wig — which blend?',
    pinHeadline: 'Half wig: waves or natural blend?',
    chooseA: [
      'You want highlighted water-wave volume and dimension without dyeing your hair.',
      'You like a styled, wavy finish straight from the box (listed $124.55).',
      'Your front hair can blend over a flip-over half-wig seam.',
    ],
    chooseB: [
      'Your own hair is textured/straightened and you want the most natural blend.',
      'You prefer invisible-hairline kinky straight at the lower listed price ($115.42).',
      'You want everyday wear that reads as your own hair, not a styled wave.',
    ],
    verdict: [
      { useCase: 'Highlighted wavy volume', pick: 'A', why: 'Water wave + highlight; confirm length/density/composition at ISEE.' },
      { useCase: 'Natural textured blend', pick: 'B', why: 'Kinky straight, invisible hairline, about $9 less listed.' },
      { useCase: 'Very little front hair', pick: 'B', why: 'Neither half wig blends well; consider a full lace wig instead.' },
    ],
  },
  {
    slug: 'kerastase-masquintense-vs-olaplex-no-3-plus',
    aSlug: 'kerastase-masquintense-riche-review',
    bSlug: 'olaplex-no-3-plus-review',
    question: 'Kerastase Masquintense Riche vs Olaplex No. 3 Plus — moisture mask or repair?',
    pinHeadline: 'Dry thick hair: mask or bond repair?',
    chooseA: [
      'Your thick hair is very dry, rough and winter-thirsty.',
      'You want a rich weekly rinse-out mask for softness (6.8 oz, listed $67).',
      'Conditioner alone leaves your lengths feeling coarse.',
    ],
    chooseB: [
      'Bleach, colour or heat has left hair fragile and breaking.',
      'You want a repair-treatment step, not just conditioning (3.3 oz, listed $34).',
      'Damage, not dryness, is the main problem to solve first.',
    ],
    verdict: [
      { useCase: 'Very dry thick hair', pick: 'A', why: 'Riche mask is made for very dry to thick hair; keep off roots if hair goes flat.' },
      { useCase: 'Breakage from bleach/heat', pick: 'B', why: 'Repair treatment first, then condition; severe damage still needs a trim.' },
      { useCase: 'Both dry and damaged', pick: 'B', why: 'Start with repair for breakage, add the rich mask on alternate weeks if budget allows.' },
    ],
  },
  {
    slug: 'epicutis-hyvia-creme-vs-lipid-body-treatment',
    aSlug: 'epicutis-hyvia-creme-review',
    bSlug: 'epicutis-lipid-body-treatment-review',
    question: 'Epicutis Hyvia Creme vs Lipid Body Treatment — face or body first?',
    pinHeadline: 'Dry winter skin: face cream or body treatment?',
    chooseA: [
      'Your face feels dry, tight and sensitive in winter.',
      'You want a rich cream step after serum (1.7 oz, listed $195).',
      'Body lotion already handles your arms and legs.',
    ],
    chooseB: [
      'Dryness is mainly on arms, legs, elbows and rough patches.',
      'You want body coverage in a larger size (7.4 oz, listed $225).',
      'Basic lotion leaves body skin tight again within hours.',
    ],
    verdict: [
      { useCase: 'Dry tight face', pick: 'A', why: 'Hyvia Creme is the facial cream step; follow with SPF in the morning.' },
      { useCase: 'Dry rough body skin', pick: 'B', why: 'Lipid Body Treatment is made for body coverage, not the face.' },
      { useCase: 'Both face and body dry', pick: 'A', why: 'Start where discomfort is worst; add the second only if budget allows.' },
    ],
  },
  {
    slug: 'epicutis-oil-cleanser-vs-cleansing-essential-set',
    aSlug: 'epicutis-oil-cleanser-review',
    bSlug: 'epicutis-cleansing-essential-set-review',
    question: 'Epicutis Oil Cleanser vs Cleansing Essential Set — single or set?',
    pinHeadline: 'Gentle cleanse: single bottle or set?',
    chooseA: [
      'You wear makeup/SPF and only need the oil first-cleanse step.',
      'You already own a gentle second cleanser you like (4 oz, listed $85).',
      'You want the lower listed price to try the line first.',
    ],
    chooseB: [
      'You own no gentle cleanser and want the paired routine in one order.',
      'You prefer not to match cleansing steps yourself (2-piece, listed $104.50).',
      'One shipment for both steps matters more than saving $19.50 listed.',
    ],
    verdict: [
      { useCase: 'Makeup/SPF removal only', pick: 'A', why: 'Oil Cleanser alone covers the first cleanse; confirm ingredients at eCosmetics.' },
      { useCase: 'Starting from zero', pick: 'B', why: 'Paired 2-piece set removes guesswork; confirm exact contents at the merchant.' },
      { useCase: 'Tightest budget', pick: 'A', why: 'Listed $85 vs $104.50 for the set.' },
    ],
  },
  {
    slug: 'ryo-hair-pack-vs-kerastase-masquintense',
    aSlug: 'ryo-hair-strengthen-volume-care-hair-pack-review',
    bSlug: 'kerastase-masquintense-riche-review',
    question: 'Ryo Hair Pack vs Kerastase Masquintense — budget volume or rich moisture?',
    pinHeadline: 'Hair treatment: budget pack or rich mask?',
    chooseA: [
      'Your hair feels weak and flat and you want a weekly pack step (200ml, listed $12.83).',
      'Budget matters most and you are trying Korean hair care first.',
      'You avoid heavy masks that weigh fine hair down.',
    ],
    chooseB: [
      'Your hair is very dry and thick and needs rich moisture (listed $67).',
      'You prefer a salon-brand mask and a smaller, richer jar.',
      'Dryness, not flatness, is your main problem.',
    ],
    verdict: [
      { useCase: 'Flat, weak-feeling hair', pick: 'A', why: 'Ryo pack targets strength/volume feel at a budget listed price; confirm ingredients at Stylevana.' },
      { useCase: 'Very dry thick hair', pick: 'B', why: 'Kerastase Masquintense Riche is the richer moisture mask.' },
      { useCase: 'Tightest budget', pick: 'A', why: 'Listed $12.83 vs $67.' },
    ],
  },
  {
    slug: 'medicube-age-r-booster-glow-vs-pdrn-night-trio',
    aSlug: 'medicube-age-r-booster-glow-pink-review',
    bSlug: 'medicube-pdrn-night-care-trio-set-review',
    question: 'Medicube Age-R Booster Glow vs PDRN Night Trio — device or night set?',
    pinHeadline: 'Medicube glow: device or night set?',
    chooseA: [
      'You already own serums and want a reusable device step (listed $209).',
      'You will use a device consistently each week, following the manual.',
      'You prefer one lasting tool over products that run out.',
    ],
    chooseB: [
      'You want a ready-made night routine in one set (listed $66.99).',
      'Budget matters most and you do not want to learn a device.',
      'Your skin feels dry and tired-looking at night.',
    ],
    verdict: [
      { useCase: 'Consistent device user', pick: 'A', why: 'Reusable glow-routine step; confirm specs and warnings at Stylevana.' },
      { useCase: 'Simple night routine', pick: 'B', why: 'Trio set removes guesswork; confirm exact contents at the merchant.' },
      { useCase: 'Tightest budget', pick: 'B', why: 'Listed $66.99 vs $209 for the device.' },
    ],
  },
  {
    slug: 'anua-heartleaf-vs-cosrx-snail-96',
    aSlug: 'anua-heartleaf-skincare-hero-set-review',
    bSlug: 'cosrx-advanced-snail-96-essence-review',
    question: 'Anua Heartleaf Hero Set vs COSRX Snail 96 — calming set or hydrating essence?',
    pinHeadline: 'Sensitive skin: heartleaf set or snail essence?',
    chooseA: [
      'Your skin is sensitive, blemish-prone or redness-prone and you want a matched calming routine (listed $53.49).',
      'You are starting Korean skincare and do not want to guess which steps pair together.',
      'You prefer a set in one order over building step by step.',
    ],
    chooseB: [
      'Your skin is dry and dehydrated and you want one hydrating essence step (2 bottles, listed $32.09).',
      'You already have cleanser and moisturizer and only need the middle step.',
      'Budget matters most and a spare bottle appeals.',
    ],
    verdict: [
      { useCase: 'Sensitive, redness-prone skin', pick: 'A', why: 'Heartleaf set is built as a calming routine; confirm contents at Stylevana.' },
      { useCase: 'Dry, dehydrated skin', pick: 'B', why: 'Snail 96 essence is one hydrating step that layers under moisturizer.' },
      { useCase: 'Tightest budget', pick: 'B', why: 'Listed $32.09 for two bottles vs $53.49 for the set.' },
    ],
  },
  {
    slug: 'relief-sun-duo-vs-medicube-hair-loss-set',
    aSlug: 'beauty-of-joseon-relief-sun-duo-set-review',
    bSlug: 'medicube-no-1-hair-loss-care-set-review',
    question: 'Beauty of Joseon Relief Sun Duo vs Medicube Hair Loss Set — SPF first or hair first?',
    pinHeadline: 'First buy: daily SPF duo or hair care set?',
    chooseA: [
      'Your skincare routine has no daily SPF step yet (duo listed $27).',
      'You want a spare tube ready so protection never gaps.',
      'Budget matters most this order.',
    ],
    chooseB: [
      'Thinning-looking hair or shedding worry is your first problem (set listed $64.69).',
      'You want a matched Korean hair-care routine in one order.',
      'You will use it consistently for weeks and confirm contents at Stylevana.',
    ],
    verdict: [
      { useCase: 'No daily SPF yet', pick: 'A', why: 'Daily sunscreen protects every other skincare step; confirm SPF rating at Stylevana.' },
      { useCase: 'Thinning-looking hair', pick: 'B', why: 'Matched hair-loss care set; cosmetic care only, clinician for sudden loss.' },
      { useCase: 'Tightest budget', pick: 'A', why: 'Listed $27 duo vs $64.69 set.' },
    ],
  },
  {
    slug: 'medicube-age-r-booster-pro-x2-vs-mini-plus',
    aSlug: 'medicube-age-r-booster-pro-x2-pink-review',
    bSlug: 'medicube-age-r-booster-pro-mini-plus-pink-review',
    question: 'Medicube Age-R Booster Pro X2 vs Mini Plus — flagship or mini?',
    pinHeadline: 'Medicube device: flagship X2 or Mini Plus?',
    chooseA: [
      'You will use a device consistently every week and want the flagship tier (listed $258.90).',
      'You already own serums and want one lasting full-size tool.',
      'Budget is secondary to getting the top model first time.',
    ],
    chooseB: [
      'This is your first beauty device and you want a lower entry price (listed $109).',
      'Travel size and a small shelf matter more than flagship features.',
      'You are unsure you will keep a device routine, so you limit the spend.',
    ],
    verdict: [
      { useCase: 'Committed weekly user', pick: 'A', why: 'Flagship full-size device; confirm modes and warnings at Stylevana.' },
      { useCase: 'First device / travel', pick: 'B', why: 'Compact Mini Plus at less than half the flagship listed price.' },
      { useCase: 'Tightest budget', pick: 'B', why: 'Listed $109 vs $258.90 for the X2.' },
    ],
  },
  {
    slug: 'augustinus-bader-the-cream-vs-the-rich-cream',
    aSlug: 'augustinus-bader-the-cream-review',
    bSlug: 'augustinus-bader-the-rich-cream-review',
    question: 'Augustinus Bader The Cream vs The Rich Cream — which texture?',
    pinHeadline: 'Augustinus Bader: The Cream or Rich Cream?',
    chooseA: [
      'Your skin is normal to combination and rich balms feel heavy (listed $315).',
      'You want a lighter premium cream for daytime layering.',
      'You prefer one jar you can use morning and evening.',
    ],
    chooseB: [
      'Dryness and tightness are your main skin complaints (listed $315).',
      'Winter weather leaves your skin uncomfortable with light creams.',
      'You like a richer evening moisturizer feel.',
    ],
    verdict: [
      { useCase: 'Normal / combination skin', pick: 'A', why: 'Lighter daily texture; confirm ingredients at eCosmetics.' },
      { useCase: 'Dry skin / winter', pick: 'B', why: 'Richer comfort format at the same listed price.' },
      { useCase: 'Unsure', pick: 'A', why: 'Same $315 — start lighter, sample first if possible.' },
    ],
  },
  {
    slug: 'obagi-nu-derm-fx-normal-dry-vs-normal-oily',
    aSlug: 'obagi-nu-derm-fx-normal-dry-kit-review',
    bSlug: 'obagi-nu-derm-fx-normal-oily-kit-review',
    question: 'Obagi Nu-Derm Fx Normal To Dry vs Normal To Oily — which kit?',
    pinHeadline: 'Obagi Nu-Derm Fx: Dry or Oily Kit?',
    chooseA: ['Your skin is normal to dry and feels tight after cleansing (listed $525).','Dryness, not shine, is your main complaint.','You want the complete 8-piece system matched to dry skin.'],
    chooseB: ['Your skin is normal to oily with shine and congestion (listed $540).','Rich creams make your skin feel heavy.','You want the complete 8-piece system matched to oily skin.'],
    verdict: [
      { useCase: 'Normal / dry skin', pick: 'A', why: 'Dry-skin system version; confirm contents at eCosmetics.' },
      { useCase: 'Normal / oily skin', pick: 'B', why: 'Oily-skin system version at $540 listed.' },
      { useCase: 'Unsure / sensitive', pick: 'A', why: 'Start gentler and patch test; sample or clinician advice first at this price.' },
    ],
  },
];export function getComparison(slug) {
  return comparisons.find((c) => c.slug === slug) || null;
}

export function comparisonsForProduct(productSlug) {
  return comparisons.filter((c) => c.aSlug === productSlug || c.bSlug === productSlug);
}