'use client';

import { useState } from 'react';
import { ChevronDown, RotateCcw, Search } from 'lucide-react';
import {
  ALL_BUDGET_BANDS,
  RENT_BUDGET_BANDS,
  SALE_BUDGET_BANDS,
} from '@/lib/property-filters';
import {
  BEDROOM_OPTIONS,
  NAIROBI_LOCATIONS,
  PROPERTY_STATUS_LABELS,
  PROPERTY_TYPES,
  type BedroomOption,
  type FilterState,
  type ListingType,
  type PropertySortOption,
  type PropertyStatus,
  type PropertyType,
} from '@/types/property';

const AMENITY_QUICK_FILTERS = [
  'Borehole',
  'Backup Generator',
  'DSQ',
  'Garden',
  'Gym',
  'Lift',
  'Security',
] as const;

export interface FilterBarProps {
  filters: FilterState;
  onChange: (next: FilterState) => void;
  onReset: () => void;
  resultCount: number;
  totalCount: number;
}

/**
 * Compact minimal Search bar containing "Search" and a dropdown button.
 * Secondary filters remain hidden until triggered.
 */
export function FilterBar({
  filters,
  onChange,
  onReset,
  resultCount,
  totalCount,
}: FilterBarProps) {
  const [expanded, setExpanded] = useState(false);

  const activeBudgetOptions =
    filters.listingType === 'sale'
      ? SALE_BUDGET_BANDS
      : filters.listingType === 'rent'
        ? RENT_BUDGET_BANDS
        : ALL_BUDGET_BANDS;

  const toggleAmenity = (amenity: string) => {
    const current = filters.amenities ?? [];
    const exists = current.includes(amenity);
    const next = exists
      ? current.filter((item) => item !== amenity)
      : [...current, amenity];
    onChange({ ...filters, amenities: next });
  };

  const handleListingTypeChange = (listingType: ListingType | 'ALL') => {
    const currentBand = filters.budgetBand;
    const validForNext =
      listingType === 'ALL'
        ? true
        : activeBudgetOptions.some(
            (b) => b.id === currentBand && b.listingType === listingType
          );

    onChange({
      ...filters,
      listingType,
      budgetBand: validForNext ? currentBand : undefined,
    });
  };

  const activeFilterCount = [
    filters.location && filters.location !== 'ALL',
    filters.listingType && filters.listingType !== 'ALL',
    filters.budgetBand,
    filters.propertyType && filters.propertyType !== 'ALL',
    filters.bedrooms && filters.bedrooms !== 'ALL',
    filters.status && filters.status !== 'ALL',
    filters.amenities && filters.amenities.length > 0,
  ].filter(Boolean).length;

  return (
    <section aria-label="Search and filter properties" className="relative">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        {/* Minimal "Search" + Dropdown Toggle Bar */}
        <div className="flex w-full max-w-xl items-center justify-between gap-2 rounded-full border border-zinc-200 bg-white py-1.5 pl-5 pr-1.5 shadow-[0_12px_36px_-16px_rgba(43, 48, 78,0.12)] transition-colors focus-within:border-[#F5C400]">
          <div className="flex flex-1 items-center gap-3">
            <Search className="h-4 w-4 shrink-0 text-[#2b304e]" aria-hidden="true" />
            <label htmlFor="filter-search" className="sr-only">
              Search
            </label>
            <input
              id="filter-search"
              type="search"
              value={filters.search ?? ''}
              onChange={(e) => onChange({ ...filters, search: e.target.value })}
              placeholder="Search"
              className="w-full bg-transparent py-2 text-sm text-[#2b304e] placeholder:font-medium placeholder:text-[#2b304e] focus:outline-none"
            />
          </div>

          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            aria-controls="catalog-filter-dropdown"
            aria-label="Toggle property filters"
            className={`relative inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
              expanded
                ? 'bg-[#2b304e] text-[#F5C400]'
                : 'bg-[#F5C400] text-[#2b304e] hover:bg-[#FFD426]'
            }`}
          >
            <ChevronDown
              className={`h-4 w-4 transition-transform duration-300 ${
                expanded ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
            {activeFilterCount > 0 && (
              <span className="absolute -right-1 -top-1 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[#2b304e] px-1 text-[9px] font-semibold text-[#F5C400]">
                {activeFilterCount}
              </span>
            )}
          </button>
        </div>

        <p className="text-xs font-light text-zinc-500">
          Showing {resultCount} of {totalCount} listings
        </p>
      </div>

      {/* Hidden secondary filters until dropdown button is triggered */}
      {expanded && (
        <div
          id="catalog-filter-dropdown"
          className="mt-4 rounded-2xl border border-zinc-200 bg-white p-6 shadow-[0_24px_60px_-20px_rgba(43, 48, 78,0.14)] sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-100 pb-5">
            <div className="flex flex-wrap items-center gap-2">
              {(['ALL', 'sale', 'rent'] as const).map((type) => {
                const active = (filters.listingType ?? 'ALL') === type;
                const label =
                  type === 'ALL' ? 'All Intents' : type === 'sale' ? 'For Sale' : 'For Rent';
                return (
                  <button
                    key={type}
                    type="button"
                    onClick={() => handleListingTypeChange(type)}
                    aria-pressed={active}
                    className={`rounded-full px-4 py-1.5 font-display text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                      active
                        ? 'bg-[#F5C400] text-[#2b304e]'
                        : 'bg-zinc-100 text-zinc-700 hover:bg-[#FEF8DB] hover:text-[#2b304e]'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-2 font-display text-[11px] font-medium uppercase tracking-[0.16em] text-zinc-600 transition-colors hover:text-[#2b304e]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset Filters</span>
            </button>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <label
                htmlFor="filter-location"
                className="mb-1.5 block font-display text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-500"
              >
                Neighborhood (Nairobi)
              </label>
              <select
                id="filter-location"
                value={filters.location ?? 'ALL'}
                onChange={(e) => onChange({ ...filters, location: e.target.value })}
                className="w-full border-0 border-b border-zinc-200 bg-transparent py-2.5 text-sm text-[#2b304e] focus:border-[#F5C400] focus:outline-none"
              >
                <option value="ALL">All Nairobi Neighborhoods</option>
                {NAIROBI_LOCATIONS.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="filter-budget"
                className="mb-1.5 block font-display text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-500"
              >
                Budget Range (KES)
              </label>
              <select
                id="filter-budget"
                value={filters.budgetBand ?? 'ALL'}
                onChange={(e) =>
                  onChange({
                    ...filters,
                    budgetBand: e.target.value === 'ALL' ? undefined : e.target.value,
                  })
                }
                className="w-full border-0 border-b border-zinc-200 bg-transparent py-2.5 text-sm text-[#2b304e] focus:border-[#F5C400] focus:outline-none"
              >
                <option value="ALL">Any Budget</option>
                {activeBudgetOptions.map((band) => (
                  <option key={band.id} value={band.id}>
                    {band.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="filter-property-type"
                className="mb-1.5 block font-display text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-500"
              >
                Property Type
              </label>
              <select
                id="filter-property-type"
                value={filters.propertyType ?? 'ALL'}
                onChange={(e) =>
                  onChange({
                    ...filters,
                    propertyType: e.target.value as PropertyType | 'ALL',
                  })
                }
                className="w-full border-0 border-b border-zinc-200 bg-transparent py-2.5 text-sm text-[#2b304e] focus:border-[#F5C400] focus:outline-none"
              >
                <option value="ALL">All Property Types</option>
                {PROPERTY_TYPES.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="filter-bedrooms"
                className="mb-1.5 block font-display text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-500"
              >
                Bedrooms
              </label>
              <select
                id="filter-bedrooms"
                value={filters.bedrooms ?? 'ALL'}
                onChange={(e) =>
                  onChange({
                    ...filters,
                    bedrooms: e.target.value as BedroomOption | 'ALL',
                  })
                }
                className="w-full border-0 border-b border-zinc-200 bg-transparent py-2.5 text-sm text-[#2b304e] focus:border-[#F5C400] focus:outline-none"
              >
                <option value="ALL">Any Bedrooms</option>
                {BEDROOM_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt === 'Studio' || opt === 'N/A' ? opt : `${opt} Bedrooms`}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="filter-status"
                className="mb-1.5 block font-display text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-500"
              >
                Availability Status
              </label>
              <select
                id="filter-status"
                value={filters.status ?? 'ALL'}
                onChange={(e) =>
                  onChange({
                    ...filters,
                    status: e.target.value as PropertyStatus | 'ALL',
                  })
                }
                className="w-full border-0 border-b border-zinc-200 bg-transparent py-2.5 text-sm text-[#2b304e] focus:border-[#F5C400] focus:outline-none"
              >
                <option value="ALL">All Statuses</option>
                {(Object.keys(PROPERTY_STATUS_LABELS) as PropertyStatus[]).map((status) => (
                  <option key={status} value={status}>
                    {PROPERTY_STATUS_LABELS[status]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="filter-sort"
                className="mb-1.5 block font-display text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-500"
              >
                Sort By
              </label>
              <select
                id="filter-sort"
                value={filters.sortBy ?? 'newest'}
                onChange={(e) =>
                  onChange({
                    ...filters,
                    sortBy: e.target.value as PropertySortOption,
                  })
                }
                className="w-full border-0 border-b border-zinc-200 bg-transparent py-2.5 text-sm text-[#2b304e] focus:border-[#F5C400] focus:outline-none"
              >
                <option value="newest">Newest</option>
                <option value="price_asc">Price (Low–High)</option>
                <option value="price_desc">Price (High–Low)</option>
              </select>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-zinc-100 pt-5">
            <span className="mr-1 font-display text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-500">
              Amenities:
            </span>
            {AMENITY_QUICK_FILTERS.map((amenity) => {
              const active = (filters.amenities ?? []).includes(amenity);
              return (
                <button
                  key={amenity}
                  type="button"
                  onClick={() => toggleAmenity(amenity)}
                  aria-pressed={active}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? 'bg-[#F5C400] text-[#2b304e]'
                      : 'bg-zinc-100 text-zinc-700 hover:bg-[#FEF8DB]'
                  }`}
                >
                  {amenity}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
