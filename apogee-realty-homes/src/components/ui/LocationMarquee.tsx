'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

export const DEFAULT_SUBMARKET_LOCATIONS = [
  'Kilimani',
  'Westlands',
  'Lavington',
  'Kileleshwa',
  'Karen',
  'Runda',
  'Syokimau',
  'Gigiri',
  'Muthaiga',
  'Ridgeways',
] as const;

export interface LocationMarqueeProps {
  locations?: readonly string[];
  variant?: 'dark' | 'light';
  linkToProperties?: boolean;
  className?: string;
}

/**
 * Continuous horizontal sub-market ticker covering Nairobi neighborhoods.
 * Pauses on hover/focus and switches to a static wrapped list under `prefers-reduced-motion`.
 */
export function LocationMarquee({
  locations = DEFAULT_SUBMARKET_LOCATIONS,
  variant = 'light',
  linkToProperties = true,
  className = '',
}: LocationMarqueeProps) {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncPreference = () => setPrefersReducedMotion(mediaQuery.matches);
    syncPreference();
    mediaQuery.addEventListener('change', syncPreference);
    return () => mediaQuery.removeEventListener('change', syncPreference);
  }, []);

  const surfaceClasses =
    variant === 'dark'
      ? 'bg-[#2b304e] text-zinc-300 border-white/10'
      : 'bg-white text-zinc-600 border-zinc-200';

  const dotClasses = variant === 'dark' ? 'bg-[#F5C400]/75' : 'bg-[#F5C400]';
  const itemHoverClasses =
    variant === 'dark' ? 'hover:text-[#F5C400]' : 'hover:text-[#2b304e]';

  const renderItem = (loc: string, keyPrefix: string, isDuplicate = false) => (
    <span key={`${keyPrefix}-${loc}`} className="inline-flex items-center gap-8 px-4">
      {linkToProperties ? (
        <Link
          href={`/properties?location=${encodeURIComponent(loc)}`}
          tabIndex={isDuplicate ? -1 : undefined}
          className={`transition-colors duration-300 focus-visible:outline-none focus-visible:underline ${itemHoverClasses}`}
        >
          {loc}
        </Link>
      ) : (
        <span>{loc}</span>
      )}
      <span
        aria-hidden="true"
        className={`h-1.5 w-1.5 rounded-full ${dotClasses}`}
      />
    </span>
  );

  return (
    <section
      aria-label="Covered Nairobi neighborhoods"
      className={`apogee-marquee-group w-full overflow-hidden border-y py-5 sm:py-6 ${surfaceClasses} ${className}`}
    >
      {prefersReducedMotion ? (
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-center gap-y-3 px-6 text-[11px] font-display font-medium uppercase tracking-[0.28em]">
          {locations.map((loc) => renderItem(loc, 'static'))}
        </div>
      ) : (
        <div className="apogee-marquee-track text-[11px] font-display font-medium uppercase tracking-[0.3em] whitespace-nowrap">
          <div className="flex shrink-0 items-center">
            {locations.map((loc) => renderItem(loc, 'primary'))}
          </div>
          <div aria-hidden="true" className="flex shrink-0 items-center">
            {locations.map((loc) => renderItem(loc, 'duplicate', true))}
          </div>
        </div>
      )}
    </section>
  );
}

export interface LocationPillsProps {
  locations?: readonly string[];
  className?: string;
}

/**
 * Clickable horizontal sub-market pill strip modeled on sections.jfif.
 * Routes visitors straight to `/properties?location=...`.
 */
export function LocationPills({
  locations = DEFAULT_SUBMARKET_LOCATIONS,
  className = '',
}: LocationPillsProps) {
  return (
    <div className={`flex flex-wrap items-center gap-2.5 ${className}`}>
      {locations.map((loc) => (
        <Link
          key={loc}
          href={`/properties?location=${encodeURIComponent(loc)}`}
          className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-white px-4 py-2 font-display text-xs font-medium text-[#2b304e] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#F5C400] hover:bg-[#FEF8DB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C400]"
        >
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#F5C400]" />
          <span>{loc}</span>
        </Link>
      ))}
    </div>
  );
}
