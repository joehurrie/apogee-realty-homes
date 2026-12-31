'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { FadeUp } from '@/components/ui/FadeUp';
import { HomeSearchBar } from './HomeSearchBar';

interface HeroPerspective {
  id: 'land' | 'cityscape' | 'interior' | 'overhead';
  src: string;
  alt: string;
}

const HERO_PERSPECTIVES: readonly HeroPerspective[] = [
  {
    id: 'land',
    src: '/uploads/pages/land.jpg',
    alt: 'Titled residential and investment land available in Nairobi',
  },
  {
    id: 'cityscape',
    src: '/uploads/pages/nairobisky1.jpg',
    alt: 'Nairobi skyline and residential neighborhoods served by Apogee Realty Homes',
  },
  {
    id: 'interior',
    src: '/uploads/pages/houseinside1.jpg',
    alt: 'Bright modern living room interior verified by Apogee Realty Homes in Nairobi',
  },
  {
    id: 'overhead',
    src: '/uploads/pages/housesoverhead.jpg',
    alt: 'Overhead view of a residential home and compound in Nairobi',
  },
] as const;

const SLIDE_DWELL_MS = 6200;
const SLIDE_DURATION_MS = 1200;

/**
 * Clean full-viewport (100dvh) hero with horizontal L -> R background carousel,
 * 50% translucent brand-yellow wash, and collapsible search bar.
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
      className="relative flex h-[100dvh] min-h-[100dvh] w-full flex-col justify-between overflow-hidden bg-[#2b304e] pt-[74px] lg:mt-[106px] lg:h-[calc(100dvh-106px)] lg:min-h-[600px] lg:pt-0"
    >
      {/* Horizontal L -> R Background Slider */}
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
              ? 'transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)]'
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
              ? 'transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)]'
              : '';
          }

          const animClass =
            !prefersReducedMotion && isActive && leavingIndex === null
              ? 'animate-hero-zoom'
              : '';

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
              className={`absolute inset-0 h-full w-full object-cover object-center opacity-40 will-change-transform ${zClass} ${transitionClass} ${animClass}`}
            />
          );
        })}
      </div>

      {/* Full-viewport complementary blue (#2b304e) wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 h-full w-full bg-[#2b304e]/75"
      />

      {/* Foreground Hero Content & Collapsible Search Bar */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1440px] flex-1 flex-col justify-evenly px-5 py-8 sm:px-8 sm:py-10 lg:justify-between lg:px-12 lg:pb-12 lg:pt-14">
        <div className="max-w-3xl lg:my-auto">
          <h1 className="max-w-2xl font-heading text-4xl tracking-tight text-[#F5C400] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
            <span className="font-light">Discover homes and land across </span>
            <span className="font-bold">Nairobi.</span>
          </h1>

          <FadeUp immediate delayMs={140}>
            <p className="mt-5 max-w-xl text-base font-medium leading-relaxed text-white sm:text-lg">
              Verified residential sales, lettings, advisory, and property management you can trust.
            </p>

            <div className="mt-7 flex items-center sm:mt-8">
              <Link
                href="/properties"
                className="btn-yellow inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 font-display text-xs font-semibold uppercase tracking-[0.16em]"
              >
                <span>Explore Listings</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </div>
          </FadeUp>
        </div>

        {/* Bottom Dock: Collapsible Search Bar */}
        <div className="w-full pt-4 lg:pt-8">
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
