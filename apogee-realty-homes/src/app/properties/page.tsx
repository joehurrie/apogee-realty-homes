import { Suspense } from 'react';
import type { Metadata } from 'next';
import { NairobiNeighborhoodMap } from '@/components/home/NairobiNeighborhoodMap';
import { PropertyCatalogClient } from '@/components/properties';
import { PageHero } from '@/components/ui';
import { getProperties } from '@/lib/db';

export const metadata: Metadata = {
  title: 'Properties in Nairobi | Apogee Realty Homes',
  description:
    'Browse verified houses, apartments, villas, commercial spaces, and residential plots for sale and rent across Nairobi.',
  keywords: [
    'properties in Nairobi',
    'properties for sale Nairobi',
    'houses to rent Nairobi',
    'apartments Kilimani Westlands',
  ],
};

const CATALOG_HERO_PHOTO = '/uploads/pages/keys.jpg';

async function CatalogLoader() {
  const properties = await getProperties();
  return <PropertyCatalogClient properties={properties} />;
}

async function NeighborhoodMapLoader() {
  const properties = await getProperties();
  return <NairobiNeighborhoodMap properties={properties} />;
}

export default function PropertiesPage() {
  return (
    <>
      {/* 1. CONSISTENT home.jpg DIAGONAL HERO */}
      <PageHero
        eyebrow="Properties in Nairobi"
        title="Verified properties ready for inspection."
        subtitle="Browse apartments, townhouses, standalone homes, commercial spaces, and titled land across Nairobi."
        imageSrc={CATALOG_HERO_PHOTO}
        imageAlt="Residential architecture portfolio across Nairobi"
        imageTitle="Apogee Realty Homes Property Catalog"
      />

      {/* 2. FILTERABLE FROSTED-OVERLAY PROPERTY GRID (#F5F6F8 + dot texture) */}
      <section className="bg-world-dots w-full bg-[#F5F6F8] py-24 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <Suspense
            fallback={
              <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
                <div className="h-96 rounded-2xl bg-white" />
                <div className="h-96 rounded-2xl bg-white" />
                <div className="h-96 rounded-2xl bg-white" />
              </div>
            }
          >
            <CatalogLoader />
          </Suspense>
        </div>
      </section>

      {/* 3. SHARED INTERACTIVE NAIROBI NEIGHBORHOOD MAP */}
      <Suspense fallback={<div className="h-[520px] w-full bg-[#F5F6F8]" />}>
        <NeighborhoodMapLoader />
      </Suspense>
    </>
  );
}
