'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Bookmark, Mail, MapPin, Menu, Phone, X } from 'lucide-react';
import { HouseMarkIcon } from '@/components/ui/HouseMotifs';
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

export function Navbar() {
  const pathname = usePathname();
  const { count } = useShortlist();
  const [mobileOpen, setMobileOpen] = useState(false);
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
      } z-40 w-full bg-white/95 text-[#141619] backdrop-blur-xl transition-all duration-300 ${
        scrolled
          ? 'border-b border-zinc-200/80 shadow-[0_8px_30px_rgba(20,22,25,0.05)]'
          : 'border-b border-zinc-100'
      }`}
    >
      {/* Top Minimal Contact Line */}
      <div className="hidden border-b border-zinc-100 bg-white text-[11px] text-zinc-500 md:block">
        <div className="mx-auto flex h-8 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3 w-3 text-[#C48A00]" aria-hidden="true" />
            <span>{APOGEE_LOCATIONS_DISPLAY}</span>
          </span>

          <div className="flex items-center gap-6">
            <a
              href={`mailto:${APOGEE_EMAIL}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#8A5E00]"
            >
              <Mail className="h-3 w-3 text-[#C48A00]" aria-hidden="true" />
              <span>{APOGEE_EMAIL}</span>
            </a>
            <a
              href="tel:+254721426508"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-[#8A5E00]"
            >
              <Phone className="h-3 w-3 text-[#C48A00]" aria-hidden="true" />
              <span>{APOGEE_PHONE_DISPLAY}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Nav Row */}
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="group inline-flex items-center gap-2.5 font-heading text-lg font-semibold tracking-tight text-[#141619] transition-opacity hover:opacity-90 sm:text-xl whitespace-nowrap"
        >
          <HouseMarkIcon className="h-6 w-6 text-[#141619] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:-rotate-6" />
          <span>Apogee Realty Homes</span>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-2 xl:gap-3 lg:flex"
        >
          {NAV_LINKS.map((link) => {
            const active = isActivePath(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-3.5 py-1.5 font-display text-[11px] font-medium tracking-[0.05em] whitespace-nowrap transition-all duration-200 ${
                  active
                    ? 'bg-[#FEF8DB] text-[#8A5E00] ring-1 ring-[#F5C400]'
                    : 'text-zinc-600 hover:bg-zinc-50 hover:text-[#141619]'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <Link
            href="/shortlist"
            onClick={() => setMobileOpen(false)}
            aria-label={`Shortlist (${count} saved ${count === 1 ? 'property' : 'properties'})`}
            className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 font-display text-[11px] font-medium tracking-[0.05em] whitespace-nowrap transition-all duration-200 ${
              isActivePath('/shortlist')
                ? 'border-[#F5C400] bg-[#F5C400] text-[#0B0C0E]'
                : 'border-zinc-200 bg-white text-[#141619] hover:border-[#F5C400] hover:bg-[#FEF8DB]'
            }`}
          >
            <Bookmark className="h-3.5 w-3.5 text-[#8A5E00]" aria-hidden="true" />
            <span className="hidden sm:inline">Shortlist</span>
            <span
              className={`inline-flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-semibold ${
                isActivePath('/shortlist')
                  ? 'bg-[#0B0C0E] text-[#F5C400]'
                  : 'bg-[#F5C400] text-[#0B0C0E]'
              }`}
            >
              {count}
            </span>
          </Link>

          <Link
            href="/book-viewing"
            onClick={() => setMobileOpen(false)}
            className="btn-gleam hidden items-center justify-center rounded-full bg-[#F5C400] px-5 py-2.5 font-display text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0B0C0E] whitespace-nowrap transition-all duration-200 hover:bg-[#FFD426] gleam-shadow sm:inline-flex"
          >
            Book a Viewing
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 text-[#141619] transition-colors hover:border-[#F5C400] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="border-t border-zinc-100 bg-white px-6 py-6 text-[#141619] shadow-xl lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-3">
            {NAV_LINKS.map((link) => {
              const active = isActivePath(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`border-b border-zinc-100 pb-3 font-display text-xs uppercase tracking-[0.14em] transition-colors ${
                    active
                      ? 'font-semibold text-[#8A5E00]'
                      : 'text-zinc-700 hover:text-[#141619]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}

            <Link
              href="/shortlist"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-between border-b border-zinc-100 pb-3 font-display text-xs uppercase tracking-[0.14em] text-[#141619]"
            >
              <span>Shortlist</span>
              <span className="rounded-full bg-[#F5C400] px-2.5 py-0.5 text-[11px] font-semibold text-[#0B0C0E]">
                {count} / 3
              </span>
            </Link>

            <div className="flex flex-col gap-3 pt-2">
              <Link
                href="/book-viewing"
                onClick={() => setMobileOpen(false)}
                className="inline-flex w-full items-center justify-center rounded-full bg-[#F5C400] px-6 py-3.5 font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#0B0C0E]"
              >
                Book a Viewing
              </Link>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-6 py-3 font-display text-xs uppercase tracking-[0.14em] text-[#141619]"
              >
                <Phone className="h-3.5 w-3.5 text-[#8A5E00]" aria-hidden="true" />
                <span>WhatsApp {APOGEE_PHONE_DISPLAY}</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
