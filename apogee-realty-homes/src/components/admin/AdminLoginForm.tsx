'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Lock } from 'lucide-react';

export interface AdminLoginFormProps {
  authConfigured: boolean;
}

export function AdminLoginForm({ authConfigured }: AdminLoginFormProps) {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const response = await fetch('/api/admin/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });

      const data = (await response.json()) as { error?: string };
      if (!response.ok) {
        setError(data.error || 'Authentication failed.');
        return;
      }

      router.refresh();
    } catch {
      setError('Unable to reach authentication endpoint.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F9F8F6] px-5 py-12 text-[#0a0a0a]">
      <div className="w-full max-w-md border border-zinc-200 bg-white p-8 sm:p-10">
        <div className="flex items-center gap-2 font-display text-[11px] uppercase tracking-[0.25em] text-zinc-500">
          <Lock className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Internal Management Portal</span>
        </div>

        <h1 className="mt-4 font-serif text-3xl font-light tracking-tight text-[#0a0a0a]">
          Apogee Realty Homes Admin
        </h1>
        <p className="mt-2 text-sm font-light text-zinc-600">
          Sign in to manage verified listings, media SEO records, and client leads.
        </p>

        {!authConfigured && (
          <div
            role="alert"
            className="mt-6 border border-amber-700/30 bg-amber-50 p-4 text-xs leading-relaxed text-amber-950"
          >
            <strong>Setup required:</strong> Configure <code>ADMIN_PASSWORD</code> in
            your environment variables (e.g., <code>.env.local</code>) to enable admin
            access.
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="mt-6 border border-red-800/30 bg-red-50 p-3.5 text-xs text-red-900"
          >
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <div>
            <label
              htmlFor="admin-password"
              className="mb-2 block font-display text-[11px] font-medium uppercase tracking-[0.18em] text-zinc-700"
            >
              Admin Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              disabled={!authConfigured}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter admin password"
              className="w-full border border-zinc-300 bg-[#F9F8F6] px-3.5 py-2.5 text-sm text-[#0a0a0a] focus:border-[#0a0a0a] focus:outline-none disabled:opacity-50"
            />
          </div>

          <button
            type="submit"
            disabled={submitting || !authConfigured || !password}
            className="inline-flex w-full items-center justify-center bg-[#0a0a0a] px-6 py-3.5 font-display text-xs font-medium uppercase tracking-[0.2em] text-white transition-colors hover:bg-zinc-800 disabled:opacity-50"
          >
            {submitting ? 'Verifying...' : 'Sign In'}
          </button>
        </form>

        <div className="mt-6 border-t border-zinc-200 pt-5 text-center">
          <Link
            href="/"
            className="font-display text-[11px] uppercase tracking-[0.18em] text-zinc-500 hover:text-[#0a0a0a]"
          >
            Return to Public Website
          </Link>
        </div>
      </div>
    </div>
  );
}
