// Dual-Engine Voice Client: ElevenLabs (Oui Wutcharin Thai / Oui Wutcharin) + Gemini 3.8 Neural TTS + Web Speech fallback
// Includes persistent global Playback Speed (0.75x - 1.75x) and Voice Profile preferences.

export type VoiceProfile = 'oui-th' | 'oui-en';
export const PLAYBACK_SPEEDS = [0.75, 1, 1.25, 1.5, 1.75] as const;
export type PlaybackSpeed = (typeof PLAYBACK_SPEEDS)[number];

const SPEED_KEY = 'gmat_voice_speed_v1';
const VOICE_KEY = 'gmat_voice_profile_v1';

const audioCache = new Map<string, { url: string; provider: string }>();
let activeAudio: HTMLAudioElement | null = null;
const listeners = new Set<() => void>();

function loadSpeed(): PlaybackSpeed {
  try {
    const raw = Number(localStorage.getItem(SPEED_KEY));
    if (PLAYBACK_SPEEDS.includes(raw as PlaybackSpeed)) return raw as PlaybackSpeed;
  } catch {
    // ignore
  }
  return 1;
}

function loadVoiceProfile(): VoiceProfile {
  try {
    const raw = localStorage.getItem(VOICE_KEY);
    if (raw === 'oui-th' || raw === 'oui-en') return raw;
  } catch {
    // ignore
  }
  return 'oui-th';
}

let currentSpeed: PlaybackSpeed = typeof window !== 'undefined' ? loadSpeed() : 1;
let currentVoiceProfile: VoiceProfile = typeof window !== 'undefined' ? loadVoiceProfile() : 'oui-th';

function emitChange(): void {
  listeners.forEach((fn) => fn());
}

export function subscribeVoicePrefs(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getPlaybackSpeed(): PlaybackSpeed {
  return currentSpeed;
}

export function setPlaybackSpeed(speed: PlaybackSpeed): void {
  currentSpeed = speed;
  try {
    localStorage.setItem(SPEED_KEY, String(speed));
  } catch {
    // ignore
  }
  if (activeAudio) {
    activeAudio.playbackRate = speed;
  }
  emitChange();
}

export function getVoiceProfile(): VoiceProfile {
  return currentVoiceProfile;
}

export function setVoiceProfile(profile: VoiceProfile): void {
  currentVoiceProfile = profile;
  try {
    localStorage.setItem(VOICE_KEY, profile);
  } catch {
    // ignore
  }
  emitChange();
}

export interface VoicePlaybackResult {
  engine: 'elevenlabs' | 'gemini-tts' | 'webspeech';
  providerLabel?: string;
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
  onEnd?: () => void,
  overrideProfile?: VoiceProfile
): Promise<VoicePlaybackResult> {
  stopVoicePlayback();
  const cleanText = text.trim().slice(0, 1400);
  if (!cleanText) {
    onEnd?.();
    return { engine: 'webspeech' };
  }

  const profile: VoiceProfile = overrideProfile ?? (lang === 'th' ? 'oui-th' : currentVoiceProfile);
  const cacheKey = `${profile}:${lang}:${cleanText}`;
  let cached = audioCache.get(cacheKey);

  if (!cached) {
    try {
      const resp = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: cleanText,
          lang,
          voiceProfile: profile
        })
      });

      if (resp.ok && resp.headers.get('content-type')?.includes('audio')) {
        const blob = await resp.blob();
        const provider = resp.headers.get('X-TTS-Provider') || 'neural';
        cached = { url: URL.createObjectURL(blob), provider };
        audioCache.set(cacheKey, cached);
      }
    } catch {
      // Fall through cleanly to browser Web Speech API
    }
  }

  if (cached) {
    const provider = cached.provider;
    const engine: VoicePlaybackResult['engine'] = provider.startsWith('elevenlabs')
      ? 'elevenlabs'
      : 'gemini-tts';

    return new Promise<VoicePlaybackResult>((resolve) => {
      const audio = new Audio(cached!.url);
      audio.playbackRate = currentSpeed;
      activeAudio = audio;
      audio.onended = () => {
        activeAudio = null;
        onEnd?.();
      };
      audio.onerror = () => {
        activeAudio = null;
        fallbackWebSpeech(cleanText, lang, currentSpeed, onEnd);
      };
      audio
        .play()
        .then(() => resolve({ engine, providerLabel: provider }))
        .catch(() => {
          fallbackWebSpeech(cleanText, lang, currentSpeed, onEnd);
          resolve({ engine: 'webspeech' });
        });
    });
  }

  fallbackWebSpeech(cleanText, lang, currentSpeed, onEnd);
  return { engine: 'webspeech' };
}

function fallbackWebSpeech(text: string, lang: 'en' | 'th', speed: number, onEnd?: () => void): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    onEnd?.();
    return;
  }
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = lang === 'th' ? 'th-TH' : 'en-US';
  utter.rate = Math.min(2, Math.max(0.6, speed));
  utter.onend = () => onEnd?.();
  utter.onerror = () => onEnd?.();
  window.speechSynthesis.speak(utter);
}
