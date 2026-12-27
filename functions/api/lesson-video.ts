import release from '../../shared/video-release.json';

type Video = { sha: string; bytes: number; origin?: string };
const videos: Record<string, Video> = release.videos;
const chunkSize = 8 * 1024 * 1024;

export async function onRequest({ request, env }: { request: Request; env: { ASSETS: { fetch(req: Request): Promise<Response> } } }) {
  if (!['GET', 'HEAD'].includes(request.method)) {
    return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } });
  }
  const params = new URL(request.url).searchParams;
  const key = params.get('key') ?? '';
  const video = Object.hasOwn(videos, key) ? videos[key] : undefined;
  if (!video || params.get('v') !== video.sha) {
    // Previously shared links and cached clients must still reach the original audio and video.
    const retained: Record<string, string> = release.retained.versions;
    if (Object.hasOwn(retained, key) && retained[key] === params.get('v')) {
      const url = new URL('/api/lesson-video', release.retained.origin);
      url.searchParams.set('key', key);
      url.searchParams.set('v', retained[key]);
      return Response.redirect(url.href, 307);
    }
    const previous: Record<string, string> = release.previous.versions;
    if (Object.hasOwn(previous, key) && previous[key] === params.get('v')) {
      const url = new URL('/api/lesson-video', release.previous.origin);
      url.searchParams.set('key', key);
      url.searchParams.set('v', previous[key]);
      return Response.redirect(url.href, 307);
    }
    return new Response(null, { status: 404 });
  }

  const total = video.bytes;
  const tag = `"${video.sha}"`;
  const headers = new Headers({
    'Content-Type': 'video/mp4',
    'Accept-Ranges': 'bytes',
    'Cache-Control': 'public, max-age=31536000, immutable',
    'Content-Disposition': `inline; filename="${key}.mp4"`,
    ETag: tag,
  });
  const ifRange = request.headers.get('If-Range');
  const range = (!ifRange || ifRange === tag) && request.method === 'GET'
    ? request.headers.get('Range') : null;
  let start = 0;
  let end = total - 1;
  if (range) {
    const m = /^bytes=(\d*)-(\d*)$/.exec(range);
    if (m && (m[1] || m[2])) {
      start = m[1] ? Number(m[1]) : Math.max(0, total - Number(m[2]));
      if (m[1] && m[2]) end = Math.min(end, Number(m[2]));
    } else start = total;
    if (start > end || start >= total) {
      return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${total}` } });
    }
    headers.set('Content-Range', `bytes ${start}-${end}/${total}`);
  }
  headers.set('Content-Length', String(end - start + 1));
  const init = { status: range ? 206 : 200, headers };
  if (request.method === 'HEAD') return new Response(null, init);

  // Read at most one Pages asset at a time. Serve bounded probes as buffers so
  // the browser receives the exact Content-Length even for a two-byte seek.
  async function read(part: number) {
    const url = new URL(`/video/${video.sha.slice(0, 20)}/${part}.bin`, request.url);
    const asset = await env.ASSETS.fetch(new Request(url));
    if (asset.status !== 200 || asset.headers.get('content-type')?.includes('text/html')) return null;
    const data = new Uint8Array(await asset.arrayBuffer());
    return data.length === Math.min(chunkSize, total - part * chunkSize) ? data : null;
  }

  const first = Math.floor(start / chunkSize);
  const last = Math.floor(end / chunkSize);
  let data = await read(first);
  if (!data) {
    // A code-only deployment can still play the pinned, verified media build.
    if (key.startsWith("ielts-") && !video.origin) return new Response(null, { status: 503 });
    const origin = new URL(video.origin || release.origin);
    if (origin.host === new URL(request.url).host) return new Response(null, { status: 503 });
    origin.pathname = '/api/lesson-video';
    origin.search = params.toString();
    return Response.redirect(origin.href, 307);
  }
  if (first === last) return new Response(data.slice(start % chunkSize, end % chunkSize + 1), init);

  let part = first;
  const stream = new ReadableStream<Uint8Array>({
    async pull(controller) {
      if (!data) data = await read(part);
      if (!data) throw new Error('Incomplete lesson media');
      const base = part * chunkSize;
      controller.enqueue(data.subarray(Math.max(0, start - base), Math.min(data.length, end + 1 - base)));
      data = null;
      if (++part > last) controller.close();
    },
  });
  return new Response(stream, init);
}
