import release from '../../shared/video-release.json';

type Video = { sha: string; bytes: number; origin?: string };
const videos: Record<string, Video> = release.videos;
import { serveMedia } from '../media';

export async function onRequest({ request, env }: { request: Request; env: { ASSETS: { fetch(req: Request): Promise<Response> } } }) {
  if (!['GET', 'HEAD'].includes(request.method)) {
    return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } });
  }
  const params = new URL(request.url).searchParams;
  const key = params.get('key') ?? '';
  const video = Object.hasOwn(videos, key) ? videos[key] : undefined;
  if (!video || params.get('v') !== video.sha) {
    // Previously shared links and cached clients must still reach the original audio and video.
    const priorVisuals: Record<string, string> = release.priorVisuals.versions;
    if (Object.hasOwn(priorVisuals, key) && priorVisuals[key] === params.get('v')) {
      const url = new URL('/api/lesson-video', release.priorVisuals.origin);
      url.searchParams.set('key', key);
      url.searchParams.set('v', priorVisuals[key]);
      return Response.redirect(url.href, 307);
    }
    const priorNotes: Record<string, string> = release.priorNotes.versions;
    if (Object.hasOwn(priorNotes, key) && priorNotes[key] === params.get('v')) {
      const url = new URL('/api/lesson-video', release.priorNotes.origin);
      url.searchParams.set('key', key);
      url.searchParams.set('v', priorNotes[key]);
      return Response.redirect(url.href, 307);
    }
    const originals: Record<string, string> = release.originals.versions;
    if (Object.hasOwn(originals, key) && originals[key] === params.get('v')) {
      const url = new URL('/api/lesson-video', release.originals.origin);
      url.searchParams.set('key', key);
      url.searchParams.set('v', originals[key]);
      return Response.redirect(url.href, 307);
    }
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

  return serveMedia(request, env, key, video, 'video/mp4');
}
