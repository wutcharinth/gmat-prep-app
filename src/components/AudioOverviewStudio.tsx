import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Gauge,
  Headphones,
  Loader2,
  MessageSquare,
  Mic,
  Pause,
  Play,
  Radio,
  Send,
  Sparkles,
  Volume2
} from 'lucide-react';
import type { Lesson } from '../types/gmat';
import type { LessonEnrichment } from '../data/lessonDeepContent';
import {
  getPlaybackSpeed,
  PLAYBACK_SPEEDS,
  setPlaybackSpeed,
  subscribeVoicePrefs,
  type PlaybackSpeed
} from '../utils/voice';

interface DialogueTurn {
  speaker: 'CoachOui' | 'HostPim';
  text: string;
  style?: string;
}

type PodcastFormat = 'deep_dive' | 'brief' | 'trap_quiz';

interface AudioOverviewStudioProps {
  lesson: Lesson;
  enrichment?: LessonEnrichment;
  isThai: boolean;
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
  isThai
}) => {
  const [format, setFormat] = useState<PodcastFormat>('deep_dive');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [turns, setTurns] = useState<DialogueTurn[]>([]);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [speed, setSpeed] = useState<PlaybackSpeed>(() => getPlaybackSpeed());
  const [question, setQuestion] = useState('');
  const [asking, setAsking] = useState(false);
  const [copiedSource, setCopiedSource] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const lang: 'th' | 'en' = isThai ? 'th' : 'en';

  useEffect(() => {
    return subscribeVoicePrefs(() => {
      const next = getPlaybackSpeed();
      setSpeed(next);
      if (audioRef.current) audioRef.current.playbackRate = next;
    });
  }, []);

  // Reset studio state when lesson changes
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.pause();
    }
    setTurns([]);
    setAudioUrl(null);
    setPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    setError(null);
  }, [lesson.id]);

  const generateEpisode = async (followUpText?: string) => {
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
          title: lesson.title[lang],
          summary: enrichment?.intuition[lang] || lesson.summary[lang],
          rules: lesson.keyRules.map((r) => r[lang]),
          trap: lesson.thaiTrapCallout[lang],
          formulas: lesson.formulas || [],
          lang,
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
        window.setTimeout(() => {
          if (audioRef.current) {
            audioRef.current.playbackRate = getPlaybackSpeed();
            audioRef.current.play().then(() => setPlaying(true)).catch(() => {});
          }
        }, 80);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Generation error');
    } finally {
      setLoading(false);
      setAsking(false);
    }
  };

  const togglePlay = () => {
    const el = audioRef.current;
    if (!el) return;
    if (playing) {
      el.pause();
      setPlaying(false);
    } else {
      el.playbackRate = speed;
      el.play().then(() => setPlaying(true)).catch(() => {});
    }
  };

  const handleSpeedSelect = (s: PlaybackSpeed) => {
    setPlaybackSpeed(s);
    if (audioRef.current) audioRef.current.playbackRate = s;
  };

  const handleCopyNotebookSource = async () => {
    const md = buildNotebookLmMarkdown(lesson, enrichment, isThai);
    try {
      await navigator.clipboard.writeText(md);
      setCopiedSource(true);
      window.setTimeout(() => setCopiedSource(false), 2400);
    } catch {
      // Fallback download
      handleDownloadMarkdown();
    }
  };

  const handleDownloadMarkdown = () => {
    const md = buildNotebookLmMarkdown(lesson, enrichment, isThai);
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `gmat-${lesson.id}-notebooklm.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const fmtTime = (sec: number) => {
    const s = Math.floor(sec || 0);
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  };

  return (
    <div className="podcast-studio-card shadow-plush">
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 10 }}>
        <div>
          <span className="podcast-eyebrow">
            <Radio size={12} />
            {isThai ? 'NotebookLM-Style Audio Overview • พอดแคสต์ 2 พิธีกร' : 'NotebookLM-Style 2-Host Audio Overview'}
          </span>
          <h3 style={{ fontSize: 17, fontWeight: 800, color: '#FFFFFF', marginTop: 3 }}>
            {isThai ? `ฟังคุยเจาะลึก: ${lesson.title.th}` : `2-Host Deep Dive: ${lesson.title.en}`}
          </h3>
          <p style={{ fontSize: 12.8, color: '#CBD5E1', marginTop: 2 }}>
            {isThai
              ? 'Coach Oui & Host Pim คุยเล่าแก่นคิด ทางลัด 705+ และกับดักแบบพอดแคสต์ ปรับความเร็วและถามแทรกได้ทันที!'
              : 'Coach Oui & Host Pim break down tricks & traps conversationally—adjust speed or jump in to ask questions!'}
          </p>
        </div>

        {/* Speed Selector Pills */}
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

      {/* Format Tabs + Generate CTA */}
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

        <button
          type="button"
          className="btn btn-primary btn-sm btn-sheen"
          disabled={loading}
          onClick={() => generateEpisode()}
        >
          {loading ? <Loader2 size={14} className="spin-icon" /> : <Headphones size={14} />}
          <span>
            {loading
              ? isThai ? 'กำลังจัดรายการ (10–15 วิ)...' : 'Generating Studio Audio...'
              : audioUrl
                ? isThai ? 'สร้างตอนใหม่' : 'Regenerate Episode'
                : isThai ? 'สร้างพอดแคสต์บทนี้เลย' : 'Generate 2-Host Podcast'}
          </span>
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
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5, color: '#CBD5E1', marginBottom: 4 }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontWeight: 700, color: '#5EEAD4' }}>
                <Volume2 size={13} /> Coach Oui &amp; Host Pim
              </span>
              <span className="mono">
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
            download={`gmat-${lesson.id}-${lang}.wav`}
            className="btn btn-secondary btn-sm"
            style={{ background: 'rgba(255,255,255,0.1)', color: '#FFFFFF', borderColor: 'rgba(255,255,255,0.2)' }}
            title="Download WAV Podcast"
          >
            <Download size={14} />
          </a>
        </div>
      )}

      {/* Synchronized 2-Host Transcript */}
      {turns.length > 0 && (
        <div className="podcast-transcript">
          {turns.map((turn, idx) => {
            const isOui = turn.speaker === 'CoachOui';
            return (
              <div key={idx} className={`podcast-turn ${isOui ? 'host-oui' : 'host-pim'}`}>
                <span className="podcast-speaker-tag">
                  <Mic size={11} /> {isOui ? 'Coach Oui' : 'Host Pim'}
                </span>
                <p style={{ fontSize: 13.4, lineHeight: 1.56, color: '#F1F5F9', marginTop: 3 }}>
                  {turn.text}
                </p>
              </div>
            );
          })}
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

      {/* NotebookLM Direct Export Footer */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, paddingTop: 8, borderTop: '1px solid rgba(255,255,255,0.12)' }}>
        <span style={{ fontSize: 11.8, color: '#94A3B8', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
          <Sparkles size={12} color="#2DD4BF" />
          {isThai ? 'ใช้กับ Google NotebookLM / CLI (nlm) ได้ทันที:' : 'Ready for Google NotebookLM / nlm CLI:'}
        </span>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          <button
            type="button"
            className="podcast-export-btn"
            onClick={handleCopyNotebookSource}
          >
            {copiedSource ? <Check size={12} /> : <Copy size={12} />}
            <span>{copiedSource ? (isThai ? 'คัดลอกแล้ว!' : 'Copied!') : (isThai ? 'คัดลอก Source' : 'Copy Source')}</span>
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
