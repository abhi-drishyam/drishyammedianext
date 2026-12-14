import '../pricing.css';
import Link from 'next/link';
import HeroSection from '@/components/HeroSection';
import CalButton from '@/components/CalButton';
import AnnouncementBanner from '@/components/AnnouncementBanner';
import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { formatPrice, getPackage, lowestPrice, type PackageId } from '@/data/pricing';
import { SaleOriginal, PriceText } from '@/components/pricing/SalePrice';
import MonthlyPlans from '@/components/pricing/MonthlyPlans';

const featuredStyle = { borderColor: 'rgba(155,47,255,0.25)', background: 'rgba(155,47,255,0.06)' };

// GRID-3 card, read from data/pricing.ts
function WdCard({ id, label, featured = false, cal = false }: { id: PackageId; label: string; featured?: boolean; cal?: boolean }) {
  const p = getPackage(id);
  return (
    <div className="wd-card" style={featured ? featuredStyle : undefined}>
      <div className="wd-package">{label}</div>
      <div className="wd-name">{p.name}</div>
      <SaleOriginal pkg={p} style={{fontSize:'16px',marginTop:'8px'}} />
      <div className="wd-price grad-text"><PriceText pkg={p} /></div>
      <div className="wd-period">{p.hours ? `up to ${p.hours} hour${p.hours > 1 ? 's' : ''} · ` : ''}{p.unit}</div>
      <div className="wd-divider"></div>
      <ul className="tick-list" style={{flex:1,marginBottom:'24px'}}>
        {p.inclusions.map((item) => <li key={item}><span className="tick"></span>{item}</li>)}
      </ul>
      {cal
        ? <CalButton variant={featured ? 'solid' : 'outline'} />
        : <Link href="/contact" className={featured ? 'btn-solid' : 'btn-outline'}>Book Now</Link>}
    </div>
  );
}

// GLOW card (shoot-card), read from data/pricing.ts
function ShootCard({ id, duration }: { id: PackageId; duration: string }) {
  const p = getPackage(id);
  return (
    <div className="shoot-card">
      <div className="shoot-card-inner">
        <div className="shoot-label">Package</div>
        <div className="shoot-name">{p.name}</div>
        <div className="shoot-duration">{duration}</div>
        <SaleOriginal pkg={p} style={{fontSize:'16px',marginTop:'4px'}} />
        <div className="shoot-price grad-text"><PriceText pkg={p} /></div>
        <div className="shoot-price-note">footage only · one-time</div>
        <div className="shoot-divider" aria-hidden="true"></div>
        <div className="shoot-equipment">{p.inclusions[0]}</div>
      </div>
    </div>
  );
}

export const metadata: Metadata = pageMetadata({
  title: 'Photography & Videography Pricing — Shoots for Creators & Businesses',
  description:
    `Photo and video prices in Tampa: portrait sessions from ${formatPrice(lowestPrice(['portrait-1h', 'portrait-2h', 'portrait-3h']))}, events from ${formatPrice(lowestPrice(['event-starter', 'event-growth', 'event-premium']))}, real estate from ${formatPrice(lowestPrice(['re-starter', 're-growth', 're-premium']))} and hourly video shoots from ${formatPrice(lowestPrice(['video-1h', 'video-2h', 'video-4h', 'video-8h']))}.`,
  path: '/pricing/photography-videography',
});

