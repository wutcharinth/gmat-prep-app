import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  Download,
  FileText,
  Headphones,
  Loader2,
  Mic,
  Pause,
  Play,
  Radio,
  Share2,
  Upload
} from 'lucide-react';
import { CURRICULUM_LESSONS } from '../data/curriculum';
import { LESSON_ENRICHMENT } from '../data/lessonDeepContent';
import { GMAT_MASTER_OVERVIEW_PODCAST_TH } from '../data/masterPodcastOverview';
import type { LanguageMode, Lesson } from '../types/gmat';
import { AudioOverviewStudio } from './AudioOverviewStudio';
import { IeltsAudioHub } from './IeltsAudioHub';
import { OverviewVideo } from './OverviewVideo';
import { PodcastVisualNarrative } from './PodcastVisualNarrative';
import { isIeltsEpisodeId } from '../data/ieltsPodcasts';
import { buildPodcastShareUrl, shareOrCopyPodcastUrl } from '../utils/sharePodcast';
import { podcastDownloadName, podcastDurationLabel, podcastFallbackLabel } from '../utils/podcastDisplay';
import { usePodcastPlayer, type PodcastExam } from '../context/PodcastPlayerContext';
import { PLAYBACK_SPEEDS, type PlaybackSpeed } from '../utils/voice';

type StudioListing = {
  items?: { type?: string; key?: string; uploadedAt?: number; sizeBytes?: number }[];
};

function usePodcastVideoVersions() {
  const [versions, setVersions] = useState<Record<string, number>>({});
  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/studio-media?list=1', { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) return;
        const { items }: StudioListing = await response.json();
        const videos: Record<string, number> = Object.create(null);
        for (const item of items ?? []) {
          if (item.type === 'video' && item.key?.startsWith('podcast-') && (item.sizeBytes ?? 0) > 0) {
            videos[item.key] = item.uploadedAt ?? 0;
          }
        }
        if (!controller.signal.aborted) setVersions(videos);
      })
      .catch(() => {});
    return () => controller.abort();
  }, []);
  return versions;
}

interface AudioHubViewProps {
  languageMode: LanguageMode;
  initialPodcastId?: string | null;
  initialExam?: PodcastExam;
  onSelectLesson?: (lessonId: string) => void;
}

