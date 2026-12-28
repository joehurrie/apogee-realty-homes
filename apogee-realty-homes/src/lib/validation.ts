/**
 * Validates and normalizes Kenyan mobile/WhatsApp numbers to +254XXXXXXXXX.
 * Accepts: +2547XXXXXXXX, +2541XXXXXXXX, 2547XXXXXXXX, 07XXXXXXXX, 01XXXXXXXX.
 */
export function normalizeKenyanPhone(raw: string): string | null {
  const cleaned = raw.replace(/[\s()-]/g, '').trim();
  if (!cleaned) return null;

  if (/^\+254[17]\d{8}$/.test(cleaned)) {
    return cleaned;
  }
  if (/^254[17]\d{8}$/.test(cleaned)) {
    return `+${cleaned}`;
  }
  if (/^0[17]\d{8}$/.test(cleaned)) {
    return `+254${cleaned.slice(1)}`;
  }

  return null;
}

export function isValidEmail(email: string): boolean {
  const trimmed = email.trim();
  if (!trimmed) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
}

/**
 * Returns today's date in YYYY-MM-DD format for East Africa Time (UTC+3).
 */
export function getTodayNairobiIsoDate(): string {
  const now = new Date();
  const nairobiMs = now.getTime() + 3 * 60 * 60 * 1000;
  return new Date(nairobiMs).toISOString().slice(0, 10);
}

/**
 * Ensures preferred viewing dates are today or in the future (YYYY-MM-DD).
 */
export function isTodayOrFutureDate(dateStr: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return false;
  const today = getTodayNairobiIsoDate();
  return dateStr >= today;
}
