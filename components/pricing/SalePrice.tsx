import type { CSSProperties, ReactNode } from 'react';
import { formatPrice, type PricingPackage } from '@/data/pricing';

// Hidden sale display (PRICING_SPEC 2.3). Shows nothing until a package has
// `originalPrice` set in data/pricing.ts. See docs/PRICING_GUIDE.md.

export const onSale = (p: PricingPackage) => typeof p.originalPrice === 'number' && p.originalPrice > p.price;

/** Sale label + crossed-out original price. Renders nothing when no sale is set. */
export function SaleOriginal({ pkg, style }: { pkg: PricingPackage; style?: CSSProperties }) {
  if (!onSale(pkg)) return null;
  return (
    <>
      {pkg.saleLabel ? (
        <span className="shoot-inline-badge value" style={{ alignSelf: 'flex-start', marginTop: 8 }}>{pkg.saleLabel}</span>
      ) : null}
      <del className="sp-original" style={style}>
        <span className="sr-only">Original price </span>
        {formatPrice(pkg.originalPrice!)}
      </del>
    </>
  );
}

/** The current price, with "Sale price" screen-reader text while a sale runs. */
export function PriceText({ pkg, prefix, suffix }: { pkg: PricingPackage; prefix?: ReactNode; suffix?: ReactNode }) {
  return (
    <>
      {onSale(pkg) ? <span className="sr-only">Sale price </span> : null}
      {prefix}
      {formatPrice(pkg.price)}
      {suffix}
    </>
  );
}
