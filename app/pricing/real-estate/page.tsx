import '../pricing.css';
import type { Metadata } from 'next';
import HeroSection from '@/components/HeroSection';
import AnnouncementBanner from '@/components/AnnouncementBanner';
import { pageMetadata } from '@/lib/seo';
import ServiceSchema from '@/components/pricing/ServiceSchema';
import { formatPrice, lowestPrice } from '@/data/pricing';
import PricingSection from '@/components/pricing/PricingSection';
import PriceCard from '@/components/pricing/PriceCard';
import TextCard from '@/components/pricing/TextCard';
import InfoBar from '@/components/pricing/InfoBar';
import { OfferNote } from '@/components/pricing/NoteBox';
import PortfolioStrip from '@/components/pricing/PortfolioStrip';
import BtsSection from '@/components/pricing/BtsSection';
import BookingSteps, { GoodToKnow, STANDARD_STEPS } from '@/components/pricing/BookingSteps';
import PricingFaq, { type FaqItem } from '@/components/pricing/PricingFaq';
import PricingCta from '@/components/pricing/PricingCta';
import { BookButton } from '@/components/pricing/BookPopup';
import { gradText } from '@/components/pricing/gradText';

const FROM = formatPrice(lowestPrice(['re-starter', 're-growth', 're-premium']));

export const metadata: Metadata = pageMetadata({
  title: 'Real Estate Photography & Video Prices in Tampa',
  description: `Tampa real estate photography from ${FROM}. MLS-ready photos in 1 business day, walkthrough video, aerials via a licensed partner, twilight edits and virtual staging.`,
  path: '/pricing/real-estate',
});

const faqs: FaqItem[] = [
  { q: 'How fast do I get the photos?', a: 'Edited photos within 1 business day. Videos within 2–3 business days.' },
  { q: 'Are the photos ready for the MLS?', a: 'Yes. We deliver MLS-ready sizes, plus full-resolution files for print and web.' },
  { q: 'Who flies the drone?', a: 'A licensed FAA Part 107 partner. We arrange it and handle the airspace checks. Aerials are included in Premium.' },
  { q: 'What should the homeowner do before the shoot?', a: "Clear counters, turn on all lights, open blinds and move cars from the driveway. We'll send a short checklist when you book." },
  { q: 'Do you work with agents regularly?', a: 'Yes. Agents with steady listings can ask about a standing rate.' },
  { q: 'Is there a first-booking discount?', a: 'Yes. New clients get 25% off their first listing.' },
];

const images = [1, 2, 3, 4, 5, 6].map((n) => ({
  src: `/image/shoot/real-${n}.webp`,
  alt: `Real estate listing photo ${n} by Drishyam Media`,
  label: '',
}));

export default function RealEstatePricingPage() {
  return (
    <>
      <ServiceSchema name="Real Estate Photography and Video" description={metadata.description as string} path="/pricing/real-estate" pages={["real-estate"]} />
      <AnnouncementBanner heroOffset />
      <HeroSection
        badge="Real Estate · Tampa Bay"
        heading={gradText('Real Estate Photo & [[Video]]')}
        description="MLS-ready listing photos, walkthrough video and aerials for Tampa Bay agents and homeowners."
        ariaLabel="Real estate pricing overview"
        categories={[
          { href: '#packages', label: 'Packages' },
          { href: '#agents', label: 'For agents' },
          { href: '#faq', label: 'FAQ' },
        ]}
      />

      <PricingSection id="packages" heading="Listing [[packages]]" intro="Photos in 1 business day. Video in 2–3 business days.">
        <div className="webdev-grid">
          <PriceCard id="re-starter" label="Package" />
          <PriceCard id="re-growth" label="Package" />
          <PriceCard id="re-premium" label="Package" />
        </div>
        <p className="wd-footnote pr-line">Prices are for homes up to 3,000 sq ft. Larger homes and commercial properties are quoted.</p>
        <OfferNote />
      </PricingSection>

      <div className="section-sep" />

      <PricingSection id="add-ons" heading="Add-[[ons]]">
        <TextCard>
          <ul className="pr-plain-list">
            <li><strong>Extra virtual staging:</strong> quoted per room</li>
            <li><strong>Rush delivery:</strong> a rush fee applies to editing</li>
            <li><strong>Larger properties:</strong> quoted</li>
          </ul>
        </TextCard>
      </PricingSection>

      <div className="section-sep" />

      <PricingSection id="agents" heading="For [[agents]]">
        <InfoBar
          name="For agents"
          title="Shooting listings every month?"
          desc="Agents and teams with regular listings can get a standing rate."
          action={<BookButton name="Real estate: agent rate" label="Ask about a standing rate" variant="solid" />}
        />
      </PricingSection>

      <div className="section-sep" />

      <PricingSection id="portfolio" heading="Recent listing [[work]]">
        <PortfolioStrip id="realestate-strip" title="Listings" ariaLabel="Real estate listing photos" images={images} />
      </PricingSection>

      <BtsSection />

      <div className="section-sep" />

      <PricingSection id="booking" heading="How booking [[works]]">
        <BookingSteps steps={STANDARD_STEPS} />
        <GoodToKnow lines={['payment', 'cancellation', 'rush', 'travel']} />
      </PricingSection>

      <div className="section-sep" />

      <PricingSection id="faq" heading="Real estate [[questions]]">
        <PricingFaq items={faqs} />
      </PricingSection>

      <PricingCta />
    </>
  );
}
