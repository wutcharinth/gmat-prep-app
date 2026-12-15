import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Copy,
  Download,
  FileText,
  Gauge,
  Globe,
  Headphones,
  Link2,
  ListMusic,
  Loader2,
  Maximize2,
  Mic,
  Pause,
  Play,
  Radio,
  Share2,
  Smartphone,
  Sparkles,
  Upload,
  Volume2
} from 'lucide-react';
import { CURRICULUM_LESSONS } from '../data/curriculum';
import { LESSON_ENRICHMENT } from '../data/lessonDeepContent';
import { GMAT_MASTER_OVERVIEW_PODCAST_TH } from '../data/masterPodcastOverview';
import type { LanguageMode, Lesson } from '../types/gmat';
import { AudioOverviewStudio } from './AudioOverviewStudio';
import { PodcastVisualNarrative } from './PodcastVisualNarrative';
import { buildPodcastShareUrl, shareOrCopyPodcastUrl } from '../utils/sharePodcast';
import { usePodcastPlayer } from '../context/PodcastPlayerContext';
import {
  getPlaybackSpeed,
  PLAYBACK_SPEEDS,
  setPlaybackSpeed,
  subscribeVoicePrefs,
  type PlaybackSpeed
} from '../utils/voice';

interface UploadedAudioMeta {
  lessonId: string;
  filename?: string;
  sizeBytes?: number;
  uploadedAt?: number;
}

interface AudioHubViewProps {
  languageMode: LanguageMode;
  initialPodcastId?: string | null;
  onSelectLesson?: (lessonId: string) => void;
}

