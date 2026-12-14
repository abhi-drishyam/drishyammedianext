import '../pricing.css';
import HeroSection from '@/components/HeroSection';
import AnnouncementBanner from '@/components/AnnouncementBanner';
import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { formatPrice, lowestPrice } from '@/data/pricing';
import MonthlyPlans from '@/components/pricing/MonthlyPlans';
import CompareTable from '@/components/pricing/CompareTable';

export const metadata: Metadata = pageMetadata({
  title: 'Video Editing & Graphic Design Monthly Plans',
  description:
    `Monthly video editing from ${formatPrice(lowestPrice(['edit-starter', 'edit-growth', 'edit-scale']))}, graphic design from ${formatPrice(lowestPrice(['design-starter', 'design-growth', 'design-scale']))}, or a full content plan with a monthly Tampa shoot from ${formatPrice(lowestPrice(['plan-creator', 'plan-business']))}. Unlimited requests, one at a time.`,
  path: '/pricing/creative',
});

const Y = true;
const PRIORITY = [
  <span key="s" className="pt-priority std">Standard</span>,
  <span key="h" className="pt-priority high">High</span>,
  <span key="t" className="pt-priority top">Top</span>,
];
const NOTICE = ["30 days' notice", "30 days' notice", "30 days' notice"];

export default function CreativePricingPage() {
  return (
    <>
      <AnnouncementBanner />
      <HeroSection
        badge="Monthly plans"
        heading={<>Editing Services <span className="grad-text">Pricing</span></>}
        description={<>Unlimited requests. Structured delivery. Predictable quality.<br />Video editing, graphic design and monthly content plans.</>}
        ariaLabel="Creative services pricing overview"
        categories={[
          { href: '#special', label: 'Monthly Content Plans' },
          { href: '#video-editing', label: 'Video Editing' },
          { href: '#graphic-design', label: 'Graphic Design' },
          { href: '#unlimited-clarity', label: 'Unlimited Clarity' },
        ]}
      />

      {/* SPECIAL PACKAGES */}
      <section className="svc-section" id="special" aria-label="Monthly content plans">
        <div className="svc-header">
          <h2>Monthly Content <span className="grad-text">Plans</span></h2>
          <p>A shoot, editing and design in one monthly price.</p>
        </div>

        <MonthlyPlans />
      </section>

      <div className="section-sep" />

      {/* VIDEO EDITING */}
      <section className="svc-section" id="video-editing" aria-label="Video Editing plans">
        <div className="svc-header">
          <h2>Video Editing: Monthly <span className="grad-text">Plans</span></h2>
          <p>Unlimited requests. Clear turnaround. Consistent quality.</p>
        </div>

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
      </section>

      <div className="section-sep" />

      {/* GRAPHIC DESIGN + PHOTO EDITING */}
      <section className="svc-section" id="graphic-design" aria-label="Graphic Design plans">
        <div className="svc-header">
          <h2>Graphic Design + Photo Editing: Monthly <span className="grad-text">Plans</span></h2>
          <p>Clean, on-brand design every month.</p>
        </div>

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
      </section>

      <div className="section-sep" />

      {/* CLARITY ON UNLIMITED */}
      <section className="svc-section" id="unlimited-clarity" aria-label="Unlimited requests clarity">
        <div className="svc-header">
          <h2>Clarity on <span className="grad-text">&ldquo;Unlimited Requests&rdquo;</span></h2>
          <p>No fine print — just honest expectations.</p>
        </div>

        <div className="unlimited-wrap">
          <div className="unlimited-card">
            <div className="unlimited-title">What &ldquo;unlimited&rdquo; really means</div>
            <ul className="tick-list" style={{marginBottom:'24px'}}>
              <li><span className="tick"></span>Send as many requests as you like. They wait in your queue.</li>
              <li><span className="tick"></span>We work on 1, 2 or 3 active requests at a time, depending on your plan.</li>
              <li><span className="tick"></span>Turnaround applies to each active request.</li>
              <li><span className="tick"></span>Revisions are unlimited within the original request&apos;s scope.</li>
              <li><span className="tick"></span>Motion graphics and animation are included.</li>
            </ul>
            <ul className="cross-list">
              <li>3D, heavy VFX and film-level production</li>
              <li>Source files, unless agreed in writing</li>
              <li>Abuse of &ldquo;unlimited&rdquo;: very high volume may slow the queue (fair use)</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
