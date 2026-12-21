import '../pricing.css';
import Link from 'next/link';
import type { Metadata } from 'next';
import HeroSection from '@/components/HeroSection';
import AnnouncementBanner from '@/components/AnnouncementBanner';
import { pageMetadata } from '@/lib/seo';
import ServiceSchema from '@/components/pricing/ServiceSchema';
import { formatPrice, getPackage, lowestPrice } from '@/data/pricing';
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
import { gradText } from '@/components/pricing/gradText';

const FROM = formatPrice(getPackage('video-1h').price);
const PLANS_FROM = formatPrice(lowestPrice(['plan-creator', 'plan-business']));

export const metadata: Metadata = pageMetadata({
  title: 'Hourly Video Shoot Prices in Tampa',
  description: `Hire a Tampa camera operator by the hour from ${FROM}. 4K camera, gimbal, tripod and pro mic included. Footage delivered by Google Drive. Editing optional.`,
  path: '/pricing/video-shoots',
});

const faqs: FaqItem[] = [
  { q: 'Is editing included?', a: 'No. Hourly shoots give you the footage. Add editing per video, or choose a monthly editing plan.' },
  { q: 'What gear do you bring?', a: "A Sony 10-bit 4K camera, a gimbal, a tripod and a pro microphone. Need a second camera or lights? Ask and we'll quote it." },
  { q: 'How do I get the footage?', a: 'Through a Google Drive link after the shoot. We keep a backup for 30 days.' },
  { q: 'Can you shoot podcasts?', a: "Yes. We've shot and edited 40+ podcast episodes. We'll set up the cameras and audio for your space." },
  { q: 'Is there a first-booking discount?', a: 'Yes. New clients get 25% off their first shoot.' },
];

const videos = [1, 2, 3, 4, 5, 6].map((n) => ({ src: `/video/talking-${n}.mp4`, label: '' }));

export default function VideoShootsPricingPage() {
  return (
    <>
      <ServiceSchema name="Hourly Video Shoots" description={metadata.description as string} path="/pricing/video-shoots" pages={["video-shoots"]} />
      <AnnouncementBanner heroOffset />
      <HeroSection
        badge="Video Shoots · Tampa Bay"
        heading={gradText('Hourly Video [[Shoots]]')}
        description="A camera operator and pro gear by the hour. You get all the footage. Add editing if you need it."
        ariaLabel="Video shoot pricing overview"
        categories={[
          { href: '#rates', label: 'Hourly rates' },
          { href: '#content-production', label: 'Content production' },
          { href: '#faq', label: 'FAQ' },
        ]}
      />

      <PricingSection id="rates" heading="Pick your [[time]]">
        <div className="shoot-cards-four">
          <PriceCard id="video-1h" variant="glow" label="Package" duration="1 Hour" period="footage only · one-time" equipmentLine />
          <PriceCard id="video-2h" variant="glow" label="Package" duration="2 Hours" period="footage only · one-time" equipmentLine />
          <PriceCard id="video-4h" variant="glow" label="Package" duration="4 Hours" period="footage only · one-time" equipmentLine />
          <PriceCard id="video-8h" variant="glow" label="Package" duration="8 Hours" period="footage only · one-time" equipmentLine />
        </div>
        <div className="shoot-delivery-note">
          <strong>Gear included:</strong> Sony 10-bit 4K camera, gimbal, tripod, pro mic.<br />
          <strong>Delivery:</strong> all footage shared through Google Drive.<br />
          <strong>Add-ons quoted separately:</strong> editing, extra camera, aerial footage by a licensed partner, rush delivery (rush fee on editing).
        </div>
        <div style={{ height: 24 }} />
        <OfferNote />
      </PricingSection>

      <div className="section-sep" />

      <PricingSection
        id="content-production"
        heading="Have a content plan? We'll [[shoot it]]."
        intro="We work best with brands and creators who know what they want to make, or who want help planning it."
      >
        <TextCard>
          <h3 className="pr-sub" style={{ marginTop: 0 }}>How it works</h3>
          <ol className="tick-list" style={{ marginBottom: 24 }}>
            {['You share your content plan or ideas.', 'We agree on location, formats and references.', 'We shoot it.', 'Optional: we edit and deliver the final videos.'].map((t) => (
              <li key={t}><span className="tick" aria-hidden="true"></span>{t}</li>
            ))}
          </ol>
          <h3 className="pr-sub">What we shoot</h3>
          <ul className="tick-list">
            {['Reels, Shorts and TikToks', 'Brand story videos', 'Product shoots', 'Talking-head and podcast setups'].map((t) => (
              <li key={t}><span className="tick" aria-hidden="true"></span>{t}</li>
            ))}
          </ul>
        </TextCard>
        <div style={{ height: 32 }} />
        <InfoBar
          name="Monthly"
          title="Shooting every month?"
          desc="Our Monthly Content Plans include a 2-hour shoot plus editing and design."
          price={<>from {PLANS_FROM}<sub>/mo</sub></>}
          action={<Link href="/pricing/creative#monthly-plans" className="btn-outline">See monthly plans</Link>}
        />
      </PricingSection>

      <div className="section-sep" />

      <PricingSection id="portfolio" heading="Recent shoot [[work]]">
        <PortfolioStrip id="video-strip" title="Reels, podcasts and brand clips" ariaLabel="Video shoot clips" videos={videos} />
      </PricingSection>

      <BtsSection />

      <div className="section-sep" />

      <PricingSection id="booking" heading="How booking [[works]]">
        <BookingSteps steps={STANDARD_STEPS} />
        <GoodToKnow lines={['payment', 'cancellation', 'rush', 'travel']} />
      </PricingSection>

      <div className="section-sep" />

      <PricingSection id="faq" heading="Video shoot [[questions]]">
        <PricingFaq items={faqs} />
      </PricingSection>

      <PricingCta />
    </>
  );
}
