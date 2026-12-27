import { IeltsStudyNote } from './IeltsStudyNote';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Download,
  FileText,
  Gauge,
  Globe,
  Headphones,
  ListMusic,
  Loader2,
  Mic,
  Moon,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  Share2,
  SkipBack,
  SkipForward,
  Smartphone,
  X
} from 'lucide-react';
import { podcastDurationLabel, podcastFallbackLabel } from '../utils/podcastDisplay';
import { usePodcastPlayer } from '../context/PodcastPlayerContext';
import { PLAYBACK_SPEEDS } from '../utils/voice';
import { buildPodcastShareUrl, shareOrCopyPodcastUrl } from '../utils/sharePodcast';
import { LessonVisual } from './LessonVisual';

interface GlobalPodcastDockProps {
  isThai: boolean;
}

function fmtClock(sec: number): string {
  const s = Math.max(0, Math.floor(sec || 0));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${String(r).padStart(2, '0')}`;
}

export const GlobalPodcastDock: React.FC<GlobalPodcastDockProps> = ({ isThai }) => {
  const {
    episodes,
    uploadedMap,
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
    togglePlay,
    seekTo,
    skipBy,
    playNext,
    playPrevious,
    dismissPlayer
  } = usePodcastPlayer();

  const [copiedShare, setCopiedShare] = useState(false);
  const transcriptBoxRef = useRef<HTMLDivElement | null>(null);
  const turnRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const timedTurns = useMemo(() => {
    if (turns.length === 0) return [];
    const hasExact = turns.every((t) => typeof t.startSec === 'number');
    if (hasExact) {
      const totalDur = duration > 0 ? duration : turns[turns.length - 1]?.endSec || turns.length * 60;
      return turns.map((t, i) => ({
        ...t,
        startSec: t.startSec ?? 0,
        endSec: t.endSec ?? (i < turns.length - 1 ? (turns[i + 1].startSec ?? totalDur) : totalDur)
      }));
    }
    const totalDur = duration > 0 ? duration : turns.length * 10;
    const totalChars = Math.max(1, turns.reduce((acc, t) => acc + Math.max(20, t.text.length), 0));
    let cursor = 0;
    return turns.map((t, i) => {
      const startSec = cursor;
      const weight = Math.max(20, t.text.length) / totalChars;
      const endSec = i === turns.length - 1 ? totalDur : cursor + totalDur * weight;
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

  // Smooth auto-scroll Lyrics-style transcript inside the expanded sheet
  useEffect(() => {
    if (!expanded || activeTabInSheet !== 'transcript' || !isPlaying) return;
    const box = transcriptBoxRef.current;
    const item = turnRefs.current[activeTurnIdx];
    if (!box || !item) return;
    const targetTop = item.offsetTop - box.offsetTop - box.clientHeight / 2 + item.clientHeight / 2;
    box.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' });
  }, [activeTurnIdx, activeTabInSheet, expanded, isPlaying]);

  // Lock body scroll when full-screen sheet is open
  useEffect(() => {
    if (!expanded) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [expanded]);

  if (!currentEpisode) return null;

  const trackLabel = sourceMode === 'on-demand' ? podcastFallbackLabel(isThai) : trackLang === 'en' ? 'English' : 'ไทย';
  const progressPct = duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;
  const remainingSec = Math.max(0, (duration || 0) - currentTime);
  const rawTitle = trackLang === 'en' ? currentEpisode.titleEn : isThai ? currentEpisode.titleTh : currentEpisode.titleEn;
  const title = rawTitle.replace(/^EP\s*\d+\s*[:·-]\s*/i, '');
  const shareKey = trackLang === 'en' ? `${currentEpisode.id}-en` : currentEpisode.id;

  const handleShare = async () => {
    await shareOrCopyPodcastUrl(shareKey, `${currentEpisode.epNumber} · ${title}`, isThai);
    setCopiedShare(true);
    window.setTimeout(() => setCopiedShare(false), 2200);
  };

  const cycleSpeed = () => {
    const idx = PLAYBACK_SPEEDS.indexOf(speed);
    const next = PLAYBACK_SPEEDS[(idx + 1) % PLAYBACK_SPEEDS.length];
    setSpeed(next);
  };

  const sleepLabel =
    sleepMode === 'off'
      ? isThai ? 'ตั้งเวลาปิด' : 'Sleep'
      : sleepMode === 'episode'
        ? isThai ? 'หยุดเมื่อจบตอน' : 'End of EP'
        : sleepRemainingSec !== null
          ? fmtClock(sleepRemainingSec)
          : sleepMode;

  return (
    <>
      {/* 1. PERSISTENT FLOATING MINI-PLAYER BAR (Spotify / YouTube Music Style) */}
      {!expanded && (
        <div
          className="sp-mini-dock"
          role="region"
          aria-label="Continuous Podcast Mini-Player"
        >
          {/* Top Slim Continuous Progress Hairline */}
          <div className="sp-mini-progress-track" aria-hidden="true">
            <div className="sp-mini-progress-fill" style={{ width: `${progressPct}%` }} />
          </div>

          <div className="sp-mini-inner">
            {/* Tap Info Area -> Expands Full-Screen Now-Playing Sheet */}
            <button
              type="button"
              className="sp-mini-info"
              onClick={() => setExpanded(true)}
              aria-label={isThai ? 'ขยายหน้าจอควบคุมพอดแคสต์' : 'Expand Now Playing'}
            >
              <div
                className="sp-mini-art"
                style={{
                  background: `linear-gradient(135deg, ${currentEpisode.accentFrom}, ${currentEpisode.accentTo})`
                }}
              >
                {isPlaying ? (
                  <span className="eq-bars" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                ) : (
                  <Headphones size={16} color="#FFFFFF" />
                )}
              </div>

              <div className="sp-mini-meta">
                <strong className="sp-mini-title">
                  {currentEpisode.epNumber} · {title}
                </strong>
                <span className="sp-mini-sub">
                  <span>{error ? isThai ? 'ลองเล่นอีกครั้ง' : 'Tap play to retry' : trackLabel}</span>
                  <span>•</span>
                  <span className="mono">{fmtClock(currentTime)} / {duration ? fmtClock(duration) : '–:––'}</span>
                  <span className="sp-hide-xs">• {speed}×</span>
                </span>
              </div>
            </button>

            {/* Right Transport Controls */}
            <div className="sp-mini-controls">
              <button
                type="button"
                className="sp-mini-icon-btn sp-hide-xs"
                onClick={() => skipBy(-15)}
                title="-15s"
                aria-label="Rewind 15 seconds"
              >
                <RotateCcw size={16} />
              </button>

              <button
                type="button"
                className="sp-mini-play-btn pressable"
                onClick={togglePlay}
                aria-label={isPlaying ? 'Pause podcast' : 'Play podcast'}
              >
                {isLoading ? (
                  <Loader2 size={17} className="spin-icon" />
                ) : isPlaying ? (
                  <Pause size={17} />
                ) : (
                  <Play size={17} style={{ marginLeft: 2 }} />
                )}
              </button>

              <button
                type="button"
                className="sp-mini-icon-btn"
                onClick={playNext}
                title={isThai ? 'ตอนถัดไป' : 'Next Episode'}
                aria-label="Next episode"
              >
                <SkipForward size={17} />
              </button>

              <button
                type="button"
                className="sp-mini-icon-btn"
                onClick={() => setExpanded(true)}
                title={isThai ? 'ขยายเต็มจอ' : 'Open full player'}
                aria-label="Expand player"
              >
                <ChevronUp size={18} />
              </button>

              <button
                type="button"
                className="sp-mini-icon-btn sp-mini-close"
                onClick={dismissPlayer}
                title={isThai ? 'ปิดตัวเล่น' : 'Close player'}
                aria-label="Close player"
              >
                <X size={16} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 2. EXPANDABLE FULL-SCREEN NOW-PLAYING SHEET (Spotify / YouTube Music Style) */}
      {expanded && (
        <div
          className="sp-sheet-overlay"
          style={{
            backgroundColor: '#221713',
            backgroundImage: `radial-gradient(circle at 50% 0%, ${currentEpisode.accentFrom}55 0%, rgba(39, 25, 21, 0.96) 46%, #1e1310 100%)`
          }}
          role="dialog"
          aria-modal="true"
          aria-label="Now Playing Podcast"
        >
          <div className="sp-sheet-container">
            {/* Sheet Top Header */}
            <div className="sp-sheet-header">
              <button
                type="button"
                className="sp-sheet-icon-btn"
                onClick={() => setExpanded(false)}
                aria-label={isThai ? 'ย่อลงแถบด้านล่าง' : 'Minimize player'}
              >
                <ChevronDown size={22} />
              </button>

              <div style={{ textAlign: 'center', minWidth: 0 }}>
                <div style={{ fontSize: 10.5, fontWeight: 800, letterSpacing: 1.1, color: '#ffcd97', textTransform: 'uppercase' }}>
                  {isThai ? 'เล่นต่อเนื่องจากเพลย์ลิสต์' : 'PLAYING FROM QUEUE'}
                </div>
                <div style={{ fontSize: 12.5, fontWeight: 700, color: '#E2E8F0', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {currentEpisode.exam === 'ielts' ? 'IELTS 2026 Band 8+ Audio Series' : 'GMAT Focus 705+ Audio Series'}
                </div>
              </div>

              <button
                type="button"
                className="sp-sheet-icon-btn"
                onClick={handleShare}
                title={buildPodcastShareUrl(shareKey)}
                aria-label="Share episode link"
              >
                {copiedShare ? <Check size={18} color="#efaf77" /> : <Share2 size={18} />}
              </button>
            </div>

            {/* YouTube Music Style 3-Tab Switcher (Player / Up Next / Transcript) */}
            <div className="sp-sheet-tabs" role="tablist">
              <button
                type="button"
                className={`sp-sheet-tab ${activeTabInSheet === 'player' ? 'active' : ''}`}
                onClick={() => setActiveTabInSheet('player')}
              >
                <Headphones size={14} />
                <span>{isThai ? 'กำลังเล่น' : 'Player'}</span>
              </button>
              <button
                type="button"
                className={`sp-sheet-tab ${activeTabInSheet === 'queue' ? 'active' : ''}`}
                onClick={() => setActiveTabInSheet('queue')}
              >
                <ListMusic size={14} />
                <span>{isThai ? `คิวถัดไป (${episodes.length})` : `Up Next (${episodes.length})`}</span>
              </button>
              <button
                type="button"
                className={`sp-sheet-tab ${activeTabInSheet === 'transcript' ? 'active' : ''}`}
                onClick={() => setActiveTabInSheet('transcript')}
              >
                <FileText size={14} />
                <span>{isThai ? 'เนื้อหาซิงค์' : 'Transcript'}</span>
              </button>
            </div>

            {/* TAB 1: NOW PLAYING */}
            {activeTabInSheet === 'player' && (
              <div className="sp-player-body">
                {/* Album Art / Live Concept Stage */}
                <div className="sp-cover-stage">
                  <div className="sp-cover-top-row">
                    <span className="badge badge-teal mono" style={{ fontSize: 11 }}>
                      {currentEpisode.epNumber} • {currentEpisode.section}
                    </span>

                    {/* Inline TH / EN Language Track Toggle */}
                    <div className="podcast-speed-bar" style={{ padding: '2px 5px' }}>
                      <Globe size={12} color="#ffcd97" />
                      <button
                        type="button"
                        className={`podcast-speed-pill ${trackLang === 'th' ? 'active' : ''}`}
                        onClick={() => setTrackLang('th')}
                        style={{ padding: '3px 9px', fontSize: 11 }}
                      >
                        TH
                      </button>
                      <button
                        type="button"
                        className={`podcast-speed-pill ${trackLang === 'en' ? 'active' : ''}`}
                        onClick={() => setTrackLang('en')}
                        style={{ padding: '3px 9px', fontSize: 11 }}
                      >
                        EN
                      </button>
                    </div>
                  </div>

                  {currentEpisode.id === 'master-overview' || currentEpisode.exam === 'ielts' ? (
                    <div
                      style={{
                        flex: 1,
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 10,
                        padding: '22px 14px',
                        borderRadius: 16,
                        background: `linear-gradient(145deg, #271a17 0%, #36201c 52%, ${currentEpisode.accentFrom} 100%)`,
                        border: '1px solid rgba(255, 205, 151, 0.35)',
                        textAlign: 'center'
                      }}
                    >
                      <div style={{ fontSize: 44, fontWeight: 900, letterSpacing: -1.5, color: '#FFFFFF', lineHeight: 1 }}>
                        {currentEpisode.exam === 'ielts' ? (
                          <>Band 8<span style={{ color: '#efaf77' }}>+</span></>
                        ) : (
                          <>705<span style={{ color: '#efaf77' }}>+</span></>
                        )}
                      </div>
                      <div style={{ fontSize: 13, fontWeight: 800, letterSpacing: 2, color: '#f5e5dd', textTransform: 'uppercase' }}>
                        {currentEpisode.exam === 'ielts'
                          ? `IELTS 2026 · ${currentEpisode.section}`
                          : 'GMAT FOCUS 2026 MASTER SERIES'}
                      </div>
                      {timedTurns[activeTurnIdx]?.chapter && (
                        <span className="badge badge-teal" style={{ marginTop: 4, fontSize: 11.5 }}>
                          {timedTurns[activeTurnIdx].chapter}
                        </span>
                      )}
                    </div>
                  ) : (
                    <div style={{ background: 'var(--surface)', borderRadius: 14, padding: 8, color: 'var(--ink)' }}>
                      <LessonVisual lessonId={currentEpisode.id} isThai={trackLang === 'th'} />
                    </div>
                  )}
                </div>

                {currentEpisode.exam === 'ielts' && sourceMode === 'recorded' && (
                  <IeltsStudyNote mediaKey={currentEpisode.id + '-' + trackLang} seconds={currentTime} />
                )}
                {/* Title & Lock-Screen Controller Notice */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
                    <div style={{ minWidth: 0 }}>
                      <h2 style={{ fontSize: 20, fontWeight: 800, color: '#FFFFFF', lineHeight: 1.28 }}>
                        {title}
                      </h2>
                      <p style={{ fontSize: 13, color: '#94A3B8', marginTop: 3 }}>
                        {trackLabel} • {trackLang === 'en' ? currentEpisode.subtitleEn : isThai ? currentEpisode.subtitleTh : currentEpisode.subtitleEn}
                      </p>
                    </div>
                  </div>

                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      fontSize: 11.5,
                      color: '#ffcd97',
                      background: 'rgba(239, 175, 119, 0.12)',
                      border: '1px solid rgba(239, 175, 119, 0.28)',
                      padding: '5px 10px',
                      borderRadius: 999,
                      alignSelf: 'flex-start',
                      marginTop: 2
                    }}
                  >
                    <Smartphone size={12} />
                    <span>
                      {isThai
                        ? 'ใช้ปุ่มควบคุมบนหน้าจอล็อกได้ในอุปกรณ์ที่รองรับ'
                        : 'Lock-screen controls on supported devices'}
                    </span>
                  </div>

                  <details style={{ fontSize: 12, color: '#94A3B8', marginTop: 4 }}>
                    <summary>{isThai ? 'เกี่ยวกับเสียงนี้' : 'About this audio'}</summary>
                    <p style={{ marginTop: 5 }}>
                      {isThai
                        ? 'พอดแคสต์ต้นฉบับและเสียงตามสั่งใน EloFocus สร้างด้วย AI'
                        : 'Original podcast recordings and on-demand audio in EloFocus are AI-generated.'}
                    </p>
                  </details>

                  {error && (
                    <div style={{ padding: '7px 10px', borderRadius: 10, background: 'rgba(220,38,38,0.22)', color: '#FCA5A5', fontSize: 12.5 }}>
                      {error}
                    </div>
                  )}
                </div>

                {/* Scrubbing Timeline */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  <input
                    type="range"
                    className="sp-scrub-slider"
                    min={0}
                    max={duration || 100}
                    step={0.5}
                    value={currentTime}
                    onChange={(e) => seekTo(Number(e.target.value))}
                    aria-label="Podcast timeline"
                  />
                  <div className="mono" style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5, color: '#94A3B8' }}>
                    <span>{fmtClock(currentTime)}</span>
                    <span>-{fmtClock(remainingSec)}</span>
                  </div>
                </div>

                {/* Iconic 5-Button Transport Cluster */}
                <div className="sp-transport-row">
                  <button
                    type="button"
                    className="sp-transport-btn"
                    onClick={playPrevious}
                    aria-label="Previous episode"
                  >
                    <SkipBack size={24} />
                  </button>

                  <button
                    type="button"
                    className="sp-transport-btn sp-skip-btn"
                    onClick={() => skipBy(-15)}
                    aria-label="Rewind 15 seconds"
                  >
                    <RotateCcw size={22} />
                    <span className="mono">15</span>
                  </button>

                  <button
                    type="button"
                    className="sp-transport-play pressable"
                    onClick={togglePlay}
                    aria-label={isPlaying ? 'Pause' : 'Play'}
                  >
                    {isLoading ? (
                      <Loader2 size={28} className="spin-icon" />
                    ) : isPlaying ? (
                      <Pause size={28} />
                    ) : (
                      <Play size={28} style={{ marginLeft: 3 }} />
                    )}
                  </button>

                  <button
                    type="button"
                    className="sp-transport-btn sp-skip-btn"
                    onClick={() => skipBy(15)}
                    aria-label="Forward 15 seconds"
                  >
                    <RotateCw size={22} />
                    <span className="mono">15</span>
                  </button>

                  <button
                    type="button"
                    className="sp-transport-btn"
                    onClick={playNext}
                    aria-label="Next episode"
                  >
                    <SkipForward size={24} />
                  </button>
                </div>

                {/* Bottom Utility Bar: Speed, Continuous Auto-Next, Sleep Timer, Download */}
                <div className="sp-utility-bar">
                  <button
                    type="button"
                    className="sp-util-pill"
                    onClick={cycleSpeed}
                    title={isThai ? 'ปรับความเร็วเสียง' : 'Playback speed'}
                  >
                    <Gauge size={14} color="#ffcd97" />
                    <span className="mono">{speed}×</span>
                  </button>

                  <button
                    type="button"
                    className={`sp-util-pill ${autoPlayNext ? 'active' : ''}`}
                    onClick={() => setAutoPlayNext(!autoPlayNext)}
                  >
                    <ListMusic size={14} />
                    <span>{isThai ? (autoPlayNext ? 'เล่นต่อเนื่อง: เปิด' : 'เล่นต่อเนื่อง: ปิด') : autoPlayNext ? 'Auto-Next: ON' : 'Auto-Next: OFF'}</span>
                  </button>

                  <button
                    type="button"
                    className={`sp-util-pill ${sleepMode !== 'off' ? 'active' : ''}`}
                    onClick={cycleSleepTimer}
                  >
                    <Moon size={14} />
                    <span>{sleepLabel}</span>
                  </button>

                  {audioUrl && (
                    <a
                      href={audioUrl}
                      download={`${shareKey}.m4a`}
                      className="sp-util-pill"
                      title={isThai ? 'ดาวน์โหลดไฟล์เสียง' : 'Download audio'}
                    >
                      <Download size={14} />
                    </a>
                  )}
                </div>
              </div>
            )}

            {/* TAB 2: CONTINUOUS UP-NEXT QUEUE */}
            {activeTabInSheet === 'queue' && (
              <div className="sp-queue-body">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                  <div>
                    <strong style={{ fontSize: 15, color: '#FFFFFF' }}>
                      {isThai ? 'คิวเล่นต่อเนื่องทั้ง 11 ตอน' : 'Continuous 11-Episode Queue'}
                    </strong>
                    <div style={{ fontSize: 12, color: '#94A3B8' }}>
                      {isThai ? 'จบตอนแล้วเล่นตอนถัดไปอัตโนมัติเหมือน Spotify' : 'Plays continuously from EP 00 through EP 10'}
                    </div>
                  </div>
                  <div className="podcast-speed-bar">
                    <Globe size={12} color="#ffcd97" />
                    <button
                      type="button"
                      className={`podcast-speed-pill ${trackLang === 'th' ? 'active' : ''}`}
                      onClick={() => setTrackLang('th')}
                      style={{ padding: '3px 10px' }}
                    >
                      Thai
                    </button>
                    <button
                      type="button"
                      className={`podcast-speed-pill ${trackLang === 'en' ? 'active' : ''}`}
                      onClick={() => setTrackLang('en')}
                      style={{ padding: '3px 10px' }}
                    >
                      English
                    </button>
                  </div>
                </div>

                <div className="sp-queue-list">
                  {episodes.map((ep) => {
                    const active = ep.id === currentEpisode.id;
                    const recording = uploadedMap[trackLang === 'en' ? `${ep.id}-en` : ep.id];
                    const pending = ep.id === 'master-overview' && !recording;
                    const detail = recording ? podcastDurationLabel(recording.durationSeconds, isThai) : pending
                      ? (isThai ? 'ยังไม่มีเสียง' : 'Audio pending') : podcastFallbackLabel(isThai);
                    return (
                      <button
                        key={ep.id}
                        type="button"
                        className={`sp-queue-row ${active ? 'active' : ''}`}
                        disabled={pending}
                        onClick={() => {
                          playEpisode(ep.id, trackLang, 0);
                          setActiveTabInSheet('player');
                        }}
                      >
                        <div
                          className="sp-queue-badge"
                          style={{
                            background: active
                              ? '#efaf77'
                              : `linear-gradient(135deg, ${ep.accentFrom}, ${ep.accentTo})`,
                            color: active ? '#331c15' : '#FFFFFF'
                          }}
                        >
                          {active && isPlaying ? (
                            <span className="eq-bars" aria-hidden="true">
                              <i />
                              <i />
                              <i />
                            </span>
                          ) : (
                            <span className="mono" style={{ fontSize: 11, fontWeight: 800 }}>
                              {ep.epNumber.replace('EP ', '')}
                            </span>
                          )}
                        </div>

                        <div style={{ flex: 1, minWidth: 0, textAlign: 'left' }}>
                          <div style={{ fontSize: 13.8, fontWeight: 700, color: active ? '#ffcd97' : '#F8FAFC', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                            {trackLang === 'en' ? ep.titleEn : isThai ? ep.titleTh : ep.titleEn}
                          </div>
                          <div style={{ display: 'flex', gap: 6, alignItems: 'center', marginTop: 3, fontSize: 11, color: '#94A3B8' }}>
                            <span>{ep.section}</span>
                            {detail && <span>· {detail}</span>}
                          </div>
                        </div>

                        {pending ? <span>{isThai ? 'รอเสียง' : 'Pending'}</span> : active ? (
                          <span className="mono" style={{ fontSize: 11, color: '#efaf77', fontWeight: 700 }}>
                            {isPlaying ? 'NOW' : 'PAUSED'}
                          </span>
                        ) : (
                          <Play size={14} color="#94A3B8" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* TAB 3: SPOTIFY LYRICS-STYLE SYNCED TRANSCRIPT */}
            {activeTabInSheet === 'transcript' && (
              <div className="sp-lyrics-body">
                {timedTurns.length === 0 ? (
                  <div style={{ padding: 28, textAlign: 'center', color: '#94A3B8', fontSize: 13.5 }}>
                    {isThai
                      ? 'ยังไม่มีบทถอดเสียงซิงค์สำหรับแทร็กนี้ — สามารถฟังเสียงต่อได้ทันที'
                      : 'No synced transcript available for this track yet — audio playback continues seamlessly.'}
                  </div>
                ) : (
                  <div ref={transcriptBoxRef} className="sp-lyrics-scroll">
                    {timedTurns.map((turn, idx) => {
                      const active = idx === activeTurnIdx;
                      const isMale = turn.speaker === 'MaleHost' || turn.speaker === 'CoachOui';
                      return (
                        <button
                          key={idx}
                          ref={(el) => {
                            turnRefs.current[idx] = el;
                          }}
                          type="button"
                          className={`sp-lyric-card ${active ? 'active' : ''}`}
                          onClick={() => seekTo(turn.startSec)}
                        >
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', gap: 8, marginBottom: 4 }}>
                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 11, fontWeight: 800, color: isMale ? '#ffcd97' : '#FDBA74', textTransform: 'uppercase' }}>
                              <Mic size={11} />
                              {isMale ? 'Male Voice' : 'Female Voice'}
                              {turn.chapter && <span style={{ opacity: 0.8, textTransform: 'none' }}>• {turn.chapter}</span>}
                            </span>
                            <span className="mono" style={{ fontSize: 11, color: active ? '#efaf77' : '#94A3B8', fontWeight: 700 }}>
                              {fmtClock(turn.startSec)}
                            </span>
                          </div>
                          <p style={{ fontSize: active ? 15.2 : 13.8, lineHeight: 1.58, color: active ? '#FFFFFF' : '#CBD5E1', fontWeight: active ? 600 : 400, textAlign: 'left' }}>
                            {turn.text}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};
