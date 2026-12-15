import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  FileAudio,
  FileText,
  Gauge,
  Globe,
  Headphones,
  Link2,
  ListMusic,
  Loader2,
  MessageSquare,
  Mic,
  Pause,
  Play,
  Radio,
  Send,
  Share2,
  Sparkles,
  Trash2,
  Upload,
  Volume2
} from 'lucide-react';
import type { Lesson } from '../types/gmat';
import type { LessonEnrichment } from '../data/lessonDeepContent';
import { LessonVisual } from './LessonVisual';
import { buildPodcastShareUrl, shareOrCopyPodcastUrl } from '../utils/sharePodcast';
import { usePodcastPlayer } from '../context/PodcastPlayerContext';
import {
  getPlaybackSpeed,
  PLAYBACK_SPEEDS,
  setPlaybackSpeed,
  subscribeVoicePrefs,
  type PlaybackSpeed
} from '../utils/voice';

interface DialogueTurn {
  speaker: 'MaleHost' | 'FemaleHost' | string;
  text: string;
  style?: string;
  startSec?: number;
  endSec?: number;
  chapter?: string;
  keyTakeaway?: string;
}

type PodcastFormat = 'deep_dive' | 'brief' | 'trap_quiz';

interface UploadedAudioMeta {
  lessonId: string;
  filename?: string;
  sizeBytes?: number;
  uploadedAt?: number;
}

interface AudioOverviewStudioProps {
  lesson: Lesson;
  enrichment?: LessonEnrichment;
  isThai: boolean;
  autoLoadCached?: boolean;
  podcastLang?: 'th' | 'en';
  onPodcastLangChange?: (lang: 'th' | 'en') => void;
  onAudioUploaded?: () => void;
}

function base64ToBlobUrl(b64: string, mimeType: string): string {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return URL.createObjectURL(new Blob([bytes], { type: mimeType }));
}

function buildNotebookLmMarkdown(lesson: Lesson, enrichment: LessonEnrichment | undefined, isThai: boolean): string {
  const langKey = isThai ? 'th' : 'en';
  const lines: string[] = [
    `# GMAT Focus 705+ Study Source: ${lesson.title.en}`,
    isThai ? `## ${lesson.title.th}` : '',
    '',
    '## Overview & Intuition',
    lesson.summary[langKey],
    enrichment ? `\n**705+ Mental Model:** ${enrichment.intuition[langKey]}` : '',
    '',
    '## Core Rules',
    ...lesson.keyRules.map((r, i) => `${i + 1}. ${r[langKey]} (${r.en})`),
    '',
    lesson.formulas?.length ? `## Formulas\n${lesson.formulas.map((f) => `- ${f}`).join('\n')}` : '',
    '',
    `## High-Frequency Trap\n${lesson.thaiTrapCallout[langKey]}`,
    ''
  ];

  if (enrichment) {
    lines.push('## Deep-Dive Concepts');
    enrichment.deepDiveSections.forEach((sec) => {
      lines.push(`### ${sec.heading[langKey]}\n${sec.body[langKey]}\n- Takeaway: ${sec.keyTakeaway[langKey]}`);
    });
    lines.push('\n## Step-by-Step Worked Examples');
    enrichment.extraWorkedExamples.forEach((ex, i) => {
      lines.push(
        `### Example ${i + 1} (${ex.level} — ${ex.trickTag})\nProblem: ${ex.problem}\nFormal (${ex.formalTimeSec}s): ${ex.formal[langKey]}\n705+ Shortcut (${ex.shortcutTimeSec}s): ${ex.shortcut[langKey]}\nTrap Warning: ${ex.trapWarning[langKey]}`
      );
    });
  }

  return lines.filter(Boolean).join('\n');
}

