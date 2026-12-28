import Link from 'next/link';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { KeyHomeIcon } from '@/components/ui/HouseMotifs';
import { buildWhatsAppUrl } from '@/lib/whatsapp';

export interface OffMarketBriefCardProps {
  title?: string;
  description?: string;
  whatsappHref?: string;
  consultationHref?: string;
  className?: string;
}

/**
 * Warm frosted yellow-gleam glass card for custom property briefs in Nairobi.
 */
export function OffMarketBriefCard({
  title = 'Looking for a specific Nairobi home?',
  description = 'Share your preferred Nairobi neighborhood, bedrooms, and KES budget and our team will match upcoming verified listings.',
  whatsappHref,
  consultationHref = '/consultations',
  className = '',
}: OffMarketBriefCardProps) {
  const resolvedWhatsAppHref =
    whatsappHref ??
    buildWhatsAppUrl(
      'Hello Apogee Realty Homes, I would like to share my Nairobi property requirements.'
    );

  return (
    <article
      className={`glass-card card-glass-hover flex h-full flex-col justify-between rounded-2xl border border-[#F5C400]/75 bg-[#FEF8DB]/78 p-7 text-[#141619] sm:p-9 ${className}`}
    >
      <div>
        <div className="flex items-center justify-between gap-4">
          <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#F5C400]/45 text-[#0B0C0E] ring-1 ring-[#F5C400]">
            <KeyHomeIcon className="h-5 w-5" />
          </span>
          <span className="font-display text-[10px] font-bold uppercase tracking-[0.2em] text-[#8A5E00]">
            Active Mandates
          </span>
        </div>

        <h3 className="mt-7 font-heading text-2xl font-bold tracking-tight text-[#141619]">
          {title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-zinc-700">{description}</p>
      </div>

      <div className="mt-8 flex flex-col gap-3 border-t border-[#F5C400]/45 pt-6">
        <a
          href={resolvedWhatsAppHref}
          target="_blank"
          rel="noopener noreferrer"
          className="glass-button-gleam inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 font-display text-[11px] font-bold uppercase tracking-[0.14em]"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>Send Brief via WhatsApp</span>
        </a>

        <Link
          href={consultationHref}
          className="glass-button inline-flex w-full items-center justify-between rounded-full px-5 py-3 font-display text-[11px] font-bold uppercase tracking-[0.14em]"
        >
          <span>Request Private Search</span>
          <ArrowUpRight className="h-4 w-4 text-[#8A5E00]" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}
