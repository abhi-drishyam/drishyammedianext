import type { ReactNode } from 'react';
import { formatPrice, getPackage, type PackageId, type PricingPackage } from '@/data/pricing';
import { SaleOriginal, PriceText } from './SalePrice';
import { BookButton } from './BookPopup';

// COMPARE (pt-*) and COMPARE-2 (seo-*) tables, with ARIA table roles (PRICING_SPEC 1.2.5).

const Check = ({ pink = false }) => (
  <div className={`pt-check${pink ? ' pink' : ''}`}>
    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
      <path d="M2 5l2.5 2.5L8 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
    <span className="sr-only">Included</span>
  </div>
);

const Cross = () => (
  <div className="pt-cross">
    <svg width="8" height="8" viewBox="0 0 8 8" fill="none" aria-hidden="true">
      <path d="M1.5 1.5l5 5M6.5 1.5l-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
    <span className="sr-only">Not included</span>
  </div>
);

/** true = ✓, false = ✗, a string is shown as text, anything else as-is. */
export type Cell = boolean | string | ReactNode;

export interface CompareColumn {
  /** Package from data/pricing.ts. Price, unit, badge and sale display come from it. */
  pkg?: PricingPackage;
  /** Column title; defaults to the package name. */
  name?: string;
  /** Price text when there is no package (e.g. "from $800"). */
  priceText?: string;
  period?: string;
  /** Small chip under the price (pt-plan-requests). */
  sub?: string;
  badge?: string;
  /** "Book this" pop-up selection. */
  bookName?: string;
  bookPrice?: string;
}

interface CompareTableProps {
  /** Accessible name, e.g. "Video editing plans compared". */
  label: string;
  /** Shorthand: columns built from package ids (sub = first inclusion). */
  ids?: PackageId[];
  columns?: CompareColumn[];
  rows: { label: string; cells: Cell[] }[];
  variant?: 'pt' | 'seo';
}

export default function CompareTable({ label, ids, columns, rows, variant = 'pt' }: CompareTableProps) {
  const cols: CompareColumn[] =
    columns ??
    (ids ?? []).map((id) => {
      const p = getPackage(id);
      return { pkg: p, sub: p.inclusions[0] };
    });

  const colName = (c: CompareColumn) => c.name ?? c.pkg?.name ?? '';
  const colBadge = (c: CompareColumn) => c.badge ?? c.pkg?.badge;
  const seo = variant === 'seo';

  const header = (c: CompareColumn, i: number) => {
    const featured = seo ? i === cols.length - 1 : Boolean(colBadge(c));
    const badge = colBadge(c);
    const price = c.pkg ? <PriceText pkg={c.pkg} /> : c.priceText;
    const period = c.period ?? c.pkg?.unit;
    if (seo) {
      return (
        <div key={i} role="columnheader" className={`seo-plan-card${featured ? ' featured' : ''}`}>
          <div className="seo-plan-name">{colName(c)}</div>
          {c.pkg ? <SaleOriginal pkg={c.pkg} /> : null}
          <div className="seo-plan-price grad-text">{price}</div>
          {period ? <div className="seo-plan-period">{period}</div> : null}
        </div>
      );
    }
    return (
      <div key={i} role="columnheader" className={`pt-plan-card${featured ? ' featured' : ''}`}>
        {badge ? <div className="pt-badge">{badge}</div> : null}
        <div className="pt-plan-name">{colName(c)}</div>
        {c.pkg ? <SaleOriginal pkg={c.pkg} /> : null}
        <div className="pt-plan-price grad-text">{price}</div>
        {period ? <div className="pt-plan-period">{period}</div> : null}
        {c.sub ? <div className="pt-plan-requests">{c.sub}</div> : null}
      </div>
    );
  };

  const cell = (value: Cell, i: number) => {
    const featured = seo ? i === cols.length - 1 : Boolean(colBadge(cols[i]));
    if (value === true) return <Check pink={featured} />;
    if (value === false) return <Cross />;
    if (typeof value === 'string')
      return <span style={{ fontSize: '12px', color: featured ? '#ff80c0' : 'rgba(255,255,255,0.7)' }}>{value}</span>;
    return value;
  };

  const bookFor = (c: CompareColumn, i: number) => {
    const featured = seo ? i === cols.length - 1 : Boolean(colBadge(c));
    const name = c.bookName ?? (c.pkg ? c.pkg.name : colName(c));
    const price = c.bookPrice ?? (c.pkg ? formatPrice(c.pkg.price) : c.priceText);
    return <BookButton name={name} price={price} variant={featured ? 'solid' : 'outline'} />;
  };

  if (seo) {
    return (
      <div className="seo-table-wrap" role="table" aria-label={label}>
        <div className="seo-header" role="row">
          <div role="columnheader"><span className="sr-only">Feature</span></div>
          {cols.map(header)}
        </div>
        <div role="rowgroup" style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
          {rows.map((row) => (
            <div className="seo-row" role="row" key={row.label}>
              <div className="seo-label" role="rowheader">{row.label}</div>
              {row.cells.map((v, i) => (
                <div key={i} role="cell" className={`seo-cell${typeof v === 'string' ? ' sub' : ''}`}>
                  {typeof v === 'string' ? v : cell(v, i)}
                </div>
              ))}
            </div>
          ))}
        </div>
        <div className="seo-cta-row" role="row">
          <div role="cell"></div>
          {cols.map((c, i) => (
            <div key={i} role="cell" style={{ display: 'flex', justifyContent: 'center' }}>{bookFor(c, i)}</div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="price-table-wrap" role="table" aria-label={label}>
      <div className="pt-header" role="row">
        <div className="pt-header-spacer" role="columnheader"><span className="sr-only">Feature</span></div>
        {cols.map(header)}
      </div>

      <div className="pt-body" role="rowgroup">
        {rows.map((row) => (
          <div className="pt-row" role="row" key={row.label}>
            <div className="pt-row-label" role="rowheader">{row.label}</div>
            {row.cells.map((v, i) => <div className="pt-row-cell" role="cell" key={i}>{cell(v, i)}</div>)}
          </div>
        ))}
      </div>

      <div className="pt-cta-row" role="row">
        <div className="pt-cta-spacer" role="cell"></div>
        {cols.map((c, i) => <div className="pt-cta-cell" role="cell" key={i}>{bookFor(c, i)}</div>)}
      </div>
    </div>
  );
}
