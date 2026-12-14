import { Fragment, type ReactNode } from 'react';

/** "Event [[Coverage]]" → Event <span className="grad-text">Coverage</span> (PRICING_SPEC 1.1.4). */
export function gradText(text: string): ReactNode {
  const parts = text.split(/\[\[(.+?)\]\]/g);
  return parts.map((part, i) =>
    i % 2 === 1 ? <span key={i} className="grad-text">{part}</span> : <Fragment key={i}>{part}</Fragment>
  );
}

/** Same text with the [[ ]] markers removed (for schema, aria labels). */
export const plainText = (text: string) => text.replace(/\[\[(.+?)\]\]/g, '$1');