export const AudioHubView: React.FC<AudioHubViewProps> = ({
  languageMode,
  initialPodcastId = null,
  onSelectLesson
}) => {
  const isThai = languageMode === 'TH_ASSIST';
  const langKey: 'th' | 'en' = isThai ? 'th' : 'en';
  const initialIsEn = Boolean(initialPodcastId?.endsWith('-en'));
  const normalizedInitialId = initialPodcastId ? initialPodcastId.replace(/-en$/, '') : null;

  const globalPlayer = usePodcastPlayer();

  const [podcastLang, setPodcastLang] = useState<'th' | 'en'>(() => (initialIsEn ? 'en' : isThai ? 'th' : 'en'));
  const [activeLesson, setActiveLesson] = useState<Lesson>(() => {
    if (normalizedInitialId && normalizedInitialId !== 'master-overview') {
      const matched = CURRICULUM_LESSONS.find((l) => l.id === normalizedInitialId);
      if (matched) return matched;
    }
    return CURRICULUM_LESSONS[0];
  });
  const [uploadedMap, setUploadedMap] = useState<Record<string, UploadedAudioMeta>>({});
  const [speed, setSpeed] = useState<PlaybackSpeed>(() => getPlaybackSpeed());

  // Share button feedback state (tracks which podcastId was just copied/shared)
  const [sharedId, setSharedId] = useState<string | null>(null);

  // Master EP 00 GMAT Focus 2026 Overview (Thai) player + synchronized visual story state
  const [masterUploading, setMasterUploading] = useState(false);
  const [masterAudioUrl, setMasterAudioUrl] = useState<string>('/api/lesson-audio?lessonId=master-overview');
  const [masterFilename, setMasterFilename] = useState<string>('GMAT-Focus-2026-Overview-TH.wav');
  const [masterPlaying, setMasterPlaying] = useState(false);
  const [masterTime, setMasterTime] = useState(0);
  const masterDuration = GMAT_MASTER_OVERVIEW_PODCAST_TH.durationSec;
  const [masterAudioReady, setMasterAudioReady] = useState(true);
  const [showMasterTranscript, setShowMasterTranscript] = useState(true);
  const [copiedTranscript, setCopiedTranscript] = useState(false);

  const masterInputRef = useRef<HTMLInputElement | null>(null);
  const masterAudioRef = useRef<HTMLAudioElement | null>(null);
  const transcriptBoxRef = useRef<HTMLDivElement | null>(null);
  const turnButtonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const studioSectionRef = useRef<HTMLDivElement | null>(null);

  const turns = GMAT_MASTER_OVERVIEW_PODCAST_TH.turns;

  // Pause local EP 00 <audio> whenever the global Spotify-style player starts so two audios never overlap
  useEffect(() => {
    if (globalPlayer.isPlaying && masterAudioRef.current && !masterAudioRef.current.paused) {
      masterAudioRef.current.pause();
      setMasterPlaying(false);
    }
  }, [globalPlayer.isPlaying]);

  // If user opened a deep link to a specific lesson podcast (?podcast=qr-number-properties or -en), scroll right to its player
  useEffect(() => {
    if (!normalizedInitialId || normalizedInitialId === 'master-overview') return;
    const matched = CURRICULUM_LESSONS.find((l) => l.id === normalizedInitialId);
    if (!matched) return;
    setActiveLesson(matched);
    if (initialIsEn) setPodcastLang('en');
    const timer = window.setTimeout(() => {
      studioSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 280);
    return () => window.clearTimeout(timer);
  }, [normalizedInitialId, initialIsEn]);

  const handleShareEpisode = async (podcastId: string, title: string) => {
    await shareOrCopyPodcastUrl(podcastId, title, isThai);
    setSharedId(podcastId);
    window.setTimeout(() => {
      setSharedId((curr) => (curr === podcastId ? null : curr));
    }, 2400);
  };

  const handleSelectActiveLesson = (lesson: Lesson, overrideLang?: 'th' | 'en') => {
    const targetLang = overrideLang ?? podcastLang;
    if (overrideLang) setPodcastLang(overrideLang);
    setActiveLesson(lesson);
    try {
      const shareKey = targetLang === 'en' ? `${lesson.id}-en` : lesson.id;
      const nextUrl = `/?podcast=${encodeURIComponent(shareKey)}`;
      window.history.replaceState(null, '', nextUrl);
    } catch {
      // ignore history errors
    }
  };

  // Determine the currently active dialogue turn & visual story scene from masterTime (sync with global EP 00 if playing there!)
  const effectiveMasterTime =
    globalPlayer.currentEpisode?.id === 'master-overview' ? globalPlayer.currentTime : masterTime;
  const effectiveMasterPlaying =
    globalPlayer.currentEpisode?.id === 'master-overview' ? globalPlayer.isPlaying : masterPlaying;

  const activeTurnIndex = useMemo(() => {
    const idx = turns.findIndex((t, i) =>
      i === turns.length - 1
        ? effectiveMasterTime >= t.startSec
        : effectiveMasterTime >= t.startSec && effectiveMasterTime < t.endSec
    );
    return idx >= 0 ? idx : 0;
  }, [effectiveMasterTime, turns]);

  const activeTurn = turns[activeTurnIndex];

  // Smoothly keep the active spoken transcript turn centered inside its scrollable box (without scrolling the outer page)
  useEffect(() => {
    if (!effectiveMasterPlaying || !showMasterTranscript) return;
    const box = transcriptBoxRef.current;
    const item = turnButtonRefs.current[activeTurnIndex];
    if (!box || !item) return;
    const targetTop = item.offsetTop - box.offsetTop - box.clientHeight / 2 + item.clientHeight / 2;
    box.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' });
  }, [activeTurnIndex, effectiveMasterPlaying, showMasterTranscript]);

  useEffect(() => {
    return subscribeVoicePrefs(() => {
      const next = getPlaybackSpeed();
      setSpeed(next);
      if (masterAudioRef.current) masterAudioRef.current.playbackRate = next;
    });
  }, []);

  const refreshUploadedList = () => {
    globalPlayer.refreshUploadedMap();
    fetch('/api/lesson-audio?list=1', { cache: 'no-store' })
      .then((r) => r.json())
      .then((d: { items?: UploadedAudioMeta[] }) => {
        const map: Record<string, UploadedAudioMeta> = {};
        (d.items || []).forEach((it) => {
          map[it.lessonId] = it;
        });
        setUploadedMap(map);
        if (map['master-overview']) {
          setMasterAudioUrl(
            `/api/lesson-audio?lessonId=master-overview&v=${map['master-overview'].uploadedAt || 1}`
          );
          setMasterFilename(map['master-overview'].filename || 'GMAT-Focus-2026-Overview-TH.wav');
          setMasterAudioReady(true);
        }
      })
      .catch(() => {});
  };

  useEffect(() => {
    refreshUploadedList();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleUploadMaster = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (file.size > 23 * 1024 * 1024) {
      window.alert(
        isThai
          ? 'ไฟล์ใหญ่เกิน 23 MB กรุณาเลือกไฟล์ .m4a/.mp3/.wav ขนาดไม่เกิน 23 MB'
          : 'Please upload an audio file under 23 MB.'
      );
      return;
    }
    setMasterUploading(true);
    try {
      const form = new FormData();
      form.append('lessonId', 'master-overview');
      form.append('file', file);
      const r = await fetch('/api/lesson-audio?lessonId=master-overview', {
        method: 'POST',
        body: form
      });
      if (r.ok) {
        setMasterPlaying(false);
        refreshUploadedList();
      }
    } finally {
      setMasterUploading(false);
    }
  };

  // Route EP 00 Play/Seek through the global continuous player so lock-screen widget & continuous queue work automatically!
  const toggleMasterPlay = () => {
    if (globalPlayer.currentEpisode?.id === 'master-overview') {
      globalPlayer.togglePlay();
    } else {
      globalPlayer.playEpisode('master-overview', 'th', masterTime);
    }
  };

  const seekMasterTo = (sec: number, autoPlay = true) => {
    setMasterTime(sec);
    if (globalPlayer.currentEpisode?.id === 'master-overview') {
      globalPlayer.seekTo(sec);
      if (autoPlay && !globalPlayer.isPlaying) globalPlayer.togglePlay();
    } else if (autoPlay) {
      globalPlayer.playEpisode('master-overview', 'th', sec);
    }
  };

  const fmtTime = (sec: number) => {
    const s = Math.floor(sec || 0);
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  };

  const buildPlainTranscript = () =>
    [
      GMAT_MASTER_OVERVIEW_PODCAST_TH.titleTh,
      '====================================================',
      '',
      ...turns.map(
        (t, idx) =>
          `[${fmtTime(t.startSec)} - ${fmtTime(t.endSec)}] ${idx + 1}. ${t.speaker === 'MaleHost' ? 'Male Voice' : 'Female Voice'} (${t.chapter}):\n${t.text}\n`
      )
    ].join('\n');

  const handleCopyTranscript = async () => {
    const text = buildPlainTranscript();
    try {
      await navigator.clipboard.writeText(text);
      setCopiedTranscript(true);
      window.setTimeout(() => setCopiedTranscript(false), 2200);
    } catch {
      handleDownloadTranscript();
    }
  };

  const handleDownloadTranscript = () => {
    const blob = new Blob([buildPlainTranscript()], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'GMAT-Focus-2026-Overview-TH-Transcript.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  const ep00ShareUrl = buildPodcastShareUrl('master-overview');
  const thUploadedCount = CURRICULUM_LESSONS.filter((l) => Boolean(uploadedMap[l.id])).length;
  const enUploadedCount = CURRICULUM_LESSONS.filter((l) => Boolean(uploadedMap[`${l.id}-en`])).length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <input
        ref={masterInputRef}
        type="file"
        accept="audio/*,.mp3,.wav,.m4a,.mp4,.ogg"
        hidden
        onChange={handleUploadMaster}
      />

      {/* SPOTIFY / YOUTUBE MUSIC CONTINUOUS SERIES HERO */}
      <div className="sp-hub-hero">
        <div className="sp-hub-hero-top">
          <img
            src="/podcast-cover-192.png"
            alt="GMAT Focus 705+ Audio Series"
            className="sp-hub-cover"
          />
          <div style={{ flex: 1, minWidth: 210 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap', marginBottom: 4 }}>
              <span className="badge badge-teal" style={{ fontSize: 10.5 }}>
                <ListMusic size={11} /> {isThai ? 'เพลย์ลิสต์เล่นต่อเนื่อง • สไตล์ Spotify' : 'Continuous Series • Spotify Style'}
              </span>
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 4,
                  fontSize: 10.8,
                  fontWeight: 700,
                  color: '#5EEAD4',
                  background: 'rgba(45, 212, 191, 0.14)',
                  border: '1px solid rgba(45, 212, 191, 0.35)',
                  padding: '2px 8px',
                  borderRadius: 999
                }}
              >
                <Smartphone size={11} />
                {isThai ? 'ปิดหน้าจอฟังต่อ + คุมบนหน้าจอล็อกได้' : 'Background & Lock-Screen Widget'}
              </span>
            </div>

            <h2 style={{ fontSize: 21, fontWeight: 900, lineHeight: 1.22, color: '#FFFFFF' }}>
              {isThai ? 'GMAT Focus 705+ พอดแคสต์ครบชุด (EP 00 – EP 10)' : 'GMAT Focus 705+ Complete Audio Series (EP 00 – EP 10)'}
            </h2>
            <p style={{ fontSize: 13, color: '#CBD5E1', marginTop: 4, lineHeight: 1.48 }}>
              {isThai
                ? `เล่นต่อเนื่องครบทั้ง 11 ตอน (TH ${thUploadedCount}/10 บท + EP 00 • EN ${enUploadedCount}/10 บท) ปรับความเร็ว 0.75×–1.75× ตั้งเวลาปิด และล็อกหน้าจอมือถือฟังระหว่างเดินทางได้ทันที`
                : `Stream all 11 episodes continuously (TH ${thUploadedCount}/10 + EP 00 • EN ${enUploadedCount}/10) with persistent mini-player, lock-screen controls, sleep timer & synced transcript.`}
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn btn-primary btn-sheen hover-lift"
              style={{
                borderRadius: 999,
                padding: '10px 20px',
                background: '#2DD4BF',
                color: '#05262B',
                fontWeight: 800,
                boxShadow: '0 8px 22px rgba(45, 212, 191, 0.35)'
              }}
              onClick={() => {
                if (globalPlayer.currentEpisode) {
                  globalPlayer.togglePlay();
                } else {
                  globalPlayer.playContinuousQueue(podcastLang);
                }
              }}
            >
              {globalPlayer.isPlaying ? <Pause size={16} /> : <Play size={16} />}
              <span>
                {globalPlayer.isPlaying
                  ? isThai ? 'พักการเล่นชั่วคราว' : 'Pause Continuous Play'
                  : globalPlayer.currentEpisode
                    ? isThai ? 'เล่นต่อจากจุดเดิม' : 'Resume Queue'
                    : isThai ? 'เล่นต่อเนื่องทั้งหมด (11 ตอน)' : 'Play Continuous Queue (11 EPs)'}
              </span>
            </button>

            {globalPlayer.currentEpisode && (
              <button
                type="button"
                className="podcast-export-btn"
                style={{ padding: '9px 13px', borderRadius: 999 }}
                onClick={() => globalPlayer.setExpanded(true)}
              >
                <Maximize2 size={13} color="#5EEAD4" />
                <span>{isThai ? 'เปิดหน้าจอเต็ม (Now Playing)' : 'Open Now Playing'}</span>
              </button>
            )}
          </div>

          {/* Language Track Pill Switcher right in Hero */}
          <div className="podcast-speed-bar" role="tablist" aria-label="Series language track">
            <Globe size={13} color="#5EEAD4" />
            <button
              type="button"
              className={`podcast-speed-pill ${podcastLang === 'th' ? 'active' : ''}`}
              onClick={() => {
                setPodcastLang('th');
                if (globalPlayer.currentEpisode) globalPlayer.setTrackLang('th');
              }}
              style={{ padding: '5px 11px', display: 'inline-flex', alignItems: 'center', gap: 5 }}
            >
              <span>Thai (TH)</span>
              <span className="mono" style={{ fontSize: 10.5, opacity: 0.85 }}>{thUploadedCount}/10</span>
            </button>
            <button
              type="button"
              className={`podcast-speed-pill ${podcastLang === 'en' ? 'active' : ''}`}
              onClick={() => {
                setPodcastLang('en');
                if (globalPlayer.currentEpisode) globalPlayer.setTrackLang('en');
              }}
              style={{ padding: '5px 11px', display: 'inline-flex', alignItems: 'center', gap: 5 }}
            >
              <span>English (EN)</span>
              <span className="mono" style={{ fontSize: 10.5, opacity: 0.85 }}>{enUploadedCount}/10</span>
            </button>
          </div>
        </div>
      </div>

      {/* EP 00 Featured Master Overview Visual Story Podcast Theater */}
      <div
        className="card-elevated"
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
          background: 'linear-gradient(135deg, rgba(13, 148, 136, 0.08) 0%, var(--surface) 58%)',
          border: '1.5px solid var(--teal)'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 10 }}>
          <div style={{ minWidth: 0, flex: '1 1 260px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap', marginBottom: 4 }}>
              <span className="badge badge-success">
                <CheckCircle2 size={11} /> {isThai ? 'Google NotebookLM • 24:05 นาที • ภาพเล่าเรื่อง + ถอดเสียงซิงค์' : 'Google NotebookLM • 24:05 • Visual Story + Synced Transcript'}
              </span>
              <span className="badge badge-teal">
                <Headphones size={11} /> Male &amp; Female Voices
              </span>
            </div>
            <h2 style={{ fontSize: 18.5, fontWeight: 800, lineHeight: 1.3 }}>
              {isThai ? GMAT_MASTER_OVERVIEW_PODCAST_TH.titleTh : GMAT_MASTER_OVERVIEW_PODCAST_TH.titleEn}
            </h2>
            <p style={{ fontSize: 13.2, color: 'var(--ink-soft)', marginTop: 4, lineHeight: 1.5 }}>
              {isThai ? GMAT_MASTER_OVERVIEW_PODCAST_TH.subtitleTh : GMAT_MASTER_OVERVIEW_PODCAST_TH.subtitleEn}
            </p>
          </div>

          <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
            <div
              className="voice-chip-group"
              style={{
                background: 'var(--surface-2)',
                padding: '4px 8px',
                borderRadius: 999,
                border: '1px solid var(--border)'
              }}
            >
              <Gauge size={13} color="var(--teal)" />
              {PLAYBACK_SPEEDS.map((s) => (
                <button
                  key={s}
                  type="button"
                  className={`voice-mini-pill mono ${speed === s ? 'active' : ''}`}
                  onClick={() => setPlaybackSpeed(s)}
                >
                  {s}×
                </button>
              ))}
            </div>

            <button
              type="button"
              className={`btn btn-sm ${sharedId === 'master-overview' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() =>
                handleShareEpisode(
                  'master-overview',
                  isThai ? GMAT_MASTER_OVERVIEW_PODCAST_TH.titleTh : GMAT_MASTER_OVERVIEW_PODCAST_TH.titleEn
                )
              }
              title={ep00ShareUrl}
            >
              {sharedId === 'master-overview' ? <Check size={14} /> : <Share2 size={14} />}
              <span>
                {sharedId === 'master-overview'
                  ? isThai ? 'คัดลอกลิงก์แล้ว!' : 'Link Copied!'
                  : isThai ? 'แชร์ลิงก์ EP 00' : 'Share EP 00'}
              </span>
            </button>

            <button
              type="button"
              className="btn btn-ghost btn-sm"
              disabled={masterUploading}
              onClick={() => masterInputRef.current?.click()}
              title={isThai ? 'อัปโหลดไฟล์เสียงอื่นมาแทนที่ (ไม่บังคับ)' : 'Optional: upload custom audio'}
              style={{ fontSize: 12 }}
            >
              {masterUploading ? <Loader2 size={13} className="spin-icon" /> : <Upload size={13} />}
              <span>{isThai ? 'อัปโหลดเสียงเอง' : 'Custom Audio'}</span>
            </button>
          </div>
        </div>

        {/* Direct Copyable Share URL Pill for EP 00 */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 8,
            flexWrap: 'wrap',
            padding: '6px 10px',
            borderRadius: 10,
            background: 'var(--surface-2)',
            border: '1px solid var(--border)',
            fontSize: 11.8
          }}
        >
          <span
            className="mono"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              color: 'var(--ink-2)',
              minWidth: 0,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
              flex: '1 1 200px'
            }}
          >
            <Link2 size={13} color="var(--teal)" style={{ flexShrink: 0 }} />
            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{ep00ShareUrl}</span>
          </span>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            style={{ padding: '3px 8px', fontSize: 11.5 }}
            onClick={() =>
              handleShareEpisode(
                'master-overview',
                isThai ? GMAT_MASTER_OVERVIEW_PODCAST_TH.titleTh : GMAT_MASTER_OVERVIEW_PODCAST_TH.titleEn
              )
            }
          >
            {sharedId === 'master-overview' ? <Check size={12} color="var(--success)" /> : <Copy size={12} />}
            <span>{sharedId === 'master-overview' ? (isThai ? 'คัดลอกแล้ว' : 'Copied') : (isThai ? 'คัดลอก URL' : 'Copy URL')}</span>
          </button>
        </div>

        {/* Embedded Sleek Master Audio Player Bar (synced to Global Continuous Player + Lock-Screen Widget) */}
        {masterAudioReady && (
          <div
            className="podcast-player-bar"
            style={{
              background: '#0F172A',
              borderColor: 'rgba(45, 212, 191, 0.35)'
            }}
          >
            <button
              type="button"
              className="podcast-play-btn pressable"
              onClick={toggleMasterPlay}
              aria-label={effectiveMasterPlaying ? 'Pause master podcast' : 'Play master podcast'}
            >
              {effectiveMasterPlaying ? <Pause size={18} /> : <Play size={18} style={{ marginLeft: 2 }} />}
            </button>

            <div style={{ flex: 1, minWidth: 0 }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  fontSize: 11.8,
                  color: '#CBD5E1',
                  marginBottom: 4,
                  gap: 6
                }}
              >
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 5,
                    fontWeight: 700,
                    color: '#5EEAD4',
                    minWidth: 0,
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    whiteSpace: 'nowrap'
                  }}
                >
                  <Volume2 size={13} style={{ flexShrink: 0 }} />
                  {isThai ? 'GMAT Focus 2026 Overview (ไทย)' : masterFilename}
                </span>
                <span className="mono" style={{ flexShrink: 0, fontSize: 11 }}>
                  {fmtTime(effectiveMasterTime)} / {fmtTime(globalPlayer.currentEpisode?.id === 'master-overview' && globalPlayer.duration > 0 ? globalPlayer.duration : masterDuration)} • {speed}×
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={(globalPlayer.currentEpisode?.id === 'master-overview' && globalPlayer.duration > 0 ? globalPlayer.duration : masterDuration) || 1445}
                step={0.5}
                value={effectiveMasterTime}
                onChange={(e) => {
                  const t = Number(e.target.value);
                  seekMasterTo(t, effectiveMasterPlaying);
                }}
                style={{ width: '100%', accentColor: '#2DD4BF', cursor: 'pointer' }}
              />
            </div>

            <a
              href={masterAudioUrl}
              download={masterFilename}
              className="btn btn-secondary btn-sm"
              style={{ background: 'rgba(255,255,255,0.1)', color: '#FFFFFF', borderColor: 'rgba(255,255,255,0.2)' }}
              title={isThai ? 'ดาวน์โหลดไฟล์เสียง' : 'Download Audio'}
            >
              <Download size={14} />
            </a>
          </div>
        )}

        {/* Split Synchronized Visual Storyboard + Interactive Timestamped Transcript */}
        <div className="ep00-story-layout">
          <PodcastVisualNarrative
            activeSceneId={activeTurn.sceneId}
            activeTurn={activeTurn}
            activeTurnIndex={activeTurnIndex}
            totalTurns={turns.length}
            isPlaying={effectiveMasterPlaying}
            isThai={isThai}
            onSelectScene={(sec) => seekMasterTo(sec, true)}
          />

          {/* Live Synced Transcript Column */}
          <div className="transcript-panel">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 6 }}>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                style={{ padding: '4px 6px', fontSize: 12.5 }}
                onClick={() => setShowMasterTranscript((v) => !v)}
              >
                <FileText size={14} color="var(--teal)" />
                <strong>{isThai ? `ถอดเสียงตามเวลาจริง (${turns.length} ช่วง)` : `Synced Transcript (${turns.length})`}</strong>
                {showMasterTranscript ? <ChevronUp size={13} /> : <ChevronDown size={13} />}
              </button>

              <div style={{ display: 'flex', gap: 4 }}>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  style={{ padding: '4px 8px', fontSize: 11.5 }}
                  onClick={handleCopyTranscript}
                >
                  {copiedTranscript ? <Check size={12} color="var(--success)" /> : <Copy size={12} />}
                  <span>{copiedTranscript ? (isThai ? 'คัดลอกแล้ว' : 'Copied') : (isThai ? 'คัดลอก' : 'Copy')}</span>
                </button>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  style={{ padding: '4px 8px', fontSize: 11.5 }}
                  onClick={handleDownloadTranscript}
                  title={isThai ? 'ดาวน์โหลดบทถอดเสียง .txt' : 'Download transcript .txt'}
                >
                  <Download size={12} />
                  <span>.txt</span>
                </button>
              </div>
            </div>

            {showMasterTranscript && (
              <div ref={transcriptBoxRef} className="transcript-scroll">
                {turns.map((turn, idx) => {
                  const isActive = idx === activeTurnIndex;
                  const isMale = turn.speaker === 'MaleHost';
                  return (
                    <button
                      key={idx}
                      ref={(el) => {
                        turnButtonRefs.current[idx] = el;
                      }}
                      type="button"
                      className={`transcript-turn-btn ${isActive ? 'active' : ''}`}
                      onClick={() => seekMasterTo(turn.startSec, true)}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', gap: 6 }}>
                        <span
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 5,
                            fontSize: 11,
                            fontWeight: 800,
                            color: isMale ? 'var(--teal-ink)' : 'var(--coral)',
                            textTransform: 'uppercase'
                          }}
                        >
                          <Mic size={11} />
                          {isMale ? 'Male Voice' : 'Female Voice'}
                          {isActive && masterPlaying && (
                            <span className="eq-bars" aria-hidden="true">
                              <i />
                              <i />
                              <i />
                            </span>
                          )}
                        </span>
                        <span
                          className="mono"
                          style={{
                            fontSize: 10.5,
                            fontWeight: 700,
                            padding: '2px 6px',
                            borderRadius: 6,
                            background: isActive ? 'var(--teal)' : 'var(--surface)',
                            color: isActive ? '#FFFFFF' : 'var(--muted)'
                          }}
                        >
                          {fmtTime(turn.startSec)}
                        </span>
                      </div>
                      <span style={{ fontSize: 11, fontWeight: 700, color: 'var(--teal-dark)' }}>
                        {turn.chapter}
                      </span>
                      <p style={{ fontSize: 12.8, color: 'var(--ink)', lineHeight: 1.52, marginTop: 1 }}>
                        {turn.text}
                      </p>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Dual-Language Podcast Track Bar (Thai vs English across all 10 NotebookLM Episodes) */}
      <div
        className="card"
        style={{
          padding: '12px 16px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 10
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Globe size={17} color="var(--teal)" />
          <div>
            <strong style={{ fontSize: 14.5, display: 'block', lineHeight: 1.25 }}>
              {isThai ? 'เลือกภาษาพอดแคสต์รายบท (NotebookLM 10 บท)' : 'Lesson Podcast Track Language (All 10 Episodes)'}
            </strong>
            <span style={{ fontSize: 12, color: 'var(--muted)' }}>
              {isThai
                ? 'สลับฟังได้ทั้งพอดแคสต์ภาษาไทยและภาษาอังกฤษแยกอิสระ ไม่ทับไฟล์กัน'
                : 'Switch seamlessly between full Thai and English NotebookLM podcasts.'}
            </span>
          </div>
        </div>

        <div className="seg-tabs" role="tablist" aria-label="Podcast language track">
          <button
            type="button"
            className={`seg-tab ${podcastLang === 'th' ? 'active' : ''}`}
            onClick={() => handleSelectActiveLesson(activeLesson, 'th')}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
          >
            <span>{isThai ? 'พอดแคสต์ไทย (TH)' : 'Thai (TH)'}</span>
            <span className="mono" style={{ fontSize: 11, opacity: 0.85 }}>
              {CURRICULUM_LESSONS.filter((l) => Boolean(uploadedMap[l.id])).length}/10
            </span>
          </button>
          <button
            type="button"
            className={`seg-tab ${podcastLang === 'en' ? 'active' : ''}`}
            onClick={() => handleSelectActiveLesson(activeLesson, 'en')}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
          >
            <span>English (EN)</span>
            <span className="mono" style={{ fontSize: 11, opacity: 0.85 }}>
              {CURRICULUM_LESSONS.filter((l) => Boolean(uploadedMap[`${l.id}-en`])).length}/10
            </span>
          </button>
        </div>
      </div>

      {/* Active Lesson Studio Player (10 Core Lessons with Live Visual, Synced Transcript & Share URL) */}
      <div ref={studioSectionRef} style={{ scrollMarginTop: 76 }}>
        <AudioOverviewStudio
          lesson={activeLesson}
          enrichment={LESSON_ENRICHMENT[activeLesson.id]}
          isThai={isThai}
          podcastLang={podcastLang}
          onPodcastLangChange={(next) => handleSelectActiveLesson(activeLesson, next)}
          onAudioUploaded={refreshUploadedList}
          autoLoadCached
        />
      </div>

      {/* 10-Episode Spotify-Style Continuous Playlist with Live Playing EQ, TH/EN Status Badges & Share URL */}
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
          <strong style={{ fontSize: 15.5, display: 'inline-flex', alignItems: 'center', gap: 7 }}>
            <Radio size={16} color="var(--teal)" />
            {podcastLang === 'en'
              ? isThai
                ? 'เพลย์ลิสต์พอดแคสต์ภาษาอังกฤษทั้ง 10 บท (แตะเล่นต่อเนื่อง)'
                : 'All 10 Lesson Episodes — Continuous Queue (EN)'
              : isThai
                ? 'เพลย์ลิสต์พอดแคสต์รายบททั้ง 10 บท (แตะเล่นต่อเนื่อง)'
                : 'All 10 Lesson Episodes — Continuous Queue (TH)'}
          </strong>
          <span className="badge badge-muted">
            <Sparkles size={11} /> {isThai ? 'เล่นต่อเนื่อง + ล็อกหน้าจอได้' : 'Auto-Next + Lock-Screen Ready'}
          </span>
        </div>

        <div className="grid-2" style={{ gap: 10 }}>
          {CURRICULUM_LESSONS.map((lesson, idx) => {
            const isSelected = lesson.id === activeLesson.id;
            const isGlobalActive = globalPlayer.currentEpisode?.id === lesson.id;
            const isGlobalPlaying = isGlobalActive && globalPlayer.isPlaying;
            const hasThNlm = Boolean(uploadedMap[lesson.id]);
            const hasEnNlm = Boolean(uploadedMap[`${lesson.id}-en`]);
            const shareKey = podcastLang === 'en' ? `${lesson.id}-en` : lesson.id;
            const isJustShared = sharedId === shareKey;
            return (
              <div
                key={lesson.id}
                className="card pressable"
                onClick={() => {
                  handleSelectActiveLesson(lesson);
                  if (isGlobalActive) {
                    globalPlayer.togglePlay();
                  } else {
                    globalPlayer.playEpisode(lesson.id, podcastLang, 0);
                  }
                }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    handleSelectActiveLesson(lesson);
                    globalPlayer.playEpisode(lesson.id, podcastLang, 0);
                  }
                }}
                style={{
                  padding: '13px 14px',
                  borderColor: isGlobalActive || isSelected ? 'var(--teal)' : 'var(--border)',
                  background: isGlobalActive ? 'var(--teal-soft)' : isSelected ? 'var(--surface)' : 'var(--surface-2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 8,
                  cursor: 'pointer'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
                  <span
                    className="loop-num"
                    style={{
                      width: 34,
                      height: 34,
                      minWidth: 34,
                      background: isGlobalActive ? 'var(--teal)' : isSelected ? 'var(--navy-2)' : 'var(--navy)',
                      color: '#FFFFFF',
                      fontSize: 12
                    }}
                  >
                    {isGlobalPlaying ? (
                      <span className="eq-bars" aria-hidden="true">
                        <i />
                        <i />
                        <i />
                      </span>
                    ) : isGlobalActive ? (
                      <Play size={14} style={{ marginLeft: 2 }} />
                    ) : (
                      idx + 1
                    )}
                  </span>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ display: 'flex', gap: 5, alignItems: 'center', flexWrap: 'wrap', marginBottom: 2 }}>
                      <span className="badge badge-blue" style={{ fontSize: 10 }}>{lesson.section}</span>
                      {hasThNlm && (
                        <span className="badge badge-success" style={{ fontSize: 10 }}>
                          <CheckCircle2 size={10} /> TH
                        </span>
                      )}
                      {hasEnNlm ? (
                        <span className="badge badge-success" style={{ fontSize: 10 }}>
                          <CheckCircle2 size={10} /> EN
                        </span>
                      ) : (
                        <span className="badge badge-muted" style={{ fontSize: 10 }}>
                          EN • AI
                        </span>
                      )}
                    </div>
                    <strong style={{ display: 'block', fontSize: 13.8, color: isGlobalActive ? 'var(--teal-dark)' : 'var(--ink)', lineHeight: 1.32 }}>
                      {podcastLang === 'en' ? lesson.title.en : lesson.title[langKey]}
                    </strong>
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: 4, flexShrink: 0 }}>
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      void handleShareEpisode(
                        shareKey,
                        `${podcastLang === 'en' ? lesson.title.en : lesson.title[langKey]} (${podcastLang.toUpperCase()})`
                      );
                    }}
                    title={buildPodcastShareUrl(shareKey)}
                    aria-label={`Share ${lesson.title.en}`}
                    style={{
                      padding: '6px 8px',
                      fontSize: 11.5,
                      color: isJustShared ? 'var(--success)' : 'var(--teal-dark)'
                    }}
                  >
                    {isJustShared ? <Check size={14} /> : <Share2 size={14} />}
                    {isJustShared && <span>{isThai ? 'คัดลอกแล้ว' : 'Copied'}</span>}
                  </button>

                  {onSelectLesson && (
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectLesson(lesson.id);
                      }}
                      style={{ flexShrink: 0, fontSize: 11.5, padding: '6px 8px' }}
                    >
                      {isThai ? 'อ่านบท' : 'Read'}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
