import { NextResponse } from 'next/server';
import {
  ADMIN_SESSION_COOKIE_NAME,
  createAdminSessionToken,
  getAdminCookieOptions,
  isAdminAuthConfigured,
  verifyAdminPassword,
} from '@/lib/admin-auth';

export async function POST(request: Request) {
  if (!isAdminAuthConfigured()) {
    return NextResponse.json(
      {
        error:
          'ADMIN_PASSWORD is not configured on the server. Set ADMIN_PASSWORD in your environment before signing in.',
      },
      { status: 503 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = (await request.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 });
  }

  const password = String(body.password ?? '');
  if (!verifyAdminPassword(password)) {
    return NextResponse.json({ error: 'Invalid admin password.' }, { status: 401 });
  }

  const token = createAdminSessionToken();
  const response = NextResponse.json({ authenticated: true });
  response.cookies.set(ADMIN_SESSION_COOKIE_NAME, token, getAdminCookieOptions());
  return response;
}
