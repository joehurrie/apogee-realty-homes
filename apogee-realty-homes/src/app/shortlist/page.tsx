import { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { ShortlistClient } from '@/components/properties';
import { DropReveal, PageHero, ParallaxImage } from '@/components/ui';
import { getProperties } from '@/lib/db';

export const metadata: Metadata = {
  title: 'Compare Shortlisted Properties | Apogee Realty Homes',
  description:
    'Compare up to three shortlisted Nairobi listings side-by-side and send your selection via WhatsApp.',
  keywords: [
    'compare homes Nairobi',
    'property shortlist Apogee Realty Homes',
    'Nairobi real estate comparison',
  ],
};

const SHORTLIST_HERO_PHOTO =
  'https://images.pexels.com/photos/1396132/pexels-photo-1396132.jpeg?auto=compress&cs=tinysrgb&w=1800';
const TOUR_STRIP_PHOTO =
  'https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg?auto=compress&cs=tinysrgb&w=1400';

async function ShortlistLoader() {
  const properties = await getProperties();
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ?? 'https://apogeerealtyhomes.co.ke';
  return <ShortlistClient allProperties={properties} siteUrl={siteUrl} />;
}

export default function ShortlistPage() {
  return (
    <>
      <PageHero
        eyebrow="Side-by-Side Comparison"
        title="Compare shortlisted properties."
        subtitle="Review asking price, floor area, title format, parking, and availability across up to three saved homes."
        imageSrc={SHORTLIST_HERO_PHOTO}
        imageAlt="Modern residential home facade in Nairobi"
        imageTitle="Shortlisted Property Comparison"
        actions={
          <Link
            href="/properties"
            className="btn-gleam inline-flex items-center gap-2 rounded-full bg-[#0B0C0E] px-6 py-3 font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#F5C400] transition-transform hover:-translate-y-0.5"
          >
            <span>Browse More Homes</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        }
      />

      <section className="bg-world-dots w-full bg-[#F5F6F8] py-24 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <DropReveal immediate>
            <Suspense
              fallback={
                <div className="h-80 rounded-2xl border border-zinc-200 bg-white" />
              }
            >
              <ShortlistLoader />
            </Suspense>
          </DropReveal>
        </div>
      </section>

      <section className="relative flex min-h-[60vh] flex-col justify-center overflow-hidden border-t border-zinc-200 bg-white py-24 lg:py-28">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <ParallaxImage
            src={TOUR_STRIP_PHOTO}
            alt=""
            speed={0.07}
            className="h-full w-full opacity-15"
          />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="glass-card flex flex-col items-start justify-between gap-8 rounded-3xl p-8 sm:flex-row sm:items-center sm:p-12">
            <div>
              <h2 className="font-heading text-2xl font-bold text-[#141619] sm:text-3xl">
                Coordinate a multi-property inspection route.
              </h2>
              <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-zinc-700 sm:text-base">
                Ready to see your top picks in person? Group your Nairobi viewings into one
                organized itinerary.
              </p>
            </div>
            <Link
              href="/book-viewing"
              className="glass-button-gleam inline-flex shrink-0 items-center gap-2 rounded-full px-7 py-3.5 font-display text-xs font-bold uppercase tracking-[0.14em]"
            >
              <span>Schedule Viewings</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
