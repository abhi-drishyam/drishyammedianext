import PricingSection from '@/components/pricing/PricingSection';
import PortfolioStrip from '@/components/pricing/PortfolioStrip';
import { WEDDING_PHOTOS } from '@/data/wedding-photos';

/** Recent wedding work strip. Photos come from data/wedding-photos.ts. */
export default function WeddingSection() {
  return (
    <PricingSection id="portfolio" heading="Recent wedding [[work]]">
      <PortfolioStrip id="wedding-strip" title="Weddings" ariaLabel="Wedding photos" images={WEDDING_PHOTOS} max={WEDDING_PHOTOS.length} />
    </PricingSection>
  );
}
