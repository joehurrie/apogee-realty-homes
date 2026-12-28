import { NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/admin-auth';
import { getClientLeads, isDatabaseConfigured } from '@/lib/db';
import type { LeadSource } from '@/types/property';

const VALID_SOURCES: LeadSource[] = [
  'chat_agent',
  'viewing_form',
  'management_form',
  'consultation_form',
  'contact_form',
];

export async function GET(request: Request) {
  const authorized = await isAdminAuthenticated();
  if (!authorized) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
  }

  if (!isDatabaseConfigured()) {
    return NextResponse.json({ leads: [], databaseConfigured: false });
  }

  const { searchParams } = new URL(request.url);
  const sourceParam = searchParams.get('source') as LeadSource | null;
  const source =
    sourceParam && VALID_SOURCES.includes(sourceParam) ? sourceParam : undefined;

  try {
    const leads = await getClientLeads(source);
    return NextResponse.json({ leads, databaseConfigured: true });
  } catch (error) {
    console.error('Failed to fetch client leads:', error);
    return NextResponse.json(
      { error: 'Failed to load incoming leads.' },
      { status: 500 }
    );
  }
}
