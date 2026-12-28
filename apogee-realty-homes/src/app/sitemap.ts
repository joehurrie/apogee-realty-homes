import type { MetadataRoute } from 'next';
import { getProperties } from '@/lib/db';
import { getSiteUrl } from '@/lib/schema';

const STATIC_PUBLIC_ROUTES = [
  { path: '/', priority: 1.0, changeFrequency: 'daily' as const },
  { path: '/properties', priority: 0.9, changeFrequency: 'daily' as const },
  { path: '/property-management', priority: 0.8, changeFrequency: 'weekly' as const },
  { path: '/consultations', priority: 0.8, changeFrequency: 'weekly' as const },
  { path: '/book-viewing', priority: 0.8, changeFrequency: 'weekly' as const },
  { path: '/about', priority: 0.7, changeFrequency: 'monthly' as const },
  { path: '/contact', priority: 0.7, changeFrequency: 'monthly' as const },
  { path: '/faq', priority: 0.7, changeFrequency: 'monthly' as const },
  { path: '/privacy', priority: 0.3, changeFrequency: 'yearly' as const },
  { path: '/terms', priority: 0.3, changeFrequency: 'yearly' as const },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = getSiteUrl();
  const properties = await getProperties();

  const staticEntries: MetadataRoute.Sitemap = STATIC_PUBLIC_ROUTES.map((route) => ({
    url: `${baseUrl}${route.path}`,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const propertyEntries: MetadataRoute.Sitemap = properties.map((property) => ({
    url: `${baseUrl}/properties/${property.slug}`,
    lastModified: new Date(property.updatedAt),
    changeFrequency: 'weekly',
    priority: property.isFeatured ? 0.9 : 0.8,
  }));

  return [...staticEntries, ...propertyEntries];
}
