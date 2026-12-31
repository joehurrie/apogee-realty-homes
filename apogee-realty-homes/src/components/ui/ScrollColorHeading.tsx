'use client';

import { useEffect, useRef, useState } from 'react';

export interface ScrollColorHeadingProps {
  text: string;
  className?: string;
  as?: 'h2' | 'h3' | 'p';
}

const START_RGB = { r: 43, g: 48, b: 78 }; // #2b304e
const END_RGB = { r: 245, g: 196, b: 0 }; // #F5C400

function clamp01(value: number) {
  return Math.max(0, Math.min(1, value));
}

/**
 * Scroll-linked color interpolation transitioning from complementary navy (#2b304e)
 * into brand yellow (#F5C400) as the element scrolls through the viewport.
 */
export function ScrollColorHeading({
  text,
  className = '',
  as: Tag = 'h2',
}: ScrollColorHeadingProps) {
  const ref = useRef<HTMLHeadingElement | null>(null);
  const [color, setColor] = useState('#2b304e');

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return;

    let rafId: number | null = null;

    const update = () => {
      rafId = null;
      const el = ref.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const p = clamp01((vh * 0.85 - rect.top) / (vh * 0.65));

      const r = Math.round(START_RGB.r + (END_RGB.r - START_RGB.r) * p);
      const g = Math.round(START_RGB.g + (END_RGB.g - START_RGB.g) * p);
      const b = Math.round(START_RGB.b + (END_RGB.b - START_RGB.b) * p);
      setColor(`rgb(${r}, ${g}, ${b})`);
    };

    const onScroll = () => {
      if (rafId === null) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <Tag
      ref={ref}
      style={{ color }}
      className={`transition-colors duration-75 ${className}`}
    >
      {text}
    </Tag>
  );
}
