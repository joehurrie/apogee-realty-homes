'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, MapPin } from 'lucide-react';
import { PropertyCard } from '@/components/properties';
import type { Property } from '@/types/property';

interface NeighborhoodTarget {
  id: string;
  label: string;
  query: string;
  lat: number;
  lng: number;
  zoom: number;
}

const NEIGHBORHOOD_TARGETS: readonly NeighborhoodTarget[] = [
  {
    id: 'ALL',
    label: 'All Nairobi',
    query: 'Nairobi, Kenya',
    lat: -1.2864,
    lng: 36.8172,
    zoom: 12,
  },
  {
    id: 'Kilimani',
    label: 'Kilimani',
    query: 'Kilimani, Nairobi, Kenya',
    lat: -1.2921,
    lng: 36.7832,
    zoom: 14,
  },
  {
    id: 'Westlands',
    label: 'Westlands',
    query: 'Westlands, Nairobi, Kenya',
    lat: -1.2684,
    lng: 36.8111,
    zoom: 14,
  },
  {
    id: 'Kileleshwa',
    label: 'Kileleshwa',
    query: 'Kileleshwa, Nairobi, Kenya',
    lat: -1.2815,
    lng: 36.781,
    zoom: 14,
  },
  {
    id: 'Lavington',
    label: 'Lavington',
    query: 'Lavington, Nairobi, Kenya',
    lat: -1.2784,
    lng: 36.7685,
    zoom: 14,
  },
  {
    id: 'Karen',
    label: 'Karen',
    query: 'Karen, Nairobi, Kenya',
    lat: -1.3192,
    lng: 36.7062,
    zoom: 13,
  },
  {
    id: 'Runda',
    label: 'Runda',
    query: 'Runda, Nairobi, Kenya',
    lat: -1.2134,
    lng: 36.8152,
    zoom: 14,
  },
] as const;

export interface NairobiNeighborhoodMapProps {
  properties: Property[];
}

/**
 * Google Maps-powered interactive Nairobi neighborhood explorer.
 * Selecting Kilimani, Westlands, Kileleshwa (or any Nairobi corridor) pans & zooms
 * the map smoothly to that area, highlights matching pins, and filters displayed properties.
 */
