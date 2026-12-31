'use client';

import { useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { isValidEmail, normalizeKenyanPhone } from '@/lib/validation';
import { buildDescribedBy, FORM_INPUT_CLASS, FormField } from './FormField';

const SUCCESS_MESSAGE =
  "Thank you. We'll respond within working hours, usually the same day.";
const ERROR_MESSAGE =
  'Something went wrong. Please try again or WhatsApp us on +254 721 426 508.';

export function ContactForm() {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [enquiryType, setEnquiryType] = useState('Listing');
  const [message, setMessage] = useState('');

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

    if (!message.trim()) {
      nextErrors.message = 'Please enter your message.';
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
          source: 'contact_form',
          fullName: fullName.trim(),
          phone: normalizedPhone,
          email: email.trim() || null,
          intent: enquiryType,
          notes: message.trim(),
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
            <p className="font-serif text-2xl font-normal">Message Sent</p>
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
        <FormField id="ct-name" label="Name" required error={errors.fullName}>
          <input
            id="ct-name"
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={buildDescribedBy('ct-name', errors.fullName)}
            placeholder="Your full name"
            className={FORM_INPUT_CLASS}
          />
        </FormField>

        <FormField
          id="ct-phone"
          label="Phone"
          required
          error={errors.phone}
          hint="Format: +254 7XX XXX XXX or 07XX XXX XXX"
        >
          <input
            id="ct-phone"
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={buildDescribedBy(
              'ct-phone',
              errors.phone,
              'Format: +254 7XX XXX XXX or 07XX XXX XXX'
            )}
            placeholder="+254 721 426 508"
            className={FORM_INPUT_CLASS}
          />
        </FormField>

        <FormField id="ct-email" label="Email" error={errors.email}>
          <input
            id="ct-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={buildDescribedBy('ct-email', errors.email)}
            placeholder="name@example.com"
            className={FORM_INPUT_CLASS}
          />
        </FormField>

        <FormField id="ct-type" label="Enquiry Type" required>
          <select
            id="ct-type"
            value={enquiryType}
            onChange={(e) => setEnquiryType(e.target.value)}
            className={FORM_INPUT_CLASS}
          >
            <option value="Listing">Listing</option>
            <option value="Management">Management</option>
            <option value="Consultation">Consultation</option>
            <option value="Other">Other</option>
          </select>
        </FormField>
      </div>

      <FormField id="ct-message" label="Message" required error={errors.message}>
        <textarea
          id="ct-message"
          rows={5}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={buildDescribedBy('ct-message', errors.message)}
          placeholder="How can our team assist you?"
          className={FORM_INPUT_CLASS}
        />
      </FormField>

      <button
        type="submit"
        disabled={submitting}
        className="btn-gleam inline-flex w-full items-center justify-center rounded-full bg-[#F5C400] px-7 py-4 font-display text-xs font-semibold uppercase tracking-[0.16em] text-[#2b304e] transition-all hover:bg-[#FFD426] gleam-shadow disabled:opacity-60 sm:w-auto"
      >
        {submitting ? 'Sending Message...' : 'Send Enquiry'}
      </button>
    </form>
  );
}
