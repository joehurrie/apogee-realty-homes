import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/admin-auth';
import {
  ensureDatabaseSchema,
  isDatabaseConfigured,
  seedInitialProperties,
} from '@/lib/db';

export async function POST() {
  const authorized = await isAdminAuthenticated();
  if (!authorized) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
  }

  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: 'DATABASE_URL is not configured in environment variables.' },
      { status: 503 }
    );
  }

  try {
    await ensureDatabaseSchema();
    const seeded = await seedInitialProperties();

    revalidatePath('/');
    revalidatePath('/properties');
    revalidatePath('/sitemap.xml');

    return NextResponse.json({ initialized: true, seeded });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Database initialization failed.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
