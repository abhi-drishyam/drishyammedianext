import '../pricing.css';
import HeroSection from '@/components/HeroSection';
import CalButton from '@/components/CalButton';
import AnnouncementBanner from '@/components/AnnouncementBanner';
import type { Metadata } from 'next';
import { pageMetadata } from '@/lib/seo';
import { formatPrice, getPackage, lowestPrice, type PackageId } from '@/data/pricing';
import { SaleOriginal, PriceText } from '@/components/pricing/SalePrice';

export const metadata: Metadata = pageMetadata({
  title: 'Website Design & SEO Prices in Tampa',
  description:
    `WordPress websites from ${formatPrice(lowestPrice(['wp-single', 'wp-multi', 'wp-shop']))}, custom-coded sites from ${formatPrice(lowestPrice(['cc-single', 'cc-multi', 'cc-shop']))}, website care at ${formatPrice(getPackage('care-monthly').price)}/month and local SEO from ${formatPrice(lowestPrice(['seo-growth', 'seo-authority']))}/month. Clear prices, no hidden fees.`,
  path: '/pricing/website-seo',
});

// Helper SVG components
const SeoCheck = ({ pink = false }) => (
  <div className="seo-cell">
    <div className={`pt-check${pink ? ' pink' : ''}`}>
      <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
        <path d="M2 5l2.5 2.5L8 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </div>
  </div>
);

const SeoCross = () => (
  <div className="seo-cell">
    <div className="pt-cross">
      <svg width="8" height="8" viewBox="0 0 8 8" fill="none" aria-hidden="true">
        <path d="M1.5 1.5l5 5M6.5 1.5l-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    </div>
  </div>
);

const featuredStyle = { borderColor: 'rgba(155,47,255,0.25)', background: 'rgba(155,47,255,0.06)' };

// GRID-3 website card, read from data/pricing.ts
function WebCard({ id, featured = false }: { id: PackageId; featured?: boolean }) {
  const p = getPackage(id);
  return (
    <div className="wd-card" style={featured ? featuredStyle : undefined}>
      <div className="wd-package">Package</div>
      <div className="wd-name">{p.name}</div>
      <SaleOriginal pkg={p} style={{fontSize:'16px',marginTop:'8px'}} />
      <div className="wd-price grad-text"><PriceText pkg={p} /></div>
      <div className="wd-period">{p.unit}</div>
      <div className="wd-divider"></div>
      <div className="wd-desc">{p.inclusions[0]}</div>
      <CalButton variant={featured ? 'solid' : 'outline'} />
    </div>
  );
}

// COMPARE-2 plan card
function SeoPlan({ id, featured = false }: { id: PackageId; featured?: boolean }) {
  const p = getPackage(id);
  return (
    <div className={`seo-plan-card${featured ? ' featured' : ''}`}>
      <div className="seo-plan-name">{p.name}</div>
      <SaleOriginal pkg={p} />
      <div className="seo-plan-price grad-text"><PriceText pkg={p} /></div>
      <div className="seo-plan-period">{p.unit}</div>
    </div>
  );
}

