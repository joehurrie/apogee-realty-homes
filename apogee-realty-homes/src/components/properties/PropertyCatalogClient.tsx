'use client';

import { useCallback, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { AlertCircle, ArrowUpRight, MessageCircle, X } from 'lucide-react';
import { useShortlist } from '@/context/ShortlistContext';
import {
  ALL_BUDGET_BANDS,
  filterAndSortProperties,
  parseFilterStateFromSearchParams,
  serializeFilterStateToSearchParams,
} from '@/lib/property-filters';
import {
  buildFilterBriefWhatsAppMessage,
  buildWhatsAppUrl,
} from '@/lib/whatsapp';
import type { FilterState, Property } from '@/types/property';
import { FilterBar } from './FilterBar';
import { PropertyCard } from './PropertyCard';

export interface PropertyCatalogClientProps {
  properties: Property[];
}

export function PropertyCatalogClient({
  properties,
}: PropertyCatalogClientProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { feedbackMessage, clearFeedback } = useShortlist();

  const urlFilters = useMemo(
    () => parseFilterStateFromSearchParams(searchParams),
    [searchParams]
  );

  const [lastSyncedParamsKey, setLastSyncedParamsKey] = useState(() =>
    searchParams.toString()
  );
  const [filters, setFilters] = useState<FilterState>(() =>
    parseFilterStateFromSearchParams(searchParams)
  );

  const currentParamsKey = searchParams.toString();
  if (currentParamsKey !== lastSyncedParamsKey) {
    setLastSyncedParamsKey(currentParamsKey);
    setFilters(urlFilters);
  }

  const syncUrl = useCallback(
    (next: FilterState) => {
      const qs = serializeFilterStateToSearchParams(next).toString();
      router.replace(qs ? `/properties?${qs}` : '/properties', {
        scroll: false,
      });
    },
    [router]
  );

  const handleFilterChange = useCallback(
    (next: FilterState) => {
      setFilters(next);
      syncUrl(next);
    },
    [syncUrl]
  );

  const handleReset = useCallback(() => {
    const empty: FilterState = { sortBy: 'newest' };
    setFilters(empty);
    router.replace('/properties', { scroll: false });
  }, [router]);

  const filteredProperties = useMemo(
    () => filterAndSortProperties(properties, filters),
    [properties, filters]
  );

  const briefFilters = useMemo(() => {
    const band = ALL_BUDGET_BANDS.find((b) => b.id === filters.budgetBand);
    return {
      ...filters,
      budgetBand: band?.label ?? filters.budgetBand,
    };
  }, [filters]);

  return (
    <div className="space-y-10">
      <FilterBar
        filters={filters}
        onChange={handleFilterChange}
        onReset={handleReset}
        resultCount={filteredProperties.length}
        totalCount={properties.length}
      />

      {feedbackMessage && (
        <div
          role="alert"
          className="flex flex-col items-start justify-between gap-4 border border-amber-700/30 bg-amber-50 px-5 py-4 text-sm text-amber-950 sm:flex-row sm:items-center"
        >
          <div className="flex items-start gap-3">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-800" aria-hidden="true" />
            <p>{feedbackMessage}</p>
          </div>
          <div className="flex items-center gap-4">
            <Link
              href="/shortlist"
              className="font-display text-[11px] font-medium uppercase tracking-[0.18em] underline"
            >
              View Shortlist
            </Link>
            <button
              type="button"
              onClick={clearFeedback}
              aria-label="Dismiss shortlist notice"
              className="text-amber-900 hover:text-amber-950"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {filteredProperties.length === 0 ? (
        <div className="glass-card rounded-2xl px-6 py-16 text-center">
          <h3 className="font-heading text-3xl font-normal tracking-tight text-[#141619] sm:text-4xl">
            No matching Nairobi listings right now
          </h3>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-zinc-600">
            No properties currently match all selected criteria. Reset your filters or message our
            Nairobi desk with your target neighborhood and KES budget for upcoming verified
            availability.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={buildWhatsAppUrl(buildFilterBriefWhatsAppMessage(briefFilters))}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-button-gleam inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 font-display text-xs font-bold uppercase tracking-[0.14em]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Send Brief on WhatsApp</span>
            </a>
            <Link
              href="/consultations"
              className="glass-button inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-display text-xs font-bold uppercase tracking-[0.14em]"
            >
              <span>Book a Consultation</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-x-9 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {filteredProperties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      )}
    </div>
  );
}
