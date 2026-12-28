import { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  ChevronRight,
  Clock,
  FileCheck2,
  MapPin,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { HomeHeroShowcase } from '@/components/home/HomeHeroShowcase';
import { HomeTestimonialBand } from '@/components/home/HomeTestimonialBand';
import { PropertyCard } from '@/components/properties';
import {
  BlueprintHouseIcon,
  CurtainReveal,
  DropReveal,
  FadeUp,
  House3DAccent,
  HouseMarkIcon,
  KeyHomeIcon,
  LocationPills,
  ParallaxImage,
  RooflineAccent,
  SlideInReveal,
} from '@/components/ui';
import { getFeaturedProperties } from '@/lib/db';
import {
  APOGEE_EMAIL,
  APOGEE_LOCATIONS_DISPLAY,
  APOGEE_PHONE_DISPLAY,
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

const HERO_POSTER_URL =
  'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1920';
const APPROACH_LEFT_PHOTO =
  'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=1200';
const APPROACH_RIGHT_PHOTO =
  'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1200';
const SERVICES_BANNER_PHOTO =
  'https://images.pexels.com/photos/206172/pexels-photo-206172.jpeg?auto=compress&cs=tinysrgb&w=1800';
const CHOOSE_US_PHOTO =
  'https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg?auto=compress&cs=tinysrgb&w=1400';
const NEIGHBORHOOD_BANNER_PHOTO =
  'https://images.pexels.com/photos/2121121/pexels-photo-2121121.jpeg?auto=compress&cs=tinysrgb&w=1600';
const WALKTHROUGH_VIDEO_URL =
  'https://videos.pexels.com/video-files/3773486/3773486-hd_1920_1080_30fps.mp4';

const SERVICE_TRACKS = [
  {
    id: 'buying',
    title: 'Property Buying',
    category: 'ACQUISITION',
    description:
      'Title verification, physical viewings, and purchase coordination from shortlist to handover.',
    href: '/properties?listingType=sale',
    cta: 'Sale Listings',
    image:
      'https://images.pexels.com/photos/1396132/pexels-photo-1396132.jpeg?auto=compress&cs=tinysrgb&w=1000',
    alt: 'Modern single-family house exterior in Nairobi',
    Icon: HouseMarkIcon,
  },
  {
    id: 'renting',
    title: 'Residential Lettings',
    category: 'LEASING',
    description:
      'Inspected apartments and townhouses with clear utility terms and straightforward lease agreements.',
    href: '/properties?listingType=rent',
    cta: 'Rental Homes',
    image:
      'https://images.pexels.com/photos/2121121/pexels-photo-2121121.jpeg?auto=compress&cs=tinysrgb&w=1000',
    alt: 'Bright modern apartment living room prepared for viewing in Nairobi',
    Icon: KeyHomeIcon,
  },
  {
    id: 'management',
    title: 'Property Management',
    category: 'LANDLORD DESK',
    description:
      'Tenant vetting, rent collection monitoring, and scheduled upkeep across Nairobi residences.',
    href: '/property-management',
    cta: 'Management Desk',
    image:
      'https://images.pexels.com/photos/206172/pexels-photo-206172.jpeg?auto=compress&cs=tinysrgb&w=1000',
    alt: 'Multi-unit gated residence managed by Apogee Realty Homes in Nairobi',
    Icon: BlueprintHouseIcon,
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
    title: 'Monday–Saturday Desk',
    description:
      'Dedicated coordination during Nairobi working hours plus instant 24/7 digital enquiry routing.',
    Icon: Clock,
  },
] as const;

async function FeaturedListingsGrid() {
  const featured = await getFeaturedProperties();
  const displayCount =
    featured.length >= 6 ? 6 : featured.length >= 3 ? 3 : featured.length;
  const displayedListings = featured.slice(0, displayCount);
  return (
    <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-12">
      {displayedListings.map((property) => (
        <PropertyCard key={property.id} property={property} />
      ))}
    </div>
  );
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

      {/* 1. FULL-VIEWPORT HERO WITH HORIZONTAL L->R BACKGROUND CAROUSEL */}
      <HomeHeroShowcase />

      {/* 2. WHO WE ARE (#FFFFFF) */}
      <section className="flex min-h-[100dvh] w-full flex-col justify-center overflow-x-clip bg-white py-24 lg:py-32">
        <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-12 lg:gap-20">
            <div className="lg:col-span-5">
              <FadeUp>
                <div className="flex items-center gap-3">
                  <span className="h-[2px] w-10 bg-[#F5C400]" aria-hidden="true" />
                  <h2 className="font-heading text-3xl tracking-tight text-[#141619] sm:text-4xl lg:text-[2.75rem]">
                    <span className="font-light">Who </span>
                    <span className="font-bold">We Are</span>
                  </h2>
                </div>

                <p className="mt-7 text-base leading-relaxed text-zinc-700 sm:text-lg">
                  Apogee Realty Homes handles property sales, lettings, advisory, and landlord
                  management for properties in Nairobi. Every instruction opens with title and
                  utility verification before viewings are scheduled.
                </p>

                <p className="mt-5 text-base leading-relaxed text-zinc-600">
                  Whether purchasing in Kilimani, leasing in Westlands or Lavington, or entrusting
                  residential units to our management team, expectations and KES figures remain
                  clear from day one.
                </p>

                <div className="mt-9 grid grid-cols-2 gap-8 border-t border-zinc-200 pt-7">
                  <div>
                    <p className="font-heading text-2xl font-bold text-[#141619]">
                      Properties in Nairobi
                    </p>
                    <p className="mt-1.5 text-xs text-zinc-600">
                      Kilimani, Westlands, Karen & Runda
                    </p>
                  </div>
                  <div>
                    <p className="font-heading text-2xl font-bold text-[#141619]">
                      Mon – Sat
                    </p>
                    <p className="mt-1.5 text-xs text-zinc-600">{APOGEE_WORKING_HOURS}</p>
                  </div>
                </div>

                <div className="mt-10">
                  <Link
                    href="/about"
                    className="group inline-flex items-center gap-3 border-b-2 border-[#F5C400] pb-1.5 font-display text-xs font-bold uppercase tracking-[0.18em] text-[#141619] transition-all duration-300 hover:gap-4 hover:border-[#141619]"
                  >
                    <span>More About Apogee</span>
                    <ArrowRight
                      className="h-4 w-4 text-[#8A5E00] transition-transform duration-300 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </div>
              </FadeUp>
            </div>

            <div className="relative py-6 lg:col-span-7">
              <div
                aria-hidden="true"
                className="absolute right-0 top-0 h-56 w-56 rounded-2xl bg-[#F5C400] sm:h-80 sm:w-80"
              />
              <div className="relative z-10 grid grid-cols-1 items-center gap-7 pt-6 sm:grid-cols-2 sm:pr-10">
                <SlideInReveal direction="left">
                  <div className="glass-card overflow-hidden rounded-2xl p-2">
                    <div className="aspect-[4/5] w-full overflow-hidden rounded-xl">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={APPROACH_LEFT_PHOTO}
                        alt="Suburban standalone residence with landscaped garden in Nairobi"
                        title="Residential Sales Advisory"
                        loading="lazy"
                        className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
                      />
                    </div>
                  </div>
                </SlideInReveal>

                <SlideInReveal direction="right" delayMs={100}>
                  <div className="glass-card overflow-hidden rounded-2xl p-2 sm:translate-y-12">
                    <div className="aspect-[4/5] w-full overflow-hidden rounded-xl">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={APPROACH_RIGHT_PHOTO}
                        alt="Light-filled interior living space inspected for leasing and sales"
                        title="Verified Home Inspections"
                        loading="lazy"
                        className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
                      />
                    </div>
                  </div>
                </SlideInReveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. TEXTURED QUOTE & STANDARDS BAND (#F5F6F8) */}
      <HomeTestimonialBand />

      {/* 4. CORE PROPERTY SERVICES BANNER WITH STRADDLING FROSTED CARDS */}
      <section className="flex min-h-[100dvh] w-full flex-col justify-center bg-white pb-24 lg:pb-32">
        <div className="relative overflow-hidden pb-36 pt-24 lg:pb-44 lg:pt-28">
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
            <FadeUp>
              <span className="font-display text-[11px] font-bold uppercase tracking-[0.24em] text-[#0B0C0E]">
                Apogee Realty Homes
              </span>
              <h2 className="mt-2.5 font-heading text-3xl tracking-tight text-[#0B0C0E] sm:text-4xl lg:text-5xl">
                <span className="font-light">Core </span>
                <span className="font-bold">Property Services</span>
              </h2>
              <div
                aria-hidden="true"
                className="mx-auto mt-6 h-[2px] w-16 bg-[#0B0C0E]"
              />
            </FadeUp>
          </div>
        </div>

        <div className="relative z-20 mx-auto -mt-28 w-full max-w-[1440px] px-5 sm:px-8 lg:-mt-32 lg:px-12">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3 lg:gap-10">
            {SERVICE_TRACKS.map((track, idx) => {
              const Icon = track.Icon;
              return (
                <DropReveal key={track.id} delayMs={idx * 90}>
                  <article className="glass-card card-glass-hover group relative flex h-full flex-col overflow-hidden rounded-2xl p-0">
                    <div className="aspect-[4/3] w-full overflow-hidden rounded-t-2xl bg-[#F5F6F8]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={track.image}
                        alt={track.alt}
                        title={track.title}
                        loading="lazy"
                        className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>

                    <div className="relative flex flex-1 flex-col justify-between px-6 pb-7 pt-9">
                      <span className="absolute -top-6 left-6 inline-flex h-12 w-12 items-center justify-center rounded-full border-4 border-white bg-[#F5C400] text-[#0B0C0E] shadow-md transition-transform duration-300 group-hover:scale-110">
                        <Icon className="h-5 w-5" />
                      </span>

                      <div>
                        <span className="font-display text-[10px] font-bold uppercase tracking-[0.2em] text-[#8A5E00]">
                          {track.category}
                        </span>
                        <h3 className="mt-2 font-heading text-xl font-bold tracking-tight text-[#141619]">
                          {track.title}
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                          {track.description}
                        </p>
                      </div>

                      {/* Compact properties.jpg-inspired footer action */}
                      <div className="mt-7 flex items-center justify-between border-t border-zinc-200/70 pt-5">
                        <Link
                          href={track.href}
                          className="font-display text-xs font-bold uppercase tracking-[0.14em] text-[#141619] transition-colors hover:text-[#8A5E00]"
                        >
                          {track.cta}
                        </Link>
                        <Link
                          href={track.href}
                          aria-label={track.cta}
                          className="glass-button-gleam inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full"
                        >
                          <ChevronRight
                            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </Link>
                      </div>
                    </div>
                  </article>
                </DropReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. WHY CLIENTS WORK WITH US (#F5F6F8 bg-world-dots) */}
      <section className="bg-world-dots flex min-h-[100dvh] w-full flex-col justify-center bg-[#F5F6F8] py-24 lg:py-32">
        <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-12 lg:gap-20">
            <div className="relative lg:col-span-5">
              <div
                aria-hidden="true"
                className="absolute -bottom-5 -left-5 hidden h-52 w-52 rounded-2xl bg-[#F5C400] sm:block"
              />
              <CurtainReveal
                variant="gleam"
                className="glass-card relative z-10 overflow-hidden rounded-2xl p-2.5"
              >
                <ParallaxImage
                  src={CHOOSE_US_PHOTO}
                  alt="Architectural home facade inspected by Apogee Realty Homes in Nairobi"
                  title="Apogee Realty Homes Verification"
                  className="aspect-[4/5] rounded-xl"
                />
                <div className="hero-glass-card absolute inset-x-6 bottom-6 z-20 rounded-xl p-5 sm:p-6">
                  <p className="font-display text-[10px] font-bold uppercase tracking-[0.2em] text-[#8A5E00]">
                    Properties in Nairobi
                  </p>
                  <p className="mt-1.5 font-heading text-lg font-bold text-[#141619]">
                    {APOGEE_LOCATIONS_DISPLAY}
                  </p>
                  <p className="mt-1 text-xs font-medium text-zinc-600">{APOGEE_PHONE_DISPLAY}</p>
                </div>
              </CurtainReveal>
            </div>

            <div className="lg:col-span-7">
              <FadeUp>
                <RooflineAccent />
                <h2 className="mt-5 font-heading text-3xl tracking-tight text-[#141619] sm:text-4xl lg:text-[2.6rem]">
                  <span className="font-light">Why Clients </span>
                  <span className="font-bold">Work With Us</span>
                </h2>
                <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-600 sm:text-lg">
                  Buying, leasing, or delegating management works faster when ownership checks,
                  KES expectations, and viewing logistics are settled up front.
                </p>
              </FadeUp>

              <div className="mt-12 grid grid-cols-1 gap-8 border-t border-zinc-300/70 pt-10 sm:grid-cols-2 lg:gap-10">
                {TRUST_REASONS.map((reason, idx) => {
                  const Icon = reason.Icon;
                  return (
                    <FadeUp key={reason.title} delayMs={idx * 70}>
                      <div className="glass-card rounded-2xl p-6 sm:p-7">
                        <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#F5C400] text-[#0B0C0E] shadow-sm">
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <h3 className="mt-5 font-heading text-lg font-bold text-[#141619]">
                          {reason.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                          {reason.description}
                        </p>
                      </div>
                    </FadeUp>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FULL-SCREEN BACKGROUND VIDEO (100dvh) */}
      <section
        aria-label="Property walkthrough showcase"
        className="relative flex min-h-[100dvh] w-full items-center overflow-hidden bg-white py-24"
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
          className="apogee-diagonal-hero pointer-events-none absolute inset-0 z-10 opacity-95"
        />

        <div className="relative z-20 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <DropReveal className="max-w-lg text-[#0B0C0E]">
            <RooflineAccent className="[&>path]:stroke-[#0B0C0E]" />
            <h2 className="mt-6 font-heading text-3xl tracking-tight text-[#0B0C0E] sm:text-4xl lg:text-[2.85rem] lg:leading-[1.08]">
              <span className="block font-light">Homes selected around</span>
              <span className="block font-bold">how you live.</span>
            </h2>
            <p className="mt-5 text-base font-medium leading-relaxed text-[#0B0C0E]/85 sm:text-lg">
              Every property is verified before listing and matched to your corridor, budget, and
              viewing schedule.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#featured-properties"
                className="btn-gleam inline-flex items-center gap-2 rounded-full bg-[#0B0C0E] px-7 py-3.5 font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#F5C400] transition-transform hover:-translate-y-0.5"
              >
                <span>Browse Featured Homes</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                href="/book-viewing"
                className="glass-button inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-display text-xs font-bold uppercase tracking-[0.14em]"
              >
                <span>Schedule Viewing</span>
              </Link>
            </div>
          </DropReveal>
        </div>
      </section>

      {/* 7. FEATURED PROPERTIES (#FFFFFF) + 3D HOUSE BANNER */}
      <section
        id="featured-properties"
        className="flex min-h-[100dvh] w-full flex-col justify-center bg-white py-24 lg:py-32"
      >
        <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-6 border-b border-zinc-200 pb-10 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="flex items-center gap-3">
                <span className="h-[2px] w-10 bg-[#F5C400]" aria-hidden="true" />
                <span className="font-display text-xs font-bold uppercase tracking-[0.18em] text-[#8A5E00]">
                  Active Portfolio
                </span>
              </div>
              <h2 className="mt-4 font-heading text-3xl tracking-tight text-[#141619] sm:text-4xl lg:text-[2.65rem]">
                <span className="font-light">Featured </span>
                <span className="font-bold">Nairobi Properties</span>
              </h2>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-zinc-600">
                Verified homes and parcels across Nairobi ready for on-site inspection or live
                video walkthrough.
              </p>
            </div>

            <Link
              href="/properties"
              className="glass-button-gleam inline-flex w-fit items-center gap-2.5 rounded-full px-7 py-3.5 font-display text-xs font-bold uppercase tracking-[0.14em]"
            >
              <span>Browse All Properties</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <Suspense
            fallback={
              <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3">
                <div className="h-80 rounded-2xl bg-[#F5F6F8]" />
                <div className="h-80 rounded-2xl bg-[#F5F6F8]" />
                <div className="h-80 rounded-2xl bg-[#F5F6F8]" />
              </div>
            }
          >
            <FeaturedListingsGrid />
          </Suspense>

          {/* Architectural Photo-backed Neighborhood Exploration Strip */}
          <div className="relative mt-20 overflow-hidden rounded-3xl border border-[#F5C400]/55 bg-[#F5F6F8]">
            <div className="pointer-events-none absolute inset-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={NEIGHBORHOOD_BANNER_PHOTO}
                alt=""
                aria-hidden="true"
                className="h-full w-full object-cover opacity-15"
              />
            </div>

            <div className="glass-card relative z-10 rounded-3xl p-8 sm:p-12">
              <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <h3 className="font-heading text-2xl font-bold text-[#141619]">
                    Explore by Nairobi Neighborhood
                  </h3>
                  <p className="mt-1.5 text-sm text-zinc-700">
                    Jump straight to verified listings across key Nairobi corridors.
                  </p>
                </div>
                <Link
                  href="/consultations"
                  className="glass-button inline-flex w-fit items-center gap-2 rounded-full px-5 py-2.5 font-display text-xs font-bold uppercase tracking-[0.14em]"
                >
                  <span>Need area advice? Book Advisory</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#8A5E00]" aria-hidden="true" />
                </Link>
              </div>

              <LocationPills className="mt-7" />
            </div>
          </div>

          {/* Closing yellow banner with protruding 3D house icon breaking above the top edge */}
          <div className="relative mt-28 overflow-visible rounded-3xl bg-[#F5C400] p-8 text-[#0B0C0E] shadow-md sm:flex sm:items-center sm:justify-between sm:gap-8 sm:p-12">
            <div>
              <h3 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
                Ready to inspect a home this week?
              </h3>
              <p className="mt-2.5 max-w-xl text-sm font-medium leading-relaxed text-[#0B0C0E]/85 sm:text-base">
                Share your preferred property, budget, or timeline and our Nairobi team will
                coordinate viewing logistics.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3.5 sm:mt-0">
              <div className="relative flex items-center">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-[4.5rem] left-1/2 hidden -translate-x-1/2 sm:block"
                >
                  <House3DAccent />
                </span>
                <a
                  href={buildWhatsAppUrl(BANNER_WHATSAPP_MESSAGE)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gleam inline-flex items-center gap-2 rounded-full bg-[#0B0C0E] px-6 py-3.5 font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#F5C400] transition-transform hover:-translate-y-0.5"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp Desk</span>
                </a>
              </div>
              <Link
                href="/properties"
                className="glass-button inline-flex items-center gap-2 rounded-full px-6 py-3.5 font-display text-xs font-bold uppercase tracking-[0.14em]"
              >
                <span>All Properties</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
