import CtaStrip from '@/components/CtaStrip';
import { gradText } from './gradText';

/** PRICING_SPEC 2.6 closing CTA. */
export default function PricingCta() {
  return (
    <CtaStrip
      heading={gradText('Not sure which option [[fits]]?')}
      subheading="Book a free 20-minute call and we'll point you to the right one. No pressure, no obligation."
      primaryBtn={{ href: 'https://cal.com/drishyam/discovery-call', label: 'Book a free 20-min call' }}
      secondaryBtn={{ href: '/contact', label: 'Send us a message' }}
      primaryAsCal
    />
  );
}
