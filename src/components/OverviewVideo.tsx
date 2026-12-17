import { useEffect, useId, useRef, useState } from 'react';
import { Share2, Video, X } from 'lucide-react';

type Language = 'th' | 'en';

type StudioListing = {
  items?: { type?: string; key?: string; uploadedAt?: number; sizeBytes?: number }[];
};

export function OverviewVideo({ lang, isThai, audioPlaying, pauseAudio }: {
  lang: Language;
  isThai: boolean;
  audioPlaying: boolean;
  pauseAudio: () => void;
}) {
  const key = `podcast-overview-${lang}`;
  const [version, setVersion] = useState<number | null>(null);
  const [open, setOpen] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const [shareStatus, setShareStatus] = useState<'idle' | 'copied' | 'manual'>('idle');
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const titleId = useId();

  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/studio-media?list=1', { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) return;
        const { items }: StudioListing = await response.json();
        const match = items?.find((item) => item.type === 'video' && item.key === key && (item.sizeBytes ?? 0) > 0);
        if (match && !controller.signal.aborted) setVersion(match.uploadedAt ?? 0);
      })
      .catch(() => {});
    return () => controller.abort();
  }, [key]);

  useEffect(() => {
    const video = videoRef.current;
    return () => video?.pause();
  }, [open]);

  useEffect(() => {
    if (open && audioPlaying) pauseAudio();
  }, [open, audioPlaying, pauseAudio]);

  if (version === null) return null;
  const languageName = lang === 'th' ? (isThai ? 'ไทย' : 'Thai') : (isThai ? 'อังกฤษ' : 'English');
  const title = isThai ? `วิดีโอภาพรวมฉบับเต็ม · ${languageName}` : `Full overview video · ${languageName}`;

  const videoPath = `/api/studio-media?type=video&key=${key}&v=${version}`;
  const shareUrl = () => new URL(videoPath, window.location.origin).href;

  const shareVideo = async () => {
    const data = { title: `EloFocus · ${title}`, url: shareUrl() };
    setShareStatus('idle');
    if (typeof navigator.share === 'function') {
      try {
        await navigator.share(data);
        return;
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') return;
      }
    }
    try {
      await navigator.clipboard.writeText(data.url);
      setShareStatus('copied');
    } catch {
      setShareStatus('manual');
    }
  };

  return <>
    <button type="button" className="btn btn-secondary" onClick={() => {
      const dialog = dialogRef.current;
      if (!dialog || dialog.open) return;
      pauseAudio();
      setUnavailable(false);
      setShareStatus('idle');
      setOpen(true);
      dialog.showModal();
    }}>
      <Video size={16} aria-hidden="true" />
      {isThai ? 'ดูวิดีโอฉบับเต็ม' : 'Watch full video'}
    </button>
    <dialog className="overview-video-dialog" ref={dialogRef} aria-labelledby={titleId} onClose={() => {
      videoRef.current?.pause();
      setOpen(false);
    }}>
      <div className="overview-video-heading">
        <h3 id={titleId}>{title}</h3>
        <button type="button" className="btn btn-ghost btn-sm" aria-label={isThai ? 'ปิดวิดีโอ' : 'Close video'} onClick={() => dialogRef.current?.close()} autoFocus>
          <X size={20} aria-hidden="true" />
        </button>
      </div>
      {open && !unavailable && <video
        ref={videoRef}
        controls
        playsInline
        preload="metadata"
        aria-label={title}
        onPlay={pauseAudio}
        onError={() => setUnavailable(true)}
        src={videoPath}
      />}
      {unavailable && <p role="status">{isThai ? 'ไม่สามารถเปิดวิดีโอได้ กรุณาลองอีกครั้ง' : 'The video could not be loaded. Please try again.'}</p>}
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.5rem', marginTop: '0.75rem' }}>
        <button type="button" className="btn btn-secondary" onClick={() => void shareVideo()}>
          <Share2 size={16} aria-hidden="true" />
          {isThai ? 'แชร์วิดีโอ' : 'Share video'}
        </button>
        <span role="status">{shareStatus === 'copied' && (isThai ? 'คัดลอกลิงก์แล้ว' : 'Link copied')}</span>
        {shareStatus === 'manual' && <label style={{ display: 'grid', gap: '0.25rem', width: '100%' }}>
          {isThai ? 'คัดลอกลิงก์วิดีโอ' : 'Copy this video link'}
          <input type="url" readOnly value={shareUrl()} onFocus={(event) => event.currentTarget.select()} />
        </label>}
      </div>
    </dialog>
  </>;
}
