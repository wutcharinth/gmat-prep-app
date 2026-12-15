interface KVNamespace {
  get(key: string): Promise<string | null>;
  put(key: string, value: string, opts?: { expirationTtl?: number }): Promise<void>;
  delete(key: string): Promise<void>;
  list(opts?: { prefix?: string }): Promise<{ keys: { name: string }[] }>;
}

interface Env {
  GMAT_SYNC?: KVNamespace;
}

const PREFIX = 'nlm_transcript:';

function cleanLessonId(raw: string | null): string {
  return (raw || '').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64);
}

// GET /api/lesson-transcript?list=1 -> list lesson IDs that have synced NotebookLM transcripts
// GET /api/lesson-transcript?lessonId=... -> return synced timestamped transcript JSON
export const onRequestGet = async (context: { request: Request; env: Env }) => {
  const { request, env } = context;
  if (!env.GMAT_SYNC) {
    return new Response(JSON.stringify({ error: 'Cloud storage not configured' }), {
      status: 503,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  const url = new URL(request.url);
  if (url.searchParams.get('list') === '1') {
    const listed = await env.GMAT_SYNC.list({ prefix: PREFIX });
    return new Response(
      JSON.stringify({ lessonIds: listed.keys.map((k) => k.name.slice(PREFIX.length)) }),
      { status: 200, headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } }
    );
  }

  const lessonId = cleanLessonId(url.searchParams.get('lessonId'));
  if (!lessonId) {
    return new Response(JSON.stringify({ error: 'lessonId is required' }), { status: 400 });
  }

  const raw = await env.GMAT_SYNC.get(`${PREFIX}${lessonId}`);
  if (!raw) {
    return new Response(JSON.stringify({ found: false }), {
      status: 404,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  return new Response(raw, {
    status: 200,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'public, max-age=600' }
  });
};

// POST /api/lesson-transcript?lessonId=... -> store synced NotebookLM timestamped transcript JSON
export const onRequestPost = async (context: { request: Request; env: Env }) => {
  const { request, env } = context;
  if (!env.GMAT_SYNC) {
    return new Response(JSON.stringify({ error: 'Cloud storage not configured' }), {
      status: 503,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  const url = new URL(request.url);
  let lessonId = cleanLessonId(url.searchParams.get('lessonId'));
  let body: {
    lessonId?: string;
    totalDurationSec?: number;
    turns?: { speaker: string; startSec: number; endSec: number; chapter?: string; keyTakeaway?: string; text: string }[];
  };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return new Response(JSON.stringify({ error: 'Invalid JSON body' }), { status: 400 });
  }

  if (!lessonId && body.lessonId) lessonId = cleanLessonId(body.lessonId);
  if (!lessonId || !Array.isArray(body.turns) || body.turns.length === 0) {
    return new Response(JSON.stringify({ error: 'lessonId and non-empty turns array are required' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  const payload = JSON.stringify({
    lessonId,
    totalDurationSec: body.totalDurationSec || 0,
    turns: body.turns,
    updatedAt: Date.now()
  });

  await env.GMAT_SYNC.put(`${PREFIX}${lessonId}`, payload, {
    expirationTtl: 60 * 60 * 24 * 365
  });

  return new Response(JSON.stringify({ ok: true, lessonId, turnCount: body.turns.length }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' }
  });
};
