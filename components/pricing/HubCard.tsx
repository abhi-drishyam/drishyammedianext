import Link from 'next/link';
import Image from 'next/image';
import { formatPrice } from '@/data/pricing';

export type HubIcon = 'clock' | 'photo' | 'film' | 'pin' | 'bolt' | 'repeat' | 'layers' | 'code' | 'search' | 'shield';

export interface HubCardData {
  title: string;
  /** Price in dollars; shown with "from" unless exact. */
  price: number;
  exact?: boolean;
  unit: string;
  line: string;
  href: string;
  image: string;
  /** CSS object-position for the cover photo. */
  focus?: string;
  /** Short labels shown on the photo, such as the first-booking offer. */
  tags?: string[];
  /** Two or three quick facts that set this service apart. */
  facts: { icon: HubIcon; text: string }[];
}

const paths: Record<HubIcon, string> = {
  clock: 'M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z',
  photo: 'M4 7h3l2-3h6l2 3h3v12H4V7Zm8 10a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z',
  film: 'M3 6h13v12H3V6Zm13 4 5-3v10l-5-3',
  pin: 'M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Zm0-9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z',
  bolt: 'M13 3 5 14h6l-1 7 8-11h-6l1-7Z',
  repeat: 'M17 2l3 3-3 3M4 11V9a4 4 0 0 1 4-4h12M7 22l-3-3 3-3M20 13v2a4 4 0 0 1-4 4H4',
  layers: 'M12 3 2 8l10 5 10-5-10-5Zm-10 9 10 5 10-5M2 16l10 5 10-5',
  code: 'm8 7-5 5 5 5m8-10 5 5-5 5M14 4l-4 16',
  search: 'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm5-2 5 5',
  shield: 'M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6l-8-3Zm-3 9 2 2 4-4',
};

export function HubIconSvg({ name }: { name: HubIcon }) {
  return (
    <svg className="hub-icon" viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false">
      <path d={paths[name]} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function HubCard({ c }: { c: HubCardData }) {
  return (
    <li className="hub-card">
      <div className="hub-card-media">
        <Image
          src={c.image}
          alt=""
          fill
          sizes="(max-width: 620px) 100vw, (max-width: 960px) 50vw, 320px"
          style={{ objectFit: 'cover', objectPosition: c.focus ?? 'center' }}
        />
        {c.tags?.length ? (
          <div className="hub-card-tags">
            {c.tags.map((t) => <span key={t} className="hub-tag">{t}</span>)}
          </div>
        ) : null}
      </div>
      <div className="hub-card-body">
        <h4 className="hub-card-title">
          <Link href={c.href} className="hub-card-link">{c.title}</Link>
        </h4>
        <p className="hub-card-line">{c.line}</p>
        <ul className="hub-card-facts">
          {c.facts.map((f) => (
            <li key={f.text}><HubIconSvg name={f.icon} />{f.text}</li>
          ))}
        </ul>
        <div className="hub-card-foot">
          <div className="hub-card-price">
            {c.exact ? null : <span className="hub-card-from">from</span>}
            <span className="hub-card-amount grad-text">{formatPrice(c.price)}</span>
            <span className="hub-card-unit">{c.unit}</span>
          </div>
          <span className="hub-card-cta" aria-hidden="true">See prices <span className="hub-card-arrow">→</span></span>
        </div>
      </div>
    </li>
  );
}
