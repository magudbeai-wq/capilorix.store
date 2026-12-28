// Merchant monetization status, verified in William's CJ Affiliate account
// (publisher capilorix, PID 101917646) on 2026-12-27.
//
// - "earning":     advertiser is active in CJ, clicks can earn commission.
// - "pending":     application submitted / awaiting advertiser approval.
//                  Buy buttons are hidden until approval lands; clicks before approval earn $0.
// - "unavailable": advertiser declined us or is not in CJ at all.
//                  Buy buttons are disabled so visitors are never sent to
//                  a merchant link that earns $0; the guide page stays
//                  live for SEO with an honest unavailable notice.
//
// Update this file as CJ approvals land — it is the single source of truth
// for buy-button behaviour across the site.

const EARNING = [
  'isee hair', // RSE-ISEE HAIR, 5-6%
  'ecosmetics', // eCosmetics.com, 8% (Epicutis Lipid Serum added 2026-12-27)
  'coofandy', // Coofandy, 10% (no products yet, menswear - use sparingly)
  'stylevana', // Stylevana, 5%/30d, approved 2026-12-28 (CJ advertiser 7819130)
];

const PENDING = [
  'beauty forever hair', // application submitted 2026-12-27
  'first aid beauty', // application submitted 2026-12-27
  'revolve', // application submitted 2026-12-27
  'notino', // application submitted 2026-12-27
  'aida bicaj', // pending since before 2026-12-27
];

// Declined in CJ: OnBuy EU, Amore Mall (+ 10 others with no site products).
// Not found in CJ advertiser search: Salon Direct, iRestore / Freedom Laser,
// BGMgirl, WigFever, Luxury Fragrance Partner.
// Not joined and no application submitted: Woot / Amazon, ContactsDirect.
const UNAVAILABLE = [
  'onbuy',
  'amore mall',
  'salon direct',
  'irestore',
  'freedom laser',
  'bgmgirl',
  'wigfever',
  'luxury fragrance partner',
  'woot',
  'contactsdirect',
];

export function getMerchantStatus(merchant = '') {
  const m = String(merchant).toLowerCase();
  // Mixed labels like "Stylevana / REVOLVE" are pending if any part is.
  if (EARNING.some((k) => m.includes(k))) return 'earning';
  if (PENDING.some((k) => m.includes(k))) return 'pending';
  if (UNAVAILABLE.some((k) => m.includes(k))) return 'unavailable';
  // Unknown merchant: fail safe, do not send traffic to an unverified link.
  return 'unavailable';
}

export function isBuyable(product) {
  return getMerchantStatus(product?.merchant) === 'earning';
}

// Sort helper: earning first, then pending, unavailable last;
// higher listed price first inside each group (higher-ticket first).
const STATUS_RANK = { earning: 0, pending: 1, unavailable: 2 };

export function sortByEarningPotential(list = []) {
  return [...list].sort((a, b) => {
    const rank = STATUS_RANK[getMerchantStatus(a.merchant)] - STATUS_RANK[getMerchantStatus(b.merchant)];
    if (rank !== 0) return rank;
    return (b.price || 0) - (a.price || 0);
  });
}
