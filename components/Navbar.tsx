'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect, useRef } from 'react';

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

// PRICING_SPEC Part 4.2: grouped pricing dropdown.
const pricingGroups = [
  {
    label: 'Photo & Video',
    items: [
      { href: '/pricing/portraits', label: 'Portraits' },
      { href: '/pricing/events', label: 'Events' },
      { href: '/pricing/weddings', label: 'Weddings' },
      { href: '/pricing/real-estate', label: 'Real Estate' },
      { href: '/pricing/video-shoots', label: 'Video Shoots' },
    ],
  },
  {
    label: 'Creative',
    items: [
      { href: '/pricing/creative', label: 'Editing & Design' },
      { href: '/pricing/creative#monthly-plans', label: 'Monthly Content Plans' },
    ],
  },
  {
    label: 'Web',
    items: [{ href: '/pricing/website-seo', label: 'Websites & SEO' }],
  },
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
  const [drawerPricingOpen, setDrawerPricingOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const pricingDropdownRef = useRef<HTMLDivElement>(null);
  const locationsDropdownRef = useRef<HTMLDivElement>(null);
  const pricingToggleRef = useRef<HTMLButtonElement>(null);

  const isPortfolioActive = pathname.startsWith('/portfolio');
  const isPricingActive = pathname.startsWith('/pricing');
  const isLocationsActive = pathname.startsWith('/locations');

  function isActive(href: string) {
    if (href === '/') return pathname === '/';
    return pathname.startsWith(href);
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
        // Return focus to the pricing chevron if focus was inside its menu.
        if (pricingDropdownRef.current?.contains(document.activeElement)) {
          pricingToggleRef.current?.focus();
        }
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
                    onClick={() => setDropdownOpen(false)}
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
                    onClick={() => setLocationsDropdownOpen(false)}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Pricing: link to the hub + separate chevron button (disclosure pattern) */}
          <div
            className={`nav-dropdown nav-split${pricingDropdownOpen ? ' open' : ''}`}
            ref={pricingDropdownRef}
            onMouseEnter={() => {
              if (window.matchMedia('(hover: hover)').matches) {
                setPricingDropdownOpen(true);
                setDropdownOpen(false);
                setLocationsDropdownOpen(false);
              }
            }}
            onMouseLeave={() => {
              if (window.matchMedia('(hover: hover)').matches) setPricingDropdownOpen(false);
            }}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setPricingDropdownOpen(false);
            }}
          >
            <Link
              href="/pricing"
              className={`nav-tab nav-split-link${isPricingActive ? ' active' : ''}`}
              role="tab"
              aria-selected={isPricingActive}
              onClick={() => setPricingDropdownOpen(false)}
            >
              Pricing
            </Link>
            <button
              ref={pricingToggleRef}
              type="button"
              className="nav-split-toggle"
              aria-label="Pricing pages"
              aria-expanded={pricingDropdownOpen}
              aria-controls="nav-pricing-menu"
              onClick={(e) => {
                e.stopPropagation();
                setPricingDropdownOpen((prev) => !prev);
                setDropdownOpen(false);
                setLocationsDropdownOpen(false);
              }}
            >
              <svg width="10" height="6" viewBox="0 0 10 6" fill="none" aria-hidden="true">
                <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <div className="nav-dropdown-menu nav-dropdown-menu--groups" id="nav-pricing-menu">
              <div className="nav-dropdown-menu-inner">
                {pricingGroups.map((group) => (
                  <div className="nav-dropdown-group" key={group.label}>
                    <span className="nav-dropdown-group-label" id={`nav-pricing-${group.label.replace(/\W+/g, '-').toLowerCase()}`}>
                      {group.label}
                    </span>
                    <ul aria-labelledby={`nav-pricing-${group.label.replace(/\W+/g, '-').toLowerCase()}`}>
                      {group.items.map((item) => (
                        <li key={item.href}>
                          <Link
                            href={item.href}
                            className="nav-dropdown-item"
                            onClick={() => setPricingDropdownOpen(false)}
                          >
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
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
        <div className="drawer-split">
          <Link href="/pricing" onClick={() => setDrawerOpen(false)}>Pricing</Link>
          <button
            type="button"
            className={`drawer-split-toggle${drawerPricingOpen ? ' open' : ''}`}
            aria-label="Pricing pages"
            aria-expanded={drawerPricingOpen}
            aria-controls="drawer-pricing-list"
            onClick={() => setDrawerPricingOpen((prev) => !prev)}
          >
            <svg width="12" height="8" viewBox="0 0 10 6" fill="none" aria-hidden="true">
              <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
        <div id="drawer-pricing-list" className="drawer-pricing-list" hidden={!drawerPricingOpen}>
          {pricingGroups.map((group) => (
            <div key={group.label}>
              <span className="drawer-group-label">{group.label}</span>
              {group.items.map((item) => (
                <Link key={item.href} href={item.href} className="drawer-sub-item" onClick={() => setDrawerOpen(false)}>
                  {item.label}
                </Link>
              ))}
            </div>
          ))}
        </div>
        <Link href="/blog" onClick={() => setDrawerOpen(false)}>Blog</Link>
        <Link href="/contact" onClick={() => setDrawerOpen(false)}>Contact</Link>
        <Link href="/contact" className="drawer-cta" onClick={() => setDrawerOpen(false)}>Contact Now</Link>
      </div>
    </>
  );
}
