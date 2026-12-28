import Link from 'next/link';
import { HouseMarkIcon } from '@/components/ui/HouseMotifs';
import {
  APOGEE_EMAIL,
  APOGEE_LOCATIONS_DISPLAY,
  APOGEE_PHONE_DISPLAY,
  APOGEE_WORKING_HOURS,
  buildWhatsAppUrl,
} from '@/lib/whatsapp';

const EXPLORE_LINKS = [
  { href: '/properties', label: 'Properties' },
  { href: '/property-management', label: 'Property Management' },
  { href: '/consultations', label: 'Consultations' },
  { href: '/book-viewing', label: 'Book a Viewing' },
  { href: '/shortlist', label: 'Shortlist' },
] as const;

const COMPANY_LINKS = [
  { href: '/about', label: 'About Us' },
  { href: '/faq', label: 'FAQ' },
  { href: '/contact', label: 'Contact' },
  { href: '/privacy', label: 'Privacy Policy' },
  { href: '/terms', label: 'Terms of Use' },
] as const;

/**
 * Distinct obsidian/charcoal contact footer contrasting clearly against the bright page sections
 * while incorporating the centered emblem notch pattern from reference/home.jpg.
 */
export function Footer() {
  return (
    <footer className="relative mt-auto border-t-4 border-[#F5C400] bg-[#111316] text-white">
      {/* Centered architectural house emblem notch inspired by reference/home.jpg */}
      <div className="pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2">
        <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-[#F5C400] bg-[#111316] text-[#F5C400] shadow-lg">
          <HouseMarkIcon className="h-6 w-6" />
        </span>
      </div>

      <div className="mx-auto max-w-[1440px] px-5 pb-12 pt-16 sm:px-8 lg:px-12 lg:pb-14 lg:pt-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link
              href="/"
              className="group inline-flex items-center gap-2.5 font-heading text-2xl font-semibold tracking-tight text-white sm:text-3xl"
            >
              <HouseMarkIcon className="h-7 w-7 text-[#F5C400] transition-transform duration-300 group-hover:-rotate-6" />
              <span>Apogee Realty Homes</span>
            </Link>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-zinc-300">
              Verified property sales, lettings, advisory, and management across Nairobi. Direct
              viewings and structured owner support built around clear documentation.
            </p>
            <div className="mt-6 space-y-1.5 border-l-2 border-[#F5C400] pl-4 text-xs font-medium text-zinc-300">
              <p>{APOGEE_LOCATIONS_DISPLAY}</p>
              <p>{APOGEE_WORKING_HOURS}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h2 className="font-display text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F5C400]">
                Services & Listings
              </h2>
              <ul className="mt-5 space-y-3 text-sm text-zinc-300">
                {EXPLORE_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="transition-colors duration-200 hover:text-[#F5C400]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-display text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F5C400]">
                Agency & Legal
              </h2>
              <ul className="mt-5 space-y-3 text-sm text-zinc-300">
                {COMPANY_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="transition-colors duration-200 hover:text-[#F5C400]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h2 className="font-display text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F5C400]">
                Direct Contact
              </h2>
              <ul className="mt-5 space-y-3 text-sm text-zinc-300">
                <li>{APOGEE_LOCATIONS_DISPLAY}</li>
                <li>
                  <a
                    href="tel:+254721426508"
                    className="transition-colors duration-200 hover:text-[#F5C400]"
                  >
                    {APOGEE_PHONE_DISPLAY}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${APOGEE_EMAIL}`}
                    className="break-all transition-colors duration-200 hover:text-[#F5C400]"
                  >
                    {APOGEE_EMAIL}
                  </a>
                </li>
                <li className="pt-2">
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gleam inline-flex rounded-full bg-[#F5C400] px-5 py-2.5 font-display text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0B0C0E] transition-colors duration-200 hover:bg-[#FFD426]"
                  >
                    Message on WhatsApp
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-8 text-xs text-zinc-400 sm:flex-row sm:items-center">
          <p>
            {APOGEE_LOCATIONS_DISPLAY} | {APOGEE_PHONE_DISPLAY} | {APOGEE_EMAIL}
          </p>
          <p>© 2026 Apogee Realty Homes. Prepared by NGAZI Digital Lab.</p>
        </div>
      </div>
    </footer>
  );
}
