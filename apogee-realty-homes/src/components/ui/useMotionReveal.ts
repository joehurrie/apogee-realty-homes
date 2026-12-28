'use client';

import { useEffect, useRef, useState } from 'react';

export interface UseMotionRevealOptions {
  immediate?: boolean;
  delayMs?: number;
  threshold?: number;
  rootMargin?: string;
}

/**
 * Hydration-safe hook that tracks `prefers-reduced-motion` and triggers
 * a one-time viewport entry reveal via IntersectionObserver.
 */
export function useMotionReveal<T extends HTMLElement = HTMLDivElement>({
  immediate = false,
  delayMs = 0,
  threshold = 0.12,
  rootMargin = '0px 0px -40px 0px',
}: UseMotionRevealOptions = {}) {
  const ref = useRef<T | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncPreference = () => {
      const reduced = mediaQuery.matches;
      setPrefersReducedMotion(reduced);
      if (reduced) {
        setIsVisible(true);
      }
    };

    syncPreference();
    mediaQuery.addEventListener('change', syncPreference);

    let timerId: number | undefined;
    let observer: IntersectionObserver | undefined;

    if (mediaQuery.matches) {
      return () => {
        mediaQuery.removeEventListener('change', syncPreference);
      };
    }

    if (immediate) {
      timerId = window.setTimeout(() => {
        setIsVisible(true);
      }, delayMs);
    } else if (ref.current) {
      const node = ref.current;
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              if (delayMs > 0) {
                timerId = window.setTimeout(() => setIsVisible(true), delayMs);
              } else {
                setIsVisible(true);
              }
              observer?.unobserve(node);
            }
          }
        },
        { threshold, rootMargin }
      );
      observer.observe(node);
    }

    return () => {
      mediaQuery.removeEventListener('change', syncPreference);
      if (timerId !== undefined) window.clearTimeout(timerId);
      observer?.disconnect();
    };
  }, [immediate, delayMs, threshold, rootMargin]);

  return { ref, isVisible, prefersReducedMotion };
}
