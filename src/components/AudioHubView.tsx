import React, { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  FileAudio,
  Gauge,
  Headphones,
  Loader2,
  Play,
  Radio,
  Sparkles,
  Upload
} from 'lucide-react';
import { CURRICULUM_LESSONS } from '../data/curriculum';
import { LESSON_ENRICHMENT } from '../data/lessonDeepContent';
import type { LanguageMode, Lesson } from '../types/gmat';
import { AudioOverviewStudio } from './AudioOverviewStudio';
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
  const [masterUploading, setMasterUploading] = useState(false);
  const [masterAudioUrl, setMasterAudioUrl] = useState<string | null>(null);
  const [masterFilename, setMasterFilename] = useState<string | null>(null);
  const masterInputRef = useRef<HTMLInputElement | null>(null);
  const masterAudioRef = useRef<HTMLAudioElement | null>(null);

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
          setMasterFilename(map['master-overview'].filename || 'GMAT Focus Master Audio');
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
    if (file.size > 18 * 1024 * 1024) {
      window.alert(isThai ? 'ไฟล์ใหญ่เกิน 18 MB กรุณาเลือกไฟล์ .mp3/.m4a/.wav ขนาดไม่เกิน 18 MB' : 'Please upload an audio file under 18 MB.');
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
        refreshUploadedList();
      }
    } finally {
      setMasterUploading(false);
    }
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

      {/* Master NotebookLM Audio Dropzone / Player Card */}
      <div className="card-elevated" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <div>
            <span className="eyebrow" style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              <Headphones size={12} />
              {isThai ? 'ศูนย์รวมพอดแคสต์ในแอป (มือถือ ↔ คอมพ์)' : 'In-App Podcast & NotebookLM Audio Hub'}
            </span>
            <h2 style={{ fontSize: 18.5, fontWeight: 800, marginTop: 2 }}>
              {isThai ? 'ฟังพอดแคสต์ GMAT 705+ ครบทั้ง 10 บทในที่เดียว' : 'Stream All 10 GMAT 705+ Episodes Right Inside the App'}
            </h2>
          </div>

          <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
            <div className="voice-chip-group" style={{ background: 'var(--surface-2)', padding: '4px 8px', borderRadius: 999, border: '1px solid var(--border)' }}>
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
              className="btn btn-secondary btn-sm"
              disabled={masterUploading}
              onClick={() => masterInputRef.current?.click()}
            >
              {masterUploading ? <Loader2 size={14} className="spin-icon" /> : <Upload size={14} />}
              <span>{isThai ? 'อัปโหลดเสียง Master จาก NotebookLM' : 'Upload Master NotebookLM Audio'}</span>
            </button>
          </div>
        </div>

        {masterAudioUrl && (
          <div style={{ padding: 12, borderRadius: 14, background: 'var(--teal-soft)', border: '1px solid var(--teal)', display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 6 }}>
              <strong style={{ fontSize: 13.5, color: 'var(--teal-ink)', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <FileAudio size={15} /> {masterFilename}
              </strong>
              <span className="badge badge-teal">{speed}× Speed</span>
            </div>
            <audio
              ref={masterAudioRef}
              controls
              src={masterAudioUrl}
              onLoadedMetadata={(e) => {
                e.currentTarget.playbackRate = speed;
              }}
              style={{ width: '100%', height: 38 }}
            />
          </div>
        )}
      </div>

      {/* Active Episode Studio Player */}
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
            {isThai ? 'เพลย์ลิสต์พอดแคสต์ทั้ง 10 บท (แตะเพื่อเล่นทันที)' : 'All 10 Lesson Podcast Episodes (Tap to Stream)'}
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
