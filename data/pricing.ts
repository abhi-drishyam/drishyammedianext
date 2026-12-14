// Single source of truth for every price on the site (docs/PRICING_SPEC.md 2.1).
// How to change a price or run a sale: see docs/PRICING_GUIDE.md.

export type PricingPage =
  | 'portraits'
  | 'events'
  | 'weddings'
  | 'real-estate'
  | 'video-shoots'
  | 'creative'
  | 'web';

export interface PricingPackage {
  id: string;
  page: PricingPage;
  name: string;
  /** Price in US dollars. */
  price: number;
  /** e.g. "one-time", "per listing", "per month", "1 hour". */
  unit: string;
  /** Hours of shooting/coverage, for shoot packages only. Used by the $100/hour check. */
  hours?: number;
  inclusions: readonly string[];
  badge?: string;
  /** 25% first-booking discount allowed (portraits, events, real estate, video shoots only). */
  firstBookingEligible: boolean;
  /** Sale display (PRICING_SPEC 2.3). Leave empty unless a sale is running. */
  originalPrice?: number;
  saleLabel?: string;
}


export const packages = [
  // Portraits
  { id: 'portrait-1h', page: 'portraits', name: '1-Hour Session', price: 250, unit: 'one-time', hours: 1, firstBookingEligible: true, originalPrice: undefined, saleLabel: '',
    inclusions: ['Up to 1 hour of shooting', 'Typically 40–50 edited photos', 'Best for headshots, senior portraits and quick personal shoots'] },
  { id: 'portrait-2h', page: 'portraits', name: '2-Hour Session', price: 400, unit: 'one-time', hours: 2, badge: 'Most booked', firstBookingEligible: true, originalPrice: undefined, saleLabel: '',
    inclusions: ['Up to 2 hours of shooting', 'Typically 60–80 edited photos', 'Best for personal branding, couples and creators'] },
  { id: 'portrait-3h', page: 'portraits', name: '3-Hour Session', price: 500, unit: 'one-time', hours: 3, firstBookingEligible: true, originalPrice: undefined, saleLabel: '',
    inclusions: ['Up to 3 hours of shooting', 'Typically 80–100 edited photos', 'Best for portfolios, graduation groups and content days'] },

  // Events
  { id: 'event-starter', page: 'events', name: 'Starter', price: 549, unit: 'one-time', hours: 2, firstBookingEligible: true, originalPrice: undefined, saleLabel: '',
    inclusions: ['Up to 2 hours of coverage', 'Edited event photos', 'Highlight video', 'Best for birthdays, small parties and short events'] },
  { id: 'event-growth', page: 'events', name: 'Growth', price: 999, unit: 'one-time', hours: 4, badge: 'Most booked', firstBookingEligible: true, originalPrice: undefined, saleLabel: '',
    inclusions: ['Up to 4 hours of coverage', 'Edited event photos', 'Highlight video', '3 short social media cutdowns (Reels, TikTok)', 'Best for proms, graduation parties and corporate events'] },
  { id: 'event-premium', page: 'events', name: 'Premium', price: 1799, unit: 'one-time', hours: 8, firstBookingEligible: true, originalPrice: undefined, saleLabel: '',
    inclusions: ['Up to 8 hours of coverage', 'Edited event photos', 'Highlight video plus a full event recap film', 'Social media videos', 'Best for full-day events, conferences and concerts'] },
  { id: 'event-photo-2h', page: 'events', name: 'Photo Only, 2 Hours', price: 399, unit: 'one-time', hours: 2, firstBookingEligible: true, originalPrice: undefined, saleLabel: '',
    inclusions: ['Up to 2 hours of coverage', 'Edited event photos', 'Best for birthdays and small parties'] },
  { id: 'event-photo-4h', page: 'events', name: 'Photo Only, 4 Hours', price: 699, unit: 'one-time', hours: 4, firstBookingEligible: true, originalPrice: undefined, saleLabel: '',
    inclusions: ['Up to 4 hours of coverage', 'Edited event photos', 'Best for proms, graduation parties and corporate events'] },

  // Weddings (not eligible for the 25%)
  { id: 'wed-photo-4h', page: 'weddings', name: 'Photo Only, 4 Hours', price: 800, unit: 'one-time', hours: 4, firstBookingEligible: false, originalPrice: undefined, saleLabel: '',
    inclusions: ['Up to 4 hours of coverage', 'About 200–400 edited photos', 'All raw files included', 'Instagram-ready carousel set', 'Best for ceremonies and smaller weddings'] },
  { id: 'wed-photo-8h', page: 'weddings', name: 'Photo Only, 8 Hours', price: 1500, unit: 'one-time', hours: 8, firstBookingEligible: false, originalPrice: undefined, saleLabel: '',
    inclusions: ['Up to 8 hours of coverage', 'About 200–400 edited photos', 'All raw files included', 'Instagram-ready carousel set', 'Best for the full day, from getting ready to the send-off'] },
  { id: 'wed-solo-4h', page: 'weddings', name: 'Photo + Film Solo, 4 Hours', price: 1500, unit: 'one-time', hours: 4, firstBookingEligible: false, originalPrice: undefined, saleLabel: '',
    inclusions: ['Up to 4 hours of coverage', 'Edited photos', 'All raw photo files included', 'Instagram-ready carousel set', 'Highlight film', 'Full wedding film', 'Social media reel'] },
  { id: 'wed-solo-8h', page: 'weddings', name: 'Photo + Film Solo, 8 Hours', price: 2500, unit: 'one-time', hours: 8, firstBookingEligible: false, originalPrice: undefined, saleLabel: '',
    inclusions: ['Up to 8 hours of coverage', 'Edited photos', 'All raw photo files included', 'Instagram-ready carousel set', 'Highlight film', 'Full wedding film', 'Social media reel'] },
  { id: 'wed-team-4h', page: 'weddings', name: 'Photo + Film Team, 4 Hours', price: 2500, unit: 'one-time', hours: 4, firstBookingEligible: false, originalPrice: undefined, saleLabel: '',
    inclusions: ['Up to 4 hours of coverage', 'Edited photos', 'All raw photo files included', 'Instagram-ready carousel set', 'Highlight film', 'Full wedding film', 'Social media reel', 'Both photo and video covered at every moment'] },
  { id: 'wed-team-8h', page: 'weddings', name: 'Photo + Film Team, 8 Hours', price: 3500, unit: 'one-time', hours: 8, firstBookingEligible: false, originalPrice: undefined, saleLabel: '',
    inclusions: ['Up to 8 hours of coverage', 'Edited photos', 'All raw photo files included', 'Instagram-ready carousel set', 'Highlight film', 'Full wedding film', 'Social media reel', 'Both photo and video covered at every moment'] },

  // Real estate (per listing; no fixed hours)
  { id: 're-starter', page: 'real-estate', name: 'Starter: Photos', price: 279, unit: 'per listing', firstBookingEligible: true, originalPrice: undefined, saleLabel: '',
    inclusions: ['25–40 edited photos', 'Interior and exterior', 'MLS-ready sizes', 'Delivered in 1 business day'] },
  { id: 're-growth', page: 'real-estate', name: 'Growth: Photos + Video', price: 549, unit: 'per listing', badge: 'Most booked', firstBookingEligible: true, originalPrice: undefined, saleLabel: '',
    inclusions: ['Everything in Starter', 'Walkthrough video', '1 vertical reel for social media', 'Video delivered in 2–3 business days'] },
  { id: 're-premium', page: 'real-estate', name: 'Premium: Full Listing', price: 849, unit: 'per listing', firstBookingEligible: true, originalPrice: undefined, saleLabel: '',
    inclusions: ['Everything in Growth', 'Aerial photos and video by a licensed FAA Part 107 partner', 'Day-to-dusk (twilight) edits', 'Virtual staging of up to 6 rooms'] },

  // Hourly video shoots
  { id: 'video-1h', page: 'video-shoots', name: 'Quick', price: 175, unit: '1 hour', hours: 1, firstBookingEligible: true, originalPrice: undefined, saleLabel: '',
    inclusions: ['Short shoots, talking-head clips or quick product content'] },
  { id: 'video-2h', page: 'video-shoots', name: 'Standard', price: 325, unit: '2 hours', hours: 2, badge: 'Most booked', firstBookingEligible: true, originalPrice: undefined, saleLabel: '',
    inclusions: ['Small shoots, a batch of reels or a podcast episode'] },
  { id: 'video-4h', page: 'video-shoots', name: 'Half-Day', price: 600, unit: '4 hours', hours: 4, firstBookingEligible: true, originalPrice: undefined, saleLabel: '',
    inclusions: ['Content days, interviews and brand shoots'] },
  { id: 'video-8h', page: 'video-shoots', name: 'Full-Day', price: 1100, unit: '8 hours', hours: 8, firstBookingEligible: true, originalPrice: undefined, saleLabel: '',
    inclusions: ['Full production days and multi-location shoots'] },

  // Creative: monthly content plans
  { id: 'plan-creator', page: 'creative', name: 'Creator Plan', price: 999, unit: 'per month', badge: 'For creators', firstBookingEligible: false, originalPrice: undefined, saleLabel: '',
    inclusions: [
      '2-hour shoot each month (Tampa Bay)',
      '1 video editing request and 1 design request at a time',
      'Unlimited requests; unlimited revisions within scope',
      'Short-form videos (Reels, Shorts, TikTok)',
      'Long-form videos (YouTube, podcasts)',
      'Motion graphics and animation',
      'Thumbnails and social graphics',
      'Basic photo cleanup and retouching',
      'Formatted for each platform',
      '24–48 business-hour turnaround per task',
      'Priority queue',
    ] },
  { id: 'plan-business', page: 'creative', name: 'Business Plan', price: 1399, unit: 'per month', badge: 'For businesses', firstBookingEligible: false, originalPrice: undefined, saleLabel: '',
    inclusions: [
      '2-hour shoot each month (Tampa Bay)',
      '1 video editing request and 1 design request at a time',
      'Unlimited requests; unlimited revisions within scope',
      'Social videos, ads and promos',
      'Motion graphics and animation',
      'Social posts, banners and marketing graphics',
      'Photo retouching',
      'Monthly local SEO',
      'Google Business Profile optimization',
      'Google Maps visibility work',
      'Monthly SEO report',
      '24–48 business-hour turnaround per task',
      'Priority queue',
    ] },

  // Creative: video editing (rows of the comparison table live on the page)
  { id: 'edit-starter', page: 'creative', name: 'Starter', price: 699, unit: 'per month', firstBookingEligible: false, originalPrice: undefined, saleLabel: '', inclusions: ['1 active request'] },
  { id: 'edit-growth', page: 'creative', name: 'Growth', price: 999, unit: 'per month', badge: 'Most booked', firstBookingEligible: false, originalPrice: undefined, saleLabel: '', inclusions: ['2 active requests'] },
  { id: 'edit-scale', page: 'creative', name: 'Scale', price: 1449, unit: 'per month', firstBookingEligible: false, originalPrice: undefined, saleLabel: '', inclusions: ['3 active requests'] },

  // Creative: graphic design
  { id: 'design-starter', page: 'creative', name: 'Starter', price: 399, unit: 'per month', firstBookingEligible: false, originalPrice: undefined, saleLabel: '', inclusions: ['1 active request'] },
  { id: 'design-growth', page: 'creative', name: 'Growth', price: 599, unit: 'per month', badge: 'Most booked', firstBookingEligible: false, originalPrice: undefined, saleLabel: '', inclusions: ['2 active requests'] },
  { id: 'design-scale', page: 'creative', name: 'Scale', price: 799, unit: 'per month', firstBookingEligible: false, originalPrice: undefined, saleLabel: '', inclusions: ['3 active requests'] },

  // Web: WordPress
  { id: 'wp-single', page: 'web', name: 'Single Page Website', price: 699, unit: 'one-time', firstBookingEligible: false, originalPrice: undefined, saleLabel: '',
    inclusions: ['One-page site. Theme customization. Mobile-friendly.'] },
  { id: 'wp-multi', page: 'web', name: 'Multi-Page Website', price: 1199, unit: '5–7 pages · one-time', firstBookingEligible: false, originalPrice: undefined, saleLabel: '',
    inclusions: ['Custom page layouts. Mobile-friendly. Basic on-page SEO.'] },
  { id: 'wp-shop', page: 'web', name: 'E-commerce Website', price: 2900, unit: 'one-time', firstBookingEligible: false, originalPrice: undefined, saleLabel: '',
    inclusions: ['WooCommerce store setup. Checkout and payment gateway setup. Mobile-friendly.'] },

  // Web: custom-coded
  { id: 'cc-single', page: 'web', name: 'Single Page Website', price: 999, unit: 'one-time', firstBookingEligible: false, originalPrice: undefined, saleLabel: '',
    inclusions: ['Custom-coded one-page site. Fast loading.'] },
  { id: 'cc-multi', page: 'web', name: 'Multi-Page Website', price: 1899, unit: '5–7 pages · one-time', firstBookingEligible: false, originalPrice: undefined, saleLabel: '',
    inclusions: ['5–7 pages. Custom layout and responsive structure. Basic on-page SEO.'] },
  { id: 'cc-shop', page: 'web', name: 'E-commerce Website', price: 4500, unit: 'one-time', firstBookingEligible: false, originalPrice: undefined, saleLabel: '',
    inclusions: ['Custom online store. Checkout and payment gateway setup. Built to grow with your catalog.'] },

  // Web: care and SEO
  { id: 'care-monthly', page: 'web', name: 'Monthly Care', price: 229, unit: 'per month', firstBookingEligible: false, originalPrice: undefined, saleLabel: '',
    inclusions: ['Updates, backups, security monitoring, bug fixes and small text and image edits.'] },
  { id: 'seo-growth', page: 'web', name: 'SEO Growth', price: 749, unit: 'per month', firstBookingEligible: false, originalPrice: undefined, saleLabel: '', inclusions: [] },
  { id: 'seo-authority', page: 'web', name: 'SEO Authority', price: 1299, unit: 'per month', firstBookingEligible: false, originalPrice: undefined, saleLabel: '', inclusions: [] },
] as const satisfies readonly PricingPackage[];

