import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { CURRICULUM_LESSONS } from '../data/curriculum';
import { LESSON_ENRICHMENT } from '../data/lessonDeepContent';
import { GMAT_MASTER_OVERVIEW_PODCAST_TH } from '../data/masterPodcastOverview';
import {
  getPlaybackSpeed,
  setPlaybackSpeed as setGlobalPlaybackSpeed,
  stopVoicePlayback,
  subscribeVoicePrefs,
  type PlaybackSpeed
} from '../utils/voice';

export interface UploadedAudioMeta {
  lessonId: string;
  filename?: string;
  sizeBytes?: number;
  uploadedAt?: number;
}

export interface PodcastTurn {
  speaker: string;
  text: string;
  startSec?: number;
  endSec?: number;
  chapter?: string;
  keyTakeaway?: string;
}

export interface PodcastEpisode {
  id: string; // 'master-overview' | lesson.id
  epNumber: string; // 'EP 00' .. 'EP 10'
  section: 'OVERVIEW' | 'QR' | 'VR' | 'DI';
  titleTh: string;
  titleEn: string;
  subtitleTh: string;
  subtitleEn: string;
  accentFrom: string;
  accentTo: string;
}

export type SleepTimerMode = 'off' | '15m' | '30m' | 'episode';

const RESUME_KEY = 'gmat_podcast_resume_v1';

export const PODCAST_EPISODES: PodcastEpisode[] = [
  {
    id: 'master-overview',
    epNumber: 'EP 00',
    section: 'OVERVIEW',
    titleTh: GMAT_MASTER_OVERVIEW_PODCAST_TH.titleTh,
    titleEn: GMAT_MASTER_OVERVIEW_PODCAST_TH.titleEn,
    subtitleTh: 'ภาพรวม GMAT Focus 2026 ครบ 3 พาร์ท • เป้า 675–705+',
    subtitleEn: 'Complete GMAT Focus 2026 Overview • 675–705+ Roadmap',
    accentFrom: '#0D9488',
    accentTo: '#0B1F3A'
  },
  ...CURRICULUM_LESSONS.map((l, idx) => ({
    id: l.id,
    epNumber: `EP ${String(idx + 1).padStart(2, '0')}`,
    section: l.section,
    titleTh: l.title.th,
    titleEn: l.title.en,
    subtitleTh: l.summary.th,
    subtitleEn: l.summary.en,
    accentFrom: l.section === 'QR' ? '#0D9488' : l.section === 'VR' ? '#2563EB' : '#EA580C',
    accentTo: '#0B1F3A'
  }))
];

function base64ToBlobUrl(b64: string, mimeType: string): string {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return URL.createObjectURL(new Blob([bytes], { type: mimeType }));
}

interface PodcastPlayerContextValue {
  episodes: PodcastEpisode[];
  uploadedMap: Record<string, UploadedAudioMeta>;
  refreshUploadedMap: () => void;
  currentEpisode: PodcastEpisode | null;
  trackLang: 'th' | 'en';
  setTrackLang: (lang: 'th' | 'en') => void;
  isPlaying: boolean;
  isLoading: boolean;
  currentTime: number;
  duration: number;
  speed: PlaybackSpeed;
  setSpeed: (s: PlaybackSpeed) => void;
  autoPlayNext: boolean;
  setAutoPlayNext: (v: boolean) => void;
  sleepMode: SleepTimerMode;
  sleepRemainingSec: number | null;
  cycleSleepTimer: () => void;
  expanded: boolean;
  setExpanded: (v: boolean) => void;
  activeTabInSheet: 'player' | 'queue' | 'transcript';
  setActiveTabInSheet: (tab: 'player' | 'queue' | 'transcript') => void;
  turns: PodcastTurn[];
  sourceBadge: string;
  audioUrl: string | null;
  error: string | null;
  playEpisode: (episodeId: string, overrideLang?: 'th' | 'en', startSec?: number) => void;
  playContinuousQueue: (overrideLang?: 'th' | 'en') => void;
  togglePlay: () => void;
  pausePlayback: () => void;
  seekTo: (sec: number) => void;
  skipBy: (deltaSec: number) => void;
  playNext: () => void;
  playPrevious: () => void;
  dismissPlayer: () => void;
}

