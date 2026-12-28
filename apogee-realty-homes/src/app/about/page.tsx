import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowDown, ArrowRight, Mail, MessageCircle, Phone } from 'lucide-react';
import { ClientTestimonialsSlider } from '@/components/about/ClientTestimonialsSlider';
import {
  ArchitecturalWireframeSvg,
  CurtainReveal,
  DropReveal,
  FadeUp,
  HouseMarkIcon,
  KeyHomeIcon,
  PageHero,
  ParallaxImage,
  RooflineAccent,
  SlideInReveal,
} from '@/components/ui';
import {
  APOGEE_EMAIL,
  APOGEE_LOCATIONS_DISPLAY,
  APOGEE_PHONE_DISPLAY,
  APOGEE_WORKING_HOURS,
  buildWhatsAppUrl,
} from '@/lib/whatsapp';

export const metadata: Metadata = {
  title: 'About Us | Apogee Realty Homes',
  description:
    'Learn how Apogee Realty Homes handles property sales, lettings, advisory, and management across Nairobi.',
  keywords: [
    'About Apogee Realty Homes',
    'Nairobi property agency',
    'Nairobi real estate advisors',
  ],
};

const ABOUT_HERO_PHOTO =
  'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1800';
const PILLARS_BANNER_PHOTO =
  'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=1600';

const PILLARS = [
  {
    category: 'DUE DILIGENCE',
    title: 'Verified Listings',
    description:
      'Every property is reviewed for ownership documentation, utility status, and physical access before being presented to clients.',
    Icon: KeyHomeIcon,
  },
  {
    category: 'TRANSPARENCY',
    title: 'Clear Communication',
    description:
      'Direct KES pricing, itemized service charges, and prompt updates after every site inspection or enquiry.',
    Icon: MessageCircle,
  },
  {
    category: 'CORRIDOR FOCUS',
    title: 'Local Market Knowledge',
    description:
      'Practical neighborhood guidance across Kilimani, Westlands, Karen, Runda, Lavington, Kileleshwa, and Syokimau.',
    Icon: HouseMarkIcon,
  },
] as const;

