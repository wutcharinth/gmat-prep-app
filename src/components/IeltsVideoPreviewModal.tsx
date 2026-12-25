import React, { useId, useRef, useState } from 'react';
import { Player, type PlayerRef } from '@remotion/player';
import { Video, X } from 'lucide-react';
import { LessonVideoComposition } from '../remotion/LessonVideoComposition';
import { findIeltsVideoPreviewTrack, totalVideoFrames } from '../remotion/videoTimeline';

/** Full-bleed 16:9 Remotion Player harness used by ?videoPreview=ielts-master-overview&lang=th|en */
export const FullscreenVideoPreviewStage: React.FC<{
  episodeId: string;
  lang: 'th' | 'en';
  autoPlay?: boolean;
  initialFrame?: number;
}> = ({ episodeId, lang, autoPlay = true, initialFrame = 0 }) => {
  const track = findIeltsVideoPreviewTrack(episodeId, lang);
  const playerRef = useRef<PlayerRef>(null);

  if (!track) {
    return (
      <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', background: '#1d120f', color: '#fbf6f2' }}>
        <p>No visual preview manifest found for {episodeId} ({lang}).</p>
      </div>
    );
  }

  const fps = 30;
  const durationInFrames = totalVideoFrames(track.slides, fps);

  return (
    <div style={{ width: '100vw', height: '100vh', background: '#1d120f', display: 'grid', placeItems: 'center', overflow: 'hidden' }}>
      <Player
        ref={playerRef}
        component={LessonVideoComposition}
        inputProps={track}
        durationInFrames={durationInFrames}
        compositionWidth={1920}
        compositionHeight={1080}
        fps={fps}
        initialFrame={Math.max(0, Math.min(initialFrame, durationInFrames - 1))}
        autoPlay={autoPlay}
        controls={false}
        loop={false}
        style={{ width: '100vw', height: '100vh', maxWidth: '177.78vh', maxHeight: '56.25vw' }}
      />
    </div>
  );
};

declare global {
  interface Window {
    __ELOFOCUS_RENDER_TRACK__?: import('../remotion/LessonVideoComposition').LessonVideoTrackProps & {
      fps?: number;
      totalFrames?: number;
    };
    __ELOFOCUS_SEEK_FRAME__?: (frame: number) => Promise<number>;
    __ELOFOCUS_RENDER_READY__?: boolean;
  }
}

/** Deterministic headless render stage used by scripts/render-ielts-video.mjs (?videoRender=1) */
export const DeterministicVideoRenderStage: React.FC = () => {
  const playerRef = useRef<PlayerRef>(null);
  const track = typeof window !== 'undefined' ? window.__ELOFOCUS_RENDER_TRACK__ : undefined;

  React.useEffect(() => {
    if (typeof window === 'undefined' || !track) return;
    window.__ELOFOCUS_SEEK_FRAME__ = async (frame: number) => {
      const clamped = Math.max(0, Math.min(Math.round(frame), Math.max(0, totalFrames - 1)));
      playerRef.current?.seekTo(clamped);
      await new Promise<void>((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
      );
      return clamped;
    };
    let active = true;
    const markReady = async () => {
      try {
        await document.fonts?.ready;
      } catch {
        // ignore font loading fallback
      }
      await new Promise<void>((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(() => resolve()))
      );
      if (active) {
        window.__ELOFOCUS_RENDER_READY__ = true;
      }
    };
    void markReady();
    return () => {
      active = false;
      window.__ELOFOCUS_RENDER_READY__ = false;
    };
  });

  if (!track) {
    return (
      <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', background: '#fbf6f2', color: '#2b1915' }}>
        <p>Waiting for window.__ELOFOCUS_RENDER_TRACK__ payload...</p>
      </div>
    );
  }

  const fps = track.fps && track.fps > 0 ? track.fps : 24;
  const totalFrames =
    track.totalFrames && track.totalFrames > 0
      ? track.totalFrames
      : track.clipDurationSec && track.clipDurationSec > 0
        ? Math.max(1, Math.round(track.clipDurationSec * fps))
        : totalVideoFrames(track.slides, fps);

  return (
    <div style={{ width: '100vw', height: '100vh', background: '#fbf6f2', display: 'grid', placeItems: 'center', overflow: 'hidden' }}>
      <Player
        ref={playerRef}
        component={LessonVideoComposition}
        inputProps={track}
        durationInFrames={totalFrames}
        compositionWidth={1920}
        compositionHeight={1080}
        fps={fps}
        initialFrame={0}
        autoPlay={false}
        controls={false}
        loop={false}
        style={{ width: '100vw', height: '100vh', maxWidth: '177.78vh', maxHeight: '56.25vw' }}
      />
    </div>
  );
};

export const IeltsVideoPreviewButton: React.FC<{
  episodeId: string;
  lang: 'th' | 'en';
  isThai: boolean;
}> = ({ episodeId, lang, isThai }) => {
  const track = findIeltsVideoPreviewTrack(episodeId, lang);
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  if (!track) return null;
  const fps = 30;
  const durationInFrames = totalVideoFrames(track.slides, fps);

  return (
    <>
      <button
        type="button"
        className="btn btn-secondary"
        onClick={() => {
          setOpen(true);
          dialogRef.current?.showModal();
        }}
      >
        <Video size={16} aria-hidden="true" />
        <span>
          {isThai
            ? `พรีวิววิดีโอ 16:9 (${lang === 'th' ? 'ไทย' : 'EN'} · ไม่มีเสียง)`
            : `16:9 Visual Preview (${lang.toUpperCase()} · Silent)`}
        </span>
      </button>

      <dialog
        ref={dialogRef}
        className="overview-video-dialog"
        aria-labelledby={titleId}
        onClose={() => setOpen(false)}
      >
        <div className="overview-video-heading">
          <h3 id={titleId}>{track.title}</h3>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            aria-label={isThai ? 'ปิดพรีวิววิดีโอ' : 'Close video preview'}
            onClick={() => dialogRef.current?.close()}
            autoFocus
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        {open && (
          <div style={{ width: '100%', aspectRatio: '16 / 9', borderRadius: 12, overflow: 'hidden', background: '#1d120f' }}>
            <Player
              component={LessonVideoComposition}
              inputProps={track}
              durationInFrames={durationInFrames}
              compositionWidth={1920}
              compositionHeight={1080}
              fps={fps}
              controls
              autoPlay
              style={{ width: '100%', height: '100%' }}
            />
          </div>
        )}
        <p style={{ marginTop: 10, fontSize: 13, color: 'var(--ink-soft)' }}>
          {isThai
            ? 'พรีวิวภาพการสอน 16:9 แบบไม่มีเสียง อยู่ระหว่างซิงค์ภาพกับเสียงบรรยายจริง'
            : 'Silent 16:9 visual teaching pilot. Synchronization with the recorded narration is in progress.'}
        </p>
      </dialog>
    </>
  );
};
