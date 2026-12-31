'use client';

import type { ReactNode } from 'react';
import { useMotionReveal } from './useMotionReveal';

export interface CurtainRevealProps {
  children: ReactNode;
  className?: string;
  variant?: 'cream' | 'dark' | 'muted' | 'gleam';
  direction?: 'bottom' | 'left';
  immediate?: boolean;
  delayMs?: number;
}

/**
 * Curtain image reveal using cubic-bezier(0.86, 0, 0.07, 1) wipe
 * paired with a subtle inner scale-out (1.15 -> 1) and gentle angle settle.
 */
export function CurtainReveal({
  children,
  className = '',
  variant = 'cream',
  direction = 'bottom',
  immediate = false,
  delayMs = 0,
}: CurtainRevealProps) {
  const { ref, isVisible, prefersReducedMotion } = useMotionReveal<HTMLDivElement>({
    immediate,
    delayMs,
  });

  const curtainColorMap: Record<NonNullable<CurtainRevealProps['variant']>, string> = {
    cream: 'bg-white',
    muted: 'bg-[#F5F6F8]',
    dark: 'bg-[#2b304e]',
    gleam: 'bg-[#F5C400]',
  };

  const curtainColor = curtainColorMap[variant];
  const revealed = prefersReducedMotion || isVisible;

  const originClass = direction === 'left' ? 'origin-right' : 'origin-bottom';
  const wipeClass =
    direction === 'left'
      ? revealed
        ? 'scale-x-0'
        : 'scale-x-100'
      : revealed
        ? 'scale-y-0'
        : 'scale-y-100';

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -inset-px z-10 ${originClass} ${curtainColor} ${
          prefersReducedMotion
            ? 'scale-0'
            : 'transition-transform duration-[1300ms] ease-[cubic-bezier(0.86,0,0.07,1)]'
        } ${wipeClass}`}
      />
      <div
        className={`h-full w-full ${
          prefersReducedMotion
            ? 'scale-100 rotate-0'
            : 'transition-transform duration-[2000ms] ease-[cubic-bezier(0.16,1,0.3,1)]'
        } ${revealed ? 'scale-100 rotate-0' : 'scale-[1.14] rotate-[1deg]'}`}
      >
        {children}
      </div>
    </div>
  );
}
