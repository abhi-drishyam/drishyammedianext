'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect, useRef, type MouseEvent as ReactMouseEvent } from 'react';
import { formatPrice, lowestPrice, type PackageId } from '@/data/pricing';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/reviews', label: 'Reviews' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
];

const portfolioItems = [
  { href: '/portfolio/shoot', label: 'Photo/Video Shoot' },
  { href: '/portfolio/video', label: 'Video Editing' },
  { href: '/portfolio/graphic', label: 'Graphic Designing' },
  { href: '/portfolio/web', label: 'Web/App Development' },
];

// Pricing mega menu (desktop): "All pricing" card + one column per group, each link with its
// starting price from data/pricing.ts so the menu never drifts from the real prices.
const fromPrice = (ids: PackageId[]) => `from ${formatPrice(lowestPrice(ids))}`;

const pricingGroups = [
  {
    label: 'Photo & Video',
    items: [
      { href: '/pricing/portraits', label: 'Portraits', price: `${fromPrice(['portrait-1h', 'portrait-2h', 'portrait-3h'])} / session` },
      { href: '/pricing/events', label: 'Events', price: `${fromPrice(['event-starter', 'event-growth', 'event-premium', 'event-photo-2h', 'event-photo-4h'])} / event` },
      { href: '/pricing/weddings', label: 'Weddings', price: `${fromPrice(['wed-photo-4h', 'wed-photo-8h', 'wed-solo-4h', 'wed-solo-8h', 'wed-team-4h', 'wed-team-8h'])} / wedding` },
      { href: '/pricing/real-estate', label: 'Real Estate', price: `${fromPrice(['re-starter', 're-growth', 're-premium'])} / listing` },
      { href: '/pricing/video-shoots', label: 'Video Shoots', price: `${fromPrice(['video-1h'])} / hour` },
    ],
  },
  {
    label: 'Creative',
    items: [
      { href: '/pricing/creative#video-editing', label: 'Video Editing', price: `${fromPrice(['edit-starter', 'edit-growth', 'edit-scale'])} / month` },
      { href: '/pricing/creative#graphic-design', label: 'Graphic Design', price: `${fromPrice(['design-starter', 'design-growth', 'design-scale'])} / month` },
      { href: '/pricing/creative#monthly-plans', label: 'Monthly Content Plans', price: `${fromPrice(['plan-creator', 'plan-business'])} / month` },
    ],
  },
  {
    label: 'Web',
    items: [
      { href: '/pricing/website-seo#websites', label: 'Websites', price: `${fromPrice(['wp-single', 'wp-multi', 'wp-shop', 'cc-single', 'cc-multi', 'cc-shop'])} one-time` },
      { href: '/pricing/website-seo#seo', label: 'Local SEO', price: `${fromPrice(['seo-growth', 'seo-authority'])} / month` },
      { href: '/pricing/website-seo#maintenance', label: 'Website Care', price: `${formatPrice(lowestPrice(['care-monthly']))} / month` },
    ],
  },
];

// Mobile drawer keeps the shorter page list.
const drawerPricingItems = [
  { href: '/pricing', label: 'All pricing' },
  { href: '/pricing/portraits', label: 'Portraits' },
  { href: '/pricing/events', label: 'Events' },
  { href: '/pricing/weddings', label: 'Weddings' },
  { href: '/pricing/real-estate', label: 'Real Estate' },
  { href: '/pricing/video-shoots', label: 'Video Shoots' },
  { href: '/pricing/creative', label: 'Editing & Design' },
  { href: '/pricing/creative#monthly-plans', label: 'Monthly Content Plans' },
  { href: '/pricing/website-seo', label: 'Websites & SEO' },
];

const locationItems = [
  { href: '/locations/tampa', label: 'Tampa, FL' },
];

