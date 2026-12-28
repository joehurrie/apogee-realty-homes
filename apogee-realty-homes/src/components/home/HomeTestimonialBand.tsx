'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';

interface HomeQuoteItem {
  id: string;
  quote: string;
  attribution: string;
  corridor: string;
}

const HOME_QUOTES: readonly HomeQuoteItem[] = [
  {
    id: 'quote-verification',
    quote:
      'Verified ownership records, physical utility checks, and direct site visits remove uncertainty before an offer is signed.',
    attribution: 'APOGEE BUYER & LETTINGS STANDARD',
    corridor: 'Kilimani · Westlands · Karen · Runda',
  },
  {
    id: 'quote-management',
    quote:
      '[Placeholder — Verified client testimonial highlighting structured communication and smooth handover to be inserted after client approval.]',
    attribution: '[Placeholder — Client Name & Estate]',
    corridor: 'Lavington · Kileleshwa · Gigiri',
  },
  {
    id: 'quote-advisory',
    quote:
      '[Placeholder — Verified landlord reference covering tenant screening, rent monitoring, and timely reporting to be added here.]',
    attribution: '[Placeholder — Landlord Portfolio Client]',
    corridor: 'Nairobi, Kenya',
  },
] as const;

const TEXTURE_BG_PHOTO =
  'https://images.pexels.com/photos/1396132/pexels-photo-1396132.jpeg?auto=compress&cs=tinysrgb&w=1600';

/**
 * Monochrome-textured architectural quote strip modeled on the middle testimonial band
 * in reference/home.jpg with frosted glass controls and generous spacing.
 */
export function HomeTestimonialBand() {
  const [index, setIndex] = useState(0);
  const current = HOME_QUOTES[index];

  const prev = () =>
    setIndex((i) => (i <= 0 ? HOME_QUOTES.length - 1 : i - 1));
  const next = () =>
    setIndex((i) => (i >= HOME_QUOTES.length - 1 ? 0 : i + 1));

  return (
    <section
      aria-label="Client standards and testimonials"
      className="relative w-full overflow-hidden border-y border-zinc-200 bg-[#F5F6F8] py-24 lg:py-32"
    >
      <div className="pointer-events-none absolute inset-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={TEXTURE_BG_PHOTO}
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover opacity-[0.09] grayscale"
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="glass-card mx-auto flex max-w-5xl items-center justify-between gap-4 rounded-3xl px-6 py-12 sm:gap-10 sm:px-12 sm:py-14">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous statement"
            className="glass-button hidden h-12 w-12 shrink-0 items-center justify-center rounded-full sm:inline-flex"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>

          <div className="flex-1 text-center">
            <span
              aria-hidden="true"
              className="block font-heading text-6xl font-bold leading-none text-[#F5C400] sm:text-7xl"
            >
              &ldquo;
            </span>

            <blockquote className="mt-2">
              <p className="font-heading text-xl font-semibold leading-snug tracking-tight text-[#141619] sm:text-2xl lg:text-[1.85rem]">
                {current.quote}
              </p>
              <footer className="mt-6 font-display text-[11px] font-bold uppercase tracking-[0.2em] text-[#8A5E00]">
                {current.attribution}
              </footer>
              <p className="mt-1.5 text-xs font-medium text-zinc-600">{current.corridor}</p>
            </blockquote>

            <div className="mt-8 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous statement"
                className="glass-button inline-flex h-10 w-10 items-center justify-center rounded-full sm:hidden"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>

              <Link
                href="/about#testimonials"
                className="glass-button-gleam inline-flex items-center rounded-full px-5 py-2.5 font-display text-[11px] font-bold uppercase tracking-[0.16em]"
              >
                <span>View Agency Standards & Feedback</span>
              </Link>

              <button
                type="button"
                onClick={next}
                aria-label="Next statement"
                className="glass-button inline-flex h-10 w-10 items-center justify-center rounded-full sm:hidden"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={next}
            aria-label="Next statement"
            className="glass-button hidden h-12 w-12 shrink-0 items-center justify-center rounded-full sm:inline-flex"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
