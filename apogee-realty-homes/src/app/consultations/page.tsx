import type { Metadata } from 'next';
import { Check, MessageCircle } from 'lucide-react';
import { ConsultationForm } from '@/components/forms';
import {
  DropReveal,
  PageHero,
  ParallaxImage,
  RooflineAccent,
  SlideInReveal,
} from '@/components/ui';
import { buildWhatsAppUrl } from '@/lib/whatsapp';

export const metadata: Metadata = {
  title: 'Property Consultations & Advisory | Apogee Realty Homes',
  description:
    'Book a real estate consultation in Nairobi for buying strategy, investment planning, relocation briefs, or land due diligence.',
  keywords: [
    'real estate consultation Nairobi',
    'property advisory Nairobi',
    'investment advisory Kenya',
  ],
};

const CONSULTATION_BANNER_PHOTO =
  'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1800';
const BOOKING_BACKDROP_PHOTO =
  'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1600';

const ADVISORY_TRACKS = [
  {
    title: 'Buyer Acquisition Strategy',
    image:
      'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Standalone residential home inspected for buyer due diligence',
    summary:
      'Clarify realistic KES budget ranges, target estates, title formats, and mortgage or cash timelines.',
    items: [
      'Sub-market price comparisons',
      'Freehold vs sectional title review',
      'Targeted viewing itinerary',
    ],
  },
  {
    title: 'Rental & Relocation Search',
    image:
      'https://images.pexels.com/photos/2121121/pexels-photo-2121121.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Clean residential apartment prepared for corporate or family relocation',
    summary:
      'Shortlist neighborhoods aligned with commute routes, schools, utilities, and monthly service costs.',
    items: [
      'Move-in readiness checks',
      'Water, power & fibre verification',
      'Upcoming verified apartment availability',
    ],
  },
  {
    title: 'Land & Investor Briefs',
    image:
      'https://images.pexels.com/photos/206172/pexels-photo-206172.jpeg?auto=compress&cs=tinysrgb&w=900',
    alt: 'Multi-unit investment apartment development across Nairobi',
    summary:
      'Evaluate residential plots or multi-unit income assets across Kilimani, Westlands, Lavington, Runda, Karen, and Syokimau.',
    items: [
      'Zoning and road access context',
      'Rental demand benchmarking',
      'Pre-listing preparation notes',
    ],
  },
] as const;

export default function ConsultationsPage() {
  return (
    <>
      {/* 1. CONSISTENT home.jpg DIAGONAL HERO */}
      <PageHero
        eyebrow="Property Advisory Sessions"
        title="Practical real estate consultations."
        subtitle="Speak directly with our advisory desk in person or online before making an offer, relocating, or purchasing land."
        imageSrc={CONSULTATION_BANNER_PHOTO}
        imageAlt="Bright residential consultation interior in Nairobi"
        imageTitle="Real Estate Consultations"
        actions={
          <a
            href="#consultation-form"
            className="btn-gleam inline-flex items-center gap-2 rounded-full bg-[#0B0C0E] px-7 py-3.5 font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#F5C400] transition-transform hover:-translate-y-0.5"
          >
            <span>Book a Consultation</span>
          </a>
        }
      />

      {/* 2. IMAGE-BACKED 3-COLUMN ADVISORY TRACKS (#FFFFFF) */}
      <section className="flex min-h-[100dvh] w-full flex-col justify-center bg-white py-24 lg:py-32">
        <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="max-w-xl">
            <h2 className="font-heading text-3xl tracking-tight text-[#141619] sm:text-4xl lg:text-[2.5rem]">
              <span className="font-light">Focused </span>
              <span className="font-bold">advisory tracks</span>
            </h2>
            <p className="mt-3 text-base text-zinc-600">
              Sessions are shaped around your target budget, neighborhood zone, and timeline.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-3">
            {ADVISORY_TRACKS.map((track, idx) => (
              <DropReveal key={track.title} delayMs={idx * 90}>
                <article className="glass-card card-glass-hover group flex h-full flex-col overflow-hidden rounded-2xl p-4 sm:p-5">
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl bg-[#F5F6F8]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={track.image}
                      alt={track.alt}
                      title={track.title}
                      loading="lazy"
                      className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-4 pt-6 sm:p-5 sm:pt-7">
                    <div>
                      <h3 className="font-heading text-xl font-bold tracking-tight text-[#141619]">
                        {track.title}
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                        {track.summary}
                      </p>
                    </div>

                    <ul className="mt-7 space-y-3 border-t border-zinc-200/70 pt-5 text-sm text-[#141619]">
                      {track.items.map((item) => (
                        <li key={item} className="flex items-center gap-2.5">
                          <Check className="h-4 w-4 shrink-0 text-[#8A5E00]" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </DropReveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. HERO-TEXTURED CONSULTATION BOOKING SPLIT (#F5F6F8) */}
      <section
        id="consultation-form"
        className="relative flex min-h-[90vh] flex-col justify-center overflow-hidden bg-[#F5F6F8] py-24 lg:py-32"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <ParallaxImage
            src={BOOKING_BACKDROP_PHOTO}
            alt=""
            speed={0.06}
            className="h-full w-full opacity-[0.07]"
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            <SlideInReveal direction="left" className="lg:col-span-5">
              <RooflineAccent />
              <h2 className="mt-4 font-heading text-3xl font-bold tracking-tight text-[#141619] sm:text-4xl">
                Book your consultation slot
              </h2>
              <p className="mt-4 text-base leading-relaxed text-zinc-600">
                Share your preferred Nairobi corridor, budget band, and timing so our team prepares
                relevant comparable listings ahead of the call.
              </p>

              <div className="glass-card mt-8 rounded-2xl p-7">
                <h3 className="font-heading text-lg font-bold text-[#141619]">
                  What to share in your brief
                </h3>
                <ul className="mt-3.5 space-y-2.5 text-sm text-zinc-700">
                  <li>1. Target estates or commute corridors</li>
                  <li>2. Indicative purchase or monthly rent range</li>
                  <li>3. Target decision or move-in window</li>
                </ul>

                <div className="mt-7 border-t border-zinc-200/70 pt-6">
                  <a
                    href={buildWhatsAppUrl(
                      'Hello Apogee Realty Homes, I would like to schedule a property consultation.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass-button-gleam inline-flex items-center gap-2 rounded-full px-6 py-3 font-display text-xs font-bold uppercase tracking-[0.14em]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Message Advisory on WhatsApp</span>
                  </a>
                </div>
              </div>
            </SlideInReveal>

            <SlideInReveal
              direction="right"
              className="glass-card rounded-2xl p-7 sm:p-12 lg:col-span-7"
            >
              <ConsultationForm />
            </SlideInReveal>
          </div>
        </div>
      </section>
    </>
  );
}
