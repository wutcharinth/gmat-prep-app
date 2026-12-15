interface KVNamespace {
  get(key: string, opts?: { type?: 'text' | 'arrayBuffer' }): Promise<string | ArrayBuffer | null>;
  getWithMetadata<M = Record<string, unknown>>(
    key: string,
    opts?: { type?: 'text' | 'arrayBuffer' }
  ): Promise<{ value: string | ArrayBuffer | null; metadata: M | null }>;
  put(
    key: string,
    value: string | ArrayBuffer,
    opts?: { metadata?: Record<string, unknown>; expirationTtl?: number }
  ): Promise<void>;
  delete(key: string): Promise<void>;
  list(opts?: { prefix?: string }): Promise<{ keys: { name: string; metadata?: Record<string, unknown> }[] }>;
}

interface Env {
  GMAT_SYNC?: KVNamespace;
}

interface AudioMeta {
  filename: string;
  contentType: string;
  sizeBytes: number;
  uploadedAt: number;
  sourceLabel: string;
}

const PREFIX = 'nlm_audio:';
const MAX_BYTES = 23 * 1024 * 1024; // 23 MB safe margin under Cloudflare KV 25 MiB limit (fits 10-25+ min NotebookLM .m4a/.mp3)

function cleanLessonId(raw: string | null): string {
  return (raw || '').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64);
}

// GET /api/lesson-audio?list=1 -> list all lessons that have uploaded NotebookLM audio
// GET /api/lesson-audio?lessonId=qr-number-properties -> stream stored audio binary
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
    const items = listed.keys.map((k) => ({
      lessonId: k.name.slice(PREFIX.length),
      ...(k.metadata || {})
    }));
    return new Response(JSON.stringify({ items }), {
      status: 200,
      headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }
    });
  }

  const lessonId = cleanLessonId(url.searchParams.get('lessonId'));
  if (!lessonId) {
    return new Response(JSON.stringify({ error: 'lessonId is required' }), { status: 400 });
  }

  const res = await env.GMAT_SYNC.getWithMetadata<AudioMeta>(`${PREFIX}${lessonId}`, {
    type: 'arrayBuffer'
  });

  if (!res.value || !(res.value instanceof ArrayBuffer)) {
    return new Response(JSON.stringify({ error: 'No uploaded audio for this lesson' }), {
      status: 404,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  const contentType = res.metadata?.contentType || 'audio/mpeg';
  return new Response(res.value, {
    status: 200,
    headers: {
      'Content-Type': contentType,
      'Accept-Ranges': 'bytes',
      'Cache-Control': 'public, max-age=3600',
      'X-Audio-Filename': encodeURIComponent(res.metadata?.filename || `${lessonId}.mp3`),
      'X-Audio-Source': res.metadata?.sourceLabel || 'NotebookLM'
    }
  });
};

// POST /api/lesson-audio?lessonId=... (raw audio body or multipart/form-data)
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
  let filename = url.searchParams.get('filename') || 'notebooklm-audio.mp3';
  let contentType = request.headers.get('Content-Type') || 'audio/mpeg';
  let buffer: ArrayBuffer;

  if (contentType.includes('multipart/form-data')) {
    const form = await request.formData();
    const file = form.get('file');
    const formLessonId = form.get('lessonId');
    if (typeof formLessonId === 'string' && formLessonId) {
      lessonId = cleanLessonId(formLessonId);
    }
    if (!(file instanceof File)) {
      return new Response(JSON.stringify({ error: 'Audio file is required' }), { status: 400 });
    }
    filename = file.name || filename;
    contentType = file.type || (filename.endsWith('.wav') ? 'audio/wav' : filename.endsWith('.m4a') || filename.endsWith('.mp4') ? 'audio/mp4' : 'audio/mpeg');
    buffer = await file.arrayBuffer();
  } else {
    buffer = await request.arrayBuffer();
  }

  if (!lessonId) {
    return new Response(JSON.stringify({ error: 'lessonId is required' }), { status: 400 });
  }
  if (buffer.byteLength === 0) {
    return new Response(JSON.stringify({ error: 'Empty audio file' }), { status: 400 });
  }
  if (buffer.byteLength > MAX_BYTES) {
    return new Response(
      JSON.stringify({ error: 'Audio file exceeds 18 MB limit. Please upload an MP3/M4A/WAV under 18 MB.' }),
      { status: 413, headers: { 'Content-Type': 'application/json' } }
    );
  }

  const metadata: AudioMeta = {
    filename: filename.slice(0, 120),
    contentType,
    sizeBytes: buffer.byteLength,
    uploadedAt: Date.now(),
    sourceLabel: 'NotebookLM Audio'
  };

  await env.GMAT_SYNC.put(`${PREFIX}${lessonId}`, buffer, { metadata });

  return new Response(
    JSON.stringify({
      ok: true,
      lessonId,
      audioUrl: `/api/lesson-audio?lessonId=${encodeURIComponent(lessonId)}&v=${metadata.uploadedAt}`,
      metadata
    }),
    {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    }
  );
};

// DELETE /api/lesson-audio?lessonId=...
export const onRequestDelete = async (context: { request: Request; env: Env }) => {
  const { request, env } = context;
  if (!env.GMAT_SYNC) {
    return new Response(JSON.stringify({ error: 'Cloud storage not configured' }), { status: 503 });
  }
  const url = new URL(request.url);
  const lessonId = cleanLessonId(url.searchParams.get('lessonId'));
  if (!lessonId) {
    return new Response(JSON.stringify({ error: 'lessonId is required' }), { status: 400 });
  }
  await env.GMAT_SYNC.delete(`${PREFIX}${lessonId}`);
  return new Response(JSON.stringify({ ok: true, lessonId }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' }
  });
};
