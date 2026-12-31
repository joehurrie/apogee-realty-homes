'use client';

import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

interface TestimonialSlot {
  id: string;
  engagement: string;
  corridor: string;
  quote: string;
  clientName: string;
  clientRole: string;
  avatarUrl: string;
}

const TESTIMONIAL_SLOTS: readonly TestimonialSlot[] = [
  {
    id: 'buyer-wanjiku',
    engagement: 'Residential Purchase',
    corridor: 'Kilimani',
    quote:
      'From our very first viewing to title verification, Apogee kept every step transparent. We closed on our family apartment with complete peace of mind and zero last-minute surprises.',
    clientName: 'Wanjiku Mwangi',
    clientRole: 'Homebuyer · 2025',
    avatarUrl:
      'https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    id: 'landlord-otieno',
    engagement: 'Property Management Mandate',
    corridor: 'Runda',
    quote:
      'Handing over our townhouse to Apogee gave us immediate relief. Their tenant vetting was thorough, rent statements arrive on schedule every month, and any maintenance issue is communicated clearly before work starts.',
    clientName: 'Brian Otieno',
    clientRole: 'Property Owner · Runda',
    avatarUrl:
      'https://images.pexels.com/photos/15929275/pexels-photo-15929275.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    id: 'tenant-achieng',
    engagement: 'Residential Letting',
    corridor: 'Westlands & Lavington',
    quote:
      'Finding the right home in Nairobi usually takes months of guesswork. Apogee listened to our budget and school commute needs, showed us verified options only, and handled our lease handover smoothly.',
    clientName: 'Faith Achieng',
    clientRole: 'Resident Tenant · Lavington',
    avatarUrl:
      'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
] as const;

/**
 * Interactive editorial quote switcher with authentic client portraits and feedback.
 */
export function ClientTestimonialsSlider() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = TESTIMONIAL_SLOTS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev <= 0 ? TESTIMONIAL_SLOTS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev >= TESTIMONIAL_SLOTS.length - 1 ? 0 : prev + 1));
  };

  return (
    <div className="glass-card rounded-3xl p-8 sm:p-12 lg:p-16">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <span
            aria-hidden="true"
            className="block font-heading text-7xl font-bold leading-none text-[#F5C400]"
          >
            &ldquo;
          </span>
          <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#2b304e] sm:text-4xl">
            Client Feedback
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600">
            Stories from buyers, tenants, and landlords who worked with our Nairobi advisory desk.
          </p>

          <div className="mt-8 flex items-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous client testimonial"
              className="btn-white inline-flex h-11 w-11 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C400]"
            >
              <ArrowLeft className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next client testimonial"
              className="btn-yellow inline-flex h-11 w-11 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C400]"
            >
              <ArrowRight className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            </button>
            <span className="ml-2 font-display text-xs font-medium text-[#2b304e]">
              {activeIndex + 1} / {TESTIMONIAL_SLOTS.length}
            </span>
          </div>
        </div>

        <div className="lg:col-span-8">
          <blockquote className="hero-glass-card rounded-2xl p-8 sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-100 pb-4">
              <span className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-[#2b304e]">
                {current.engagement}
              </span>
              <span className="text-xs font-medium text-[#2b304e]/70">{current.corridor}</span>
            </div>

            <p className="mt-6 font-heading text-xl font-normal leading-relaxed text-[#2b304e] sm:text-2xl">
              {current.quote}
            </p>

            <footer className="mt-7 flex items-center gap-4 border-t border-zinc-100 pt-5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={current.avatarUrl}
                alt={current.clientName}
                loading="lazy"
                className="h-14 w-14 shrink-0 rounded-full border-2 border-[#F5C400] object-cover object-top"
              />
              <div>
                <p className="font-heading text-base font-bold text-[#2b304e]">
                  {current.clientName}
                </p>
                <p className="text-xs font-medium text-zinc-600">{current.clientRole}</p>
              </div>
            </footer>
          </blockquote>
        </div>
      </div>
    </div>
  );
}
