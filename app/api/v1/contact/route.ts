// app/api/contact/route.ts

import { buildConfirmationHtml, buildEmailHtml } from '@/lib/email';
import { Logger } from '@/lib/logger';
import { checkSpam, sendSpamNotification } from '@/lib/spam';
import { verifyTurnstile } from '@/lib/turnstile';
import { contactSchema } from '@/services/contact.service';
import { Resend } from 'resend';
import { z } from 'zod';

// The form checks the same things, but bots post here directly
const requestSchema = contactSchema.extend({
  preferredDate: z.iso.datetime().optional(),
  turnstileToken: z.string().max(4096).optional(),
});

export async function POST(req: Request) {
  const resend = new Resend(process.env.RESEND_API_KEY || '');
  const TO_EMAIL = process.env.NEXT_PUBLIC_RESEND_EMAIL_TO || 'mail@rinm.dev';
  const FROM_EMAIL = process.env.NEXT_PUBLIC_RESEND_EMAIL_FROM || 'mail@rinm.dev';
  const body = await req.json().catch(() => null);
  const {
    firstName,
    lastName,
    email,
    phone,
    services,
    preferredDate,
    message,
    website,
    formElapsedMs,
  } = body ?? {};

  // Runs before any email goes out. Spam gets the same success response a real
  // customer would, so senders can't tell they were filtered.
  const spam = checkSpam({ website, formElapsedMs });
  if (spam.isSpam) {
    Logger.warn('Contact form submission dropped as spam:', {
      reason: spam.reason,
      email,
      name: `${firstName} ${lastName}`,
      message: String(message ?? '').slice(0, 300),
    });
    await sendSpamNotification(resend, {
      from: FROM_EMAIL,
      siteName: 'Tseng Photography',
      reason: spam.reason ?? 'unknown',
      fields: {
        Name: `${firstName} ${lastName}`,
        Email: email,
        Phone: phone,
        Services: services,
        'Preferred date': preferredDate,
        'Honeypot (website)': website,
        'Elapsed ms': formElapsedMs ?? 'missing',
        Message: message,
      },
    });
    return Response.json({ success: true }, { status: 200 });
  }

  const parsed = requestSchema.safeParse(body);
  if (!parsed.success) {
    return Response.json({ success: false, error: 'Invalid request' }, { status: 400 });
  }
  const values = parsed.data;

  if (!(await verifyTurnstile(values.turnstileToken, req))) {
    return Response.json(
      { success: false, error: 'Verification failed. Please try again.' },
      { status: 403 }
    );
  }

  try {
    await Promise.all([
      resend.emails.send({
        from: `Tseng Photography <${FROM_EMAIL}>`,
        to: TO_EMAIL,
        replyTo: values.email,
        subject: `New inquiry from ${values.firstName} ${values.lastName}`,
        html: buildEmailHtml(values),
      }),
      resend.emails.send({
        from: `Tseng Photography <${FROM_EMAIL}>`,
        to: values.email,
        subject: 'We received your message',
        html: buildConfirmationHtml(values),
      }),
    ]);
  } catch (error) {
    Logger.error('Error sending email:', error);
    return Response.json(
      { success: false, error: 'Failed to send email' },
      { status: 500 }
    );
  }

  return Response.json({ success: true }, { status: 200 });
}
