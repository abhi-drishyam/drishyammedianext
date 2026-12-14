import Link from 'next/link';
import type { ReactNode } from 'react';
import TextCard from './TextCard';

export interface Step { title: ReactNode; text?: ReactNode }

/** STEPS format: numbered step cards (ordered list). */
export default function BookingSteps({ steps }: { steps: Step[] }) {
  return (
    <ol className="pr-steps">
      {steps.map((s, i) => (
        <li className="pr-step" key={i}>
          <span className="pr-step-num">Step {String(i + 1).padStart(2, '0')}</span>
          <h3>{s.title}</h3>
          {s.text ? <p>{s.text}</p> : null}
        </li>
      ))}
    </ol>
  );
}

/** PRICING_SPEC 2.6 "How booking works". */
export const STANDARD_STEPS: Step[] = [
  { title: 'Free 20-minute call.', text: "Tell us what you need. We'll suggest the right package." },
  { title: 'Written quote.', text: "You get the price, what's included and the delivery date in writing." },
  { title: 'Book your date.', text: '50% to book, 50% after the shoot and before delivery.' },
  { title: 'Delivery.', text: 'Final files arrive through Google Drive. We keep a backup for 30 days.' },
];

export type GoodToKnowLine = 'payment' | 'cancellation' | 'rush' | 'travel' | 'revisions' | 'monthly';

const LINES: Record<GoodToKnowLine, ReactNode> = {
  payment: <><strong>Payment:</strong> Zelle preferred. Cash and cards accepted.</>,
  cancellation: <><strong>Cancellation:</strong> cancel at least one month before your date and your booking amount is refunded. Refunds need a stated reason.</>,
  rush: <><strong>Rush:</strong> Need it sooner? Tell us your deadline when you book. A rush fee applies to editing only.</>,
  travel: <><strong>Travel:</strong> included within 25 miles of Tampa. Further locations are quoted.</>,
  revisions: <><strong>Revisions:</strong> 2 rounds on one-time video projects.</>,
  monthly: <><strong>Monthly plans:</strong> cancel or pause with 30 days&apos; notice.</>,
};

/** PRICING_SPEC 2.6 "Good to know" TextCard, with only the lines a page asks for. */
export function GoodToKnow({ lines }: { lines: GoodToKnowLine[] }) {
  return (
    <TextCard title="Good to know" ticks={lines.map((l) => LINES[l])}>
      <p className="maint-desc" style={{ marginTop: 20 }}>
        <Link href="/terms-of-service">Terms of Service</Link> · <Link href="/refund-policy">Refund Policy</Link>
      </p>
    </TextCard>
  );
}
