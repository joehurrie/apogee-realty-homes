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
    <div className="flex min-h-screen items-center justify-center bg-[#F5F6F8] px-5 py-12 text-[#2b304e]">
      <div className="w-full max-w-md overflow-hidden rounded-3xl border border-[#2b304e]/12 bg-white shadow-[0_24px_60px_-24px_rgba(43,48,78,0.18)]">
        <div className="h-1.5 w-full bg-[#F5C400]" aria-hidden="true" />

        <div className="p-8 sm:p-10">
          <div className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo-transparent.png"
              alt="Apogee Realty Homes"
              className="h-10 w-auto object-contain"
            />
            <div>
              <p className="flex items-center gap-1.5 font-display text-[10px] font-bold uppercase tracking-[0.2em] text-[#2b304e]/70">
                <Lock className="h-3 w-3 text-[#F5C400]" aria-hidden="true" />
                <span>Admin Portal</span>
              </p>
              <h1 className="font-heading text-lg font-bold tracking-tight text-[#2b304e]">
                Apogee Realty Homes
              </h1>
            </div>
          </div>

          <p className="mt-5 text-sm leading-relaxed text-zinc-600">
            Sign in to manage verified listings, media assets, and client enquiries.
          </p>

          {!authConfigured && (
            <div
              role="alert"
              className="mt-6 rounded-2xl border border-[#F5C400]/60 bg-[#FEF8DB] p-4 text-xs leading-relaxed text-[#2b304e]"
            >
              <strong>Setup required:</strong> Configure <code>ADMIN_PASSWORD</code> in
              your environment variables (e.g., <code>.env.local</code>) to enable admin
              access.
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="mt-6 rounded-2xl border border-red-800/30 bg-red-50 p-3.5 text-xs text-red-900"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div>
              <label
                htmlFor="admin-password"
                className="mb-2 block font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2b304e]"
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
                className="w-full rounded-xl border border-[#2b304e]/15 bg-[#F5F6F8] px-4 py-3 text-sm text-[#2b304e] placeholder:text-[#2b304e]/45 transition-all focus:border-[#2b304e] focus:bg-white focus:ring-2 focus:ring-[#F5C400]/45 focus:outline-none disabled:opacity-50"
              />
            </div>

            <button
              type="submit"
              disabled={submitting || !authConfigured || !password}
              className="btn-yellow inline-flex w-full items-center justify-center rounded-full px-6 py-3.5 font-display text-xs font-bold uppercase tracking-[0.18em] disabled:opacity-50"
            >
              {submitting ? 'Verifying...' : 'Sign In'}
            </button>
          </form>

          <div className="mt-7 border-t border-zinc-200/80 pt-5 text-center">
            <Link
              href="/"
              className="font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-[#2b304e]/70 transition-colors hover:text-[#2b304e]"
            >
              Return to Public Website
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
