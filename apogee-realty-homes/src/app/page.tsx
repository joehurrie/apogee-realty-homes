import { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  Clock,
  FileCheck2,
  MapPin,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { HomeHeroShowcase } from '@/components/home/HomeHeroShowcase';
import { HomeTestimonialBand } from '@/components/home/HomeTestimonialBand';
import { NairobiNeighborhoodMap } from '@/components/home/NairobiNeighborhoodMap';
import { ParallaxStatsBar } from '@/components/home/ParallaxStatsBar';
import { PropertyCard } from '@/components/properties';
import {
  CurtainReveal,
  DropReveal,
  ParallaxImage,
  RooflineAccent,
} from '@/components/ui';
import { getFeaturedProperties, getProperties } from '@/lib/db';
import {
  APOGEE_EMAIL,
  APOGEE_WORKING_HOURS,
  BANNER_WHATSAPP_MESSAGE,
  buildWhatsAppUrl,
} from '@/lib/whatsapp';

export const metadata: Metadata = {
  title: 'Apogee Realty Homes | Properties in Nairobi',
  description:
    'Verified residential and commercial properties in Nairobi. Sales, lettings, advisory, and property management with direct local viewings.',
  keywords: [
    'properties in Nairobi',
    'Nairobi real estate agency',
    'apartments for sale Nairobi',
    'townhouses for rent Karen Runda Kilimani',
    'property management Nairobi',
  ],
};

const HERO_POSTER_URL = '/uploads/pages/home.jpg';
const WHO_WE_ARE_PHOTO = '/uploads/pages/homeowner1.jpg';
const SERVICES_BANNER_PHOTO = '/uploads/pages/estate.jpg';
const WALKTHROUGH_VIDEO_URL =
  'https://videos.pexels.com/video-files/3773486/3773486-hd_1920_1080_30fps.mp4';

const SERVICE_TRACKS = [
  {
    id: 'buying',
    title: 'Property Buying',
    description:
      'Title verification, physical viewings, and purchase coordination from shortlist to handover.',
    href: '/properties?listingType=sale',
    cta: 'Sale Listings',
    image: '/uploads/pages/selling.jpeg',
    alt: 'Homeowners receiving keys to a newly acquired home in Nairobi',
  },
  {
    id: 'renting',
    title: 'Residential Lettings',
    description:
      'Inspected apartments and townhouses with clear utility terms and straightforward lease agreements.',
    href: '/properties?listingType=rent',
    cta: 'Rental Homes',
    image: '/uploads/pages/letting.jpeg',
    alt: 'Bright modern apartment living room prepared for viewing in Nairobi',
  },
  {
    id: 'management',
    title: 'Property Management',
    description:
      'Tenant vetting, rent collection monitoring, and scheduled upkeep across Nairobi residences.',
    href: '/property-management',
    cta: 'Management Desk',
    image: '/uploads/pages/manage.jpeg',
    alt: 'Property management and landlord oversight in Nairobi',
  },
] as const;

const TRUST_REASONS = [
  {
    title: 'Verified Property Records',
    description:
      'Every listing undergoes ownership, utility, and site checks before going live on our catalog.',
    Icon: FileCheck2,
  },
  {
    title: 'Nairobi Neighborhood Focus',
    description:
      'On-ground knowledge across Kilimani, Westlands, Karen, Runda, Lavington, Kileleshwa, and Syokimau.',
    Icon: MapPin,
  },
  {
    title: 'Direct Communication',
    description:
      'Straight pricing in KES, scheduled on-site or live video viewings, and clear status updates.',
    Icon: ShieldCheck,
  },
  {
    title: 'Mondayâ€“Saturday Desk',
    description:
      'Dedicated coordination during Nairobi working hours plus instant 24/7 digital enquiry routing.',
    Icon: Clock,
  },
] as const;

async function StatsLoader() {
  const allProperties = await getProperties();
  return <ParallaxStatsBar propertiesListed={allProperties.length} />;
}

async function FeaturedListingsGrid() {
  const featured = await getFeaturedProperties();
  const displayCount =
    featured.length >= 6 ? 6 : featured.length >= 3 ? 3 : featured.length;
  const displayedListings = featured.slice(0, displayCount);

  return (
    <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-10">
      {displayedListings.map((property) => (
        <PropertyCard key={property.id} property={property} />
      ))}
    </div>
  );
}

async function NeighborhoodMapLoader() {
  const allProperties = await getProperties();
  return <NairobiNeighborhoodMap properties={allProperties} />;
}

export default function HomePage() {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ?? 'https://apogeerealtyhomes.co.ke';

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'RealEstateAgent',
    name: 'Apogee Realty Homes',
    url: siteUrl,
    telephone: '+254721426508',
    email: APOGEE_EMAIL,
    areaServed: ['Nairobi'],
    openingHours: 'Mo-Sa 08:30-17:30',
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 1. CLEAN FULL-VIEWPORT HERO WITH HORIZONTAL L->R BACKGROUND CAROUSEL & COLLAPSIBLE SEARCH */}
      <HomeHeroShowcase />

      {/* 2. WHO WE ARE (#FFFFFF) â€” Balanced desktop image & copy */}
      <section className="w-full bg-white py-24 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-10 bg-[#F5C400]" aria-hidden="true" />
                <h2 className="font-heading text-3xl tracking-tight text-[#2b304e] sm:text-4xl lg:text-[2.65rem]">
                  <span className="font-light">Welcome </span>
                  <span className="font-bold">Home</span>
                </h2>
              </div>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-700 sm:text-lg">
                Apogee Realty Homes handles property sales, lettings, advisory, and management in
                Nairobi. Every property is verified for ownership records, utility status, to ensure
                you find the perfect home for your needs.
              </p>

              <div className="mt-8 grid grid-cols-2 gap-6 border-t border-zinc-200 pt-6">
                <div>
                  <p className="font-heading text-xl font-bold text-[#2b304e]">
                    Properties in Nairobi
                  </p>
                  <p className="mt-1 text-xs text-zinc-600">
                    Kilimani, Westlands, Kiambu Karen &amp; Runda and Environs
                  </p>
                </div>
                <div>
                  <p className="font-heading text-xl font-bold text-[#2b304e]">
                    Office Hours
                  </p>
                  <p className="mt-1 text-xs text-zinc-600">{APOGEE_WORKING_HOURS}</p>
                </div>
              </div>

              <div className="mt-8">
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-3 border-b-2 border-[#F5C400] pb-1.5 font-display text-xs font-bold uppercase tracking-[0.18em] text-[#2b304e] transition-all duration-300 hover:gap-4 hover:border-[#2b304e]"
                >
                  <span>More About Apogee</span>
                  <ArrowRight
                    className="h-4 w-4 text-[#2b304e] transition-transform duration-300 group-hover:translate-x-0.5"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>

            {/* Single baseline aspect-[4/5] image â€” balanced proportion on desktop */}
            <div className="lg:col-span-5">
              <div className="aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[#F5F6F8] shadow-[0_20px_50px_-24px_rgba(43,48,78,0.2)] lg:ml-auto lg:max-w-md">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={WHO_WE_ARE_PHOTO}
                  alt="Properties and homes verified by Apogee Realty Homes in Nairobi"
                  title="Who We Are â€” Apogee Realty Homes"
                  loading="lazy"
                  className="h-full w-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. PARALLAX STATISTICS BAR */}
      <Suspense
        fallback={
          <div className="h-36 w-full bg-[#2b304e]" />
        }
      >
        <StatsLoader />
      </Suspense>

      {/* 4. FULL-SCREEN BACKGROUND VIDEO â€” Placed above Core Property Services */}
      <section
        aria-label="Property walkthrough showcase"
        className="relative flex min-h-[85vh] w-full items-center overflow-hidden bg-[#2b304e] py-24"
      >
        <video
          src={WALKTHROUGH_VIDEO_URL}
          poster={HERO_POSTER_URL}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label="Silent residential property walkthrough video"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#2b304e]/75 via-[#2b304e]/40 to-transparent"
        />

        <div className="relative z-20 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-lg text-white">
            <RooflineAccent />
            <h2 className="mt-6 font-heading text-3xl tracking-tight text-white drop-shadow-sm sm:text-4xl lg:text-[2.85rem] lg:leading-[1.08]">
              <span className="block font-light">Homes selected around</span>
              <span className="block font-bold">how you live.</span>
            </h2>
            <p className="mt-5 text-base font-medium leading-relaxed text-white/90 sm:text-lg">
              Every home is verified before listing and tailored to your lifestyle and
              budget.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#featured-properties"
                className="btn-yellow inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-display text-xs font-bold uppercase tracking-[0.16em]"
              >
                <span>Browse Featured Homes</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 5. STATIC TRUST PROMISE STATEMENT â€” Placed directly below the video section */}
      <HomeTestimonialBand />



      {/* 7. FEATURED NAIROBI PROPERTIES (#FFFFFF) */}
      <section
        id="featured-properties"
        className="w-full bg-white py-24 lg:py-32"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-6 border-b border-zinc-200 pb-10 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-10 bg-[#F5C400]" aria-hidden="true" />
                <span className="font-display text-xs font-bold uppercase tracking-[0.18em] text-[#2b304e]">
                  Active Portfolio
                </span>
              </div>
              <h2 className="mt-4 font-heading text-3xl tracking-tight text-[#2b304e] sm:text-4xl lg:text-[2.65rem]">
                <span className="font-light">Featured </span>
                <span className="font-bold">Nairobi Properties</span>
              </h2>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-zinc-600">
                Verified homes and parcels across Nairobi ready for on-site inspection or live
                video walkthrough.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/shortlist"
                className="btn-white inline-flex items-center gap-2 rounded-full px-6 py-3.5 font-display text-xs font-bold uppercase tracking-[0.14em]"
              >
                <span>Shortlist</span>
              </Link>
              <Link
                href="/properties"
                className="btn-blue inline-flex w-fit items-center gap-2.5 rounded-full px-7 py-3.5 font-display text-xs font-bold uppercase tracking-[0.14em]"
              >
                <span>Browse All Properties</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <Suspense
            fallback={
              <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
                <div className="aspect-[4/5] rounded-2xl bg-[#F5F6F8]" />
                <div className="aspect-[4/5] rounded-2xl bg-[#F5F6F8]" />
                <div className="aspect-[4/5] rounded-2xl bg-[#F5F6F8]" />
              </div>
            }
          >
            <FeaturedListingsGrid />
          </Suspense>
        </div>
      </section>
      {/* 6. CORE PROPERTY SERVICES — Compact cards, bottom-to-top yellow wash, minimal arrow */}
      <section className="w-full bg-white pb-20 lg:pb-24">
        <div className="relative overflow-hidden pb-28 pt-20 lg:pb-32 lg:pt-24">
          <div className="pointer-events-none absolute inset-0">
            <ParallaxImage
              src={SERVICES_BANNER_PHOTO}
              alt="Multi-unit gated residence managed by Apogee Realty Homes in Nairobi"
              title="Core Brokerage Services"
              speed={0.08}
              className="h-full w-full"
            />
          </div>
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[#F5C400]/88"
          />

          <div className="relative z-10 mx-auto max-w-[1440px] px-5 text-center sm:px-8 lg:px-12">
            <span className="font-display text-[11px] font-bold uppercase tracking-[0.24em] text-[#2b304e]">
              Apogee Realty Homes
            </span>
            <h2 className="mt-2.5 font-heading text-3xl tracking-tight text-[#2b304e] sm:text-4xl lg:text-5xl">
              <span className="font-light">Core </span>
              <span className="font-bold">Property Services</span>
            </h2>
            <div
              aria-hidden="true"
              className="mx-auto mt-6 h-[2px] w-16 bg-[#2b304e]"
            />
          </div>
        </div>

        <div className="relative z-20 mx-auto -mt-20 w-full max-w-[1440px] px-5 sm:px-8 lg:-mt-24 lg:px-12">
          <div className="grid grid-cols-1 gap-7 md:grid-cols-3 lg:gap-8">
            {SERVICE_TRACKS.map((track, idx) => (
              <DropReveal key={track.id} delayMs={idx * 90}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#2b304e]/12 bg-white shadow-[0_18px_45px_-20px_rgba(43,48,78,0.16)]">
                  <CurtainReveal
                    variant="gleam"
                    direction="bottom"
                    delayMs={idx * 90}
                    className="aspect-[16/10] w-full rounded-t-2xl bg-[#F5F6F8]"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={track.image}
                      alt={track.alt}
                      title={track.title}
                      loading="lazy"
                      className="h-full w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </CurtainReveal>

                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <h3 className="font-heading text-lg font-bold tracking-tight text-[#2b304e] sm:text-xl">
                        {track.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                        {track.description}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-zinc-200/70 pt-4">
                      <Link
                        href={track.href}
                        className="font-display text-xs font-bold uppercase tracking-[0.14em] text-[#2b304e] transition-colors hover:text-[#F5C400]"
                      >
                        {track.cta}
                      </Link>
                      <Link
                        href={track.href}
                        aria-label={track.cta}
                        className="inline-flex items-center justify-center text-[#F5C400] transition-transform duration-300 group-hover:translate-x-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C400]"
                      >
                        <ArrowRight className="h-5 w-5" strokeWidth={2} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              </DropReveal>
            ))}
          </div>
        </div>
      </section>
      {/* 8. GOOGLE MAPS-POWERED INTERACTIVE NAIROBI NEIGHBORHOOD MAP */}
      <Suspense
        fallback={<div className="h-[520px] w-full bg-[#F5F6F8]" />}
      >
        <NeighborhoodMapLoader />
      </Suspense>

      {/* 9. WHY CLIENTS WORK WITH US â€” Positioned after the neighborhood map, with NO image */}
      <section className="w-full bg-white py-24 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-2xl">
            <RooflineAccent />
            <h2 className="mt-5 font-heading text-3xl tracking-tight text-[#2b304e] sm:text-4xl lg:text-[2.6rem]">
              <span className="font-light">Why Clients </span>
              <span className="font-bold">Work With Us</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-600 sm:text-lg">
              Buying, leasing, or delegating management works faster when ownership checks, KES
              expectations, and viewing logistics are settled up front.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 border-t border-zinc-200 pt-10 sm:grid-cols-2 lg:grid-cols-4">
            {TRUST_REASONS.map((reason) => {
              const Icon = reason.Icon;
              return (
                <div key={reason.title} className="glass-card rounded-2xl p-6 sm:p-7">
                  <Icon
                    className="h-11 w-11 text-[#F5C400]"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <h3 className="mt-5 font-heading text-lg font-bold text-[#2b304e]">
                    {reason.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                    {reason.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. FULL-BLEED FLUSH CLOSING BANNER ATTACHED TO FOOTER */}
      <section
        aria-label="Schedule a viewing or browse properties"
        className="w-full rounded-none bg-[#F5C400] py-14 text-[#2b304e] sm:py-16"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div>
            <h3 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
              Ready to inspect a home this week?
            </h3>
            <p className="mt-2.5 max-w-xl text-sm font-medium leading-relaxed text-[#2b304e]/85 sm:text-base">
              Share your preferred property, budget, or timeline and our Nairobi team will
              coordinate viewing logistics.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:items-center">
            <div className="flex items-center justify-center sm:justify-start">
              <svg
                viewBox="0 0 64 64"
                fill="none"
                aria-hidden="true"
                className="h-24 w-24 sm:h-28 sm:w-28"
              >
                <circle
                  cx="22"
                  cy="32"
                  r="11"
                  stroke="#2b304e"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  className="animate-stroke-trace"
                />
                <path
                  d="M33 32H56M47 32V41M54 32V38"
                  stroke="#2b304e"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="animate-stroke-trace"
                />
              </svg>
            </div>
            <a
              href={buildWhatsAppUrl(BANNER_WHATSAPP_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-white inline-flex w-full items-center justify-center gap-2.5 rounded-full px-6 py-3.5 font-display text-xs font-semibold uppercase tracking-[0.14em]"
            >
              <MessageCircle className="h-5 w-5 text-emerald-600" strokeWidth={1.75} aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
            <Link
              href="/properties"
              className="btn-blue inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3.5 font-display text-xs font-bold uppercase tracking-[0.14em]"
            >
              <span>View Properties</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}