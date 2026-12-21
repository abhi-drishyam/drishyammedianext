import GallerySection from '@/components/GallerySection';
import VideoGallerySection from '@/components/VideoGallerySection';

type ImageItem = { src: string; alt: string; label: string; wide?: boolean };
type VideoItem = Parameters<typeof VideoGallerySection>[0]['items'][number];

interface PortfolioStripProps {
  id: string;
  title: string;
  ariaLabel: string;
  carouselClass?: string;
  images?: ImageItem[];
  videos?: VideoItem[];
  max?: number;
}

/** Portfolio strip: reuses GallerySection / VideoGallerySection, 6 items unless max is set, lazy-loaded. */
export default function PortfolioStrip({ id, title, ariaLabel, carouselClass = 'carousel-a', images, videos, max = 6 }: PortfolioStripProps) {
  if (videos && videos.length) {
    const items = videos.slice(0, max);
    return <div className="pr-strip pr-strip--video"><VideoGallerySection id={id} title={title} count={`${items.length} clips`} ariaLabel={ariaLabel} carouselClass={carouselClass} items={items} /></div>;
  }
  const items = (images ?? []).slice(0, max);
  return <div className={items.length > 6 ? 'pr-strip pr-strip--long' : 'pr-strip'}><GallerySection id={id} title={title} count={`${items.length} photos`} ariaLabel={ariaLabel} carouselClass={carouselClass} items={items} /></div>;
}