const PodcastPlayerContext = createContext<PodcastPlayerContextValue | null>(null);

export const PodcastPlayerProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [uploadedMap, setUploadedMap] = useState<Record<string, UploadedAudioMeta>>({});
  const [currentEpisodeId, setCurrentEpisodeId] = useState<string | null>(null);
  const [trackLang, setTrackLangState] = useState<'th' | 'en'>('th');
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [speed, setSpeedState] = useState<PlaybackSpeed>(() => getPlaybackSpeed());
  const [autoPlayNext, setAutoPlayNext] = useState(true);
  const [sleepMode, setSleepMode] = useState<SleepTimerMode>('off');
  const [sleepEndsAt, setSleepEndsAt] = useState<number | null>(null);
  const [sleepRemainingSec, setSleepRemainingSec] = useState<number | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [activeTabInSheet, setActiveTabInSheet] = useState<'player' | 'queue' | 'transcript'>('player');
  const [turns, setTurns] = useState<PodcastTurn[]>([]);
  const [sourceBadge, setSourceBadge] = useState('NotebookLM');
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const loadTokenRef = useRef(0);
  const uploadedMapRef = useRef<Record<string, UploadedAudioMeta>>({});
  const blobUrlRef = useRef<string | null>(null);
  const pendingSeekRef = useRef<number | null>(null);

  const currentEpisode = useMemo(
    () => (currentEpisodeId ? PODCAST_EPISODES.find((e) => e.id === currentEpisodeId) ?? null : null),
    [currentEpisodeId]
  );

  const refreshUploadedMap = useCallback(() => {
    fetch('/api/lesson-audio?list=1', { cache: 'no-store' })
      .then((r) => r.json())
      .then((d: { items?: UploadedAudioMeta[] }) => {
        const map: Record<string, UploadedAudioMeta> = {};
        (d.items || []).forEach((it) => {
          map[it.lessonId] = it;
        });
        uploadedMapRef.current = map;
        setUploadedMap(map);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    refreshUploadedMap();
  }, [refreshUploadedMap]);

  useEffect(() => {
    return subscribeVoicePrefs(() => {
      const next = getPlaybackSpeed();
      setSpeedState(next);
      if (audioRef.current) audioRef.current.playbackRate = next;
    });
  }, []);

  const setSpeed = useCallback((s: PlaybackSpeed) => {
    setGlobalPlaybackSpeed(s);
    setSpeedState(s);
    if (audioRef.current) audioRef.current.playbackRate = s;
  }, []);

  // Sleep timer countdown
  useEffect(() => {
    if (!sleepEndsAt) {
      setSleepRemainingSec(null);
      return;
    }
    const tick = () => {
      const rem = Math.max(0, Math.ceil((sleepEndsAt - Date.now()) / 1000));
      setSleepRemainingSec(rem);
      if (rem <= 0) {
        if (audioRef.current) audioRef.current.pause();
        setIsPlaying(false);
        setSleepMode('off');
        setSleepEndsAt(null);
      }
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [sleepEndsAt]);

  const cycleSleepTimer = useCallback(() => {
    setSleepMode((prev) => {
      const next: SleepTimerMode =
        prev === 'off' ? '15m' : prev === '15m' ? '30m' : prev === '30m' ? 'episode' : 'off';
      if (next === '15m') setSleepEndsAt(Date.now() + 15 * 60 * 1000);
      else if (next === '30m') setSleepEndsAt(Date.now() + 30 * 60 * 1000);
      else setSleepEndsAt(null);
      return next;
    });
  }, []);

  const syncPositionState = useCallback(
    (pos: number, dur: number, rate: number) => {
      if (typeof navigator === 'undefined' || !('mediaSession' in navigator)) return;
      try {
        if (typeof navigator.mediaSession.setPositionState === 'function' && Number.isFinite(dur) && dur > 0) {
          navigator.mediaSession.setPositionState({
            duration: dur,
            playbackRate: rate,
            position: Math.min(Math.max(0, pos), dur)
          });
        }
      } catch {
        // Some browsers reject position updates before metadata settles
      }
    },
    []
  );

  const loadAndPlay = useCallback(
    async (episodeId: string, lang: 'th' | 'en', startSec = 0) => {
      const token = ++loadTokenRef.current;
      stopVoicePlayback();
      setCurrentEpisodeId(episodeId);
      setTrackLangState(lang);
      setIsLoading(true);
      setError(null);
      setTurns([]);
      setCurrentTime(startSec);
      pendingSeekRef.current = startSec > 0 ? startSec : null;

      // Clean up previous blob URL if any
      if (blobUrlRef.current) {
        URL.revokeObjectURL(blobUrlRef.current);
        blobUrlRef.current = null;
      }

      // Ensure we have latest uploaded map if empty
      let map = uploadedMapRef.current;
      if (Object.keys(map).length === 0) {
        try {
          const r = await fetch('/api/lesson-audio?list=1', { cache: 'no-store' });
          const d = (await r.json()) as { items?: UploadedAudioMeta[] };
          map = {};
          (d.items || []).forEach((it) => {
            map[it.lessonId] = it;
          });
          uploadedMapRef.current = map;
          setUploadedMap(map);
        } catch {
          // continue
        }
      }

      if (token !== loadTokenRef.current) return;

      const audioKey = lang === 'en' ? `${episodeId}-en` : episodeId;
      const hit = map[audioKey];

      if (hit) {
        const nextUrl = `/api/lesson-audio?lessonId=${encodeURIComponent(audioKey)}&v=${hit.uploadedAt || 1}`;
        setAudioUrl(nextUrl);
        setSourceBadge(lang === 'en' ? 'NotebookLM • English' : 'NotebookLM • ไทย');

        // Load synced timestamped transcript
        if (episodeId === 'master-overview' && lang === 'th') {
          setTurns(GMAT_MASTER_OVERVIEW_PODCAST_TH.turns);
        } else {
          fetch(`/api/lesson-transcript?lessonId=${encodeURIComponent(audioKey)}`)
            .then((tr) => (tr.ok ? tr.json() : null))
            .then((td: { turns?: PodcastTurn[] } | null) => {
              if (token === loadTokenRef.current && td?.turns?.length) {
                setTurns(td.turns);
              }
            })
            .catch(() => {});
        }

        window.setTimeout(() => {
          if (token !== loadTokenRef.current) return;
          const el = audioRef.current;
          if (!el) return;
          el.load();
          el.playbackRate = getPlaybackSpeed();
          el.play()
            .then(() => {
              if (token === loadTokenRef.current) {
                setIsPlaying(true);
                setIsLoading(false);
              }
            })
            .catch(() => {
              if (token === loadTokenRef.current) setIsLoading(false);
            });
        }, 40);
        return;
      }

      // Fallback when English NotebookLM file isn't uploaded yet:
      // Stream 2-Host AI English episode for lessons, or Thai EP 00 for master-overview
      if (episodeId === 'master-overview') {
        const fallbackHit = map['master-overview'];
        if (fallbackHit) {
          const nextUrl = `/api/lesson-audio?lessonId=master-overview&v=${fallbackHit.uploadedAt || 1}`;
          setAudioUrl(nextUrl);
          setSourceBadge('NotebookLM • TH (EN Pending)');
          setTurns(GMAT_MASTER_OVERVIEW_PODCAST_TH.turns);
          window.setTimeout(() => {
            if (token !== loadTokenRef.current || !audioRef.current) return;
            audioRef.current.load();
            audioRef.current.playbackRate = getPlaybackSpeed();
            audioRef.current
              .play()
              .then(() => {
                if (token === loadTokenRef.current) {
                  setIsPlaying(true);
                  setIsLoading(false);
                }
              })
              .catch(() => {
                if (token === loadTokenRef.current) setIsLoading(false);
              });
          }, 40);
          return;
        }
      }

      const lesson = CURRICULUM_LESSONS.find((l) => l.id === episodeId);
      if (!lesson) {
        setIsLoading(false);
        setError('Audio episode not available yet.');
        return;
      }

      try {
        const enrich = LESSON_ENRICHMENT[lesson.id];
        const resp = await fetch('/api/podcast', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            lessonId: lesson.id,
            title: lesson.title[lang],
            summary: enrich?.intuition[lang] || lesson.summary[lang],
            rules: lesson.keyRules.map((r) => r[lang]),
            trap: lesson.thaiTrapCallout[lang],
            formulas: lesson.formulas || [],
            lang,
            format: 'deep_dive'
          })
        });
        const data = (await resp.json()) as {
          turns?: PodcastTurn[];
          audioBase64?: string | null;
          mimeType?: string;
          error?: string;
        };
        if (token !== loadTokenRef.current) return;
        if (!resp.ok || !data.audioBase64) {
          throw new Error(data.error || 'Could not load podcast audio');
        }
        const url = base64ToBlobUrl(data.audioBase64, data.mimeType || 'audio/wav');
        blobUrlRef.current = url;
        setAudioUrl(url);
        setTurns(data.turns || []);
        setSourceBadge(lang === 'en' ? '2-Host AI • English' : '2-Host AI • ไทย');

        window.setTimeout(() => {
          if (token !== loadTokenRef.current || !audioRef.current) return;
          audioRef.current.load();
          audioRef.current.playbackRate = getPlaybackSpeed();
          audioRef.current
            .play()
            .then(() => {
              if (token === loadTokenRef.current) {
                setIsPlaying(true);
                setIsLoading(false);
              }
            })
            .catch(() => {
              if (token === loadTokenRef.current) setIsLoading(false);
            });
        }, 50);
      } catch (err) {
        if (token === loadTokenRef.current) {
          setError(err instanceof Error ? err.message : 'Playback error');
          setIsLoading(false);
        }
      }
    },
    []
  );

  const playEpisode = useCallback(
    (episodeId: string, overrideLang?: 'th' | 'en', startSec = 0) => {
      const targetLang = overrideLang ?? trackLang;
      void loadAndPlay(episodeId, targetLang, startSec);
    },
    [loadAndPlay, trackLang]
  );

  const playContinuousQueue = useCallback(
    (overrideLang?: 'th' | 'en') => {
      const targetLang = overrideLang ?? trackLang;
      setAutoPlayNext(true);
      // Resume saved episode if available, else start from EP 00 (or EP 01 in EN mode if master-overview-en not uploaded)
      try {
        const raw = localStorage.getItem(RESUME_KEY);
        if (raw) {
          const saved = JSON.parse(raw) as { id?: string; sec?: number };
          if (saved.id && PODCAST_EPISODES.some((e) => e.id === saved.id)) {
            void loadAndPlay(saved.id, targetLang, saved.sec && saved.sec > 5 ? saved.sec : 0);
            return;
          }
        }
      } catch {
        // ignore
      }
      const firstId =
        targetLang === 'en' && !uploadedMapRef.current['master-overview-en']
          ? CURRICULUM_LESSONS[0].id
          : 'master-overview';
      void loadAndPlay(firstId, targetLang, 0);
    },
    [loadAndPlay, trackLang]
  );

  const setTrackLang = useCallback(
    (next: 'th' | 'en') => {
      setTrackLangState(next);
      if (currentEpisodeId) {
        void loadAndPlay(currentEpisodeId, next, 0);
      }
    },
    [currentEpisodeId, loadAndPlay]
  );

  const togglePlay = useCallback(() => {
    const el = audioRef.current;
    if (!el || !audioUrl) return;
    if (isPlaying) {
      el.pause();
      setIsPlaying(false);
    } else {
      stopVoicePlayback();
      el.playbackRate = speed;
      el.play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    }
  }, [audioUrl, isPlaying, speed]);

  const pausePlayback = useCallback(() => {
    if (audioRef.current) audioRef.current.pause();
    setIsPlaying(false);
  }, []);

  const seekTo = useCallback(
    (sec: number) => {
      const el = audioRef.current;
      const clamped = Math.max(0, Math.min(sec, duration || sec));
      setCurrentTime(clamped);
      if (el) {
        el.currentTime = clamped;
        syncPositionState(clamped, el.duration || duration, speed);
      }
    },
    [duration, speed, syncPositionState]
  );

  const skipBy = useCallback(
    (deltaSec: number) => {
      const el = audioRef.current;
      const base = el ? el.currentTime : currentTime;
      const maxDur = el?.duration && Number.isFinite(el.duration) ? el.duration : duration;
      const next = Math.max(0, Math.min(base + deltaSec, maxDur || base + deltaSec));
      seekTo(next);
    },
    [currentTime, duration, seekTo]
  );

  const playNext = useCallback(() => {
    if (!currentEpisodeId) {
      playContinuousQueue();
      return;
    }
    const idx = PODCAST_EPISODES.findIndex((e) => e.id === currentEpisodeId);
    const nextIdx = (idx + 1) % PODCAST_EPISODES.length;
    void loadAndPlay(PODCAST_EPISODES[nextIdx].id, trackLang, 0);
  }, [currentEpisodeId, loadAndPlay, playContinuousQueue, trackLang]);

  const playPrevious = useCallback(() => {
    const el = audioRef.current;
    // Standard Spotify / Apple Podcasts behavior: >4s restarts current episode
    if (el && el.currentTime > 4) {
      seekTo(0);
      return;
    }
    if (!currentEpisodeId) return;
    const idx = PODCAST_EPISODES.findIndex((e) => e.id === currentEpisodeId);
    const prevIdx = (idx - 1 + PODCAST_EPISODES.length) % PODCAST_EPISODES.length;
    void loadAndPlay(PODCAST_EPISODES[prevIdx].id, trackLang, 0);
  }, [currentEpisodeId, loadAndPlay, seekTo, trackLang]);

  const dismissPlayer = useCallback(() => {
    loadTokenRef.current += 1;
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setIsPlaying(false);
    setExpanded(false);
    setCurrentEpisodeId(null);
    setAudioUrl(null);
    if (typeof navigator !== 'undefined' && 'mediaSession' in navigator) {
      try {
        navigator.mediaSession.playbackState = 'none';
      } catch {
        // ignore
      }
    }
  }, []);

  // Save resume position periodically
  useEffect(() => {
    if (!currentEpisodeId || currentTime < 3) return;
    const timer = window.setTimeout(() => {
      try {
        localStorage.setItem(RESUME_KEY, JSON.stringify({ id: currentEpisodeId, sec: Math.floor(currentTime) }));
      } catch {
        // ignore
      }
    }, 1500);
    return () => window.clearTimeout(timer);
  }, [currentEpisodeId, Math.floor(currentTime / 5)]);

  // Wire OS Lock-Screen / Control Center / Android Notification Media Widget (W3C Media Session API)
  useEffect(() => {
    if (typeof navigator === 'undefined' || !('mediaSession' in navigator) || !currentEpisode) return;

    const origin = typeof window !== 'undefined' ? window.location.origin : 'https://gmat-prep-app-6af.pages.dev';
    const rawTitle = trackLang === 'en' ? currentEpisode.titleEn : currentEpisode.titleTh;
    const title = `${currentEpisode.epNumber} · ${rawTitle.replace(/^EP\s*\d+\s*[:·-]\s*/i, '')}`;

    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title,
        artist: `GMAT Focus 705+ • ${sourceBadge}`,
        album: trackLang === 'en' ? 'GMAT Focus 705+ English Podcasts' : 'GMAT Focus 705+ พอดแคสต์ภาษาไทย',
        artwork: [
          { src: `${origin}/podcast-cover-192.png`, sizes: '192x192', type: 'image/png' },
          { src: `${origin}/podcast-cover-512.png`, sizes: '512x512', type: 'image/png' }
        ]
      });
      navigator.mediaSession.playbackState = isPlaying ? 'playing' : 'paused';
    } catch {
      // ignore unsupported metadata fields
    }

    const bind = (action: MediaSessionAction, handler: MediaSessionActionHandler | null) => {
      try {
        navigator.mediaSession.setActionHandler(action, handler);
      } catch {
        // ignore unsupported action on older OS versions
      }
    };

    bind('play', () => {
      const el = audioRef.current;
      if (!el) return;
      el.playbackRate = speed;
      el.play().then(() => setIsPlaying(true)).catch(() => {});
    });
    bind('pause', () => {
      audioRef.current?.pause();
      setIsPlaying(false);
    });
    bind('stop', () => {
      audioRef.current?.pause();
      setIsPlaying(false);
    });
    bind('previoustrack', () => playPrevious());
    bind('nexttrack', () => playNext());
    bind('seekbackward', (details) => skipBy(-(details.seekOffset || 15)));
    bind('seekforward', (details) => skipBy(details.seekOffset || 15));
    bind('seekto', (details) => {
      if (typeof details.seekTime === 'number') {
        seekTo(details.seekTime);
      }
    });
  }, [currentEpisode, isPlaying, playNext, playPrevious, seekTo, skipBy, sourceBadge, speed, trackLang]);

  const handleEnded = () => {
    setIsPlaying(false);
    if (sleepMode === 'episode') {
      setSleepMode('off');
      setSleepEndsAt(null);
      return;
    }
    if (autoPlayNext) {
      playNext();
    }
  };

  const value: PodcastPlayerContextValue = {
    episodes: PODCAST_EPISODES,
    uploadedMap,
    refreshUploadedMap,
    currentEpisode,
    trackLang,
    setTrackLang,
    isPlaying,
    isLoading,
    currentTime,
    duration,
    speed,
    setSpeed,
    autoPlayNext,
    setAutoPlayNext,
    sleepMode,
    sleepRemainingSec,
    cycleSleepTimer,
    expanded,
    setExpanded,
    activeTabInSheet,
    setActiveTabInSheet,
    turns,
    sourceBadge,
    audioUrl,
    error,
    playEpisode,
    playContinuousQueue,
    togglePlay,
    pausePlayback,
    seekTo,
    skipBy,
    playNext,
    playPrevious,
    dismissPlayer
  };

  return (
    <PodcastPlayerContext.Provider value={value}>
      {children}
      {/* Single persistent root <audio> element: stays alive across all tabs & when mobile screen locks! */}
      <audio
        ref={audioRef}
        src={audioUrl ?? undefined}
        playsInline
        preload="metadata"
        onTimeUpdate={(e) => {
          const t = e.currentTarget.currentTime;
          setCurrentTime(t);
          if (Math.floor(t) % 3 === 0) {
            syncPositionState(t, e.currentTarget.duration, speed);
          }
        }}
        onLoadedMetadata={(e) => {
          const dur = e.currentTarget.duration;
          if (dur && Number.isFinite(dur)) setDuration(dur);
          e.currentTarget.playbackRate = speed;
          if (pendingSeekRef.current !== null && dur && pendingSeekRef.current < dur - 2) {
            e.currentTarget.currentTime = pendingSeekRef.current;
            setCurrentTime(pendingSeekRef.current);
            pendingSeekRef.current = null;
          }
          syncPositionState(e.currentTarget.currentTime, dur, speed);
        }}
        onPlay={() => {
          setIsPlaying(true);
          setIsLoading(false);
        }}
        onPause={() => setIsPlaying(false)}
        onWaiting={() => setIsLoading(true)}
        onCanPlay={() => setIsLoading(false)}
        onEnded={handleEnded}
        style={{ display: 'none' }}
      />
    </PodcastPlayerContext.Provider>
  );
};

export function usePodcastPlayer(): PodcastPlayerContextValue {
  const ctx = useContext(PodcastPlayerContext);
  if (!ctx) {
    throw new Error('usePodcastPlayer must be used inside PodcastPlayerProvider');
  }
  return ctx;
}
