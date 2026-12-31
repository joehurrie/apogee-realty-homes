'use client';

import { useState, type FormEvent } from 'react';
import { useSearchParams } from 'next/navigation';
import { CheckCircle2, MessageCircle } from 'lucide-react';
import {
  getTodayNairobiIsoDate,
  isTodayOrFutureDate,
  isValidEmail,
  normalizeKenyanPhone,
} from '@/lib/validation';
import {
  buildViewingFallbackWhatsAppMessage,
  buildWhatsAppUrl,
  formatKesPrice,
} from '@/lib/whatsapp';
import type { Property } from '@/types/property';
import { buildDescribedBy, FORM_INPUT_CLASS, FormField } from './FormField';

const SUCCESS_MESSAGE =
  "Your viewing request has been received. We'll confirm your slot via WhatsApp and share directions to the property.";
const ERROR_MESSAGE =
  "We couldn't submit your request. Please check your details or WhatsApp us on +254 721 426 508.";

export interface ViewingFormProps {
  properties: Property[];
  onPropertySelect?: (propertyId: string) => void;
}

export function ViewingForm({
  properties,
  onPropertySelect,
}: ViewingFormProps) {
  const searchParams = useSearchParams();
  const initialSlug = searchParams.get('property') ?? '';
  const matchedProperty = properties.find((p) => p.slug === initialSlug);

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [selectedPropertyId, setSelectedPropertyId] = useState(
    matchedProperty?.id ?? ''
  );
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('10:00 AM');
  const [viewingMode, setViewingMode] = useState<'On-site' | 'Virtual'>('On-site');
  const [notes, setNotes] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const minDate = getTodayNairobiIsoDate();
  const selectedProperty = properties.find((p) => p.id === selectedPropertyId);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError(null);

    const nextErrors: Record<string, string> = {};
    if (!fullName.trim()) nextErrors.fullName = 'Please enter your full name.';

    const normalizedPhone = normalizeKenyanPhone(phone);
    if (!normalizedPhone) {
      nextErrors.phone = 'Enter a valid Kenyan phone/WhatsApp number (+254..., 07..., or 01...).';
    }

    if (!isValidEmail(email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!selectedPropertyId) {
      nextErrors.property = 'Please select a property to inspect.';
    }

    if (!preferredDate || !isTodayOrFutureDate(preferredDate)) {
      nextErrors.preferredDate = 'Please select today or a future date for your viewing.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmitError(ERROR_MESSAGE);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      const response = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: 'viewing_form',
          propertyId: selectedPropertyId,
          fullName: fullName.trim(),
          phone: normalizedPhone,
          email: email.trim(),
          intent: `Site Viewing (${viewingMode})`,
          preferredLocation: selectedProperty
            ? `${selectedProperty.location}, ${selectedProperty.region}`
            : null,
          preferredDate,
          preferredTime,
          viewingMode,
          notes: notes.trim() || null,
        }),
      });

      if (!response.ok) {
        throw new Error('Submission failed');
      }

      setSubmitted(true);
    } catch {
      setSubmitError(ERROR_MESSAGE);
    } finally {
      setSubmitting(false);
    }
  };

  const fallbackHref = buildWhatsAppUrl(
    buildViewingFallbackWhatsAppMessage(selectedProperty?.title, preferredDate)
  );

  if (submitted) {
    return (
      <div
        role="status"
        className="border border-emerald-800/30 bg-emerald-50 p-8 text-emerald-950"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
          <div>
            <p className="font-serif text-2xl font-normal">Viewing Request Received</p>
            <p className="mt-2 text-sm font-light leading-relaxed">{SUCCESS_MESSAGE}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        {submitError && (
          <div
            role="alert"
            className="border border-red-800/30 bg-red-50 px-4 py-3 text-xs text-red-900"
          >
            {submitError}
          </div>
        )}

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <FormField id="bv-name" label="Name" required error={errors.fullName}>
            <input
              id="bv-name"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={buildDescribedBy('bv-name', errors.fullName)}
              placeholder="Your full name"
              className={FORM_INPUT_CLASS}
            />
          </FormField>

          <FormField
            id="bv-phone"
            label="Phone / WhatsApp"
            required
            error={errors.phone}
            hint="Format: +254 7XX XXX XXX or 07XX XXX XXX"
          >
            <input
              id="bv-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={buildDescribedBy(
                'bv-phone',
                errors.phone,
                'Format: +254 7XX XXX XXX or 07XX XXX XXX'
              )}
              placeholder="+254 721 426 508"
              className={FORM_INPUT_CLASS}
            />
          </FormField>

          <FormField id="bv-email" label="Email" required error={errors.email}>
            <input
              id="bv-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={buildDescribedBy('bv-email', errors.email)}
              placeholder="name@example.com"
              className={FORM_INPUT_CLASS}
            />
          </FormField>

          <FormField id="bv-property" label="Property" required error={errors.property}>
            <select
              id="bv-property"
              value={selectedPropertyId}
              onChange={(e) => {
                const nextId = e.target.value;
                setSelectedPropertyId(nextId);
                onPropertySelect?.(nextId);
              }}
              aria-invalid={Boolean(errors.property)}
              aria-describedby={buildDescribedBy('bv-property', errors.property)}
              className={FORM_INPUT_CLASS}
            >
              <option value="">Select a listing</option>
              {properties.map((property) => (
                <option key={property.id} value={property.id}>
                  {property.title} — {property.location} (
                  {formatKesPrice(property.priceKes, property.listingType)})
                </option>
              ))}
            </select>
          </FormField>

          <FormField
            id="bv-date"
            label="Preferred Date"
            required
            error={errors.preferredDate}
          >
            <input
              id="bv-date"
              type="date"
              min={minDate}
              value={preferredDate}
              onChange={(e) => setPreferredDate(e.target.value)}
              aria-invalid={Boolean(errors.preferredDate)}
              aria-describedby={buildDescribedBy('bv-date', errors.preferredDate)}
              className={FORM_INPUT_CLASS}
            />
          </FormField>

          <FormField id="bv-time" label="Preferred Time" required>
            <select
              id="bv-time"
              value={preferredTime}
              onChange={(e) => setPreferredTime(e.target.value)}
              className={FORM_INPUT_CLASS}
            >
              <option value="9:00 AM">9:00 AM</option>
              <option value="10:00 AM">10:00 AM</option>
              <option value="11:30 AM">11:30 AM</option>
              <option value="2:00 PM">2:00 PM</option>
              <option value="4:00 PM">4:00 PM</option>
            </select>
          </FormField>
        </div>

        <FormField id="bv-mode" label="Viewing Mode" required>
          <div className="grid grid-cols-2 gap-3">
            {(['On-site', 'Virtual'] as const).map((mode) => {
              const active = viewingMode === mode;
              return (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setViewingMode(mode)}
                  aria-pressed={active}
                  className={`rounded-full border px-4 py-3 font-display text-xs font-semibold uppercase tracking-[0.16em] transition-colors ${
                    active
                      ? 'border-[#F5C400] bg-[#F5C400] text-[#2b304e]'
                      : 'border-zinc-200 bg-[#F5F6F8] text-zinc-700 hover:border-[#F5C400]'
                  }`}
                >
                  {mode}
                </button>
              );
            })}
          </div>
        </FormField>

        <FormField id="bv-notes" label="Notes">
          <textarea
            id="bv-notes"
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Any specific questions, access instructions, or attendees..."
            className={FORM_INPUT_CLASS}
          />
        </FormField>

        <button
          type="submit"
          disabled={submitting}
          className="btn-gleam inline-flex w-full items-center justify-center rounded-full bg-[#F5C400] px-7 py-4 font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#2b304e] transition-all hover:bg-[#FFD426] gleam-shadow disabled:opacity-60 sm:w-auto"
        >
          {submitting ? 'Submitting Viewing Request...' : 'Confirm Viewing Request'}
        </button>
      </form>

      <div className="border-t border-zinc-200 pt-5">
        <a
          href={fallbackHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-light text-zinc-700 underline transition-colors hover:text-[#2b304e]"
        >
          <MessageCircle className="h-4 w-4 text-emerald-600" aria-hidden="true" />
          <span>Prefer to book via WhatsApp? Message us directly.</span>
        </a>
      </div>
    </div>
  );
}
