import type { ReactNode } from 'react';
import { BookPopupProvider } from '@/components/pricing/BookPopup';

/** Every pricing page shares one "Book this" pop-up. */
export default function PricingLayout({ children }: { children: ReactNode }) {
  return <BookPopupProvider>{children}</BookPopupProvider>;
}
