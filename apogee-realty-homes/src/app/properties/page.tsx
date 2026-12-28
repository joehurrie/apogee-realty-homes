import { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { PropertyCatalogClient } from '@/components/properties';
import {
  DropReveal,
  LocationPills,
  PageHero,
  ParallaxImage,
} from '@/components/ui';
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

const CATALOG_HERO_PHOTO =
  'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=1800';
const SUBMARKET_BANNER_PHOTO =
  'https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg?auto=compress&cs=tinysrgb&w=1600';

async function ActiveListingCountPill() {
  const properties = await getProperties();
  return (
    <span className="inline-flex items-center gap-2 rounded-full bg-[#0B0C0E] px-4 py-2 font-display text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F5C400]">
      <span className="h-2 w-2 rounded-full bg-[#F5C400]" aria-hidden="true" />
      <span>{properties.length} Active Listings</span>
    </span>
  );
}

async function CatalogLoader() {
  const properties = await getProperties();
  return <PropertyCatalogClient properties={properties} />;
}

export default function PropertiesPage() {
  return (
    <>
      {/* 1. CONSISTENT home.jpg DIAGONAL HERO */}
      <PageHero
        eyebrow="Properties in Nairobi"
        title="Verified properties ready for inspection."
        subtitle="Browse apartments, townhouses, standalone homes, commercial spaces, and titled land across key Nairobi corridors."
        imageSrc={CATALOG_HERO_PHOTO}
        imageAlt="Residential architecture portfolio across Nairobi"
        imageTitle="Apogee Realty Homes Property Catalog"
        actions={
          <>
            <Suspense
              fallback={
                <span className="inline-flex items-center gap-2 rounded-full bg-[#0B0C0E] px-4 py-2 font-display text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F5C400]">
                  Active Listings
                </span>
              }
            >
              <ActiveListingCountPill />
            </Suspense>

            <Link
              href="/shortlist"
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#0B0C0E] bg-white px-5 py-2.5 font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#0B0C0E] transition-colors hover:bg-[#FEF8DB]"
            >
              <span>Compare Shortlist</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </>
        }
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

      {/* 3. HERO-BACKED SUB-MARKET EXPLORATION SECTION */}
      <section className="relative flex min-h-[75vh] flex-col justify-center overflow-hidden border-t border-zinc-200 bg-white py-24 lg:py-32">
        <div className="pointer-events-none absolute inset-0">
          <ParallaxImage
            src={SUBMARKET_BANNER_PHOTO}
            alt="Suburban residential developments across Nairobi"
            title="Nairobi Neighborhoods"
            speed={0.07}
            className="h-full w-full opacity-20"
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <DropReveal>
            <div className="glass-card rounded-3xl p-8 sm:p-12 lg:p-14">
              <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <h2 className="font-heading text-3xl tracking-tight text-[#141619]">
                    <span className="font-light">Filter directly by </span>
                    <span className="font-bold">Neighborhood</span>
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-700 sm:text-base">
                    Select any corridor in Nairobi to narrow the catalog, or request a guided
                    inspection tour.
                  </p>
                </div>

                <Link
                  href="/book-viewing"
                  className="glass-button-gleam inline-flex w-fit items-center gap-2 rounded-full px-6 py-3 font-display text-xs font-bold uppercase tracking-[0.14em]"
                >
                  <span>Book a Site Viewing</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>

              <LocationPills className="mt-8" />
            </div>
          </DropReveal>
        </div>
      </section>
    </>
  );
}
