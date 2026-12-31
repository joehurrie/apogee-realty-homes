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

const CONTACT_HERO_PHOTO = '/uploads/pages/contact2.jpg';
const CONTACT_SIDE_PHOTO = '/uploads/pages/logo.png';

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Get in Touch"
        title="Talk to us Today."
        subtitle="Reach out to our team regarding an active listing, upcoming availability, property management, or transaction support."
        imageSrc={CONTACT_HERO_PHOTO}
        imageAlt="Residential property facade in Nairobi"
        imageTitle="Contact Apogee Realty Homes"
        actions={
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-white inline-flex items-center gap-2.5 rounded-full px-6 py-3 font-display text-xs font-semibold uppercase tracking-[0.14em]"
          >
            <MessageCircle className="h-5 w-5 text-emerald-600" strokeWidth={1.75} aria-hidden="true" />
            <span>Contact Us on WhatsApp</span>
          </a>
        }
      />

      <section className="bg-world-dots w-full bg-[#F5F6F8] py-14 lg:py-20">
        <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Compact Architectural Photo + Direct Channels Card */}
            <SlideInReveal direction="left" className="lg:col-span-5">
              <div className="glass-card flex h-full flex-col justify-between overflow-hidden rounded-2xl p-4 sm:p-5">
                <div>
                  <CurtainReveal
                    variant="gleam"
                    className="aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#F5F6F8]"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={CONTACT_SIDE_PHOTO}
                      alt="Modern residential exterior covered by Apogee Realty Homes"
                      title="Get in Touch with Apogee Realty Homes"
                      className="h-full w-full object-contain object-center"
                    />
                  </CurtainReveal>

                  <div className="mt-5 px-1 sm:px-2">
                    <h2 className="font-heading text-xl font-bold text-[#2b304e]">
                      Direct Channels
                    </h2>

                    <dl className="mt-4 space-y-3.5 text-sm">
                      <div className="flex items-start gap-3">
                        <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#2b304e]" strokeWidth={1.75} aria-hidden="true" />
                        <div>
                          <dt className="text-xs font-medium text-zinc-500">Service Areas</dt>
                          <dd className="font-medium text-[#2b304e]">
                            {APOGEE_LOCATIONS_DISPLAY}
                          </dd>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#2b304e]" strokeWidth={1.75} aria-hidden="true" />
                        <div>
                          <dt className="text-xs font-medium text-zinc-500">Phone / WhatsApp</dt>
                          <dd>
                            <a
                              href="tel:+254721426508"
                              className="font-medium text-[#2b304e] hover:text-[#F5C400]"
                            >
                              {APOGEE_PHONE_DISPLAY}
                            </a>
                          </dd>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <Mail className="mt-0.5 h-5 w-5 shrink-0 text-[#2b304e]" strokeWidth={1.75} aria-hidden="true" />
                        <div>
                          <dt className="text-xs font-medium text-zinc-500">Email</dt>
                          <dd>
                            <a
                              href={`mailto:${APOGEE_EMAIL}`}
                              className="break-all font-medium text-[#2b304e] hover:text-[#F5C400]"
                            >
                              {APOGEE_EMAIL}
                            </a>
                          </dd>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#2b304e]" strokeWidth={1.75} aria-hidden="true" />
                        <div>
                          <dt className="text-xs font-medium text-zinc-500">Desk Hours</dt>
                          <dd className="font-medium text-[#2b304e]">{APOGEE_WORKING_HOURS}</dd>
                        </div>
                      </div>
                    </dl>
                  </div>
                </div>

                <div className="mt-6 border-t border-zinc-200/70 px-1 pt-5 sm:px-2">
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-white inline-flex w-full items-center justify-center gap-2.5 rounded-full px-6 py-3 font-display text-xs font-bold uppercase tracking-[0.14em]"
                  >
                    <MessageCircle className="h-5 w-5 text-emerald-600" strokeWidth={1.75} aria-hidden="true" />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              </div>
            </SlideInReveal>

            {/* Clean Minimal Enquiry Form */}
            <SlideInReveal
              direction="right"
              className="glass-card rounded-2xl p-6 sm:p-9 lg:col-span-7"
            >
              <div className="mb-6 border-b border-zinc-100 pb-5">
                <h2 className="font-heading text-2xl font-bold tracking-tight text-[#2b304e]">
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
