import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, MessageCircle, X } from 'lucide-react';
import {
  buildWhatsAppEnquiryUrl,
  DEFAULT_WHATSAPP_MESSAGE,
  HEADER_NAV_ROUTES,
  SITE_INFO,
} from '../../data/site';
import { Button } from '../ui';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { pathname } = useLocation();
  const isHome = pathname === '/';

  // Close mobile menu when navigating between routes
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Track scroll position to transition transparent Home header to solid Brand Dark
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [pathname]);

  // Escape-to-close and body scroll lock for full-screen mobile menu
  useEffect(() => {
    if (!menuOpen) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const isTransparent = isHome && !isScrolled && !menuOpen;
  const whatsappUrl = buildWhatsAppEnquiryUrl(DEFAULT_WHATSAPP_MESSAGE);

  return (
    <>
      <header
        className={[
          isHome ? 'fixed top-0 left-0 right-0' : 'sticky top-0',
          'z-40 transition-colors duration-200 ease-out',
          isTransparent
            ? 'bg-transparent border-b border-transparent text-brand-cream'
            : 'bg-brand-dark border-b border-brand-border-dark text-brand-cream',
        ].join(' ')}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Logo slot */}
          <Link
            to="/"
            className="font-serif text-lg sm:text-xl xl:text-2xl font-bold tracking-[-0.01em] text-brand-cream whitespace-nowrap shrink-0 hover:text-brand-gold transition-colors duration-150 focus-visible:outline-brand-gold"
          >
            {SITE_INFO.brandName}
          </Link>

          {/* Desktop navigation: 7 concise links */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-4 xl:gap-6">
            {HEADER_NAV_ROUTES.map((route) => (
              <NavLink
                key={route.path}
                to={route.testPath}
                end={route.path === '/'}
                className={({ isActive }) =>
                  [
                    'font-sans text-sm font-medium whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 focus-visible:outline-brand-gold',
                    isActive
                      ? 'text-brand-gold border-brand-gold'
                      : 'text-brand-cream/90 border-transparent hover:text-brand-gold hover:border-brand-gold/50',
                  ].join(' ')
                }
              >
                {route.label}
              </NavLink>
            ))}
          </nav>

          {/* Mobile/tablet menu toggle */}
          <button
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-overlay"
            aria-label="Open navigation menu"
            onClick={() => setMenuOpen(true)}
            className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-md border border-brand-cream/30 text-brand-cream hover:border-brand-gold hover:text-brand-gold transition-colors duration-150 cursor-pointer focus-visible:outline-brand-gold"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Full-screen Brand Dark mobile menu */}
      {menuOpen ? (
        <div
          id="mobile-navigation-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="fixed inset-0 z-50 flex flex-col bg-brand-dark text-brand-cream lg:hidden overflow-y-auto"
        >
          <div className="flex h-16 shrink-0 items-center justify-between border-b border-brand-border-dark px-4 sm:px-6">
            <Link
              to="/"
              onClick={() => setMenuOpen(false)}
              className="font-serif text-xl sm:text-2xl font-bold text-brand-cream whitespace-nowrap focus-visible:outline-brand-gold"
            >
              {SITE_INFO.brandName}
            </Link>

            <button
              type="button"
              aria-label="Close navigation menu"
              onClick={() => setMenuOpen(false)}
              autoFocus
              className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-brand-border-dark text-brand-cream hover:border-brand-gold hover:text-brand-gold transition-colors duration-150 cursor-pointer focus-visible:outline-brand-gold"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile navigation" className="flex flex-1 flex-col justify-between px-6 py-8">
            <ul className="divide-y divide-brand-border-dark/80 border-b border-brand-border-dark/80">
              {HEADER_NAV_ROUTES.map((route) => (
                <li key={route.path}>
                  <NavLink
                    to={route.testPath}
                    end={route.path === '/'}
                    onClick={() => setMenuOpen(false)}
                    className={({ isActive }) =>
                      [
                        'flex min-h-[56px] items-center justify-between font-serif text-2xl font-semibold transition-colors duration-150 focus-visible:outline-brand-gold',
                        isActive ? 'text-brand-gold' : 'text-brand-cream hover:text-brand-gold',
                      ].join(' ')
                    }
                  >
                    <span>{route.label}</span>
                  </NavLink>
                </li>
              ))}
            </ul>

            <div className="mt-8 space-y-4">
              {whatsappUrl ? (
                <Button
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="whatsapp"
                  size="lg"
                  fullWidth
                >
                  <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  Enquire on WhatsApp
                </Button>
              ) : (
                <Button to="/contact" onClick={() => setMenuOpen(false)} variant="gold" size="lg" fullWidth>
                  Contact {SITE_INFO.brandName}
                </Button>
              )}

              <p className="font-sans text-xs leading-relaxed text-brand-cream-muted">
                {SITE_INFO.locationShort} · {SITE_INFO.phoneNumber}
              </p>
            </div>
          </nav>
        </div>
      ) : null}
    </>
  );
}
