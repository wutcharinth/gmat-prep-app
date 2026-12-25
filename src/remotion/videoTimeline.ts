import ieltsManifest from '../../shared/ielts-video-manifest.json';
import type { LessonVideoTrackProps, TeachingVideoSlide } from './LessonVideoComposition';

export function computeSlideTimeline(
  slides: TeachingVideoSlide[],
  fps = 30
): { slide: TeachingVideoSlide; from: number; durationFrames: number }[] {
  const result: { slide: TeachingVideoSlide; from: number; durationFrames: number }[] = [];
  let offset = 0;
  for (const slide of slides) {
    const durationFrames = Math.max(fps * 15, Math.round(slide.durationSec * fps));
    result.push({ slide, from: offset, durationFrames });
    offset += durationFrames;
  }
  return result;
}

export function totalVideoFrames(slides: TeachingVideoSlide[], fps = 30): number {
  return slides.reduce((sum, s) => sum + Math.max(fps * 15, Math.round(s.durationSec * fps)), 0);
}

type ManifestTrack = {
  videoKey: string;
  episodeId: string;
  epNumber: string;
  lang: 'th' | 'en';
  title?: string;
  subtitle?: string;
  targetBadge?: string;
  slides?: TeachingVideoSlide[];
};

const tracks = ieltsManifest.tracks as ManifestTrack[];

export function findIeltsVideoPreviewTrack(
  episodeId: string,
  lang: 'th' | 'en'
): LessonVideoTrackProps | null {
  const found = tracks.find(
    (t) => t.episodeId === episodeId && t.lang === lang && Array.isArray(t.slides) && t.slides.length > 0
  );
  if (!found || !found.slides) return null;
  return {
    epNumber: found.epNumber,
    lang: found.lang,
    title: found.title ?? episodeId,
    subtitle: found.subtitle ?? '',
    targetBadge: found.targetBadge ?? 'Band 8.0+',
    slides: found.slides
  };
}
