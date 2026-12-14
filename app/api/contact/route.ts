import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';

// Email config
const FROM_ADDRESS = 'Drishyam Media <contact@drishyammedia.com>';
const NOTIFY_INBOX = 'abhisheknagarinbox@gmail.com';
const CAL_LINK = 'https://cal.com/drishyam/discovery-call';
const WHATSAPP_DISPLAY = '+1 (813) 965-7606';
const WHATSAPP_LINK = 'https://wa.me/18139657606';

// Field limits (keep in sync with app/contact/ContactForm.tsx)
const MAX_NAME = 80;
const MAX_EMAIL = 254;
const MAX_MESSAGE = 3000;
const MAX_GREETING_NAME = 40;
// Optional "Book this" pop-up fields (keep in sync with components/pricing/BookPopup.tsx)
const MAX_PHONE = 40;
const MAX_PACKAGE = 120;
const MAX_DATE = 40;
const MAX_LOCATION = 120;

// Simple in-memory rate limiter: max 5 requests per IP per 10 minutes
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT = 5;
const RATE_WINDOW_MS = 10 * 60 * 1000;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  if (entry.count >= RATE_LIMIT) return true;
  entry.count += 1;
  return false;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const CONTROL_CHARS = /[\u0000-\u001F\u007F]/;

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/** First name for the confirmation greeting: letters, spaces, - ' . only; max 40 chars. */
function greetingName(firstName: string): string {
  return firstName
    .replace(/[^\p{L}\p{M} '.-]/gu, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, MAX_GREETING_NAME)
    .trim();
}

function str(value: unknown): string | null {
  return typeof value === 'string' ? value.trim() : null;
}

function bad(error: string) {
  return NextResponse.json({ error }, { status: 400 });
}

/** Cloudflare Turnstile check. Skipped (with a warning) until TURNSTILE_SECRET_KEY is set. */
async function verifyTurnstile(token: string | null, ip: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) {
    console.warn('TURNSTILE_SECRET_KEY not set: bot check skipped.');
    return true;
  }
  if (!token || token.length > 2048) return false;
  try {
    const form = new URLSearchParams({ secret, response: token });
    if (ip !== 'unknown') form.set('remoteip', ip);
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      body: form,
    });
    const data = (await res.json()) as { success?: boolean };
    return data.success === true;
  } catch (err) {
    console.error('Turnstile verification error:', err);
    return false;
  }
}

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get('x-forwarded-for')?.split(',')[0].trim() ?? 'unknown';

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { error: 'Too many requests. Please try again later.' },
      { status: 429 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return bad('Invalid JSON body.');
  }
  if (!body || typeof body !== 'object') return bad('Invalid JSON body.');

  // Honeypot check — bots fill this hidden field, humans don't
  if (body.honeypot) {
    return NextResponse.json({ success: true }); // silently discard
  }

  const firstName = str(body.firstName);
  const lastName = str(body.lastName);
  const email = str(body.email);
  const message = str(body.message);

  // Validation
  if (!firstName || !lastName || !email || !message) {
    return bad('All fields are required.');
  }
  if (firstName.length > MAX_NAME || lastName.length > MAX_NAME) {
    return bad(`Names must be ${MAX_NAME} characters or fewer.`);
  }
  if (email.length > MAX_EMAIL) {
    return bad(`Email must be ${MAX_EMAIL} characters or fewer.`);
  }
  if (message.length > MAX_MESSAGE) {
    return bad(`Message must be ${MAX_MESSAGE} characters or fewer.`);
  }
  if (CONTROL_CHARS.test(firstName) || CONTROL_CHARS.test(lastName) || CONTROL_CHARS.test(email)) {
    return bad('Please remove special characters from your name and email.');
  }
  if (!EMAIL_REGEX.test(email)) {
    return bad('Please provide a valid email address.');
  }

  // Optional fields from the pricing "Book this" pop-up. Missing or empty = not given.
  const optional = {
    phone: { value: str(body.phone) ?? '', max: MAX_PHONE, label: 'Phone' },
    pkg: { value: str(body.package) ?? '', max: MAX_PACKAGE, label: 'Package' },
    date: { value: str(body.date) ?? '', max: MAX_DATE, label: 'Date' },
    location: { value: str(body.location) ?? '', max: MAX_LOCATION, label: 'Location' },
  };
  for (const f of Object.values(optional)) {
    if (f.value.length > f.max) return bad(`${f.label} must be ${f.max} characters or fewer.`);
    if (CONTROL_CHARS.test(f.value)) return bad(`Please remove special characters from ${f.label.toLowerCase()}.`);
  }
  const extraRows = Object.values(optional).filter((f) => f.value);
  const isBooking = Boolean(optional.pkg.value);

  if (!(await verifyTurnstile(str(body['cf-turnstile-response']), ip))) {
    return bad('Bot check failed. Please refresh the page and try again.');
  }

  const resend = new Resend(process.env.RESEND_API_KEY);

  const fullName = `${firstName} ${lastName}`;

  // 1) Lead notification to us — critical. All visitor text is escaped.
  const notifyHtml = `
    <div style="font-family:sans-serif;max-width:600px;margin:0 auto;padding:24px;border:1px solid #e5e7eb;border-radius:8px;">
      <h2 style="margin-top:0;color:#1f2937;">${isBooking ? 'New Booking Request (pricing page)' : 'New Contact Form Message'}</h2>
      <table style="width:100%;border-collapse:collapse;">
        <tr>
          <td style="padding:8px 0;color:#6b7280;width:80px;vertical-align:top;">Name</td>
          <td style="padding:8px 0;color:#111827;font-weight:600;">${escapeHtml(fullName)}</td>
        </tr>
        <tr>
          <td style="padding:8px 0;color:#6b7280;vertical-align:top;">Email</td>
          <td style="padding:8px 0;"><a href="mailto:${escapeHtml(encodeURIComponent(email))}" style="color:#7c3aed;">${escapeHtml(email)}</a></td>
        </tr>${extraRows
          .map(
            (f) => `
        <tr>
          <td style="padding:8px 0;color:#6b7280;vertical-align:top;">${f.label}</td>
          <td style="padding:8px 0;color:#111827;">${escapeHtml(f.value)}</td>
        </tr>`
          )
          .join('')}
      </table>
      <hr style="border:none;border-top:1px solid #e5e7eb;margin:16px 0;" />
      <p style="color:#6b7280;margin:0 0 8px;">Message</p>
      <p style="color:#111827;white-space:pre-wrap;margin:0;">${escapeHtml(message)}</p>
    </div>
  `;

  try {
    const { error } = await resend.emails.send({
      from: FROM_ADDRESS,
      to: NOTIFY_INBOX,
      replyTo: email,
      subject: isBooking ? 'New Booking Request' : 'New Contact Form Message',
      html: notifyHtml,
      text: [
        'You have received a new message from your contact form.',
        '',
        `Name:    ${fullName}`,
        `Email:   ${email}`,
        ...extraRows.map((f) => `${(f.label + ':').padEnd(9)}${f.value}`),
        '',
        'Message:',
        message,
      ].join('\n'),
    });
    if (error) throw error;
  } catch (err) {
    console.error('Lead notification email error:', err);
    return NextResponse.json(
      { error: 'Failed to send message. Please try again later.' },
      { status: 500 }
    );
  }

  // 2) Confirmation to the visitor — fixed text only (plus a cleaned first name),
  //    so the form can't be used to send arbitrary content. Best-effort.
  const name = greetingName(firstName);
  const heading = name
    ? `Thanks, ${escapeHtml(name)} — we got your message 🎬`
    : 'Thanks — we got your message 🎬';

  const confirmHtml = `
    <div style="font-family:sans-serif;max-width:600px;margin:0 auto;padding:32px 24px;border:1px solid #e5e7eb;border-radius:8px;">
      <h2 style="margin-top:0;color:#1f2937;">${heading}</h2>
      <p style="color:#374151;line-height:1.6;">Our team at <strong>Drishyam Media</strong> will get back to you within 12 hours. In the meantime, here are faster ways to reach us:</p>
      <p style="margin:24px 0;">
        <a href="${CAL_LINK}" style="display:inline-block;background:#7c3aed;color:#fff;text-decoration:none;font-weight:600;padding:12px 22px;border-radius:8px;">Book a free strategy call →</a>
      </p>
      <p style="color:#374151;line-height:1.6;">Prefer to chat? Message us on WhatsApp at <a href="${WHATSAPP_LINK}" style="color:#25d366;font-weight:600;">${WHATSAPP_DISPLAY}</a>.</p>
      <p style="color:#9ca3af;font-size:12px;margin-top:24px;">— Drishyam Media · drishyammedia.com</p>
    </div>
  `;

  try {
    await resend.emails.send({
      from: FROM_ADDRESS,
      to: email,
      subject: 'Thanks — we got your message | Drishyam Media',
      html: confirmHtml,
      text: [
        name ? `Thanks, ${name} — we got your message.` : 'Thanks — we got your message.',
        '',
        'Our team at Drishyam Media will get back to you within 12 hours.',
        `Book a free strategy call: ${CAL_LINK}`,
        `WhatsApp: ${WHATSAPP_DISPLAY} (${WHATSAPP_LINK})`,
        '',
        '— Drishyam Media · drishyammedia.com',
      ].join('\n'),
    });
  } catch (err) {
    console.error('Confirmation email failed (non-fatal):', err);
  }

  return NextResponse.json({ success: true });
}
