'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { ChevronRight, Search } from 'lucide-react';
import {
  ALL_BUDGET_BANDS,
  RENT_BUDGET_BANDS,
  SALE_BUDGET_BANDS,
} from '@/lib/property-filters';
import {
  BEDROOM_OPTIONS,
  NAIROBI_LOCATIONS,
  PROPERTY_TYPES,
  type ListingType,
} from '@/types/property';

export interface HomeSearchBarProps {
  variant?: 'default' | 'glass';
}

/**
 * Compact minimal search trigger positioned bottom-left.
 * When triggered, reveals a clean single-column frosted filter drawer extending to the right
 * instead of expanding upward over hero headings.
 */
export function HomeSearchBar({ variant = 'glass' }: HomeSearchBarProps) {
  const router = useRouter();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [keyword, setKeyword] = useState('');
  const [listingType, setListingType] = useState<ListingType | 'ALL'>('ALL');
  const [location, setLocation] = useState('ALL');
  const [propertyType, setPropertyType] = useState('ALL');
  const [bedrooms, setBedrooms] = useState('ALL');
  const [budget, setBudget] = useState('ALL');

  const budgetOptions =
    listingType === 'sale'
      ? SALE_BUDGET_BANDS
      : listingType === 'rent'
        ? RENT_BUDGET_BANDS
        : ALL_BUDGET_BANDS;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const params = new URLSearchParams();

    if (keyword.trim()) params.set('q', keyword.trim());
    if (listingType !== 'ALL') params.set('listingType', listingType);
    if (location !== 'ALL') params.set('location', location);
    if (propertyType !== 'ALL') params.set('propertyType', propertyType);
    if (bedrooms !== 'ALL') params.set('bedrooms', bedrooms);
    if (budget !== 'ALL') params.set('budget', budget);

    const query = params.toString();
    router.push(query ? `/properties?${query}` : '/properties');
  };

  const barSurface =
    variant === 'glass'
      ? 'hero-glass-card'
      : 'bg-white border border-zinc-200 shadow-[0_14px_40px_-16px_rgba(20,22,25,0.14)]';

  return (
    <div className="relative w-full max-w-sm">
      <form onSubmit={handleSubmit} role="search" aria-label="Search Nairobi properties">
        {/* Compact Search Pill */}
        <div
          className={`flex items-center justify-between gap-2 rounded-full py-1.5 pl-5 pr-1.5 transition-colors focus-within:border-[#F5C400] ${barSurface}`}
        >
          <div className="flex flex-1 items-center gap-3">
            <Search className="h-4 w-4 shrink-0 text-[#8A5E00]" aria-hidden="true" />
            <label htmlFor="home-minimal-search" className="sr-only">
              Search
            </label>
            <input
              id="home-minimal-search"
              type="search"
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              placeholder="Search Nairobi homes..."
              className="w-full bg-transparent py-2 text-sm text-[#141619] placeholder:font-medium placeholder:text-[#141619] focus:outline-none"
            />
          </div>

          <button
            type="button"
            onClick={() => setDrawerOpen((prev) => !prev)}
            aria-expanded={drawerOpen}
            aria-controls="home-search-right-drawer"
            aria-label="Toggle search filters"
            className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
              drawerOpen
                ? 'bg-[#141619] text-[#F5C400]'
                : 'glass-button-gleam'
            }`}
          >
            <ChevronRight
              className={`h-4 w-4 transition-transform duration-300 ${
                drawerOpen ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>
        </div>

        {/* Single-column filter drawer sliding/opening toward the right on desktop */}
        {drawerOpen && (
          <div
            id="home-search-right-drawer"
            className="hero-glass-card relative z-30 mt-3 w-full rounded-2xl p-4 md:absolute md:bottom-0 md:left-full md:ml-3.5 md:mt-0 md:w-[270px]"
          >
            <div className="flex flex-col gap-2.5">
              {/* Intent toggle */}
              <div className="flex items-center gap-1.5">
                {(['ALL', 'sale', 'rent'] as const).map((intent) => {
                  const active = listingType === intent;
                  const label = intent === 'ALL' ? 'All' : intent === 'sale' ? 'Buy' : 'Rent';
                  return (
                    <button
                      key={intent}
                      type="button"
                      onClick={() => {
                        setListingType(intent);
                        setBudget('ALL');
                      }}
                      aria-pressed={active}
                      className={`flex-1 rounded-full py-1.5 font-display text-[10px] font-bold uppercase tracking-[0.14em] transition-colors ${
                        active
                          ? 'bg-[#F5C400] text-[#0B0C0E]'
                          : 'bg-white/75 text-zinc-700 hover:bg-[#FEF8DB] hover:text-[#141619]'
                      }`}
                    >
                      {label}
                    </button>
                  );
                })}
              </div>

              <div>
                <label
                  htmlFor="home-search-location"
                  className="mb-1 block font-display text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8A5E00]"
                >
                  Location
                </label>
                <select
                  id="home-search-location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full border-0 border-b border-zinc-300 bg-transparent py-1.5 text-sm text-[#141619] focus:border-[#F5C400] focus:outline-none"
                >
                  <option value="ALL">All Nairobi</option>
                  {NAIROBI_LOCATIONS.map((loc) => (
                    <option key={loc} value={loc}>
                      {loc}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="home-search-type"
                  className="mb-1 block font-display text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8A5E00]"
                >
                  Property Type
                </label>
                <select
                  id="home-search-type"
                  value={propertyType}
                  onChange={(e) => setPropertyType(e.target.value)}
                  className="w-full border-0 border-b border-zinc-300 bg-transparent py-1.5 text-sm text-[#141619] focus:border-[#F5C400] focus:outline-none"
                >
                  <option value="ALL">All Types</option>
                  {PROPERTY_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="home-search-bedrooms"
                  className="mb-1 block font-display text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8A5E00]"
                >
                  Bedrooms
                </label>
                <select
                  id="home-search-bedrooms"
                  value={bedrooms}
                  onChange={(e) => setBedrooms(e.target.value)}
                  className="w-full border-0 border-b border-zinc-300 bg-transparent py-1.5 text-sm text-[#141619] focus:border-[#F5C400] focus:outline-none"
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
                  htmlFor="home-search-budget"
                  className="mb-1 block font-display text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8A5E00]"
                >
                  Budget (KES)
                </label>
                <select
                  id="home-search-budget"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="w-full border-0 border-b border-zinc-300 bg-transparent py-1.5 text-sm text-[#141619] focus:border-[#F5C400] focus:outline-none"
                >
                  <option value="ALL">Any Budget</option>
                  {budgetOptions.map((band) => (
                    <option key={band.id} value={band.id}>
                      {band.label}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="glass-button-gleam mt-1 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-2.5 font-display text-[11px] font-bold uppercase tracking-[0.14em]"
              >
                <span>Apply Filters</span>
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
}
