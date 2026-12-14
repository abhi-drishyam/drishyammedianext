import './pricing.css';
import Link from 'next/link';
import type { Metadata } from 'next';
import HeroSection from '@/components/HeroSection';
import CtaStrip from '@/components/CtaStrip';
import AnnouncementBanner from '@/components/AnnouncementBanner';
import CalLink from '@/components/CalLink';
import TestimonialCard from '@/components/TestimonialCard';
import { testimonials } from '@/data/testimonials';
import { pageMetadata } from '@/lib/seo';
import ServiceSchema from '@/components/pricing/ServiceSchema';
import { getPackage, lowestPrice, type PackageId } from '@/data/pricing';
import PricingSection from '@/components/pricing/PricingSection';
import { OfferNote } from '@/components/pricing/NoteBox';
import BookingSteps, { GoodToKnow, STANDARD_STEPS } from '@/components/pricing/BookingSteps';
import PricingFaq, { type FaqItem } from '@/components/pricing/PricingFaq';
import OldHashRedirect from '@/components/pricing/OldHashRedirect';
import { gradText } from '@/components/pricing/gradText';
import HubCard, { type HubCardData } from '@/components/pricing/HubCard';

export const metadata: Metadata = pageMetadata({
  title: 'Pricing: Photo, Video, Editing & Websites in Tampa',
  description:
    'Clear prices for portraits, events, weddings, real estate, video shoots, editing, design, websites and SEO. Tampa-based team. Free 20-minute call.',
  path: '/pricing',
});

const from = (ids: PackageId[]) => lowestPrice(ids);

const OFFER_TAG = '25% off first booking';

const photoVideo: HubCardData[] = [
  {
    title: 'Portraits & Personal Shoots', price: from(['portrait-1h', 'portrait-2h', 'portrait-3h']), unit: 'per session',
    line: 'Headshots, seniors, graduation, couples and creator shoots.', href: '/pricing/portraits',
    image: '/image/shoot/model-7.webp', focus: 'center 25%', tags: [OFFER_TAG],
    facts: [{ icon: 'clock', text: '1, 2 or 3 hours' }, { icon: 'photo', text: 'Typically 40–100 edited photos' }],
  },
  {
    title: 'Events & Parties', price: from(['event-starter', 'event-growth', 'event-premium', 'event-photo-2h', 'event-photo-4h']), unit: 'per event',
    line: 'Birthdays, proms, graduation parties, corporate events and concerts.', href: '/pricing/events',
    image: '/image/shoot/event-1.webp', focus: 'center 30%', tags: [OFFER_TAG],
    facts: [{ icon: 'clock', text: '2, 4 or 8 hours of coverage' }, { icon: 'film', text: 'Photo only, or photo + video' }],
  },
  {
    title: 'Weddings', price: from(['wed-photo-4h', 'wed-photo-8h', 'wed-solo-4h', 'wed-solo-8h', 'wed-team-4h', 'wed-team-8h']), unit: 'per wedding',
    line: 'Ceremony to send-off, with one or two shooters.', href: '/pricing/weddings',
    image: '/image/shoot/model-1.webp', focus: 'center 25%', tags: ['Pay in 4 parts'],
    facts: [{ icon: 'clock', text: '4 or 8 hours of coverage' }, { icon: 'film', text: 'Photo only, or photo + film' }],
  },
  {
    title: 'Real Estate', price: from(['re-starter', 're-growth', 're-premium']), unit: 'per listing',
    line: 'Listing photos, walkthrough video, aerials and twilight edits.', href: '/pricing/real-estate',
    image: '/image/shoot/real-1.webp', tags: [OFFER_TAG],
    facts: [{ icon: 'bolt', text: 'Photos in 1 business day' }, { icon: 'photo', text: 'MLS-ready sizes' }],
  },
  {
    title: 'Hourly Video Shoots', price: getPackage('video-1h').price, unit: 'per hour',
    line: 'A camera operator and gear by the hour. You get the footage.', href: '/pricing/video-shoots',
    image: '/image/pricing/video-shoot-cover.webp', tags: [OFFER_TAG],
    facts: [{ icon: 'clock', text: '1, 2, 4 or 8 hours' }, { icon: 'film', text: 'Reels, podcasts, interviews' }],
  },
];

