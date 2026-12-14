import type { CSSProperties, ReactNode } from 'react';
import { formatPrice, type PricingPackage } from '@/data/pricing';

// Hidden sale display (PRICING_SPEC 2.3). Shows nothing until a package has
// `originalPrice` set in data/pricing.ts. See docs/PRICING_GUIDE.md.

const srOnly: CSSProperties = {
  position: 'absolute', width: 1, height: 1, padding: 0, margin: -1,
  overflow: 'hidden', clip: 'rect(0,0,0,0)', whiteSpace: 'nowrap', border: 0,
};

export const onSale = (p: PricingPackage) => typeof p.originalPrice === 'number' && p.originalPrice > p.price;

/** Sale label + crossed-out original price. Renders nothing when no sale is set. */
export function SaleOriginal({ pkg, style }: { pkg: PricingPackage; style?: CSSProperties }) {
  if (!onSale(pkg)) return null;
  return (
    <>
      {pkg.saleLabel ? (
        <span className="shoot-inline-badge" style={{ alignSelf: 'flex-start', marginTop: 8 }}>{pkg.saleLabel}</span>
      ) : null}
      <del className="sp-original" style={style}>
        <span style={srOnly}>Original price </span>
        {formatPrice(pkg.originalPrice!)}
      </del>
    </>
  );
}

/** The current price, with "Sale price" screen-reader text while a sale runs. */
export function PriceText({ pkg, prefix, suffix }: { pkg: PricingPackage; prefix?: ReactNode; suffix?: ReactNode }) {
  return (
    <>
      {onSale(pkg) ? <span style={srOnly}>Sale price </span> : null}
      {prefix}
      {formatPrice(pkg.price)}
      {suffix}
    </>
  );
}
