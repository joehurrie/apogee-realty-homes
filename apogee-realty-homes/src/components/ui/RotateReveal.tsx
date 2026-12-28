'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { useMotionReveal } from './useMotionReveal';

export interface RotateRevealProps {
  children: ReactNode;
  className?: string;
  initialRotateDeg?: number;
  targetRotateDeg?: number;
  scrollParallaxSpeed?: number;
  scrollRotateDeg?: number;
  immediate?: boolean;
  delayMs?: number;
}

/**
 * Dynamic reveal + rotate + optional scroll-linked parallax/tilt container.
 * Animates rotation, scale, and translation cleanly while honoring `prefers-reduced-motion`.
 */
export function RotateReveal({
  children,
  className = '',
  initialRotateDeg = -3,
  targetRotateDeg = 0,
  scrollParallaxSpeed = 0,
  scrollRotateDeg = 0,
  immediate = false,
  delayMs = 0,
}: RotateRevealProps) {
  const { ref: revealRef, isVisible, prefersReducedMotion } =
    useMotionReveal<HTMLDivElement>({
      immediate,
      delayMs,
    });
  const scrollLayerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (
      prefersReducedMotion ||
      (scrollParallaxSpeed === 0 && scrollRotateDeg === 0)
    ) {
      if (scrollLayerRef.current) {
        scrollLayerRef.current.style.transform = 'none';
      }
      return;
    }

    let rafId: number | null = null;

    const update = () => {
      rafId = null;
      const host = revealRef.current;
      const layer = scrollLayerRef.current;
      if (!host || !layer) return;

      const rect = host.getBoundingClientRect();
      if (rect.top < window.innerHeight + 120 && rect.bottom > -120) {
        const progress =
          (window.innerHeight * 0.5 - (rect.top + rect.height * 0.5)) /
          Math.max(1, window.innerHeight);
        const clamped = Math.max(-1, Math.min(1, progress));
        const yOffset = clamped * scrollParallaxSpeed * 60;
        const rot = clamped * scrollRotateDeg;
        layer.style.transform = `translate3d(0, ${yOffset.toFixed(1)}px, 0) rotate(${rot.toFixed(2)}deg)`;
      }
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion, revealRef, scrollParallaxSpeed, scrollRotateDeg]);

  const revealed = prefersReducedMotion || isVisible;

  const transformValue = prefersReducedMotion
    ? 'none'
    : revealed
      ? `translate3d(0, 0, 0) rotate(${targetRotateDeg}deg) scale(1)`
      : `translate3d(0, 28px, 0) rotate(${initialRotateDeg}deg) scale(0.95)`;

  return (
    <div ref={revealRef} className={className}>
      <div
        style={{
          transform: transformValue,
          opacity: revealed ? 1 : 0,
        }}
        className={
          prefersReducedMotion
            ? ''
            : 'transition-[transform,opacity] duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform'
        }
      >
        <div ref={scrollLayerRef} className="will-change-transform">
          {children}
        </div>
      </div>
    </div>
  );
}
