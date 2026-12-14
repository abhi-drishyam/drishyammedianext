import type { ReactNode } from 'react';

interface InfoBarProps {
  name: string;
  title: string;
  desc: ReactNode;
  /** Price text (e.g. "$229") shown on the right. */
  price?: ReactNode;
  period?: ReactNode;
  /** Button or link shown on the right. */
  action?: ReactNode;
  /** Sale display element placed above the price. */
  sale?: ReactNode;
}

/** BAR format (maint-card). */
export default function InfoBar({ name, title, desc, price, period, action, sale }: InfoBarProps) {
  return (
    <div className="maint-wrap">
      <div className="maint-card">
        <div className="maint-info">
          <div className="maint-name">{name}</div>
          <h3 className="maint-title">{title}</h3>
          <div className="maint-desc">{desc}</div>
        </div>
        <div className="maint-price-col">
          {sale}
          {price ? <div className="maint-price grad-text">{price}</div> : null}
          {period ? <div className="maint-period">{period}</div> : null}
          {action ? <div style={{ marginTop: price ? 16 : 0 }}>{action}</div> : null}
        </div>
      </div>
    </div>
  );
}
