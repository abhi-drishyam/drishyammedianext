import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.drishyammedia.com';
  // Fixed date: update it when a page's content really changes.
  const staticDate = new Date('2026-12-13');
  // Phase 7 pricing pages (fixed date, update when prices change).
  const pricingDate = new Date('2026-12-13');

  const staticPages: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified: staticDate,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/about`,
      lastModified: staticDate,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified: staticDate,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/reviews`,
      lastModified: staticDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: staticDate,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    // Pricing pages
    {
      url: `${baseUrl}/pricing`,
      lastModified: pricingDate,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/pricing/portraits`,
      lastModified: pricingDate,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/pricing/events`,
      lastModified: pricingDate,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/pricing/weddings`,
      lastModified: pricingDate,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/pricing/real-estate`,
      lastModified: pricingDate,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/pricing/video-shoots`,
      lastModified: pricingDate,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/pricing/creative`,
      lastModified: pricingDate,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/pricing/website-seo`,
      lastModified: pricingDate,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    // Portfolio pages
    {
      url: `${baseUrl}/portfolio/video`,
      lastModified: staticDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/portfolio/graphic`,
      lastModified: staticDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/portfolio/web`,
      lastModified: staticDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/portfolio/shoot`,
      lastModified: staticDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    // Locations
    {
      url: `${baseUrl}/locations/tampa`,
      lastModified: staticDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
  ];

  const blogPosts = [
    { slug: 'the-only-copywriting-framework', date: '2024-03-18' },
    { slug: 'why-my-ads-print-money', date: '2024-07-04' },
    { slug: 'create-1000-ads-meta-andromeda', date: '2024-11-22' },
    { slug: '24-marketing-lessons', date: '2025-02-09' },
    { slug: 'email-marketing-is-not-about-yes', date: '2025-06-14' },
    { slug: 'killer-video-ad-scripts', date: '2025-09-03' },
    { slug: 'landing-page-not-converting', date: '2025-12-11' },
  ];

  const blogPages: MetadataRoute.Sitemap = blogPosts.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: 'yearly',
    priority: 0.6,
  }));

  return [...staticPages, ...blogPages];
}
