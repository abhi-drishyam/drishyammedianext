import type { NextConfig } from "next";
import { hourlyFloorViolations } from "./data/pricing";

// $100/hour floor check (docs/PRICING_SPEC.md 2.2): runs on every build and dev start.
const pricingWarnings = hourlyFloorViolations();
if (pricingWarnings.length > 0) {
  console.warn("\n⚠ PRICING WARNING: these first-booking packages fall under $100/hour after 25% off:");
  for (const w of pricingWarnings) console.warn("  - " + w);
  console.warn("  Fix the price or hours in data/pricing.ts (see docs/PRICING_GUIDE.md).\n");
}

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'drishyammedia.com' }],
        destination: 'https://www.drishyammedia.com/:path*',
        permanent: true,
      },
      {
        source: '/pricing/photography-videography',
        destination: '/pricing',
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