export type PackageId = (typeof packages)[number]['id'];

export function getPackage(id: PackageId): PricingPackage {
  const found = packages.find((p) => p.id === id);
  if (!found) throw new Error(`Unknown pricing package: ${id}`);
  return found;
}

/** 1250 → "$1,250" */
export function formatPrice(amount: number): string {
  return `$${amount.toLocaleString('en-US')}`;
}

/** Lowest price among the given package ids. */
export function lowestPrice(ids: PackageId[]): number {
  return Math.min(...ids.map((id) => getPackage(id).price));
}

// ---- Business rules (PRICING_SPEC 2.2) ----

export const FIRST_BOOKING_DISCOUNT = 0.25;
export const MIN_HOURLY_RATE = 100;

/**
 * Returns a warning for every first-booking-eligible package that has `hours`
 * and falls under $100/hour after the 25% discount. Empty array = all good.
 * Run by scripts/check-pricing.mjs before every build (npm run check:pricing).
 */
export function hourlyFloorViolations(list: readonly PricingPackage[] = packages): string[] {
  return list
    .filter((p) => p.firstBookingEligible && p.hours)
    .map((p) => ({ p, rate: (p.price * (1 - FIRST_BOOKING_DISCOUNT)) / p.hours! }))
    .filter(({ rate }) => rate < MIN_HOURLY_RATE)
    .map(({ p, rate }) => `${p.id}: ${formatPrice(p.price)} for ${p.hours}h is $${rate.toFixed(2)}/hour after 25% off (minimum $${MIN_HOURLY_RATE}).`);
}