export default function Navbar() {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [pricingDropdownOpen, setPricingDropdownOpen] = useState(false);
  const [locationsDropdownOpen, setLocationsDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const pricingDropdownRef = useRef<HTMLDivElement>(null);
  const locationsDropdownRef = useRef<HTMLDivElement>(null);

  const isPortfolioActive = pathname.startsWith('/portfolio');
  const isPricingActive = pathname.startsWith('/pricing');
  const isLocationsActive = pathname.startsWith('/locations');

  function isActive(href: string) {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
  }

  /**
   * After a menu link is clicked, hide its dropdown at once, even though the mouse is still over it
   * (CSS :hover would otherwise keep it open over the new page). It can open again once the mouse
   * has left the dropdown.
   */
  function closeAfterClick(e: ReactMouseEvent<HTMLElement>) {
    const dropdown = e.currentTarget.closest('.nav-dropdown');
    setDropdownOpen(false);
    setPricingDropdownOpen(false);
    setLocationsDropdownOpen(false);
    if (!dropdown) return;
    dropdown.classList.add('nav-dropdown--closing');
    (document.activeElement as HTMLElement | null)?.blur();
    dropdown.addEventListener('mouseleave', () => dropdown.classList.remove('nav-dropdown--closing'), { once: true });
  }

  useEffect(() => {
    if (drawerOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [drawerOpen]);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 40);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
      if (pricingDropdownRef.current && !pricingDropdownRef.current.contains(e.target as Node)) {
        setPricingDropdownOpen(false);
      }
      if (locationsDropdownRef.current && !locationsDropdownRef.current.contains(e.target as Node)) {
        setLocationsDropdownOpen(false);
      }
    }
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setDropdownOpen(false);
        setPricingDropdownOpen(false);
        setLocationsDropdownOpen(false);
        setDrawerOpen(false);
      }
    }
    document.addEventListener('click', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('click', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  return (
    <>
      <nav className={`site-nav${scrolled ? ' scrolled' : ''}`} role="navigation" aria-label="Main navigation">
        <Link href="/" className="nav-logo">
          Drishyam Media
        </Link>

        <div className="nav-tabs" role="tablist">
          <Link
            href="/"
            className={`nav-tab${pathname === '/' ? ' active' : ''}`}
            role="tab"
            aria-selected={pathname === '/'}
          >
            Home
          </Link>

          {/* Portfolio Dropdown */}
          <div
            className={`nav-dropdown${dropdownOpen ? ' open' : ''}`}
            role="none"
            ref={dropdownRef}
          >
            <button
              className={`nav-tab nav-dropdown-trigger${isPortfolioActive ? ' active' : ''}`}
              aria-haspopup="true"
              aria-expanded={dropdownOpen}
              onClick={(e) => {
                e.stopPropagation();
                setDropdownOpen((prev) => !prev);
                setPricingDropdownOpen(false);
                setLocationsDropdownOpen(false);
              }}
            >
              Portfolio
              <svg width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden="true">
                <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <div className="nav-dropdown-menu" role="menu">
              <div className="nav-dropdown-menu-inner">
                {portfolioItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="nav-dropdown-item"
                    role="menuitem"
                    onClick={closeAfterClick}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* About, Reviews */}
          {navLinks.slice(1, 3).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`nav-tab${isActive(link.href) ? ' active' : ''}`}
              role="tab"
              aria-selected={isActive(link.href)}
            >
              {link.label}
            </Link>
          ))}

          {/* Locations Dropdown */}
          <div
            className={`nav-dropdown${locationsDropdownOpen ? ' open' : ''}`}
            role="none"
            ref={locationsDropdownRef}
          >
            <button
              className={`nav-tab nav-dropdown-trigger${isLocationsActive ? ' active' : ''}`}
              aria-haspopup="true"
              aria-expanded={locationsDropdownOpen}
              onClick={(e) => {
                e.stopPropagation();
                setLocationsDropdownOpen((prev) => !prev);
                setDropdownOpen(false);
                setPricingDropdownOpen(false);
              }}
            >
              Locations
              <svg width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden="true">
                <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <div className="nav-dropdown-menu" role="menu">
              <div className="nav-dropdown-menu-inner">
                {locationItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="nav-dropdown-item"
                    role="menuitem"
                    onClick={closeAfterClick}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Pricing Dropdown (same pattern as Locations) */}
          <div
            className={`nav-dropdown nav-dropdown--mega${pricingDropdownOpen ? ' open' : ''}`}
            role="none"
            ref={pricingDropdownRef}
          >
            <button
              className={`nav-tab nav-dropdown-trigger${isPricingActive ? ' active' : ''}`}
              aria-haspopup="true"
              aria-expanded={pricingDropdownOpen}
              onClick={(e) => {
                e.stopPropagation();
                setPricingDropdownOpen((prev) => !prev);
                setDropdownOpen(false);
                setLocationsDropdownOpen(false);
              }}
            >
              Pricing
              <svg width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden="true">
                <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <div className="nav-dropdown-menu nav-dropdown-menu--mega" role="menu" aria-label="Pricing">
              <div className="nav-mega">
                <Link
                  href="/pricing"
                  className="nav-mega-all"
                  role="menuitem"
                  onClick={closeAfterClick}
                >
                  <span className="nav-mega-all-title">All pricing</span>
                  <span className="nav-mega-all-desc">Every service and starting price on one page.</span>
                  <span className="nav-mega-all-note">25% off your first booking</span>
                  <span className="nav-mega-all-cta">Compare all <span aria-hidden="true">→</span></span>
                </Link>
                {pricingGroups.map((group) => (
                  <div className="nav-mega-col" role="none" key={group.label}>
                    <span className="nav-dropdown-label" role="presentation">{group.label}</span>
                    {group.items.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="nav-mega-item"
                        role="menuitem"
                        onClick={closeAfterClick}
                      >
                        <span className="nav-mega-item-name">{item.label}</span>
                        <span className="nav-mega-item-price">{item.price}</span>
                      </Link>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Blog, Contact */}
          {navLinks.slice(3).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`nav-tab${isActive(link.href) ? ' active' : ''}`}
              role="tab"
              aria-selected={isActive(link.href)}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="nav-right">
          <Link href="/contact" className="btn-book">Contact Now</Link>
        </div>

        <button
          className={`nav-hamburger${drawerOpen ? ' open' : ''}`}
          id="hamburgerBtn"
          aria-label="Toggle navigation menu"
          aria-expanded={drawerOpen}
          onClick={() => setDrawerOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>
      </nav>

      {/* Mobile Drawer */}
      <div
        className={`mobile-nav-drawer${drawerOpen ? ' open' : ''}`}
        role="dialog"
        aria-modal="true"
        onClick={(e) => { if (e.target === e.currentTarget) setDrawerOpen(false); }}
      >
        <button
          className="drawer-close"
          aria-label="Close navigation menu"
          onClick={() => setDrawerOpen(false)}
        >
          ×
        </button>
        <Link href="/" onClick={() => setDrawerOpen(false)}>Home</Link>
        <span className="drawer-group-label">Portfolio</span>
        {portfolioItems.map((item) => (
          <Link key={item.href} href={item.href} className="drawer-sub-item" onClick={() => setDrawerOpen(false)}>
            {item.label}
          </Link>
        ))}
        <Link href="/about" onClick={() => setDrawerOpen(false)}>About</Link>
        <Link href="/reviews" onClick={() => setDrawerOpen(false)}>Reviews</Link>
        <span className="drawer-group-label">Locations</span>
        {locationItems.map((item) => (
          <Link key={item.href} href={item.href} className="drawer-sub-item" onClick={() => setDrawerOpen(false)}>
            {item.label}
          </Link>
        ))}
        <span className="drawer-group-label">Pricing</span>
        {drawerPricingItems.map((item) => (
          <Link key={item.href} href={item.href} className="drawer-sub-item" onClick={() => setDrawerOpen(false)}>
            {item.label}
          </Link>
        ))}
        <Link href="/blog" onClick={() => setDrawerOpen(false)}>Blog</Link>
        <Link href="/contact" onClick={() => setDrawerOpen(false)}>Contact</Link>
        <Link href="/contact" className="drawer-cta" onClick={() => setDrawerOpen(false)}>Contact Now</Link>
      </div>
    </>
  );
}
