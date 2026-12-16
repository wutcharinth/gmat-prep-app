import React, { useEffect, useRef, useState } from 'react';
import { usePodcastPlayer } from '../context/PodcastPlayerContext';
import { Volume2, Square, Loader2, Gauge } from 'lucide-react';
import {
  getPlaybackSpeed,
  PLAYBACK_SPEEDS,
  setPlaybackSpeed,
  speakText,
  stopVoicePlayback,
  subscribeVoicePrefs,
  type PlaybackSpeed,
  type VoiceProfile
} from '../utils/voice';

interface VoiceButtonProps {
  text: string;
  lang?: 'en' | 'th';
  label?: string;
  size?: 'sm' | 'md';
  showSpeedToggle?: boolean;
  voiceProfile?: VoiceProfile;
  primary?: boolean;
}

export const VoiceButton: React.FC<VoiceButtonProps> = ({
  text,
  lang = 'th',
  label,
  size = 'sm',
  showSpeedToggle = false,
  voiceProfile,
  primary = false
}) => {
  const [status, setStatus] = useState<'idle' | 'loading' | 'playing'>('idle');
  const [progress, setProgress] = useState<{ cur: number; total: number } | null>(null);
  const [speed, setSpeed] = useState<PlaybackSpeed>(() => getPlaybackSpeed());

  useEffect(() => {
    return subscribeVoicePrefs(() => setSpeed(getPlaybackSpeed()));
  }, []);

  const { pausePlayback } = usePodcastPlayer();
  const active = useRef(false);
  const [failedText, setFailedText] = useState<string | null>(null);
  useEffect(() => {
    return () => {
      if (active.current) stopVoicePlayback();
    };
  }, [text, lang, voiceProfile]);

  const handleToggle = async () => {
    if (status === 'playing' || status === 'loading') {
      stopVoicePlayback();
      setStatus('idle');
      setProgress(null);
      return;
    }
    pausePlayback();
    active.current = true;
    setFailedText(null);
    setStatus('loading');
    setProgress(null);
    await speakText(
      text,
      lang,
      () => {
        active.current = false;
        setStatus('idle');
        setProgress(null);
      },
      voiceProfile,
      (cur, total) => {
        if (total > 1) setProgress({ cur, total });
      },
      () => setFailedText(text)
    );
    if (active.current) setStatus('playing');
  };

  const cycleSpeed = () => {
    const idx = PLAYBACK_SPEEDS.indexOf(speed);
    const next = PLAYBACK_SPEEDS[(idx + 1) % PLAYBACK_SPEEDS.length];
    setPlaybackSpeed(next);
  };

  const playingLabel =
    progress && progress.total > 1
      ? lang === 'th'
        ? `หยุด (${progress.cur}/${progress.total})`
        : `Stop (${progress.cur}/${progress.total})`
      : lang === 'th'
        ? 'หยุดเสียง'
        : 'Stop';

  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
      <button
        type="button"
        onClick={handleToggle}
        className={`btn ${status === 'playing' || primary ? 'btn-primary' : 'btn-secondary'} ${size === 'sm' ? 'btn-sm' : ''}`}
        aria-pressed={status !== 'idle'}
      >
        {status === 'loading' ? (
          <Loader2 size={14} className="spin-icon" />
        ) : status === 'playing' ? (
          <Square size={13} />
        ) : (
          <Volume2 size={14} />
        )}
        <span>{status !== 'idle' ? playingLabel : label ?? (lang === 'th' ? 'ฟังเสียง' : 'Listen')}</span>
      </button>

      {failedText === text && <small role="alert">{lang === 'th' ? 'เล่นเสียงไม่ได้ ลองอีกครั้ง' : 'Audio unavailable. Try again.'}</small>}
      {showSpeedToggle && (
        <button
          type="button"
          onClick={cycleSpeed}
          className="btn btn-ghost btn-sm mono"
          style={{ padding: '6px 9px', fontSize: 12, fontWeight: 700, border: '1px solid var(--border)' }}
          title={lang === 'th' ? 'ปรับความเร็วเสียงพูด' : 'Adjust playback speed'}
        >
          <Gauge size={13} />
          <span>{speed}×</span>
        </button>
      )}
    </span>
  );
};
