import { readSessionFromRequest, type AuthEnv } from './auth/_session';

export const onRequestGet = async (context: { request: Request; env: AuthEnv }) => {
  const { request, env } = context;
  const secret = env.AUTH_SESSION_SECRET || 'gmat-focus-default-session-key';
  const session = await readSessionFromRequest(request, secret);

  const url = new URL(request.url);
  const code = (url.searchParams.get('code') ?? '').trim().toUpperCase();

  const kvKey = session ? `user:${session.sub}` : code ? `sync:${code}` : null;
  if (!kvKey || !env.GMAT_SYNC) {
    return new Response(JSON.stringify({ state: null }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  const raw = await env.GMAT_SYNC.get(kvKey);
  return new Response(JSON.stringify({ state: raw ? JSON.parse(raw) : null, keyType: session ? 'user' : 'code' }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' }
  });
};

export const onRequestPut = async (context: { request: Request; env: AuthEnv }) => {
  const { request, env } = context;
  const secret = env.AUTH_SESSION_SECRET || 'gmat-focus-default-session-key';
  const session = await readSessionFromRequest(request, secret);

  const url = new URL(request.url);
  const code = (url.searchParams.get('code') ?? '').trim().toUpperCase();
  const kvKey = session ? `user:${session.sub}` : code ? `sync:${code}` : null;

  if (!kvKey) {
    return new Response(JSON.stringify({ ok: false, error: 'Missing session or sync code' }), { status: 400 });
  }

  const raw = await request.text();
  if (env.GMAT_SYNC) {
    await env.GMAT_SYNC.put(kvKey, raw);
  }
  return new Response(
    JSON.stringify({ ok: true, syncedAt: Date.now(), keyType: session ? 'user' : 'code' }),
    {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    }
  );
};
