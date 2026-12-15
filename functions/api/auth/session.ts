import { clearSessionCookie, readSessionFromRequest, type AuthEnv } from './_session';

export const onRequestGet = async (context: { request: Request; env: AuthEnv }) => {
  const secret = context.env.AUTH_SESSION_SECRET || 'gmat-focus-default-session-key';
  const user = await readSessionFromRequest(context.request, secret);
  let savedState: unknown = null;
  if (user && context.env.GMAT_SYNC) {
    const raw = await context.env.GMAT_SYNC.get(`user:${user.sub}`);
    if (raw) {
      try {
        savedState = JSON.parse(raw);
      } catch {
        savedState = null;
      }
    }
  }
  return new Response(JSON.stringify({ user, savedState }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' }
  });
};

export const onRequestDelete = async () => {
  return new Response(JSON.stringify({ ok: true }), {
    status: 200,
    headers: {
      'Content-Type': 'application/json',
      'Set-Cookie': clearSessionCookie()
    }
  });
};
