import type { Metadata } from 'next';
import Link from 'next/link';
import { Check, MessageCircle } from 'lucide-react';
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
import { APOGEE_LOCATIONS_DISPLAY, buildWhatsAppUrl } from '@/lib/whatsapp';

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

const MANAGEMENT_HERO_PHOTO =
  'https://images.pexels.com/photos/206172/pexels-photo-206172.jpeg?auto=compress&cs=tinysrgb&w=1800';
const WORKFLOW_BANNER_PHOTO =
  'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1600';
const SCOPE_SIDE_PHOTO =
  'https://images.pexels.com/photos/2121121/pexels-photo-2121121.jpeg?auto=compress&cs=tinysrgb&w=1200';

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
          <>
            <a
              href="#management-enquiry"
              className="btn-gleam inline-flex items-center gap-2 rounded-full bg-[#0B0C0E] px-7 py-3.5 font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#F5C400] transition-transform hover:-translate-y-0.5"
            >
              <span>Request Management Terms</span>
            </a>
            <a
              href={buildWhatsAppUrl(
                'Hello Apogee Realty Homes, I own a rental property in Nairobi and would like management terms.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#0B0C0E] bg-white px-6 py-3 font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#0B0C0E] transition-colors hover:bg-[#FEF8DB]"
            >
              <MessageCircle className="h-4 w-4 text-emerald-600" aria-hidden="true" />
              <span>WhatsApp Desk</span>
            </a>
          </>
        }
      />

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
              <span className="font-display text-[11px] font-bold uppercase tracking-[0.22em] text-[#0B0C0E]">
                Operating Process
              </span>
              <h2 className="mt-2 font-heading text-3xl tracking-tight text-[#0B0C0E] sm:text-4xl lg:text-5xl">
                <span className="font-light">Four-stage </span>
                <span className="font-bold">management workflow</span>
              </h2>
              <p className="mx-auto mt-3.5 max-w-2xl text-base font-medium text-[#0B0C0E]/85">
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
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#F5C400] font-display text-xs font-bold text-[#0B0C0E] shadow-sm">
                    {item.step}
                  </span>

                  <h3 className="mt-6 font-heading text-xl font-bold tracking-tight text-[#141619]">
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
                <div className="aspect-[4/3] w-full overflow-hidden rounded-xl">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={SCOPE_SIDE_PHOTO}
                    alt="Modern managed apartment interior in Nairobi"
                    title="Landlord Protection Scope"
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <div className="p-6 sm:p-7">
                  <RooflineAccent />
                  <h2 className="mt-4 font-heading text-2xl font-bold tracking-tight text-[#141619]">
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
                        className="flex items-center gap-2.5 text-sm font-medium text-[#141619]"
                      >
                        <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F5C400] text-[#0B0C0E]">
                          <Check className="h-3 w-3" aria-hidden="true" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </CurtainReveal>

              <div className="glass-card rounded-2xl border border-[#F5C400]/75 bg-[#FEF8DB]/75 p-7">
                <h3 className="font-heading text-lg font-bold text-[#141619]">
                  Need advisory before letting?
                </h3>
                <p className="mt-2 text-sm text-zinc-700">
                  Request a rental yield review or area benchmark session first.
                </p>
                <Link
                  href="/consultations"
                  className="glass-button-gleam mt-5 inline-flex rounded-full px-5 py-2.5 font-display text-xs font-bold uppercase tracking-[0.14em]"
                >
                  Explore Advisory Sessions
                </Link>
              </div>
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
    </>
  );
}
