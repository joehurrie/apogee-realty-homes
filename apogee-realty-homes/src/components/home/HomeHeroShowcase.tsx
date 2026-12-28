'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { FadeUp } from '@/components/ui/FadeUp';
import { HomeSearchBar } from './HomeSearchBar';

interface HeroPerspective {
  id: 'exterior' | 'interior' | 'aerial';
  src: string;
  alt: string;
}

const HERO_PERSPECTIVES: readonly HeroPerspective[] = [
  {
    id: 'exterior',
    src: 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1920',
    alt: 'Exterior architectural view of modern residential home in Nairobi',
  },
  {
    id: 'interior',
    src: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1920',
    alt: 'Bright modern living room interior verified by Apogee Realty Homes in Nairobi',
  },
  {
    id: 'aerial',
    src: 'https://images.pexels.com/photos/5997758/pexels-photo-5997758.jpeg?auto=compress&cs=tinysrgb&w=1920',
    alt: 'Aerial residential neighborhood perspective across Nairobi properties',
  },
] as const;

const SLIDE_DWELL_MS = 5500;
const SLIDE_DURATION_MS = 950;

/**
 * Full-viewport (100dvh) homepage hero following home.jpg's static diagonal overlay,
 * keeping headings and search controls completely stationary while background photos
 * glide smoothly from left to right.
 */
export function HomeHeroShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [leavingIndex, setLeavingIndex] = useState<number | null>(null);
  const [isAnimatingIn, setIsAnimatingIn] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const activeIndexRef = useRef(0);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setPrefersReducedMotion(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    let cleanupRaf: number | null = null;
    let cleanupEndTimer: number | null = null;

    const intervalId = window.setInterval(() => {
      const current = activeIndexRef.current;
      const next = (current + 1) % HERO_PERSPECTIVES.length;
      activeIndexRef.current = next;

      if (prefersReducedMotion) {
        setLeavingIndex(null);
        setActiveIndex(next);
        setIsAnimatingIn(false);
        return;
      }

      setLeavingIndex(current);
      setActiveIndex(next);
      setIsAnimatingIn(false);

      cleanupRaf = window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          setIsAnimatingIn(true);
        });
      });

      cleanupEndTimer = window.setTimeout(() => {
        setLeavingIndex(null);
        setIsAnimatingIn(false);
      }, SLIDE_DURATION_MS + 40);
    }, SLIDE_DWELL_MS);

    return () => {
      window.clearInterval(intervalId);
      if (cleanupRaf !== null) window.cancelAnimationFrame(cleanupRaf);
      if (cleanupEndTimer !== null) window.clearTimeout(cleanupEndTimer);
    };
  }, [prefersReducedMotion]);

  return (
    <section
      aria-label="Apogee Realty Homes Nairobi Hero"
      className="relative flex h-[100dvh] min-h-[100svh] w-full flex-col justify-between overflow-hidden bg-white"
    >
      {/* Horizontal L -> R Background Slider (completely silent under static overlay) */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {HERO_PERSPECTIVES.map((perspective, idx) => {
          const isActive = idx === activeIndex;
          const isLeaving = idx === leavingIndex;

          let transformValue = 'translate3d(-100%, 0, 0)';
          let transitionClass = '';
          let zClass = '-z-10 opacity-0';

          if (prefersReducedMotion) {
            transformValue = 'translate3d(0%, 0, 0)';
            zClass = isActive ? 'z-0 opacity-100' : '-z-10 opacity-0';
          } else if (isActive && leavingIndex !== null) {
            zClass = 'z-10 opacity-100';
            transformValue = isAnimatingIn
              ? 'translate3d(0%, 0, 0)'
              : 'translate3d(-100%, 0, 0)';
            transitionClass = isAnimatingIn
              ? 'transition-transform duration-[950ms] ease-[cubic-bezier(0.22,1,0.36,1)]'
              : '';
          } else if (isActive) {
            zClass = 'z-0 opacity-100';
            transformValue = 'translate3d(0%, 0, 0)';
          } else if (isLeaving) {
            zClass = 'z-0 opacity-100';
            transformValue = isAnimatingIn
              ? 'translate3d(100%, 0, 0)'
              : 'translate3d(0%, 0, 0)';
            transitionClass = isAnimatingIn
              ? 'transition-transform duration-[950ms] ease-[cubic-bezier(0.22,1,0.36,1)]'
              : '';
          }

          return (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              key={perspective.id}
              src={perspective.src}
              alt={perspective.alt}
              title="Properties in Nairobi — Apogee Realty Homes"
              loading="eager"
              aria-hidden={!isActive}
              style={{ transform: transformValue }}
              className={`absolute inset-0 h-full w-full object-cover object-center will-change-transform ${zClass} ${transitionClass}`}
            />
          );
        })}
      </div>

      {/* Static home.jpg diagonal brand-yellow left architectural panel */}
      <div
        aria-hidden="true"
        className="apogee-diagonal-hero pointer-events-none absolute inset-0 z-10"
      />

      {/* Static Foreground Hero Content & Right-Expanding Single-Column Search */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-between px-5 pb-8 pt-28 sm:px-8 lg:px-12 lg:pb-10 lg:pt-36">
        <div className="mb-auto max-w-xl pt-4 text-[#0B0C0E] lg:max-w-lg lg:pt-10 xl:max-w-xl">
          <FadeUp immediate>
            <div className="inline-flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#0B0C0E]" aria-hidden="true" />
              <span className="font-display text-[11px] font-bold uppercase tracking-[0.22em] text-[#0B0C0E]">
                Properties in Nairobi
              </span>
            </div>
          </FadeUp>

          <h1 className="mt-5 font-heading text-4xl tracking-tight text-[#0B0C0E] sm:text-5xl lg:text-[3.6rem] lg:leading-[1.06]">
            <span className="block font-light">Homes and land</span>
            <span className="block font-bold">across Nairobi.</span>
          </h1>

          <FadeUp immediate delayMs={110}>
            <p className="mt-5 max-w-md text-base font-medium leading-relaxed text-[#0B0C0E]/85 sm:text-lg">
              Verified residential sales, lettings, advisory, and management built around confirmed
              ownership records and direct viewings.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/properties"
                className="btn-gleam inline-flex items-center gap-2.5 rounded-full bg-[#0B0C0E] px-7 py-3.5 font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#F5C400] shadow-lg transition-transform duration-300 hover:-translate-y-0.5"
              >
                <span>Explore Listings</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href="/book-viewing"
                className="glass-button inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-display text-xs font-semibold uppercase tracking-[0.16em]"
              >
                <span>Book a Viewing</span>
              </Link>
            </div>
          </FadeUp>
        </div>

        {/* Bottom Dock: Standalone Search Pill opening single-column filter drawer to the right */}
        <div className="mt-8 flex items-end justify-start">
          <HomeSearchBar variant="glass" />
        </div>
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 z-20 h-1.5 bg-[#F5C400]"
      />
    </section>
  );
}
