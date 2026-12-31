'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { Search } from 'lucide-react';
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
 * Responsive Search Bar:
 * - Desktop (`lg+`): stretched cleanly across the full row with all controls + Search button.
 * - Mobile (`< lg`): collapsed into a compact trigger pill for minimalism, expanding vertically on tap.
 */
export function HomeSearchBar({ variant = 'glass' }: HomeSearchBarProps) {
  const router = useRouter();
  const containerRef = useRef<HTMLFormElement | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState(false);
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

  useEffect(() => {
    if (!mobileExpanded) return;
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setMobileExpanded(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, [mobileExpanded]);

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
      : 'bg-white border border-zinc-200 shadow-[0_14px_40px_-16px_rgba(43,48,78,0.14)]';

  const selectClass =
    'w-full lg:w-auto lg:min-w-[110px] border-0 border-b border-[#2b304e]/20 lg:border-b-0 lg:border-l lg:border-[#2b304e]/15 bg-transparent py-2.5 lg:py-2 lg:pl-3 text-xs font-medium text-[#2b304e] focus:border-[#F5C400] focus:outline-none cursor-pointer';

  const filterSelects = (
    <>
      <label htmlFor="home-search-intent" className="sr-only">
        Buy or Rent
      </label>
      <select
        id="home-search-intent"
        value={listingType}
        onChange={(e) => {
          setListingType(e.target.value as ListingType | 'ALL');
          setBudget('ALL');
        }}
        className={selectClass}
      >
        <option value="ALL">Buy</option>
        <option value="sale">For Sale</option>
        <option value="rent">For Rent</option>
      </select>

      <label htmlFor="home-search-location" className="sr-only">
        Nairobi Neighborhood
      </label>
      <select
        id="home-search-location"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
        className={selectClass}
      >
        <option value="ALL">Nairobi</option>
        {NAIROBI_LOCATIONS.map((loc) => (
          <option key={loc} value={loc}>
            {loc}
          </option>
        ))}
      </select>

      <label htmlFor="home-search-type" className="sr-only">
        All Type
      </label>
      <select
        id="home-search-type"
        value={propertyType}
        onChange={(e) => setPropertyType(e.target.value)}
        className={selectClass}
      >
        <option value="ALL">All Type</option>
        {PROPERTY_TYPES.map((type) => (
          <option key={type} value={type}>
            {type}
          </option>
        ))}
      </select>

      <label htmlFor="home-search-bedrooms" className="sr-only">
        Bedroom
      </label>
      <select
        id="home-search-bedrooms"
        value={bedrooms}
        onChange={(e) => setBedrooms(e.target.value)}
        className={selectClass}
      >
        <option value="ALL">Bedroom</option>
        {BEDROOM_OPTIONS.map((opt) => (
          <option key={opt} value={opt}>
            {opt === 'Studio' || opt === 'N/A' ? opt : `${opt} Bed`}
          </option>
        ))}
      </select>

      <label htmlFor="home-search-budget" className="sr-only">
        Any Budget
      </label>
      <select
        id="home-search-budget"
        value={budget}
        onChange={(e) => setBudget(e.target.value)}
        className={selectClass}
      >
        <option value="ALL">Any Budget</option>
        {budgetOptions.map((band) => (
          <option key={band.id} value={band.id}>
            {band.label}
          </option>
        ))}
      </select>

      <button
        type="submit"
        className="btn-yellow inline-flex w-full shrink-0 items-center justify-center rounded-full px-7 py-3 font-display text-xs font-bold uppercase tracking-[0.14em] lg:w-auto lg:py-2.5"
      >
        Search
      </button>
    </>
  );

  return (
    <form
      ref={containerRef}
      onSubmit={handleSubmit}
      onClick={() => setMobileExpanded(true)}
      onFocus={() => setMobileExpanded(true)}
      role="search"
      aria-label="Search Nairobi properties"
      className={`w-full transition-all duration-300 ${barSurface} ${
        mobileExpanded
          ? 'rounded-2xl p-4 lg:rounded-full lg:p-2'
          : 'max-w-xs rounded-full px-4 py-2 lg:max-w-none lg:rounded-full lg:p-2'
      }`}
    >
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:gap-2">
        <div
          className={`flex min-w-0 flex-1 items-center gap-2.5 ${
            mobileExpanded
              ? 'border-b border-[#2b304e]/20 pb-2 lg:border-b-0 lg:pb-0 lg:pl-3'
              : 'pl-1 lg:pl-3'
          }`}
        >
          <Search className="h-5 w-5 shrink-0 text-[#2b304e]" strokeWidth={1.75} aria-hidden="true" />
          <label htmlFor="home-minimal-search" className="sr-only">
            Search for homes in Nairobi
          </label>
          <input
            id="home-minimal-search"
            type="search"
            value={keyword}
            onChange={(e) => setKeyword(e.target.value)}
            placeholder="Search for homes in Nairobi"
            className="w-full min-w-0 bg-transparent py-1.5 text-sm font-medium text-[#2b304e] placeholder:text-[#2b304e]/80 focus:outline-none"
          />
        </div>

        {/* Always visible stretched row on desktop; toggled on mobile */}
        <div className={`${mobileExpanded ? 'flex flex-col gap-3' : 'hidden'} lg:flex lg:flex-row lg:items-center lg:gap-2`}>
          {filterSelects}
        </div>
      </div>
    </form>
  );
}
