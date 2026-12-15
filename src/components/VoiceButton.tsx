import React, { useEffect, useState } from 'react';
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
}

export const VoiceButton: React.FC<VoiceButtonProps> = ({
  text,
  lang = 'th',
  label,
  size = 'sm',
  showSpeedToggle = false,
  voiceProfile
}) => {
  const [status, setStatus] = useState<'idle' | 'loading' | 'playing'>('idle');
  const [speed, setSpeed] = useState<PlaybackSpeed>(() => getPlaybackSpeed());

  useEffect(() => {
    return subscribeVoicePrefs(() => setSpeed(getPlaybackSpeed()));
  }, []);

  const handleToggle = async () => {
    if (status === 'playing' || status === 'loading') {
      stopVoicePlayback();
      setStatus('idle');
      return;
    }
    setStatus('loading');
    await speakText(text, lang, () => setStatus('idle'), voiceProfile);
    setStatus('playing');
  };

  const cycleSpeed = () => {
    const idx = PLAYBACK_SPEEDS.indexOf(speed);
    const next = PLAYBACK_SPEEDS[(idx + 1) % PLAYBACK_SPEEDS.length];
    setPlaybackSpeed(next);
  };

  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
      <button
        type="button"
        onClick={handleToggle}
        className={`btn btn-secondary ${size === 'sm' ? 'btn-sm' : ''}`}
        title={lang === 'th' ? 'ฟังเสียงพากย์ (Oui Wutcharin Thai / Studio AI)' : 'Listen (Oui Wutcharin / Studio AI)'}
      >
        {status === 'loading' ? (
          <Loader2 size={14} className="spin-icon" />
        ) : status === 'playing' ? (
          <Square size={13} />
        ) : (
          <Volume2 size={14} />
        )}
        <span>
          {status === 'playing'
            ? lang === 'th' ? 'หยุดเสียง' : 'Stop'
            : label ?? (lang === 'th' ? 'ฟังเสียง' : 'Listen')}
        </span>
      </button>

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