export default function WebsiteSeoPricingPage() {
  const care = getPackage('care-monthly');
  return (
    <>
      <AnnouncementBanner />
      <HeroSection
        badge="Monthly retainers & one-time project packages"
        heading={<>Website &amp; SEO <span className="grad-text">Pricing</span></>}
        description={<>Local SEO, WordPress &amp; custom-coded websites — built to perform.<br />Transparent pricing. No hidden fees.</>}
        ariaLabel="Website and SEO pricing overview"
        categories={[
          { href: '#website-wp', label: 'WordPress Dev' },
          { href: '#website-custom', label: 'Custom Dev' },
          { href: '#website-maintenance', label: 'Maintenance' },
          { href: '#seo', label: 'SEO' },
        ]}
      />

      {/* WEBSITE DEV — WORDPRESS */}
      <section className="svc-section" id="website-wp" aria-label="WordPress website development">
        <div className="svc-header">
          <h2>Website Development — <span className="grad-text">WordPress</span></h2>
          <p>Faster launch. Easier updates. Clean UI.</p>
        </div>

        <div className="webdev-grid">
          <WebCard id="wp-single" />
          <WebCard id="wp-multi" featured />
          <WebCard id="wp-shop" />
        </div>
      </section>

      <div className="section-sep" />

      {/* WEBSITE DEV — CUSTOM CODE */}
      <section className="svc-section" id="website-custom" aria-label="Custom code website development">
        <div className="svc-header">
          <h2>Website Development — <span className="grad-text">Custom Code</span></h2>
          <p>Built for performance, scalability &amp; custom UX.</p>
        </div>

        <div className="webdev-grid">
          <WebCard id="cc-single" />
          <WebCard id="cc-multi" featured />
          <WebCard id="cc-shop" />
        </div>

        <div className="wd-footnotes" style={{position:'relative',zIndex:1,maxWidth:'960px',margin:'24px auto 0'}}>
          <div className="wd-footnote"><strong>Both website types include:</strong></div>
          <div className="wd-footnote"><span className="icon green">✔</span> 2 months of post-launch maintenance</div>
          <div className="wd-footnote"><span className="icon green">✔</span> Setting the site up on your hosting and connecting your domain</div>
          <div className="wd-footnote"><span className="icon red">✖</span> Domain name and hosting plan are paid by you. We&apos;ll recommend options.</div>
          <div className="wd-footnote"><span className="icon red">✖</span> Payment gateway setup on Single and Multi-Page sites is billed separately. It&apos;s included in E-commerce.</div>
        </div>
      </section>

      <div className="section-sep" />

      {/* WEBSITE MAINTENANCE */}
      <section className="svc-section" id="website-maintenance" aria-label="Website maintenance">
        <div className="svc-header">
          <h2>Website Maintenance <span className="grad-text">(Post-Launch)</span></h2>
          <p>Keep your site fast, secure, and always up to date.</p>
        </div>

        <div className="maint-wrap">
          <div className="maint-card">
            <div className="maint-info">
              <div className="maint-name">Ongoing plan</div>
              <div className="maint-title">{care.name}</div>
              <div className="maint-desc">{care.inclusions[0]}</div>
            </div>
            <div className="maint-price-col">
              <SaleOriginal pkg={care} />
              <div className="maint-price grad-text"><PriceText pkg={care} suffix={<sub>/mo</sub>} /></div>
              <div className="maint-period">cancel with 30 days&apos; notice</div>
              <br />
              <CalButton variant="outline" style={{marginTop:'16px'}} />
            </div>
          </div>
        </div>
      </section>

      <div className="section-sep" />

      {/* SEO */}
      <section className="svc-section" id="seo" aria-label="SEO retainer plans">
        <div className="svc-header">
          <h2>SEO — <span className="grad-text">Monthly Retainers</span></h2>
          <p>Built for local visibility, not vanity metrics.</p>
        </div>

        <div className="seo-table-wrap">
          <div className="seo-header">
            <div></div>
            <SeoPlan id="seo-growth" />
            <SeoPlan id="seo-authority" featured />
          </div>

          <div style={{display:'flex',flexDirection:'column',gap:'2px'}}>
            <div className="seo-row">
              <div className="seo-label">On-page SEO</div>
              <div className="seo-cell sub">Up to 10 pages</div>
              <div className="seo-cell sub">Up to 25 pages</div>
            </div>
            <div className="seo-row">
              <div className="seo-label">Keyword research</div>
              <SeoCheck />
              <SeoCheck pink />
            </div>
            <div className="seo-row">
              <div className="seo-label">Technical SEO</div>
              <div className="seo-cell sub">Basic</div>
              <div className="seo-cell sub">Advanced</div>
            </div>
            <div className="seo-row">
              <div className="seo-label">Google Business Profile optimization</div>
              <SeoCheck />
              <SeoCheck pink />
            </div>
            <div className="seo-row">
              <div className="seo-label">Google Maps visibility</div>
              <SeoCheck />
              <SeoCheck pink />
            </div>
            <div className="seo-row">
              <div className="seo-label">Content optimization</div>
              <SeoCross />
              <SeoCheck pink />
            </div>
            <div className="seo-row">
              <div className="seo-label">Link strategy</div>
              <SeoCross />
              <SeoCheck pink />
            </div>
            <div className="seo-row">
              <div className="seo-label">Competitor tracking</div>
              <SeoCross />
              <SeoCheck pink />
            </div>
            <div className="seo-row">
              <div className="seo-label">Monthly SEO report</div>
              <SeoCheck />
              <SeoCheck pink />
            </div>
          </div>

          <div className="seo-cta-row">
            <div></div>
            <div style={{display:'flex',justifyContent:'center'}}><CalButton variant="outline" /></div>
            <div style={{display:'flex',justifyContent:'center'}}><CalButton variant="solid" /></div>
          </div>
        </div>

        <div className="seo-note">
          Every month you get a report on tasks completed, pages optimized and changes in visibility. Cancel with 30 days&apos; notice. SEO takes months to show results; we don&apos;t promise rankings.
        </div>
      </section>
    </>
  );
}