const creative: HubCardData[] = [
  {
    title: 'Graphic Design', price: from(['design-starter', 'design-growth', 'design-scale']), unit: 'per month',
    line: 'Social posts, ads, thumbnails and photo retouching.', href: '/pricing/creative#graphic-design',
    image: '/image/graphic/post-4.webp', focus: 'center 20%',
    facts: [{ icon: 'repeat', text: 'Unlimited requests' }, { icon: 'layers', text: '1 to 3 worked on at a time' }],
  },
  {
    title: 'Video Editing', price: from(['edit-starter', 'edit-growth', 'edit-scale']), unit: 'per month',
    line: 'Reels, YouTube, podcasts and ads, edited every month.', href: '/pricing/creative#video-editing',
    image: '/image/graphic/thumb-2.webp',
    facts: [{ icon: 'repeat', text: 'Unlimited requests' }, { icon: 'layers', text: '1 to 3 worked on at a time' }],
  },
  {
    title: 'Monthly Content Plans', price: from(['plan-creator', 'plan-business']), unit: 'per month',
    line: 'A monthly shoot plus editing and design in one plan.', href: '/pricing/creative#monthly-plans',
    image: '/image/pricing/content-plan-cover.webp', tags: ['Shoot included'],
    facts: [{ icon: 'pin', text: '2-hour Tampa Bay shoot each month' }, { icon: 'bolt', text: '24–48 business-hour turnaround' }],
  },
];

const web: HubCardData[] = [
  {
    title: 'Websites', price: from(['wp-single', 'wp-multi', 'wp-shop', 'cc-single', 'cc-multi', 'cc-shop']), unit: 'one-time',
    line: 'From one page to online stores.', href: '/pricing/website-seo#websites',
    image: '/image/homepage/website-1.webp', focus: 'top',
    facts: [{ icon: 'code', text: 'WordPress or custom-coded' }, { icon: 'layers', text: 'One page, 5–7 pages or a store' }],
  },
  {
    title: 'SEO', price: from(['seo-growth', 'seo-authority']), unit: 'per month',
    line: 'Monthly local SEO so Tampa customers can find you.', href: '/pricing/website-seo#seo',
    image: '/image/homepage/website-3.webp', focus: 'top',
    facts: [{ icon: 'search', text: 'Google Business Profile and Maps' }, { icon: 'repeat', text: 'Monthly SEO report' }],
  },
  {
    title: 'Website Care', price: getPackage('care-monthly').price, exact: true, unit: 'per month',
    line: 'Keep your site updated, backed up and secure.', href: '/pricing/website-seo#maintenance',
    image: '/image/homepage/website-4.webp', focus: 'top', tags: ['Flat monthly price'],
    facts: [{ icon: 'shield', text: 'Updates, backups and security' }, { icon: 'repeat', text: 'Small text and image edits' }],
  },
];

interface GroupHeadProps {
  num: string;
  title: string;
  sub: string;
  meta: string[];
}

function GroupHead({ num, title, sub, meta }: GroupHeadProps) {
  return (
    <div className="hub-group-head">
      <span className="hub-group-num grad-text" aria-hidden="true">{num}</span>
      <div className="hub-group-text">
        <h3>{title}</h3>
        <p>{sub}</p>
      </div>
      <ul className="hub-group-meta" aria-label={`${title} at a glance`}>
        {meta.map((m) => <li key={m}>{m}</li>)}
      </ul>
    </div>
  );
}

const faqs: FaqItem[] = [
  { q: 'Can you build a custom package?', a: "Yes. If nothing here fits, tell us what you need on a free call and we'll send a written quote." },
  { q: 'Do you work outside Tampa?', a: "We're based in Tampa and cover the Tampa Bay area. Travel within 25 miles of Tampa is included. Further locations are quoted. Editing, design, websites and SEO are done remotely for clients anywhere." },
  { q: 'How does the 25% first-booking discount work?', a: "New clients get 25% off their first one-time shoot or package: portraits, events, real estate or hourly video shoots. It doesn't apply to weddings, monthly plans or websites, and it can't be combined with other offers." },
  { q: 'How do I pay?', a: 'Zelle is preferred. We also take cash and cards. Most projects are 50% to book and 50% before delivery. Weddings are paid in four parts.' },
  {
    q: 'Is my booking amount refundable?',
    a: 'Yes, if you cancel at least one month before your date and give a reason. See our Refund Policy for details.',
    rich: <>Yes, if you cancel at least one month before your date and give a reason. See our <Link href="/refund-policy">Refund Policy</Link> for details.</>,
  },
  { q: 'How will I receive my files?', a: 'Through a Google Drive link. We keep a backup for 30 days after delivery.' },
];

