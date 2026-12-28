import { Suspense } from 'react';
import type { Metadata } from 'next';
import { connection } from 'next/server';
import { AdminDashboard, AdminLoginForm } from '@/components/admin';
import { isAdminAuthConfigured, isAdminAuthenticated } from '@/lib/admin-auth';
import {
  getClientLeads,
  getMediaStorageBudgetStatus,
  getProperties,
  isDatabaseConfigured,
} from '@/lib/db';

export const metadata: Metadata = {
  title: {
    absolute: 'Admin Portal | Apogee Realty Homes',
  },
  robots: {
    index: false,
    follow: false,
  },
};

async function AdminContent() {
  await connection();
  const authConfigured = isAdminAuthConfigured();
  const authenticated = await isAdminAuthenticated();

  if (!authenticated) {
    return <AdminLoginForm authConfigured={authConfigured} />;
  }

  const dbConfigured = isDatabaseConfigured();
  const [properties, storageBudget, leads] = await Promise.all([
    getProperties({ sortBy: 'newest' }),
    getMediaStorageBudgetStatus(),
    dbConfigured ? getClientLeads() : Promise.resolve([]),
  ]);

  return (
    <AdminDashboard
      initialProperties={properties}
      initialLeads={leads}
      initialStorageBudget={storageBudget}
      databaseConfigured={dbConfigured}
    />
  );
}

export default function AdminPage() {
  return (
    <Suspense
      fallback={
        <div
          className="flex min-h-screen items-center justify-center bg-[#F9F8F6] text-xs font-display uppercase tracking-[0.2em] text-zinc-500"
          aria-busy="true"
        >
          Loading Admin Portal...
        </div>
      }
    >
      <AdminContent />
    </Suspense>
  );
}
