import type {
  BedroomOption,
  FilterState,
  ListingType,
  Property,
  PropertySortOption,
  PropertyStatus,
  PropertyType,
  Region,
} from '@/types/property';

export interface BudgetBandOption {
  id: string;
  label: string;
  listingType: ListingType;
  minPriceKes?: number;
  maxPriceKes?: number;
}

export const SALE_BUDGET_BANDS: BudgetBandOption[] = [
  {
    id: 'sale-under-15m',
    label: 'Under KES 15M',
    listingType: 'sale',
    maxPriceKes: 15_000_000,
  },
  {
    id: 'sale-15m-30m',
    label: 'KES 15M – 30M',
    listingType: 'sale',
    minPriceKes: 15_000_000,
    maxPriceKes: 30_000_000,
  },
  {
    id: 'sale-30m-55m',
    label: 'KES 30M – 55M',
    listingType: 'sale',
    minPriceKes: 30_000_000,
    maxPriceKes: 55_000_000,
  },
  {
    id: 'sale-55m-plus',
    label: 'KES 55M+',
    listingType: 'sale',
    minPriceKes: 55_000_000,
  },
];

export const RENT_BUDGET_BANDS: BudgetBandOption[] = [
  {
    id: 'rent-under-60k',
    label: 'Under KES 60K / mo',
    listingType: 'rent',
    maxPriceKes: 60_000,
  },
  {
    id: 'rent-60k-150k',
    label: 'KES 60K – 150K / mo',
    listingType: 'rent',
    minPriceKes: 60_000,
    maxPriceKes: 150_000,
  },
  {
    id: 'rent-150k-300k',
    label: 'KES 150K – 300K / mo',
    listingType: 'rent',
    minPriceKes: 150_000,
    maxPriceKes: 300_000,
  },
  {
    id: 'rent-300k-plus',
    label: 'KES 300K+ / mo',
    listingType: 'rent',
    minPriceKes: 300_000,
  },
];

export const ALL_BUDGET_BANDS: BudgetBandOption[] = [
  ...SALE_BUDGET_BANDS,
  ...RENT_BUDGET_BANDS,
];

export function findBudgetBandById(id?: string | null): BudgetBandOption | undefined {
  if (!id) return undefined;
  return ALL_BUDGET_BANDS.find((band) => band.id === id);
}

export function filterAndSortProperties(
  properties: Property[],
  filters: FilterState
): Property[] {
  let result = [...properties];

  if (filters.region && filters.region !== 'ALL') {
    result = result.filter((p) => p.region === filters.region);
  }

  if (filters.location && filters.location !== 'ALL') {
    const target = filters.location.trim().toLowerCase();
    result = result.filter((p) => p.location.toLowerCase() === target);
  }

  if (filters.listingType && filters.listingType !== 'ALL') {
    result = result.filter((p) => p.listingType === filters.listingType);
  }

  if (filters.propertyType && filters.propertyType !== 'ALL') {
    result = result.filter((p) => p.propertyType === filters.propertyType);
  }

  if (filters.bedrooms && filters.bedrooms !== 'ALL') {
    result = result.filter((p) => p.bedrooms === filters.bedrooms);
  }

  if (filters.status && filters.status !== 'ALL') {
    result = result.filter((p) => p.status === filters.status);
  }

  const band = findBudgetBandById(filters.budgetBand);
  const minPrice = filters.minPriceKes ?? band?.minPriceKes;
  const maxPrice = filters.maxPriceKes ?? band?.maxPriceKes;

  if (typeof minPrice === 'number') {
    result = result.filter((p) => p.priceKes >= minPrice);
  }
  if (typeof maxPrice === 'number') {
    result = result.filter((p) => p.priceKes <= maxPrice);
  }

  if (filters.amenities && filters.amenities.length > 0) {
    const required = filters.amenities.map((a) => a.toLowerCase());
    result = result.filter((p) => {
      const owned = p.amenities.map((a) => a.toLowerCase());
      return required.every((req) => owned.some((item) => item.includes(req)));
    });
  }

  if (filters.search?.trim()) {
    const q = filters.search.trim().toLowerCase();
    result = result.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.region.toLowerCase().includes(q) ||
        p.propertyType.toLowerCase().includes(q) ||
        p.overview.toLowerCase().includes(q)
    );
  }

  switch (filters.sortBy) {
    case 'price_asc':
      result.sort((a, b) => a.priceKes - b.priceKes);
      break;
    case 'price_desc':
      result.sort((a, b) => b.priceKes - a.priceKes);
      break;
    case 'newest':
    default:
      result.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      );
      break;
  }

  return result;
}

export function parseFilterStateFromSearchParams(params: {
  get(name: string): string | null;
}): FilterState {
  const region = params.get('region');
  const location = params.get('location');
  const listingType = params.get('listingType');
  const propertyType = params.get('propertyType');
  const bedrooms = params.get('bedrooms');
  const budget = params.get('budget');
  const status = params.get('status');
  const sortBy = params.get('sortBy');
  const search = params.get('q') ?? params.get('search');
  const amenitiesRaw = params.get('amenities');

  return {
    region:
      region === 'Nairobi' || region === 'Kiambu' || region === 'ALL'
        ? (region as Region | 'ALL')
        : undefined,
    location: location || undefined,
    listingType:
      listingType === 'sale' || listingType === 'rent' || listingType === 'ALL'
        ? listingType
        : undefined,
    propertyType: propertyType ? (propertyType as PropertyType | 'ALL') : undefined,
    bedrooms: bedrooms ? (bedrooms as BedroomOption | 'ALL') : undefined,
    budgetBand: budget || undefined,
    status: status ? (status as PropertyStatus | 'ALL') : undefined,
    sortBy:
      sortBy === 'newest' || sortBy === 'price_asc' || sortBy === 'price_desc'
        ? (sortBy as PropertySortOption)
        : 'newest',
    search: search || undefined,
    amenities: amenitiesRaw
      ? amenitiesRaw
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean)
      : undefined,
  };
}

export function serializeFilterStateToSearchParams(
  filters: FilterState
): URLSearchParams {
  const params = new URLSearchParams();

  if (filters.region && filters.region !== 'ALL') {
    params.set('region', filters.region);
  }
  if (filters.location && filters.location !== 'ALL') {
    params.set('location', filters.location);
  }
  if (filters.listingType && filters.listingType !== 'ALL') {
    params.set('listingType', filters.listingType);
  }
  if (filters.propertyType && filters.propertyType !== 'ALL') {
    params.set('propertyType', filters.propertyType);
  }
  if (filters.bedrooms && filters.bedrooms !== 'ALL') {
    params.set('bedrooms', filters.bedrooms);
  }
  if (filters.budgetBand) {
    params.set('budget', filters.budgetBand);
  }
  if (filters.status && filters.status !== 'ALL') {
    params.set('status', filters.status);
  }
  if (filters.sortBy && filters.sortBy !== 'newest') {
    params.set('sortBy', filters.sortBy);
  }
  if (filters.search?.trim()) {
    params.set('q', filters.search.trim());
  }
  if (filters.amenities && filters.amenities.length > 0) {
    params.set('amenities', filters.amenities.join(','));
  }

  return params;
}
