import captions from '../../shared/captions.json';
const available: Record<string, string[]> = captions;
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
  const [cc,setCC] = useState(false);
  const [failed,setFailed] = useState(false);
  const [mounted,setMounted] = useState(false);
  const trackRef = useRef<HTMLTrackElement>(null);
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
  const [releaseSha, file] = available[mediaKey] ?? [];
  const captioned = !directVideoPath && video && file && releaseSha === video.sha;
  const captionLang = mediaKey.endsWith('-th') ? 'th' : 'en';
  const captionName = isThai ? 'คำบรรยาย' : 'Closed captions';
  useEffect(() => {
    setCC(false);
    setMounted(false);
    setFailed(false);
  },[open,mediaKey]);
  useEffect(() => {
    const track = trackRef.current?.track;
    const tracks = videoRef.current?.textTracks;
    if (!mounted || !track || !tracks) return;
    track.mode = cc ? 'showing' : 'disabled';
    const sync = () => setCC(track.mode === 'showing');
    tracks.addEventListener('change',sync);
    return () => tracks.removeEventListener('change',sync);
  },[mounted,cc,mediaKey]);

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
      >
        {captioned && mounted && <track ref={trackRef} key={file} kind="captions"
          src={'/captions/'+file+'.vtt'} srcLang={captionLang}
          label={captionLang === 'th' ? 'ไทย' : 'English'}
          onError={() => {setCC(false);setMounted(false);setFailed(true)}} />}
      </video>}
      {open && !unavailable && !directVideoPath && <IeltsStudyNote mediaKey={mediaKey} seconds={second} />}
      {unavailable && <p role="status">{isThai ? 'ไม่สามารถเปิดวิดีโอได้ กรุณาลองอีกครั้ง' : 'The video could not be loaded. Please try again.'}</p>}
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.5rem', marginTop: '0.75rem' }}>
        {open && captioned && !unavailable && <button type="button" className="btn btn-secondary cc-toggle"
          aria-label={captionName} aria-pressed={cc}
          title={isThai ? (cc ? 'ปิดคำบรรยาย' : 'เปิดคำบรรยาย') : (cc ? 'Turn captions off' : 'Turn captions on')}
          onClick={() => {setFailed(false);setMounted(true);setCC(!cc)}}>CC</button>}
        {failed && <span role="status">{isThai ? 'โหลดคำบรรยายไม่ได้ กด CC เพื่อลองอีกครั้ง' : 'Captions unavailable. Press CC to retry.'}</span>}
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
