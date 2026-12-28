import { PROPERTY_STATUS_LABELS, type FilterState, type Property } from '@/types/property';

export const APOGEE_WHATSAPP_NUMBER = '254721426508';
export const APOGEE_PHONE_DISPLAY = '+254 721 426 508';
export const APOGEE_EMAIL = 'info@apogeerealtyhomes.co.ke';
export const APOGEE_LOCATIONS_DISPLAY = 'Nairobi, Kenya';
export const APOGEE_WORKING_HOURS = 'Monday – Saturday, 8:00 AM – 6:00 PM';

export const DEFAULT_WHATSAPP_MESSAGE =
  "Hi Apogee Realty Homes, I'd like to enquire about a property.";

export const BANNER_WHATSAPP_MESSAGE =
  "Hi Apogee Realty Homes, I'd like to discuss a property.";

export function buildWhatsAppUrl(message: string = DEFAULT_WHATSAPP_MESSAGE): string {
  const encoded = encodeURIComponent(message.trim() || DEFAULT_WHATSAPP_MESSAGE);
  return `https://wa.me/${APOGEE_WHATSAPP_NUMBER}?text=${encoded}`;
}

export function formatKesPrice(
  priceKes: number,
  listingType?: Property['listingType']
): string {
  const formatted = new Intl.NumberFormat('en-KE', {
    maximumFractionDigits: 0,
  }).format(priceKes);

  return listingType === 'rent' ? `KES ${formatted} / mo` : `KES ${formatted}`;
}

export function buildPropertyWhatsAppMessage(
  property: Pick<Property, 'title' | 'location'>
): string {
  return `Hi, I'm interested in ${property.title} at ${property.location}. Please share more details.`;
}

export function buildShortlistWhatsAppMessage(
  properties: Array<
    Pick<Property, 'title' | 'slug' | 'priceKes' | 'listingType' | 'location' | 'status'>
  >,
  baseUrl = 'https://apogeerealtyhomes.co.ke'
): string {
  if (properties.length === 0) {
    return DEFAULT_WHATSAPP_MESSAGE;
  }

  const normalizedBase = baseUrl.replace(/\/+$/, '');
  const lines = properties.map((item, idx) => {
    const price = formatKesPrice(item.priceKes, item.listingType);
    const statusLabel = PROPERTY_STATUS_LABELS[item.status];
    const url = `${normalizedBase}/properties/${item.slug}`;
    return `${idx + 1}. ${item.title} (${item.location}) — ${price} [${statusLabel}]\n   ${url}`;
  });

  return [
    'Hi Apogee Realty Homes, here is my shortlisted property comparison:',
    '',
    ...lines,
    '',
    'Please advise on availability and viewing options.',
  ].join('\n');
}

export function buildFilterBriefWhatsAppMessage(filters: FilterState): string {
  const parts: string[] = [];

  if (filters.listingType && filters.listingType !== 'ALL') {
    parts.push(`Intent: ${filters.listingType === 'sale' ? 'Buy' : 'Rent'}`);
  }
  if (filters.region && filters.region !== 'ALL') {
    parts.push(`Region: ${filters.region}`);
  }
  if (filters.location && filters.location !== 'ALL') {
    parts.push(`Location: ${filters.location}`);
  }
  if (filters.propertyType && filters.propertyType !== 'ALL') {
    parts.push(`Property Type: ${filters.propertyType}`);
  }
  if (filters.bedrooms && filters.bedrooms !== 'ALL') {
    parts.push(`Bedrooms: ${filters.bedrooms}`);
  }
  if (filters.budgetBand) {
    parts.push(`Budget: ${filters.budgetBand}`);
  } else if (filters.minPriceKes || filters.maxPriceKes) {
    const minLabel = filters.minPriceKes ? formatKesPrice(filters.minPriceKes) : 'Any';
    const maxLabel = filters.maxPriceKes ? formatKesPrice(filters.maxPriceKes) : 'Any';
    parts.push(`Budget: ${minLabel} – ${maxLabel}`);
  }
  if (filters.status && filters.status !== 'ALL') {
    parts.push(`Status: ${PROPERTY_STATUS_LABELS[filters.status]}`);
  }

  if (parts.length === 0) {
    return "Hi Apogee Realty Homes, I'd like help finding a property in Nairobi.";
  }

  return `Hi Apogee Realty Homes, please share available Nairobi properties matching my brief:\n${parts.join('\n')}`;
}

export function buildViewingFallbackWhatsAppMessage(
  propertyTitle?: string,
  preferredDate?: string
): string {
  const target = propertyTitle ? ` for ${propertyTitle}` : '';
  const datePart = preferredDate ? ` on ${preferredDate}` : '';
  return `Hi Apogee Realty Homes, I'd like to book a site viewing${target}${datePart}.`;
}
