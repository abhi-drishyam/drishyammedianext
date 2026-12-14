import type { ReactNode } from 'react';

export interface FaqItem {
  q: string;
  /** Plain text answer: used for both the visible text and the FAQPage schema, word for word. */
  a: string;
  /** Optional rich version of the same words (e.g. with a link). Must read the same as `a`. */
  rich?: ReactNode;
}

/** FAQ accordion (native details/summary, first item open) + matching FAQPage JSON-LD. */
export default function PricingFaq({ items }: { items: FaqItem[] }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
  return (
    <>
      <div className="pr-faq">
        {items.map((f, i) => (
          <details className="pr-faq-item" key={f.q} open={i === 0}>
            <summary><h3>{f.q}</h3></summary>
            <p>{f.rich ?? f.a}</p>
          </details>
        ))}
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
      />
    </>
  );
}
