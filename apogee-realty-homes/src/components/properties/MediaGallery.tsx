'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, Film, Image as ImageIcon, Play } from 'lucide-react';
import { DropReveal } from '@/components/ui/DropReveal';
import type { PropertyMedia } from '@/types/property';

export interface MediaGalleryProps {
  media: PropertyMedia[];
  propertyTitle: string;
}

export function MediaGallery({ media, propertyTitle }: MediaGalleryProps) {
  const orderedMedia = [...media].sort((a, b) => {
    if (a.isCover !== b.isCover) return a.isCover ? -1 : 1;
    return a.sortOrder - b.sortOrder;
  });

  const [activeIndex, setActiveIndex] = useState(0);
  const activeItem = orderedMedia[activeIndex] ?? orderedMedia[0];

  if (!activeItem) {
    return (
      <div className="flex aspect-[16/10] w-full items-center justify-center rounded-2xl bg-zinc-100 text-xs font-display uppercase tracking-[0.2em] text-zinc-500">
        Media gallery coming soon for {propertyTitle}
      </div>
    );
  }

  const goToPrevious = () => {
    setActiveIndex((prev) => (prev === 0 ? orderedMedia.length - 1 : prev - 1));
  };

  const goToNext = () => {
    setActiveIndex((prev) => (prev === orderedMedia.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="space-y-5">
      <figure>
        <DropReveal immediate className="relative aspect-[16/10] w-full bg-zinc-100">
          {activeItem.mediaType === 'video' ? (
            <video
              key={activeItem.id}
              src={activeItem.url}
              poster={activeItem.thumbnailUrl ?? undefined}
              controls
              preload="metadata"
              playsInline
              aria-label={activeItem.alt_text}
              title={activeItem.seo_title}
              className="h-full w-full rounded-2xl object-cover bg-black"
            >
              <track kind="captions" label={activeItem.seo_title} />
              Your browser does not support embedded walkthrough video playback.
            </video>
          ) : (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={activeItem.url}
              alt={activeItem.alt_text}
              title={activeItem.seo_title}
              width={activeItem.width ?? undefined}
              height={activeItem.height ?? undefined}
              className="h-full w-full rounded-2xl object-cover"
            />
          )}

          {orderedMedia.length > 1 && (
            <>
              <button
                type="button"
                onClick={goToPrevious}
                aria-label="Previous media item"
                className="absolute left-3.5 top-1/2 -translate-y-1/2 rounded-full bg-white/95 p-2.5 text-[#141619] shadow-md backdrop-blur-sm transition-colors hover:bg-[#F5C400] hover:text-[#0B0C0E]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={goToNext}
                aria-label="Next media item"
                className="absolute right-3.5 top-1/2 -translate-y-1/2 rounded-full bg-white/95 p-2.5 text-[#141619] shadow-md backdrop-blur-sm transition-colors hover:bg-[#F5C400] hover:text-[#0B0C0E]"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </>
          )}

          <div className="pointer-events-none absolute bottom-3.5 left-3.5 inline-flex items-center gap-2 rounded-full bg-white/95 px-3.5 py-1.5 font-display text-[10px] font-semibold uppercase tracking-[0.16em] text-[#141619] shadow-sm backdrop-blur-sm">
            {activeItem.mediaType === 'video' ? (
              <>
                <Film className="h-3.5 w-3.5 text-[#8A5E00]" aria-hidden="true" />
                <span>Video Tour</span>
              </>
            ) : (
              <>
                <ImageIcon className="h-3.5 w-3.5 text-[#8A5E00]" aria-hidden="true" />
                <span>
                  Photo {activeIndex + 1} of {orderedMedia.length}
                </span>
              </>
            )}
          </div>
        </DropReveal>

        <figcaption className="pt-4">
          <p className="font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#8A5E00]">
            {activeItem.seo_title}
          </p>
          <p className="mt-1 text-sm font-light leading-relaxed text-zinc-600">
            {activeItem.seo_description}
          </p>
        </figcaption>
      </figure>

      {orderedMedia.length > 1 && (
        <div
          role="tablist"
          aria-label="Property gallery media selector"
          className="grid grid-cols-3 gap-3 sm:grid-cols-5 lg:grid-cols-6"
        >
          {orderedMedia.map((item, idx) => {
            const isSelected = idx === activeIndex;
            const thumbSrc =
              item.mediaType === 'video' ? item.thumbnailUrl : item.url;

            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-label={`${item.mediaType === 'video' ? 'Video tour' : 'Photo'}: ${item.seo_title}`}
                onClick={() => setActiveIndex(idx)}
                className={`group relative aspect-[16/10] overflow-hidden rounded-2xl text-left transition-all ${
                  isSelected
                    ? 'ring-2 ring-[#F5C400] ring-offset-2'
                    : 'opacity-75 hover:opacity-100'
                }`}
              >
                {thumbSrc ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src={thumbSrc}
                    alt={item.alt_text}
                    title={item.seo_title}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-zinc-900 text-white">
                    <Film className="h-5 w-5" aria-hidden="true" />
                  </div>
                )}

                {item.mediaType === 'video' && (
                  <span className="absolute inset-0 flex items-center justify-center bg-black/30 text-white">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#F5C400] text-[#0B0C0E]">
                      <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                    </span>
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
