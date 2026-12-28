import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/admin-auth';
import {
  createProperty,
  getMediaStorageBudgetStatus,
  getProperties,
  isDatabaseConfigured,
} from '@/lib/db';
import { assertMediaSeo } from '@/lib/media-seo';
import type { CreatePropertyInput } from '@/types/property';

export async function GET() {
  const authorized = await isAdminAuthenticated();
  if (!authorized) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
  }

  const [properties, storageBudget] = await Promise.all([
    getProperties({ sortBy: 'newest' }),
    getMediaStorageBudgetStatus(),
  ]);

  return NextResponse.json({
    properties,
    storageBudget,
    databaseConfigured: isDatabaseConfigured(),
  });
}

export async function POST(request: Request) {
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

  let body: CreatePropertyInput;
  try {
    body = (await request.json()) as CreatePropertyInput;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 });
  }

  if (
    !body.title?.trim() ||
    !body.slug?.trim() ||
    !body.location?.trim() ||
    !body.areaLabel?.trim() ||
    !body.overview?.trim() ||
    !body.surroundings?.trim() ||
    !Number.isFinite(Number(body.priceKes)) ||
    Number(body.priceKes) <= 0
  ) {
    return NextResponse.json(
      { error: 'Please complete all required listing fields and a valid KES price.' },
      { status: 400 }
    );
  }

  if (!Array.isArray(body.media) || body.media.length === 0) {
    return NextResponse.json(
      { error: 'At least one SEO-tagged image or video asset is required.' },
      { status: 400 }
    );
  }

  try {
    for (const mediaItem of body.media) {
      assertMediaSeo(mediaItem);
    }

    const created = await createProperty({
      ...body,
      slug: body.slug.trim().toLowerCase(),
      title: body.title.trim(),
      priceKes: Number(body.priceKes),
      bathrooms: Number(body.bathrooms ?? 0),
      parkingSpaces: Number(body.parkingSpaces ?? 0),
    });

    revalidatePath('/');
    revalidatePath('/properties');
    revalidatePath(`/properties/${created.slug}`);
    revalidatePath('/sitemap.xml');

    return NextResponse.json({ property: created }, { status: 201 });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Unable to create listing.';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
