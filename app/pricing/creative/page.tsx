import '../pricing.css';
import type { Metadata } from 'next';
import HeroSection from '@/components/HeroSection';
import { pageMetadata } from '@/lib/seo';
import ServiceSchema from '@/components/pricing/ServiceSchema';
import { formatPrice, lowestPrice } from '@/data/pricing';
import PricingSection from '@/components/pricing/PricingSection';
import MonthlyPlans from '@/components/pricing/MonthlyPlans';
import CompareTable from '@/components/pricing/CompareTable';
import TextCard from '@/components/pricing/TextCard';
import PortfolioStrip from '@/components/pricing/PortfolioStrip';
import { GoodToKnow } from '@/components/pricing/BookingSteps';
import PricingFaq, { type FaqItem } from '@/components/pricing/PricingFaq';
import PricingCta from '@/components/pricing/PricingCta';
import { gradText } from '@/components/pricing/gradText';

const EDIT_FROM = formatPrice(lowestPrice(['edit-starter', 'edit-growth', 'edit-scale']));
const DESIGN_FROM = formatPrice(lowestPrice(['design-starter', 'design-growth', 'design-scale']));
const PLANS_FROM = formatPrice(lowestPrice(['plan-creator', 'plan-business']));

export const metadata: Metadata = pageMetadata({
  title: 'Video Editing & Graphic Design Monthly Plans',
  description: `Monthly video editing from ${EDIT_FROM}, graphic design from ${DESIGN_FROM}, or a full content plan with a monthly Tampa shoot from ${PLANS_FROM}. Unlimited requests, one at a time.`,
  path: '/pricing/creative',
});

const Y = true;
const PRIORITY = [
  <span key="s" className="pt-priority std">Standard</span>,
  <span key="h" className="pt-priority high">High</span>,
  <span key="t" className="pt-priority top">Top</span>,
];
const NOTICE = ["30 days' notice", "30 days' notice", "30 days' notice"];

const faqs: FaqItem[] = [
  { q: 'What does "unlimited requests" mean?', a: 'You can send as many requests as you want. We work on 1, 2 or 3 at a time, depending on your plan, and move to the next one as each is finished.' },
  { q: 'How many revisions do I get?', a: 'Unlimited revisions within the scope of the original request. A new idea or a big change counts as a new request.' },
  { q: 'Do the plans include motion graphics and animation?', a: 'Yes. Motion graphics and animation are included. 3D, heavy VFX and film-level production are not.' },
  { q: 'Who does the editing and design?', a: "Our own team of editors and designers in India and Canada, led from Tampa. Work isn't handed to random freelancers." },
  { q: 'How do I send requests?', a: 'When you join, we walk you through it step by step: how to send requests, share files and track progress. Just get in touch to start.' },
  { q: 'Can I pause or cancel?', a: "Yes, with 30 days' notice." },
  { q: 'Is the monthly shoot included in every plan?', a: "Only in the Creator and Business Content Plans: 2 hours a month in Tampa Bay. Editing-only and design-only plans don't include a shoot." },
];

const images = [
  { src: '/image/graphic/post-10.webp', alt: 'Services social post designed by Drishyam Media', label: '' },
  { src: '/image/graphic/post-11.webp', alt: 'GAIA brand social post', label: '' },
  { src: '/image/graphic/post-13.webp', alt: 'Booked to Speak social post', label: '' },
  { src: '/image/graphic/post-15.webp', alt: 'Open house listing graphic', label: '' },
  { src: '/image/graphic/post-16.webp', alt: 'Fashion editorial post', label: '' },
  { src: '/image/graphic/post-17.webp', alt: 'Skincare campaign post', label: '' },
];

