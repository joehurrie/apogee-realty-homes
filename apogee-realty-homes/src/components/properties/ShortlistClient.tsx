'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import { ArrowRight, Calendar, MessageCircle, Trash2, X } from 'lucide-react';
import { useShortlist } from '@/context/ShortlistContext';
import {
  buildShortlistWhatsAppMessage,
  buildWhatsAppUrl,
  formatKesPrice,
} from '@/lib/whatsapp';
import type { Property } from '@/types/property';
import { StatusBadge } from './StatusBadge';

export interface ShortlistClientProps {
  allProperties: Property[];
  siteUrl: string;
}

export function ShortlistClient({
  allProperties,
  siteUrl,
}: ShortlistClientProps) {
  const { items, isHydrated, removeItem, clearShortlist } = useShortlist();

  const savedProperties = useMemo(() => {
    const bySlug = new Map(allProperties.map((p) => [p.slug, p]));
    const byId = new Map(allProperties.map((p) => [p.id, p]));
    return items
      .map((key) => bySlug.get(key) ?? byId.get(key))
      .filter((item): item is Property => Boolean(item));
  }, [allProperties, items]);

  if (!isHydrated) {
    return (
      <div
        className="h-64 border border-zinc-200 bg-white/70"
        aria-busy="true"
        aria-label="Loading saved shortlist"
      />
    );
  }

  if (savedProperties.length === 0) {
    return (
      <div className="bg-white py-12 text-center">
        <p className="font-display text-[11px] font-semibold uppercase tracking-[0.24em] text-[#2b304e]">
          0 of 3 Saved
        </p>
        <p className="mx-auto mt-4 max-w-xl text-base font-light leading-relaxed text-zinc-700">
          Your shortlist is empty. Browse properties and tap &ldquo;Save to Shortlist&rdquo;
          to compare up to three listings.
        </p>
        <div className="mt-8">
          <Link
            href="/properties"
            className="glass-button-gleam inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 font-display text-xs font-bold uppercase tracking-[0.14em]"
          >
            <span>Browse Properties</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    );
  }

  const whatsAppShareUrl = buildWhatsAppUrl(
    buildShortlistWhatsAppMessage(savedProperties, siteUrl)
  );

  const comparisonRows: Array<{
    label: string;
    render: (property: Property) => React.ReactNode;
  }> = [
    {
      label: 'Price/Rent',
      render: (p) => (
        <span className="font-serif text-lg font-normal text-[#2b304e]">
          {formatKesPrice(p.priceKes, p.listingType)}
        </span>
      ),
    },
    {
      label: 'Location',
      render: (p) => `${p.location}, ${p.region}`,
    },
    {
      label: 'Bedrooms',
      render: (p) => p.bedrooms,
    },
    {
      label: 'Bathrooms',
      render: (p) => (p.bathrooms > 0 ? String(p.bathrooms) : 'N/A'),
    },
    {
      label: 'Floor Area/Plot',
      render: (p) => p.areaLabel,
    },
    {
      label: 'Title Type',
      render: (p) => p.titleType,
    },
    {
      label: 'Service Charge',
      render: (p) => p.serviceCharge,
    },
    {
      label: 'Parking',
      render: (p) =>
        p.parkingSpaces > 0
          ? `${p.parkingSpaces} ${p.parkingSpaces === 1 ? 'space' : 'spaces'}`
          : 'On-site / None',
    },
    {
      label: 'Availability Status',
      render: (p) => <StatusBadge status={p.status} />,
    },
    {
      label: 'Availability Date',
      render: (p) => p.availabilityDate,
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col items-start justify-between gap-4 border-b border-zinc-100 pb-6 sm:flex-row sm:items-center">
        <div>
          <p className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-[#2b304e]">
            {savedProperties.length} of 3 Properties Shortlisted
          </p>
          <p className="mt-1 text-xs font-light text-zinc-500">
            Saved in your browser for quick side-by-side comparison without signing in.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={whatsAppShareUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="glass-button-gleam inline-flex items-center gap-2.5 rounded-full px-6 py-3 font-display text-xs font-bold uppercase tracking-[0.14em]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Share Shortlist via WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={clearShortlist}
            className="glass-button inline-flex items-center gap-2 rounded-full px-4 py-3 font-display text-[11px] font-bold uppercase tracking-[0.14em]"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Clear All</span>
          </button>
        </div>
      </div>

      <div className="glass-card overflow-x-auto rounded-2xl">
        <table className="w-full min-w-[720px] border-collapse text-left">
          <thead>
            <tr className="border-b border-zinc-200">
              <th
                scope="col"
                className="w-48 p-5 align-top font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2b304e]"
              >
                Specification
              </th>
              {savedProperties.map((property) => {
                const cover =
                  property.media.find((m) => m.mediaType === 'image' && m.isCover) ??
                  property.media.find((m) => m.mediaType === 'image');

                return (
                  <th
                    key={property.id}
                    scope="col"
                    className={`min-w-[230px] p-5 align-top ${
                      savedProperties.length === 1 ? 'w-[340px]' : ''
                    }`}
                  >
                    <div className="max-w-[300px] space-y-3">
                      <div className="relative aspect-[4/3] w-full max-w-[300px] overflow-hidden rounded-2xl bg-zinc-100">
                        {cover ? (
                          /* eslint-disable-next-line @next/next/no-img-element */
                          <img
                            src={cover.url}
                            alt={cover.alt_text}
                            title={cover.seo_title}
                            className="h-full w-full object-cover"
                          />
                        ) : null}
                        <button
                          type="button"
                          onClick={() => removeItem(property.slug)}
                          aria-label={`Remove ${property.title} from shortlist`}
                          className="absolute right-2.5 top-2.5 inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/95 text-[#2b304e] shadow-sm transition-colors hover:bg-[#F5C400]"
                        >
                          <X className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <Link
                        href={`/properties/${property.slug}`}
                        className="block font-heading text-lg font-semibold leading-snug text-[#2b304e] hover:text-[#2b304e]"
                      >
                        {property.title}
                      </Link>
                    </div>
                  </th>
                );
              })}
            </tr>
          </thead>

          <tbody>
            {comparisonRows.map((row) => (
              <tr key={row.label} className="border-b border-zinc-200 last:border-b-0">
                <th
                  scope="row"
                  className="bg-[#F5F6F8] px-5 py-4 font-display text-[11px] font-medium uppercase tracking-[0.18em] text-zinc-600"
                >
                  {row.label}
                </th>
                {savedProperties.map((property) => (
                  <td
                    key={`${property.id}-${row.label}`}
                    className="px-5 py-4 text-sm text-zinc-800"
                  >
                    {row.render(property)}
                  </td>
                ))}
              </tr>
            ))}

            <tr className="bg-[#FEF8DB]/55">
              <th
                scope="row"
                className="px-5 py-5 font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2b304e]"
              >
                Next Step
              </th>
              {savedProperties.map((property) => (
                <td key={`${property.id}-action`} className="px-5 py-5">
                  <Link
                    href={`/book-viewing?property=${encodeURIComponent(property.slug)}`}
                    className="glass-button-gleam inline-flex items-center gap-2 rounded-full px-4 py-2.5 font-display text-[10px] font-bold uppercase tracking-[0.14em]"
                  >
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Book a Site Viewing</span>
                  </Link>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
