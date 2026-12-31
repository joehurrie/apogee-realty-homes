'use client';

import { useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { isValidEmail, normalizeKenyanPhone } from '@/lib/validation';
import { buildDescribedBy, FORM_INPUT_CLASS, FormField } from './FormField';

const SUCCESS_MESSAGE =
  "Thank you. We've received your enquiry and will respond within one working day with management terms.";
const ERROR_MESSAGE =
  'Please complete the required fields and try again, or WhatsApp us directly on +254 721 426 508.';

export function PropertyManagementForm() {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [preferredLocation, setPreferredLocation] = useState('');
  const [unitCount, setUnitCount] = useState('');
  const [occupancyStatus, setOccupancyStatus] = useState('Fully Occupied');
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
      nextErrors.preferredLocation = 'Please enter your property location.';
    }

    const parsedUnits = Number.parseInt(unitCount, 10);
    if (!unitCount.trim() || !Number.isFinite(parsedUnits) || parsedUnits < 1) {
      nextErrors.unitCount = 'Enter the number of units (at least 1).';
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
          source: 'management_form',
          fullName: fullName.trim(),
          phone: normalizedPhone,
          email: email.trim() || null,
          intent: 'Property Management',
          preferredLocation: preferredLocation.trim(),
          unitCount: parsedUnits,
          occupancyStatus,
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
            <p className="font-serif text-2xl font-normal">Enquiry Received</p>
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
        <FormField id="pm-name" label="Name" required error={errors.fullName}>
          <input
            id="pm-name"
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={buildDescribedBy('pm-name', errors.fullName)}
            placeholder="Your full name"
            className={FORM_INPUT_CLASS}
          />
        </FormField>

        <FormField
          id="pm-phone"
          label="Phone"
          required
          error={errors.phone}
          hint="Format: +254 7XX XXX XXX or 07XX XXX XXX"
        >
          <input
            id="pm-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={buildDescribedBy(
              'pm-phone',
              errors.phone,
              'Format: +254 7XX XXX XXX or 07XX XXX XXX'
            )}
            placeholder="+254 721 426 508"
            className={FORM_INPUT_CLASS}
          />
        </FormField>

        <FormField id="pm-email" label="Email" error={errors.email}>
          <input
            id="pm-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={buildDescribedBy('pm-email', errors.email)}
            placeholder="name@example.com"
            className={FORM_INPUT_CLASS}
          />
        </FormField>

        <FormField
          id="pm-location"
          label="Property Location"
          required
          error={errors.preferredLocation}
        >
          <input
            id="pm-location"
            type="text"
            value={preferredLocation}
            onChange={(e) => setPreferredLocation(e.target.value)}
            aria-invalid={Boolean(errors.preferredLocation)}
            aria-describedby={buildDescribedBy('pm-location', errors.preferredLocation)}
            placeholder="e.g., Kilimani, Westlands, Runda"
            className={FORM_INPUT_CLASS}
          />
        </FormField>

        <FormField
          id="pm-units"
          label="Number of Units"
          required
          error={errors.unitCount}
        >
          <input
            id="pm-units"
            type="number"
            min={1}
            value={unitCount}
            onChange={(e) => setUnitCount(e.target.value)}
            aria-invalid={Boolean(errors.unitCount)}
            aria-describedby={buildDescribedBy('pm-units', errors.unitCount)}
            placeholder="e.g., 12"
            className={FORM_INPUT_CLASS}
          />
        </FormField>

        <FormField id="pm-occupancy" label="Current Occupancy" required>
          <select
            id="pm-occupancy"
            value={occupancyStatus}
            onChange={(e) => setOccupancyStatus(e.target.value)}
            className={FORM_INPUT_CLASS}
          >
            <option value="Fully Occupied">Fully Occupied</option>
            <option value="Partially Occupied">Partially Occupied</option>
            <option value="Vacant / Newly Completed">Vacant / Newly Completed</option>
          </select>
        </FormField>
      </div>

      <FormField id="pm-notes" label="Notes">
        <textarea
          id="pm-notes"
          rows={4}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Property type, rental structure, or specific management needs..."
          className={FORM_INPUT_CLASS}
        />
      </FormField>

      <button
        type="submit"
        disabled={submitting}
        className="btn-gleam inline-flex w-full items-center justify-center rounded-full bg-[#F5C400] px-7 py-4 font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#2b304e] transition-all hover:bg-[#FFD426] gleam-shadow disabled:opacity-60 sm:w-auto"
      >
        {submitting ? 'Submitting Enquiry...' : 'Request Management Terms'}
      </button>
    </form>
  );
}