export function NairobiNeighborhoodMap({
  properties,
}: NairobiNeighborhoodMapProps) {
  const [selectedId, setSelectedId] = useState<string>('ALL');

  const activeTarget = useMemo(
    () =>
      NEIGHBORHOOD_TARGETS.find((t) => t.id === selectedId) ??
      NEIGHBORHOOD_TARGETS[0],
    [selectedId]
  );

  const filteredProperties = useMemo(() => {
    if (selectedId === 'ALL') return properties.slice(0, 3);
    const matching = properties.filter(
      (p) => p.location.trim().toLowerCase() === selectedId.toLowerCase()
    );
    return matching;
  }, [properties, selectedId]);

  const mapEmbedUrl = `https://maps.google.com/maps?q=${encodeURIComponent(
    activeTarget.query
  )}&ll=${activeTarget.lat},${activeTarget.lng}&z=${activeTarget.zoom}&output=embed`;

  return (
    <section
      aria-label="Browse Properties by Location"
      className="w-full bg-[#F5F6F8] py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="type-heading font-bold text-[#2b304e]">
              Browse Properties by Location
            </h2>
            <p className="type-body mt-2 max-w-2xl text-zinc-600">
              Select an area in Nairobi to explore available homes and neighborhood coverage.
            </p>
          </div>

          <Link
            href={
              selectedId === 'ALL'
                ? '/properties'
                : `/properties?location=${encodeURIComponent(selectedId)}`
            }
            className="btn-white inline-flex w-fit items-center gap-2 rounded-full px-6 py-3 font-display text-xs font-semibold uppercase tracking-[0.14em]"
          >
            <span>
              {selectedId === 'ALL'
                ? 'View All Nairobi Listings'
                : `View ${selectedId} Listings`}
            </span>
            <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
          </Link>
        </div>

        {/* Neighborhood selector tabs — secondary styling */}
        <div
          role="group"
          aria-label="Select Nairobi neighborhood on map"
          className="mt-8 flex flex-wrap items-center gap-2.5"
        >
          {NEIGHBORHOOD_TARGETS.map((target) => {
            const active = target.id === selectedId;
            return (
              <button
                key={target.id}
                type="button"
                onClick={() => setSelectedId(target.id)}
                aria-pressed={active}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-display text-[10px] font-semibold uppercase tracking-[0.14em] transition-all duration-300 ${
                  active
                    ? 'border-[#2b304e] bg-[#2b304e] text-white shadow-sm'
                    : 'border-[#2b304e]/20 bg-white text-[#2b304e] hover:border-[#2b304e]'
                }`}
              >
                <MapPin
                  className={`h-3.5 w-3.5 ${active ? 'text-[#F5C400]' : 'text-[#2b304e]'}`}
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span>{target.label}</span>
              </button>
            );
          })}
        </div>

        {/* Google Maps-powered Interactive Map Frame — cropped to hide View on Google overlay */}
        <div className="relative mt-8 overflow-hidden rounded-3xl border border-[#2b304e]/15 bg-white shadow-[0_24px_60px_-24px_rgba(43,48,78,0.2)]">
          <div className="relative h-[420px] w-full overflow-hidden sm:h-[460px]">
            <iframe
              key={activeTarget.id}
              title={`Google Map of ${activeTarget.label}`}
              src={mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute -top-14 left-0 h-[calc(100%+5.5rem)] w-full border-0 transition-opacity duration-500"
            />

            {/* Softly pulsing yellow regional heartbeat dots over general Nairobi areas */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10"
            >
              {(selectedId === 'ALL' || selectedId === 'Westlands') && (
                <div className="absolute left-[42%] top-[34%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                  <span className="relative flex h-6 w-6 items-center justify-center">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F5C400] opacity-60" />
                    <span className="relative inline-flex h-3.5 w-3.5 rounded-full border-2 border-[#2b304e] bg-[#F5C400]" />
                  </span>
                  <span className="mt-1 rounded-full bg-[#2b304e]/90 px-2 py-0.5 font-display text-[9px] font-bold uppercase tracking-[0.14em] text-[#F5C400]">
                    Westlands
                  </span>
                </div>
              )}
              {(selectedId === 'ALL' || selectedId === 'Kilimani') && (
                <div className="absolute left-[49%] top-[53%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                  <span className="relative flex h-6 w-6 items-center justify-center">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F5C400] opacity-60" />
                    <span className="relative inline-flex h-3.5 w-3.5 rounded-full border-2 border-[#2b304e] bg-[#F5C400]" />
                  </span>
                  <span className="mt-1 rounded-full bg-[#2b304e]/90 px-2 py-0.5 font-display text-[9px] font-bold uppercase tracking-[0.14em] text-[#F5C400]">
                    Kilimani
                  </span>
                </div>
              )}
              {(selectedId === 'ALL' || selectedId === 'Kileleshwa') && (
                <div className="absolute left-[44%] top-[46%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                  <span className="relative flex h-6 w-6 items-center justify-center">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F5C400] opacity-60" />
                    <span className="relative inline-flex h-3.5 w-3.5 rounded-full border-2 border-[#2b304e] bg-[#F5C400]" />
                  </span>
                  <span className="mt-1 rounded-full bg-[#2b304e]/90 px-2 py-0.5 font-display text-[9px] font-bold uppercase tracking-[0.14em] text-[#F5C400]">
                    Kileleshwa
                  </span>
                </div>
              )}
              {(selectedId === 'ALL' || selectedId === 'Karen') && (
                <div className="absolute left-[29%] top-[68%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                  <span className="relative flex h-6 w-6 items-center justify-center">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F5C400] opacity-60" />
                    <span className="relative inline-flex h-3.5 w-3.5 rounded-full border-2 border-[#2b304e] bg-[#F5C400]" />
                  </span>
                  <span className="mt-1 rounded-full bg-[#2b304e]/90 px-2 py-0.5 font-display text-[9px] font-bold uppercase tracking-[0.14em] text-[#F5C400]">
                    Karen
                  </span>
                </div>
              )}
              {(selectedId === 'ALL' || selectedId === 'Runda') && (
                <div className="absolute left-[57%] top-[24%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                  <span className="relative flex h-6 w-6 items-center justify-center">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F5C400] opacity-60" />
                    <span className="relative inline-flex h-3.5 w-3.5 rounded-full border-2 border-[#2b304e] bg-[#F5C400]" />
                  </span>
                  <span className="mt-1 rounded-full bg-[#2b304e]/90 px-2 py-0.5 font-display text-[9px] font-bold uppercase tracking-[0.14em] text-[#F5C400]">
                    Runda
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Filtered Property Cards matching selected neighborhood */}
        <div className="mt-10">
          {filteredProperties.length > 0 ? (
            <>
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                {filteredProperties.slice(0, 3).map((property) => (
                  <PropertyCard key={property.id} property={property} />
                ))}
              </div>
              <div className="mt-8 flex justify-end">
                <Link
                  href={
                    selectedId === 'ALL'
                      ? '/properties'
                      : `/properties?location=${encodeURIComponent(selectedId)}`
                  }
                  className="btn-white inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-display text-xs font-semibold uppercase tracking-[0.14em]"
                >
                  <span>View More</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                </Link>
              </div>
            </>
          ) : (
            <div className="glass-card rounded-2xl p-8 text-center">
              <p className="font-heading text-lg font-semibold text-[#2b304e]">
                No featured listings currently pinned in {activeTarget.label}.
              </p>
              <p className="mt-1.5 text-sm text-zinc-600">
                Select another Nairobi neighborhood or browse the full catalog for upcoming units.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
