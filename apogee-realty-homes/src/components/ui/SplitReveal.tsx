'use client';

import { useMotionReveal } from './useMotionReveal';

export interface SplitRevealProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'span';
  className?: string;
  immediate?: boolean;
  delayMs?: number;
  staggerMs?: number;
}

/**
 * Staggered editorial word-and-character reveal triggered once on viewport entry.
 * Preserves full screen-reader accessibility via aria-label on the host element.
 */
export function SplitReveal({
  text,
  as: Tag = 'h2',
  className = '',
  immediate = false,
  delayMs = 0,
  staggerMs = 22,
}: SplitRevealProps) {
  const { ref, isVisible, prefersReducedMotion } =
    useMotionReveal<HTMLHeadingElement>({
      immediate,
      delayMs,
    });

  const words = text.split(' ').filter(Boolean);
  const revealed = prefersReducedMotion || isVisible;

  let charCounter = 0;

  return (
    <Tag ref={ref} aria-label={text} className={className}>
      <span aria-hidden="true">
        {words.map((word, wordIdx) => {
          const chars = Array.from(word);
          return (
            <span
              key={`${word}-${wordIdx}`}
              className="inline-block overflow-hidden align-bottom"
            >
              {chars.map((char, charIdx) => {
                const currentIndex = charCounter++;
                return (
                  <span
                    key={`${char}-${charIdx}`}
                    style={
                      prefersReducedMotion
                        ? undefined
                        : { transitionDelay: `${currentIndex * staggerMs}ms` }
                    }
                    className={`inline-block ${
                      prefersReducedMotion
                        ? 'translate-y-0'
                        : 'transition-transform duration-[1000ms] ease-[cubic-bezier(0.16,1,0.3,1)]'
                    } ${revealed ? 'translate-y-0' : 'translate-y-full'}`}
                  >
                    {char}
                  </span>
                );
              })}
              {wordIdx < words.length - 1 ? '\u00A0' : ''}
            </span>
          );
        })}
      </span>
    </Tag>
  );
}
