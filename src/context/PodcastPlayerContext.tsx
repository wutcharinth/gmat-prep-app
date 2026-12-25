import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { CURRICULUM_LESSONS } from '../data/curriculum';
import { IELTS_PODCAST_EPISODES, isIeltsEpisodeId, type IeltsSkillTag } from '../data/ieltsPodcasts';
import { LESSON_ENRICHMENT } from '../data/lessonDeepContent';
import { GMAT_MASTER_OVERVIEW_PODCAST_TH } from '../data/masterPodcastOverview';
import {
  base64ToBlobUrl,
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
  durationSeconds?: number;
}

export interface PodcastTurn {
  speaker: string;
  text: string;
  startSec?: number;
  endSec?: number;
  chapter?: string;
  keyTakeaway?: string;
}

export type PodcastExam = 'gmat' | 'ielts';

export interface PodcastEpisode {
  id: string; // 'master-overview' | lesson.id | 'ielts-*'
  epNumber: string; // 'EP 00' .. 'EP 10'
  exam?: PodcastExam;
  section: 'OVERVIEW' | 'QR' | 'VR' | 'DI' | IeltsSkillTag;
  titleTh: string;
  titleEn: string;
  subtitleTh: string;
  subtitleEn: string;
  accentFrom: string;
  accentTo: string;
}

export type SleepTimerMode = 'off' | '15m' | '30m' | 'episode';

const GMAT_RESUME_KEY = 'gmat_podcast_resume_v1';
const IELTS_RESUME_KEY = 'ielts_podcast_resume_v1';
const resumeKeyFor = (exam: PodcastExam) => (exam === 'ielts' ? IELTS_RESUME_KEY : GMAT_RESUME_KEY);

export const PODCAST_EPISODES: PodcastEpisode[] = [
  {
    id: 'master-overview',
    epNumber: 'EP 00',
    exam: 'gmat',
    section: 'OVERVIEW',
    titleTh: GMAT_MASTER_OVERVIEW_PODCAST_TH.titleTh,
    titleEn: GMAT_MASTER_OVERVIEW_PODCAST_TH.titleEn,
    subtitleTh: 'ภาพรวม GMAT Focus 2026 ครบ 3 พาร์ท • เป้า 675–705+',
    subtitleEn: 'Complete GMAT Focus 2026 Overview • 675–705+ Roadmap',
    accentFrom: '#9c4b36',
    accentTo: '#36201c'
  },
  ...CURRICULUM_LESSONS.map((l, idx) => ({
    id: l.id,
    epNumber: `EP ${String(idx + 1).padStart(2, '0')}`,
    exam: 'gmat' as const,
    section: l.section,
    titleTh: l.title.th,
    titleEn: l.title.en,
    subtitleTh: l.summary.th,
    subtitleEn: l.summary.en,
    accentFrom: l.section === 'QR' ? '#9c4b36' : l.section === 'VR' ? '#2563EB' : '#EA580C',
    accentTo: '#36201c'
  }))
];

