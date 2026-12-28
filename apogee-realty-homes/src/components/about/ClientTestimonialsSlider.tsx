'use client';

import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';

interface TestimonialSlot {
  id: string;
  engagement: string;
  corridor: string;
  quote: string;
  clientLabel: string;
}

const TESTIMONIAL_SLOTS: readonly TestimonialSlot[] = [
  {
    id: 'buyer-slot',
    engagement: 'Residential Purchase',
    corridor: 'Nairobi West & Kilimani',
    quote:
      '[Placeholder — Verified buyer feedback highlighting property documentation clarity and viewing coordination to be inserted upon client confirmation.]',
    clientLabel: '[Placeholder — Buyer Name & Transaction Year]',
  },
  {
    id: 'landlord-slot',
    engagement: 'Property Management Mandate',
    corridor: 'Runda & Muthaiga',
    quote:
      '[Placeholder — Verified landlord feedback covering tenant screening, rent collection reporting, and upkeep oversight to be inserted upon client confirmation.]',
    clientLabel: '[Placeholder — Landlord Name & Portfolio Type]',
  },
  {
    id: 'tenant-slot',
    engagement: 'Residential Letting',
    corridor: 'Westlands & Lavington',
    quote:
      '[Placeholder — Verified tenant feedback detailing accurate listing details and smooth move-in handover to be inserted upon client confirmation.]',
    clientLabel: '[Placeholder — Tenant Name & Move-in Date]',
  },
] as const;

/**
 * Interactive editorial quote switcher modeled on reference/home.jfif testimonials block.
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
          <h2 className="mt-2 font-heading text-3xl font-bold tracking-tight text-[#141619] sm:text-4xl">
            Client Feedback
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600">
            Feedback slots reserved for verified buyer, tenant, and landlord references across
            Nairobi.
          </p>

          <div className="mt-8 flex items-center gap-3">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial slot"
              className="glass-button inline-flex h-11 w-11 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C400]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial slot"
              className="glass-button-gleam inline-flex h-11 w-11 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C400]"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <span className="ml-2 font-display text-xs font-medium text-zinc-500">
              {activeIndex + 1} / {TESTIMONIAL_SLOTS.length}
            </span>
          </div>
        </div>

        <div className="lg:col-span-8">
          <blockquote className="hero-glass-card rounded-2xl p-8 sm:p-10">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-100 pb-4">
              <span className="font-display text-xs font-semibold uppercase tracking-[0.18em] text-[#8A5E00]">
                {current.engagement}
              </span>
              <span className="text-xs text-zinc-500">{current.corridor}</span>
            </div>

            <p className="mt-6 font-heading text-xl font-normal leading-relaxed text-[#141619] sm:text-2xl">
              {current.quote}
            </p>

            <footer className="mt-6 text-sm font-medium text-zinc-600">
              {current.clientLabel}
            </footer>
          </blockquote>
        </div>
      </div>
    </div>
  );
}
