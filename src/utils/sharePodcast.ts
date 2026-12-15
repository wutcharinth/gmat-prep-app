export function buildPodcastShareUrl(podcastId: string): string {
  const origin =
    typeof window !== 'undefined' && window.location?.origin
      ? window.location.origin
      : 'https://gmat-prep-app-6af.pages.dev';
  return `${origin}/?podcast=${encodeURIComponent(podcastId)}`;
}

export async function shareOrCopyPodcastUrl(
  podcastId: string,
  title: string,
  isThai: boolean
): Promise<{ status: 'shared' | 'copied'; url: string }> {
  const url = buildPodcastShareUrl(podcastId);
  const shareText = isThai
    ? `ฟังพอดแคสต์ GMAT Focus 705+ (NotebookLM + ภาพเล่าเรื่อง): ${title}`
    : `Listen to GMAT Focus 705+ Podcast (NotebookLM + Visual Story): ${title}`;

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