export const ALL_PODCAST_EPISODES: PodcastEpisode[] = [
  ...PODCAST_EPISODES,
  ...IELTS_PODCAST_EPISODES
];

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
  sourceMode: 'recorded' | 'on-demand' | null;
  audioUrl: string | null;
  error: string | null;
  playEpisode: (episodeId: string, overrideLang?: 'th' | 'en', startSec?: number) => void;
  playContinuousQueue: (overrideLang?: 'th' | 'en', exam?: PodcastExam) => void;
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
  const [sourceMode, setSourceMode] = useState<'recorded' | 'on-demand' | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const loadTokenRef = useRef(0);
  const uploadedMapRef = useRef<Record<string, UploadedAudioMeta>>({});
  const blobUrlRef = useRef<string | null>(null);
  const pendingSeekRef = useRef<number | null>(null);

  const currentEpisode = useMemo(
    () => (currentEpisodeId ? ALL_PODCAST_EPISODES.find((e) => e.id === currentEpisodeId) ?? null : null),
    [currentEpisodeId]
  );

  const activeQueue = useMemo(
    () => (currentEpisode?.exam === 'ielts' ? IELTS_PODCAST_EPISODES : PODCAST_EPISODES),
    [currentEpisode]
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
      audioRef.current?.pause();
      setAudioUrl(null);
      setIsPlaying(false);
      setSourceMode(null);
      setCurrentEpisodeId(episodeId);
      setTrackLangState(lang);
      setDuration(0);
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
        setSourceMode('recorded');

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

      if (episodeId === 'master-overview' || isIeltsEpisodeId(episodeId)) {
        audioRef.current?.pause();
        setAudioUrl(null);
        setIsPlaying(false);
        setIsLoading(false);
        setError(
          isIeltsEpisodeId(episodeId)
            ? 'This IELTS podcast episode has not been uploaded in the selected language yet.'
            : 'This overview has not been uploaded in the selected language yet.'
        );
        return;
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
        setSourceMode('on-demand');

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
      } catch {
        if (token === loadTokenRef.current) {
          setError('Episode unavailable. Try again or listen to the lesson narration.');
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
    (overrideLang?: 'th' | 'en', exam: PodcastExam = 'gmat') => {
      const targetLang = overrideLang ?? trackLang;
      setAutoPlayNext(true);
      const queue = exam === 'ielts' ? IELTS_PODCAST_EPISODES : PODCAST_EPISODES;
      // Resume saved episode if it belongs to this exam and is available
      try {
        const raw = localStorage.getItem(resumeKeyFor(exam));
        if (raw) {
          const saved = JSON.parse(raw) as { id?: string; sec?: number; lang?: string };
          const savedKey = saved.id ? (targetLang === 'en' ? `${saved.id}-en` : saved.id) : '';
          const missingSaved =
            (saved.id === 'master-overview' || isIeltsEpisodeId(saved.id)) &&
            !uploadedMapRef.current[savedKey];
          if (
            !missingSaved &&
            (saved.lang ?? 'th') === targetLang &&
            saved.id &&
            queue.some((e) => e.id === saved.id)
          ) {
            void loadAndPlay(saved.id, targetLang, saved.sec && saved.sec > 5 ? saved.sec : 0);
            return;
          }
        }
      } catch {
        // ignore
      }
      if (exam === 'ielts') {
        const firstUploaded = queue.find(
          (e) => uploadedMapRef.current[targetLang === 'en' ? `${e.id}-en` : e.id]
        );
        void loadAndPlay(firstUploaded ? firstUploaded.id : queue[0].id, targetLang, 0);
        return;
      }
      const firstId =
        !uploadedMapRef.current[targetLang === 'en' ? 'master-overview-en' : 'master-overview']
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
    if (!el || isLoading) return;
    if ((!audioUrl || error) && currentEpisodeId) {
      void loadAndPlay(currentEpisodeId, trackLang);
      return;
    }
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
  }, [audioUrl, isPlaying, isLoading, speed, error, currentEpisodeId, loadAndPlay, trackLang]);

  const pausePlayback = useCallback(() => {
    loadTokenRef.current++;
    setIsLoading(false);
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
    const idx = activeQueue.findIndex((e) => e.id === currentEpisodeId);
    const nextIdx = idx >= 0 ? (idx + 1) % activeQueue.length : 0;
    void loadAndPlay(activeQueue[nextIdx].id, trackLang, 0);
  }, [activeQueue, currentEpisodeId, loadAndPlay, playContinuousQueue, trackLang]);

  const playPrevious = useCallback(() => {
    const el = audioRef.current;
    // Standard Spotify / Apple Podcasts behavior: >4s restarts current episode
    if (el && el.currentTime > 4) {
      seekTo(0);
      return;
    }
    if (!currentEpisodeId) return;
    const idx = activeQueue.findIndex((e) => e.id === currentEpisodeId);
    const prevIdx = idx >= 0 ? (idx - 1 + activeQueue.length) % activeQueue.length : 0;
    void loadAndPlay(activeQueue[prevIdx].id, trackLang, 0);
  }, [activeQueue, currentEpisodeId, loadAndPlay, seekTo, trackLang]);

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

  // Save resume position periodically (namespaced by exam so IELTS never overwrites GMAT)
  useEffect(() => {
    if (!currentEpisodeId || currentTime < 3) return;
    const examKey = resumeKeyFor(isIeltsEpisodeId(currentEpisodeId) ? 'ielts' : 'gmat');
    const timer = window.setTimeout(() => {
      try {
        localStorage.setItem(examKey, JSON.stringify({ id: currentEpisodeId, lang: trackLang, sec: Math.floor(currentTime) }));
      } catch {
        // ignore
      }
    }, 1500);
    return () => window.clearTimeout(timer);
  }, [currentEpisodeId, trackLang, Math.floor(currentTime / 5)]);

  // Wire OS Lock-Screen / Control Center / Android Notification Media Widget (W3C Media Session API)
  useEffect(() => {
    if (typeof navigator === 'undefined' || !('mediaSession' in navigator) || !currentEpisode) return;

    const origin = typeof window !== 'undefined' ? window.location.origin : 'https://elofocus.com';
    const rawTitle = trackLang === 'en' ? currentEpisode.titleEn : currentEpisode.titleTh;
    const title = `${currentEpisode.epNumber} · ${rawTitle.replace(/^EP\s*\d+\s*[:·-]\s*/i, '')}`;
    const album =
      currentEpisode.exam === 'ielts'
        ? trackLang === 'en'
          ? 'IELTS 2026 Band 8+ English Podcasts'
          : 'IELTS 2026 พอดแคสต์ภาษาไทย'
        : trackLang === 'en'
          ? 'GMAT Focus 705+ English Podcasts'
          : 'GMAT Focus 705+ พอดแคสต์ภาษาไทย';

    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title,
        artist: `EloFocus • ${trackLang === 'en' ? 'English' : 'ไทย'}`,
        album,
        artwork: currentEpisode.exam === 'ielts'
          ? [
              { src: `${origin}/elofocus-owl-192.png`, sizes: '192x192', type: 'image/png' },
              { src: `${origin}/elofocus-owl-512.png`, sizes: '512x512', type: 'image/png' }
            ]
          : [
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
      stopVoicePlayback();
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
  }, [currentEpisode, isPlaying, playNext, playPrevious, seekTo, skipBy, speed, trackLang]);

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
    episodes: activeQueue,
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
    sourceMode,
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
        onError={() => {
          if (!audioUrl) return;
          setIsPlaying(false);
          setIsLoading(false);
          setError('Audio unavailable. Try playing this episode again.');
        }}
        onPlay={() => {
          stopVoicePlayback();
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
