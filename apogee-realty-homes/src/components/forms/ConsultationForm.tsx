'use client';

import { useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { isValidEmail, normalizeKenyanPhone } from '@/lib/validation';
import { buildDescribedBy, FORM_INPUT_CLASS, FormField } from './FormField';

const SUCCESS_MESSAGE =
  "Thank you. We'll confirm your consultation slot and share any prep materials before we speak.";
const ERROR_MESSAGE =
  'Please complete the required fields and try again, or WhatsApp us directly on +254 721 426 508.';

export function ConsultationForm() {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [preferredLocation, setPreferredLocation] = useState('');
  const [budgetRange, setBudgetRange] = useState('');
  const [timeline, setTimeline] = useState('Within 1–3 months');
  const [consultationType, setConsultationType] = useState('In-person');
  const [notes, setNotes] = useState('');

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError(null);

    const nextErrors: Record<string, string> = {};
    if (!fullName.trim()) nextErrors.fullName = 'Please enter your full name.';

    const normalizedPhone = normalizeKenyanPhone(phone);
    if (!normalizedPhone) {
      nextErrors.phone = 'Enter a valid Kenyan phone number (+254..., 07..., or 01...).';
    }

    if (email.trim() && !isValidEmail(email)) {
      nextErrors.email = 'Enter a valid email address.';
    }

    if (!preferredLocation.trim()) {
      nextErrors.preferredLocation = 'Please enter your target location.';
    }

    if (!budgetRange.trim()) {
      nextErrors.budgetRange = 'Please indicate an approximate budget range.';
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
          source: 'consultation_form',
          fullName: fullName.trim(),
          phone: normalizedPhone,
          email: email.trim() || null,
          intent: `Real Estate Consultation (${consultationType})`,
          preferredLocation: preferredLocation.trim(),
          budgetRange: budgetRange.trim(),
          timeline,
          viewingMode: consultationType,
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

  if (submitted) {
    return (
      <div
        role="status"
        className="border border-emerald-800/30 bg-emerald-50 p-8 text-emerald-950"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" aria-hidden="true" />
          <div>
            <p className="font-serif text-2xl font-normal">Consultation Requested</p>
            <p className="mt-2 text-sm font-light leading-relaxed">{SUCCESS_MESSAGE}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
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
        <FormField id="con-name" label="Name" required error={errors.fullName}>
          <input
            id="con-name"
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={buildDescribedBy('con-name', errors.fullName)}
            placeholder="Your full name"
            className={FORM_INPUT_CLASS}
          />
        </FormField>

        <FormField
          id="con-phone"
          label="Phone"
          required
          error={errors.phone}
          hint="Format: +254 7XX XXX XXX or 07XX XXX XXX"
        >
          <input
            id="con-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={buildDescribedBy(
              'con-phone',
              errors.phone,
              'Format: +254 7XX XXX XXX or 07XX XXX XXX'
            )}
            placeholder="+254 721 426 508"
            className={FORM_INPUT_CLASS}
          />
        </FormField>

        <FormField id="con-email" label="Email" error={errors.email}>
          <input
            id="con-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={buildDescribedBy('con-email', errors.email)}
            placeholder="name@example.com"
            className={FORM_INPUT_CLASS}
          />
        </FormField>

        <FormField
          id="con-location"
          label="Target Location"
          required
          error={errors.preferredLocation}
        >
          <input
            id="con-location"
            type="text"
            value={preferredLocation}
            onChange={(e) => setPreferredLocation(e.target.value)}
            aria-invalid={Boolean(errors.preferredLocation)}
            aria-describedby={buildDescribedBy('con-location', errors.preferredLocation)}
            placeholder="e.g., Westlands, Karen, Lavington"
            className={FORM_INPUT_CLASS}
          />
        </FormField>

        <FormField
          id="con-budget"
          label="Budget Range"
          required
          error={errors.budgetRange}
        >
          <input
            id="con-budget"
            type="text"
            value={budgetRange}
            onChange={(e) => setBudgetRange(e.target.value)}
            aria-invalid={Boolean(errors.budgetRange)}
            aria-describedby={buildDescribedBy('con-budget', errors.budgetRange)}
            placeholder="e.g., KES 20M – 35M"
            className={FORM_INPUT_CLASS}
          />
        </FormField>

        <FormField id="con-timeline" label="Timeline" required>
          <select
            id="con-timeline"
            value={timeline}
            onChange={(e) => setTimeline(e.target.value)}
            className={FORM_INPUT_CLASS}
          >
            <option value="Immediate (0–30 days)">Immediate (0–30 days)</option>
            <option value="Within 1–3 months">Within 1–3 months</option>
            <option value="Within 3–6 months">Within 3–6 months</option>
            <option value="6+ months / Exploratory">6+ months / Exploratory</option>
          </select>
        </FormField>
      </div>

      <FormField id="con-type" label="Consultation Type" required>
        <div className="grid grid-cols-2 gap-3">
          {(['In-person', 'Virtual'] as const).map((mode) => {
            const active = consultationType === mode;
            return (
              <button
                key={mode}
                type="button"
                onClick={() => setConsultationType(mode)}
                aria-pressed={active}
                className={`rounded-full border px-4 py-3 font-display text-xs font-semibold uppercase tracking-[0.16em] transition-colors ${
                  active
                    ? 'border-[#F5C400] bg-[#F5C400] text-[#0B0C0E]'
                    : 'border-zinc-200 bg-[#F5F6F8] text-zinc-700 hover:border-[#F5C400]'
                }`}
              >
                {mode}
              </button>
            );
          })}
        </div>
      </FormField>

      <FormField id="con-notes" label="Notes">
        <textarea
          id="con-notes"
          rows={4}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Tell us about your investment goals, yield targets, or specific questions..."
          className={FORM_INPUT_CLASS}
        />
      </FormField>

      <button
        type="submit"
        disabled={submitting}
        className="btn-gleam inline-flex w-full items-center justify-center rounded-full bg-[#F5C400] px-7 py-4 font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#0B0C0E] transition-all hover:bg-[#FFD426] gleam-shadow disabled:opacity-60 sm:w-auto"
      >
        {submitting ? 'Submitting Request...' : 'Schedule a Consultation'}
      </button>
    </form>
  );
}
