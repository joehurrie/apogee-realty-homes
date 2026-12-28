'use client';

import type { ReactNode } from 'react';
import { useMotionReveal } from './useMotionReveal';

export interface SlideInRevealProps {
  children: ReactNode;
  direction?: 'left' | 'right';
  distancePx?: number;
  className?: string;
  immediate?: boolean;
  delayMs?: number;
}

/**
 * Directional GPU-accelerated slide-in wrapper triggered on viewport entry.
 * Ideal for opposing left/right imagery that settles together cleanly at the center.
 */
export function SlideInReveal({
  children,
  direction = 'left',
  distancePx = 68,
  className = '',
  immediate = false,
  delayMs = 0,
}: SlideInRevealProps) {
  const { ref, isVisible, prefersReducedMotion } = useMotionReveal<HTMLDivElement>({
    immediate,
    delayMs,
    threshold: 0.14,
    rootMargin: '0px 0px -40px 0px',
  });

  const revealed = prefersReducedMotion || isVisible;
  const offsetX = direction === 'left' ? -distancePx : distancePx;

  const transformStyle = prefersReducedMotion
    ? 'none'
    : revealed
      ? 'translate3d(0, 0, 0) scale(1)'
      : `translate3d(${offsetX}px, 0, 0) scale(0.97)`;

  return (
    <div
      ref={ref}
      style={{
        transform: transformStyle,
        opacity: revealed ? 1 : 0,
      }}
      className={`${
        prefersReducedMotion
          ? ''
          : 'transition-[transform,opacity] duration-[1000ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform'
      } ${className}`}
    >
      {children}
    </div>
  );
}
