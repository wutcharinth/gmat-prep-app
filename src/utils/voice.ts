// Prefetch neural speech one chunk ahead and use the browser for any missing audio.

export type VoiceProfile = 'male-th' | 'male-en' | 'female-th' | 'female-en';

export interface VoiceProfileOption {
  id: VoiceProfile;
  label: string;
  labelTh: string;
  lang: 'th' | 'en';
  gender: 'male' | 'female';
}

export const VOICE_PROFILES: readonly VoiceProfileOption[] = [
  { id: 'male-th', label: 'Thai · Male', labelTh: 'ไทย · ชาย', lang: 'th', gender: 'male' },
  { id: 'male-en', label: 'English · Male', labelTh: 'อังกฤษ · ชาย', lang: 'en', gender: 'male' },
  { id: 'female-th', label: 'Thai · Female', labelTh: 'ไทย · หญิง', lang: 'th', gender: 'female' },
  { id: 'female-en', label: 'English · Female', labelTh: 'อังกฤษ · หญิง', lang: 'en', gender: 'female' }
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

function loadVoiceProfile(): VoiceProfile | null {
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
  return null;
}

let currentSpeed: PlaybackSpeed = typeof window !== 'undefined' ? loadSpeed() : 1;
let currentVoiceProfile = typeof window !== 'undefined' ? loadVoiceProfile() : null;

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

export function getVoiceProfile(lang: 'en' | 'th' = 'en'): VoiceProfile {
  return currentVoiceProfile ?? `male-${lang}`;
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

// Prefer sentence boundaries, then word breaks within long sentences.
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
        let rest = piece;
        while (rest.length > maxChars) {
          const space = rest.lastIndexOf(' ', maxChars);
          const end = space > maxChars / 2 ? space : maxChars;
          chunks.push(rest.slice(0, end));
          rest = rest.slice(end).trimStart();
        }
        if (rest) chunks.push(rest);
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

// Gemini can return raw signed 16-bit mono samples. Give browsers a WAV
// container for those responses, leaving encoded MP3, WAV and M4A intact.
export function playableAudio(blob: Blob): Blob {
  if (!/^audio\/(l16|pcm)(;|$)/i.test(blob.type)) return blob;
  const rate = Number(blob.type.match(/rate=(\d+)/i)?.[1]) || 24000;
  const header = new DataView(new ArrayBuffer(44));
  header.setUint32(0, 0x52494646); // RIFF
  header.setUint32(4, 36 + blob.size, true);
  header.setUint32(8, 0x57415645); // WAVE
  header.setUint32(12, 0x666d7420); // fmt
  header.setUint32(16, 16, true);
  header.setUint16(20, 1, true);
  header.setUint16(22, 1, true);
  header.setUint32(24, rate, true);
  header.setUint32(28, rate * 2, true);
  header.setUint16(32, 2, true);
  header.setUint16(34, 16, true);
  header.setUint32(36, 0x64617461); // data
  header.setUint32(40, blob.size, true);
  return new Blob([header, blob], { type: 'audio/wav' });
}

export function base64ToBlobUrl(b64: string, mimeType: string): string {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return URL.createObjectURL(playableAudio(new Blob([bytes], { type: mimeType })));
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
      const entry = { url: URL.createObjectURL(playableAudio(blob)), provider };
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
  onProgress?: (currentChunk: number, totalChunks: number) => void,
  onError?: () => void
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

  const preferredGender: 'male' | 'female' = getVoiceProfile(lang).startsWith('female') ? 'female' : 'male';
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

  // Keep playback sequential even if a later request or decoder fails.
  void (async () => {
    let pending = Promise.resolve(firstEntry);
    for (let i = 0; i < chunks.length; i++) {
      const entry = await pending;
      if (myToken !== playbackToken) return;
      if (i) onProgress?.(i + 1, chunks.length);
      pending = firstEntry && i + 1 < chunks.length
        ? fetchTtsChunk(chunks[i + 1], profile, effectiveLang)
        : Promise.resolve(null);

      if (entry && await playSingleUrl(entry.url, myToken)) continue;
      for (const part of splitIntoSpeechChunks(chunks[i], 170)) {
        if (myToken !== playbackToken) return;
        if (!await fallbackWebSpeech(part, effectiveLang)) {
          if (myToken === playbackToken) {
            activeCancelCb = null;
            onEnd?.();
            onError?.();
          }
          return;
        }
      }
    }
    if (myToken === playbackToken) {
      activeCancelCb = null;
      onEnd?.();
    }
  })();

  if (!firstEntry) return { engine: 'webspeech' };
  return {
    engine: firstEntry.provider.startsWith('elevenlabs') ? 'elevenlabs' : 'gemini-tts',
    providerLabel: firstEntry.provider
  };
}

function fallbackWebSpeech(text: string, lang: 'en' | 'th'): Promise<boolean> {
  return new Promise<boolean>(resolve => {
    if (typeof window === 'undefined' || !window.speechSynthesis || !window.SpeechSynthesisUtterance) {
      resolve(false);
      return;
    }
    const utter = new window.SpeechSynthesisUtterance(text);
    utter.lang = lang === 'th' ? 'th-TH' : 'en-US';
    utter.rate = currentSpeed;
    utter.onend = () => resolve(true);
    utter.onerror = () => resolve(false);
    window.speechSynthesis.speak(utter);
  }).catch(() => false);
}
