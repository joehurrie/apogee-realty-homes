'use client';

import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { PropertyMedia } from '@/types/property';

export interface PropertyFilmstripGalleryProps {
  photos: PropertyMedia[];
  title: string;
}

/**
 * Interactive horizontal photo filmstrip with prev/next controls and yellow progress indicator.
 * Modeled on reference/single property.jfif while preserving native image metadata attributes.
 */
export function PropertyFilmstripGallery({
  photos,
  title,
}: PropertyFilmstripGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (photos.length === 0) {
    return null;
  }

  const clampedIndex = activeIndex >= photos.length ? 0 : activeIndex;
  const activePhoto = photos[clampedIndex];
  const progressPercent = Math.round(((clampedIndex + 1) / photos.length) * 100);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev <= 0 ? photos.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev >= photos.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="space-y-6">
      {/* Header row with controls */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-heading text-2xl font-normal tracking-tight text-[#141619] sm:text-3xl">
            Photo Walkthrough
          </h2>
          <p className="mt-1 text-sm text-zinc-600">
            {activePhoto.seo_title || `${title} — frame ${clampedIndex + 1}`}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <span className="font-display text-xs font-medium text-zinc-500">
            {clampedIndex + 1} / {photos.length}
          </span>
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous property photo"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-white text-[#141619] transition-colors hover:border-[#F5C400] hover:bg-[#FEF8DB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C400]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next property photo"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#F5C400] text-[#0B0C0E] transition-colors hover:bg-[#FFD426] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C400]"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Main focal frame + adjacent peek filmstrip on wide viewports */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="relative overflow-hidden rounded-2xl bg-[#F5F6F8] lg:col-span-8">
          <div className="aspect-[16/10] w-full overflow-hidden">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={activePhoto.url}
              alt={activePhoto.alt_text}
              title={activePhoto.seo_title}
              className="h-full w-full object-cover transition-transform duration-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:col-span-4 lg:grid-cols-1">
          {photos.slice(0, 4).map((photo, idx) => {
            const selected = idx === clampedIndex;
            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`View photo ${idx + 1}: ${photo.seo_title}`}
                className={`group relative flex items-center gap-3 overflow-hidden rounded-xl border p-2 text-left transition-all ${
                  selected
                    ? 'border-[#F5C400] bg-[#FEF8DB]'
                    : 'border-zinc-200 bg-white hover:border-[#F5C400]/60'
                }`}
              >
                <div className="h-16 w-24 shrink-0 overflow-hidden rounded-lg bg-zinc-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={photo.url}
                    alt={photo.alt_text}
                    title={photo.seo_title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="min-w-0 flex-1 pr-2">
                  <p className="truncate font-display text-xs font-medium text-[#141619]">
                    {photo.seo_title || `Photo ${idx + 1}`}
                  </p>
                  <p className="mt-0.5 line-clamp-1 text-[11px] text-zinc-500">
                    {photo.alt_text}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Extra thumbnails when more than 4 photos exist */}
      {photos.length > 4 && (
        <div className="flex gap-3 overflow-x-auto pb-2">
          {photos.map((photo, idx) => {
            const selected = idx === clampedIndex;
            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Select photo ${idx + 1}`}
                className={`relative h-16 w-28 shrink-0 overflow-hidden rounded-xl transition-all ${
                  selected
                    ? 'ring-2 ring-[#F5C400] ring-offset-2'
                    : 'opacity-70 hover:opacity-100'
                }`}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photo.url}
                  alt={photo.alt_text}
                  title={photo.seo_title}
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </button>
            );
          })}
        </div>
      )}

      {/* Clean yellow progress bar matching reference filmstrip indicator */}
      <div
        className="h-1 w-full overflow-hidden rounded-full bg-zinc-200"
        role="progressbar"
        aria-valuenow={clampedIndex + 1}
        aria-valuemin={1}
        aria-valuemax={photos.length}
      >
        <div
          className="h-full rounded-full bg-[#F5C400] transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>
    </div>
  );
}
