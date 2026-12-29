import { NextResponse } from 'next/server';

const PREFIX_BY_TYPE = {
  student: 'STU',
  host: 'HST',
  agency: 'AGN',
  school: 'SCH',
  contact: 'MSG',
};

const MAX_PAYLOAD_BYTES = 16_384;
const MAX_FIELDS = 30;
const MAX_VALUE_LEN = 600;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 10;

// Linear-time email validation (zero regex backtracking — OWASP ASVS / Sonar S5852)
function isValidEmail(value) {
  if (typeof value !== 'string' || value.length < 5 || value.length > 254) return false;
  if (/\s/.test(value)) return false;
  const atIndex = value.indexOf('@');
  if (atIndex <= 0 || atIndex !== value.lastIndexOf('@')) return false;
  const domain = value.slice(atIndex + 1);
  const dotIndex = domain.lastIndexOf('.');
  return dotIndex > 0 && dotIndex < domain.length - 2 && !domain.includes('..');
}

// In-memory sliding-window rate limiter per IP (OWASP ASVS V11.1.4)
const rateBuckets = new Map();

function isRateLimited(ip) {
  const now = Date.now();
  const timestamps = (rateBuckets.get(ip) || []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (timestamps.length >= RATE_MAX_REQUESTS) {
    rateBuckets.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  rateBuckets.set(ip, timestamps);
  return false;
}

function sanitizeValue(val) {
  if (typeof val === 'boolean' || typeof val === 'number') return val;
  return String(val ?? '')
    .replace(/[\u0000-\u001F\u007F<>]/g, '')
    .trim()
    .slice(0, MAX_VALUE_LEN);
}

export async function POST(request) {
  const headers = { 'Cache-Control': 'no-store' };

  try {
    const ip =
      request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      request.headers.get('x-real-ip') ||
      'unknown';

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { ok: false, error: 'Too many requests. Please wait a few minutes and try again.' },
        { status: 429, headers: { ...headers, 'Retry-After': '600' } }
      );
    }

    const rawText = await request.text();
    if (rawText.length > MAX_PAYLOAD_BYTES) {
      return NextResponse.json(
        { ok: false, error: 'Payload too large.' },
        { status: 413, headers }
      );
    }

    let body;
    try {
      body = JSON.parse(rawText);
    } catch {
      return NextResponse.json(
        { ok: false, error: 'Invalid JSON body.' },
        { status: 400, headers }
      );
    }

    const formType = String(body?.formType || 'student');
    if (!Object.prototype.hasOwnProperty.call(PREFIX_BY_TYPE, formType)) {
      return NextResponse.json(
        { ok: false, error: 'Unsupported registration type.' },
        { status: 400, headers }
      );
    }

    const rawFields = body?.fields || body?.data || {};
    if (typeof rawFields !== 'object' || Array.isArray(rawFields)) {
      return NextResponse.json(
        { ok: false, error: 'Invalid form fields.' },
        { status: 400, headers }
      );
    }

    // Honeypot anti-spam trap (silently accept bots without forwarding)
    if (rawFields._hp || rawFields.website) {
      return NextResponse.json(
        {
          ok: true,
          referenceId: `IH-${PREFIX_BY_TYPE[formType]}-OK`,
          forwarded: false,
          message: 'Application received successfully.',
        },
        { headers }
      );
    }

    const entries = Object.entries(rawFields).slice(0, MAX_FIELDS);
    const fields = {};
    for (const [k, v] of entries) {
      const safeKey = String(k).replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 48);
      if (safeKey) fields[safeKey] = sanitizeValue(v);
    }

    const email = String(fields.email || '').toLowerCase();
    if (!isValidEmail(email)) {
      return NextResponse.json(
        { ok: false, error: 'Please enter a valid email address.' },
        { status: 400, headers }
      );
    }

    const prefix = PREFIX_BY_TYPE[formType];
    const referenceId = `IH-${prefix}-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    const payload = {
      referenceId,
      formType,
      submittedAt: new Date().toISOString(),
      source: 'ihomestay.ca',
      fields,
    };

    const hubEndpoint = process.env.IHOMEHUB_API_URL;
    let forwarded = false;
    if (hubEndpoint && /^https:\/\//i.test(hubEndpoint)) {
      try {
        const res = await fetch(hubEndpoint, {
          method: 'POST',
          signal: AbortSignal.timeout(8000),
          headers: {
            'Content-Type': 'application/json',
            ...(process.env.IHOMEHUB_API_KEY
              ? { Authorization: `Bearer ${process.env.IHOMEHUB_API_KEY}` }
              : {}),
          },
          body: JSON.stringify(payload),
        });
        forwarded = res.ok;
      } catch (err) {
        console.error('[iHomeHub API forward error]', err?.message || err);
      }
    }

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        forwarded,
        message: 'Application received successfully. Our Toronto team will follow up shortly.',
      },
      { headers }
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Unable to process request. Please try again.' },
      { status: 500, headers }
    );
  }
}
