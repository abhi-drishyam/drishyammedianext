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

const FROM = formatPrice(lowestPrice(['portrait-1h', 'portrait-2h', 'portrait-3h']));

export const metadata: Metadata = pageMetadata({
  title: 'Portrait & Personal Photo Shoot Prices in Tampa',
  description: `Portrait, headshot, senior and graduation photo sessions in Tampa from ${FROM}. Edited photos included. 1, 2 or 3-hour sessions.`,
  path: '/pricing/portraits',
});

const faqs: FaqItem[] = [
  { q: 'How many photos will I get?', a: 'It depends on the shoot, but typically 40–50 edited photos for 1 hour, 60–80 for 2 hours and 80–100 for 3 hours. We deliver every strong shot, edited, and leave out repeats.' },
  { q: 'Can I change outfits or locations?', a: "Yes, as many times as your session allows. There's no fixed limit on outfits or locations, only on time." },
  { q: 'Where do we shoot?', a: 'Anywhere in the Tampa Bay area: a park, a downtown street, your home or a studio you book. We can suggest spots on the planning call. Studio rental, if needed, is paid by the client.' },
  {
    q: 'Can we shoot a group, like graduation friends?',
    a: 'Yes. Small groups fit in a session. For a party or event with guests, see our Event pricing.',
    rich: <>Yes. Small groups fit in a session. For a party or event with guests, see our <Link href="/pricing/events">Event pricing</Link>.</>,
  },
  { q: 'When do I get my photos?', a: 'Within 5–7 business days, through Google Drive, and often sooner. Need them by a set date? Tell us your deadline when you book.' },
  { q: 'Do you offer the first-booking discount here?', a: 'Yes. New clients get 25% off their first session.' },
];

const images = [1, 2, 3, 4, 5, 6].map((n) => ({
  src: `/image/shoot/model-${n}.webp`,
  alt: `Portrait session photo ${n} by Drishyam Media`,
  label: '',
}));

const period = (h: number) => `up to ${h} hour${h > 1 ? 's' : ''} · one-time`;

export default function PortraitsPricingPage() {
  return (
    <>
      <ServiceSchema name="Portrait Photography" description={metadata.description as string} path="/pricing/portraits" pages={["portraits"]} />
      <AnnouncementBanner heroOffset />
      <HeroSection
        badge="Portraits · Tampa Bay"
        heading={gradText('Portrait & Personal [[Shoots]]')}
        description="Headshots, senior portraits, graduation, couples, family and creator shoots, with edited photos included in every session."
        ariaLabel="Portrait pricing overview"
        categories={[
          { href: '#sessions', label: 'Sessions' },
          { href: '#included', label: "What's included" },
          { href: '#faq', label: 'FAQ' },
        ]}
      />

      <PricingSection
        id="sessions"
        heading="Choose your [[session]]"
        intro="Every session includes edited photos. You get every strong shot from your session, edited, not a fixed small number. Change outfits and move between locations as often as your time allows."
      >
        <div className="webdev-grid">
          <PriceCard id="portrait-1h" label="Session" period={period(1)} />
          <PriceCard id="portrait-2h" label="Session" period={period(2)} />
          <PriceCard id="portrait-3h" label="Session" period={period(3)} />
        </div>
        <p className="wd-footnote pr-line">
          Outfits and locations are up to you: as many as fit in your time. Photo counts depend on the shoot. We deliver every good, non-repeated shot, edited.
        </p>
        <OfferNote />
      </PricingSection>

      <div className="section-sep" />

      <PricingSection id="included" heading="What every session [[includes]]">
        <TextCard
          ticks={[
            'Professional camera and lighting gear',
            'Posing direction throughout',
            'As many outfits and locations as fit in your time',
            'Edited, high-resolution photos',
            'Delivery by Google Drive within 5–7 business days',
            'Free 20-minute planning call',
          ]}
        >
          <h3 className="pr-sub">Add-ons</h3>
          <ul className="pr-plain-list">
            <li><strong>Extra hour:</strong> quoted at booking</li>
            <li><strong>Rush delivery:</strong> tell us your deadline. A rush fee applies to editing.</li>
            <li><strong>Travel beyond 25 miles of Tampa:</strong> quoted</li>
            <li><strong>Studio rental:</strong> paid by the client, if you want a studio</li>
          </ul>
        </TextCard>
        <div style={{ height: 24 }} />
        <NoteBox>
          Posed photos of one person or a small group, up to 3 hours: you&apos;re in the right place. Covering an occasion with guests, like a graduation party or prom?{' '}
          <Link href="/pricing/events"><strong>See Event pricing →</strong></Link>
        </NoteBox>
      </PricingSection>

      <div className="section-sep" />

      <PricingSection id="portfolio" heading="Recent portrait [[work]]">
        <PortfolioStrip id="portrait-strip" title="Portraits" ariaLabel="Portrait photos" images={images} />
      </PricingSection>

      <BtsSection />

      <div className="section-sep" />

      <PricingSection id="booking" heading="How booking [[works]]">
        <BookingSteps steps={STANDARD_STEPS} />
        <GoodToKnow lines={['payment', 'cancellation', 'rush', 'travel']} />
      </PricingSection>

      <div className="section-sep" />

      <PricingSection id="faq" heading="Portrait [[questions]]">
        <PricingFaq items={faqs} />
      </PricingSection>

      <PricingCta />
    </>
  );
}
