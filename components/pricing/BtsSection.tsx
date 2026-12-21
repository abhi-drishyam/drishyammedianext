import PricingSection from '@/components/pricing/PricingSection';
import PortfolioStrip from '@/components/pricing/PortfolioStrip';

const videos = [1, 2, 3, 4, 5, 6].map((n) => ({ src: `/video/bts-${n}.mp4`, label: '' }));

/** Behind-the-scenes clips, shared by the Photo & Video pricing pages. */
export default function BtsSection() {
  return (
    <>
      <div className="section-sep" />

      <PricingSection id="bts" heading="Behind the [[scenes]]">
        <PortfolioStrip id="bts-strip" title="BTS footage" ariaLabel="Behind-the-scenes videos" videos={videos} />
      </PricingSection>
    </>
  );
}
