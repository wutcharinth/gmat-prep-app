import archiveDurations from '../../shared/recorded-podcast-durations.json';
import { recordedAudioDuration } from '../../shared/recordedAudioDuration';

const archive: Record<string, { uploadedAt: number; sizeBytes: number; durationSeconds: number }> = archiveDurations;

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

import edited from '../../shared/ielts-audio-release.json';
import { serveMedia } from '../media';
function edition(id: string) {
  return Object.hasOwn(edited, id) ? edited[id as keyof typeof edited] : undefined;
}

interface Env {
  ASSETS: { fetch(req: Request): Promise<Response> };
  GMAT_SYNC?: KVNamespace;
}

interface AudioMeta {
  filename: string;
  contentType: string;
  sizeBytes: number;
  uploadedAt: number;
  sourceLabel: string;
  durationSeconds?: number;
}

const PREFIX = 'nlm_audio:';
const MAX_BYTES = 23 * 1024 * 1024; // 23 MB safe margin under Cloudflare KV 25 MiB limit (fits 10-25+ min NotebookLM .m4a/.mp3)

function cleanLessonId(raw: string | null): string {
  return (raw || '').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 64);
}

function inferAudioMimeType(filename: string, rawType?: string | null): string {
  const ct = (rawType || '').split(';')[0].trim().toLowerCase();
  if (ct && ct.startsWith('audio/')) return ct;
  const lower = filename.toLowerCase();
  if (lower.endsWith('.m4a') || lower.endsWith('.mp4')) return 'audio/mp4';
  if (lower.endsWith('.wav')) return 'audio/wav';
  if (lower.endsWith('.ogg') || lower.endsWith('.opus')) return 'audio/ogg';
  if (lower.endsWith('.webm')) return 'audio/webm';
  return 'audio/mpeg';
}

// GET /api/lesson-audio?list=1 -> list all lessons that have uploaded NotebookLM audio
// GET /api/lesson-audio?lessonId=master-overview -> stream audio binary with full HTTP 206 byte-range support (iOS Safari + scrubbing)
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
    const items = listed.keys.map((k) => {
      const meta = (k.metadata || {}) as Partial<AudioMeta>;
      const lessonId = k.name.slice(PREFIX.length);
      const filename = meta.filename || `${lessonId}.m4a`;
      const edit = edition(lessonId);
      if (edit) return { lessonId, filename: lessonId + '.m4a', contentType: 'audio/mp4',
        sourceLabel: 'Recorded episode', uploadedAt: edit.uploadedAt, sizeBytes: edit.bytes, durationSeconds: edit.duration };
      const measured = archive[lessonId];
      // The archive fills in older recordings only, never a replacement with different metadata.
      const durationSeconds = meta.durationSeconds ?? (
        measured && measured.uploadedAt === meta.uploadedAt && measured.sizeBytes === meta.sizeBytes
          ? measured.durationSeconds : undefined
      );
      return {
        lessonId,
        ...meta,
        sourceLabel: 'Recorded episode',
        durationSeconds,
        contentType: inferAudioMimeType(filename, meta.contentType)
      };
    });
    return new Response(JSON.stringify({ items }), {
      status: 200,
      headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }
    });
  }

  const lessonId = cleanLessonId(url.searchParams.get('lessonId'));
  if (!lessonId) {
    return new Response(JSON.stringify({ error: 'lessonId is required' }), { status: 400 });
  }

  const edit = edition(lessonId);
  const version = url.searchParams.get('v');
  if (edit && (!version || version === String(edit.uploadedAt))) {
    return serveMedia(request, env, lessonId, edit, 'audio/mp4');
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

  const filename = res.metadata?.filename || `${lessonId}.m4a`;
  const contentType = inferAudioMimeType(filename, res.metadata?.contentType);
  const totalBytes = res.value.byteLength;
  const rangeHeader = request.headers.get('Range');

  const baseHeaders: Record<string, string> = {
    'Content-Type': contentType,
    'Accept-Ranges': 'bytes',
    'Cache-Control': 'public, max-age=3600',
    'X-Audio-Filename': encodeURIComponent(filename),
    'X-Audio-Source': 'Recorded episode'
  };

  // Handle HTTP Range requests cleanly (required for iOS Safari .m4a playback and instant timeline seeking)
  if (rangeHeader && rangeHeader.startsWith('bytes=')) {
    const match = rangeHeader.match(/bytes=(\d*)-(\d*)/);
    if (match) {
      let start = match[1] ? parseInt(match[1], 10) : 0;
      let end = match[2] ? parseInt(match[2], 10) : totalBytes - 1;
      if (!match[1] && match[2]) {
        // Suffix range: bytes=-N
        const suffix = parseInt(match[2], 10);
        start = Math.max(0, totalBytes - suffix);
        end = totalBytes - 1;
      }
      if (start >= totalBytes || start > end) {
        return new Response(null, {
          status: 416,
          headers: { ...baseHeaders, 'Content-Range': `bytes */${totalBytes}` }
        });
      }
      end = Math.min(end, totalBytes - 1);
      const slice = res.value.slice(start, end + 1);
      return new Response(slice, {
        status: 206,
        headers: {
          ...baseHeaders,
          'Content-Range': `bytes ${start}-${end}/${totalBytes}`,
          'Content-Length': String(slice.byteLength)
        }
      });
    }
  }

  return new Response(res.value, {
    status: 200,
    headers: {
      ...baseHeaders,
      'Content-Length': String(totalBytes)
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
  let filename = url.searchParams.get('filename') || 'elofocus-audio.m4a';
  let rawContentType = request.headers.get('Content-Type') || '';
  let buffer: ArrayBuffer;

  if (rawContentType.includes('multipart/form-data')) {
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
    rawContentType = file.type;
    buffer = await file.arrayBuffer();
  } else {
    buffer = await request.arrayBuffer();
  }

  const contentType = inferAudioMimeType(filename, rawContentType);

  if (!lessonId) {
    return new Response(JSON.stringify({ error: 'lessonId is required' }), { status: 400 });
  }
  if (!buffer || buffer.byteLength < 32) {
    return new Response(JSON.stringify({ error: 'Empty audio file' }), { status: 400 });
  }
  if (buffer.byteLength > MAX_BYTES) {
    return new Response(
      JSON.stringify({ error: 'Audio file exceeds 23 MB limit. Please upload an .m4a or .mp3 file under 23 MB.' }),
      { status: 413, headers: { 'Content-Type': 'application/json' } }
    );
  }

  const meta: AudioMeta = {
    filename: filename.slice(0, 120),
    contentType,
    sizeBytes: buffer.byteLength,
    uploadedAt: Date.now(),
    sourceLabel: 'Recorded episode',
    durationSeconds: recordedAudioDuration(buffer)
  };

  await env.GMAT_SYNC.put(`${PREFIX}${lessonId}`, buffer, {
    metadata: meta as unknown as Record<string, unknown>,
    expirationTtl: 60 * 60 * 24 * 365 // Keep for 1 year
  });

  return new Response(
    JSON.stringify({
      ok: true,
      lessonId,
      audioUrl: `/api/lesson-audio?lessonId=${encodeURIComponent(lessonId)}&v=${meta.uploadedAt}`,
      metadata: meta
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
  return new Response(JSON.stringify({ ok: true, deleted: lessonId }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' }
  });
};

export const onRequestHead = async (context: { request: Request; env: Env }) => {
  const response = await onRequestGet(context);
  return new Response(null, { status: response.status, headers: response.headers });
};
