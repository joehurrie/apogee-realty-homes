'use client';

import { useEffect, useRef, useState } from 'react';

export interface ParallaxImageProps {
  src: string;
  alt: string;
  title?: string;
  speed?: number;
  rotateSpeed?: number;
  className?: string;
  imgClassName?: string;
  loading?: 'eager' | 'lazy';
}

/**
 * Scroll-driven vertical parallax and optional micro-rotation inside a bounded overflow container.
 * Automatically disables transforms when `prefers-reduced-motion: reduce` is active.
 */
export function ParallaxImage({
  src,
  alt,
  title,
  speed = 0.1,
  rotateSpeed = 0,
  className = '',
  imgClassName = '',
  loading = 'lazy',
}: ParallaxImageProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncPreference = () => {
      setPrefersReducedMotion(mediaQuery.matches);
      if (mediaQuery.matches && imgRef.current) {
        imgRef.current.style.transform = 'none';
      }
    };

    syncPreference();
    mediaQuery.addEventListener('change', syncPreference);

    if (mediaQuery.matches) {
      return () => mediaQuery.removeEventListener('change', syncPreference);
    }

    let rafId: number | null = null;

    const updatePosition = () => {
      rafId = null;
      const container = containerRef.current;
      const image = imgRef.current;
      if (!container || !image) return;

      const rect = container.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        const viewportCenterOffset = rect.top - window.innerHeight * 0.5;
        const clampedOffset = Math.max(-48, Math.min(48, viewportCenterOffset * speed));
        const clampedRotate =
          rotateSpeed !== 0
            ? Math.max(-3.5, Math.min(3.5, viewportCenterOffset * rotateSpeed))
            : 0;
        const scale = rotateSpeed !== 0 ? 1.14 : 1.1;
        image.style.transform = `translate3d(0, ${clampedOffset.toFixed(1)}px, 0) rotate(${clampedRotate.toFixed(2)}deg) scale(${scale})`;
      }
    };

    const onScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updatePosition);
      }
    };

    updatePosition();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      mediaQuery.removeEventListener('change', syncPreference);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [speed, rotateSpeed]);

  return (
    <div ref={containerRef} className={`relative overflow-hidden ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        title={title}
        loading={loading}
        className={`h-full w-full object-cover object-center will-change-transform ${
          prefersReducedMotion ? 'scale-100' : 'scale-[1.08]'
        } ${imgClassName}`}
      />
    </div>
  );
}
