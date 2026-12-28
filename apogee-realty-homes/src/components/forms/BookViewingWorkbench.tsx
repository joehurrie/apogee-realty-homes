'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { ArrowUpRight, BedDouble, MapPin, Maximize2 } from 'lucide-react';
import { StatusBadge } from '@/components/properties/StatusBadge';
import { KeyHomeIcon } from '@/components/ui/HouseMotifs';
import {
  APOGEE_LOCATIONS_DISPLAY,
  APOGEE_WORKING_HOURS,
  formatKesPrice,
} from '@/lib/whatsapp';
import type { Property } from '@/types/property';
import { ViewingForm } from './ViewingForm';

export interface BookViewingWorkbenchProps {
  properties: Property[];
}

const FALLBACK_VIEWING_PHOTO =
  'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1200';

/**
 * 50/50 split viewing workbench coupling a live sticky frosted-glass property preview
 * with the interactive viewing booking form.
 */
export function BookViewingWorkbench({ properties }: BookViewingWorkbenchProps) {
  const searchParams = useSearchParams();
  const initialSlug = searchParams.get('property') ?? '';
  const initialMatch = properties.find((p) => p.slug === initialSlug);

  const [selectedId, setSelectedId] = useState<string | null>(null);
  const resolvedId = selectedId !== null ? selectedId : (initialMatch?.id ?? '');
  const selectedProperty = properties.find((p) => p.id === resolvedId);

  const coverImage = selectedProperty
    ? selectedProperty.media.find((m) => m.mediaType === 'image' && m.isCover) ??
      selectedProperty.media.find((m) => m.mediaType === 'image')
    : undefined;

  return (
    <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
      {/* Left Sticky Live Preview */}
      <aside className="lg:sticky lg:top-28 lg:col-span-5">
        {selectedProperty ? (
          <div className="glass-card overflow-hidden rounded-2xl p-4">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-zinc-100">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={coverImage?.url ?? FALLBACK_VIEWING_PHOTO}
                alt={
                  coverImage?.alt_text ??
                  `${selectedProperty.title} in ${selectedProperty.location}`
                }
                title={coverImage?.seo_title ?? selectedProperty.title}
                className="h-full w-full object-cover"
              />
              <div className="absolute left-3 top-3">
                <StatusBadge status={selectedProperty.status} />
              </div>
            </div>

            <div className="p-4 sm:p-5">
              <p className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8A5E00]">
                <MapPin className="h-3.5 w-3.5 text-[#F5C400]" aria-hidden="true" />
                <span>
                  {selectedProperty.location}, {selectedProperty.region}
                </span>
              </p>

              <h2 className="mt-2 font-heading text-2xl font-semibold tracking-tight text-[#141619]">
                {selectedProperty.title}
              </h2>

              <p className="mt-2 font-heading text-xl font-medium text-[#141619]">
                {formatKesPrice(selectedProperty.priceKes, selectedProperty.listingType)}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-zinc-200 pt-4 text-xs text-zinc-600">
                {selectedProperty.bedrooms !== 'N/A' && (
                  <span className="inline-flex items-center gap-1.5">
                    <BedDouble className="h-3.5 w-3.5 text-[#8A5E00]" aria-hidden="true" />
                    <span>
                      {selectedProperty.bedrooms === 'Studio'
                        ? 'Studio'
                        : `${selectedProperty.bedrooms} Bedrooms`}
                    </span>
                  </span>
                )}
                <span className="inline-flex items-center gap-1.5">
                  <Maximize2 className="h-3.5 w-3.5 text-[#8A5E00]" aria-hidden="true" />
                  <span>{selectedProperty.areaLabel}</span>
                </span>
              </div>

              <div className="mt-6">
                <Link
                  href={`/properties/${selectedProperty.slug}`}
                  className="glass-button-gleam inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-display text-xs font-bold uppercase tracking-[0.14em]"
                >
                  <span>Inspect Full Specifications</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        ) : (
          <div className="glass-card overflow-hidden rounded-2xl p-4">
            <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-zinc-100">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={FALLBACK_VIEWING_PHOTO}
                alt="Prepared living room for scheduled inspection across Nairobi"
                title="Scheduled Site Viewing Desk"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="p-5 sm:p-6">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#F5C400] text-[#0B0C0E]">
                <KeyHomeIcon className="h-5 w-5" />
              </span>
              <h2 className="mt-4 font-heading text-2xl font-semibold tracking-tight text-[#141619]">
                Select a listing to preview details
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">
                Choose any property in the form to inspect its asking price, neighborhood, and
                availability status before locking your date.
              </p>

              <div className="mt-5 space-y-1.5 border-t border-zinc-200 pt-4 text-xs text-zinc-600">
                <p>Service Zones: {APOGEE_LOCATIONS_DISPLAY}</p>
                <p>Viewing Hours: {APOGEE_WORKING_HOURS}</p>
              </div>
            </div>
          </div>
        )}
      </aside>

      {/* Right Interactive Booking Form */}
      <div className="glass-card rounded-2xl p-7 sm:p-12 lg:col-span-7">
        <div className="mb-8 border-b border-zinc-100 pb-6">
          <h2 className="font-heading text-2xl font-semibold tracking-tight text-[#141619]">
            Viewing Request Details
          </h2>
          <p className="mt-1.5 text-sm text-zinc-600">
            Choose an on-site visit or live video walkthrough with directions shared directly over
            WhatsApp.
          </p>
        </div>

        <ViewingForm
          properties={properties}
          onPropertySelect={(id) => setSelectedId(id)}
        />
      </div>
    </div>
  );
}