const proofQuotes = testimonials.slice(0, 3);

export default function PricingHubPage() {
  return (
    <>
      <ServiceSchema name="Photography, Video, Design and Website Services" description={metadata.description as string} path="/pricing" pages={["portraits","events","weddings","real-estate","video-shoots","creative","web"]} />
      <OldHashRedirect />
      <AnnouncementBanner generic heroOffset />
      <HeroSection
        badge="Pricing · Tampa Bay"
        heading={gradText('Clear [[Pricing]]')}
        description="Clear prices for photo, video, editing and websites. Tampa-based, globally proven."
        ariaLabel="Pricing overview"
        categories={[
          { href: '#photo-video', label: 'Photo & Video' },
          { href: '#creative', label: 'Creative' },
          { href: '#web', label: 'Web' },
          { href: '#booking', label: 'How booking works' },
          { href: '#faq', label: 'FAQ' },
        ]}
      />

      <PricingSection id="services" heading="What do you [[need]]?" intro="Pick a service to see full packages, what's included and FAQs.">
        <div className="pr-group hub-group" id="photo-video">
          <GroupHead num="01" title="Photo & Video" sub="One-time shoots in Tampa Bay. Travel within 25 miles is included." meta={['One-time', 'On location']} />
          <ul className="hub-grid">
            {photoVideo.map((c) => <HubCard key={c.title} c={c} />)}
            <li className="hub-card hub-card--help">
              <div className="hub-help-icon" aria-hidden="true">?</div>
              <h4 className="hub-card-title">Not sure which one?</h4>
              <p className="hub-card-line">Tell us what you&apos;re planning and we&apos;ll recommend a package on a free 20-minute call.</p>
              <CalLink className="btn-solid">Book a free call</CalLink>
            </li>
          </ul>
        </div>

        <div className="pr-group hub-group" id="creative">
          <GroupHead num="02" title="Creative" sub="Editing and design every month, done remotely for clients anywhere." meta={['Monthly', 'Remote']} />
          <ul className="hub-grid">
            {creative.map((c) => <HubCard key={c.title} c={c} />)}
          </ul>
        </div>

        <div className="pr-group hub-group" id="web">
          <GroupHead num="03" title="Web" sub="Websites built once, plus monthly SEO and care to keep them working." meta={['One-time + monthly', 'Remote']} />
          <ul className="hub-grid">
            {web.map((c) => <HubCard key={c.title} c={c} />)}
          </ul>
        </div>

        <OfferNote />
      </PricingSection>

      <div className="section-sep" />

      <PricingSection id="booking" heading="How booking [[works]]">
        <BookingSteps steps={STANDARD_STEPS} />
        <GoodToKnow lines={['payment', 'cancellation', 'rush', 'travel', 'revisions', 'monthly']} />
      </PricingSection>

      <div className="section-sep" />

      <PricingSection id="proof" heading="Work clients come [[back]] for">
        <ul className="pr-stats">
          <li className="pr-stat"><span className="pr-stat-num grad-text">500+</span><span className="pr-stat-label">Shoots</span></li>
          <li className="pr-stat"><span className="pr-stat-num grad-text">50+</span><span className="pr-stat-label">Clients</span></li>
          <li className="pr-stat"><span className="pr-stat-num grad-text">4.9★</span><span className="pr-stat-label">Average rating</span></li>
          <li className="pr-stat"><span className="pr-stat-num grad-text">95%</span><span className="pr-stat-label">Client retention</span></li>
        </ul>
        <div className="pr-quotes">
          {proofQuotes.map((t) => (
            <TestimonialCard key={t.id} quote={t.quote} initials={t.initials} name={t.name} role={t.role} avatarGradient={t.gradient} />
          ))}
        </div>
      </PricingSection>

      <div className="section-sep" />

      <PricingSection id="faq" heading="Pricing [[questions]]">
        <PricingFaq items={faqs} />
      </PricingSection>

      <CtaStrip
        heading={gradText('Not sure which option [[fits]]?')}
        subheading="Book a free 20-minute call and we'll point you to the right one. No pressure, no obligation."
        primaryBtn={{ href: 'https://cal.com/drishyam/discovery-call', label: 'Book a free 20-min call' }}
        secondaryBtn={{ href: '/contact', label: 'Send us a message' }}
        primaryAsCal
      />
    </>
  );
}
