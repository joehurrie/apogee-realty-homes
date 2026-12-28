import { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Check, MapPin, ShieldCheck } from 'lucide-react';
import {
  PropertyCard,
  PropertyDetailActions,
  PropertyFilmstripGallery,
  StatusBadge,
} from '@/components/properties';
import {
  DropReveal,
  PageHero,
  ParallaxImage,
  RooflineAccent,
} from '@/components/ui';
import { getProperties, getPropertyBySlug } from '@/lib/db';
import { APOGEE_LOCATIONS_DISPLAY, formatKesPrice } from '@/lib/whatsapp';

const FALLBACK_HERO_PHOTO =
  'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1600';
const RELATED_BANNER_PHOTO =
  'https://images.pexels.com/photos/206172/pexels-photo-206172.jpeg?auto=compress&cs=tinysrgb&w=1600';

export async function generateStaticParams() {
  const properties = await getProperties();
  return properties.map((property) => ({ slug: property.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);

  if (!property) {
    return {
      title: 'Listing Not Found | Apogee Realty Homes',
    };
  }

  const orderedMedia = [...property.media].sort((a, b) => a.sortOrder - b.sortOrder);
  const coverImage =
    orderedMedia.find((m) => m.mediaType === 'image' && m.isCover) ??
    orderedMedia.find((m) => m.mediaType === 'image');

  return {
    title:
      property.seoTitle ||
      `${property.title} | ${property.location}, ${property.region} | Apogee Realty Homes`,
    description: property.seoDescription || property.overview,
    keywords: property.seoKeywords,
    openGraph: {
      title: property.seoTitle || `${property.title} | Apogee Realty Homes`,
      description: property.seoDescription || property.overview,
      images: coverImage?.url ? [{ url: coverImage.url }] : undefined,
    },
  };
}

async function PropertyDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const property = await getPropertyBySlug(slug);

  if (!property) {
    notFound();
  }

  const allProperties = await getProperties();
  const relatedProperties = allProperties
    .filter((item) => item.id !== property.id)
    .sort((a, b) => Number(b.region === property.region) - Number(a.region === property.region))
    .slice(0, 3);

  const orderedMedia = [...property.media].sort((a, b) => a.sortOrder - b.sortOrder);
  const imageMedia = orderedMedia.filter((m) => m.mediaType === 'image');
  const videoMedia = orderedMedia.filter((m) => m.mediaType === 'video');

  const coverImage = imageMedia.find((m) => m.isCover) ?? imageMedia[0];
  const heroPhotoSrc = coverImage?.url ?? FALLBACK_HERO_PHOTO;
  const heroPhotoAlt =
    coverImage?.alt_text ?? `${property.title} in ${property.location}, ${property.region}`;
  const heroPhotoTitle = coverImage?.seo_title ?? property.title;

  const formattedPrice = formatKesPrice(property.priceKes, property.listingType);
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ?? 'https://apogeerealtyhomes.co.ke';

  const specRows: Array<{ label: string; value: string }> = [
    {
      label: property.listingType === 'sale' ? 'Asking Price' : 'Monthly Rent',
      value: formattedPrice,
    },
    {
      label: 'Location',
      value: `${property.location}, ${property.region}`,
    },
    { label: 'Property Type', value: property.propertyType },
    {
      label: 'Bedrooms',
      value:
        property.bedrooms === 'N/A'
          ? 'Commercial / Plot'
          : String(property.bedrooms),
    },
    {
      label: 'Bathrooms',
      value: property.bathrooms > 0 ? String(property.bathrooms) : 'Shared / N/A',
    },
    { label: 'Floor Area / Plot Size', value: property.areaLabel },
    {
      label: 'Title Type',
      value: property.titleType,
    },
    {
      label: 'Year Built',
      value: property.yearBuilt ? String(property.yearBuilt) : 'Confirmed on request',
    },
    {
      label: 'Service Charge',
      value: property.serviceCharge || 'Included / Not applicable',
    },
    {
      label: 'Parking Spaces',
      value:
        property.parkingSpaces > 0
          ? `${property.parkingSpaces} Dedicated`
          : 'On-site / Confirmed on request',
    },
    {
      label: 'Availability Date',
      value: property.availabilityDate || 'Immediate',
    },
  ];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'RealEstateListing',
    name: property.title,
    description: property.seoDescription || property.overview,
    url: `${siteUrl}/properties/${property.slug}`,
    image: heroPhotoSrc,
    offers: {
      '@type': 'Offer',
      price: property.priceKes,
      priceCurrency: 'KES',
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: property.location,
      addressRegion: property.region,
      addressCountry: 'KE',
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 1. CONSISTENT home.jpg DIAGONAL HERO WITH LISTING'S OWN PHOTOGRAPH */}
      <PageHero
        eyebrow={`${property.listingType === 'sale' ? 'For Sale' : 'For Rent'} · ${property.location}, ${property.region}`}
        title={property.title}
        subtitle={`${formattedPrice} — ${property.areaLabel}`}
        imageSrc={heroPhotoSrc}
        imageAlt={heroPhotoAlt}
        imageTitle={heroPhotoTitle}
        actions={
          <>
            <StatusBadge status={property.status} />
            <Link
              href={`/book-viewing?property=${encodeURIComponent(property.slug)}`}
              className="btn-gleam inline-flex items-center gap-2 rounded-full bg-[#0B0C0E] px-6 py-3 font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#F5C400] transition-transform hover:-translate-y-0.5"
            >
              <span>Book Site Viewing</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/properties"
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#0B0C0E] bg-white px-5 py-2.5 font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#0B0C0E] transition-colors hover:bg-[#FEF8DB]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>All Properties</span>
            </Link>
          </>
        }
      />

      {/* 2. OVERVIEW + HAIRLINE SPECS LEDGER BESIDE STICKY GLASS ACTIONS (#F5F6F8 dot matrix) */}
      <section className="bg-world-dots w-full bg-[#F5F6F8] py-24 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            <div className="space-y-14 lg:col-span-7">
              <DropReveal immediate className="glass-card rounded-2xl p-8 sm:p-10">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#8A5E00]">
                  <MapPin className="h-4 w-4 text-[#F5C400]" aria-hidden="true" />
                  <span>
                    {property.location}, {property.region}
                  </span>
                </div>
                <h2 className="mt-3 font-heading text-2xl font-bold tracking-tight text-[#141619] sm:text-3xl">
                  Property Overview
                </h2>
                <p className="mt-4 text-base leading-relaxed text-zinc-700">
                  {property.overview}
                </p>
                {property.surroundings && (
                  <p className="mt-4 border-t border-zinc-100 pt-4 text-sm leading-relaxed text-zinc-600">
                    {property.surroundings}
                  </p>
                )}
              </DropReveal>

              {/* Hairline Specification Ledger */}
              <div>
                <h2 className="font-heading text-2xl font-bold tracking-tight text-[#141619]">
                  Key Specifications
                </h2>
                <dl className="glass-card mt-5 divide-y divide-zinc-200/80 rounded-2xl px-7 py-2">
                  {specRows.map((row) => (
                    <div
                      key={row.label}
                      className="flex flex-col justify-between gap-1 py-4 sm:flex-row sm:items-center"
                    >
                      <dt className="text-sm text-zinc-500">{row.label}</dt>
                      <dd className="text-sm font-semibold text-[#141619]">{row.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              {/* Utilities & Amenities */}
              {property.amenities.length > 0 && (
                <div>
                  <h2 className="font-heading text-2xl font-bold tracking-tight text-[#141619]">
                    Utilities & Features
                  </h2>
                  <ul className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {property.amenities.map((amenity) => (
                      <li
                        key={amenity}
                        className="card-glass-hover flex items-center gap-3 rounded-xl bg-white px-4 py-3 text-sm text-[#141619]"
                      >
                        <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F5C400] text-[#0B0C0E]">
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <span>{amenity}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <aside className="space-y-6 lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <PropertyDetailActions
                  property={{
                    slug: property.slug,
                    title: property.title,
                    location: property.location,
                  }}
                />

                <div className="mt-6 rounded-2xl border border-zinc-200 bg-white p-6">
                  <div className="flex items-center gap-2.5 text-[#8A5E00]">
                    <ShieldCheck className="h-5 w-5 text-[#F5C400]" aria-hidden="true" />
                    <span className="font-display text-xs font-semibold uppercase tracking-[0.16em]">
                      Viewing Protocol
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                    Inspections across {APOGEE_LOCATIONS_DISPLAY} are scheduled in advance with a
                    dedicated representative. Virtual live walkthroughs can also be requested via
                    the booking form.
                  </p>
                  <Link
                    href={`/properties?location=${encodeURIComponent(property.location)}`}
                    className="mt-4 inline-block font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#8A5E00] underline decoration-[#F5C400] underline-offset-4 hover:text-[#141619]"
                  >
                    More listings in {property.location}
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE PHOTO FILMSTRIP GALLERY (#FFFFFF) */}
      {imageMedia.length > 0 && (
        <section className="flex min-h-[85vh] w-full flex-col justify-center bg-white py-24 lg:py-32">
          <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
            <PropertyFilmstripGallery photos={imageMedia} title={property.title} />
          </div>
        </section>
      )}

      {/* 4. DEDICATED FULL-WIDTH VIDEO TOUR (#F5F6F8) when video exists */}
      {videoMedia.length > 0 && (
        <section className="flex min-h-[85vh] w-full flex-col justify-center bg-[#F5F6F8] py-24 lg:py-32">
          <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
            <div className="mb-10 max-w-2xl">
              <RooflineAccent />
              <h2 className="mt-4 font-heading text-2xl font-bold tracking-tight text-[#141619] sm:text-3xl">
                Video Walkthrough
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">
                {videoMedia[0].seo_description ||
                  `Guided visual walkthrough of ${property.title} in ${property.location}.`}
              </p>
            </div>

            <div className="glass-card overflow-hidden rounded-2xl p-2.5">
              <video
                src={videoMedia[0].url}
                poster={videoMedia[0].thumbnailUrl ?? heroPhotoSrc}
                controls
                playsInline
                preload="metadata"
                aria-label={videoMedia[0].alt_text || `${property.title} video walkthrough`}
                className="aspect-video w-full rounded-xl bg-zinc-100 object-cover"
              />
            </div>
          </div>
        </section>
      )}

      {/* 5. SIMILAR HOMES WITH home.jpg YELLOW BANNER SEAM */}
      {relatedProperties.length > 0 && (
        <section className="flex min-h-[100dvh] w-full flex-col justify-center bg-white pb-24 lg:pb-32">
          <div className="relative overflow-hidden pb-36 pt-20 lg:pb-44 lg:pt-24">
            <div className="pointer-events-none absolute inset-0">
            <ParallaxImage
              src={RELATED_BANNER_PHOTO}
              alt="Related residential listings in Nairobi"
              title="Nearby Nairobi Portfolio"
              speed={0.07}
              className="h-full w-full"
            />
            </div>
            <div aria-hidden="true" className="absolute inset-0 bg-[#F5C400]/88" />

            <div className="relative z-10 mx-auto flex max-w-[1440px] flex-col justify-between gap-4 px-5 sm:flex-row sm:items-end sm:px-8 lg:px-12">
              <div>
                <h2 className="font-heading text-3xl tracking-tight text-[#0B0C0E] sm:text-4xl">
                  <span className="font-light">Nearby & </span>
                  <span className="font-bold">Related Listings</span>
                </h2>
                <p className="mt-2 text-sm font-medium text-[#0B0C0E]/85">
                  Additional verified properties across Nairobi.
                </p>
              </div>
              <Link
                href="/properties"
                className="glass-button inline-flex w-fit items-center gap-2 rounded-full px-6 py-3 font-display text-xs font-bold uppercase tracking-[0.14em]"
              >
                <span>View All Listings</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="relative z-20 mx-auto -mt-28 w-full max-w-[1440px] px-5 sm:px-8 lg:-mt-32 lg:px-12">
            <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
              {relatedProperties.map((item) => (
                <PropertyCard key={item.id} property={item} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

export default function PropertyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12">
          <div className="h-[520px] rounded-2xl bg-[#F5F6F8]" />
        </div>
      }
    >
      <PropertyDetailContent params={params} />
    </Suspense>
  );
}
