export function buildPodcastShareUrl(podcastId: string): string {
  const origin =
    typeof window !== 'undefined' && window.location?.origin
      ? window.location.origin
      : 'https://elofocus.com';
  const prefix = podcastId.startsWith('ielts-') ? 'exam=ielts&' : '';
  return `${origin}/?${prefix}podcast=${encodeURIComponent(podcastId)}`;
}

export async function shareOrCopyPodcastUrl(
  podcastId: string,
  title: string,
  isThai: boolean
): Promise<{ status: 'shared' | 'copied'; url: string }> {
  const url = buildPodcastShareUrl(podcastId);
  const shareText = isThai
    ? `ฟังพอดแคสต์ EloFocus: ${title}`
    : `Listen to the EloFocus podcast: ${title}`;

  // Use native share sheet on touch mobile devices when supported
  const isTouchMobile =
    typeof window !== 'undefined' &&
    typeof navigator !== 'undefined' &&
    typeof navigator.share === 'function' &&
    window.matchMedia?.('(pointer: coarse)')?.matches;

  if (isTouchMobile) {
    try {
      await navigator.share({ title, text: shareText, url });
      return { status: 'shared', url };
    } catch {
      // User cancelled or share failed — fall back silently to copying URL
    }
  }

  try {
    await navigator.clipboard.writeText(url);
    return { status: 'copied', url };
  } catch {
    // Fallback textarea copy
    if (typeof document !== 'undefined') {
      const ta = document.createElement('textarea');
      ta.value = url;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
      } catch {
        // ignore
      }
      document.body.removeChild(ta);
    }
    return { status: 'copied', url };
  }
}
