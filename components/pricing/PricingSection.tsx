import type { ReactNode } from 'react';
import { gradText } from './gradText';

interface PricingSectionProps {
  id: string;
  /** h2 text; wrap gradient words in [[ ]]. */
  heading: string;
  intro?: ReactNode;
  children: ReactNode;
}

/** svc-section + svc-header wrapper. The section is labelled by its h2. */
export default function PricingSection({ id, heading, intro, children }: PricingSectionProps) {
  const titleId = `${id}-title`;
  return (
    <section className="svc-section" id={id} aria-labelledby={titleId}>
      <div className="svc-header">
        <h2 id={titleId}>{gradText(heading)}</h2>
        {intro ? <p>{intro}</p> : null}
      </div>
      {children}
    </section>
  );
}

