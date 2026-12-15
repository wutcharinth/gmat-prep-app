interface KVNamespace {
  get(key: string): Promise<string | null>;
  put(key: string, value: string): Promise<void>;
}

interface Env {
  GMAT_SYNC?: KVNamespace;
}

export const onRequestGet = async (context: { request: Request; env: Env }) => {
  const url = new URL(context.request.url);
  const code = (url.searchParams.get('code') ?? '').trim().toUpperCase();
  if (!code || !context.env.GMAT_SYNC) {
    return new Response(JSON.stringify({ state: null }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  }
  const raw = await context.env.GMAT_SYNC.get(`sync:${code}`);
  return new Response(JSON.stringify({ state: raw ? JSON.parse(raw) : null }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' }
  });
};

export const onRequestPut = async (context: { request: Request; env: Env }) => {
  const url = new URL(context.request.url);
  const code = (url.searchParams.get('code') ?? '').trim().toUpperCase();
  if (!code) {
    return new Response(JSON.stringify({ ok: false, error: 'Missing sync code' }), { status: 400 });
  }
  const raw = await context.request.text();
  if (context.env.GMAT_SYNC) {
    await context.env.GMAT_SYNC.put(`sync:${code}`, raw);
  }
  return new Response(JSON.stringify({ ok: true, syncedAt: Date.now() }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' }
  });
};