export default function PhotographyVideographyPricingPage() {
  return (
    <>
      <AnnouncementBanner />
      <HeroSection
        badge="Project packages & Hourly Price"
        heading={<>Photo/Video <span className="grad-text">Pricing</span></>}
        description={<>Professional shoots. Structured delivery. Predictable quality.<br />Photo &amp; video shoots — bundled or à la carte.</>}
        ariaLabel="Photography and videography pricing overview"
        categories={[
          { href: '#photoshoots', label: 'Photoshoots' },
          { href: '#events', label: 'Events' },
          { href: '#real-estate', label: 'Real Estate' },
          { href: '#photo-video-shoots', label: 'Video Shoots' },
          { href: '#social-content', label: 'Social Media Content' },
          { href: '#special', label: 'Monthly Plans' },
        ]}
      />

      {/* PHOTOSHOOTS */}
      <section className="svc-section" id="photoshoots" aria-label="Photography session packages">
        <div className="svc-header">
          <h2>Photo<span className="grad-text">shoots</span></h2>
          <p>Clean, professional photography for individuals, creators, and businesses.</p>
        </div>

        <div className="webdev-grid">
          <WdCard id="portrait-1h" label="Session" />
          <WdCard id="portrait-2h" label="Session" featured />
          <WdCard id="portrait-3h" label="Session" />
        </div>

        <div className="shoot-delivery-note" style={{maxWidth:'960px'}}>
          <strong>Book your shoot or get a custom quote.</strong>
        </div>
      </section>

      <div className="section-sep" />

      <div className="section-sep" />

      {/* EVENT COVERAGE */}
      <section className="svc-section" id="events" aria-label="Event coverage pricing">
        <div className="svc-header">
          <h2>Event <span className="grad-text">Coverage</span></h2>
          <p>Edited photos plus a highlight video. Video length is agreed with you on the call.</p>
        </div>

        <div className="webdev-grid">
          <WdCard id="event-starter" label="Package" cal />
          <WdCard id="event-growth" label="Package" featured cal />
          <WdCard id="event-premium" label="Package" cal />
        </div>
      </section>

      <div className="section-sep" />

      <div className="section-sep" />

      {/* REAL ESTATE SERVICES */}
      <section className="svc-section" id="real-estate" aria-label="Real estate services pricing">
        <div className="svc-header">
          <h2>Real Estate <span className="grad-text">Services</span></h2>
          <p>Photos in 1 business day. Video in 2–3 business days.</p>
        </div>

        <div className="webdev-grid">
          <WdCard id="re-starter" label="Package" cal />
          <WdCard id="re-growth" label="Package" featured cal />
          <WdCard id="re-premium" label="Package" cal />
        </div>
      </section>

      <div className="section-sep" />

      <div className="section-sep" />

      {/* PHOTO / VIDEO SHOOTS */}
      <section className="svc-section" id="photo-video-shoots" aria-label="Hourly video shoot packages">
        <div className="svc-header">
          <h2>Hourly Video <span className="grad-text">Shoots</span></h2>
          <p>A camera operator and pro gear by the hour. You get all the footage. Add editing if you need it.</p>
        </div>

        <div className="shoot-cards">
          <ShootCard id="video-1h" duration="1 Hour" />
          <ShootCard id="video-2h" duration="2 Hours" />
          <ShootCard id="video-4h" duration="4 Hours" />
          <ShootCard id="video-8h" duration="8 Hours" />
        </div>

        <div className="shoot-delivery-note">
          <strong>Gear included:</strong> Sony 10-bit 4K camera, gimbal, tripod, pro mic.<br />
          <strong>Delivery:</strong> all footage shared through Google Drive.<br />
          <strong>Add-ons quoted separately:</strong> editing, extra camera, aerial footage by a licensed partner, rush delivery (rush fee on editing).
        </div>
      </section>

      <div className="section-sep" />

      {/* SOCIAL MEDIA CONTENT PRODUCTION */}
      <section className="svc-section" id="social-content" aria-label="Social media content production">
        <div className="svc-header">
          <h2>Social Media Content <span className="grad-text">Production</span></h2>
          <p>Built for brands that already know what they want to create.</p>
        </div>

        <div className="unlimited-wrap">
          <div className="unlimited-card">
            <p style={{fontSize:'13.5px',fontWeight:500,color:'rgba(255,255,255,0.55)',lineHeight:'1.7',marginBottom:'28px'}}>
              We don&apos;t sell random shoots. We work with businesses and creators who have a clear content direction or strategy.
            </p>

            <div className="sp-section-title">How it works</div>
            <ul className="tick-list" style={{marginBottom:'28px'}}>
              <li><span className="tick"></span>You plan your content (or share your ideas with us)</li>
              <li><span className="tick"></span>We align on shoot requirements (location, formats, references)</li>
              <li><span className="tick"></span>We execute the shoot professionally</li>
              <li><span className="tick"></span>Optional: we handle editing and final delivery</li>
            </ul>

            <div className="sp-section-title">What we shoot</div>
            <ul className="tick-list" style={{marginBottom:'28px'}}>
              <li><span className="tick"></span>Reels / short-form videos</li>
              <li><span className="tick"></span>Brand storytelling content</li>
              <li><span className="tick"></span>Product shoots</li>
              <li><span className="tick"></span>Talking-head / podcast setups</li>
            </ul>

            <div className="sp-section-title">Optional add-ons</div>
            <ul className="tick-list" style={{marginBottom:'36px'}}>
              <li><span className="tick"></span>Full video editing</li>
              <li><span className="tick"></span>Content batching (multiple videos in one shoot)</li>
              <li><span className="tick"></span>Ongoing monthly content production</li>
            </ul>

            <Link href="/contact" className="btn-solid">Have a content plan? Let&apos;s shoot it.</Link>
          </div>
        </div>
      </section>

      <div className="section-sep" />

      {/* SPECIAL PACKAGES */}
      <section className="svc-section" id="special" aria-label="Monthly content plans">
        <div className="svc-header">
          <h2>Monthly Content <span className="grad-text">Plans</span></h2>
          <p>A shoot, editing and design in one monthly price.</p>
        </div>

        <MonthlyPlans />
      </section>
    </>
  );
}
