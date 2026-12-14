import type { Metadata } from 'next';

export const SITE_URL = 'https://www.drishyammedia.com';
export const ORG_ID = `${SITE_URL}/#organization`;

// Placeholder until 1200x630 social images exist (see docs/FIX_LOG.md, Phase 2).
const DEFAULT_IMAGE = { url: '/icons/icon-512x512.png', width: 512, height: 512, alt: 'Drishyam Media logo' };

interface PageMetaInput {
  title: string;
  description: string;
  /** Path beginning with "/", e.g. "/about". */
  path: string;
  /** Optional large image (e.g. blog cover). Uses the large Twitter card. */
  image?: { url: string; width?: number; height?: number; alt?: string };
  /** Use the title as-is, without the " | Drishyam Media" template. */
  absoluteTitle?: boolean;
  type?: 'website' | 'article';
}

export function pageMetadata({ title, description, path, image, absoluteTitle, type = 'website' }: PageMetaInput): Metadata {
  const socialTitle = absoluteTitle ? title : `${title} | Drishyam Media`;
  const img = image ?? DEFAULT_IMAGE;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      locale: 'en_US',
      siteName: 'Drishyam Media',
      url: path,
      title: socialTitle,
      description,
      images: [img],
    },
    twitter: {
      card: image ? 'summary_large_image' : 'summary',
      title: socialTitle,
      description,
      images: [img.url],
    },
  };
}
