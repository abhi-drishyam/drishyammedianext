import type { ReactNode } from 'react';

/** NOTE format (sp-clarity). */
export default function NoteBox({ children }: { children: ReactNode }) {
  return (
    <div className="pr-note-wrap">
      <div className="sp-clarity"><p>{children}</p></div>
    </div>
  );
}

/** PRICING_SPEC 2.6 OFFER block. */
export function OfferNote() {
  return (
    <NoteBox>
      <strong>New here? 25% off your first booking.</strong> Applies to one-time shoots and packages for new clients.
      Not valid on weddings, monthly plans or websites. Mention it when you book.
    </NoteBox>
  );
}
