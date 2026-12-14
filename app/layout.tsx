import type { Metadata } from 'next';
import { Manrope, Poppins } from 'next/font/google';
import Script from 'next/script';
import { SITE_URL, ORG_ID } from '@/lib/seo';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-manrope',
  weight: ['400', '500', '600', '700', '800'],
  display: 'swap',
});

const poppins = Poppins({
  subsets: ['latin'],
  variable: '--font-poppins',
  weight: ['700', '800', '900'],
  display: 'swap',
});

// The one Organization schema for the whole site. Other schemas point to it by ORG_ID.
// Facts come from docs/SITE_FACTS.md only.
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": ORG_ID,
  "name": "Drishyam Media",
  "url": `${SITE_URL}/`,
  "logo": `${SITE_URL}/icons/icon-512x512.png`,
  "image": `${SITE_URL}/icons/icon-512x512.png`,
  "description": "Drishyam Media is a Tampa-based creative production and marketing agency: photo, video, events, weddings, real estate, podcasts, video editing, motion graphics, graphic design, social media marketing, websites and SEO.",
  "email": "contact@drishyammedia.com",
  "telephone": "+1-813-965-7606",
  "foundingDate": "2023",
  "founder": {
    "@type": "Person",
    "@id": `${SITE_URL}/#founder`,
    "name": "Abhishek Nagar",
    "jobTitle": "Founder & CEO"
  },
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Tampa",
    "addressRegion": "FL",
    "addressCountry": "US"
  },
  "areaServed": { "@type": "Place", "name": "Tampa Bay, Florida" },
  "openingHoursSpecification": {
    "@type": "OpeningHoursSpecification",
    "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    "opens": "10:00",
    "closes": "20:00"
  },
  "contactPoint": {
    "@type": "ContactPoint",
    "telephone": "+1-813-965-7606",
    "email": "contact@drishyammedia.com",
    "contactType": "customer service"
  },
  "sameAs": [
    "https://www.instagram.com/studio.drishyam",
    "https://www.threads.com/@studio.drishyam",
    "https://x.com/studiodrishyam",
    "https://www.linkedin.com/company/112590176/",
    "https://www.facebook.com/profile.php?id=61575372652532"
  ],
  "knowsAbout": [
    "Photography",
    "Video Production",
    "Event Coverage",
    "Wedding Photography and Video",
    "Real Estate Photography and Video",
    "Podcast Production",
    "Video Editing",
    "Motion Graphics and Animation",
    "Graphic Design",
    "Social Media Marketing",
    "Website Development",
    "SEO"
  ]
};

export const metadata: Metadata = {
  metadataBase: new URL('https://www.drishyammedia.com'),
  title: {
    default: 'Drishyam Media — Creative Marketing Agency | Video, Design & Web',
    template: '%s | Drishyam Media',
  },
  description:
    'Drishyam Media is a creative marketing agency specializing in video production, graphic design, web development, and brand growth strategy for creators and businesses worldwide.',
  authors: [{ name: 'Drishyam Media', url: 'https://www.drishyammedia.com' }],
  creator: 'Drishyam Media',
  publisher: 'Drishyam Media',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: [
      { url: '/icons/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/icons/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [{ url: '/icons/icon-192x192.png' }],
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: 'Drishyam Media',
    title: 'Drishyam Media — Creative Marketing Agency | Video, Design & Web',
    description:
      'Supercharge your brand with viral signature clips. Video production, graphic design, web development, and growth strategy for creators and businesses.',
    images: [
      {
        url: '/icons/icon-512x512.png',
        width: 512,
        height: 512,
        alt: 'Drishyam Media Logo',
      },
    ],
  },
  twitter: {
    card: 'summary',
    title: 'Drishyam Media — Creative Marketing Agency',
    description:
      'Supercharge your brand with viral signature clips. Video production, graphic design, web development, and growth strategy.',
    images: ['/icons/icon-512x512.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* CookieYes — must load before any tracking so consent can gate GA4/Pixel/Clarity.
            Plain <script> (not next/script): beforeInteractive only emits a preload link in the
            App Router and never executes, so the banner never initializes. */}
        {/* eslint-disable-next-line @next/next/no-sync-scripts -- must run before trackers; see comment above */}
        <script
          id="cookieyes"
          src="https://cdn-cookieyes.com/client_data/a27916205d016f15601d9656aeb5c4f1/script.js"
        />

        {/* Google Tag Manager — container for GA4, Meta Pixel, Microsoft Clarity */}
        <Script id="gtm" strategy="afterInteractive">{`
          (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
          new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
          j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
          'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
          })(window,document,'script','dataLayer','GTM-M946NRP2');
        `}</Script>

        {/* Crisp live chat */}
        <Script id="crisp" strategy="afterInteractive">{`
          window.$crisp=[];window.CRISP_WEBSITE_ID="488c904d-a7f7-4f89-a1b4-918c829e646e";
          (function(){var d=document,s=d.createElement("script");
          s.src="https://client.crisp.chat/l.js";s.async=1;
          d.getElementsByTagName("head")[0].appendChild(s);})();
        `}</Script>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
      </head>
      <body className={`${manrope.variable} ${poppins.variable}`}>
        {/* Google Tag Manager (noscript fallback) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-M946NRP2"
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
            title="Google Tag Manager"
          />
        </noscript>

        <Navbar />
        <main id="main-content">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