export const AudioOverviewStudio: React.FC<AudioOverviewStudioProps> = ({
  lesson,
  enrichment,
  isThai,
  autoLoadCached = false,
  podcastLang,
  onPodcastLangChange,
  onAudioUploaded
}) => {
  const [internalLang, setInternalLang] = useState<'th' | 'en'>(isThai ? 'th' : 'en');
  const trackLang: 'th' | 'en' = podcastLang ?? internalLang;
  const setTrackLang = (next: 'th' | 'en') => {
    setInternalLang(next);
    onPodcastLangChange?.(next);
  };
  const audioKey = trackLang === 'en' ? `${lesson.id}-en` : lesson.id;

  const [format, setFormat] = useState<PodcastFormat>('deep_dive');
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [turns, setTurns] = useState<DialogueTurn[]>([]);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [activeTrackLabel, setActiveTrackLabel] = useState<string>('Male & Female Voices');
  const [uploadedByLang, setUploadedByLang] = useState<{ th: UploadedAudioMeta | null; en: UploadedAudioMeta | null }>({
    th: null,
    en: null
  });
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [speed, setSpeed] = useState<PlaybackSpeed>(() => getPlaybackSpeed());
  const [question, setQuestion] = useState('');
  const [asking, setAsking] = useState(false);
  const [copiedSource, setCopiedSource] = useState(false);
  const [copiedTranscript, setCopiedTranscript] = useState(false);
  const [copiedShareUrl, setCopiedShareUrl] = useState(false);
  const [showVisualStory, setShowVisualStory] = useState(true);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const uploadInputRef = useRef<HTMLInputElement | null>(null);
  const uploadedMeta = uploadedByLang[trackLang];
  const globalPlayer = usePodcastPlayer();

  // Pause local preview audio whenever global continuous player starts
  useEffect(() => {
    if (globalPlayer.isPlaying && audioRef.current && !audioRef.current.paused) {
      audioRef.current.pause();
      setPlaying(false);
    }
  }, [globalPlayer.isPlaying]);

  // Use exact NotebookLM timestamps when available, otherwise compute proportional speaking timestamps
  const timedTurns = useMemo(() => {
    if (turns.length === 0) return [];
    const hasExact = turns.every((t) => typeof t.startSec === 'number');
    if (hasExact) {
      const totalDur = duration > 0 ? duration : (turns[turns.length - 1]?.endSec || turns.length * 60);
      return turns.map((t, idx) => ({
        ...t,
        startSec: t.startSec ?? 0,
        endSec: t.endSec ?? (idx < turns.length - 1 ? (turns[idx + 1].startSec ?? totalDur) : totalDur)
      }));
    }
    const totalDur = duration > 0 ? duration : turns.length * 10;
    const totalChars = Math.max(1, turns.reduce((acc, t) => acc + Math.max(20, t.text.length), 0));
    let cursor = 0;
    return turns.map((t, idx) => {
      const startSec = cursor;
      const weight = Math.max(20, t.text.length) / totalChars;
      const endSec = idx === turns.length - 1 ? totalDur : cursor + totalDur * weight;
      cursor = endSec;
      return { ...t, startSec, endSec };
    });
  }, [turns, duration]);

  const activeTurnIdx = useMemo(() => {
    if (timedTurns.length === 0) return 0;
    const idx = timedTurns.findIndex((t, i) =>
      i === timedTurns.length - 1
        ? currentTime >= t.startSec
        : currentTime >= t.startSec && currentTime < t.endSec
    );
    return idx >= 0 ? idx : 0;
  }, [timedTurns, currentTime]);

  useEffect(() => {
    return subscribeVoicePrefs(() => {
      const next = getPlaybackSpeed();
      setSpeed(next);
      if (audioRef.current) audioRef.current.playbackRate = next;
    });
  }, []);

  // Check uploaded NotebookLM audio for BOTH Thai (lesson.id) & English (lesson.id-en) + load active track & transcript
  useEffect(() => {
    let active = true;
    if (audioRef.current) audioRef.current.pause();
    setTurns([]);
    setAudioUrl(null);
    setPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    setError(null);

    fetch('/api/lesson-audio?list=1', { cache: 'no-store' })
      .then((r) => r.json())
      .then((d: { items?: UploadedAudioMeta[] }) => {
        if (!active) return;
        const items = d.items || [];
        const thHit = items.find((x) => x.lessonId === lesson.id) || null;
        const enHit = items.find((x) => x.lessonId === `${lesson.id}-en`) || null;
        setUploadedByLang({ th: thHit, en: enHit });

        const hit = trackLang === 'en' ? enHit : thHit;
        if (hit) {
          setAudioUrl(`/api/lesson-audio?lessonId=${encodeURIComponent(audioKey)}&v=${hit.uploadedAt || 1}`);
          setActiveTrackLabel(
            `NotebookLM (${trackLang === 'en' ? 'EN' : 'TH'}): ${hit.filename || lesson.title[trackLang]}`
          );
          // Fetch synced NotebookLM timestamped transcript if available in Cloudflare KV
          fetch(`/api/lesson-transcript?lessonId=${encodeURIComponent(audioKey)}`)
            .then((tr) => (tr.ok ? tr.json() : null))
            .then((td: { turns?: DialogueTurn[] } | null) => {
              if (active && td?.turns && td.turns.length > 0) {
                setTurns(td.turns);
              }
            })
            .catch(() => {});
        } else if (autoLoadCached) {
          // Auto-fetch pre-warmed 2-host episode from KV cache in the active track language
          void generateEpisode(undefined, false, trackLang);
        }
      })
      .catch(() => {});

    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lesson.id, trackLang]);

  const generateEpisode = async (followUpText?: string, autoPlay = true, targetLang: 'th' | 'en' = trackLang) => {
    const isFollowUp = Boolean(followUpText?.trim());
    if (isFollowUp) setAsking(true);
    else setLoading(true);
    setError(null);

    try {
      const resp = await fetch('/api/podcast', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lessonId: lesson.id,
          title: lesson.title[targetLang],
          summary: enrichment?.intuition[targetLang] || lesson.summary[targetLang],
          rules: lesson.keyRules.map((r) => r[targetLang]),
          trap: lesson.thaiTrapCallout[targetLang],
          formulas: lesson.formulas || [],
          lang: targetLang,
          format,
          followUpQuestion: followUpText?.trim() || undefined
        })
      });

      const data = (await resp.json()) as {
        turns?: DialogueTurn[];
        audioBase64?: string | null;
        mimeType?: string;
        error?: string;
      };

      if (!resp.ok || !data.turns) {
        throw new Error(data.error || 'Could not generate audio overview');
      }

      setTurns(data.turns);
      if (isFollowUp) setQuestion('');

      if (data.audioBase64) {
        const nextUrl = base64ToBlobUrl(data.audioBase64, data.mimeType || 'audio/wav');
        setAudioUrl(nextUrl);
        setActiveTrackLabel(targetLang === 'th' ? 'Male & Female Voices (ไทย)' : 'Male & Female Voices (EN)');
        if (autoPlay) {
          window.setTimeout(() => {
            if (audioRef.current) {
              audioRef.current.playbackRate = getPlaybackSpeed();
              audioRef.current.play().then(() => setPlaying(true)).catch(() => {});
            }
          }, 80);
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Generation error');
    } finally {
      setLoading(false);
      setAsking(false);
    }
  };

  const handleUploadNotebookAudio = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (file.size > 23 * 1024 * 1024) {
      setError(isThai ? 'ไฟล์เสียงใหญ่เกิน 23 MB กรุณาเลือกไฟล์ .m4a/.mp3/.wav ขนาดไม่เกิน 23 MB' : 'Audio file exceeds 23 MB limit.');
      return;
    }

    setUploading(true);
    setError(null);
    try {
      const form = new FormData();
      form.append('lessonId', audioKey);
      form.append('file', file);
      const resp = await fetch(`/api/lesson-audio?lessonId=${encodeURIComponent(audioKey)}`, {
        method: 'POST',
        body: form
      });
      const data = (await resp.json()) as { ok?: boolean; audioUrl?: string; metadata?: UploadedAudioMeta; error?: string };
      if (!resp.ok || !data.ok || !data.audioUrl) {
        throw new Error(data.error || 'Upload failed');
      }
      const meta: UploadedAudioMeta = {
        lessonId: audioKey,
        filename: data.metadata?.filename || file.name,
        sizeBytes: data.metadata?.sizeBytes || file.size,
        uploadedAt: data.metadata?.uploadedAt || Date.now()
      };
      setUploadedByLang((prev) => ({ ...prev, [trackLang]: meta }));
      setAudioUrl(data.audioUrl);
      setActiveTrackLabel(`NotebookLM (${trackLang === 'en' ? 'EN' : 'TH'}): ${meta.filename}`);
      onAudioUploaded?.();
      window.setTimeout(() => {
        if (audioRef.current) {
          audioRef.current.playbackRate = getPlaybackSpeed();
          audioRef.current.play().then(() => setPlaying(true)).catch(() => {});
        }
      }, 100);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not upload audio');
    } finally {
      setUploading(false);
    }
  };

  const handleDeleteUploadedAudio = async () => {
    try {
      await fetch(`/api/lesson-audio?lessonId=${encodeURIComponent(audioKey)}`, { method: 'DELETE' });
      setUploadedByLang((prev) => ({ ...prev, [trackLang]: null }));
      onAudioUploaded?.();
      if (activeTrackLabel.startsWith('NotebookLM')) {
        if (audioRef.current) audioRef.current.pause();
        setAudioUrl(null);
        setPlaying(false);
      }
    } catch {
      // ignore
    }
  };

  const togglePlay = () => {
    if (uploadedMeta && activeTrackLabel.startsWith('NotebookLM')) {
      if (globalPlayer.currentEpisode?.id === lesson.id && globalPlayer.trackLang === trackLang) {
        globalPlayer.togglePlay();
      } else {
        globalPlayer.playEpisode(lesson.id, trackLang, currentTime);
      }
      return;
    }
    const el = audioRef.current;
    if (!el) return;
    if (playing) {
      el.pause();
      setPlaying(false);
    } else {
      globalPlayer.pausePlayback();
      el.playbackRate = speed;
      el.play().then(() => setPlaying(true)).catch(() => {});
    }
  };

  const handleSpeedSelect = (s: PlaybackSpeed) => {
    setPlaybackSpeed(s);
    if (audioRef.current) audioRef.current.playbackRate = s;
  };

  const handleCopyNotebookSource = async () => {
    const md = buildNotebookLmMarkdown(lesson, enrichment, trackLang === 'th');
    try {
      await navigator.clipboard.writeText(md);
      setCopiedSource(true);
      window.setTimeout(() => setCopiedSource(false), 2400);
    } catch {
      handleDownloadMarkdown();
    }
  };

  const handleDownloadMarkdown = () => {
    const md = buildNotebookLmMarkdown(lesson, enrichment, trackLang === 'th');
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `gmat-${lesson.id}-${trackLang}-notebooklm.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const fmtTime = (sec: number) => {
    const s = Math.floor(sec || 0);
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  };

  return (
    <div className="podcast-studio-card shadow-plush">
      <input
        ref={uploadInputRef}
        type="file"
        accept="audio/*,.mp3,.wav,.m4a,.mp4,.ogg"
        hidden
        onChange={handleUploadNotebookAudio}
      />

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 10 }}>
        <div>
          <span className="podcast-eyebrow">
            <Radio size={12} />
            {trackLang === 'en'
              ? 'In-App 2-Host Podcast • English Track'
              : isThai
                ? 'พอดแคสต์ 2 พิธีกรในแอป • ภาษาไทย'
                : 'In-App 2-Host Podcast • Thai Track'}
          </span>
          <h3 style={{ fontSize: 17, fontWeight: 800, color: '#FFFFFF', marginTop: 3 }}>
            {trackLang === 'en'
              ? `2-Host Deep Dive (EN): ${lesson.title.en}`
              : isThai
                ? `ฟังคุยเจาะลึก (TH): ${lesson.title.th}`
                : `2-Host Deep Dive (TH): ${lesson.title.en}`}
          </h3>
          <p style={{ fontSize: 12.8, color: '#CBD5E1', marginTop: 2 }}>
            {isThai
              ? 'สลับฟังได้ทั้งภาษาไทยและ English (NotebookLM) ปรับความเร็ว 0.75×–1.75× หรือพิมพ์ถามพิธีกรกลางรายการได้เลย'
              : 'Switch between Thai and English NotebookLM episodes, adjust speed (0.75×–1.75×), or ask the hosts live.'}
          </p>
        </div>

        {/* Language Track Switcher + Speed Selector Pills */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 6 }}>
          <div className="podcast-speed-bar" role="group" aria-label="Podcast audio language">
            <Globe size={13} color="#5EEAD4" />
            <button
              type="button"
              className={`podcast-speed-pill ${trackLang === 'th' ? 'active' : ''}`}
              onClick={() => setTrackLang('th')}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 4, padding: '4px 10px' }}
            >
              <span>Thai (TH)</span>
              {uploadedByLang.th && <CheckCircle2 size={11} color={trackLang === 'th' ? '#05262B' : '#2DD4BF'} />}
            </button>
            <button
              type="button"
              className={`podcast-speed-pill ${trackLang === 'en' ? 'active' : ''}`}
              onClick={() => setTrackLang('en')}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 4, padding: '4px 10px' }}
            >
              <span>English (EN)</span>
              {uploadedByLang.en && <CheckCircle2 size={11} color={trackLang === 'en' ? '#05262B' : '#2DD4BF'} />}
            </button>
          </div>

          <div className="podcast-speed-bar" role="group" aria-label="Audio playback speed">
            <Gauge size={13} color="#5EEAD4" />
            {PLAYBACK_SPEEDS.map((s) => (
              <button
                key={s}
                type="button"
                className={`podcast-speed-pill mono ${speed === s ? 'active' : ''}`}
                onClick={() => handleSpeedSelect(s)}
              >
                {s}×
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Uploaded NotebookLM Audio Badge (if attached to this lesson + trackLang) */}
      {uploadedMeta ? (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 8,
            padding: '9px 12px',
            borderRadius: 12,
            background: 'rgba(45, 212, 191, 0.16)',
            border: '1px solid rgba(45, 212, 191, 0.45)'
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12.5, fontWeight: 700, color: '#CCFBF1' }}>
            <FileAudio size={15} color="#2DD4BF" />
            <span>NotebookLM ({trackLang === 'en' ? 'EN' : 'TH'}): {uploadedMeta.filename}</span>
          </span>
          <div style={{ display: 'flex', gap: 6 }}>
            <button
              type="button"
              className="podcast-export-btn"
              onClick={() => {
                globalPlayer.playEpisode(lesson.id, trackLang, 0);
              }}
            >
              <ListMusic size={12} color="#2DD4BF" /> {isThai ? 'เล่นต่อเนื่อง / ล็อกจอได้' : 'Play Continuous'}
            </button>
            <button type="button" className="podcast-export-btn" onClick={handleDeleteUploadedAudio} title="Remove uploaded file">
              <Trash2 size={12} />
            </button>
          </div>
        </div>
      ) : (
        trackLang === 'en' && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 8,
              padding: '8px 12px',
              borderRadius: 12,
              background: 'rgba(255, 255, 255, 0.06)',
              border: '1px dashed rgba(94, 234, 212, 0.35)',
              fontSize: 12.2,
              color: '#CBD5E1'
            }}
          >
            <span>
              {isThai
                ? 'ยังไม่ได้อัปโหลดไฟล์ NotebookLM ภาษาอังกฤษของบทนี้ — กดฟังพอดแคสต์ 2 พิธีกร AI (EN) ด้านล่าง หรืออัปโหลดไฟล์ .m4a (EN) ได้ทันที'
                : 'English NotebookLM episode pending upload — stream the 2-Host AI English episode below or upload your .m4a file.'}
            </span>
            <button
              type="button"
              className="podcast-export-btn"
              disabled={uploading}
              onClick={() => uploadInputRef.current?.click()}
            >
              <Upload size={11} /> {isThai ? 'อัปโหลด EN .m4a' : 'Upload EN .m4a'}
            </button>
          </div>
        )
      )}

      {/* Format Tabs + Generate + Share CTA */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {(
            [
              { id: 'deep_dive', th: 'เจาะลึก 2 พิธีกร', en: 'Deep Dive' },
              { id: 'brief', th: 'สรุปไว 60 วิ', en: '60s Brief' },
              { id: 'trap_quiz', th: 'ทายกับดัก 705+', en: 'Trap Debate' }
            ] as const
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              className={`podcast-format-chip ${format === f.id ? 'active' : ''}`}
              onClick={() => setFormat(f.id)}
            >
              {isThai ? f.th : f.en}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn btn-primary btn-sm btn-sheen"
            disabled={loading}
            onClick={() => generateEpisode(undefined, true, trackLang)}
          >
            {loading ? <Loader2 size={14} className="spin-icon" /> : <Headphones size={14} />}
            <span>
              {loading
                ? isThai ? 'กำลังโหลดเสียง...' : 'Loading Audio...'
                : trackLang === 'en'
                  ? 'Play 2-Host Podcast (EN)'
                  : isThai ? 'เล่นพอดแคสต์ 2 พิธีกร (TH)' : 'Play 2-Host Podcast (TH)'}
            </span>
          </button>

          <button
            type="button"
            className="podcast-export-btn"
            style={{ padding: '7px 11px', borderColor: copiedShareUrl ? '#2DD4BF' : undefined, color: copiedShareUrl ? '#5EEAD4' : undefined }}
            onClick={async () => {
              await shareOrCopyPodcastUrl(audioKey, `${lesson.title[trackLang]} (${trackLang.toUpperCase()})`, isThai);
              setCopiedShareUrl(true);
              window.setTimeout(() => setCopiedShareUrl(false), 2400);
            }}
            title={buildPodcastShareUrl(audioKey)}
          >
            {copiedShareUrl ? <Check size={13} color="#2DD4BF" /> : <Share2 size={13} />}
            <span>{copiedShareUrl ? (isThai ? 'คัดลอกลิงก์แล้ว!' : 'Link Copied!') : (isThai ? 'แชร์ลิงก์ตอนนี้' : 'Share Link')}</span>
          </button>
        </div>
      </div>

      {/* Copyable Share URL Pill for this Lesson Episode */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 8,
          flexWrap: 'wrap',
          padding: '6px 10px',
          borderRadius: 10,
          background: 'rgba(255, 255, 255, 0.06)',
          border: '1px solid rgba(255, 255, 255, 0.14)',
          fontSize: 11.5
        }}
      >
        <span
          className="mono"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 6,
            color: '#CBD5E1',
            minWidth: 0,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
            flex: '1 1 200px'
          }}
        >
          <Link2 size={12} color="#5EEAD4" style={{ flexShrink: 0 }} />
          <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{buildPodcastShareUrl(audioKey)}</span>
        </span>
        <button
          type="button"
          className="podcast-export-btn"
          style={{ padding: '3px 8px', fontSize: 11 }}
          onClick={async () => {
            await shareOrCopyPodcastUrl(audioKey, `${lesson.title[trackLang]} (${trackLang.toUpperCase()})`, isThai);
            setCopiedShareUrl(true);
            window.setTimeout(() => setCopiedShareUrl(false), 2400);
          }}
        >
          {copiedShareUrl ? <Check size={11} color="#2DD4BF" /> : <Copy size={11} />}
          <span>{copiedShareUrl ? (isThai ? 'คัดลอกแล้ว' : 'Copied') : (isThai ? 'คัดลอก URL' : 'Copy URL')}</span>
        </button>
      </div>

      {error && (
        <div style={{ padding: '8px 12px', borderRadius: 10, background: 'rgba(220,38,38,0.2)', color: '#FCA5A5', fontSize: 12.8, fontWeight: 600 }}>
          {error}
        </div>
      )}

      {/* Live Audio Player Bar */}
      {audioUrl && (
        <div className="podcast-player-bar">
          <audio
            ref={audioRef}
            src={audioUrl}
            onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
            onLoadedMetadata={(e) => {
              setDuration(e.currentTarget.duration);
              e.currentTarget.playbackRate = speed;
            }}
            onEnded={() => setPlaying(false)}
          />
          <button type="button" className="podcast-play-btn pressable" onClick={togglePlay} aria-label={playing ? 'Pause' : 'Play'}>
            {playing ? <Pause size={18} /> : <Play size={18} style={{ marginLeft: 2 }} />}
          </button>

          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', fontSize: 11.5, color: '#CBD5E1', marginBottom: 4, gap: 6 }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontWeight: 700, color: '#5EEAD4', minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                <Volume2 size={13} style={{ flexShrink: 0 }} /> {activeTrackLabel}
              </span>
              <span className="mono" style={{ flexShrink: 0, fontSize: 11 }}>
                {fmtTime(currentTime)} / {fmtTime(duration)} • {speed}×
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={duration || 100}
              step={0.5}
              value={currentTime}
              onChange={(e) => {
                const t = Number(e.target.value);
                setCurrentTime(t);
                if (audioRef.current) audioRef.current.currentTime = t;
              }}
              style={{ width: '100%', accentColor: '#2DD4BF', cursor: 'pointer' }}
            />
          </div>

          <a
            href={audioUrl}
            download={uploadedMeta?.filename || `gmat-${lesson.id}-${trackLang}.wav`}
            className="btn btn-secondary btn-sm"
            style={{ background: 'rgba(255,255,255,0.1)', color: '#FFFFFF', borderColor: 'rgba(255,255,255,0.2)' }}
            title="Download Audio"
          >
            <Download size={14} />
          </a>
        </div>
      )}

      {/* Synchronized Visual Narrative (works for BOTH real uploaded NotebookLM 10+ min audio AND 2-host episodes) */}
      {(audioUrl || timedTurns.length > 0) && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {/* Visual Story Header + Transcript Export Controls */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
            <button
              type="button"
              className="podcast-export-btn"
              onClick={() => setShowVisualStory((v) => !v)}
            >
              <Sparkles size={12} color="#2DD4BF" />
              <span>
                {showVisualStory
                  ? isThai ? 'ซ่อนภาพประกอบเล่าเรื่อง' : 'Hide Visual Story'
                  : isThai ? 'แสดงภาพประกอบเล่าเรื่อง' : 'Show Visual Story'}
              </span>
            </button>

            {timedTurns.length > 0 && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                <span style={{ fontSize: 11.5, color: '#94A3B8', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  <FileText size={12} color="#5EEAD4" />
                  {isThai ? 'แตะบรรทัดใดก็ได้เพื่อข้ามเสียงไปจุดนั้น' : 'Tap any turn to jump audio'}
                </span>
                <button
                  type="button"
                  className="podcast-export-btn"
                  onClick={async () => {
                    const text = [
                      `${lesson.title[trackLang]} (2-Host Podcast Transcript)`,
                      '-----------------------------------------',
                      ...timedTurns.map(
                        (t, i) =>
                          `[${fmtTime(t.startSec)}] ${i + 1}. ${t.speaker === 'MaleHost' || t.speaker === 'CoachOui' ? 'Male Voice' : 'Female Voice'}: ${t.text}`
                      )
                    ].join('\n\n');
                    try {
                      await navigator.clipboard.writeText(text);
                      setCopiedTranscript(true);
                      window.setTimeout(() => setCopiedTranscript(false), 2200);
                    } catch {
                      const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement('a');
                      a.href = url;
                      a.download = `gmat-${lesson.id}-${trackLang}-transcript.txt`;
                      a.click();
                      URL.revokeObjectURL(url);
                    }
                  }}
                >
                  {copiedTranscript ? <Check size={12} color="#2DD4BF" /> : <Copy size={12} />}
                  <span>{copiedTranscript ? (isThai ? 'คัดลอกแล้ว' : 'Copied') : (isThai ? 'คัดลอกสคริปต์' : 'Copy Transcript')}</span>
                </button>
                <button
                  type="button"
                  className="podcast-export-btn"
                  onClick={() => {
                    const text = [
                      `${lesson.title[trackLang]} (2-Host Podcast Transcript)`,
                      '-----------------------------------------',
                      ...timedTurns.map(
                        (t, i) =>
                          `[${fmtTime(t.startSec)}] ${i + 1}. ${t.speaker === 'MaleHost' || t.speaker === 'CoachOui' ? 'Male Voice' : 'Female Voice'}: ${t.text}`
                      )
                    ].join('\n\n');
                    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
                    const url = URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.href = url;
                    a.download = `gmat-${lesson.id}-${trackLang}-transcript.txt`;
                    a.click();
                    URL.revokeObjectURL(url);
                  }}
                >
                  <Download size={12} />
                  <span>.txt</span>
                </button>
              </div>
            )}
          </div>

          {/* Synchronized Visual Story Beat + Lesson SVG Diagram */}
          {showVisualStory && (() => {
            const pct = duration > 0 ? currentTime / duration : 0;
            const activeT = timedTurns[activeTurnIdx];
            const beatIndex =
              timedTurns.length > 0
                ? activeTurnIdx < Math.ceil(timedTurns.length / 3)
                  ? 0
                  : activeTurnIdx < Math.ceil((timedTurns.length * 2) / 3)
                    ? 1
                    : 2
                : pct < 0.35
                  ? 0
                  : pct < 0.72
                    ? 1
                    : 2;
            return (
              <div className="studio-visual-narrative">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 6 }}>
                  <span className="badge badge-teal" style={{ fontSize: 11 }}>
                    {activeT?.chapter
                      ? activeT.chapter
                      : beatIndex === 0
                        ? isThai ? 'ช่วงที่ 1 • แก่นวิธีคิด (Core Intuition)' : 'Beat 1 • Core Intuition'
                        : beatIndex === 1
                          ? isThai ? 'ช่วงที่ 2 • ทางลัด & สูตร 705+' : 'Beat 2 • 705+ Formula & Shortcut'
                          : isThai ? 'ช่วงที่ 3 • กับดักที่คนสอบพลาดบ่อย' : 'Beat 3 • Classic Trap Alert'}
                  </span>
                  <span className="mono" style={{ fontSize: 11, fontWeight: 700, color: 'var(--teal-dark)' }}>
                    {timedTurns.length > 0
                      ? `${activeTurnIdx + 1} / ${timedTurns.length} • ${fmtTime(activeT?.startSec || 0)}`
                      : `${fmtTime(currentTime)} / ${fmtTime(duration)}`}
                  </span>
                </div>

                <LessonVisual lessonId={lesson.id} isThai={trackLang === 'th'} />

                <div
                  style={{
                    padding: '8px 10px',
                    borderRadius: 10,
                    background: beatIndex === 2 ? 'var(--amber-soft)' : 'var(--teal-soft)',
                    color: beatIndex === 2 ? 'var(--amber-ink)' : 'var(--teal-ink)',
                    fontSize: 12.4,
                    fontWeight: 600,
                    lineHeight: 1.48
                  }}
                >
                  {activeT?.keyTakeaway
                    ? activeT.keyTakeaway
                    : beatIndex === 0
                      ? enrichment?.intuition?.[trackLang] || lesson.summary[trackLang]
                      : beatIndex === 1
                        ? (lesson.keyRules[0]?.[trackLang] || lesson.formulas?.join(' • ') || lesson.summary[trackLang])
                        : (trackLang === 'th' ? `กับดักต้องระวัง: ${lesson.thaiTrapCallout.th}` : `Trap Watch: ${lesson.thaiTrapCallout.en}`)}
                </div>
              </div>
            );
          })()}

          {/* Click-to-Seek Timestamped Transcript */}
          {timedTurns.length > 0 && (
            <div className="podcast-transcript">
              {timedTurns.map((turn, idx) => {
                const isMale = turn.speaker === 'MaleHost' || turn.speaker === 'CoachOui';
                const isActive = idx === activeTurnIdx && (playing || currentTime > 0);
                return (
                  <button
                    key={idx}
                    type="button"
                    className={`podcast-turn podcast-turn-seek ${isMale ? 'host-oui' : 'host-pim'} ${isActive ? 'active-live' : ''}`}
                    onClick={() => {
                      setCurrentTime(turn.startSec);
                      if (audioRef.current) {
                        audioRef.current.currentTime = turn.startSec;
                        audioRef.current.playbackRate = speed;
                        audioRef.current.play().then(() => setPlaying(true)).catch(() => {});
                      }
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', gap: 8 }}>
                      <span className="podcast-speaker-tag">
                        <Mic size={11} /> {isMale ? 'Male Voice' : 'Female Voice'}
                        {turn.chapter && (
                          <span style={{ opacity: 0.85, fontWeight: 600, textTransform: 'none' }}>• {turn.chapter}</span>
                        )}
                        {isActive && playing && (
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
                          padding: '1px 6px',
                          borderRadius: 6,
                          background: isActive ? '#2DD4BF' : 'rgba(255,255,255,0.1)',
                          color: isActive ? '#05262B' : '#CBD5E1'
                        }}
                      >
                        {fmtTime(turn.startSec)}
                      </span>
                    </div>
                    <p style={{ fontSize: 13.4, lineHeight: 1.56, color: '#F1F5F9', marginTop: 4 }}>
                      {turn.text}
                    </p>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Interactive NotebookLM "Join / Ask the Hosts" Bar */}
      <div className="podcast-join-bar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 700, color: '#5EEAD4' }}>
          <MessageSquare size={13} />
          <span>{isThai ? 'โหมดยกมือถามกลางรายการ (Interactive Join):' : 'Interactive Join — Ask the Hosts:'}</span>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <input
            type="text"
            className="input"
            style={{
              flex: 1,
              minWidth: 0,
              background: 'rgba(255,255,255,0.09)',
              borderColor: 'rgba(255,255,255,0.18)',
              color: '#FFFFFF'
            }}
            placeholder={isThai ? 'เช่น ทำไมต้องบวก 1 ที่เลขชี้กำลังตอนนับตัวประกอบ?' : 'e.g. Why do we add +1 to exponents when counting factors?'}
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && question.trim() && !asking) {
                e.preventDefault();
                generateEpisode(question);
              }
            }}
          />
          <button
            type="button"
            className="btn btn-primary btn-sm"
            disabled={asking || !question.trim()}
            onClick={() => generateEpisode(question)}
          >
            {asking ? <Loader2 size={14} className="spin-icon" /> : <Send size={14} />}
            <span>{isThai ? 'ถามพิธีกร' : 'Ask'}</span>
          </button>
        </div>
      </div>

      {/* Optional Tools Footer */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, paddingTop: 8, borderTop: '1px solid rgba(255,255,255,0.12)' }}>
        <span style={{ fontSize: 11.8, color: '#94A3B8', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
          <Sparkles size={12} color="#2DD4BF" />
          {isThai ? 'ฟังได้ครบทุกบทในแอปทันที • ตัวเลือกเสริม:' : 'All episodes stream natively in-app • Optional tools:'}
        </span>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          <button
            type="button"
            className="podcast-export-btn"
            disabled={uploading}
            onClick={() => uploadInputRef.current?.click()}
          >
            {uploading ? <Loader2 size={12} className="spin-icon" /> : <Upload size={12} />}
            <span>{uploading ? (isThai ? 'กำลังอัปโหลด...' : 'Uploading...') : (isThai ? 'อัปโหลดเสียงเอง' : 'Upload Audio')}</span>
          </button>
          <button
            type="button"
            className="podcast-export-btn"
            onClick={handleCopyNotebookSource}
          >
            {copiedSource ? <Check size={12} /> : <Copy size={12} />}
            <span>{copiedSource ? (isThai ? 'คัดลอกแล้ว!' : 'Copied!') : (isThai ? 'คัดลอกสรุป' : 'Copy Notes')}</span>
          </button>
          <button type="button" className="podcast-export-btn" onClick={handleDownloadMarkdown}>
            <Download size={12} />
            <span>.md</span>
          </button>
          <a
            href="https://notebook.google/"
            target="_blank"
            rel="noreferrer"
            className="podcast-export-btn"
          >
            <ExternalLink size={12} />
            <span>NotebookLM</span>
          </a>
        </div>
      </div>
    </div>
  );
};
