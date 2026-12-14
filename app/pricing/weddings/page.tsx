import '../pricing.css';
import Link from 'next/link';
import type { Metadata } from 'next';
import HeroSection from '@/components/HeroSection';
import { pageMetadata } from '@/lib/seo';
import ServiceSchema from '@/components/pricing/ServiceSchema';
import { formatPrice, getPackage, lowestPrice, type PackageId } from '@/data/pricing';
import PricingSection from '@/components/pricing/PricingSection';
import PriceCard from '@/components/pricing/PriceCard';
import CompareTable from '@/components/pricing/CompareTable';
import TextCard from '@/components/pricing/TextCard';
import BookingSteps, { GoodToKnow } from '@/components/pricing/BookingSteps';
import PricingFaq, { type FaqItem } from '@/components/pricing/PricingFaq';
import PricingCta from '@/components/pricing/PricingCta';
import PortfolioStrip from '@/components/pricing/PortfolioStrip';
import { gradText } from '@/components/pricing/gradText';

const price = (id: PackageId) => formatPrice(getPackage(id).price);
const FROM = formatPrice(lowestPrice(['wed-photo-4h', 'wed-photo-8h', 'wed-solo-4h', 'wed-solo-8h', 'wed-team-4h', 'wed-team-8h']));

export const metadata: Metadata = pageMetadata({
  title: 'Wedding Photography & Videography Prices in Tampa',
  description: `Tampa wedding photo and film packages from ${FROM}. Photo only, solo photo + film, or a two-person team. 4 or 8 hours, everything edited.`,
  path: '/pricing/weddings',
});

const groups: { id: string; title: string; sub: string; four: PackageId; eight: PackageId }[] = [
  { id: 'photo-only', title: 'Photo Only', sub: '1 photographer', four: 'wed-photo-4h', eight: 'wed-photo-8h' },
  { id: 'solo', title: 'Photo + Film Solo', sub: '1 person shooting both photo and video', four: 'wed-solo-4h', eight: 'wed-solo-8h' },
  { id: 'team', title: 'Photo + Film Team', sub: '1 photographer + 1 videographer', four: 'wed-team-4h', eight: 'wed-team-8h' },
];

const faqs: FaqItem[] = [
  { q: "What's the difference between Solo and Team?", a: 'Solo is one person switching between photo and video. Team is a dedicated photographer and a dedicated videographer, so both are covered at every moment, from two angles.' },
  { q: 'How many photos will we get?', a: 'Usually about 200–400 edited photos, depending on the length of the day and the number of guests.' },
  { q: 'Do you shoot multi-day weddings?', a: "Yes. We've covered South Asian weddings with several events. Tell us the schedule and we'll quote each day." },
  { q: 'When do we get everything?', a: 'Edited photos in 7–10 days and films in 3–4 weeks, through Google Drive.' },
  { q: 'How do we book our date?', a: 'Pay 20% to hold the date. The rest follows the four-part plan above.' },
  {
    q: 'What if we have to cancel?',
    a: 'If you cancel at least one month before the wedding and give a reason, your booking amount is refunded. See our Refund Policy.',
    rich: <>If you cancel at least one month before the wedding and give a reason, your booking amount is refunded. See our <Link href="/refund-policy">Refund Policy</Link>.</>,
  },
  { q: 'Does the first-booking discount apply?', a: "No. Wedding packages are already priced as packages, so the 25% offer doesn't apply." },
];

// Placeholder images until real wedding photos are added: replace the files in public/image/wedding/.
const images = [1, 2, 3, 4, 5, 6].map((n) => ({
  src: `/image/wedding/placeholder-${n}.svg`,
  alt: `Wedding photo ${n} placeholder`,
  label: '',
}));

