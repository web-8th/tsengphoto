import * as z from 'zod';

import { canSendEmail, getRemainingCooldown, markEmailSent } from '@/lib/rateLimit';

export enum SERVICES {
  GENERAL_INQUIRIES = 'General Inquiries',
  EVENTS = 'Events',
  PHOTOSHOOT = 'Photoshoot',
}

export const contactSchema = z.object({
  firstName: z
    .string()
    .min(1, 'First name is required.')
    .max(100, 'First name is too long.'),
  lastName: z
    .string()
    .min(1, 'Last name is required.')
    .max(100, 'Last name is too long.'),
  email: z.email('Invalid email format.'),
  phone: z.string().max(40, 'Phone number is too long.').optional(),
  services: z.array(z.nativeEnum(SERVICES)).min(1, 'Please select at least one service.'),
  preferredDate: z.date().optional(),
  message: z.string().max(5000, 'Message is too long.').optional(),
  /** Honeypot. Hidden from real users; bots that fill it get dropped server-side. */
  website: z.string().optional(),
});

export type ContactFormValues = z.infer<typeof contactSchema>;

export async function sendContactForm(
  values: ContactFormValues,
  skipRateLimit?: boolean,
  formElapsedMs?: number,
  turnstileToken?: string | null
): Promise<void> {
  if (!skipRateLimit && !canSendEmail()) {
    const minutes = Math.ceil(getRemainingCooldown() / 1000 / 60);
    throw new Error(
      `Please wait ${minutes} minute${minutes > 1 ? 's' : ''} before sending another message.`
    );
  }

  const formattedValues = {
    ...values,
    preferredDate: values.preferredDate?.toISOString(),
    formElapsedMs,
    turnstileToken: turnstileToken ?? undefined,
  };

  const res = await fetch('/api/v1/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formattedValues),
  });

  if (!res.ok) {
    const { error } = await res.json();
    throw new Error(error ?? 'Failed to send message');
  }

  if (!skipRateLimit) markEmailSent();
}
