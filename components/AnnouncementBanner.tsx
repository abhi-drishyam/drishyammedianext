import './AnnouncementBanner.css';

/**
 * heroOffset: the banner sits directly above HeroSection (pricing pages). The spacer then holds an
 * invisible copy of the banner text, so it is always exactly as tall as the banner, however the text
 * wraps, and the hero drops its own header padding.
 */
export default function AnnouncementBanner({ generic = false, heroOffset = false }: { generic?: boolean; heroOffset?: boolean }) {
  const content = (
    <div className="ann-inner">
      <span className="ann-tag">INTRODUCTORY OFFER</span>
      <p className="ann-text">
        Everything is <strong>25% OFF</strong> for first-time customers
        {!generic && ' on all prices listed below'}.
      </p>
      <span className="ann-note">Limited-time offer&nbsp;•&nbsp;First booking only</span>
    </div>
  );
  return (
    <>
      <div className="ann-banner" role="region" aria-label="Promotional offer">
        {content}
      </div>
      {heroOffset ? (
        <div className="ann-spacer ann-spacer--hero" aria-hidden="true">{content}</div>
      ) : (
        <div className="ann-spacer" aria-hidden="true" />
      )}
    </>
  );
}
