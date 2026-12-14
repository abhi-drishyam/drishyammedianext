import type { ReactNode } from 'react';
import CalButton from '@/components/CalButton';
import { getPackage, type PackageId } from '@/data/pricing';
import { SaleOriginal, PriceText } from '@/components/pricing/SalePrice';

// COMPARE (pt-*) table, plan cards read from data/pricing.ts.
// A column is featured when its package has a badge.

const Check = ({ pink = false }) => (
  <div className={`pt-check${pink ? ' pink' : ''}`}>
    <svg width="10" height="10" viewBox="0 0 10 10" fill="none" aria-hidden="true">
      <path d="M2 5l2.5 2.5L8 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  </div>
);

const Cross = () => (
  <div className="pt-cross">
    <svg width="8" height="8" viewBox="0 0 8 8" fill="none" aria-hidden="true">
      <path d="M1.5 1.5l5 5M6.5 1.5l-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  </div>
);

/** true = ✓, false = ✗, anything else is shown as text or as-is. */
export type Cell = boolean | string | ReactNode;

export default function CompareTable({ ids, rows }: { ids: PackageId[]; rows: { label: string; cells: Cell[] }[] }) {
  const plans = ids.map(getPackage);
  return (
    <div className="price-table-wrap">
      <div className="pt-header">
        <div className="pt-header-spacer"></div>
        {plans.map((p) => (
          <div key={p.id} className={`pt-plan-card${p.badge ? ' featured' : ''}`}>
            {p.badge ? <div className="pt-badge">{p.badge}</div> : null}
            <div className="pt-plan-name">{p.name}</div>
            <SaleOriginal pkg={p} />
            <div className="pt-plan-price grad-text"><PriceText pkg={p} /></div>
            <div className="pt-plan-period">{p.unit}</div>
            <div className="pt-plan-requests">{p.inclusions[0]}</div>
          </div>
        ))}
      </div>

      <div className="pt-body">
        {rows.map((row) => (
          <div className="pt-row" key={row.label}>
            <div className="pt-row-label">{row.label}</div>
            {row.cells.map((cell, i) => {
              const featured = Boolean(plans[i]?.badge);
              let content: ReactNode;
              if (cell === true) content = <Check pink={featured} />;
              else if (cell === false) content = <Cross />;
              else if (typeof cell === 'string')
                content = <span style={{ fontSize: '12px', color: featured ? '#ff80c0' : 'rgba(255,255,255,0.55)' }}>{cell}</span>;
              else content = cell;
              return <div className="pt-row-cell" key={i}>{content}</div>;
            })}
          </div>
        ))}
      </div>

      <div className="pt-cta-row">
        <div className="pt-cta-spacer"></div>
        {plans.map((p) => (
          <div className="pt-cta-cell" key={p.id}><CalButton variant={p.badge ? 'solid' : 'outline'} /></div>
        ))}
      </div>
    </div>
  );
}
