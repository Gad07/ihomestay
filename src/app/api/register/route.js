import { NextResponse } from 'next/server';

const PREFIX_BY_TYPE = {
  student: 'STU',
  host: 'HST',
  agency: 'AGN',
  school: 'SCH',
  contact: 'MSG',
};

export async function POST(request) {
  try {
    const body = await request.json();
    const { formType = 'student', fields = {} } = body || {};

    if (!fields.email || !String(fields.email).includes('@')) {
      return NextResponse.json(
        { ok: false, error: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    const prefix = PREFIX_BY_TYPE[formType] || 'IHM';
    const referenceId = `IH-${prefix}-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    const payload = {
      referenceId,
      formType,
      submittedAt: new Date().toISOString(),
      source: 'ihomestay.ca',
      fields,
    };

    // Optional live forwarding to iHomeHub API when configured in .env.local
    const hubEndpoint = process.env.IHOMEHUB_API_URL;
    let forwarded = false;
    if (hubEndpoint) {
      try {
        const res = await fetch(hubEndpoint, {
          method: 'POST',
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
        console.error('[iHomeHub API forward error]', err);
      }
    }

    return NextResponse.json({
      ok: true,
      referenceId,
      forwarded,
      message: 'Application received successfully. Our Toronto team will follow up shortly.',
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: 'Unable to process request. Please try again.' },
      { status: 500 }
    );
  }
}
