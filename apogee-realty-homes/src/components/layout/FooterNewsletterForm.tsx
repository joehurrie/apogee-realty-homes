'use client';

import { useState, type FormEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { isValidEmail } from '@/lib/validation';

export function FooterNewsletterForm() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim();

    if (!trimmed || !isValidEmail(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }

    setError(null);
    setSubmitted(true);
    setEmail('');
  };

  if (submitted) {
    return (
      <div
        role="status"
        className="mt-6 flex items-center gap-2.5 rounded-2xl border border-[#F5C400]/50 bg-white/10 px-4 py-3 text-xs font-medium text-white"
      >
        <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F5C400]" aria-hidden="true" />
        <span>Thank you for subscribing to Apogee Realty Homes updates.</span>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-6 max-w-md">
      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
        <label htmlFor="footer-newsletter-email" className="sr-only">
          Subscribe to our newsletter
        </label>
        <input
          id="footer-newsletter-email"
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (error) setError(null);
          }}
          placeholder="Subscribe to our newsletter"
          aria-invalid={Boolean(error)}
          className="w-full flex-1 rounded-full border border-white/25 bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-white/60 transition-colors focus:border-[#F5C400] focus:bg-white/15 focus:outline-none"
        />
        <button
          type="submit"
          className="btn-white inline-flex shrink-0 items-center justify-center rounded-full px-5 py-2.5 font-display text-[11px] font-semibold uppercase tracking-[0.14em]"
        >
          Submit
        </button>
      </div>
      {error ? (
        <p role="alert" className="mt-2 text-xs text-[#F5C400]">
          {error}
        </p>
      ) : null}
    </form>
  );
}
