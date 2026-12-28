import type { Metadata } from 'next';
import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { ContactForm } from '@/components/forms';
import {
  CurtainReveal,
  PageHero,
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
  title: 'Contact Us | Apogee Realty Homes',
  description:
    'Contact Apogee Realty Homes in Nairobi for sales, rentals, site viewings, and landlord management enquiries.',
  keywords: [
    'contact Apogee Realty Homes',
    'Nairobi estate agent contact',
    'Nairobi real estate office',
  ],
};

const CONTACT_HERO_PHOTO =
  'https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg?auto=compress&cs=tinysrgb&w=1800';
const CONTACT_SIDE_PHOTO =
  'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=1200';

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Nairobi Desk"
        title="Speak directly with our brokerage desk."
        subtitle="Reach us regarding an active listing, upcoming availability, landlord management, or transaction support."
        imageSrc={CONTACT_HERO_PHOTO}
        imageAlt="Residential property facade in Nairobi"
        imageTitle="Contact Apogee Realty Homes"
        actions={
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gleam inline-flex items-center gap-2 rounded-full bg-[#0B0C0E] px-6 py-3 font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#F5C400] transition-transform hover:-translate-y-0.5"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Message on WhatsApp</span>
          </a>
        }
      />

      <section className="bg-world-dots flex min-h-[90vh] w-full flex-col justify-center bg-[#F5F6F8] py-24 lg:py-32">
        <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12">
            {/* 40% Architectural Photo + Frosted Direct Channels Card */}
            <SlideInReveal direction="left" className="lg:col-span-5">
              <div className="glass-card relative overflow-hidden rounded-2xl p-3">
                <CurtainReveal variant="gleam" className="aspect-[4/3] w-full overflow-hidden rounded-xl">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={CONTACT_SIDE_PHOTO}
                    alt="Modern residential exterior covered by Apogee Realty Homes"
                    title="Apogee Realty Homes Desk"
                    className="h-full w-full object-cover object-center"
                  />
                </CurtainReveal>

                <div className="mt-3 rounded-xl p-6 sm:p-7">
                  <h2 className="font-heading text-xl font-bold text-[#141619]">
                    Direct Channels
                  </h2>

                  <dl className="mt-5 space-y-4 text-sm">
                    <div className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8A5E00]" aria-hidden="true" />
                      <div>
                        <dt className="text-xs font-medium text-zinc-500">Service Areas</dt>
                        <dd className="font-medium text-[#141619]">
                          {APOGEE_LOCATIONS_DISPLAY}
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#8A5E00]" aria-hidden="true" />
                      <div>
                        <dt className="text-xs font-medium text-zinc-500">Phone / WhatsApp</dt>
                        <dd>
                          <a
                            href="tel:+254721426508"
                            className="font-medium text-[#141619] hover:text-[#8A5E00]"
                          >
                            {APOGEE_PHONE_DISPLAY}
                          </a>
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#8A5E00]" aria-hidden="true" />
                      <div>
                        <dt className="text-xs font-medium text-zinc-500">Email</dt>
                        <dd>
                          <a
                            href={`mailto:${APOGEE_EMAIL}`}
                            className="break-all font-medium text-[#141619] hover:text-[#8A5E00]"
                          >
                            {APOGEE_EMAIL}
                          </a>
                        </dd>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#8A5E00]" aria-hidden="true" />
                      <div>
                        <dt className="text-xs font-medium text-zinc-500">Desk Hours</dt>
                        <dd className="font-medium text-[#141619]">{APOGEE_WORKING_HOURS}</dd>
                      </div>
                    </div>
                  </dl>

                  <div className="mt-7 border-t border-zinc-200/70 pt-6">
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="glass-button-gleam inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 font-display text-xs font-bold uppercase tracking-[0.14em]"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Message on WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>
            </SlideInReveal>

            {/* 60% Clean Minimal Underline Form */}
            <SlideInReveal
              direction="right"
              className="glass-card rounded-2xl p-7 sm:p-12 lg:col-span-7"
            >
              <div className="mb-8 border-b border-zinc-100 pb-6">
                <h2 className="font-heading text-2xl font-bold tracking-tight text-[#141619]">
                  Send an Enquiry
                </h2>
                <p className="mt-1.5 text-sm text-zinc-600">
                  We reply within working hours, usually the same day.
                </p>
              </div>
              <ContactForm />
            </SlideInReveal>
          </div>
        </div>
      </section>
    </>
  );
}
