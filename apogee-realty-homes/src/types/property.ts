export type ListingType = 'sale' | 'rent';

export type PropertyStatus = 'AVAILABLE' | 'UNDER_OFFER' | 'SOLD' | 'RENTED';

export type PropertyType =
  | 'Apartment'
  | 'Townhouse'
  | 'Standalone Home'
  | 'Land'
  | 'Commercial';

export type BedroomOption = 'Studio' | '1' | '2' | '3' | '4' | '5+' | 'N/A';

export type Region = 'Nairobi' | 'Kiambu';

export type TitleType = 'Freehold' | 'Leasehold';

export type MediaKind = 'image' | 'video';

export type LeadSource =
  | 'chat_agent'
  | 'viewing_form'
  | 'management_form'
  | 'consultation_form'
  | 'contact_form';

export interface MediaSeoMetadata {
  alt_text: string;
  seo_title: string;
  seo_description: string;
  seo_keywords: string[];
}

export interface PropertyMedia extends MediaSeoMetadata {
  id: string;
  propertyId: string;
  mediaType: MediaKind;
  url: string;
  thumbnailUrl?: string | null;
  width?: number | null;
  height?: number | null;
  fileSizeBytes: number;
  sortOrder: number;
  isCover: boolean;
  createdAt: string;
}

export interface Property {
  id: string;
  slug: string;
  title: string;
  listingType: ListingType;
  status: PropertyStatus;
  isFeatured: boolean;
  priceKes: number;
  region: Region;
  location: string;
  propertyType: PropertyType;
  bedrooms: BedroomOption;
  bathrooms: number;
  areaLabel: string;
  titleType: TitleType;
  yearBuilt: number | null;
  serviceCharge: string;
  parkingSpaces: number;
  availabilityDate: string;
  overview: string;
  surroundings: string;
  seoTitle?: string | null;
  seoDescription?: string | null;
  seoKeywords: string[];
  amenities: string[];
  media: PropertyMedia[];
  createdAt: string;
  updatedAt: string;
}

export type PropertySortOption = 'newest' | 'price_asc' | 'price_desc';

export interface FilterState {
  region?: Region | 'ALL';
  location?: string;
  listingType?: ListingType | 'ALL';
  minPriceKes?: number;
  maxPriceKes?: number;
  budgetBand?: string;
  propertyType?: PropertyType | 'ALL';
  bedrooms?: BedroomOption | 'ALL';
  amenities?: string[];
  status?: PropertyStatus | 'ALL';
  sortBy?: PropertySortOption;
  search?: string;
  featuredOnly?: boolean;
}

export interface ClientLead {
  id: string;
  sessionId?: string | null;
  propertyId?: string | null;
  propertyTitle?: string | null;
  propertySlug?: string | null;
  source: LeadSource;
  fullName: string;
  phone: string;
  email?: string | null;
  intent: string;
  preferredLocation?: string | null;
  budgetRange?: string | null;
  timeline?: string | null;
  preferredDate?: string | null;
  preferredTime?: string | null;
  viewingMode?: string | null;
  unitCount?: number | null;
  occupancyStatus?: string | null;
  notes?: string | null;
  createdAt: string;
}

export interface ChatSavedContext {
  location?: string;
  region?: Region;
  budget?: string;
  minPriceKes?: number;
  maxPriceKes?: number;
  bedrooms?: BedroomOption;
  propertyType?: PropertyType;
  listingType?: ListingType;
  intent?: string;
  timeline?: string;
  fullName?: string;
  phone?: string;
  email?: string;
}

export interface ChatMessage {
  id: string;
  sessionId: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  createdAt: string;
}

export interface ChatSession {
  id: string;
  visitorToken: string;
  savedContext: ChatSavedContext;
  leadCaptured: boolean;
  messages?: ChatMessage[];
  createdAt: string;
  updatedAt: string;
}

export interface PropertyMediaInput extends MediaSeoMetadata {
  mediaType: MediaKind;
  url: string;
  thumbnailUrl?: string | null;
  width?: number | null;
  height?: number | null;
  fileSizeBytes: number;
  sortOrder?: number;
  isCover?: boolean;
}

export interface CreatePropertyInput {
  slug: string;
  title: string;
  listingType: ListingType;
  status?: PropertyStatus;
  isFeatured?: boolean;
  priceKes: number;
  region: Region;
  location: string;
  propertyType: PropertyType;
  bedrooms: BedroomOption;
  bathrooms: number;
  areaLabel: string;
  titleType: TitleType;
  yearBuilt?: number | null;
  serviceCharge?: string;
  parkingSpaces?: number;
  availabilityDate?: string;
  overview: string;
  surroundings: string;
  seoTitle?: string | null;
  seoDescription?: string | null;
  seoKeywords?: string[];
  amenities?: string[];
  media: PropertyMediaInput[];
}

export type UpdatePropertyInput = Partial<CreatePropertyInput>;

export interface CreateLeadInput {
  sessionId?: string | null;
  propertyId?: string | null;
  source: LeadSource;
  fullName: string;
  phone: string;
  email?: string | null;
  intent: string;
  preferredLocation?: string | null;
  budgetRange?: string | null;
  timeline?: string | null;
  preferredDate?: string | null;
  preferredTime?: string | null;
  viewingMode?: string | null;
  unitCount?: number | null;
  occupancyStatus?: string | null;
  notes?: string | null;
}

export const NAIROBI_LOCATIONS = [
  'Kilimani',
  'Westlands',
  'Lavington',
  'Kileleshwa',
  'Karen',
  'Runda',
  'Syokimau',
] as const;

export const KIAMBU_LOCATIONS = [
  'Ruaka',
  'Kiambu Road',
  'Kikuyu',
  'Juja',
  'Tigoni',
] as const;

export const PROPERTY_TYPES: PropertyType[] = [
  'Apartment',
  'Townhouse',
  'Standalone Home',
  'Land',
  'Commercial',
];

export const BEDROOM_OPTIONS: BedroomOption[] = [
  'Studio',
  '1',
  '2',
  '3',
  '4',
  '5+',
  'N/A',
];

export const PROPERTY_STATUS_LABELS: Record<PropertyStatus, string> = {
  AVAILABLE: 'Available',
  UNDER_OFFER: 'Under Offer',
  SOLD: 'Sold',
  RENTED: 'Rented',
};
