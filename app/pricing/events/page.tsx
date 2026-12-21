import '../pricing.css';
import Link from 'next/link';
import type { Metadata } from 'next';
import HeroSection from '@/components/HeroSection';
import AnnouncementBanner from '@/components/AnnouncementBanner';
import { pageMetadata } from '@/lib/seo';
import ServiceSchema from '@/components/pricing/ServiceSchema';
import { formatPrice, lowestPrice } from '@/data/pricing';
import PricingSection from '@/components/pricing/PricingSection';
import PriceCard from '@/components/pricing/PriceCard';
import TextCard from '@/components/pricing/TextCard';
import NoteBox, { OfferNote } from '@/components/pricing/NoteBox';
import PortfolioStrip from '@/components/pricing/PortfolioStrip';
import BtsSection from '@/components/pricing/BtsSection';
import BookingSteps, { GoodToKnow, STANDARD_STEPS } from '@/components/pricing/BookingSteps';
import PricingFaq, { type FaqItem } from '@/components/pricing/PricingFaq';
import PricingCta from '@/components/pricing/PricingCta';
import { gradText } from '@/components/pricing/gradText';

const FROM = formatPrice(lowestPrice(['event-starter', 'event-growth', 'event-premium', 'event-photo-2h', 'event-photo-4h']));

export const metadata: Metadata = pageMetadata({
  title: 'Event Photography & Videography Prices in Tampa',
  description: `Event photo and video coverage in Tampa from ${FROM}. Birthdays, proms, graduation parties, corporate events and concerts. Photo only, or photos plus a highlight video.`,
  path: '/pricing/events',
});

const faqs: FaqItem[] = [
  { q: 'Do packages include both photos and video?', a: 'Our photo + video packages include edited photos and a highlight video. The bigger ones add social cutdowns and a full recap film.' },
  { q: 'Can I book photos only?', a: 'Yes. Our photo-only packages cover 2 or 4 hours with all photos edited. Want video too? Choose a photo + video package.' },
  { q: 'What if my event runs longer than planned?', a: "Events run late, and we plan for it. If yours runs up to 20 minutes over, there's no extra charge. Beyond that, we can stay longer if our schedule allows. Extra time is charged by the hour, and we'll always check with you before we continue. If we have another booking right after yours, we'll tell you in advance, so you know we can't extend that day." },
  { q: 'Can you cover large events and concerts?', a: "Yes. Our team has covered concerts of 1,000–5,000 people and multi-camera stage shows. For large events, we'll quote a second shooter." },
  { q: 'How soon will I get my photos and video?', a: 'Photos within 7 days and the highlight video within 10–14 days, through Google Drive. Need it sooner? A rush fee applies to editing.' },
  { q: 'Do you offer drone shots?', a: "Yes, through a licensed FAA Part 107 partner, quoted separately. Some venues don't allow drones, so we check first." },
  { q: 'Is there a first-booking discount?', a: 'Yes. New clients get 25% off their first event package.' },
];

const images = [1, 2, 3, 4, 5, 6].map((n) => ({
  src: `/image/shoot/event-${n}.webp`,
  alt: `Event coverage photo ${n} by Drishyam Media`,
  label: '',
}));

export default function EventsPricingPage() {
  return (
    <>
      <ServiceSchema name="Event Photography and Videography" description={metadata.description as string} path="/pricing/events" pages={["events"]} />
      <AnnouncementBanner heroOffset />
      <HeroSection
        badge="Events · Tampa Bay"
        heading={gradText('Event [[Coverage]]')}
        description="Photos, or photos and video, for birthdays, proms, graduation parties, corporate events, launches and concerts."
        ariaLabel="Event pricing overview"
        categories={[
          { href: '#photo-video', label: 'Photo + video' },
          { href: '#photo-only', label: 'Photo only' },
          { href: '#delivery', label: 'Delivery' },
          { href: '#faq', label: 'FAQ' },
        ]}
      />

      <PricingSection id="photo-video" heading="Photo + video [[coverage]]" intro="Edited photos plus a highlight video. Video length is agreed with you on the call.">
        <div className="webdev-grid">
          <PriceCard id="event-starter" label="Package" />
          <PriceCard id="event-growth" label="Package" />
          <PriceCard id="event-premium" label="Package" />
        </div>
      </PricingSection>

      <div className="section-sep" />

      <PricingSection id="photo-only" heading="Just need [[photos]]?" intro="Photo-only coverage, all photos edited.">
        <div className="webdev-grid webdev-grid--two">
          <PriceCard id="event-photo-2h" label="Photo only" />
          <PriceCard id="event-photo-4h" label="Photo only" />
        </div>
        <p className="wd-footnote pr-line">
          Need a second shooter or longer coverage? We&apos;ll quote it. A short overrun of up to 20 minutes is on us.
        </p>
        <OfferNote />
      </PricingSection>

      <div className="section-sep" />

      <PricingSection id="delivery" heading="Delivery and [[add-ons]]">
        <TextCard title="Delivery" ticks={['Edited photos within 7 days', 'Highlight video within 10–14 days', 'Delivered through Google Drive']}>
          <h4>Add-ons</h4>
          <ul className="pr-plain-list">
            <li><strong>Second shooter:</strong> quoted</li>
            <li><strong>Extra time:</strong> up to 20 minutes free; beyond that, charged by the hour, confirmed with you first</li>
            <li><strong>Aerial footage:</strong> by a licensed FAA Part 107 partner, quoted separately</li>
            <li><strong>Rush delivery:</strong> tell us your deadline. A rush fee applies to editing.</li>
          </ul>
        </TextCard>
        <div style={{ height: 24 }} />
        <NoteBox>
          Getting married? <Link href="/pricing/weddings"><strong>See Wedding pricing →</strong></Link> · Just need a camera operator and the footage?{' '}
          <Link href="/pricing/video-shoots"><strong>See Hourly video shoots →</strong></Link>
        </NoteBox>
      </PricingSection>

      <div className="section-sep" />

      <PricingSection id="portfolio" heading="Recent event [[work]]">
        <PortfolioStrip id="event-strip" title="Events and concerts" ariaLabel="Event and concert photos" images={images} />
      </PricingSection>

      <BtsSection />

      <div className="section-sep" />

      <PricingSection id="booking" heading="How booking [[works]]">
        <BookingSteps steps={STANDARD_STEPS} />
        <GoodToKnow lines={['payment', 'cancellation', 'rush', 'travel']} />
      </PricingSection>

      <div className="section-sep" />

      <PricingSection id="faq" heading="Event [[questions]]">
        <PricingFaq items={faqs} />
      </PricingSection>

      <PricingCta />
    </>
  );
}
