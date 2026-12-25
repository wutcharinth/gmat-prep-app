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
            ? 'พรีวิวภาพการสอน 16:9 แบบไม่มีเสียง (รอเสียง NotebookLM จริงเพื่อซิงค์เวลาพูดจริง — ไม่ใช้เสียงสังเคราะห์)'
            : 'Silent 16:9 visual teaching pilot (awaiting real NotebookLM narration for verbatim timestamp alignment — zero synthetic audio).'}
        </p>
      </dialog>
    </>
  );
};
