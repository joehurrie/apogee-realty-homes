'use client';

import Link from 'next/link';
import { Bookmark, Check, ChevronRight } from 'lucide-react';
import { useShortlist } from '@/context/ShortlistContext';
import { formatKesPrice } from '@/lib/whatsapp';
import type { Property } from '@/types/property';
import { StatusBadge } from './StatusBadge';

export interface PropertyCardProps {
  property: Property;
}

const FALLBACK_CARD_PHOTO =
  'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1200';

function resolveCoverImage(property: Property) {
  const ordered = [...property.media].sort((a, b) => a.sortOrder - b.sortOrder);
  const coverImage =
    ordered.find((m) => m.mediaType === 'image' && m.isCover) ??
    ordered.find((m) => m.mediaType === 'image');
  const firstVideoThumb = ordered.find(
    (m) => m.mediaType === 'video' && m.thumbnailUrl
  );

  return {
    src: coverImage?.url ?? firstVideoThumb?.thumbnailUrl ?? FALLBACK_CARD_PHOTO,
    alt:
      coverImage?.alt_text ??
      firstVideoThumb?.alt_text ??
      `${property.title} in ${property.location}, Nairobi`,
    title: coverImage?.seo_title ?? firstVideoThumb?.seo_title ?? property.title,
  };
}

function formatMetaSummary(property: Property): string {
  const parts = [property.location];
  if (property.bedrooms !== 'N/A') {
    parts.push(
      property.bedrooms === 'Studio' ? 'Studio' : `${property.bedrooms} Bed`
    );
  } else {
    parts.push(property.propertyType);
  }
  parts.push(property.areaLabel);
  return parts.join(' · ');
}

/**
 * Property card modeled directly on reference/properties.jpg:
 * Uniform aspect-[4/3] architectural frame with a bottom frosted-white glass overlay panel,
 * clean typographic hierarchy, and a circular frosted yellow chevron button.
 */
export function PropertyCard({ property }: PropertyCardProps) {
  const { hasItem, toggleItem } = useShortlist();
  const saved = hasItem(property.slug);
  const cover = resolveCoverImage(property);
  const detailHref = `/properties/${property.slug}`;

  return (
    <article className="glass-card card-glass-hover group relative flex h-full flex-col overflow-hidden rounded-2xl p-0">
      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#F5F6F8]">
        <Link href={detailHref} className="block h-full w-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={cover.src}
            alt={cover.alt}
            title={cover.title}
            loading="lazy"
            className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.05]"
          />
        </Link>

        {/* Top Bar: Listing status & minimalist frosted shortlist toggle */}
        <div className="pointer-events-none absolute inset-x-4 top-4 flex items-center justify-between gap-2">
          <StatusBadge status={property.status} />

          <button
            type="button"
            onClick={() => toggleItem(property.slug)}
            aria-pressed={saved}
            aria-label={
              saved
                ? `Remove ${property.title} from shortlist`
                : `Save ${property.title} to shortlist`
            }
            className={`pointer-events-auto inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-display text-[10px] font-bold uppercase tracking-[0.14em] ${
              saved ? 'glass-button-gleam' : 'glass-button'
            }`}
          >
            {saved ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Saved</span>
              </>
            ) : (
              <>
                <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Save</span>
              </>
            )}
          </button>
        </div>

        {/* Bottom frosted-white glass bar inspired directly by reference/properties.jpg */}
        <div className="absolute inset-x-3 bottom-3 rounded-2xl border border-white/90 bg-white/82 p-4 shadow-[0_14px_34px_-12px_rgba(20,22,25,0.22)] backdrop-blur-xl transition-transform duration-300 group-hover:-translate-y-0.5 sm:px-5 sm:py-4">
          <div className="flex items-center justify-between gap-4">
            <div className="min-w-0 flex-1">
              <h3 className="truncate font-heading text-lg font-bold tracking-tight text-[#141619]">
                <Link
                  href={detailHref}
                  className="transition-colors hover:text-[#8A5E00]"
                >
                  {property.title}
                </Link>
              </h3>

              <p className="mt-0.5 truncate text-xs font-medium text-zinc-600">
                {formatMetaSummary(property)}
              </p>

              <p className="mt-2 font-heading text-sm font-bold text-[#141619]">
                {formatKesPrice(property.priceKes, property.listingType)}
              </p>
            </div>

            <Link
              href={detailHref}
              aria-label={`View ${property.title}`}
              className="glass-button-gleam inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full"
            >
              <ChevronRight
                className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
