import { formatPrice, getPackage, type PackageId } from '@/data/pricing';
import { SaleOriginal, PriceText } from './SalePrice';
import { BookButton } from './BookPopup';

interface PriceCardProps {
  id: PackageId;
  /** grid = GRID-3/GRID-2 (wd-card); glow = GLOW-2/GLOW-4 (shoot-card). FEATURE-2 is MonthlyPlans. */
  variant?: 'grid' | 'glow';
  /** wd-package / shoot-label text. */
  label: string;
  /** Card title; defaults to the package name. */
  title?: string;
  /** wd-period / shoot-price-note text; defaults to the unit. */
  period?: string;
  /** glow only: shoot-duration line. */
  duration?: string;
  /** Show the first inclusion as a "best for" line (shoot-equipment) instead of a tick list. */
  equipmentLine?: boolean;
  /** Featured look; defaults to "has a badge". */
  featured?: boolean;
  /** Hide the badge (weddings never show "Most booked"). */
  hideBadge?: boolean;
  /** Heading level for the card title (h3 normally, h4 inside an h3 group). */
  headingLevel?: 3 | 4;
}

/** A package card read from data/pricing.ts, with badge, hidden sale display and "Book this". */
export default function PriceCard({
  id, variant = 'grid', label, title, period, duration, equipmentLine, featured, hideBadge, headingLevel = 3,
}: PriceCardProps) {
  const p = getPackage(id);
  const H = `h${headingLevel}` as 'h3' | 'h4';
  const badge = hideBadge ? undefined : p.badge;
  const isFeatured = featured ?? Boolean(badge);
  const name = title ?? p.name;
  const book = <BookButton name={p.name} price={formatPrice(p.price)} variant={isFeatured ? 'solid' : 'outline'} />;
  const ticks = (
    <ul className="tick-list" style={{ flex: 1, marginBottom: '24px' }}>
      {p.inclusions.map((item) => (
        <li key={item}><span className="tick" aria-hidden="true"></span><span className="sr-only">Included: </span>{item}</li>
      ))}
    </ul>
  );

  if (variant === 'glow') {
    return (
      <div className={`shoot-card${isFeatured ? ' featured' : ''}`}>
        <div className="shoot-card-inner">
          {badge ? <span className="shoot-inline-badge">{badge}</span> : null}
          <div className="shoot-label">{label}</div>
          <H className="shoot-name">{name}</H>
          {duration ? <div className="shoot-duration">{duration}</div> : null}
          <SaleOriginal pkg={p} style={{ fontSize: '16px', marginTop: '4px' }} />
          <div className="shoot-price grad-text"><PriceText pkg={p} /></div>
          <div className="shoot-price-note">{period ?? p.unit}</div>
          <div className="shoot-divider" aria-hidden="true"></div>
          {equipmentLine ? <div className="shoot-equipment" style={{ marginBottom: 20 }}>{p.inclusions[0]}</div> : ticks}
          {book}
        </div>
      </div>
    );
  }

  return (
    <div className={`wd-card${isFeatured ? ' featured' : ''}`}>
      {badge ? <span className="shoot-inline-badge">{badge}</span> : null}
      <div className="wd-package">{label}</div>
      <H className="wd-name">{name}</H>
      <SaleOriginal pkg={p} style={{ fontSize: '16px', marginTop: '8px' }} />
      <div className="wd-price grad-text"><PriceText pkg={p} /></div>
      <div className="wd-period">{period ?? p.unit}</div>
      <div className="wd-divider"></div>
      {equipmentLine ? <div className="wd-desc">{p.inclusions[0]}</div> : ticks}
      {book}
    </div>
  );
}
