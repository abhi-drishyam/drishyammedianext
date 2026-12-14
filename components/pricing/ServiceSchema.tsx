import { packages, type PricingPage } from '@/data/pricing';
import { ORG_ID, SITE_URL } from '@/lib/seo';

interface Props {
  name: string;
  description: string;
  /** Path beginning with "/", e.g. "/pricing/portraits". */
  path: string;
  /** Which data/pricing.ts pages supply the offers (the hub passes all). */
  pages: PricingPage[];
  serviceType?: string;
}

/** Service JSON-LD (PRICING_SPEC Part 4.5). Offers come from data/pricing.ts; no ratings. */
export default function ServiceSchema({ name, description, path, pages, serviceType }: Props) {
  const url = `${SITE_URL}${path}`;
  const offers = packages
    .filter((p) => pages.includes(p.page))
    .map((p) => ({
      '@type': 'Offer',
      name: p.name,
      price: p.price.toFixed(2),
      priceCurrency: 'USD',
      url,
      ...(p.unit === 'per month'
        ? {
            priceSpecification: {
              '@type': 'UnitPriceSpecification',
              price: p.price.toFixed(2),
              priceCurrency: 'USD',
              unitCode: 'MON',
            },
          }
        : {}),
    }));
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    name,
    description,
    url,
    serviceType: serviceType ?? name,
    provider: { '@id': ORG_ID },
    // Shoots happen in Tampa Bay; editing, design and web work is remote (PRICING_SPEC 3.1 FAQ).
    ...(pages.some((p) => p !== 'creative' && p !== 'web')
      ? { areaServed: { '@type': 'City', name: 'Tampa' } }
      : {}),
    offers,
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
    />
  );
}
