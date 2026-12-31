'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Bookmark, Mail, MapPin, Menu, Phone, X } from 'lucide-react';
import { useShortlist } from '@/context/ShortlistContext';
import {
  APOGEE_EMAIL,
  APOGEE_LOCATIONS_DISPLAY,
  APOGEE_PHONE_DISPLAY,
  buildWhatsAppUrl,
} from '@/lib/whatsapp';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/properties', label: 'Properties' },
  { href: '/property-management', label: 'Property Management' },
  { href: '/consultations', label: 'Consultations' },
  { href: '/about', label: 'About Us' },
  { href: '/contact', label: 'Contact' },
] as const;

/**
 * Minimal transparent frosted-glass navigation bar.
 * - Translucent backdrop-blur surface so scrolling imagery blurs softly underneath
 * - Larger transparent logo.png + #2b304e wordmark
 * - Clean link styling with brand-yellow active state (no pill hover)
 * - Shortlist moved out of top navbar into Properties sections
 */
export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { items: shortlistItems } = useShortlist();
  const showShortlistNav =
    pathname.startsWith('/properties') || pathname.startsWith('/shortlist');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const isActivePath = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className={`${
        pathname === '/' ? 'fixed top-0 left-0 right-0' : 'sticky top-0'
      } z-40 w-full bg-white/65 text-[#2b304e] backdrop-blur-xl transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#2b304e]/12 shadow-[0_8px_30px_rgba(43,48,78,0.08)]'
          : 'border-b border-white/40'
      }`}
    >
      {/* Top Minimal Contact Line */}
      <div className="hidden border-b border-[#2b304e]/10 bg-white/35 text-[11px] text-[#2b304e]/75 md:block">
        <div className="mx-auto flex h-8 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3 w-3 text-[#F5C400]" aria-hidden="true" />
            <span>{APOGEE_LOCATIONS_DISPLAY}</span>
          </span>

          <div className="flex items-center gap-6">
            <a
              href={`mailto:${APOGEE_EMAIL}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#2b304e]"
            >
              <Mail className="h-3 w-3 text-[#F5C400]" aria-hidden="true" />
              <span>{APOGEE_EMAIL}</span>
            </a>
            <a
              href="tel:+254721426508"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#2b304e]"
            >
              <Phone className="h-3 w-3 text-[#F5C400]" aria-hidden="true" />
              <span>{APOGEE_PHONE_DISPLAY}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Nav Row */}
      <div className="mx-auto flex h-[74px] max-w-[1440px] items-center justify-between gap-3 px-4 sm:gap-4 sm:px-8 lg:px-12">
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="group inline-flex min-w-0 items-center gap-2.5 font-heading text-base font-semibold tracking-tight text-[#2b304e] transition-opacity hover:opacity-90 sm:gap-3 sm:text-xl"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo-transparent.png"
            alt="Apogee Realty Homes"
            className="h-9 w-auto shrink-0 object-contain transition-transform duration-300 group-hover:scale-105 sm:h-11 lg:h-12"
          />
          <span className="truncate text-[#2b304e]">Apogee Realty Homes</span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 xl:gap-8 lg:flex"
        >
          {NAV_LINKS.map((link) => {
            const active = isActivePath(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`border-b-2 py-1 font-display text-[11px] font-semibold tracking-[0.06em] whitespace-nowrap transition-colors duration-200 ${
                  active
                    ? 'border-[#F5C400] text-[#2b304e]'
                    : 'border-transparent text-[#2b304e]/85 hover:text-[#2b304e]'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          {showShortlistNav && (
            <Link
              href="/shortlist"
              onClick={() => setMobileOpen(false)}
              className="btn-white hidden items-center gap-2 rounded-full px-4 py-2 font-display text-[11px] font-semibold uppercase tracking-[0.12em] whitespace-nowrap sm:inline-flex"
            >
              <Bookmark className="h-3.5 w-3.5 text-[#2b304e]" strokeWidth={1.75} aria-hidden="true" />
              <span>Shortlist</span>
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#F5C400] px-1.5 text-[10px] font-bold text-[#2b304e]">
                {shortlistItems.length}
              </span>
            </Link>
          )}

          <Link
            href="/book-viewing"
            onClick={() => setMobileOpen(false)}
            className="btn-yellow hidden items-center justify-center rounded-full px-5 py-2.5 font-display text-[11px] font-semibold uppercase tracking-[0.12em] whitespace-nowrap sm:inline-flex"
          >
            Book a Viewing
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#2b304e]/25 bg-white/80 text-[#2b304e] transition-colors hover:border-[#F5C400] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Backdrop */}
      <div
        aria-hidden="true"
        onClick={() => setMobileOpen(false)}
        className={`fixed inset-0 z-40 bg-[#2b304e]/55 backdrop-blur-sm transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden ${
          mobileOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      />

      {/* Solid Brand Blue (#2b304e) Left-to-Right Slide-Over Mobile Drawer */}
      <aside
        id="mobile-navigation-drawer"
        aria-hidden={!mobileOpen}
        aria-label="Mobile navigation drawer"
        className={`fixed inset-y-0 left-0 z-50 flex h-[100dvh] w-[min(86vw,340px)] flex-col justify-between overflow-y-auto bg-[#2b304e] px-6 py-6 text-white shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform lg:hidden ${
          mobileOpen
            ? 'translate-x-0 pointer-events-auto'
            : '-translate-x-full pointer-events-none'
        }`}
      >
        <div>
          <div className="flex items-center justify-between border-b border-white/15 pb-5">
            <Link
              href="/"
              tabIndex={mobileOpen ? 0 : -1}
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center gap-2.5 font-heading text-base font-semibold tracking-tight text-white"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logo-light.png"
                alt="Apogee Realty Homes"
                className="h-9 w-auto shrink-0 object-contain"
              />
              <span>Apogee Realty Homes</span>
            </Link>
            <button
              type="button"
              tabIndex={mobileOpen ? 0 : -1}
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:border-[#F5C400] hover:text-[#F5C400]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Mobile navigation" className="mt-6 flex flex-col space-y-1">
            {NAV_LINKS.map((link) => {
              const active = isActivePath(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  tabIndex={mobileOpen ? 0 : -1}
                  onClick={() => setMobileOpen(false)}
                  className={`border-b border-white/10 py-3.5 font-display text-xs font-semibold uppercase tracking-[0.14em] transition-colors ${
                    active
                      ? 'border-[#F5C400] text-[#F5C400]'
                      : 'text-white/90 hover:text-[#F5C400]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-white/15 pt-6">
          {showShortlistNav && (
            <Link
              href="/shortlist"
              tabIndex={mobileOpen ? 0 : -1}
              onClick={() => setMobileOpen(false)}
              className="btn-white inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 font-display text-[11px] font-semibold uppercase tracking-[0.14em]"
            >
              <Bookmark className="h-4 w-4 text-[#2b304e]" strokeWidth={1.75} aria-hidden="true" />
              <span>Shortlist ({shortlistItems.length})</span>
            </Link>
          )}
          <Link
            href="/book-viewing"
            tabIndex={mobileOpen ? 0 : -1}
            onClick={() => setMobileOpen(false)}
            className="btn-yellow inline-flex w-full items-center justify-center rounded-full px-6 py-3.5 font-display text-[11px] font-semibold uppercase tracking-[0.14em]"
          >
            Book a Viewing
          </Link>
          <a
            href={buildWhatsAppUrl()}
            tabIndex={mobileOpen ? 0 : -1}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-white inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 font-display text-[11px] uppercase tracking-[0.14em]"
          >
            <Phone className="h-4 w-4 text-[#2b304e]" strokeWidth={1.75} aria-hidden="true" />
            <span>WhatsApp {APOGEE_PHONE_DISPLAY}</span>
          </a>
        </div>
      </aside>
    </header>
  );
}
