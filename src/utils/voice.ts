// Multi-Chapter Streaming Voice Client: ElevenLabs v4/v3 + Gemini 3.8 Studio TTS + Web Speech fallback
// Supports seamless 5+ minute lesson briefings via background chunk prefetching & 0.75x - 1.75x speed control.

export type VoiceProfile = 'male-th' | 'male-en' | 'female-th' | 'female-en';

export interface VoiceProfileOption {
  id: VoiceProfile;
  label: string;
  labelTh: string;
  lang: 'th' | 'en';
  gender: 'male' | 'female';
}

export const VOICE_PROFILES: readonly VoiceProfileOption[] = [
  { id: 'male-th', label: 'Male Thai', labelTh: 'Male Thai', lang: 'th', gender: 'male' },
  { id: 'male-en', label: 'Male Eng', labelTh: 'Male Eng', lang: 'en', gender: 'male' },
  { id: 'female-th', label: 'Female Thai', labelTh: 'Female Thai', lang: 'th', gender: 'female' },
  { id: 'female-en', label: 'Female Eng', labelTh: 'Female Eng', lang: 'en', gender: 'female' }
] as const;

export const PLAYBACK_SPEEDS = [0.75, 1, 1.25, 1.5, 1.75] as const;
export type PlaybackSpeed = (typeof PLAYBACK_SPEEDS)[number];

const SPEED_KEY = 'gmat_voice_speed_v1';
const VOICE_KEY = 'gmat_voice_profile_v1';

const audioCache = new Map<string, { url: string; provider: string }>();
let activeAudio: HTMLAudioElement | null = null;
let activeCancelCb: (() => void) | null = null;
let playbackToken = 0;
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
    if (raw === 'male-th' || raw === 'male-en' || raw === 'female-th' || raw === 'female-en') {
      return raw;
    }
    if (raw === 'oui-th') return 'male-th';
    if (raw === 'oui-en') return 'male-en';
  } catch {
    // ignore
  }
  return 'male-th';
}

let currentSpeed: PlaybackSpeed = typeof window !== 'undefined' ? loadSpeed() : 1;
let currentVoiceProfile: VoiceProfile = typeof window !== 'undefined' ? loadVoiceProfile() : 'male-th';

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

export function getVoiceProfileLang(profile: VoiceProfile): 'th' | 'en' {
  return profile.endsWith('-en') ? 'en' : 'th';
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
  playbackToken += 1;
  if (activeAudio) {
    activeAudio.onended = null;
    activeAudio.onerror = null;
    activeAudio.pause();
    activeAudio.currentTime = 0;
    activeAudio = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
  if (activeCancelCb) {
    const cb = activeCancelCb;
    activeCancelCb = null;
    cb();
  }
}

/**
 * Splits long 5+ minute scripts into smooth ~680-char chunks along paragraph and sentence boundaries
 * so playback starts in ~1.5s while subsequent chunks prefetch seamlessly in the background.
 */
export function splitIntoSpeechChunks(text: string, maxChars = 480): string[] {
  const cleaned = text.trim();
  if (cleaned.length <= maxChars) return [cleaned];

  const paragraphs = cleaned
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  const chunks: string[] = [];
  let buffer = '';

  const flush = () => {
    if (buffer.trim()) {
      chunks.push(buffer.trim());
      buffer = '';
    }
  };

  for (const para of paragraphs) {
    if (para.length <= maxChars) {
      if (buffer && buffer.length + para.length + 1 > maxChars) {
        flush();
      }
      buffer = buffer ? `${buffer} ${para}` : para;
      continue;
    }

    // Split overly long paragraph by natural sentence / clause pauses
    const pieces = para.split(/(?<=[.!?])\s+|(?<=ครับ|ค่ะ)\s+/g).filter(Boolean);
    for (const piece of pieces) {
      if (piece.length > maxChars) {
        flush();
        for (let i = 0; i < piece.length; i += maxChars) {
          chunks.push(piece.slice(i, i + maxChars).trim());
        }
      } else {
        if (buffer && buffer.length + piece.length + 1 > maxChars) {
          flush();
        }
        buffer = buffer ? `${buffer} ${piece}` : piece;
      }
    }
    flush();
  }
  flush();
  return chunks.length > 0 ? chunks : [cleaned.slice(0, maxChars)];
}

async function fetchTtsChunk(
  chunkText: string,
  profile: VoiceProfile,
  effectiveLang: 'th' | 'en'
): Promise<{ url: string; provider: string } | null> {
  const cacheKey = `${profile}:${effectiveLang}:${chunkText}`;
  const existing = audioCache.get(cacheKey);
  if (existing) return existing;

  try {
    const resp = await fetch('/api/tts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        text: chunkText,
        lang: effectiveLang,
        voiceProfile: profile
      })
    });

    if (resp.ok && resp.headers.get('content-type')?.includes('audio')) {
      const blob = await resp.blob();
      const provider = resp.headers.get('X-TTS-Provider') || 'neural';
      const entry = { url: URL.createObjectURL(blob), provider };
      audioCache.set(cacheKey, entry);
      return entry;
    }
  } catch {
    // Fall through cleanly
  }
  return null;
}

