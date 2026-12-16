export function podcastDurationLabel(seconds: number | undefined, isThai: boolean): string | undefined {
  if (!seconds || !Number.isFinite(seconds) || seconds < 1) return;
  return seconds >= 60
    ? `${Math.floor(seconds / 60)} ${isThai ? 'นาที' : 'min'}`
    : `${Math.floor(seconds)} ${isThai ? 'วินาที' : 'sec'}`;
}

export function podcastFallbackLabel(isThai: boolean): string {
  return isThai ? 'สร้างเสียงด้วย AI เมื่อกดเล่น' : 'AI-generated on demand';
}

export function podcastDownloadName(episode: string, lang: string, sourceFilename?: string): string {
  const extension = sourceFilename?.match(/\.([a-z0-9]{1,5})$/i)?.[1] || 'm4a';
  return `elofocus-${episode}-${lang}.${extension}`;
}
