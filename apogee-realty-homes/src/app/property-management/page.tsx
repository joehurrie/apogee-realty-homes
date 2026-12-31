import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowDown, Check } from 'lucide-react';
import { PropertyManagementForm } from '@/components/forms';
import {
  CurtainReveal,
  DropReveal,
  FadeUp,
  PageHero,
  ParallaxImage,
  RooflineAccent,
  SlideInReveal,
} from '@/components/ui';
import { APOGEE_LOCATIONS_DISPLAY } from '@/lib/whatsapp';

export const metadata: Metadata = {
  title: 'Property Management in Nairobi | Apogee Realty Homes',
  description:
    'Landlord property management across Nairobi covering tenant screening, rent monitoring, and scheduled property maintenance.',
  keywords: [
    'property management Nairobi',
    'rental management Nairobi',
    'landlord agency services',
  ],
};

const MANAGEMENT_HERO_PHOTO = '/uploads/pages/property_inspection.jpg';
const WORKFLOW_BANNER_PHOTO = '/uploads/pages/apartmentforest.jpg';
const SCOPE_SIDE_PHOTO = '/uploads/pages/propertymanagement_hero.jpg';

const MANAGEMENT_STEPS = [
  {
    step: '01',
    title: 'Property Audit & Takeover',
    description:
      'We inspect physical unit condition, meter readings, and existing tenancy agreements to set clear baseline records.',
  },
  {
    step: '02',
    title: 'Tenant Screening & Placement',
    description:
      'Prospective tenants undergo identity, reference, and occupancy checks alongside clear lease documentation.',
  },
  {
    step: '03',
    title: 'Rent Monitoring & Statements',
    description:
      'Monthly rent invoicing, arrears follow-up, and itemized remittance statements shared cleanly with the owner.',
  },
  {
    step: '04',
    title: 'Scheduled Repairs & Oversight',
    description:
      'Approved plumbing, electrical, and exterior upkeep coordinated with landlord sign-off before execution.',
  },
] as const;

const MANAGEMENT_INCLUDES = [
  'Lease preparation and renewal tracking',
  'Utility handover and deposit accounting',
  'Periodic site condition updates',
  'Single point of contact for tenants',
] as const;

