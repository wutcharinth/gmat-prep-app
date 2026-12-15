import { createSessionCookie, hashPin, type AuthEnv, type AuthUser } from './_session';

export const onRequestPost = async (context: { request: Request; env: AuthEnv }) => {
  const { request, env } = context;
  const secret = env.AUTH_SESSION_SECRET || 'gmat-focus-default-session-key';

  let body: { email?: string; pin?: string };
  try {
    body = (await request.json()) as { email?: string; pin?: string };
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid JSON' }), { status: 400 });
  }

  const email = (body.email ?? '').trim().toLowerCase();
  const pin = (body.pin ?? '').trim();

  if (!email || !email.includes('@')) {
    return new Response(JSON.stringify({ error: 'Please enter a valid Gmail / email address.' }), { status: 400 });
  }
  if (!/^\d{4,6}$/.test(pin)) {
    return new Response(JSON.stringify({ error: 'PIN must be 4 to 6 digits.' }), { status: 400 });
  }

  const pinHash = await hashPin(email, pin, secret);
  const accountKey = `acct:${email}`;

  if (env.GMAT_SYNC) {
    const existingRaw = await env.GMAT_SYNC.get(accountKey);
    if (existingRaw) {
      const existing = JSON.parse(existingRaw) as { pinHash: string };
      if (existing.pinHash !== pinHash) {
        return new Response(JSON.stringify({ error: 'Incorrect PIN for this email. Please try again.' }), {
          status: 401,
          headers: { 'Content-Type': 'application/json' }
        });
      }
    } else {
      await env.GMAT_SYNC.put(accountKey, JSON.stringify({ email, pinHash, createdAt: Date.now() }));
    }
  }

  const user: AuthUser = {
    sub: `email:${email}`,
    email,
    name: email.split('@')[0],
    provider: 'gmail_pin'
  };

  const cookie = await createSessionCookie(user, secret);
  let savedState: unknown = null;
  if (env.GMAT_SYNC) {
    const raw = await env.GMAT_SYNC.get(`user:${user.sub}`);
    if (raw) {
      try {
        savedState = JSON.parse(raw);
      } catch {
        savedState = null;
      }
    }
  }

  return new Response(JSON.stringify({ ok: true, user, savedState }), {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
      'Set-Cookie': cookie
    }
  });
};
