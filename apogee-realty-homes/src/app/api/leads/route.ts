import { NextResponse } from 'next/server';
import { createClientLead, isDatabaseConfigured } from '@/lib/db';
import {
  isTodayOrFutureDate,
  isValidEmail,
  normalizeKenyanPhone,
} from '@/lib/validation';
import type { CreateLeadInput, LeadSource } from '@/types/property';

const ALLOWED_SOURCES: LeadSource[] = [
  'chat_agent',
  'viewing_form',
  'management_form',
  'consultation_form',
  'contact_form',
];

export async function POST(request: Request) {
  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      {
        error:
          'Database connection is not configured. Please message us on WhatsApp at +254 721 426 508.',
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

  const source = String(body.source ?? '') as LeadSource;
  if (!ALLOWED_SOURCES.includes(source)) {
    return NextResponse.json({ error: 'Invalid lead source.' }, { status: 400 });
  }

  const fullName = String(body.fullName ?? '').trim();
  if (!fullName) {
    return NextResponse.json({ error: 'Full name is required.' }, { status: 400 });
  }

  const normalizedPhone = normalizeKenyanPhone(String(body.phone ?? ''));
  if (!normalizedPhone) {
    return NextResponse.json(
      {
        error:
          'A valid Kenyan phone number (+254..., 07..., or 01...) is required.',
      },
      { status: 400 }
    );
  }

  const emailRaw = body.email ? String(body.email).trim() : '';
  if (source === 'viewing_form' && !emailRaw) {
    return NextResponse.json(
      { error: 'Email address is required for viewing bookings.' },
      { status: 400 }
    );
  }
  if (emailRaw && !isValidEmail(emailRaw)) {
    return NextResponse.json(
      { error: 'Please provide a valid email address.' },
      { status: 400 }
    );
  }

  const intent = String(body.intent ?? '').trim();
  if (!intent) {
    return NextResponse.json({ error: 'Enquiry intent is required.' }, { status: 400 });
  }

  const preferredDate = body.preferredDate ? String(body.preferredDate).trim() : null;
  if (source === 'viewing_form') {
    if (!preferredDate || !isTodayOrFutureDate(preferredDate)) {
      return NextResponse.json(
        { error: 'Preferred viewing date must be today or a future date.' },
        { status: 400 }
      );
    }
  } else if (preferredDate && !isTodayOrFutureDate(preferredDate)) {
    return NextResponse.json(
      { error: 'Preferred date cannot be in the past.' },
      { status: 400 }
    );
  }

  const unitCountRaw = body.unitCount;
  let unitCount: number | null = null;
  if (unitCountRaw !== undefined && unitCountRaw !== null && unitCountRaw !== '') {
    const parsed = Number(unitCountRaw);
    if (!Number.isInteger(parsed) || parsed < 1) {
      return NextResponse.json(
        { error: 'Unit count must be a positive whole number.' },
        { status: 400 }
      );
    }
    unitCount = parsed;
  }

  const payload: CreateLeadInput = {
    sessionId: body.sessionId ? String(body.sessionId) : null,
    propertyId: body.propertyId ? String(body.propertyId) : null,
    source,
    fullName,
    phone: normalizedPhone,
    email: emailRaw || null,
    intent,
    preferredLocation: body.preferredLocation
      ? String(body.preferredLocation).trim()
      : null,
    budgetRange: body.budgetRange ? String(body.budgetRange).trim() : null,
    timeline: body.timeline ? String(body.timeline).trim() : null,
    preferredDate,
    preferredTime: body.preferredTime ? String(body.preferredTime).trim() : null,
    viewingMode: body.viewingMode ? String(body.viewingMode).trim() : null,
    unitCount,
    occupancyStatus: body.occupancyStatus
      ? String(body.occupancyStatus).trim()
      : null,
    notes: body.notes ? String(body.notes).trim() : null,
  };

  try {
    const created = await createClientLead(payload);
    return NextResponse.json({ lead: created }, { status: 201 });
  } catch (error) {
    console.error('Failed to save client lead:', error);
    return NextResponse.json(
      { error: 'Unable to save your enquiry right now. Please try again.' },
      { status: 500 }
    );
  }
}
