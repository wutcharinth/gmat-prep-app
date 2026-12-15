// ElevenLabs /api/tts voice client with in-memory blob cache + instant Web Speech fallback

const audioCache = new Map<string, string>();
let activeAudio: HTMLAudioElement | null = null;

export interface VoicePlaybackResult {
  engine: 'elevenlabs' | 'webspeech';
}

export function stopVoicePlayback(): void {
  if (activeAudio) {
    activeAudio.pause();
    activeAudio.currentTime = 0;
    activeAudio = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

export async function speakText(
  text: string,
  lang: 'en' | 'th' = 'th',
  onEnd?: () => void
): Promise<VoicePlaybackResult> {
  stopVoicePlayback();
  const cleanText = text.trim().slice(0, 1200);
  if (!cleanText) {
    onEnd?.();
    return { engine: 'webspeech' };
  }

  const cacheKey = `${lang}:${cleanText}`;
  let blobUrl = audioCache.get(cacheKey);

  if (!blobUrl) {
    try {
      const resp = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: cleanText,
          lang,
          // Default warm, clear multilingual voice (Sarah)
          voiceId: lang === 'th' ? 'EXAVITQu4vr4xnSDxMaL' : 'JBFqnCBsd6RMkjVDRZzb'
        })
      });

      if (resp.ok && resp.headers.get('content-type')?.includes('audio')) {
        const blob = await resp.blob();
        blobUrl = URL.createObjectURL(blob);
        audioCache.set(cacheKey, blobUrl);
      }
    } catch {
      // Fall through cleanly to browser Web Speech API
    }
  }

  if (blobUrl) {
    return new Promise<VoicePlaybackResult>((resolve) => {
      const audio = new Audio(blobUrl);
      activeAudio = audio;
      audio.onended = () => {
        activeAudio = null;
        onEnd?.();
      };
      audio.onerror = () => {
        activeAudio = null;
        fallbackWebSpeech(cleanText, lang, onEnd);
      };
      audio.play().then(() => resolve({ engine: 'elevenlabs' })).catch(() => {
        fallbackWebSpeech(cleanText, lang, onEnd);
        resolve({ engine: 'webspeech' });
      });
    });
  }

  fallbackWebSpeech(cleanText, lang, onEnd);
  return { engine: 'webspeech' };
}

function fallbackWebSpeech(text: string, lang: 'en' | 'th', onEnd?: () => void): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    onEnd?.();
    return;
  }
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = lang === 'th' ? 'th-TH' : 'en-US';
  utter.rate = 0.98;
  utter.onend = () => onEnd?.();
  utter.onerror = () => onEnd?.();
  window.speechSynthesis.speak(utter);
}
