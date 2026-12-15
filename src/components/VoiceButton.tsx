import React, { useState } from 'react';
import { Volume2, Square, Loader2 } from 'lucide-react';
import { speakText, stopVoicePlayback } from '../utils/voice';

interface VoiceButtonProps {
  text: string;
  lang?: 'en' | 'th';
  label?: string;
  size?: 'sm' | 'md';
}

export const VoiceButton: React.FC<VoiceButtonProps> = ({
  text,
  lang = 'th',
  label,
  size = 'sm'
}) => {
  const [status, setStatus] = useState<'idle' | 'loading' | 'playing'>('idle');

  const handleToggle = async () => {
    if (status === 'playing' || status === 'loading') {
      stopVoicePlayback();
      setStatus('idle');
      return;
    }
    setStatus('loading');
    await speakText(text, lang, () => setStatus('idle'));
    setStatus('playing');
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      className={`btn btn-secondary ${size === 'sm' ? 'btn-sm' : ''}`}
      title="Listen with ElevenLabs Voice"
    >
      {status === 'loading' ? (
        <Loader2 size={15} className="spin" />
      ) : status === 'playing' ? (
        <Square size={14} />
      ) : (
        <Volume2 size={15} />
      )}
      <span>
        {status === 'playing'
          ? lang === 'th' ? 'หยุดเสียง' : 'Stop'
          : label ?? (lang === 'th' ? 'ฟังเสียงพากย์' : 'Listen')}
      </span>
    </button>
  );
};
