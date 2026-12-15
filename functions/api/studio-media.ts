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

type StudioType = 'video' | 'infographic' | 'quiz' | 'flashcards' | 'mindmap' | 'slides';

interface StudioMeta {
  type: StudioType;
  key: string;
  title: string;
  filename: string;
  contentType: string;
  sizeBytes: number;
  chunkCount: number;
  chunkSize: number;
  uploadedAt: number;
}

const VALID_TYPES = new Set<StudioType>(['video', 'infographic', 'quiz', 'flashcards', 'mindmap', 'slides']);
const META_PREFIX = 'nlm_studio:';
const CHUNK_PREFIX = 'nlm_studio_chunk:';
const MAX_SINGLE_CHUNK = 18 * 1024 * 1024;
const ONE_YEAR = 60 * 60 * 24 * 365;

function cleanId(raw: string | null): string {
  return (raw || '').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64);
}

function inferMime(type: StudioType, filename: string, rawType?: string | null): string {
  const ct = (rawType || '').split(';')[0].trim().toLowerCase();
  if (ct && (ct.startsWith('video/') || ct.startsWith('image/') || ct === 'application/json' || ct === 'application/pdf')) {
    return ct;
  }
  const lower = filename.toLowerCase();
  if (type === 'video' || lower.endsWith('.mp4')) return 'video/mp4';
  if (lower.endsWith('.webm')) return 'video/webm';
  if (type === 'infographic' || lower.endsWith('.png')) return 'image/png';
  if (lower.endsWith('.jpg') || lower.endsWith('.jpeg')) return 'image/jpeg';
  if (type === 'slides' || lower.endsWith('.pdf')) return 'application/pdf';
  return 'application/json; charset=utf-8';
}

