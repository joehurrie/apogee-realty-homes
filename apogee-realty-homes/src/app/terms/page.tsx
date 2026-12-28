import type { Metadata } from 'next';
import Link from 'next/link';
import { DropReveal, PageHero } from '@/components/ui';
import {
  APOGEE_EMAIL,
  APOGEE_LOCATIONS_DISPLAY,
  APOGEE_PHONE_DISPLAY,
} from '@/lib/whatsapp';

export const metadata: Metadata = {
  title: 'Terms of Use | Apogee Realty Homes',
  description:
    'Terms governing website access, property information, site viewings, and brokerage interactions with Apogee Realty Homes in Kenya.',
};

const TERMS_HERO_PHOTO =
  'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1600';

const TERMS_SECTIONS = [
  {
    id: 'listing-accuracy',
    title: '1. Property Information & Availability',
    body: 'All property prices, rental rates, floor areas, service charges, and availability statuses published on this website are prepared in good faith and remain subject to prior sale, letting, or adjustment by property owners prior to written execution.',
  },
  {
    id: 'due-diligence',
    title: '2. Independent Verification',
    body: 'While Apogee Realty Homes conducts pre-listing ownership and condition checks, prospective buyers and tenants should complete independent legal and physical due diligence with an advocate of the High Court of Kenya prior to executing sale agreements or leases.',
  },
  {
    id: 'viewings-and-fees',
    title: '3. Viewings and Agency Terms',
    body: 'Scheduled on-site and virtual viewings across Nairobi require confirmed booking details. Brokerage commissions, advisory fees, or property management percentages are always agreed in writing prior to formal engagement.',
  },
  {
    id: 'ai-assistant',
    title: '4. Digital Assistant Notice',
    body: 'Automated responses on our digital chat assistant are provided for fast catalog discovery and routing only. Written offers, tenancy contracts, and binding fee terms are issued exclusively by Apogee Realty Homes.',
  },
  {
    id: 'governing-law',
    title: '5. Jurisdiction & Contact',
    body: `These terms are governed by the laws of the Republic of Kenya. Enquiries regarding website content or brokerage engagements across ${APOGEE_LOCATIONS_DISPLAY} may be sent to ${APOGEE_EMAIL} or ${APOGEE_PHONE_DISPLAY}.`,
  },
] as const;

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Effective Date · 2026"
        title="Terms of Use"
        subtitle="Conditions governing use of the Apogee Realty Homes listing portal and enquiry services across Nairobi."
        imageSrc={TERMS_HERO_PHOTO}
        imageAlt="Contemporary residential architecture across Nairobi"
        imageTitle="Apogee Realty Homes Terms of Use"
      />

      <section className="bg-world-dots w-full bg-[#F5F6F8] py-24 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12">
            <aside className="lg:sticky lg:top-28 lg:col-span-4">
              <div className="glass-card rounded-2xl p-7">
                <h2 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-[#8A5E00]">
                  Sections
                </h2>
                <nav aria-label="Terms sections" className="mt-4 flex flex-col gap-2">
                  {TERMS_SECTIONS.map((sec) => (
                    <a
                      key={sec.id}
                      href={`#${sec.id}`}
                      className="rounded-lg px-3 py-2 text-sm text-[#141619] transition-colors hover:bg-[#FEF8DB] hover:text-[#8A5E00]"
                    >
                      {sec.title}
                    </a>
                  ))}
                </nav>
                <div className="mt-6 border-t border-zinc-200/70 pt-5">
                  <Link
                    href="/privacy"
                    className="glass-button-gleam inline-flex rounded-full px-5 py-2 font-display text-xs font-bold uppercase tracking-[0.14em]"
                  >
                    Read Privacy Policy
                  </Link>
                </div>
              </div>
            </aside>

            <div className="max-w-[65ch] space-y-10 lg:col-span-8">
              {TERMS_SECTIONS.map((sec, idx) => (
                <DropReveal key={sec.id} delayMs={idx * 60}>
                  <article
                    id={sec.id}
                    className="glass-card scroll-mt-28 rounded-2xl p-8"
                  >
                    <h2 className="font-heading text-2xl font-bold tracking-tight text-[#141619]">
                      {sec.title}
                    </h2>
                    <p className="mt-3 text-base leading-relaxed text-zinc-700">{sec.body}</p>
                  </article>
                </DropReveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
