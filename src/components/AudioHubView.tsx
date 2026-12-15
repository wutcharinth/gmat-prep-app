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
  Headphones,
  Loader2,
  Mic,
  Pause,
  Play,
  Radio,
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
  onSelectLesson?: (lessonId: string) => void;
}

export const AudioHubView: React.FC<AudioHubViewProps> = ({ languageMode, onSelectLesson }) => {
  const isThai = languageMode === 'TH_ASSIST';
  const langKey: 'th' | 'en' = isThai ? 'th' : 'en';

  const [activeLesson, setActiveLesson] = useState<Lesson>(CURRICULUM_LESSONS[0]);
  const [uploadedMap, setUploadedMap] = useState<Record<string, UploadedAudioMeta>>({});
  const [speed, setSpeed] = useState<PlaybackSpeed>(() => getPlaybackSpeed());

  // Master EP 00 GMAT Focus 2026 Overview (Thai) player + synchronized visual story state
  const [masterUploading, setMasterUploading] = useState(false);
  const [masterAudioUrl, setMasterAudioUrl] = useState<string>('/api/lesson-audio?lessonId=master-overview');
  const [masterFilename, setMasterFilename] = useState<string>('GMAT-Focus-2026-Overview-TH.wav');
  const [masterPlaying, setMasterPlaying] = useState(false);
  const [masterTime, setMasterTime] = useState(0);
  const [masterDuration, setMasterDuration] = useState<number>(GMAT_MASTER_OVERVIEW_PODCAST_TH.durationSec);
  const [masterAudioReady, setMasterAudioReady] = useState(true);
  const [showMasterTranscript, setShowMasterTranscript] = useState(true);
  const [copiedTranscript, setCopiedTranscript] = useState(false);

  const masterInputRef = useRef<HTMLInputElement | null>(null);
  const masterAudioRef = useRef<HTMLAudioElement | null>(null);
  const transcriptBoxRef = useRef<HTMLDivElement | null>(null);
  const turnButtonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const turns = GMAT_MASTER_OVERVIEW_PODCAST_TH.turns;

  // Determine the currently active dialogue turn & visual story scene from masterTime
  const activeTurnIndex = useMemo(() => {
    const idx = turns.findIndex((t, i) =>
      i === turns.length - 1
        ? masterTime >= t.startSec
        : masterTime >= t.startSec && masterTime < t.endSec
    );
    return idx >= 0 ? idx : 0;
  }, [masterTime, turns]);

  const activeTurn = turns[activeTurnIndex];

  // Smoothly keep the active spoken transcript turn centered inside its scrollable box (without scrolling the outer page)
  useEffect(() => {
    if (!masterPlaying || !showMasterTranscript) return;
    const box = transcriptBoxRef.current;
    const item = turnButtonRefs.current[activeTurnIndex];
    if (!box || !item) return;
    const targetTop = item.offsetTop - box.offsetTop - box.clientHeight / 2 + item.clientHeight / 2;
    box.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' });
  }, [activeTurnIndex, masterPlaying, showMasterTranscript]);

  useEffect(() => {
    return subscribeVoicePrefs(() => {
      const next = getPlaybackSpeed();
      setSpeed(next);
      if (masterAudioRef.current) masterAudioRef.current.playbackRate = next;
    });
  }, []);

  const refreshUploadedList = () => {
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

  const toggleMasterPlay = () => {
    const el = masterAudioRef.current;
    if (!el) return;
    if (masterPlaying) {
      el.pause();
      setMasterPlaying(false);
    } else {
      el.playbackRate = speed;
      el.play()
        .then(() => setMasterPlaying(true))
        .catch(() => {});
    }
  };

  const seekMasterTo = (sec: number, autoPlay = true) => {
    setMasterTime(sec);
    const el = masterAudioRef.current;
    if (!el) return;
    el.currentTime = sec;
    if (autoPlay) {
      el.playbackRate = speed;
      el.play()
        .then(() => setMasterPlaying(true))
        .catch(() => {});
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

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <input
        ref={masterInputRef}
        type="file"
        accept="audio/*,.mp3,.wav,.m4a,.mp4,.ogg"
        hidden
        onChange={handleUploadMaster}
      />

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

        {/* Embedded Sleek Master Audio Player Bar */}
        {masterAudioReady && (
          <div
            className="podcast-player-bar"
            style={{
              background: '#0F172A',
              borderColor: 'rgba(45, 212, 191, 0.35)'
            }}
          >
            <audio
              ref={masterAudioRef}
              src={masterAudioUrl}
              preload="metadata"
              onTimeUpdate={(e) => setMasterTime(e.currentTarget.currentTime)}
              onLoadedMetadata={(e) => {
                if (e.currentTarget.duration && Number.isFinite(e.currentTarget.duration)) {
                  setMasterDuration(e.currentTarget.duration);
                }
                e.currentTarget.playbackRate = speed;
              }}
              onEnded={() => setMasterPlaying(false)}
              onError={() => setMasterAudioReady(false)}
            />
            <button
              type="button"
              className="podcast-play-btn pressable"
              onClick={toggleMasterPlay}
              aria-label={masterPlaying ? 'Pause master podcast' : 'Play master podcast'}
            >
              {masterPlaying ? <Pause size={18} /> : <Play size={18} style={{ marginLeft: 2 }} />}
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
                  {fmtTime(masterTime)} / {fmtTime(masterDuration)} • {speed}×
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={masterDuration || 285}
                step={0.5}
                value={masterTime}
                onChange={(e) => {
                  const t = Number(e.target.value);
                  setMasterTime(t);
                  if (masterAudioRef.current) masterAudioRef.current.currentTime = t;
                }}
                style={{ width: '100%', accentColor: '#2DD4BF', cursor: 'pointer' }}
              />
            </div>

            <a
              href={masterAudioUrl}
              download={masterFilename}
              className="btn btn-secondary btn-sm"
              style={{ background: 'rgba(255,255,255,0.1)', color: '#FFFFFF', borderColor: 'rgba(255,255,255,0.2)' }}
              title={isThai ? 'ดาวน์โหลดไฟล์เสียง .wav' : 'Download .wav Audio'}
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
            isPlaying={masterPlaying}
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

      {/* Active Lesson Studio Player (10 Core Lessons with Live Visual & Synced Transcript) */}
      <AudioOverviewStudio
        lesson={activeLesson}
        enrichment={LESSON_ENRICHMENT[activeLesson.id]}
        isThai={isThai}
        autoLoadCached
      />

      {/* 10-Episode Interactive Playlist */}
      <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
          <strong style={{ fontSize: 15.5, display: 'inline-flex', alignItems: 'center', gap: 7 }}>
            <Radio size={16} color="var(--teal)" />
            {isThai ? 'เพลย์ลิสต์พอดแคสต์รายบททั้ง 10 บท (แตะเพื่อเล่นทันที)' : 'All 10 Lesson Podcast Episodes (Tap to Stream)'}
          </strong>
          <span className="badge badge-muted">
            <Sparkles size={11} /> {isThai ? 'โหลดไวจาก Cloudflare Cloud' : 'Cached on Cloudflare Cloud'}
          </span>
        </div>

        <div className="grid-2" style={{ gap: 10 }}>
          {CURRICULUM_LESSONS.map((lesson, idx) => {
            const isSelected = lesson.id === activeLesson.id;
            const hasCustom = Boolean(uploadedMap[lesson.id]);
            return (
              <div
                key={lesson.id}
                className="card pressable"
                onClick={() => setActiveLesson(lesson)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') setActiveLesson(lesson);
                }}
                style={{
                  padding: '13px 14px',
                  borderColor: isSelected ? 'var(--teal)' : 'var(--border)',
                  background: isSelected ? 'var(--teal-soft)' : 'var(--surface-2)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 10,
                  cursor: 'pointer'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
                  <span
                    className="loop-num"
                    style={{
                      width: 30,
                      height: 30,
                      minWidth: 30,
                      background: isSelected ? 'var(--teal)' : 'var(--navy)',
                      color: '#FFFFFF',
                      fontSize: 12
                    }}
                  >
                    {isSelected ? <Play size={13} /> : idx + 1}
                  </span>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ display: 'flex', gap: 5, alignItems: 'center', flexWrap: 'wrap', marginBottom: 2 }}>
                      <span className="badge badge-blue" style={{ fontSize: 10 }}>{lesson.section}</span>
                      {hasCustom ? (
                        <span className="badge badge-success" style={{ fontSize: 10 }}>
                          <CheckCircle2 size={10} /> NotebookLM
                        </span>
                      ) : (
                        <span className="badge badge-teal" style={{ fontSize: 10 }}>2-Host AI</span>
                      )}
                    </div>
                    <strong style={{ display: 'block', fontSize: 13.8, color: 'var(--ink)', lineHeight: 1.32 }}>
                      {lesson.title[langKey]}
                    </strong>
                  </div>
                </div>

                {onSelectLesson && (
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectLesson(lesson.id);
                    }}
                    style={{ flexShrink: 0, fontSize: 11.5 }}
                  >
                    {isThai ? 'อ่านบท' : 'Read'}
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
