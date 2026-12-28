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
        className="mb-1.5 block font-display text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8A5E00]"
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
  'w-full border-0 border-b border-zinc-200 bg-transparent px-0 py-2.5 text-sm text-[#141619] placeholder:text-zinc-400 transition-colors focus:border-b-2 focus:border-[#F5C400] focus:outline-none aria-[invalid=true]:border-red-700';

export function buildDescribedBy(id: string, error?: string, hint?: string) {
  if (error) return `${id}-error`;
  if (hint) return `${id}-hint`;
  return undefined;
}
