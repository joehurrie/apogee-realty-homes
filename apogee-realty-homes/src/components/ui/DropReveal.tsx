'use client';

import type { ReactNode } from 'react';
import { useMotionReveal } from './useMotionReveal';

export interface DropRevealProps {
  children: ReactNode;
  className?: string;
  rounded?: boolean;
  immediate?: boolean;
  delayMs?: number;
  dropDistancePx?: number;
  initialRotateDeg?: number;
}

/**
 * Consistent scroll-triggered drop-reveal wrapper for site imagery.
 * Smoothly drops media into place with uniform timing and honors `prefers-reduced-motion`.
 */
export function DropReveal({
  children,
  className = '',
  rounded = true,
  immediate = false,
  delayMs = 0,
  dropDistancePx = 32,
  initialRotateDeg = -0.8,
}: DropRevealProps) {
  const { ref, isVisible, prefersReducedMotion } = useMotionReveal<HTMLDivElement>({
    immediate,
    delayMs,
    threshold: 0.1,
    rootMargin: '0px 0px -30px 0px',
  });

  const revealed = prefersReducedMotion || isVisible;

  const transformStyle = prefersReducedMotion
    ? 'none'
    : revealed
      ? 'translate3d(0, 0, 0) scale(1) rotate(0deg)'
      : `translate3d(0, -${dropDistancePx}px, 0) scale(1.03) rotate(${initialRotateDeg}deg)`;

  return (
    <div
      ref={ref}
      className={`overflow-hidden ${rounded ? 'rounded-2xl' : ''} ${className}`}
    >
      <div
        style={{
          transform: transformStyle,
          opacity: revealed ? 1 : 0,
        }}
        className={`h-full w-full ${
          prefersReducedMotion
            ? ''
            : 'transition-[transform,opacity] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform'
        }`}
      >
        {children}
      </div>
    </div>
  );
}
