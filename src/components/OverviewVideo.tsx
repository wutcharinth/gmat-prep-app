import { VideoTranscript } from './VideoTranscript';
import { IeltsStudyNote } from './IeltsStudyNote';
import { useEffect, useId, useRef, useState } from 'react';
import { Share2, Video, X } from 'lucide-react';

import release from '../../shared/video-release.json';

const videos: Record<string, { sha: string }> = release.videos;

type Language = 'th' | 'en';


export function OverviewVideo({ lang, isThai, audioPlaying, pauseAudio, mediaKey, version, episodeTitle, directVideoPath, pilotLabel }: {
  lang: Language;
  isThai: boolean;
  audioPlaying: boolean;
  pauseAudio: () => void;
  mediaKey: string;
  version: number | undefined;
  episodeTitle?: string;
  directVideoPath?: string;
  pilotLabel?: string;
}) {
  const [second, setSecond] = useState(0);
  const [open, setOpen] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const [shareStatus, setShareStatus] = useState<'idle' | 'copied' | 'manual'>('idle');
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const titleId = useId();

  useEffect(() => {
    const video = videoRef.current;
    return () => video?.pause();
  }, [open]);

  useEffect(() => {
    if (open && audioPlaying) pauseAudio();
  }, [open, audioPlaying, pauseAudio]);

  const video = videos[mediaKey];
  if (!directVideoPath && !video && version === undefined) return null;
  const languageName = lang === 'th' ? (isThai ? 'ไทย' : 'Thai') : (isThai ? 'อังกฤษ' : 'English');
  const title = episodeTitle ?? (isThai ? `วิดีโอภาพรวมฉบับเต็ม · ${languageName}` : `Full overview video · ${languageName}`);

  const videoPath = directVideoPath
    ? directVideoPath
    : video
      ? `/api/lesson-video?key=${encodeURIComponent(mediaKey)}&v=${video.sha}`
      : `/api/studio-media?type=video&key=${encodeURIComponent(mediaKey)}&v=${version}`;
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
    <button type="button" className={episodeTitle && !pilotLabel ? 'btn btn-secondary btn-sm' : 'btn btn-secondary'}
      aria-label={episodeTitle ? (isThai ? `ดูวิดีโอ: ${episodeTitle}` : `Watch video: ${episodeTitle}`) : undefined}
      onClick={() => {
      const dialog = dialogRef.current;
      if (!dialog || dialog.open) return;
      pauseAudio();
      setUnavailable(false);
      setShareStatus('idle');
      setSecond(0);
      setOpen(true);
      dialog.showModal();
    }}>
      <Video size={16} aria-hidden="true" />
      {pilotLabel
        ? (isThai ? `ดูวิดีโอฉบับเต็ม (${pilotLabel})` : `Watch full video (${pilotLabel})`)
        : episodeTitle
          ? (isThai ? 'ดูวิดีโอ' : 'Watch video')
          : (isThai ? 'ดูวิดีโอฉบับเต็ม' : 'Watch full video')}
    </button>
    <dialog className="overview-video-dialog" ref={dialogRef} aria-labelledby={titleId} onClose={() => {
      videoRef.current?.pause();
      setOpen(false);
    }}>
      <div className="overview-video-heading">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <h3 id={titleId}>{title}</h3>
          {pilotLabel && <span className="badge badge-teal">{pilotLabel}</span>}
        </div>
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
        onTimeUpdate={mediaKey.startsWith('ielts-') ? e => setSecond(Math.floor(e.currentTarget.currentTime)) : undefined}
        onError={() => setUnavailable(true)}
        src={videoPath}
      />}
      {open && !unavailable && !directVideoPath && <IeltsStudyNote mediaKey={mediaKey} seconds={second} />}
      {unavailable && <p role="status">{isThai ? 'ไม่สามารถเปิดวิดีโอได้ กรุณาลองอีกครั้ง' : 'The video could not be loaded. Please try again.'}</p>}
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.5rem', marginTop: '0.75rem' }}>
        {open && video && !unavailable && !directVideoPath && <VideoTranscript key={mediaKey} mediaKey={mediaKey} sha={video.sha} video={videoRef} thai={isThai} />}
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
