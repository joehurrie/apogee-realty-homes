'use client';

import { useMotionReveal } from './useMotionReveal';

export interface SectionRuleProps {
  variant?: 'light' | 'dark' | 'gleam' | 'gleam-dotted';
  className?: string;
  immediate?: boolean;
  delayMs?: number;
}

/**
 * Expanding horizontal dividing rule triggered once on viewport entry.
 * Supports hairline solid rules and brand-yellow dotted divider lines.
 */
export function SectionRule({
  variant = 'light',
  className = '',
  immediate = false,
  delayMs = 0,
}: SectionRuleProps) {
  const { ref, isVisible, prefersReducedMotion } = useMotionReveal<HTMLDivElement>({
    immediate,
    delayMs,
  });

  const revealed = prefersReducedMotion || isVisible;

  if (variant === 'gleam-dotted') {
    return (
      <div ref={ref} aria-hidden="true" className={`w-full overflow-hidden ${className}`}>
        <div
          className={`h-0 w-full origin-left border-b-2 border-dotted border-[#F5C400] ${
            prefersReducedMotion
              ? 'scale-x-100'
              : 'transition-transform duration-[1300ms] ease-[cubic-bezier(0.16,1,0.3,1)]'
          } ${revealed ? 'scale-x-100' : 'scale-x-0'}`}
        />
      </div>
    );
  }

  const lineColorMap: Record<
    Exclude<NonNullable<SectionRuleProps['variant']>, 'gleam-dotted'>,
    string
  > = {
    light: 'bg-zinc-200',
    dark: 'bg-white/15',
    gleam: 'bg-[#F5C400]',
  };
  const lineColor = lineColorMap[variant];

  return (
    <div ref={ref} aria-hidden="true" className={`w-full overflow-hidden ${className}`}>
      <div
        className={`h-px w-full origin-left ${lineColor} ${
          prefersReducedMotion
            ? 'scale-x-100'
            : 'transition-transform duration-[1300ms] ease-[cubic-bezier(0.16,1,0.3,1)]'
        } ${revealed ? 'scale-x-100' : 'scale-x-0'}`}
      />
    </div>
  );
}
