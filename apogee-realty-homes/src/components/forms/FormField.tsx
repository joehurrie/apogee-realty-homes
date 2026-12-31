'use client';

import type { ReactNode } from 'react';

export interface FormFieldProps {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: ReactNode;
}

export function FormField({
  id,
  label,
  required = false,
  error,
  hint,
  children,
}: FormFieldProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2b304e]"
      >
        {label}
        {required ? (
          <span className="ml-1 text-red-700" aria-hidden="true">
            *
          </span>
        ) : null}
      </label>

      {children}

      {hint && !error ? (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-zinc-500">
          {hint}
        </p>
      ) : null}

      {error ? (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-xs text-red-700">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export const FORM_INPUT_CLASS =
  'w-full rounded-xl border border-[#2b304e]/15 bg-white px-4 py-3 text-sm text-[#2b304e] placeholder:text-[#2b304e]/45 transition-all duration-200 focus:border-[#2b304e] focus:ring-2 focus:ring-[#F5C400]/45 focus:outline-none aria-[invalid=true]:border-red-700';

export function buildDescribedBy(id: string, error?: string, hint?: string) {
  if (error) return `${id}-error`;
  if (hint) return `${id}-hint`;
  return undefined;
}