export default function CreativePricingPage() {
  return (
    <>
      <ServiceSchema name="Video Editing, Graphic Design and Monthly Content Plans" description={metadata.description as string} path="/pricing/creative" pages={["creative"]} />
      <HeroSection
        badge="Monthly plans"
        heading={gradText('Editing, Design & [[Content Plans]]')}
        description="Send unlimited requests. We work through them in order, with clear turnaround times."
        ariaLabel="Monthly plans pricing overview"
        categories={[
          { href: '#monthly-plans', label: 'Monthly Content Plans' },
          { href: '#video-editing', label: 'Video Editing' },
          { href: '#graphic-design', label: 'Graphic Design' },
          { href: '#unlimited', label: 'How "unlimited" works' },
          { href: '#faq', label: 'FAQ' },
        ]}
      />

      <PricingSection id="monthly-plans" heading="Monthly Content [[Plans]]" intro="A shoot, editing and design in one monthly price.">
        <MonthlyPlans />
      </PricingSection>

      <div className="section-sep" />

      <PricingSection id="video-editing" heading="Video Editing: Monthly [[Plans]]" intro="Unlimited requests. Clear turnaround. Consistent quality.">
        <CompareTable
          label="Video editing plans compared"
          ids={['edit-starter', 'edit-growth', 'edit-scale']}
          rows={[
            { label: 'Unlimited requests', cells: [Y, Y, Y] },
            { label: 'Unlimited revisions within scope', cells: [Y, Y, Y] },
            { label: 'Short-form edits (Reels, Shorts)', cells: [Y, Y, Y] },
            { label: 'Long-form edits (YouTube, podcasts)', cells: [Y, Y, Y] },
            { label: 'Motion graphics and animation', cells: [Y, Y, Y] },
            { label: 'Ads, promos, social content', cells: [Y, Y, Y] },
            { label: 'Formatted for each platform', cells: [Y, Y, Y] },
            { label: 'Queue priority', cells: PRIORITY },
            { label: 'Turnaround per task', cells: ['3–4 business days', '24–48 business hours', '24–48 business hours'] },
            { label: 'Cancel or pause', cells: NOTICE },
          ]}
        />
        <div className="pt-note">
          <strong>Turnaround:</strong> depends on length and complexity: footage quality, style, pacing and effects.
        </div>
      </PricingSection>

      <div className="section-sep" />

      <PricingSection id="graphic-design" heading="Graphic Design + Photo Editing: Monthly [[Plans]]" intro="Clean, on-brand design every month.">
        <CompareTable
          label="Graphic design plans compared"
          ids={['design-starter', 'design-growth', 'design-scale']}
          rows={[
            { label: 'Unlimited design requests', cells: [Y, Y, Y] },
            { label: 'Unlimited revisions within scope', cells: [Y, Y, Y] },
            { label: 'Social media posts and carousels', cells: [Y, Y, Y] },
            { label: 'Ads, banners, thumbnails', cells: [Y, Y, Y] },
            { label: 'Photo retouching and cleanup', cells: [Y, Y, Y] },
            { label: 'Brand consistency support', cells: [Y, Y, Y] },
            { label: 'Queue priority', cells: PRIORITY },
            { label: 'Turnaround per task', cells: ['2–3 business days', '24–48 business hours', '24–48 business hours'] },
            { label: 'Cancel or pause', cells: NOTICE },
          ]}
        />
      </PricingSection>

      <div className="section-sep" />

      <PricingSection id="unlimited" heading='How "unlimited" [[works]]' intro="No fine print. Here's exactly what you get.">
        <TextCard
          ticks={[
            'Send as many requests as you like. They wait in your queue.',
            'We work on 1, 2 or 3 active requests at a time, depending on your plan.',
            'Turnaround applies to each active request.',
            "Revisions are unlimited within the original request's scope.",
            'Motion graphics and animation are included.',
          ]}
          crossTitle="Not included"
          crosses={[
            '3D, heavy VFX and film-level production',
            'Source files, unless agreed in writing',
            'Abuse of "unlimited": very high volume may slow the queue (fair use)',
          ]}
        />
      </PricingSection>

      <div className="section-sep" />

      <PricingSection id="portfolio" heading="Recent design [[work]]">
        <PortfolioStrip id="design-strip" title="Editing and design samples" ariaLabel="Design samples" images={images} />
      </PricingSection>

      <div className="section-sep" />

      <PricingSection id="booking" heading="Good to [[know]]">
        <GoodToKnow lines={['payment', 'monthly']} />
      </PricingSection>

      <div className="section-sep" />

      <PricingSection id="faq" heading="Plan [[questions]]">
        <PricingFaq items={faqs} />
      </PricingSection>

      <PricingCta />
    </>
  );
}
