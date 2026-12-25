import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronUp,
  Download,
  Headphones,
  Loader2,
  Pause,
  Play,
  Radio,
  RefreshCw,
  Share2,
  Upload
} from 'lucide-react';
import {
  IELTS_PODCAST_EPISODES,
  type IeltsPodcastItem,
  type IeltsSkillTag
} from '../data/ieltsPodcasts';
import { usePodcastPlayer } from '../context/PodcastPlayerContext';
import { buildPodcastShareUrl, shareOrCopyPodcastUrl } from '../utils/sharePodcast';
import { podcastDownloadName, podcastDurationLabel } from '../utils/podcastDisplay';
import { PLAYBACK_SPEEDS, type PlaybackSpeed } from '../utils/voice';
import { IeltsVideoPreviewButton } from './IeltsVideoPreviewModal';
import { OverviewVideo } from './OverviewVideo';

type PilotOverviewTrack = {
  key: string;
  sha: string;
  bytes: number;
  chunks: number;
  duration: number;
  labelEn: string;
  labelTh: string;
  videoUrl: string;
};

type PilotOverviewManifest = {
  pilot: boolean;
  label: string;
  tracks: Partial<Record<'th' | 'en', PilotOverviewTrack>>;
};

interface IeltsAudioHubProps {
  isThai: boolean;
  podcastLang: 'th' | 'en';
  setPodcastLang: (lang: 'th' | 'en') => void;
  initialEpisodeId?: string | null;
}

const SKILL_FILTERS: { id: 'ALL' | Exclude<IeltsSkillTag, 'OVERVIEW'>; en: string; th: string }[] = [
  { id: 'ALL', en: 'All skills', th: 'ทุกทักษะ' },
  { id: 'LISTENING', en: 'Listening', th: 'Listening' },
  { id: 'READING', en: 'Reading', th: 'Reading' },
  { id: 'WRITING', en: 'Writing', th: 'Writing' },
  { id: 'SPEAKING', en: 'Speaking', th: 'Speaking' }
];

