import { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { BookViewingWorkbench } from '@/components/forms';
import { DropReveal, PageHero } from '@/components/ui';
import { getProperties } from '@/lib/db';

export const metadata: Metadata = {
  title: 'Book a Viewing | Apogee Realty Homes',
  description:
    'Schedule an on-site property inspection or virtual walkthrough in Nairobi with Apogee Realty Homes.',
  keywords: [
    'book property viewing Nairobi',
    'schedule house tour Nairobi',
    'virtual property walkthrough Kenya',
  ],
};

const BOOK_VIEWING_HERO_PHOTO =
  'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1800';

async function BookViewingLoader() {
  const properties = await getProperties();
  return <BookViewingWorkbench properties={properties} />;
}

export default function BookViewingPage() {
  return (
    <>
      <PageHero
        eyebrow="Viewing Appointments"
        title="Schedule an on-site or virtual inspection."
        subtitle="Select a listing to inspect pricing and location details in real time, then lock in your preferred viewing slot."
        imageSrc={BOOK_VIEWING_HERO_PHOTO}
        imageAlt="Modern living interior prepared for a scheduled home viewing"
        imageTitle="Schedule Property Viewing"
        actions={
          <Link
            href="/properties"
            className="inline-flex items-center gap-2 rounded-full border-2 border-[#0B0C0E] bg-white px-6 py-3 font-display text-xs font-semibold uppercase tracking-[0.14em] text-[#0B0C0E] transition-colors hover:bg-[#FEF8DB]"
          >
            <span>Browse All Listings</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        }
      />

      <section className="bg-world-dots flex min-h-[85vh] w-full flex-col justify-center bg-[#F5F6F8] py-24 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <DropReveal immediate>
            <Suspense
              fallback={
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                  <div className="h-96 rounded-2xl bg-white lg:col-span-5" />
                  <div className="h-96 rounded-2xl bg-white lg:col-span-7" />
                </div>
              }
            >
              <BookViewingLoader />
            </Suspense>
          </DropReveal>
        </div>
      </section>
    </>
  );
}
