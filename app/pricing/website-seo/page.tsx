import '../pricing.css';
import Link from 'next/link';
import type { Metadata } from 'next';
import HeroSection from '@/components/HeroSection';
import { pageMetadata } from '@/lib/seo';
import ServiceSchema from '@/components/pricing/ServiceSchema';
import { formatPrice, getPackage, lowestPrice } from '@/data/pricing';
import PricingSection from '@/components/pricing/PricingSection';
import PriceCard from '@/components/pricing/PriceCard';
import CompareTable from '@/components/pricing/CompareTable';
import InfoBar from '@/components/pricing/InfoBar';
import { GoodToKnow } from '@/components/pricing/BookingSteps';
import PricingFaq, { type FaqItem } from '@/components/pricing/PricingFaq';
import PricingCta from '@/components/pricing/PricingCta';
import { BookButton } from '@/components/pricing/BookPopup';
import { SaleOriginal, PriceText } from '@/components/pricing/SalePrice';
import { gradText } from '@/components/pricing/gradText';

const care = getPackage('care-monthly');

export const metadata: Metadata = pageMetadata({
  title: 'Website Design & SEO Prices in Tampa',
  description: `WordPress websites from ${formatPrice(lowestPrice(['wp-single', 'wp-multi', 'wp-shop']))}, custom-coded sites from ${formatPrice(lowestPrice(['cc-single', 'cc-multi', 'cc-shop']))}, website care at ${formatPrice(care.price)}/month and local SEO from ${formatPrice(lowestPrice(['seo-growth', 'seo-authority']))}/month. Clear prices, no hidden fees.`,
  path: '/pricing/website-seo',
});

const faqs: FaqItem[] = [
  { q: 'WordPress or custom-coded: which should I choose?', a: "WordPress is faster to launch and easy to edit yourself. Custom-coded sites load faster and suit custom features. We'll recommend one on a free call." },
  { q: 'How long does a website take?', a: 'Usually 1–2 weeks for a single page and 3–6 weeks for multi-page and online stores, once we have your content.' },
  { q: 'Do I own my website?', a: "Yes. Once it's paid in full, the site and its content are yours." },
  { q: 'Are domain and hosting included?', a: 'You pay for your domain and hosting directly, so they stay in your name. We set everything up and connect it.' },
  { q: 'How long until SEO shows results?', a: 'Local SEO usually takes 3–6 months to show clear results. We report progress every month and never promise a #1 ranking.' },
  { q: 'Is there a first-booking discount?', a: 'No. Websites and SEO plans are excluded from the 25% offer.' },
];

export default function WebsiteSeoPricingPage() {
  return (
    <>
      <ServiceSchema name="Website Design and Local SEO" description={metadata.description as string} path="/pricing/website-seo" pages={["web"]} />
      <HeroSection
        badge="Monthly retainers & one-time project packages"
        heading={gradText('Websites & [[SEO]]')}
        description="WordPress and custom-coded websites built to load fast, plus monthly local SEO so customers can find you."
        ariaLabel="Website and SEO pricing overview"
        categories={[
          { href: '#websites', label: 'WordPress' },
          { href: '#custom', label: 'Custom-Coded' },
          { href: '#maintenance', label: 'Website Care' },
          { href: '#seo', label: 'SEO' },
          { href: '#faq', label: 'FAQ' },
        ]}
      />

      <PricingSection id="websites" heading="WordPress [[Websites]]" intro="Faster launch. Easy to update yourself.">
        <div className="webdev-grid">
          <PriceCard id="wp-single" label="Package" equipmentLine />
          <PriceCard id="wp-multi" label="Package" equipmentLine />
          <PriceCard id="wp-shop" label="Package" equipmentLine />
        </div>
      </PricingSection>

      <div className="section-sep" />

      <PricingSection id="custom" heading="Custom-Coded [[Websites]]" intro="Built from scratch for speed, growth and custom features.">
        <div className="webdev-grid">
          <PriceCard id="cc-single" label="Package" equipmentLine />
          <PriceCard id="cc-multi" label="Package" equipmentLine />
          <PriceCard id="cc-shop" label="Package" equipmentLine />
        </div>
        <div className="wd-footnotes">
          <h3 className="wd-footnote" style={{ fontSize: 14, fontWeight: 800, color: '#fff' }}>Both website types include</h3>
          <div className="wd-footnote"><span className="icon green" aria-hidden="true">✔</span><span className="sr-only">Included: </span>2 months of post-launch maintenance</div>
          <div className="wd-footnote"><span className="icon green" aria-hidden="true">✔</span><span className="sr-only">Included: </span>Setting the site up on your hosting and connecting your domain</div>
          <div className="wd-footnote"><span className="icon red" aria-hidden="true">✖</span><span className="sr-only">Not included: </span>Domain name and hosting plan are paid by you. We&apos;ll recommend options.</div>
          <div className="wd-footnote"><span className="icon red" aria-hidden="true">✖</span><span className="sr-only">Not included: </span>Payment gateway setup on Single and Multi-Page sites is billed separately. It&apos;s included in E-commerce.</div>
        </div>
      </PricingSection>

      <div className="section-sep" />

      <PricingSection id="maintenance" heading="Website [[Care]]">
        <InfoBar
          name="Ongoing plan"
          title={care.name}
          desc={care.inclusions[0]}
          sale={<SaleOriginal pkg={care} />}
          price={<PriceText pkg={care} suffix={<sub>/mo</sub>} />}
          period="cancel with 30 days' notice"
          action={<BookButton name={care.name} price={`${formatPrice(care.price)}/mo`} />}
        />
      </PricingSection>

      <div className="section-sep" />

      <PricingSection id="seo" heading="Local SEO: Monthly [[Plans]]" intro="Built for local visibility: more calls, more directions and more customers from Google.">
        <CompareTable
          variant="seo"
          label="SEO plans compared"
          ids={['seo-growth', 'seo-authority']}
          rows={[
            { label: 'On-page SEO', cells: ['Up to 10 pages', 'Up to 25 pages'] },
            { label: 'Keyword research', cells: [true, true] },
            { label: 'Technical SEO', cells: ['Basic', 'Advanced'] },
            { label: 'Google Business Profile optimization', cells: [true, true] },
            { label: 'Google Maps visibility', cells: [true, true] },
            { label: 'Content optimization', cells: [false, true] },
            { label: 'Link strategy', cells: [false, true] },
            { label: 'Competitor tracking', cells: [false, true] },
            { label: 'Monthly SEO report', cells: [true, true] },
          ]}
        />
        <div className="seo-note">
          Every month you get a report on tasks completed, pages optimized and changes in visibility. Cancel with 30 days&apos; notice. SEO takes months to show results; we don&apos;t promise rankings.
        </div>
      </PricingSection>

      <div className="section-sep" />

      <PricingSection id="portfolio" heading="Our web [[work]]">
        <InfoBar
          name="Portfolio"
          title="See websites we've built"
          desc="Browse the sites in our web portfolio."
          action={<Link href="/portfolio/web" className="btn-outline">See websites we&apos;ve built</Link>}
        />
      </PricingSection>

      <div className="section-sep" />

      <PricingSection id="booking" heading="Good to [[know]]">
        <GoodToKnow lines={['payment', 'cancellation', 'monthly']} />
      </PricingSection>

      <div className="section-sep" />

      <PricingSection id="faq" heading="Website & SEO [[questions]]">
        <PricingFaq items={faqs} />
      </PricingSection>

      <PricingCta />
    </>
  );
}