function playSingleUrl(url: string, myToken: number): Promise<boolean> {
  return new Promise<boolean>((resolve) => {
    if (myToken !== playbackToken) {
      resolve(false);
      return;
    }
    const audio = new Audio(url);
    audio.playbackRate = currentSpeed;
    activeAudio = audio;
    audio.onended = () => {
      if (activeAudio === audio) activeAudio = null;
      resolve(true);
    };
    audio.onerror = () => {
      if (activeAudio === audio) activeAudio = null;
      resolve(false);
    };
    audio.play().catch(() => {
      if (activeAudio === audio) activeAudio = null;
      resolve(false);
    });
  });
}

export async function speakText(
  text: string,
  lang: 'en' | 'th' = 'th',
  onEnd?: () => void,
  overrideProfile?: VoiceProfile,
  onProgress?: (currentChunk: number, totalChunks: number) => void
): Promise<VoicePlaybackResult> {
  stopVoicePlayback();
  const myToken = playbackToken;
  activeCancelCb = onEnd ?? null;

  const cleanText = text.trim();
  if (!cleanText) {
    activeCancelCb = null;
    onEnd?.();
    return { engine: 'webspeech' };
  }

  const preferredGender: 'male' | 'female' = currentVoiceProfile.startsWith('female') ? 'female' : 'male';
  const profile: VoiceProfile =
    overrideProfile ?? (lang === 'en' ? `${preferredGender}-en` : `${preferredGender}-th`);
  const effectiveLang: 'en' | 'th' = getVoiceProfileLang(profile);

  const maxChars = effectiveLang === 'en' ? 460 : 580;
  const chunks = splitIntoSpeechChunks(cleanText, maxChars);
  onProgress?.(1, chunks.length);

  // Fetch chunk 0 immediately so playback begins quickly
  const firstEntry = await fetchTtsChunk(chunks[0], profile, effectiveLang);
  if (myToken !== playbackToken) {
    return { engine: 'webspeech' };
  }

  if (!firstEntry) {
    fallbackWebSpeech(cleanText.slice(0, 1800), effectiveLang, currentSpeed, () => {
      if (myToken === playbackToken) {
        activeCancelCb = null;
        onEnd?.();
      }
    });
    return { engine: 'webspeech' };
  }

  const engine: VoicePlaybackResult['engine'] = firstEntry.provider.startsWith('elevenlabs')
    ? 'elevenlabs'
    : 'gemini-tts';

  // Stream all chunks continuously in the background while prefetching the next chunk!
  void (async () => {
    let currentPromise: Promise<{ url: string; provider: string } | null> = Promise.resolve(firstEntry);

    for (let i = 0; i < chunks.length; i++) {
      if (myToken !== playbackToken) return;
      onProgress?.(i + 1, chunks.length);

      const entry = await currentPromise;
      if (myToken !== playbackToken) return;

      // Immediately prefetch chunk i+1 while chunk i plays!
      const nextPromise =
        i + 1 < chunks.length
          ? fetchTtsChunk(chunks[i + 1], profile, effectiveLang)
          : Promise.resolve(null);

      if (entry) {
        const ok = await playSingleUrl(entry.url, myToken);
        if (!ok && myToken === playbackToken) {
          fallbackWebSpeech(chunks[i], effectiveLang, currentSpeed);
        }
      }
      currentPromise = nextPromise;
    }

    if (myToken === playbackToken) {
      activeCancelCb = null;
      onEnd?.();
    }
  })();

  return { engine, providerLabel: firstEntry.provider };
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
