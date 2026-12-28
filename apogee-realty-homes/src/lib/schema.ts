import {
  APOGEE_EMAIL,
  APOGEE_PHONE_DISPLAY,
} from '@/lib/whatsapp';
import type { Property, PropertyMedia, PropertyStatus } from '@/types/property';

const DEFAULT_SITE_URL = 'https://apogeerealtyhomes.co.ke';

export function getSiteUrl(): string {
  const envUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!envUrl) return DEFAULT_SITE_URL;
  return envUrl.replace(/\/+$/, '');
}

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

function mapStatusToSchemaAvailability(status: PropertyStatus): string {
  switch (status) {
    case 'AVAILABLE':
      return 'https://schema.org/InStock';
    case 'UNDER_OFFER':
      return 'https://schema.org/LimitedAvailability';
    case 'SOLD':
    case 'RENTED':
    default:
      return 'https://schema.org/OutOfStock';
  }
}

export function buildOrganizationSchema() {
  const baseUrl = getSiteUrl();

  return {
    '@context': 'https://schema.org',
    '@type': ['RealEstateAgent', 'Organization', 'LocalBusiness'],
    '@id': `${baseUrl}/#organization`,
    name: 'Apogee Realty Homes',
    url: baseUrl,
    description:
      'Apogee Realty Homes handles property sales, lettings, advisory, and management across Nairobi—connecting buyers, tenants, and landlords with verified listings and clear transaction processes.',
    telephone: APOGEE_PHONE_DISPLAY,
    email: APOGEE_EMAIL,
    areaServed: [
      {
        '@type': 'City',
        name: 'Nairobi',
        addressCountry: 'KE',
      },
    ],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Nairobi',
      addressRegion: 'Nairobi',
      addressCountry: 'KE',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
        ],
        opens: '08:00',
        closes: '18:00',
      },
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+254721426508',
      email: APOGEE_EMAIL,
      contactType: 'customer service',
      areaServed: 'KE',
      availableLanguage: ['English'],
    },
  };
}

export function buildImageObjectSchema(media: PropertyMedia) {
  return {
    '@type': 'ImageObject',
    url: media.url,
    contentUrl: media.url,
    name: media.seo_title,
    description: media.seo_description,
    caption: media.alt_text,
    keywords: media.seo_keywords.join(', '),
    ...(media.width ? { width: media.width } : {}),
    ...(media.height ? { height: media.height } : {}),
  };
}

export function buildVideoObjectSchema(media: PropertyMedia, propertyUrl: string) {
  return {
    '@type': 'VideoObject',
    name: media.seo_title,
    description: media.seo_description,
    contentUrl: media.url,
    embedUrl: propertyUrl,
    ...(media.thumbnailUrl ? { thumbnailUrl: [media.thumbnailUrl] } : {}),
    uploadDate: media.createdAt,
    keywords: media.seo_keywords.join(', '),
  };
}

export function buildPropertyListingSchema(property: Property) {
  const baseUrl = getSiteUrl();
  const propertyUrl = `${baseUrl}/properties/${property.slug}`;

  const images = property.media
    .filter((item) => item.mediaType === 'image')
    .map(buildImageObjectSchema);

  const videos = property.media
    .filter((item) => item.mediaType === 'video')
    .map((item) => buildVideoObjectSchema(item, propertyUrl));

  const isResidential =
    property.propertyType === 'Apartment' ||
    property.propertyType === 'Townhouse' ||
    property.propertyType === 'Standalone Home';

  return {
    '@context': 'https://schema.org',
    '@type': isResidential ? ['RealEstateListing', 'Residence'] : 'RealEstateListing',
    '@id': propertyUrl,
    url: propertyUrl,
    name: property.seoTitle || property.title,
    description: property.seoDescription || property.overview,
    datePosted: property.createdAt,
    keywords: property.seoKeywords.join(', '),
    address: {
      '@type': 'PostalAddress',
      addressLocality: property.location,
      addressRegion: property.region,
      addressCountry: 'KE',
    },
    ...(property.bedrooms !== 'N/A'
      ? {
          numberOfRooms:
            property.bedrooms === 'Studio'
              ? 1
              : Number.parseInt(property.bedrooms, 10) || undefined,
        }
      : {}),
    ...(property.bathrooms > 0 ? { numberOfBathroomsTotal: property.bathrooms } : {}),
    offers: {
      '@type': 'Offer',
      price: property.priceKes,
      priceCurrency: 'KES',
      availability: mapStatusToSchemaAvailability(property.status),
      url: propertyUrl,
      seller: {
        '@id': `${baseUrl}/#organization`,
      },
    },
    ...(images.length > 0 ? { image: images } : {}),
    ...(videos.length > 0 ? { video: videos } : {}),
  };
}

export interface FaqSchemaItem {
  question: string;
  answer: string;
}

export function buildFaqPageSchema(items: FaqSchemaItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}