export const IeltsAudioHub: React.FC<IeltsAudioHubProps> = ({
  isThai,
  podcastLang,
  setPodcastLang,
  initialEpisodeId = null
}) => {
  const globalPlayer = usePodcastPlayer();
  const { uploadedMap, refreshUploadedMap, speed, setSpeed } = globalPlayer;

  const [skillFilter, setSkillFilter] = useState<'ALL' | Exclude<IeltsSkillTag, 'OVERVIEW'>>('ALL');
  const [expandedId, setExpandedId] = useState<string | null>(() =>
    initialEpisodeId && initialEpisodeId !== 'ielts-master-overview' ? initialEpisodeId : null
  );
  const [sharedId, setSharedId] = useState<string | null>(null);
  const [uploadingKey, setUploadingKey] = useState<string | null>(null);
  const [pilotManifest, setPilotManifest] = useState<PilotOverviewManifest | null>(null);
  const uploadTargetKeyRef = useRef<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const isProdHost = ['elofocus.com', 'www.elofocus.com'].includes(window.location.hostname);

  useEffect(() => {
    if (isProdHost) return;
    let active = true;
    fetch('/ielts-overview-pilot.json')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: PilotOverviewManifest | null) => {
        if (active && data?.pilot && data.tracks) setPilotManifest(data);
      })
      .catch(() => {
        // Not an isolated pilot preview stage; ignore silently
      });
    return () => {
      active = false;
    };
  }, [isProdHost]);

  const isEn = podcastLang === 'en';
  const pilotOverviewTrack = !isProdHost ? pilotManifest?.tracks?.[podcastLang] : undefined;
  const overview = IELTS_PODCAST_EPISODES[0];
  const lessonEpisodes = IELTS_PODCAST_EPISODES.slice(1);

  const visibleLessons = useMemo(
    () =>
      skillFilter === 'ALL'
        ? lessonEpisodes
        : lessonEpisodes.filter((ep) => ep.section === skillFilter),
    [lessonEpisodes, skillFilter]
  );

  const keyFor = (episodeId: string) => (isEn ? `${episodeId}-en` : episodeId);
  const titleFor = (ep: IeltsPodcastItem) => (isEn || !isThai ? ep.titleEn : ep.titleTh);
  const subtitleFor = (ep: IeltsPodcastItem) => (isEn || !isThai ? ep.subtitleEn : ep.subtitleTh);
  const highlightsFor = (ep: IeltsPodcastItem) => (isEn || !isThai ? ep.highlightsEn : ep.highlightsTh);

  const liveCount = IELTS_PODCAST_EPISODES.filter((ep) => Boolean(uploadedMap[keyFor(ep.id)])).length;

  const overviewKey = keyFor(overview.id);
  const overviewMeta = uploadedMap[overviewKey];
  const overviewAudioUrl = `/api/lesson-audio?lessonId=${encodeURIComponent(overviewKey)}&v=${overviewMeta?.uploadedAt || 1}`;
  const overviewFilename = podcastDownloadName('ielts-ep00', podcastLang, overviewMeta?.filename);
  const overviewRuntime = podcastDurationLabel(overviewMeta?.durationSeconds, isThai);
  const activeOverview =
    globalPlayer.currentEpisode?.id === overview.id && globalPlayer.trackLang === podcastLang;
  const playingOverview = activeOverview && globalPlayer.isPlaying;

  const updateUrlForEpisode = (epKey: string) => {
    try {
      window.history.replaceState(null, '', `/?exam=ielts&podcast=${encodeURIComponent(epKey)}`);
    } catch {
      // ignore history errors
    }
  };

  const handleShare = async (epKey: string, title: string) => {
    await shareOrCopyPodcastUrl(epKey, title, isThai);
    setSharedId(epKey);
    window.setTimeout(() => {
      setSharedId((curr) => (curr === epKey ? null : curr));
    }, 2400);
  };

  const triggerUpload = (epKey: string) => {
    uploadTargetKeyRef.current = epKey;
    fileInputRef.current?.click();
  };

  const handleFileSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    const targetKey = uploadTargetKeyRef.current;
    if (!file || !targetKey) return;
    if (file.size > 23 * 1024 * 1024) {
      window.alert(
        isThai
          ? 'ไฟล์ใหญ่เกิน 23 MB กรุณาเลือกไฟล์เสียงขนาดไม่เกิน 23 MB'
          : 'Please upload an audio file under 23 MB.'
      );
      return;
    }
    setUploadingKey(targetKey);
    try {
      const form = new FormData();
      form.append('lessonId', targetKey);
      form.append('file', file);
      const r = await fetch(`/api/lesson-audio?lessonId=${encodeURIComponent(targetKey)}`, {
        method: 'POST',
        body: form
      });
      if (!r.ok) throw new Error('Upload failed');
      refreshUploadedMap();
    } catch {
      window.alert(isThai ? 'อัปโหลดเสียงไม่สำเร็จ' : 'Audio upload failed. Please try again.');
    } finally {
      setUploadingKey(null);
    }
  };

  const playOrToggleEpisode = (ep: IeltsPodcastItem) => {
    const epKey = keyFor(ep.id);
    updateUrlForEpisode(epKey);
    const active = globalPlayer.currentEpisode?.id === ep.id && globalPlayer.trackLang === podcastLang;
    if (active && !globalPlayer.error && globalPlayer.audioUrl) {
      globalPlayer.togglePlay();
    } else {
      globalPlayer.playEpisode(ep.id, podcastLang);
    }
  };

  const hasActiveIeltsInPlayer =
    globalPlayer.currentEpisode?.exam === 'ielts' &&
    globalPlayer.trackLang === podcastLang &&
    (globalPlayer.audioUrl || globalPlayer.isLoading) &&
    !globalPlayer.error;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
      <input
        ref={fileInputRef}
        type="file"
        accept="audio/*,.mp3,.wav,.m4a,.mp4,.ogg"
        hidden
        onChange={handleFileSelected}
      />

      <section className="podcast-controls">
        <img src="/elofocus-owl-192.png" alt="EloFocus IELTS" />
        <div>
          <strong>{isThai ? 'IELTS 2026 พอดแคสต์สองพิธีกร' : 'IELTS 2026 two-host series'}</strong>
          <small>
            {isThai ? 'ตอนที่พร้อมฟัง' : 'Recorded episodes'} · {liveCount}/{IELTS_PODCAST_EPISODES.length}
          </small>
        </div>

        <div className="seg-tabs" role="group" aria-label="IELTS podcast language">
          {(['en', 'th'] as const).map((lang) => (
            <button
              key={lang}
              type="button"
              aria-pressed={lang === podcastLang}
              className={`seg-tab ${lang === podcastLang ? 'active' : ''}`}
              onClick={() => {
                if (podcastLang === lang) return;
                setPodcastLang(lang);
                if (globalPlayer.currentEpisode) globalPlayer.pausePlayback();
              }}
            >
              {lang === 'en' ? 'English' : 'ไทย'}
            </button>
          ))}
        </div>

        <select
          aria-label="Playback speed"
          value={speed}
          onChange={(e) => setSpeed(Number(e.target.value) as PlaybackSpeed)}
        >
          {PLAYBACK_SPEEDS.map((rate) => (
            <option key={rate} value={rate}>
              {rate}×
            </option>
          ))}
        </select>

        <button
          type="button"
          className="btn btn-ghost btn-sm"
          onClick={refreshUploadedMap}
          aria-label={isThai ? 'รีเฟรชรายการเสียง' : 'Refresh episode status'}
          title={isThai ? 'รีเฟรชรายการเสียง' : 'Refresh episode status'}
        >
          <RefreshCw size={15} />
        </button>

        <button
          type="button"
          className="btn btn-primary"
          disabled={liveCount === 0}
          onClick={() => {
            if (hasActiveIeltsInPlayer) {
              globalPlayer.setExpanded(true);
            } else {
              globalPlayer.playContinuousQueue(podcastLang, 'ielts');
            }
          }}
        >
          <Headphones size={16} />
          {hasActiveIeltsInPlayer
            ? isThai
              ? 'เปิดเครื่องเล่น'
              : 'Open player'
            : isThai
              ? 'เล่นต่อเนื่อง'
              : 'Play series'}
        </button>
      </section>

      {globalPlayer.error &&
        globalPlayer.currentEpisode?.exam === 'ielts' &&
        globalPlayer.trackLang === podcastLang && (
          <p role="alert" style={{ fontSize: 13.5, color: 'var(--teal-ink)' }}>
            {isThai
              ? 'ตอนนี้ยังไม่ได้อัปโหลดเสียงในภาษาที่เลือก กรุณารอสักครู่หลังรันสคริปต์แล้วกดรีเฟรช'
              : 'This IELTS episode has not been uploaded in the selected language yet. Refresh once your upload finishes.'}
          </p>
        )}

      {/* EP 00 Featured IELTS 2026 Master Guide */}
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
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            flexWrap: 'wrap',
            gap: 10
          }}
        >
          <div style={{ minWidth: 0, flex: '1 1 260px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap', marginBottom: 4 }}>
              <span className="badge badge-teal">
                EP 00
                {overviewMeta
                  ? overviewRuntime
                    ? ` · ${overviewRuntime}`
                    : isThai
                      ? ' · พร้อมฟัง'
                      : ' · Ready'
                  : isThai
                    ? ' · รออัปโหลดเสียง'
                    : ' · Audio pending'}
              </span>
              <span className="badge badge-slate">IELTS 2026 · Academic & GT</span>
            </div>
            <h2 style={{ fontSize: 18.5, fontWeight: 800, lineHeight: 1.3 }}>{titleFor(overview)}</h2>
            <p style={{ fontSize: 13.4, color: 'var(--ink-soft)', marginTop: 4, lineHeight: 1.5 }}>
              {subtitleFor(overview)}
            </p>
          </div>

          <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
            <button
              type="button"
              className={`btn btn-sm ${sharedId === overviewKey ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => handleShare(overviewKey, titleFor(overview))}
              title={buildPodcastShareUrl(overviewKey)}
            >
              {sharedId === overviewKey ? <Check size={14} /> : <Share2 size={14} />}
              <span>
                {sharedId === overviewKey
                  ? isThai
                    ? 'คัดลอกลิงก์แล้ว'
                    : 'Link copied'
                  : isThai
                    ? 'แชร์ EP 00'
                    : 'Share EP 00'}
              </span>
            </button>

            <button
              type="button"
              className="btn btn-ghost btn-sm"
              disabled={uploadingKey === overviewKey}
              onClick={() => triggerUpload(overviewKey)}
              style={{ fontSize: 12 }}
            >
              {uploadingKey === overviewKey ? <Loader2 size={13} className="spin-icon" /> : <Upload size={13} />}
              <span>{isThai ? 'อัปโหลดเสียง' : 'Upload audio'}</span>
            </button>
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {highlightsFor(overview).map((item) => (
            <span
              key={item}
              style={{
                fontSize: 12,
                padding: '4px 10px',
                borderRadius: 999,
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                color: 'var(--ink-2)'
              }}
            >
              {item}
            </span>
          ))}
        </div>

        <div className="overview-actions">
          {overviewMeta ? (
            <>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => playOrToggleEpisode(overview)}
                disabled={activeOverview && globalPlayer.isLoading}
                aria-label={playingOverview ? 'Pause IELTS overview' : 'Play IELTS overview'}
              >
                {activeOverview && globalPlayer.isLoading ? (
                  <Loader2 size={16} className="spin-icon" />
                ) : playingOverview ? (
                  <Pause size={16} />
                ) : (
                  <Play size={16} />
                )}
                {playingOverview
                  ? isThai
                    ? 'หยุดชั่วคราว'
                    : 'Pause overview'
                  : isThai
                    ? 'ฟังภาพรวม IELTS 2026'
                    : 'Play IELTS overview'}
              </button>
              <a
                href={overviewAudioUrl}
                download={overviewFilename}
                className="btn btn-ghost btn-sm"
                aria-label={isThai ? 'ดาวน์โหลดไฟล์เสียง' : 'Download overview'}
              >
                <Download size={16} />
              </a>
            </>
          ) : (
            <small style={{ color: 'var(--ink-soft)' }}>
              {isThai
                ? 'กำลังเตรียมพอดแคสต์ตอนนี้ เมื่อพร้อมแล้วจะเปิดให้ฟังทันที'
                : 'This episode is being prepared and will be available to play when ready.'}
            </small>
          )}
          {isProdHost ? (
            <small style={{ color: 'var(--ink-soft)' }}>{isThai ? 'วิดีโอประกอบกำลังจัดทำ' : 'Companion video coming soon'}</small>
          ) : pilotOverviewTrack ? (
            <OverviewVideo
              key={pilotOverviewTrack.key}
              lang={podcastLang}
              isThai={isThai}
              audioPlaying={globalPlayer.isPlaying}
              pauseAudio={globalPlayer.pausePlayback}
              mediaKey={pilotOverviewTrack.key}
              version={1}
              episodeTitle={isThai ? pilotOverviewTrack.labelTh : pilotOverviewTrack.labelEn}
              directVideoPath={pilotOverviewTrack.videoUrl}
              pilotLabel="Pilot Preview"
            />
          ) : (
            <IeltsVideoPreviewButton episodeId={overview.id} lang={podcastLang} isThai={isThai} />
          )}
        </div>
      </div>

      {/* EP 01 - EP 10 IELTS Skill Episodes */}
      <section className="card">
        <div className="panel-title" style={{ flexWrap: 'wrap', gap: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <h2>{isThai ? 'พอดแคสต์รายทักษะ (10 ตอน)' : 'IELTS skill episodes (10)'}</h2>
            <Radio size={18} color="var(--teal)" />
          </div>
          <div className="seg-tabs" role="group" aria-label="Filter IELTS skill">
            {SKILL_FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={skillFilter === f.id}
                className={`seg-tab ${skillFilter === f.id ? 'active' : ''}`}
                onClick={() => setSkillFilter(f.id)}
              >
                {isThai ? f.th : f.en}
              </button>
            ))}
          </div>
        </div>

        {visibleLessons.map((ep) => {
          const epKey = keyFor(ep.id);
          const recording = uploadedMap[epKey];
          const active = globalPlayer.currentEpisode?.id === ep.id && globalPlayer.trackLang === podcastLang;
          const playing = active && globalPlayer.isPlaying;
          const isExpanded = expandedId === ep.id;
          const runtime = podcastDurationLabel(
            recording?.durationSeconds ||
              (active && globalPlayer.sourceMode === 'recorded' ? globalPlayer.duration : undefined),
            isThai
          );
          const statusDetail = recording
            ? runtime || (isThai ? 'พร้อมฟัง' : 'Ready')
            : isThai
              ? 'รออัปโหลดเสียง'
              : 'Audio pending';
          const title = titleFor(ep);
          const audioUrl = `/api/lesson-audio?lessonId=${encodeURIComponent(epKey)}&v=${recording?.uploadedAt || 1}`;
          const filename = podcastDownloadName(ep.id, podcastLang, recording?.filename);

          return (
            <React.Fragment key={ep.id}>
              <div className={`episode-row ${active || isExpanded ? 'selected' : ''}`}>
                <button
                  type="button"
                  className="episode-play"
                  disabled={!recording || (active && globalPlayer.isLoading)}
                  aria-label={`${playing ? 'Pause' : 'Play'} ${title}`}
                  onClick={() => playOrToggleEpisode(ep)}
                  style={!recording ? { opacity: 0.45, cursor: 'not-allowed' } : undefined}
                >
                  {active && globalPlayer.isLoading ? (
                    <Loader2 className="spin-icon" size={18} />
                  ) : playing ? (
                    <Pause size={16} />
                  ) : (
                    <Play size={16} />
                  )}
                </button>

                <button
                  type="button"
                  className="episode-title"
                  onClick={() => {
                    if (recording) playOrToggleEpisode(ep);
                    else setExpandedId(isExpanded ? null : ep.id);
                  }}
                >
                  {title}
                  <small>
                    {ep.epNumber} · {ep.section} · {statusDetail}
                  </small>
                </button>

                <div className="episode-actions">
                  {recording && (
                    <a
                      href={audioUrl}
                      download={filename}
                      className="btn btn-ghost btn-sm"
                      aria-label={`Download ${title}`}
                    >
                      <Download size={15} />
                    </a>
                  )}
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    aria-label={`Share ${title}`}
                    onClick={() => handleShare(epKey, title)}
                  >
                    {sharedId === epKey ? <Check size={16} /> : <Share2 size={16} />}
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    aria-expanded={isExpanded}
                    onClick={() => setExpandedId(isExpanded ? null : ep.id)}
                  >
                    {isThai ? 'รายละเอียด' : 'Details'}
                    {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                  </button>
                </div>
              </div>

              {isExpanded && (
                <div
                  style={{
                    padding: '12px 14px',
                    marginBottom: 8,
                    borderRadius: 12,
                    background: 'var(--bg-soft, var(--surface))',
                    border: '1px solid var(--border)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 10
                  }}
                >
                  <p style={{ fontSize: 13.2, color: 'var(--ink-2)', lineHeight: 1.55 }}>
                    {subtitleFor(ep)}
                  </p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {highlightsFor(ep).map((h) => (
                      <span
                        key={h}
                        style={{
                          fontSize: 12,
                          padding: '3px 9px',
                          borderRadius: 999,
                          background: 'var(--surface)',
                          border: '1px solid var(--border)',
                          color: 'var(--ink-2)'
                        }}
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      disabled={uploadingKey === epKey}
                      onClick={() => triggerUpload(epKey)}
                    >
                      {uploadingKey === epKey ? (
                        <Loader2 size={13} className="spin-icon" />
                      ) : (
                        <Upload size={13} />
                      )}
                      <span>{isThai ? 'อัปโหลดไฟล์เสียงเอง (.m4a)' : 'Upload audio (.m4a)'}</span>
                    </button>
                  </div>
                </div>
              )}
            </React.Fragment>
          );
        })}
      </section>
    </div>
  );
};
