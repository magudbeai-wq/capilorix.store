// Benefit-first copy, derived ONLY from fields already in products.js
// (targetAudience, skinType, keyIngredients, subCategory, price, merchant).
// William's order 2026-12-27: people choose the benefit, not the image —
// every card/review/comparison/Pin must say who it is for, what problem
// it addresses, and why choose it over the alternative.
//
// Honesty rules: no ratings, no trial/lab claims, no cure/regrowth
// promises. Ingredient lines use "commonly used for / marketed for"
// language. Prices are listed prices — confirm at the merchant.

import { getMerchantStatus } from './merchantStatus.js';

// Ingredient/feature -> plain-language benefit (softened, no efficacy proof).
const INGREDIENT_BENEFITS = [
  [/ceramide/i, 'Ceramides are commonly used to support a dry, tight-feeling skin barrier'],
  [/niacinamide/i, 'Niacinamide is commonly used for uneven tone and visible pores'],
  [/hyaluronic/i, 'Hyaluronic acid is used to draw water into dry, dehydrated skin'],
  [/centella/i, 'Centella is commonly used to calm the look of irritated skin'],
  [/retinol|retinal/i, 'Retinoids are commonly used at night for texture and fine lines'],
  [/vitamin c|ascorbic/i, 'Vitamin C is commonly used for dullness and uneven tone'],
  [/salicylic|bha/i, 'BHA (salicylic acid) is commonly used for clogged pores and blackheads'],
  [/glycolic|aha|lactic/i, 'AHAs are commonly used to smooth rough, bumpy texture'],
  [/peptide/i, 'Peptides are marketed for firmer-looking skin'],
  [/spf|sunscreen|uv filter/i, 'Daily SPF helps protect skin from UV damage — the step that protects every other step'],
  [/panthenol/i, 'Panthenol is commonly used to soothe dry, sensitive skin'],
  [/squalane/i, 'Squalane is used for moisture without a heavy, greasy feel'],
  [/micro-?spicule|spicule/i, 'Micro-spicules are marketed as a no-acid way to resurface at night'],
  [/glueless|wear.?go|pre-?cut/i, 'Glueless, pre-cut design: no glue, no salon visit to put it on'],
  [/half wig|flip over|v-?part|headband/i, 'Beginner-friendly format that blends with your own hairline'],
  [/human hair|virgin hair/i, 'Human hair can be heat-styled and washed like your own hair'],
  [/hd lace|invisible lace/i, 'HD lace is made to melt into the skin for a natural-looking hairline'],
  [/crochet|braiding/i, 'Pre-looped crochet format for a protective style without hours of braiding'],
  [/bundles|weave|closure|frontal/i, 'Bundles let you choose length and fullness for a sew-in or custom unit'],
  [/keratin/i, 'Keratin is commonly used for smoother, less frizzy-feeling hair'],
  [/argan|moroccan oil/i, 'Argan oil is commonly used for shine and dry ends'],
  [/shatavari|dha omega/i, 'Shatavari and DHA omega-3 are the postpartum-focused blend, with no ashwagandha or saw palmetto'],
  [/ashwagandha|saw palmetto/i, 'Ashwagandha and saw palmetto are the original-formula botanicals — not for pregnancy or nursing'],
  [/biotin/i, 'Biotin is marketed for hair and nail support'],
  [/lash|eyelash/i, 'Lash conditioners are marketed for fuller-looking lashes over weeks of use'],
  [/fragrance|parfum|perfume/i, 'A signature scent is the fastest way to feel put-together'],
];

const CATEGORY_PROBLEM = {
  skincare: 'targets a specific skin concern instead of a generic routine',
  haircare: 'solves a hair problem at home instead of a salon appointment',
  'k-beauty': 'brings a Korean routine step (gentle layers, sun protection) into your shelf',
  'body-care': 'treats body skin — rough, dry or bumpy — not just the face',
  'beauty-tools': 'does at home what used to need a clinic or salon visit',
  'hair-tools': 'styles or treats hair at home, on your schedule',
  makeup: 'gives a visible result in minutes, no skill barrier',
  fragrance: 'gifts well and lasts longer than a skincare guess',
};

const clean = (s = '') => String(s).replace(/\s+/g, ' ').trim();
// Soften exaggerated listing language copied from merchant-style data.
const soften = (s = '') => clean(s)
  .replace(/10x deeper/gi, 'deeper-feeling')
  .replace(/in 30 seconds/gi, 'in minutes')
  .replace(/dermatologist-approved/gi, 'simple, gentle')
  .replace(/ophthalmologist-tested/gi, 'made for sensitive eyes')
  .replace(/\bheal\b/gi, 'care for')
  .replace(/dramatic natural length/gi, 'fuller-looking lashes')
  .replace(/zero (glue|lace|white cast|eye sting|maintenance|customization|adhesive contact)/gi, 'no $1')
  .replace(/undetectable/gi, 'natural-looking')
  .replace(/glass-skin glow/gi, 'a smoother-looking glow');
