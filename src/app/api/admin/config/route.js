import { NextResponse } from 'next/server';
import { DEFAULT_SITE_CONFIG } from '@/data/defaultSiteConfig';
import { isAdminAuthenticated } from '@/lib/adminAuth';
import { readSiteConfig, writeSiteConfig } from '@/lib/siteConfigStore';

export async function GET() {
  const config = await readSiteConfig();
  return NextResponse.json(
    { ok: true, config },
    { headers: { 'Cache-Control': 'no-store, max-age=0' } }
  );
}

export async function PUT(request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  const rawText = await request.text();
  if (rawText.length > 200_000) {
    return NextResponse.json({ ok: false, error: 'Config payload too large.' }, { status: 413 });
  }

  let body;
  try {
    body = JSON.parse(rawText);
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON payload.' }, { status: 400 });
  }

  const saved = await writeSiteConfig(body?.config ?? body);
  return NextResponse.json({ ok: true, config: saved });
}

export async function POST(request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
  }

  let body;
  try {
    body = await request.json();
  } catch {
    body = {};
  }

  if (body?.action === 'reset') {
    const saved = await writeSiteConfig(DEFAULT_SITE_CONFIG);
    return NextResponse.json({ ok: true, config: saved });
  }

  return NextResponse.json({ ok: false, error: 'Unsupported action.' }, { status: 400 });
}