export default function WeddingsPricingPage() {
  return (
    <>
      <ServiceSchema name="Wedding Photography and Videography" description={metadata.description as string} path="/pricing/weddings" pages={["weddings"]} />
      <HeroSection
        badge="Weddings · Tampa Bay"
        heading={gradText('Wedding [[Packages]]')}
        description="Photo only, or photo and film. One shooter or a two-person team. 4 or 8 hours of coverage, and everything is edited."
        ariaLabel="Wedding pricing overview"
        categories={[
          { href: '#photo-only', label: 'Photo Only' },
          { href: '#solo', label: 'Photo + Film Solo' },
          { href: '#team', label: 'Photo + Film Team' },
          { href: '#compare', label: 'Compare' },
          { href: '#payment', label: 'Payment plan' },
          { href: '#faq', label: 'FAQ' },
        ]}
      />

      <PricingSection id="packages" heading="Choose your [[coverage]]" intro="Choose how many people you want and how long. Every package is fully edited.">
        {groups.map((g) => (
          <div className="pr-group" id={g.id} key={g.id}>
            <h3>{g.title}</h3>
            <p className="pr-group-sub">{g.sub}</p>
            <div className="shoot-cards">
              <PriceCard id={g.four} variant="glow" label={g.title} title="4 Hours" period="one-time" hideBadge headingLevel={4} />
              <PriceCard id={g.eight} variant="glow" label={g.title} title="8 Hours" period="one-time" hideBadge headingLevel={4} />
            </div>
          </div>
        ))}
        <p className="wd-footnote pr-line">Need extra hours or a second day (mehndi, sangeet, reception)? We&apos;ll quote it.</p>
      </PricingSection>

      <div className="section-sep" />

      <PricingSection id="compare" heading="Compare [[packages]]">
        <CompareTable
          label="Wedding packages compared"
          columns={groups.map((g) => ({
            name: g.title,
            priceText: `from ${price(g.four)}`,
            bookName: `Wedding: ${g.title}`,
            bookPrice: `from ${price(g.four)}`,
          }))}
          rows={[
            { label: 'People on the day', cells: ['1 photographer', '1 person, photo + video', 'Photographer + videographer'] },
            { label: '4 hours', cells: groups.map((g) => price(g.four)) },
            { label: '8 hours', cells: groups.map((g) => price(g.eight)) },
            { label: 'Edited photos', cells: [<span key="p" style={{ fontSize: '12px', color: 'rgba(255,255,255,0.7)' }}><span aria-hidden="true">✓</span><span className="sr-only">Included</span> (about 200–400)</span>, true, true] },
            { label: 'All raw photo files', cells: [true, true, true] },
            { label: 'Instagram-ready carousel set', cells: [true, true, true] },
            { label: 'Highlight film', cells: [false, true, true] },
            { label: 'Full wedding film', cells: [false, true, true] },
            { label: 'Social media reel', cells: [false, true, true] },
            { label: 'Photo and video covered at every moment', cells: [false, false, true] },
          ]}
        />
      </PricingSection>

      <div className="section-sep" />

      <PricingSection id="payment" heading="A payment plan that follows your [[wedding]]">
        <BookingSteps
          steps={[
            { title: '20%', text: 'to book your date' },
            { title: '30%', text: 'as your date gets close' },
            { title: '30%', text: 'after the wedding' },
            { title: '20%', text: 'on delivery' },
          ]}
        />
        <p className="wd-footnote pr-line" style={{ marginTop: 24 }}>Zelle preferred. Cash and cards accepted.</p>
      </PricingSection>

      <div className="section-sep" />

      <PricingSection id="delivery" heading="Delivery and [[add-ons]]">
        <TextCard title="Delivery" ticks={['Edited photos 7–10 days after the wedding', 'Wedding films 3–4 weeks after the wedding', 'Delivered through Google Drive']}>
          <h4>Add-ons</h4>
          <ul className="pr-plain-list">
            <li><strong>Extra hours</strong> or <strong>multi-day events</strong> (mehndi, sangeet, reception): quoted</li>
            <li><strong>Aerial footage:</strong> by a licensed FAA Part 107 partner, quoted separately</li>
            <li><strong>Rush delivery:</strong> a rush fee applies to editing</li>
          </ul>
        </TextCard>
      </PricingSection>

      <div className="section-sep" />

      <PricingSection id="portfolio" heading="Recent wedding [[work]]">
        <PortfolioStrip id="wedding-strip" title="Weddings" ariaLabel="Wedding photos" images={images} />
      </PricingSection>

      <div className="section-sep" />

      <PricingSection id="booking" heading="Good to [[know]]">
        <GoodToKnow lines={['cancellation', 'travel']} />
      </PricingSection>

      <div className="section-sep" />

      <PricingSection id="faq" heading="Wedding [[questions]]">
        <PricingFaq items={faqs} />
      </PricingSection>

      <PricingCta />
    </>
  );
}
