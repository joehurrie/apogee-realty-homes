import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/admin-auth';
import {
  deleteProperty,
  isDatabaseConfigured,
  updateProperty,
} from '@/lib/db';
import { assertMediaSeo } from '@/lib/media-seo';
import type { UpdatePropertyInput } from '@/types/property';

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function PATCH(request: Request, context: RouteContext) {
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

  const { id } = await context.params;
  let body: UpdatePropertyInput;
  try {
    body = (await request.json()) as UpdatePropertyInput;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 });
  }

  try {
    if (body.media !== undefined) {
      if (body.media.length === 0) {
        return NextResponse.json(
          { error: 'A listing must retain at least one SEO-tagged media item.' },
          { status: 400 }
        );
      }
      for (const item of body.media) {
        assertMediaSeo(item);
      }
    }

    const updated = await updateProperty(id, body);
    if (!updated) {
      return NextResponse.json({ error: 'Property not found.' }, { status: 404 });
    }

    revalidatePath('/');
    revalidatePath('/properties');
    revalidatePath(`/properties/${updated.slug}`);
    revalidatePath('/sitemap.xml');

    return NextResponse.json({ property: updated });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Unable to update listing.';
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function DELETE(_request: Request, context: RouteContext) {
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

  const { id } = await context.params;
  try {
    const deleted = await deleteProperty(id);
    if (!deleted) {
      return NextResponse.json({ error: 'Property not found.' }, { status: 404 });
    }

    revalidatePath('/');
    revalidatePath('/properties');
    revalidatePath('/sitemap.xml');

    return NextResponse.json({ deleted: true });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Unable to delete listing.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
