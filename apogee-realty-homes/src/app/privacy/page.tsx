import type { Metadata } from 'next';
import Link from 'next/link';
import { DropReveal, PageHero } from '@/components/ui';
import {
  APOGEE_EMAIL,
  APOGEE_LOCATIONS_DISPLAY,
  APOGEE_PHONE_DISPLAY,
} from '@/lib/whatsapp';

export const metadata: Metadata = {
  title: 'Privacy Policy | Apogee Realty Homes',
  description:
    'How Apogee Realty Homes collects, stores, and uses personal information submitted via viewing bookings, consultations, and enquiries.',
};

const PRIVACY_HERO_PHOTO =
  'https://images.pexels.com/photos/206172/pexels-photo-206172.jpeg?auto=compress&cs=tinysrgb&w=1600';

const PRIVACY_SECTIONS = [
  {
    id: 'data-collected',
    title: '1. Information We Collect',
    body: 'When you book a site viewing, submit a property management brief, request a consultation, or use the contact or chat forms, we collect only the details you provide: your name, phone/WhatsApp number, email address, location preferences, budget criteria, and property notes.',
  },
  {
    id: 'storage-and-use',
    title: '2. How Your Data Is Stored and Used',
    body: 'Submitted enquiry records are stored securely in our PostgreSQL database solely so Apogee Realty Homes can respond to viewing requests, coordinate consultations, review landlord mandates, and share requested property details across Nairobi.',
  },
  {
    id: 'third-party-channels',
    title: '3. WhatsApp and External Channels',
    body: `Where you choose to message us via WhatsApp (${APOGEE_PHONE_DISPLAY}) or email (${APOGEE_EMAIL}), those communications follow the standard privacy terms of WhatsApp and your email provider.`,
  },
  {
    id: 'shortlist-storage',
    title: '4. Browser Shortlist Storage',
    body: 'Listings you save to compare on the Shortlist page are stored locally in your own web browser without requiring user registration or tracking cookies.',
  },
  {
    id: 'your-rights',
    title: '5. Access, Updates, and Deletion',
    body: `In line with the Kenya Data Protection Act, you may ask to review, update, or remove your submitted enquiry record at any time by writing to ${APOGEE_EMAIL} or calling ${APOGEE_PHONE_DISPLAY}.`,
  },
] as const;

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Effective Date · 2026"
        title="Privacy Policy"
        subtitle={`Plain-language overview of how Apogee Realty Homes (${APOGEE_LOCATIONS_DISPLAY}) handles personal information submitted through our website.`}
        imageSrc={PRIVACY_HERO_PHOTO}
        imageAlt="Modern gated residential development across Nairobi"
        imageTitle="Apogee Realty Homes Privacy Policy"
      />

      <section className="bg-world-dots w-full bg-[#F5F6F8] py-24 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12">
            <aside className="lg:sticky lg:top-28 lg:col-span-4">
              <div className="glass-card rounded-2xl p-7">
                <h2 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-[#8A5E00]">
                  Sections
                </h2>
                <nav aria-label="Privacy policy index" className="mt-4 flex flex-col gap-2">
                  {PRIVACY_SECTIONS.map((sec) => (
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
                    href="/terms"
                    className="glass-button-gleam inline-flex rounded-full px-5 py-2 font-display text-xs font-bold uppercase tracking-[0.14em]"
                  >
                    Read Terms of Use
                  </Link>
                </div>
              </div>
            </aside>

            <div className="max-w-[65ch] space-y-10 lg:col-span-8">
              {PRIVACY_SECTIONS.map((sec, idx) => (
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
