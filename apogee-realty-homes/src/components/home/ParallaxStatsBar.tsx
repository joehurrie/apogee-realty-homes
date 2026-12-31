'use client';

import { useEffect, useRef, useState } from 'react';

export interface ParallaxStatsBarProps {
  propertiesListed?: number;
  returningCustomers?: string;
  propertiesSold?: string;
  clientsWorkedWith?: string;
}

/**
 * Animated statistics strip with scroll-linked GPU parallax motion and
 * strictly sequential count-up animation:
 * 127 Properties Listed -> 85% Returning Customers -> 120+ Properties Sold -> 400+ Clients Worked With.
 */
export function ParallaxStatsBar({
  propertiesListed = 127,
}: ParallaxStatsBarProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const hasStartedRef = useRef(false);

  const targetListed = Math.max(127, propertiesListed);
  const targetReturning = 85;
  const targetSold = 120;
  const targetClients = 400;

  const [counts, setCounts] = useState([0, 0, 0, 0]);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) {
      const id = window.requestAnimationFrame(() => {
        setCounts([targetListed, targetReturning, targetSold, targetClients]);
      });
      return () => window.cancelAnimationFrame(id);
    }

    let rafParallax: number | null = null;
    let rafCount: number | null = null;

    const updateParallax = () => {
      rafParallax = null;
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track) return;

      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const offset = (rect.top - vh * 0.5) * -0.05;
      const clamped = Math.max(-22, Math.min(22, offset));
      track.style.transform = `translate3d(0, ${clamped.toFixed(1)}px, 0)`;
    };

    const onScroll = () => {
      if (rafParallax === null) rafParallax = window.requestAnimationFrame(updateParallax);
    };

    updateParallax();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    const targets = [targetListed, targetReturning, targetSold, targetClients];
    const durations = [650, 550, 550, 650];

    const runSequentialAnimation = () => {
      let stepIndex = 0;
      let stepStart = performance.now();

      const tick = (now: number) => {
        const elapsed = now - stepStart;
        const duration = durations[stepIndex];
        const progress = Math.min(1, elapsed / duration);
        const eased = 1 - Math.pow(1 - progress, 3);

        setCounts((prev) => {
          const next = [...prev];
          next[stepIndex] = Math.round(targets[stepIndex] * eased);
          return next;
        });

        if (progress < 1) {
          rafCount = window.requestAnimationFrame(tick);
        } else {
          setCounts((prev) => {
            const next = [...prev];
            next[stepIndex] = targets[stepIndex];
            return next;
          });
          stepIndex += 1;
          if (stepIndex < targets.length) {
            stepStart = performance.now();
            rafCount = window.requestAnimationFrame(tick);
          }
        }
      };

      rafCount = window.requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting) && !hasStartedRef.current) {
          hasStartedRef.current = true;
          runSequentialAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      observer.disconnect();
      if (rafParallax !== null) window.cancelAnimationFrame(rafParallax);
      if (rafCount !== null) window.cancelAnimationFrame(rafCount);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [targetListed]);

  const stats = [
    { label: 'Properties Listed', display: `${counts[0]}` },
    { label: 'Returning Customers', display: `${counts[1]}%` },
    { label: 'Properties Sold', display: `${counts[2]}+` },
    { label: 'Clients Worked With', display: `${counts[3]}+` },
  ] as const;

  return (
    <section
      ref={sectionRef}
      aria-label="Apogee Realty Homes Key Statistics"
      className="w-full overflow-hidden border-y border-white/10 bg-[#2b304e] py-14 text-white lg:py-16"
    >
      <div
        ref={trackRef}
        className="mx-auto max-w-[1440px] px-5 will-change-transform sm:px-8 lg:px-12"
      >
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 md:gap-0 md:divide-x md:divide-white/15">
          {stats.map((stat) => (
            <div key={stat.label} className="md:px-8 first:md:pl-0 last:md:pr-0">
              <p className="font-display text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F5C400]">
                {stat.label}
              </p>
              <p className="mt-2 font-heading text-3xl font-light tabular-nums tracking-tight text-white sm:text-4xl lg:text-5xl">
                {stat.display}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
