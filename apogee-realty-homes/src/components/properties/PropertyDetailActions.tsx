'use client';

import Link from 'next/link';
import { AlertCircle, Bookmark, Calendar, Check, MessageCircle } from 'lucide-react';
import { useShortlist } from '@/context/ShortlistContext';
import {
  buildPropertyWhatsAppMessage,
  buildWhatsAppUrl,
} from '@/lib/whatsapp';
import type { Property } from '@/types/property';

export interface PropertyDetailActionsProps {
  property: Pick<Property, 'slug' | 'title' | 'location'>;
}

export function PropertyDetailActions({ property }: PropertyDetailActionsProps) {
  const { hasItem, toggleItem, feedbackMessage, clearFeedback } = useShortlist();
  const isSaved = hasItem(property.slug);

  return (
    <div className="glass-card card-glass-hover rounded-2xl p-7 sm:p-8">
      <p className="font-display text-[11px] font-semibold uppercase tracking-[0.22em] text-[#2b304e]">
        Direct Coordination
      </p>
      <h3 className="mt-3 font-heading text-2xl font-light tracking-tight text-[#2b304e]">
        Arrange a Viewing or Request Details
      </h3>
      <p className="mt-3 text-sm font-light leading-relaxed text-zinc-600">
        Book an in-person inspection or live video walkthrough, or save this listing to compare
        against your other options.
      </p>

      {feedbackMessage && (
        <div
          role="alert"
          className="mt-5 border border-[#F5C400]/60 bg-[#FEF8DB] p-3.5 text-xs text-[#2b304e]"
        >
          <div className="flex items-start gap-2">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#2b304e]" aria-hidden="true" />
            <div>
              <p>{feedbackMessage}</p>
              <div className="mt-2 flex items-center gap-3">
                <Link href="/shortlist" className="font-medium underline">
                  Open Shortlist
                </Link>
                <button
                  type="button"
                  onClick={clearFeedback}
                  className="text-[#2b304e] underline"
                >
                  Dismiss
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="mt-7 flex flex-col gap-3.5">
        <Link
          href={`/book-viewing?property=${encodeURIComponent(property.slug)}`}
          className="glass-button-gleam inline-flex w-full items-center justify-center gap-2.5 rounded-full px-6 py-3.5 font-display text-xs font-bold uppercase tracking-[0.14em]"
        >
          <Calendar className="h-4 w-4" aria-hidden="true" />
          <span>Book a Site Viewing</span>
        </Link>

        <button
          type="button"
          onClick={() => toggleItem(property.slug)}
          aria-pressed={isSaved}
          className={`inline-flex w-full items-center justify-center gap-2.5 rounded-full px-6 py-3.5 font-display text-xs font-bold uppercase tracking-[0.14em] ${
            isSaved ? 'glass-button-gleam' : 'glass-button'
          }`}
        >
          {isSaved ? (
            <>
              <Check className="h-4 w-4" aria-hidden="true" />
              <span>Saved to Shortlist</span>
            </>
          ) : (
            <>
              <Bookmark className="h-4 w-4" aria-hidden="true" />
              <span>Save to Shortlist</span>
            </>
          )}
        </button>

        <a
          href={buildWhatsAppUrl(buildPropertyWhatsAppMessage(property))}
          target="_blank"
          rel="noopener noreferrer"
          className="glass-button inline-flex w-full items-center justify-center gap-2.5 rounded-full px-6 py-3.5 font-display text-xs font-bold uppercase tracking-[0.14em]"
        >
          <MessageCircle className="h-4 w-4 text-emerald-600" aria-hidden="true" />
          <span>Share on WhatsApp</span>
        </a>
      </div>

      {isSaved && (
        <div className="mt-4 border-t border-zinc-200 pt-4 text-center">
          <Link
            href="/shortlist"
            className="font-display text-[11px] uppercase tracking-[0.2em] text-[#2b304e] underline hover:text-zinc-600"
          >
            Compare Shortlisted Properties
          </Link>
        </div>
      )}
    </div>
  );
}