const sentence = (s = '') => {
  const t = clean(s).replace(/\.+$/, '');
  return t ? `${t.charAt(0).toUpperCase()}${t.slice(1)}.` : '';
};

// "Best for: ..." label from skinType / targetAudience, shortened.
export function bestFor(product) {
  const raw = soften(product.skinType || product.targetAudience || '');
  if (!raw) return `Best for: ${product.subCategory || product.category || 'beauty shoppers'} shoppers comparing options`;
  const short = raw.length > 72 ? `${raw.slice(0, 69).trim()}…` : raw;
  return `Best for: ${short}`;
}

// 3 short benefit bullets: who/problem, key ingredient/feature, practical edge.
export function benefitBullets(product) {
  const bullets = [];

  // 1. Who it is for / problem it addresses (from targetAudience).
  if (product.targetAudience) bullets.push(sentence(soften(product.targetAudience)));
  else if (product.skinType) bullets.push(`Made for ${clean(product.skinType).toLowerCase()}.`);

  // 2. Key ingredient / feature benefit (first match wins, then second).
  const ingredients = product.keyIngredients || [];
  const matched = [];
  for (const ing of ingredients) {
    const hit = INGREDIENT_BENEFITS.find(([re]) => re.test(ing));
    if (hit && !matched.includes(hit[1])) matched.push(hit[1]);
    if (matched.length >= 2) break;
  }
  // Hair products: ingredients field often holds construction features.
  if (!matched.length) {
    const nameHit = INGREDIENT_BENEFITS.find(([re]) => re.test(product.name || ''));
    if (nameHit) matched.push(nameHit[1]);
  }
  bullets.push(...matched.slice(0, bullets.length ? 1 : 2).map(sentence));

  // 3. Practical edge: price tier / category problem / merchant check.
  const status = getMerchantStatus(product.merchant);
  if (status === 'unavailable') {
    bullets.push('Guide kept for comparison — merchant link currently unavailable, so compare the alternatives below before buying.');
  } else if (product.price && product.price <= 35) {
    bullets.push(`Low listed price (${product.currency || '$'}${product.price}) — an easy first try before spending more. Confirm the current price at ${clean(product.merchant).replace(/\s*\(CJ Affiliate.*\)/i, '')}.`);
  } else if (CATEGORY_PROBLEM[product.mainCategory]) {
    bullets.push(sentence(`It ${CATEGORY_PROBLEM[product.mainCategory]}`));
  }
  if (matched[1] && bullets.length < 3) bullets.push(sentence(matched[1]));
  if (bullets.length < 3 && CATEGORY_PROBLEM[product.mainCategory]) {
    bullets.push(sentence(`It ${CATEGORY_PROBLEM[product.mainCategory]}`));
  }
  if (bullets.length < 3) {
    bullets.push('Compare ingredients, features and the listed price against the alternatives on this page before you buy.');
  }

  const unique = [...new Set(bullets)];
  if (unique.length < 3) {
    unique.push('Compare ingredients, features and the listed price against the alternatives on this page before you buy.');
  }
  return unique.slice(0, 3);
}

// "Choose this if..." lines for A/B pages, derived from the same fields.
export function chooseIf(product) {
  const lines = [];
  if (product.targetAudience) lines.push(sentence(soften(product.targetAudience)));
  if (product.skinType) lines.push(`Your main concern is ${clean(product.skinType).toLowerCase()}.`);
  const ing = (product.keyIngredients || [])[0];
  if (ing) lines.push(`You specifically want ${clean(ing).toLowerCase()} in the formula or build.`);
  if (product.price) {
    lines.push(`The listed price (${product.currency || '$'}${product.price} at ${clean(product.merchant).replace(/\s*\(CJ Affiliate.*\)/i, '')}) fits your budget — confirm it before ordering.`);
  }
  return [...new Set(lines)].slice(0, 3);
}

// 5-8 word benefit headline for Pins / cards (never image-only).
export function pinHeadline(product) {
  const concern = soften(product.skinType || '')
    .replace(/\([^)]*\)/g, '')
    .replace(/[•·]/g, ' ')
    .replace(/&/g, 'and')
    .split(/[,/]/)[0]
    .trim()
    .toLowerCase()
    .replace(/^all (hair textures|skin types|scalp types|complexions|scalp and skin tones)$/, 'beginners');
  const type = clean(product.subCategory || product.category || 'beauty pick').toLowerCase();
  const words = concern
    ? `${type} for ${concern}`.split(/\s+/)
    : `best ${type} worth comparing`.split(/\s+/);
  while (words.length < 5) words.push(...'worth comparing honestly'.split(' '));
  const headline = words.slice(0, 8).join(' ');
  return headline.charAt(0).toUpperCase() + headline.slice(1);
}

export function getBenefits(product) {
  return {
    bestFor: bestFor(product),
    bullets: benefitBullets(product),
    chooseIf: chooseIf(product),
    pinHeadline: pinHeadline(product),
  };
}
