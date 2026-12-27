import React from 'react';
import { ExternalLink } from 'lucide-react';
import { getMerchantStatus } from '../data/merchantStatus';

// Shared merchant CTA. For declined / non-CJ merchants the button is
// disabled with an honest unavailable state instead of linking out to a
// merchant that cannot earn commission. Earning and pending merchants
// keep their original affiliate URL, unchanged.
export default function BuyButton({ product, label = 'Check Price at Merchant', className = '', iconClassName = 'w-4 h-4' }) {
  const status = getMerchantStatus(product?.merchant);
  const url = product?.affiliateUrl || product?.buyUrl;

  if (status === 'unavailable' || !url) {
    return (
      <span
        aria-disabled="true"
        title="This merchant link is currently unavailable"
        className={`${className} opacity-60 cursor-not-allowed`}
      >
        <span>Currently unavailable</span>
      </span>
    );
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="sponsored nofollow noopener"
      className={className}
    >
      <span>{label}</span>
      <ExternalLink className={iconClassName} />
    </a>
  );
}
