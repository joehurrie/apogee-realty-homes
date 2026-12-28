'use client';

import type { ReactNode } from 'react';
import { useMotionReveal } from './useMotionReveal';

export interface FadeUpProps {
  children: ReactNode;
  as?: 'div' | 'section' | 'article' | 'p' | 'span' | 'header';
  className?: string;
  immediate?: boolean;
  delayMs?: number;
}

/**
 * Standard viewport-triggered fade-and-translate reveal respecting reduced motion.
 */
export function FadeUp({
  children,
  as: Tag = 'div',
  className = '',
  immediate = false,
  delayMs = 0,
}: FadeUpProps) {
  const { ref, isVisible, prefersReducedMotion } = useMotionReveal<HTMLDivElement>({
    immediate,
    delayMs,
  });

  const revealed = prefersReducedMotion || isVisible;

  return (
    <Tag
      ref={ref}
      className={`${
        prefersReducedMotion
          ? 'opacity-100 translate-y-0'
          : 'transition-[opacity,transform] duration-[1000ms] ease-[cubic-bezier(0.16,1,0.3,1)]'
      } ${revealed ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'} ${className}`}
    >
      {children}
    </Tag>
  );
}
