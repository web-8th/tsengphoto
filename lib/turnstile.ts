/**
 * Checks a Cloudflare Turnstile token. Passes when the keys aren't set, so the form
 * keeps working until NEXT_PUBLIC_TURNSTILE_SITE_KEY and TURNSTILE_SECRET_KEY exist.
 */
export async function verifyTurnstile(token: string | undefined, req: Request) {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret || !process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY) return true;

  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    body: new URLSearchParams({
      secret,
      response: token ?? '',
      remoteip: req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? '',
    }),
  }).catch(() => null);
  const result = await res?.json().catch(() => null);
  return result?.success === true;
}