export default function PropertyManagementPage() {
  return (
    <>
      {/* 1. CONSISTENT home.jpg DIAGONAL HERO */}
      <PageHero
        eyebrow="Landlord Management Desk"
        title="Reliable oversight for residential and multi-unit rentals."
        subtitle={`Apogee Realty Homes manages occupied apartments, gated townhouses, and standalone rental homes across ${APOGEE_LOCATIONS_DISPLAY}.`}
        imageSrc={MANAGEMENT_HERO_PHOTO}
        imageAlt="Residential apartment development managed in Nairobi"
        imageTitle="Property Management Portfolio"
        actions={
          <a
            href="#management-overview"
            aria-label="Scroll down to property management overview"
            className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[#2b304e]/40 text-[#2b304e] transition-transform duration-300 hover:translate-y-1 hover:border-[#2b304e]"
          >
            <ArrowDown className="h-5 w-5 animate-bounce" strokeWidth={1.75} aria-hidden="true" />
          </a>
        }
      />

      {/* 1.5 CRISP WHITE BREAK SECTION — Positioning your property for market success */}
      <section id="management-overview" className="w-full bg-white py-20 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <SlideInReveal direction="left" className="lg:col-span-6">
              <div className="aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[#F5F6F8] shadow-[0_20px_50px_-24px_rgba(43,48,78,0.2)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/uploads/pages/receivehome.jpg"
                  alt="Property advisor and client reviewing residential management terms"
                  title="Positioning Your Property for Market Success"
                  loading="lazy"
                  className="h-full w-full object-contain object-center"
                />
              </div>
            </SlideInReveal>

            <SlideInReveal direction="right" className="lg:col-span-6">
              <RooflineAccent />
              <p className="mt-4 font-display text-xs font-bold uppercase tracking-[0.2em] text-[#2b304e]">
                Asset Positioning
              </p>
              <h2 className="mt-2 font-heading text-3xl tracking-tight text-[#2b304e] sm:text-4xl">
                <span className="font-light">Positioned for </span>
                <span className="font-bold">lasting rental yield</span>
              </h2>
              <p className="mt-5 text-base leading-relaxed text-zinc-700 sm:text-lg">
                Well-managed homes attract dependable tenants and hold their value over time.
                Apogee positions your property through accurate Nairobi market pricing, disciplined
                tenant vetting, and transparent monthly reporting so ownership remains calm and
                predictable.
              </p>
            </SlideInReveal>
          </div>
        </div>
      </section>

      {/* 2. SEQUENTIAL 4-STEP WORKFLOW STRADDLING A YELLOW PHOTO BANNER */}
      <section className="flex min-h-[100dvh] w-full flex-col justify-center bg-white pb-24 lg:pb-32">
        <div className="relative overflow-hidden pb-36 pt-20 lg:pb-44 lg:pt-24">
          <div className="pointer-events-none absolute inset-0">
            <ParallaxImage
              src={WORKFLOW_BANNER_PHOTO}
              alt="Residential property facade under structured management"
              title="Four-Stage Management Workflow"
              speed={0.07}
              className="h-full w-full"
            />
          </div>
          <div aria-hidden="true" className="absolute inset-0 bg-[#F5C400]/88" />

          <div className="relative z-10 mx-auto max-w-[1440px] px-5 text-center sm:px-8 lg:px-12">
            <FadeUp>
              <span className="font-display text-[11px] font-bold uppercase tracking-[0.22em] text-[#2b304e]">
                Operating Process
              </span>
              <h2 className="mt-2 font-heading text-3xl tracking-tight text-[#2b304e] sm:text-4xl lg:text-5xl">
                <span className="font-light">Four-stage </span>
                <span className="font-bold">management workflow</span>
              </h2>
              <p className="mx-auto mt-3.5 max-w-2xl text-base font-medium text-[#2b304e]/85">
                A sequential process built to protect asset value while keeping tenancy records
                orderly.
              </p>
            </FadeUp>
          </div>
        </div>

        <div className="relative z-20 mx-auto -mt-28 w-full max-w-[1440px] px-5 sm:px-8 lg:-mt-32 lg:px-12">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {MANAGEMENT_STEPS.map((item, idx) => (
              <DropReveal key={item.step} delayMs={idx * 80}>
                <article className="glass-card card-glass-hover flex h-full flex-col rounded-2xl p-8">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#F5C400] font-display text-xs font-bold text-[#2b304e] shadow-sm">
                    {item.step}
                  </span>

                  <h3 className="mt-6 font-heading text-xl font-bold tracking-tight text-[#2b304e]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                    {item.description}
                  </p>
                </article>
              </DropReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. LANDLORD SCOPE IMAGE SPLIT + OPEN INTAKE FORM (#F5F6F8 dot matrix) */}
      <section
        id="management-enquiry"
        className="bg-world-dots flex min-h-[90vh] w-full flex-col justify-center bg-[#F5F6F8] py-24 lg:py-32"
      >
        <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12">
            <SlideInReveal direction="left" className="space-y-8 lg:col-span-5">
              <CurtainReveal variant="gleam" className="glass-card relative overflow-hidden rounded-2xl p-3">
                <div className="aspect-[4/5] w-full overflow-hidden rounded-xl">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={SCOPE_SIDE_PHOTO}
                    alt="Happy Nairobi homeowners receiving keys during a property handover"
                    title="Landlord Protection Scope"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <div className="p-6 sm:p-7">
                  <RooflineAccent />
                  <h2 className="mt-4 font-heading text-2xl font-bold tracking-tight text-[#2b304e]">
                    Share your building or unit details.
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                    Tell us your neighborhood, number of units, and current occupancy. We respond
                    within one working day with clear management terms.
                  </p>

                  <ul className="mt-6 space-y-3 border-t border-zinc-200/70 pt-6">
                    {MANAGEMENT_INCLUDES.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 text-sm font-medium text-[#2b304e]"
                      >
                        <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F5C400] text-[#2b304e]">
                          <Check className="h-3 w-3" aria-hidden="true" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CurtainReveal>
            </SlideInReveal>

            <SlideInReveal
              direction="right"
              className="glass-card rounded-2xl p-7 sm:p-12 lg:col-span-7"
            >
              <PropertyManagementForm />
            </SlideInReveal>
          </div>
        </div>
      </section>

      {/* 4. FULL-WIDTH YELLOW ADVISORY BANNER */}
      <section className="w-full bg-[#F5C400] py-16 text-[#2b304e] lg:py-20">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12">
            <div className="flex justify-center md:col-span-2 md:justify-start">
              <svg
                viewBox="0 0 64 64"
                fill="none"
                aria-hidden="true"
                className="h-24 w-24 sm:h-28 sm:w-28"
              >
                <path
                  d="M23 22C23 16.5 27.5 12 33 12C38.5 12 43 16.5 43 22C43 27.2 38.8 29.8 35.5 32.2C33.2 33.9 32 35.8 32 39V42"
                  stroke="#2b304e"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  className="animate-stroke-trace"
                />
                <circle
                  cx="32"
                  cy="51"
                  r="2.2"
                  stroke="#2b304e"
                  strokeWidth="2.4"
                  className="animate-stroke-trace"
                />
              </svg>
            </div>

            <div className="text-center md:col-span-6 md:text-left">
              <h2 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
                Need advisory before letting?
              </h2>
              <p className="mt-2.5 text-sm font-medium leading-relaxed text-[#2b304e]/85 sm:text-base">
                Request a rental yield review or neighborhood benchmark session with our team first.
              </p>
            </div>

            <div className="flex justify-center md:col-span-4 md:justify-end">
              <Link
                href="/consultations"
                className="btn-blue inline-flex items-center justify-center rounded-full px-7 py-3.5 font-display text-xs font-bold uppercase tracking-[0.14em]"
              >
                Explore Advisory Sessions
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
