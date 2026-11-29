import { NextResponse } from 'next/server';
import { deliver, hashIp, clientIp, type Enquiry } from '@/lib/enquiries';
import { formMessages } from '@/lib/site';

/**
 * Contact endpoint.
 *
 * Validates, drops bots on a honeypot, then hands the enquiry to lib/enquiries
 * which writes it to Supabase and emails it via Resend. Both sinks are optional
 * — with neither configured the enquiry is logged and this still returns 200,
 * so the form works on a preview deploy before any account exists.
 */

const MAX = { name: 120, company: 160, email: 180, phone: 40, type: 60, location: 120, message: 4000 };

function str(v: unknown, max: number): string {
  return typeof v === 'string' ? v.trim().slice(0, max) : '';
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;

  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  }

  // Honeypot: a filled hidden field is a bot. Return 200 so it learns nothing.
  if (str(body.company_website, 200)) {
    return NextResponse.json({ ok: true });
  }

  const enquiry: Enquiry = {
    name:    str(body.name, MAX.name),
    company: str(body.company, MAX.company),
    email:   str(body.email, MAX.email),
    phone:   str(body.phone, MAX.phone),
    type:    str(body.type, MAX.type),
    location: str(body.location, MAX.location),
    message: str(body.message, MAX.message),
  };

  // Consent is a required field in V6; the browser enforces it, and so does this.
  const consented = body.consent === 'on' || body.consent === true;
  if (!enquiry.type || !enquiry.name || !enquiry.email || !enquiry.message || !consented) {
    return NextResponse.json({ error: formMessages.missing }, { status: 400 });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(enquiry.email)) {
    return NextResponse.json({ error: 'That email address does not look right.' }, { status: 400 });
  }

  try {
    const result = await deliver(enquiry, {
      userAgent: req.headers.get('user-agent'),
      ipHash: hashIp(clientIp(req)),
    });

    // Supabase is the system of record. If it is configured but rejected the
    // write, and email did not get through either, the enquiry only exists in
    // a log line — tell the sender to reach us another way rather than letting
    // them believe it landed.
    const supabaseConfigured =
      Boolean(process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY);
    const emailConfigured =
      Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_TO);

    if ((supabaseConfigured || emailConfigured) && !result.stored && !result.emailed) {
      return NextResponse.json(
        { error: formMessages.error },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true, ...result });
  } catch (err) {
    console.error('[contact] unexpected failure', err);
    return NextResponse.json(
      { error: formMessages.error },
      { status: 502 },
    );
  }
}