export default function AboutPage() {
  return (
    <>
      {/* 1. CONSISTENT home.jpg DIAGONAL HERO */}
      <PageHero
        eyebrow="About Apogee Realty Homes"
        title="Structured property advice across Nairobi."
        subtitle="We assist buyers, tenants, investors, and landlords across Nairobi corridors with verified details and coordinated viewings."
        imageSrc={ABOUT_HERO_PHOTO}
        imageAlt="Modern residential exterior inspected by Apogee Realty Homes in Nairobi"
        imageTitle="About Apogee Realty Homes"
        actions={
          <>
            <a
              href="#our-story"
              className="btn-gleam inline-flex items-center gap-2 rounded-full bg-[#0B0C0E] px-6 py-3 font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#F5C400] transition-transform hover:-translate-y-0.5"
            >
              <span>Our Story</span>
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link
              href="/properties"
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#0B0C0E] bg-white px-6 py-3 font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#0B0C0E] transition-colors hover:bg-[#FEF8DB]"
            >
              <span>Browse Listings</span>
            </Link>
          </>
        }
      />

      {/* 2. OUR STORY + OFFSET YELLOW ARCHITECTURAL WIREFRAME (#FFFFFF) */}
      <section
        id="our-story"
        className="flex min-h-[100dvh] w-full flex-col justify-center overflow-x-clip bg-white py-24 lg:py-32"
      >
        <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <SlideInReveal direction="left">
                <RooflineAccent />
                <h2 className="mt-5 font-heading text-3xl tracking-tight text-[#141619] sm:text-4xl lg:text-[2.65rem]">
                  <span className="font-light">Our Story & </span>
                  <span className="font-bold">Practical Focus</span>
                </h2>
                <p className="mt-6 text-base leading-relaxed text-zinc-700 sm:text-lg">
                  Apogee Realty Homes focuses on solving two everyday friction points in Kenyan
                  real estate: unverified property specifications and slow coordination between
                  owners and serious prospects.
                </p>
                <p className="mt-5 text-base leading-relaxed text-zinc-600">
                  Operating across Nairobi Monday through Saturday ({APOGEE_WORKING_HOURS}), our
                  work spans sales mandates, residential lettings, landlord property management, and
                  buyer advisory.
                </p>

                <div className="mt-9 flex flex-wrap gap-4">
                  <Link
                    href="/properties"
                    className="glass-button-gleam inline-flex items-center gap-2 rounded-full px-6 py-3 font-display text-xs font-bold uppercase tracking-[0.14em]"
                  >
                    <span>Browse Listings</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/consultations"
                    className="glass-button inline-flex items-center gap-2 rounded-full px-6 py-3 font-display text-xs font-bold uppercase tracking-[0.14em]"
                  >
                    <span>Request Advisory</span>
                  </Link>
                </div>
              </SlideInReveal>
            </div>

            <div className="relative py-6 lg:col-span-6">
              <div
                aria-hidden="true"
                className="absolute right-0 top-0 h-56 w-56 rounded-2xl bg-[#F5C400]"
              />
              <SlideInReveal direction="right">
                <div className="glass-card relative z-10 mr-4 mt-6 rounded-2xl p-6 sm:p-10">
                  <ArchitecturalWireframeSvg />
                </div>
              </SlideInReveal>
            </div>
          </div>
        </div>
      </section>

      {/* 3. AGENCY PILLARS — home.jpg YELLOW BANNER SEAM + STRADDLING FROSTED CARDS */}
      <section className="flex min-h-[100dvh] w-full flex-col justify-center bg-white pb-24 lg:pb-32">
        <div className="relative overflow-hidden pb-36 pt-20 lg:pb-44 lg:pt-24">
          <div className="pointer-events-none absolute inset-0">
            <ParallaxImage
              src={PILLARS_BANNER_PHOTO}
              alt="Suburban residential developments across Nairobi"
              title="Agency Standards"
              speed={0.08}
              className="h-full w-full"
            />
          </div>
          <div aria-hidden="true" className="absolute inset-0 bg-[#F5C400]/88" />

          <div className="relative z-10 mx-auto max-w-[1440px] px-5 text-center sm:px-8 lg:px-12">
            <FadeUp>
              <span className="font-display text-[11px] font-bold uppercase tracking-[0.22em] text-[#0B0C0E]">
                Agency Pillars
              </span>
              <h2 className="mt-2 font-heading text-3xl tracking-tight text-[#0B0C0E] sm:text-4xl lg:text-5xl">
                <span className="font-light">How we uphold </span>
                <span className="font-bold">every mandate</span>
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
            {PILLARS.map((pillar, idx) => {
              const Icon = pillar.Icon;
              return (
                <DropReveal key={pillar.title} delayMs={idx * 90}>
                  <article className="glass-card card-glass-hover group flex h-full flex-col justify-between rounded-2xl p-8 sm:p-10">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#F5C400] text-[#0B0C0E] transition-transform duration-300 group-hover:-rotate-6">
                          <Icon className="h-6 w-6" />
                        </span>
                        <span className="font-display text-[10px] font-bold uppercase tracking-[0.2em] text-[#8A5E00]">
                          {pillar.category}
                        </span>
                      </div>
                      <h3 className="mt-7 font-heading text-2xl font-bold tracking-tight text-[#141619]">
                        {pillar.title}
                      </h3>
                      <p className="mt-3.5 text-sm leading-relaxed text-zinc-600">
                        {pillar.description}
                      </p>
                    </div>
                  </article>
                </DropReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. FOUNDER & PRINCIPAL PROFILE ONLY (#F5F6F8 dot matrix) */}
      <section className="bg-world-dots flex min-h-[100dvh] w-full flex-col justify-center bg-[#F5F6F8] py-24 lg:py-32">
        <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-12">
            <div className="relative lg:col-span-5">
              <div
                aria-hidden="true"
                className="absolute -bottom-5 -left-5 hidden h-52 w-52 rounded-2xl bg-[#F5C400] sm:block"
              />
              <CurtainReveal variant="gleam" className="glass-card relative z-10 rounded-2xl p-6">
                <div className="flex aspect-[4/5] w-full flex-col items-center justify-center rounded-xl border border-dashed border-[#F5C400] bg-[#FEF8DB]/65 p-8 text-center">
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#F5C400] text-[#0B0C0E] shadow-sm">
                    <HouseMarkIcon className="h-7 w-7" />
                  </span>
                  <p className="mt-5 font-display text-xs font-bold uppercase tracking-[0.18em] text-[#8A5E00]">
                    Founder Portrait Slot
                  </p>
                  <p className="mt-2 max-w-xs text-sm leading-relaxed text-zinc-700">
                    [Placeholder — Official Founder headshot to be placed here upon client
                    approval.]
                  </p>
                </div>
              </CurtainReveal>
            </div>

            <div className="lg:col-span-7">
              <FadeUp>
                <RooflineAccent />
                <p className="mt-4 font-display text-xs font-bold uppercase tracking-[0.18em] text-[#8A5E00]">
                  Leadership & Principal
                </p>
                <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#141619] sm:text-4xl">
                  [Placeholder — Founder Name]
                </h2>
                <p className="mt-1.5 text-base font-medium text-zinc-600">
                  Founder & Principal Advisor · {APOGEE_LOCATIONS_DISPLAY}
                </p>

                <div className="mt-7 space-y-5 text-base leading-relaxed text-zinc-700 sm:text-lg">
                  <p>
                    [Placeholder — Verified biography summarizing background across Nairobi property
                    sales, lettings, advisory, and portfolio oversight to be inserted after client
                    sign-off.]
                  </p>
                  <p>
                    Every viewing request, valuation discussion, and landlord management agreement
                    is routed directly through our main brokerage desk for accountability.
                  </p>
                </div>

                <div className="mt-9 flex flex-wrap gap-5 border-t border-zinc-300/70 pt-7 text-sm text-zinc-700">
                  <a
                    href="tel:+254721426508"
                    className="inline-flex items-center gap-2 font-medium hover:text-[#8A5E00]"
                  >
                    <Phone className="h-4 w-4 text-[#F5C400]" aria-hidden="true" />
                    <span>{APOGEE_PHONE_DISPLAY}</span>
                  </a>
                  <a
                    href={`mailto:${APOGEE_EMAIL}`}
                    className="inline-flex items-center gap-2 font-medium hover:text-[#8A5E00]"
                  >
                    <Mail className="h-4 w-4 text-[#F5C400]" aria-hidden="true" />
                    <span>{APOGEE_EMAIL}</span>
                  </a>
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-button-gleam inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-display text-xs font-bold uppercase tracking-[0.14em]"
                  >
                    <span>Message Desk on WhatsApp</span>
                  </a>
                </div>
              </FadeUp>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CLIENT TESTIMONIALS SLIDER (#FFFFFF) */}
      <section id="testimonials" className="w-full bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <ClientTestimonialsSlider />
        </div>
      </section>
    </>
  );
}
