import type { Metadata } from 'next';
import Link from 'next/link';
import { MessageCircle, Plus } from 'lucide-react';
import { CurtainReveal, DropReveal, PageHero } from '@/components/ui';
import {
  APOGEE_PHONE_DISPLAY,
  APOGEE_WORKING_HOURS,
  buildWhatsAppUrl,
} from '@/lib/whatsapp';

export const metadata: Metadata = {
  title: 'Frequently Asked Questions | Apogee Realty Homes',
  description:
    'Answers on buying, renting, scheduling viewings, verification checks, and property management with Apogee Realty Homes in Nairobi.',
  keywords: [
    'Nairobi property FAQ',
    'buying house Kenya questions',
    'Nairobi rental process',
  ],
};

const FAQ_HERO_PHOTO =
  'https://images.pexels.com/photos/1396132/pexels-photo-1396132.jpeg?auto=compress&cs=tinysrgb&w=1800';
const FAQ_SIDE_PHOTO =
  'https://images.pexels.com/photos/2121121/pexels-photo-2121121.jpeg?auto=compress&cs=tinysrgb&w=1000';

const FAQ_CATEGORIES = [
  {
    id: 'buying-renting',
    title: 'Buying & Renting',
    items: [
      {
        question: 'Which areas in Nairobi do you cover?',
        answer:
          'We cover residential and commercial sub-markets across Nairobi including Kilimani, Westlands, Lavington, Kileleshwa, Karen, Runda, and Syokimau.',
      },
      {
        question: 'Are listings verified before publication?',
        answer:
          'Yes. Before publishing a property we confirm asking terms, physical condition, utility connections, and title status with the property owner or authorized representative.',
      },
      {
        question: 'Can you notify me when new verified homes match my budget?',
        answer:
          'Yes. Share your target Nairobi neighborhood, bedrooms, and KES budget via our Consultations page or WhatsApp desk to receive alerts on newly verified listings.',
      },
    ],
  },
  {
    id: 'viewings',
    title: 'Viewings & Shortlists',
    items: [
      {
        question: 'How do I book an on-site or virtual viewing?',
        answer:
          'Open any property page or visit the Book a Viewing page, choose your preferred listing, date, and On-site or Virtual mode. Our desk confirms your appointment and directions over WhatsApp.',
      },
      {
        question: 'Do I need an account to save a shortlist?',
        answer:
          'No. You can save up to three listings directly in your browser without creating an account and share the comparison link via WhatsApp.',
      },
    ],
  },
  {
    id: 'management',
    title: 'Landlords & Advisory',
    items: [
      {
        question: 'What is included in landlord property management?',
        answer:
          'We manage property takeover audits, tenant vetting and lease preparation, monthly rent monitoring, arrears follow-up, and supervised repairs across Nairobi.',
      },
      {
        question: 'When are your office advisors available?',
        answer: `Our brokerage desk operates ${APOGEE_WORKING_HOURS} on ${APOGEE_PHONE_DISPLAY}, and our digital enquiry channels run 24/7 for next-day callbacks.`,
      },
    ],
  },
] as const;

export default function FaqPage() {
  return (
    <>
      <PageHero
        eyebrow="Agency Process & Answers"
        title="Frequently Asked Questions."
        subtitle="Direct answers on property verification, viewings, landlord management, and agency processes across Nairobi."
        imageSrc={FAQ_HERO_PHOTO}
        imageAlt="Residential architecture portfolio across Nairobi"
        imageTitle="Apogee Realty Homes FAQ"
      />

      <section className="bg-world-dots w-full bg-[#F5F6F8] py-24 lg:py-32">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12">
            <aside className="space-y-6 lg:sticky lg:top-28 lg:col-span-4">
              <div className="glass-card overflow-hidden rounded-2xl p-3">
                <CurtainReveal variant="gleam" className="aspect-[4/3] w-full overflow-hidden rounded-xl">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={FAQ_SIDE_PHOTO}
                    alt="Residential interior prepared for inspection"
                    title="Direct Guidance"
                    className="h-full w-full object-cover object-center"
                  />
                </CurtainReveal>

                <div className="p-5">
                  <h2 className="font-display text-xs font-bold uppercase tracking-[0.18em] text-[#8A5E00]">
                    Topics
                  </h2>
                  <nav aria-label="FAQ categories" className="mt-4 flex flex-col gap-1.5">
                    {FAQ_CATEGORIES.map((category) => (
                      <a
                        key={category.id}
                        href={`#${category.id}`}
                        className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#141619] transition-colors hover:bg-[#FEF8DB] hover:text-[#8A5E00]"
                      >
                        {category.title}
                      </a>
                    ))}
                  </nav>

                  <div className="mt-6 border-t border-zinc-200/70 pt-5">
                    <p className="text-sm text-zinc-600">Need a specific answer?</p>
                    <div className="mt-3.5 flex flex-wrap gap-2.5">
                      <a
                        href={buildWhatsAppUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="glass-button-gleam inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-display text-[11px] font-bold uppercase tracking-[0.14em]"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>WhatsApp</span>
                      </a>
                      <Link
                        href="/contact"
                        className="glass-button inline-flex items-center rounded-full px-5 py-2.5 font-display text-[11px] font-bold uppercase tracking-[0.14em]"
                      >
                        Contact
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </aside>

            <div className="space-y-14 lg:col-span-8">
              {FAQ_CATEGORIES.map((category, catIdx) => (
                <DropReveal key={category.id} delayMs={catIdx * 70}>
                  <div id={category.id} className="scroll-mt-28">
                    <h2 className="font-heading text-2xl font-bold tracking-tight text-[#141619]">
                      {category.title}
                    </h2>

                    <div className="glass-card mt-5 divide-y divide-zinc-200/80 rounded-2xl px-7 py-2">
                      {category.items.map((item) => (
                        <details key={item.question} className="group py-5">
                          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-lg font-medium text-[#141619] [&::-webkit-details-marker]:hidden">
                            <span>{item.question}</span>
                            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F5F6F8] text-[#8A5E00] transition-transform duration-300 group-open:rotate-45 group-open:bg-[#F5C400] group-open:text-[#0B0C0E]">
                              <Plus className="h-4 w-4" aria-hidden="true" />
                            </span>
                          </summary>
                          <p className="mt-3 pr-8 text-sm leading-relaxed text-zinc-600">
                            {item.answer}
                          </p>
                        </details>
                      ))}
                    </div>
                  </div>
                </DropReveal>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