// GET /api/studio-media?list=1 -> list all uploaded NotebookLM Studio items (video, quiz, flashcards, infographic, mindmap, slides)
// GET /api/studio-media?type=video&key=master-overview -> stream item (with chunked HTTP 206 byte-range support for MP4 videos!)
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
    const listed = await env.GMAT_SYNC.list({ prefix: META_PREFIX });
    const items = listed.keys.map((k) => {
      const rest = k.name.slice(META_PREFIX.length);
      const colonIdx = rest.indexOf(':');
      const fallbackType = (colonIdx > 0 ? rest.slice(0, colonIdx) : 'quiz') as StudioType;
      const fallbackKey = colonIdx > 0 ? rest.slice(colonIdx + 1) : rest;
      const meta = (k.metadata || {}) as Partial<StudioMeta>;
      return {
        type: meta.type || fallbackType,
        key: meta.key || fallbackKey,
        title: meta.title || fallbackKey,
        filename: meta.filename || `${fallbackKey}`,
        contentType: inferMime(meta.type || fallbackType, meta.filename || '', meta.contentType),
        sizeBytes: meta.sizeBytes || 0,
        chunkCount: meta.chunkCount || 1,
        uploadedAt: meta.uploadedAt || 0
      };
    });
    return new Response(JSON.stringify({ items }), {
      status: 200,
      headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }
    });
  }

  const type = cleanId(url.searchParams.get('type')) as StudioType;
  const key = cleanId(url.searchParams.get('key'));
  if (!VALID_TYPES.has(type) || !key) {
    return new Response(JSON.stringify({ error: 'Valid type and key are required' }), { status: 400 });
  }

  const metaRes = await env.GMAT_SYNC.getWithMetadata<StudioMeta>(`${META_PREFIX}${type}:${key}`, {
    type: 'arrayBuffer'
  });
  if (!metaRes.metadata && !metaRes.value) {
    return new Response(JSON.stringify({ error: 'Studio item not found' }), {
      status: 404,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  const meta = metaRes.metadata;
  const filename = meta?.filename || `${key}`;
  const contentType = inferMime(type, filename, meta?.contentType);
  const chunkCount = meta?.chunkCount || 1;
  const chunkSize = meta?.chunkSize || 0;
  const totalBytes = meta?.sizeBytes || (metaRes.value instanceof ArrayBuffer ? metaRes.value.byteLength : 0);

  const baseHeaders: Record<string, string> = {
    'Content-Type': contentType,
    'Accept-Ranges': 'bytes',
    'Cache-Control': 'public, max-age=3600',
    'X-Studio-Filename': encodeURIComponent(filename)
  };

  // Single-key storage (JSON, PNG, small MP4)
  if (chunkCount <= 1 && metaRes.value instanceof ArrayBuffer && metaRes.value.byteLength > 0) {
    const buf = metaRes.value;
    const rangeHeader = request.headers.get('Range');
    if (rangeHeader && rangeHeader.startsWith('bytes=')) {
      const m = rangeHeader.match(/bytes=(\d*)-(\d*)/);
      if (m) {
        let start = m[1] ? parseInt(m[1], 10) : 0;
        let end = m[2] ? parseInt(m[2], 10) : buf.byteLength - 1;
        if (!m[1] && m[2]) {
          start = Math.max(0, buf.byteLength - parseInt(m[2], 10));
          end = buf.byteLength - 1;
        }
        if (start >= buf.byteLength || start > end) {
          return new Response(null, { status: 416, headers: { ...baseHeaders, 'Content-Range': `bytes */${buf.byteLength}` } });
        }
        end = Math.min(end, buf.byteLength - 1);
        const slice = buf.slice(start, end + 1);
        return new Response(slice, {
          status: 206,
          headers: {
            ...baseHeaders,
            'Content-Range': `bytes ${start}-${end}/${buf.byteLength}`,
            'Content-Length': String(slice.byteLength)
          }
        });
      }
    }
    return new Response(buf, {
      status: 200,
      headers: { ...baseHeaders, 'Content-Length': String(buf.byteLength) }
    });
  }

  // Multi-chunk storage (large MP4 Video Overviews > 18 MB) with exact HTTP 206 byte-range slicing!
  const rangeHeader = request.headers.get('Range');
  let start = 0;
  let end = totalBytes - 1;
  let isPartial = false;

  if (rangeHeader && rangeHeader.startsWith('bytes=')) {
    const m = rangeHeader.match(/bytes=(\d*)-(\d*)/);
    if (m) {
      isPartial = true;
      start = m[1] ? parseInt(m[1], 10) : 0;
      end = m[2] ? parseInt(m[2], 10) : totalBytes - 1;
      if (!m[1] && m[2]) {
        start = Math.max(0, totalBytes - parseInt(m[2], 10));
        end = totalBytes - 1;
      }
      if (start >= totalBytes || start > end) {
        return new Response(null, { status: 416, headers: { ...baseHeaders, 'Content-Range': `bytes */${totalBytes}` } });
      }
      // Cap single range response at 8 MB to stay comfortably under Worker memory limits while streaming smoothly
      end = Math.min(end, totalBytes - 1, start + 8 * 1024 * 1024 - 1);
    }
  } else if (totalBytes > 16 * 1024 * 1024) {
    // Serve initial 8 MB partial response if a player omits Range on a huge file
    isPartial = true;
    end = Math.min(totalBytes - 1, 8 * 1024 * 1024 - 1);
  }

  const firstChunk = Math.floor(start / chunkSize);
  const lastChunk = Math.floor(end / chunkSize);
  const outLen = end - start + 1;
  const out = new Uint8Array(outLen);
  let writeOffset = 0;

  for (let ci = firstChunk; ci <= lastChunk; ci++) {
    const chunkBuf = await env.GMAT_SYNC.get(`${CHUNK_PREFIX}${type}:${key}:${ci}`, { type: 'arrayBuffer' });
    if (!(chunkBuf instanceof ArrayBuffer)) {
      return new Response(JSON.stringify({ error: `Missing video chunk ${ci}` }), { status: 500 });
    }
    const chunkGlobalStart = ci * chunkSize;
    const sliceStart = Math.max(0, start - chunkGlobalStart);
    const sliceEnd = Math.min(chunkBuf.byteLength, end - chunkGlobalStart + 1);
    const view = new Uint8Array(chunkBuf, sliceStart, sliceEnd - sliceStart);
    out.set(view, writeOffset);
    writeOffset += view.byteLength;
  }

  return new Response(out.buffer, {
    status: isPartial ? 206 : 200,
    headers: {
      ...baseHeaders,
      ...(isPartial ? { 'Content-Range': `bytes ${start}-${end}/${totalBytes}` } : {}),
      'Content-Length': String(out.byteLength)
    }
  });
};

// POST /api/studio-media?type=...&key=...&title=...&filename=...
// Supports single-shot upload (<=18 MB) OR chunked upload (?chunkIndex=0&totalChunks=4&totalSize=...&chunkSize=...)
export const onRequestPost = async (context: { request: Request; env: Env }) => {
  const { request, env } = context;
  if (!env.GMAT_SYNC) {
    return new Response(JSON.stringify({ error: 'Cloud storage not configured' }), {
      status: 503,
      headers: { 'Content-Type': 'application/json' }
    });
  }

  const url = new URL(request.url);
  const type = cleanId(url.searchParams.get('type')) as StudioType;
  const key = cleanId(url.searchParams.get('key'));
  const title = (url.searchParams.get('title') || key).slice(0, 140);
  let filename = (url.searchParams.get('filename') || `${key}`).slice(0, 140);
  const chunkIndexParam = url.searchParams.get('chunkIndex');
  const totalChunksParam = url.searchParams.get('totalChunks');

  if (!VALID_TYPES.has(type) || !key) {
    return new Response(JSON.stringify({ error: 'Valid type and key are required' }), { status: 400 });
  }

  let rawType = request.headers.get('Content-Type') || '';
  let buffer: ArrayBuffer;

  if (rawType.includes('multipart/form-data')) {
    const form = await request.formData();
    const file = form.get('file');
    if (!(file instanceof File)) {
      return new Response(JSON.stringify({ error: 'file is required' }), { status: 400 });
    }
    filename = file.name || filename;
    rawType = file.type;
    buffer = await file.arrayBuffer();
  } else {
    buffer = await request.arrayBuffer();
  }

  if (!buffer || buffer.byteLength === 0) {
    return new Response(JSON.stringify({ error: 'Empty payload' }), { status: 400 });
  }
  if (buffer.byteLength > MAX_SINGLE_CHUNK) {
    return new Response(JSON.stringify({ error: 'Single chunk exceeds 18 MB; use chunkIndex/totalChunks' }), { status: 413 });
  }

  const contentType = inferMime(type, filename, rawType);

  // Chunked upload mode (for large MP4 Video Overviews)
  if (chunkIndexParam !== null && totalChunksParam !== null) {
    const chunkIndex = parseInt(chunkIndexParam, 10);
    const totalChunks = parseInt(totalChunksParam, 10);
    const totalSize = parseInt(url.searchParams.get('totalSize') || String(buffer.byteLength), 10);
    const chunkSize = parseInt(url.searchParams.get('chunkSize') || String(buffer.byteLength), 10);

    await env.GMAT_SYNC.put(`${CHUNK_PREFIX}${type}:${key}:${chunkIndex}`, buffer, {
      expirationTtl: ONE_YEAR
    });

    // Write manifest metadata on the final chunk
    if (chunkIndex === totalChunks - 1) {
      const meta: StudioMeta = {
        type,
        key,
        title,
        filename,
        contentType,
        sizeBytes: totalSize,
        chunkCount: totalChunks,
        chunkSize,
        uploadedAt: Date.now()
      };
      await env.GMAT_SYNC.put(`${META_PREFIX}${type}:${key}`, JSON.stringify(meta), {
        metadata: meta as unknown as Record<string, unknown>,
        expirationTtl: ONE_YEAR
      });
    }

    return new Response(
      JSON.stringify({ ok: true, type, key, chunkIndex, totalChunks, finalized: chunkIndex === totalChunks - 1 }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  }

  // Single-shot upload (JSON Quiz/Flashcards/MindMap, PNG Infographic, or MP4 <= 18 MB)
  const meta: StudioMeta = {
    type,
    key,
    title,
    filename,
    contentType,
    sizeBytes: buffer.byteLength,
    chunkCount: 1,
    chunkSize: buffer.byteLength,
    uploadedAt: Date.now()
  };

  await env.GMAT_SYNC.put(`${META_PREFIX}${type}:${key}`, buffer, {
    metadata: meta as unknown as Record<string, unknown>,
    expirationTtl: ONE_YEAR
  });

  return new Response(
    JSON.stringify({
      ok: true,
      type,
      key,
      mediaUrl: `/api/studio-media?type=${encodeURIComponent(type)}&key=${encodeURIComponent(key)}&v=${meta.uploadedAt}`,
      metadata: meta
    }),
    { status: 200, headers: { 'Content-Type': 'application/json' } }
  );
};

// DELETE /api/studio-media?type=...&key=...
export const onRequestDelete = async (context: { request: Request; env: Env }) => {
  const { request, env } = context;
  if (!env.GMAT_SYNC) {
    return new Response(JSON.stringify({ error: 'Cloud storage not configured' }), { status: 503 });
  }
  const url = new URL(request.url);
  const type = cleanId(url.searchParams.get('type')) as StudioType;
  const key = cleanId(url.searchParams.get('key'));
  if (!VALID_TYPES.has(type) || !key) {
    return new Response(JSON.stringify({ error: 'Valid type and key are required' }), { status: 400 });
  }
  const existing = await env.GMAT_SYNC.getWithMetadata<StudioMeta>(`${META_PREFIX}${type}:${key}`, { type: 'text' });
  const chunks = existing.metadata?.chunkCount || 0;
  for (let i = 0; i < chunks; i++) {
    await env.GMAT_SYNC.delete(`${CHUNK_PREFIX}${type}:${key}:${i}`);
  }
  await env.GMAT_SYNC.delete(`${META_PREFIX}${type}:${key}`);
  return new Response(JSON.stringify({ ok: true, deleted: `${type}:${key}` }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' }
  });
};