export const AudioHubView: React.FC<AudioHubViewProps> = ({
  languageMode,
  initialPodcastId = null,
  initialExam = 'gmat',
  onSelectLesson
}) => {
  const isThai = languageMode === 'TH_ASSIST';
  const langKey: 'th' | 'en' = isThai ? 'th' : 'en';
  const initialIsEn = Boolean(initialPodcastId?.endsWith('-en'));
  const normalizedInitialId = initialPodcastId ? initialPodcastId.replace(/-en$/, '') : null;

  const globalPlayer = usePodcastPlayer();
  const videoVersions = usePodcastVideoVersions();

  const [activeExam, setActiveExam] = useState<PodcastExam>(() => {
    if (isIeltsEpisodeId(normalizedInitialId) || initialExam === 'ielts') return 'ielts';
    if (globalPlayer.currentEpisode?.exam === 'ielts') return 'ielts';
    return 'gmat';
  });

  const [podcastLang, setPodcastLang] = useState<'th' | 'en'>(() => {
    if (initialPodcastId) return initialIsEn ? 'en' : 'th';
    return globalPlayer.currentEpisode ? globalPlayer.trackLang : langKey;
  });
  const [activeLesson, setActiveLesson] = useState<Lesson>(() => {
    if (normalizedInitialId && normalizedInitialId !== 'master-overview') {
      const matched = CURRICULUM_LESSONS.find((l) => l.id === normalizedInitialId);
      if (matched) return matched;
    }
    return CURRICULUM_LESSONS[0];
  });
  const { uploadedMap, refreshUploadedMap: refreshUploadedList } = globalPlayer;
  const { speed, setSpeed } = globalPlayer;
  const [studioOpen, setStudioOpen] = useState(false);

  // Share button feedback state (tracks which podcastId was just copied/shared)
  const [sharedId, setSharedId] = useState<string | null>(null);

  const [masterUploading, setMasterUploading] = useState(false);
  const englishOverview = podcastLang === 'en';
  const overviewVideoKey = `podcast-overview-${podcastLang}`;
  const masterKey = englishOverview ? 'master-overview-en' : 'master-overview';
  const masterMeta = uploadedMap[masterKey];
  const masterAudioUrl = `/api/lesson-audio?lessonId=${masterKey}&v=${masterMeta?.uploadedAt || 1}`;
  const masterFilename = podcastDownloadName('ep00', podcastLang, masterMeta?.filename);
  const masterRuntime = podcastDurationLabel(masterMeta?.durationSeconds, isThai);
  const masterTitle = englishOverview || !isThai
    ? GMAT_MASTER_OVERVIEW_PODCAST_TH.titleEn
    : GMAT_MASTER_OVERVIEW_PODCAST_TH.titleTh;
  const activeMaster = globalPlayer.currentEpisode?.id === 'master-overview' && globalPlayer.trackLang === podcastLang;
  const [masterTimes, setMasterTimes] = useState({ th: 0, en: 0 });
  const masterTime = masterTimes[podcastLang];
  const [showMasterTranscript, setShowMasterTranscript] = useState(true);
  const [copiedTranscript, setCopiedTranscript] = useState(false);

  const masterInputRef = useRef<HTMLInputElement | null>(null);
  const transcriptBoxRef = useRef<HTMLDivElement | null>(null);
  const turnButtonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const studioSectionRef = useRef<HTMLDivElement | null>(null);

  const turns = GMAT_MASTER_OVERVIEW_PODCAST_TH.turns;

  // If user opened a deep link to a specific lesson podcast (?podcast=qr-number-properties or -en), scroll right to its player
  useEffect(() => {
    if (!normalizedInitialId || normalizedInitialId === 'master-overview') return;
    const matched = CURRICULUM_LESSONS.find((l) => l.id === normalizedInitialId);
    if (!matched) return;
    const timer = window.setTimeout(() => {
      studioSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 280);
    return () => window.clearTimeout(timer);
  }, [normalizedInitialId]);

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
  const effectiveMasterTime = activeMaster ? globalPlayer.currentTime : masterTime;
  const effectiveMasterPlaying = activeMaster && globalPlayer.isPlaying;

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
      form.append('lessonId', masterKey);
      form.append('file', file);
      const r = await fetch(`/api/lesson-audio?lessonId=${masterKey}`, {
        method: 'POST',
        body: form
      });
      if (!r.ok) throw new Error('Upload failed');
      refreshUploadedList();
    } catch {
      window.alert(isThai ? 'อัปโหลดเสียงไม่สำเร็จ' : 'Audio upload failed. Please try again.');
    } finally {
      setMasterUploading(false);
    }
  };

  // Route EP 00 Play/Seek through the global continuous player so lock-screen widget & continuous queue work automatically!
  const toggleMasterPlay = () => {
    if (activeMaster && globalPlayer.audioUrl && !globalPlayer.error) {
      globalPlayer.togglePlay();
    } else {
      globalPlayer.playEpisode('master-overview', podcastLang, masterTime);
    }
  };

  const seekMasterTo = (sec: number, autoPlay = true) => {
    setMasterTimes((times) => ({ ...times, [podcastLang]: sec }));
    if (activeMaster && !globalPlayer.error) {
      globalPlayer.seekTo(sec);
      if (autoPlay && !globalPlayer.isPlaying) globalPlayer.togglePlay();
    } else if (autoPlay) {
      globalPlayer.playEpisode('master-overview', podcastLang, sec);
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

  const ep00ShareUrl = buildPodcastShareUrl(masterKey);
  const thUploadedCount = CURRICULUM_LESSONS.filter((l) => Boolean(uploadedMap[l.id])).length;
  const enUploadedCount = CURRICULUM_LESSONS.filter((l) => Boolean(uploadedMap[`${l.id}-en`])).length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 10
        }}
      >
        <div className="seg-tabs" role="tablist" aria-label={isThai ? 'เลือกสนามสอบ' : 'Select exam'}>
          <button
            type="button"
            role="tab"
            aria-selected={activeExam === 'gmat'}
            className={`seg-tab ${activeExam === 'gmat' ? 'active' : ''}`}
            onClick={() => {
              setActiveExam('gmat');
              try {
                window.history.replaceState(null, '', '/');
              } catch {
                // ignore
              }
            }}
          >
            GMAT Focus
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeExam === 'ielts'}
            className={`seg-tab ${activeExam === 'ielts' ? 'active' : ''}`}
            onClick={() => {
              setActiveExam('ielts');
              try {
                window.history.replaceState(null, '', '/?exam=ielts');
              } catch {
                // ignore
              }
            }}
          >
            IELTS 2026
          </button>
        </div>
        <small style={{ color: 'var(--ink-soft)', fontSize: 12.5 }}>
          {activeExam === 'ielts'
            ? isThai
              ? '11 ตอนหลัก (ไทย + อังกฤษ · 15–25 นาที)'
              : '11 core episodes (Thai + English · 15–25 min)'
            : isThai
              ? 'EP 00 ภาพรวม + 10 บทหลัก (ไทย + อังกฤษ)'
              : 'EP 00 Overview + 10 core lessons (Thai + English)'}
        </small>
      </div>

      {activeExam === 'ielts' ? (
        <IeltsAudioHub
          isThai={isThai}
          podcastLang={podcastLang}
          setPodcastLang={setPodcastLang}
          initialEpisodeId={isIeltsEpisodeId(normalizedInitialId) ? normalizedInitialId : null}
        />
      ) : (
        <>
      <input
        ref={masterInputRef}
        type="file"
        accept="audio/*,.mp3,.wav,.m4a,.mp4,.ogg"
        hidden
        onChange={handleUploadMaster}
      />

      <section className="podcast-controls">
        <img src="/podcast-cover-192.png" alt=""/>
        <div>
          <strong>{isThai ? 'พอดแคสต์สองพิธีกร' : 'Two-host series'}</strong>
          <small>{isThai ? 'ตอนที่พร้อมฟัง' : 'Recorded lessons'} · {englishOverview ? enUploadedCount : thUploadedCount}/{CURRICULUM_LESSONS.length}</small>
        </div>
        <div className="seg-tabs" role="group" aria-label="Podcast language">
          {(['en','th'] as const).map(lang =>
            <button key={lang} aria-pressed={lang === podcastLang} className={`seg-tab ${lang === podcastLang ? 'active' : ''}`}
              onClick={() => {
                if (podcastLang === lang) return;
                setPodcastLang(lang);
                if (globalPlayer.currentEpisode) globalPlayer.pausePlayback();
                if (normalizedInitialId === 'master-overview') {
                  window.history.replaceState(null, '', '/?podcast=master-overview' + (lang === 'en' ? '-en' : ''));
                } else if (normalizedInitialId || studioOpen) handleSelectActiveLesson(activeLesson, lang);
              }}>{lang === 'en' ? 'English' : 'ไทย'}</button>
          )}
        </div>
        <select aria-label="Playback speed" value={speed} onChange={e => setSpeed(Number(e.target.value) as PlaybackSpeed)}>
          {PLAYBACK_SPEEDS.map(rate => <option key={rate} value={rate}>{rate}×</option>)}
        </select>
        <button className="btn btn-primary" onClick={() => {
          if (globalPlayer.currentEpisode && globalPlayer.currentEpisode.exam !== 'ielts' && globalPlayer.trackLang === podcastLang && (globalPlayer.audioUrl || globalPlayer.isLoading) && !globalPlayer.error) {
            globalPlayer.setExpanded(true);
          } else globalPlayer.playContinuousQueue(podcastLang, 'gmat');
        }}>
          <Headphones size={16}/>
          {globalPlayer.currentEpisode && globalPlayer.currentEpisode.exam !== 'ielts' && globalPlayer.trackLang === podcastLang && !globalPlayer.error
            ? isThai ? 'เปิดเครื่องเล่น' : 'Open player'
            : isThai ? 'เล่นต่อเนื่อง' : 'Play series'}
        </button>
      </section>
      {globalPlayer.error && globalPlayer.trackLang === podcastLang && <p role="alert">
        {isThai ? 'ยังเล่นตอนนี้ไม่ได้ ลองอีกครั้งหรือฟังเสียงบรรยายในบทเรียน' : 'This episode couldn’t play. Try again or open the lesson for narration.'}
      </p>}

      {/* EP 00 Featured Master Overview Visual Story Podcast Theater */}
      <div
        className="card-elevated"
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
          background: 'linear-gradient(135deg, rgba(133, 62, 48, 0.08) 0%, var(--surface) 58%)',
          border: '1.5px solid var(--teal)'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 10 }}>
          <div style={{ minWidth: 0, flex: '1 1 260px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap', marginBottom: 4 }}>
              <span className="badge badge-teal">EP 00{masterMeta ? (masterRuntime ? ` · ${masterRuntime}` : '') : isThai ? ' · ยังไม่มีเสียง' : ' · Audio pending'}</span>
            </div>
            <h2 style={{ fontSize: 18.5, fontWeight: 800, lineHeight: 1.3 }}>
              {masterTitle.replace(/^EP 00\s*[:·-]\s*/i, '')}
            </h2>
            <p style={{ fontSize: 13.2, color: 'var(--ink-soft)', marginTop: 4, lineHeight: 1.5 }}>
              {englishOverview
                ? (masterMeta ? 'English overview of all three sections, scoring, pacing and study strategy.' : 'The English overview has not been uploaded yet.')
                : isThai ? GMAT_MASTER_OVERVIEW_PODCAST_TH.subtitleTh : GMAT_MASTER_OVERVIEW_PODCAST_TH.subtitleEn}
            </p>
          </div>

          <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
            <button
              type="button"
              className={`btn btn-sm ${sharedId === masterKey ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => handleShareEpisode(masterKey, masterTitle)}
              title={ep00ShareUrl}
            >
              {sharedId === masterKey ? <Check size={14} /> : <Share2 size={14} />}
              <span>
                {sharedId === masterKey
                  ? isThai ? 'คัดลอกลิงก์แล้ว!' : 'Link Copied!'
                  : isThai ? 'แชร์ลิงก์ EP 00' : 'Share EP 00'}
              </span>
            </button>

            <details className="podcast-story">
              <summary>{isThai ? 'ตัวเลือก' : 'More'}</summary>
              <button
              type="button"
              className="btn btn-ghost btn-sm"
              disabled={masterUploading}
              onClick={() => masterInputRef.current?.click()}
              title={isThai ? 'อัปโหลดไฟล์เสียงอื่นมาแทนที่ (ไม่บังคับ)' : 'Optional: upload custom audio'}
              style={{ fontSize: 12 }}
            >
              {masterUploading ? <Loader2 size={13} className="spin-icon" /> : <Upload size={13} />}
              <span>{isThai ? 'อัปโหลดเสียงเอง' : 'Upload audio'}</span>
              </button>
            </details>
          </div>
        </div>

        <div className="overview-actions">
          {masterMeta && <>
            <button className="btn btn-primary" onClick={toggleMasterPlay} disabled={activeMaster && globalPlayer.isLoading}
              aria-label={effectiveMasterPlaying ? 'Pause master podcast' : 'Play master podcast'}>
              {effectiveMasterPlaying ? <Pause size={16}/> : <Play size={16}/>}
              {effectiveMasterPlaying ? isThai ? 'หยุดชั่วคราว' : 'Pause overview' : isThai ? 'ฟังภาพรวม' : 'Play overview'}
            </button>
            {activeMaster && globalPlayer.duration > 0 && <small>{fmtTime(globalPlayer.duration)}</small>}
            <a href={masterAudioUrl} download={masterFilename} className="btn btn-ghost btn-sm"
              aria-label={isThai ? 'ดาวน์โหลดไฟล์เสียง' : 'Download overview'}><Download size={16}/></a>
          </>}
          <OverviewVideo key={overviewVideoKey} lang={podcastLang} isThai={isThai}
            mediaKey={overviewVideoKey} version={videoVersions[overviewVideoKey]}
            audioPlaying={globalPlayer.isPlaying} pauseAudio={globalPlayer.pausePlayback} />
        </div>

        {/* Split Synchronized Visual Storyboard + Interactive Timestamped Transcript */}
        {!englishOverview && <details className="podcast-story">
          <summary>{isThai ? 'ภาพประกอบและบทถอดเสียง' : 'Visual guide & transcript'}</summary>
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
                          {isActive && effectiveMasterPlaying && (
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
        </div></details>}
      </div>

      <section className="card">
        <div className="panel-title">
          <h2>{isThai ? 'พอดแคสต์รายบท' : 'Lesson episodes'}</h2>
          <Radio size={20} color="var(--teal)"/>
        </div>
        {CURRICULUM_LESSONS.map((lesson, idx) => {
          const selected = lesson.id === activeLesson.id;
          const active = globalPlayer.currentEpisode?.id === lesson.id && globalPlayer.trackLang === podcastLang;
          const playing = active && globalPlayer.isPlaying;
          const key = lesson.id + (englishOverview ? '-en' : '');
          const recording = uploadedMap[key];
          const runtime = podcastDurationLabel(recording?.durationSeconds || (active && globalPlayer.sourceMode === 'recorded' ? globalPlayer.duration : undefined), isThai);
          const detail = recording ? runtime : podcastFallbackLabel(isThai);
          const title = lesson.title[englishOverview ? 'en' : langKey];
          const lessonVideoKey = `podcast-lesson-${lesson.id}-${podcastLang}`;
          const showStudio = selected && studioOpen;
          const toggle = () => {
            handleSelectActiveLesson(lesson);
            if (!selected) setStudioOpen(false);
            if (active && !globalPlayer.error && globalPlayer.audioUrl) globalPlayer.togglePlay();
            else globalPlayer.playEpisode(lesson.id, podcastLang);
          };
          return <React.Fragment key={lesson.id}>
            <div className={`episode-row ${active || showStudio || (selected && normalizedInitialId) ? 'selected' : ''}`}
              ref={selected ? studioSectionRef : undefined}>
              <button className="episode-play" disabled={active && globalPlayer.isLoading}
                aria-label={`${playing ? 'Pause' : 'Play'} ${title}`} onClick={toggle}>
                {active && globalPlayer.isLoading ? <Loader2 className="spin-icon" size={18}/> : playing ? <Pause size={16}/> : <Play size={16}/>}
              </button>
              <button className="episode-title" onClick={toggle} disabled={active && globalPlayer.isLoading}>
                {title}
                <small>EP {String(idx + 1).padStart(2, '0')} · {lesson.section}{detail && ` · ${detail}`}
                </small>
              </button>
              <div className="episode-actions">
                <OverviewVideo key={lessonVideoKey} lang={podcastLang} isThai={isThai}
                  mediaKey={lessonVideoKey} version={videoVersions[lessonVideoKey]}
                  episodeTitle={title} audioPlaying={globalPlayer.isPlaying} pauseAudio={globalPlayer.pausePlayback} />
                {onSelectLesson && <button className="btn btn-ghost btn-sm" onClick={() => onSelectLesson(lesson.id)}>
                  {isThai ? 'อ่านบทเรียน' : 'Read lesson'}
                </button>}
                <button className="btn btn-ghost btn-sm" aria-label={`Share ${title}`} onClick={() => handleShareEpisode(key, title)}>
                  {sharedId === key ? <Check size={16}/> : <Share2 size={16}/>}
                </button>
                <button className="btn btn-secondary btn-sm" aria-expanded={showStudio} onClick={() => {
                  handleSelectActiveLesson(lesson);
                  setStudioOpen(!showStudio);
                }}>
                  {isThai ? 'ตัวเลือก' : 'More'}{showStudio ? <ChevronUp size={14}/> : <ChevronDown size={14}/>}
                </button>
              </div>
            </div>
            {showStudio && <AudioOverviewStudio key={key} lesson={lesson} enrichment={LESSON_ENRICHMENT[lesson.id]}
              isThai={isThai} podcastLang={podcastLang} onAudioUploaded={refreshUploadedList}/>}
          </React.Fragment>;
        })}
      </section>
        </>
      )}
    </div>
  );
};
