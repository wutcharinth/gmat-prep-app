import { createSessionCookie, type AuthEnv, type AuthUser } from './_session';

export const onRequestPost = async (context: { request: Request; env: AuthEnv }) => {
  const { request, env } = context;
  const secret = env.AUTH_SESSION_SECRET || 'gmat-focus-default-session-key';

  let body: { credential?: string };
  try {
    body = (await request.json()) as { credential?: string };
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid JSON' }), { status: 400 });
  }

  const idToken = (body.credential ?? '').trim();
  if (!idToken) {
    return new Response(JSON.stringify({ error: 'Missing Google credential' }), { status: 400 });
  }

  // Verify the Google ID token directly with Google's tokeninfo endpoint
  const verifyResp = await fetch(
    `https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(idToken)}`
  );
  if (!verifyResp.ok) {
    return new Response(JSON.stringify({ error: 'Invalid Google ID token' }), { status: 401 });
  }

  const info = (await verifyResp.json()) as {
    sub?: string;
    email?: string;
    name?: string;
    picture?: string;
    aud?: string;
    email_verified?: string;
  };

  if (!info.sub || !info.email) {
    return new Response(JSON.stringify({ error: 'Incomplete Google profile' }), { status: 401 });
  }

  if (env.GOOGLE_CLIENT_ID && info.aud !== env.GOOGLE_CLIENT_ID.trim()) {
    return new Response(JSON.stringify({ error: 'Google token audience mismatch' }), { status: 401 });
  }

  const user: AuthUser = {
    sub: `google:${info.sub}`,
    email: info.email,
    name: info.name || info.email.split('@')[0],
    picture: info.picture,
    provider: 'google'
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
