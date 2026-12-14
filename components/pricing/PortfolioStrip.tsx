import GallerySection from '@/components/GallerySection';
import VideoGallerySection from '@/components/VideoGallerySection';

type ImageItem = { src: string; alt: string; label: string };
type VideoItem = Parameters<typeof VideoGallerySection>[0]['items'][number];

interface PortfolioStripProps {
  id: string;
  title: string;
  ariaLabel: string;
  carouselClass?: string;
  images?: ImageItem[];
  videos?: VideoItem[];
}

/** Portfolio strip: reuses GallerySection / VideoGallerySection, max 6 items, lazy-loaded. */
export default function PortfolioStrip({ id, title, ariaLabel, carouselClass = 'carousel-a', images, videos }: PortfolioStripProps) {
  if (videos && videos.length) {
    const items = videos.slice(0, 6);
    return <div className="pr-strip pr-strip--video"><VideoGallerySection id={id} title={title} count={`${items.length} clips`} ariaLabel={ariaLabel} carouselClass={carouselClass} items={items} /></div>;
  }
  const items = (images ?? []).slice(0, 6);
  return <div className="pr-strip"><GallerySection id={id} title={title} count={`${items.length} photos`} ariaLabel={ariaLabel} carouselClass={carouselClass} items={items} /></div>;
}
