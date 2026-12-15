import React, { useEffect, useMemo, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  Gauge,
  Headphones,
  Lightbulb,
  BookOpen,
  Mic,
  Radio,
  Sparkles,
  PlayCircle,
  Info,
  RotateCcw,
  Zap,
  Layers,
  XCircle,
  ListOrdered
} from 'lucide-react';
import { CURRICULUM_LESSONS } from '../data/curriculum';
import { LESSON_ENRICHMENT } from '../data/lessonDeepContent';
import type { LanguageMode, Lesson, SectionId, StudyTrack } from '../types/gmat';
import { VoiceButton } from '../components/VoiceButton';
import { ExamGuide } from '../components/ExamGuide';
import { LessonVisual } from '../components/LessonVisual';
import { DeepDiveVisual } from '../components/DeepDiveVisual';
import { AudioOverviewStudio } from '../components/AudioOverviewStudio';
import { AudioHubView } from '../components/AudioHubView';
import { NotebookStudioHub, type StudioArtifactType } from '../components/NotebookStudioHub';
import { TrickAnimator } from '../components/TrickAnimator';
import { TipsPlaybook } from '../components/TipsPlaybook';
import { StudyOwlMascot } from '../components/StudyOwlMascot';
import { buildFiveMinuteBriefing } from '../utils/longBriefing';
import {
  getPlaybackSpeed,
  getVoiceProfile,
  getVoiceProfileLang,
  PLAYBACK_SPEEDS,
  setPlaybackSpeed,
  setVoiceProfile,
  subscribeVoicePrefs,
  VOICE_PROFILES,
  type PlaybackSpeed,
  type VoiceProfile
} from '../utils/voice';

interface LearnViewProps {
  languageMode: LanguageMode;
  studyTrack: StudyTrack;
  completedLessons: string[];
  initialTab?: 'LESSONS' | 'AUDIO' | 'STUDIO' | 'GUIDE' | 'TIPS';
  initialPodcastId?: string | null;
  initialStudioSection?: StudioArtifactType | null;
  onToggleLessonComplete: (lessonId: string) => void;
  onPracticeSubtopic: (section: SectionId, subtopicId: string) => void;
  onOpenMocks?: () => void;
}

export const LearnView: React.FC<LearnViewProps> = ({
  languageMode,
  studyTrack,
  completedLessons,
  initialTab = 'LESSONS',
  initialPodcastId = null,
  initialStudioSection = null,
  onToggleLessonComplete,
  onPracticeSubtopic,
  onOpenMocks
}) => {
  const [learnTab, setLearnTab] = useState<'LESSONS' | 'AUDIO' | 'STUDIO' | 'TIPS' | 'GUIDE'>(initialTab);
  const [sectionFilter, setSectionFilter] = useState<'ALL' | SectionId>('ALL');
  const [selectedId, setSelectedId] = useState<string>(CURRICULUM_LESSONS[0].id);
  const [commuteMode, setCommuteMode] = useState(false);
  const [podcastOpen, setPodcastOpen] = useState(false);

  // Global Voice Profile (Oui Wutcharin Thai / Oui Wutcharin EN) & Playback Speed
  const [voiceSpeed, setVoiceSpeedState] = useState<PlaybackSpeed>(() => getPlaybackSpeed());
  const [voiceProfile, setVoiceProfileState] = useState<VoiceProfile>(() => getVoiceProfile());

  useEffect(() => {
    return subscribeVoicePrefs(() => {
      setVoiceSpeedState(getPlaybackSpeed());
      setVoiceProfileState(getVoiceProfile());
    });
  }, []);

  // Interactive Step-by-Step Storyboard State (default) + Full Scroll option
  const [viewMode, setViewMode] = useState<'STEPPER' | 'FULL'>('STEPPER');
  const [lessonStep, setLessonStep] = useState<number>(0); // 0..4
  const [revealedShortcuts, setRevealedShortcuts] = useState<Record<string, boolean>>({});
  const [exampleStepsShown, setExampleStepsShown] = useState<Record<string, number>>({});
  const [quickAnswers, setQuickAnswers] = useState<Record<string, number>>({});

  const isThai = languageMode === 'TH_ASSIST';
  const langKey: 'th' | 'en' = languageMode === 'TH_ASSIST' ? 'th' : 'en';

  const visibleLessons = useMemo(() => {
    return CURRICULUM_LESSONS.filter((l) => {
      if (sectionFilter !== 'ALL' && l.section !== sectionFilter) return false;
      if (studyTrack === 'FAST_TRACK' && l.track === 'DEEP_ONLY') return false;
      return true;
    });
  }, [sectionFilter, studyTrack]);

  const activeLesson: Lesson =
    visibleLessons.find((l) => l.id === selectedId) ?? visibleLessons[0] ?? CURRICULUM_LESSONS[0];

  const enrichment = LESSON_ENRICHMENT[activeLesson.id];
  const isDone = completedLessons.includes(activeLesson.id);

  const stepLabels = [
    isThai ? '1. แผนภาพ & แก่นคิด' : '1. Visual Intuition',
    isThai ? '2. กฎทอง & สูตรลัด' : '2. Rules & Vault',
    isThai ? '3. เจาะลึก & ตารางจำ' : '3. Deep Dive & Table',
    isThai ? '4. ตัวอย่าง วิธีเต็ม vs ทางลัด' : '4. Worked Examples',
    isThai ? '5. เช็กความเข้าใจ (+XP)' : '5. Mastery Check'
  ];

  const showStep = (idx: number) => viewMode === 'FULL' || lessonStep === idx;

  const fireCelebration = () => {
    confetti({
      particleCount: 55,
      spread: 70,
      origin: { y: 0.65 },
      colors: ['#0D9488', '#2DD4BF', '#FB923C', '#2563EB']
    });
  };

  const handleMarkComplete = () => {
    if (!isDone) fireCelebration();
    onToggleLessonComplete(activeLesson.id);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className="page-header">
        <div>
          <span className="eyebrow">{isThai ? 'ขั้นที่ 1 • เรียนรู้ให้เข้าใจแก่น' : 'Stage 1 • Master Concepts Visually'}</span>
          <h1 className="page-title" style={{ marginTop: 2 }}>
            {isThai ? 'บทเรียนแบบภาพทีละขั้น & พอดแคสต์ 705+' : 'Visual Lessons & 705+ Audio Studio'}
          </h1>
          <p className="page-sub">
            {learnTab === 'AUDIO'
              ? isThai ? 'ฟังพอดแคสต์ 2 พิธีกรครบทั้ง 10 บททันทีในแอป หรือนำเข้าไฟล์เสียง NotebookLM มาเก็บข้ามเครื่อง' : 'Stream all 10 2-host podcast episodes right inside the app, or import your NotebookLM audio files.'
              : learnTab === 'GUIDE'
                ? isThai ? 'เข้าใจโครงสร้างข้อสอบ GMAT ล่าสุด (Focus Edition) ตั้งแต่ต้นจนจบในหน้าเดียว' : 'End-to-end overview of the latest GMAT Focus Edition format, timing, scoring & rules.'
                : learnTab === 'TIPS'
                  ? isThai ? 'รวมสุดยอดกลยุทธ์บริหารเวลา กฎ 255+ และเทคนิคที่ผู้สอบได้ 705+ ใช้จริง' : 'Proven 705+ strategies: 255+ rule, Streaks Method, 1-min pacing & 3-edit tactics.'
                  : isThai ? 'เรียนทีละก้าวพร้อมแผนภาพเคลื่อนไหว ตัวอย่างเปรียบเทียบทางลัด และพอดแคสต์เสียงในตัว' : 'Interactive step-by-step explanations with animated diagrams, worked shortcuts & built-in podcasts.'}
          </p>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
          <div className="seg-tabs">
            <button type="button" className={`seg-tab ${learnTab === 'LESSONS' ? 'active' : ''}`} onClick={() => setLearnTab('LESSONS')}>
              <BookOpen size={14} style={{ marginRight: 5, verticalAlign: '-2px' }} />
              {isThai ? 'บทเรียนทีละขั้น' : 'Visual Lessons'}
            </button>
            <button type="button" className={`seg-tab ${learnTab === 'AUDIO' ? 'active' : ''}`} onClick={() => setLearnTab('AUDIO')}>
              <Radio size={14} style={{ marginRight: 5, verticalAlign: '-2px' }} />
              {isThai ? 'พอดแคสต์เสียง' : 'Audio Hub'}
            </button>
            <button type="button" className={`seg-tab ${learnTab === 'STUDIO' ? 'active' : ''}`} onClick={() => setLearnTab('STUDIO')}>
              <Sparkles size={14} style={{ marginRight: 5, verticalAlign: '-2px' }} />
              {isThai ? 'สตูดิโอ NotebookLM' : 'NotebookLM Studio'}
            </button>
            <button type="button" className={`seg-tab ${learnTab === 'TIPS' ? 'active' : ''}`} onClick={() => setLearnTab('TIPS')}>
              <Zap size={14} style={{ marginRight: 5, verticalAlign: '-2px' }} />
              {isThai ? 'เทคนิค 705+' : '705+ Tips'}
            </button>
            <button type="button" className={`seg-tab ${learnTab === 'GUIDE' ? 'active' : ''}`} onClick={() => setLearnTab('GUIDE')}>
              <Info size={14} style={{ marginRight: 5, verticalAlign: '-2px' }} />
              {isThai ? 'คู่มือสอบ 2026' : '2026 Guide'}
            </button>
          </div>

          {learnTab === 'LESSONS' && (
            <button
              type="button"
              className={`btn btn-sm ${commuteMode ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setCommuteMode((v) => !v)}
            >
              <Headphones size={15} />
              <span>{isThai ? 'ฟังสรุปเดินทาง' : 'Commute Audio'}</span>
            </button>
          )}
        </div>
      </div>

      {learnTab === 'AUDIO' ? (
        <AudioHubView
          languageMode={languageMode}
          initialPodcastId={initialPodcastId}
          onSelectLesson={(lessonId) => {
            setSelectedId(lessonId);
            setLessonStep(0);
            setLearnTab('LESSONS');
          }}
        />
      ) : learnTab === 'STUDIO' ? (
        <NotebookStudioHub
          languageMode={languageMode}
          initialSection={initialStudioSection}
        />
      ) : learnTab === 'GUIDE' ? (
        <ExamGuide
          languageMode={languageMode}
          onStartPractice={() => onPracticeSubtopic('QR', 'qr-number-properties')}
          onStartMock={onOpenMocks}
        />
      ) : learnTab === 'TIPS' ? (
        <TipsPlaybook languageMode={languageMode} />
      ) : (
        <>
          {/* Commute Audio Playlist Drawer */}
          {commuteMode && (
            <div
              className="card-elevated"
              style={{
                background: 'linear-gradient(135deg, var(--navy) 0%, var(--navy-2) 100%)',
                color: '#FFFFFF',
                border: 'none'
              }}
            >
              <div style={{ marginBottom: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
                  <div>
                    <strong style={{ fontSize: 17, display: 'flex', alignItems: 'center', gap: 8 }}>
                      <PlayCircle size={19} color="#2DD4BF" />
                      {isThai ? 'เพลย์ลิสต์เสียงสรุปเจาะลึก 5–7 นาที/บท (Male Thai & Male Eng พร้อมฟัง)' : 'Deep Audio Briefings — 5–7 Mins Each (Male Thai & Male Eng Ready)'}
                    </strong>
                    <p style={{ fontSize: 13, color: '#CBD5E1', marginTop: 3 }}>
                      {isThai ? 'สรุปครบทุกกฎ ตัวอย่างจริง ทางลัด 705+ และกับดัก ยาว 5.5–7 นาที/บท เล่นต่อเนื่องอัตโนมัติ ปรับความเร็ว 0.75×–1.75× ได้ทันที' : 'Full 5.5–7 minute spoken walkthroughs covering rules, examples, mental drills & traps with seamless playback and 0.75×–1.75× speed control.'}
                    </p>
                  </div>
                  <div className="podcast-speed-bar">
                    <Gauge size={13} color="#5EEAD4" />
                    {PLAYBACK_SPEEDS.map((s) => (
                      <button
                        key={s}
                        type="button"
                        className={`podcast-speed-pill mono ${voiceSpeed === s ? 'active' : ''}`}
                        onClick={() => setPlaybackSpeed(s)}
                      >
                        {s}×
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 10 }}>
                {CURRICULUM_LESSONS.map((l) => {
                  const thScript = buildFiveMinuteBriefing(l, LESSON_ENRICHMENT[l.id], 'th');
                  const enScript = buildFiveMinuteBriefing(l, LESSON_ENRICHMENT[l.id], 'en');
                  return (
                    <div
                      key={l.id}
                      style={{
                        background: 'rgba(255,255,255,0.08)',
                        borderRadius: 12,
                        padding: '12px 14px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 8
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6 }}>
                        <span className="badge badge-teal">{l.section}</span>
                        <span className="mono" style={{ fontSize: 11.5, color: '#5EEAD4', fontWeight: 700 }}>
                          ~5.5–7 min • {voiceSpeed}×
                        </span>
                      </div>
                      <strong style={{ fontSize: 14, lineHeight: 1.35 }}>{l.title[langKey]}</strong>
                      <div style={{ display: 'flex', gap: 6, marginTop: 'auto', flexWrap: 'wrap' }}>
                        <VoiceButton text={thScript} lang="th" voiceProfile="male-th" label="Male Thai" primary />
                        <VoiceButton text={enScript} lang="en" voiceProfile="male-en" label="Male Eng" primary />
                        <VoiceButton text={thScript} lang="th" voiceProfile="female-th" label="Female Thai" />
                        <VoiceButton text={enScript} lang="en" voiceProfile="female-en" label="Female Eng" />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Section Filter */}
          <div className="seg-tabs" role="tablist">
            {(['ALL', 'QR', 'VR', 'DI'] as const).map((sec) => (
              <button
                key={sec}
                type="button"
                className={`seg-tab ${sectionFilter === sec ? 'active' : ''}`}
                onClick={() => setSectionFilter(sec)}
              >
                {sec === 'ALL'
                  ? isThai ? 'ทุกพาร์ท' : 'All Sections'
                  : sec === 'QR'
                    ? 'Quant (QR)'
                    : sec === 'VR'
                      ? 'Verbal (VR)'
                      : 'Data Insights (DI)'}
              </button>
            ))}
          </div>

          {/* Master-Detail Curriculum Layout */}
          <div className="learn-layout">
            {/* Swipeable Lesson Rail (Mobile) / Sidebar List (Desktop) */}
            <div className="lesson-rail">
              {visibleLessons.map((lesson) => {
                const done = completedLessons.includes(lesson.id);
                const active = lesson.id === activeLesson.id;
                const hasDeep = Boolean(LESSON_ENRICHMENT[lesson.id]);
                return (
                  <button
                    key={lesson.id}
                    type="button"
                    className="card pressable"
                    onClick={() => {
                      setSelectedId(lesson.id);
                      setLessonStep(0);
                      if (window.scrollY > 180) {
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }
                    }}
                    style={{
                      textAlign: 'left',
                      padding: '13px 15px',
                      borderColor: active ? 'var(--teal)' : 'var(--border)',
                      background: active ? 'var(--teal-soft)' : 'var(--surface)',
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 5
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6 }}>
                      <div style={{ display: 'flex', gap: 5, alignItems: 'center' }}>
                        <span className="badge badge-blue">{lesson.section}</span>
                        {hasDeep && <span className="badge badge-teal" style={{ fontSize: 10.5 }}>Deep</span>}
                      </div>
                      <span style={{ fontSize: 12, color: done ? 'var(--success)' : 'var(--muted)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 4 }}>
                        {done && <CheckCircle2 size={14} />}
                        {lesson.estMinutes}m
                      </span>
                    </div>
                    <strong style={{ fontSize: 14, lineHeight: 1.35, color: 'var(--ink)' }}>
                      {lesson.title[langKey]}
                    </strong>
                    {languageMode === 'TH_ASSIST' && (
                      <span style={{ fontSize: 11.5, color: 'var(--muted)' }}>{lesson.title.en}</span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Active Interactive Step-by-Step Visual Lesson */}
            <article className="card-elevated shadow-plush" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 }}>
                <div>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 6 }}>
                    <span className="badge badge-teal">{activeLesson.section}</span>
                    <span className="badge badge-muted">Mastery Gate: 80% E / 75% M / 65% H</span>
                  </div>
                  <h2 style={{ fontSize: 22, fontWeight: 800, lineHeight: 1.3 }}>
                    {activeLesson.title[langKey]}
                  </h2>
                  {languageMode === 'TH_ASSIST' && (
                    <div style={{ fontSize: 13.5, color: 'var(--muted)', marginTop: 2 }}>{activeLesson.title.en}</div>
                  )}
                </div>

                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <VoiceButton
                    text={buildFiveMinuteBriefing(
                      activeLesson,
                      LESSON_ENRICHMENT[activeLesson.id],
                      getVoiceProfileLang(voiceProfile)
                    )}
                    lang={getVoiceProfileLang(voiceProfile)}
                    voiceProfile={voiceProfile}
                    label={isThai ? 'ฟังสรุปบทนี้ (5+ นาที)' : 'Audio Briefing (5m+)'}
                  />
                  <button
                    type="button"
                    className={`btn btn-sm ${podcastOpen ? 'btn-primary' : 'btn-navy'}`}
                    onClick={() => setPodcastOpen((v) => !v)}
                  >
                    <Radio size={14} />
                    <span>{isThai ? 'พอดแคสต์ 2 พิธีกร (20+ นาที)' : '2-Host Podcast (20m+)'}</span>
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => setViewMode((v) => (v === 'STEPPER' ? 'FULL' : 'STEPPER'))}
                  >
                    <ListOrdered size={14} />
                    {viewMode === 'STEPPER'
                      ? isThai ? 'อ่านรวดเดียว' : 'Full Scroll'
                      : isThai ? 'โหมดทีละขั้น' : 'Step-by-Step'}
                  </button>
                </div>
              </div>

              {/* 4-Voice Selector (Male Thai, Male Eng, Female Thai, Female Eng) & Playback Speed */}
              <div className="voice-control-bar">
                <div className="voice-chip-group" role="group" aria-label="Voice selection">
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 12, fontWeight: 700, color: 'var(--muted)', marginRight: 2 }}>
                    <Mic size={13} color="var(--teal)" />
                    {isThai ? 'เสียงพากย์:' : 'Voice:'}
                  </span>
                  {VOICE_PROFILES.map((vp) => (
                    <button
                      key={vp.id}
                      type="button"
                      className={`voice-mini-pill ${voiceProfile === vp.id ? 'active' : ''}`}
                      onClick={() => setVoiceProfile(vp.id)}
                    >
                      {vp.label}
                    </button>
                  ))}
                </div>

                <div className="voice-chip-group" role="group" aria-label="Playback speed">
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 12, fontWeight: 700, color: 'var(--muted)', marginRight: 2 }}>
                    <Gauge size={13} color="var(--teal)" />
                    {isThai ? 'ความเร็ว:' : 'Speed:'}
                  </span>
                  {PLAYBACK_SPEEDS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      className={`voice-mini-pill mono ${voiceSpeed === s ? 'active' : ''}`}
                      onClick={() => setPlaybackSpeed(s)}
                    >
                      {s}×
                    </button>
                  ))}
                </div>
              </div>

              {/* NotebookLM-Style Interactive 2-Host Audio Overview Studio */}
              {podcastOpen && (
                <AudioOverviewStudio
                  lesson={activeLesson}
                  enrichment={enrichment}
                  isThai={isThai}
                />
              )}

              {/* Interactive Storyboard Progress Bar */}
              {viewMode === 'STEPPER' && (
                <div className="stepper-header">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                    <strong style={{ fontSize: 14, color: 'var(--teal)' }}>
                      {stepLabels[lessonStep]}
                    </strong>
                    <span className="mono" style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--muted)' }}>
                      Step {lessonStep + 1} / 5
                    </span>
                  </div>
                  <div className="stepper-segments" role="tablist" aria-label="Lesson steps">
                    {[0, 1, 2, 3, 4].map((idx) => (
                      <button
                        key={idx}
                        type="button"
                        aria-label={stepLabels[idx]}
                        className={`stepper-seg ${idx === lessonStep ? 'active' : idx < lessonStep ? 'done' : ''}`}
                        onClick={() => setLessonStep(idx)}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 1: VISUAL DIAGRAM & INTUITION */}
              {showStep(0) && (
                <div key={`st0-${activeLesson.id}`} className="lesson-stage-card">
                  <p style={{ fontSize: 15.2, lineHeight: 1.68, color: 'var(--ink-2)' }}>
                    {activeLesson.summary[langKey]}
                  </p>

                  {/* Animated Visual Concept Diagram */}
                  <LessonVisual lessonId={activeLesson.id} isThai={isThai} />

                  {/* Intuitive Mental Model with Study Owl */}
                  <div
                    style={{
                      padding: '15px 16px',
                      borderRadius: 16,
                      background: 'var(--teal-soft)',
                      color: 'var(--teal-ink)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 14,
                      flexWrap: 'wrap'
                    }}
                  >
                    <StudyOwlMascot mood="hero" size={64} isThai={isThai} />
                    <div style={{ flex: 1, minWidth: 210, fontSize: 14.3, lineHeight: 1.62 }}>
                      <strong style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                        <Lightbulb size={15} strokeWidth={2} />
                        {isThai ? 'แก่นวิธีคิดให้จำได้ตลอด (705+ Mental Model)' : '705+ Intuitive Mental Model'}
                      </strong>
                      {enrichment?.intuition
                        ? enrichment.intuition[langKey]
                        : activeLesson.keyRules[0]?.[langKey]}
                    </div>
                    {viewMode === 'STEPPER' && (
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm pressable"
                        onClick={() => setLessonStep(3)}
                        style={{ whiteSpace: 'nowrap' }}
                      >
                        <PlayCircle size={14} />
                        {isThai ? 'ดูแอนิเมชันทางลัด' : 'Watch Trick Demo'}
                      </button>
                    )}
                  </div>
                </div>
              )}

              {/* STEP 2: CORE RULES, FORMULA VAULT & THAI TRAP CALLOUT */}
              {showStep(1) && (
                <div key={`st1-${activeLesson.id}`} className="lesson-stage-card">
                  <div>
                    <h3 style={{ fontSize: 16, fontWeight: 800, marginBottom: 10, display: 'flex', alignItems: 'center', gap: 7 }}>
                      <BookOpen size={17} color="var(--teal)" />
                      {isThai ? 'กฎทองและโครงสร้างหลักที่ต้องแม่น' : 'Core Rules & Frameworks'}
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
                      {activeLesson.keyRules.map((rule, i) => (
                        <div
                          key={i}
                          style={{
                            padding: '12px 15px',
                            borderRadius: 12,
                            background: 'var(--surface-2)',
                            border: '1px solid var(--border)',
                            fontSize: 14.5,
                            display: 'flex',
                            gap: 11,
                            alignItems: 'flex-start',
                            animation: `itemStaggerIn 0.3s var(--ease-spring) ${i * 60}ms both`
                          }}
                        >
                          <span className="loop-num" style={{ width: 24, height: 24, minWidth: 24, fontSize: 12 }}>{i + 1}</span>
                          <div>
                            <div style={{ fontWeight: 600 }}>{rule[langKey]}</div>
                            {languageMode === 'TH_ASSIST' && (
                              <div style={{ fontSize: 13, color: 'var(--muted)', marginTop: 3 }}>{rule.en}</div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {activeLesson.formulas && (
                    <div>
                      <h3 style={{ fontSize: 15.5, fontWeight: 800, marginBottom: 10 }}>
                        {isThai ? 'คลังสูตรลัด (Formula Vault)' : 'Formula Vault'}
                      </h3>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                        {activeLesson.formulas.map((f) => (
                          <code
                            key={f}
                            className="mono"
                            style={{
                              background: 'var(--navy)',
                              color: '#2DD4BF',
                              padding: '9px 14px',
                              borderRadius: 11,
                              fontSize: 13.5,
                              fontWeight: 700
                            }}
                          >
                            {f}
                          </code>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="trap-box">
                    <strong style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      <AlertTriangle size={15} />
                      {isThai ? 'กับดักที่คนไทยมักพลาด (675–705+)' : 'High-Frequency 700+ Trap'}
                    </strong>
                    <div>{activeLesson.thaiTrapCallout[langKey]}</div>
                  </div>
                </div>
              )}

              {/* STEP 3: DEEP DIVE SUB-CHAPTERS & VISUAL PATTERN MATRIX */}
              {showStep(2) && (
                <div key={`st2-${activeLesson.id}`} className="lesson-stage-card">
                  <h3 style={{ fontSize: 16.5, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 7 }}>
                    <Layers size={17} color="var(--teal)" />
                    {isThai ? 'เจาะลึกทีละประเด็น & ตารางสรุปรูปแบบโจทย์' : '705+ Deep-Dive Sub-Concepts & Pattern Matrix'}
                  </h3>

                  {enrichment ? (
                    <>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                        {enrichment.deepDiveSections.map((sec, idx) => (
                          <div
                            key={sec.heading.en}
                            style={{
                              padding: 16,
                              borderRadius: 16,
                              background: 'var(--surface-2)',
                              border: '1px solid var(--border)',
                              display: 'flex',
                              flexDirection: 'column',
                              gap: 11,
                              animation: `itemStaggerIn 0.3s var(--ease-spring) ${idx * 65}ms both`
                            }}
                          >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                              <strong style={{ fontSize: 16, color: 'var(--ink)' }}>{sec.heading[langKey]}</strong>
                              <VoiceButton
                                text={`${sec.heading[langKey]}. ${sec.body[langKey]} ${sec.keyTakeaway[langKey]}`}
                                lang={langKey}
                                voiceProfile={voiceProfile}
                                label={isThai ? 'ฟังอธิบาย' : 'Listen'}
                              />
                            </div>

                            {/* Visual-First Concept Infographic */}
                            <DeepDiveVisual lessonId={activeLesson.id} subIdx={idx} isThai={isThai} />

                            {/* Crystal-Clear Intuition Prose */}
                            <p style={{ fontSize: 14.4, lineHeight: 1.7, color: 'var(--ink-2)' }}>{sec.body[langKey]}</p>

                            <div style={{ padding: '9px 12px', borderRadius: 10, background: 'var(--teal-soft)', color: 'var(--teal-ink)', fontSize: 13.3, fontWeight: 700, display: 'flex', alignItems: 'flex-start', gap: 6 }}>
                              <Zap size={14} style={{ flexShrink: 0, marginTop: 2 }} />
                              <span>{sec.keyTakeaway[langKey]}</span>
                            </div>
                            {sec.miniExample && (
                              <div className="mono" style={{ fontSize: 12.8, padding: '9px 12px', borderRadius: 9, background: 'var(--navy)', color: '#2DD4BF', fontWeight: 700, overflowX: 'auto' }}>
                                {sec.miniExample}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>

                      <div className="data-table-wrap">
                        <table className="data-table">
                          <thead>
                            <tr>
                              {enrichment.comparisonTable.headers.map((h) => (
                                <th key={h} style={{ cursor: 'default' }}>{h}</th>
                              ))}
                            </tr>
                          </thead>
                          <tbody>
                            {enrichment.comparisonTable.rows.map((row, rIdx) => (
                              <tr key={rIdx}>
                                {row.map((cell, cIdx) => (
                                  <td key={cIdx} style={{ fontWeight: cIdx === 0 ? 700 : 400 }}>{cell}</td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </>
                  ) : (
                    <div style={{ padding: 16, borderRadius: 14, background: 'var(--surface-2)', border: '1px solid var(--border)', fontSize: 14.5, lineHeight: 1.65 }}>
                      <p>{activeLesson.summary[langKey]}</p>
                      <p style={{ marginTop: 10, color: 'var(--teal)', fontWeight: 700, display: 'flex', alignItems: 'flex-start', gap: 6 }}>
                        <Zap size={15} style={{ flexShrink: 0, marginTop: 3 }} />
                        <span>{activeLesson.thaiTrapCallout[langKey]}</span>
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* STEP 4: ANIMATED TRICK WALKTHROUGH & INTERACTIVE STEP-BY-STEP EXAMPLES */}
              {showStep(3) && (
                <div key={`st3-${activeLesson.id}`} className="lesson-stage-card">
                  {/* Live Animated Trick Walkthrough */}
                  <TrickAnimator lessonId={activeLesson.id} isThai={isThai} />

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginTop: 4 }}>
                    <h3 style={{ fontSize: 16.5, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 7 }}>
                      <Sparkles size={17} color="var(--teal)" />
                      {isThai ? 'ตัวอย่างโจทย์จริงทีละขั้น (Formal vs ทางลัด 705+)' : 'Step-by-Step Worked Examples (Formal vs. 705+ Trick)'}
                    </h3>
                    <span className="badge badge-muted">
                      {1 + (enrichment?.extraWorkedExamples.length ?? 0)} {isThai ? 'ตัวอย่างในบทนี้' : 'Examples in Lesson'}
                    </span>
                  </div>

                  {/* Core Worked Example */}
                  {(() => {
                    const coreKey = `${activeLesson.id}-core`;
                    const shown = Boolean(revealedShortcuts[coreKey]);
                    return (
                      <div style={{ padding: 16, borderRadius: 14, background: 'var(--surface-2)', border: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: 12 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                          <span className="badge badge-teal">Core 605 Example</span>
                          <button
                            type="button"
                            className="btn btn-secondary btn-sm pressable"
                            onClick={() => setRevealedShortcuts((prev) => ({ ...prev, [coreKey]: !prev[coreKey] }))}
                          >
                            {shown ? <EyeOff size={14} /> : <Eye size={14} />}
                            {shown
                              ? isThai ? 'ซ่อนวิธีทำ' : 'Hide Solution'
                              : isThai ? 'ดูวิธีเต็ม + ทางลัด 705+' : 'Reveal Formal + 705+ Shortcut'}
                          </button>
                        </div>
                        <p style={{ fontWeight: 700, fontSize: 15, lineHeight: 1.55 }}>{activeLesson.workedExample.problem}</p>

                        {shown && (
                          <div className="grid-2" style={{ animation: 'fadeSlideUp 0.25s var(--ease-spring)' }}>
                            <div style={{ background: 'var(--surface)', padding: 13, borderRadius: 12, border: '1px solid var(--border)', fontSize: 13.8, lineHeight: 1.58 }}>
                              <strong style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4, color: 'var(--blue)' }}>
                                <BookOpen size={14} /> Formal Method
                              </strong>
                              {activeLesson.workedExample.formal[langKey]}
                            </div>
                            <div style={{ background: 'var(--teal-soft)', padding: 13, borderRadius: 12, border: '1px solid var(--teal)', fontSize: 13.8, lineHeight: 1.58, color: 'var(--teal-ink)' }}>
                              <strong style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                                <Zap size={14} /> 705+ Fast Shortcut
                              </strong>
                              {activeLesson.workedExample.shortcut[langKey]}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })()}

                  {/* Rich Multi-Step Interactive Examples */}
                  {(enrichment?.extraWorkedExamples ?? []).map((ex, idx) => {
                    const exKey = `${activeLesson.id}-stepex-${idx}`;
                    const totalSteps = ex.trickSteps.length;
                    const shownCount = exampleStepsShown[exKey] ?? 1;
                    const allRevealed = shownCount >= totalSteps;
                    const levelBadgeClass = ex.level.includes('705') ? 'badge-coral' : ex.level.includes('655') ? 'badge-amber' : 'badge-teal';

                    return (
                      <div
                        key={exKey}
                        style={{
                          padding: 16,
                          borderRadius: 16,
                          background: 'var(--surface-2)',
                          border: '1px solid var(--border)',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: 12
                        }}
                      >
                        {/* Badges & Time-Saved Strip */}
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', alignItems: 'center' }}>
                            <span className={`badge ${levelBadgeClass}`}>{ex.level}</span>
                            <span className="badge badge-blue" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                              <Zap size={11} /> {ex.trickTag}
                            </span>
                          </div>
                          <span
                            className="mono"
                            style={{
                              fontSize: 12,
                              fontWeight: 700,
                              color: 'var(--teal-ink)',
                              background: 'var(--teal-soft)',
                              padding: '4px 10px',
                              borderRadius: 999,
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: 5
                            }}
                          >
                            <Clock size={12} />
                            {ex.formalTimeSec}s → {ex.shortcutTimeSec}s
                          </span>
                        </div>

                        {/* Problem Statement */}
                        <div>
                          <p style={{ fontWeight: 700, fontSize: 15, lineHeight: 1.55, color: 'var(--ink)' }}>
                            {isThai ? ex.problemTh : ex.problem}
                          </p>
                          {languageMode === 'TH_ASSIST' && (
                            <p style={{ fontSize: 13, color: 'var(--muted)', marginTop: 4, lineHeight: 1.48 }}>
                              {ex.problem}
                            </p>
                          )}
                        </div>

                        {/* Step-by-Step Animated Trick Cards */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                          {ex.trickSteps.slice(0, shownCount).map((st, sIdx) => (
                            <div key={sIdx} className="ex-step-item">
                              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                                <span className="loop-num" style={{ width: 22, height: 22, minWidth: 22, fontSize: 11.5 }}>
                                  {sIdx + 1}
                                </span>
                                <strong style={{ fontSize: 14, color: 'var(--ink)' }}>{st.label[langKey]}</strong>
                              </div>
                              <div className="ex-step-visual">{st.visual}</div>
                              <p style={{ fontSize: 13.5, lineHeight: 1.55, color: 'var(--ink-2)' }}>{st.detail[langKey]}</p>
                            </div>
                          ))}
                        </div>

                        {/* Step Reveal Controls */}
                        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
                          {!allRevealed ? (
                            <>
                              <button
                                type="button"
                                className="btn btn-primary btn-sm btn-sheen pressable"
                                onClick={() =>
                                  setExampleStepsShown((prev) => ({
                                    ...prev,
                                    [exKey]: Math.min(totalSteps, (prev[exKey] ?? 1) + 1)
                                  }))
                                }
                              >
                                {isThai
                                  ? `ดูขั้นถัดไป (${shownCount + 1}/${totalSteps})`
                                  : `Next Step (${shownCount + 1}/${totalSteps})`}
                                <ArrowRight size={14} />
                              </button>
                              <button
                                type="button"
                                className="btn btn-secondary btn-sm pressable"
                                onClick={() =>
                                  setExampleStepsShown((prev) => ({
                                    ...prev,
                                    [exKey]: totalSteps
                                  }))
                                }
                              >
                                <Eye size={14} />
                                {isThai ? 'เปิดครบทุกขั้น' : 'Show All Steps'}
                              </button>
                            </>
                          ) : (
                            <button
                              type="button"
                              className="btn btn-ghost btn-sm"
                              onClick={() =>
                                setExampleStepsShown((prev) => ({
                                  ...prev,
                                  [exKey]: 1
                                }))
                              }
                            >
                              <RotateCcw size={13} />
                              {isThai ? 'เริ่มดูทีละขั้นใหม่' : 'Replay Step-by-Step'}
                            </button>
                          )}
                        </div>

                        {/* Formal vs Shortcut Comparison + Trap Alert (once all steps revealed) */}
                        {allRevealed && (
                          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, animation: 'fadeSlideUp 0.28s var(--ease-spring)' }}>
                            <div className="grid-2">
                              <div style={{ background: 'var(--surface)', padding: 13, borderRadius: 12, border: '1px solid var(--border)', fontSize: 13.6, lineHeight: 1.56 }}>
                                <strong style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4, color: 'var(--blue)' }}>
                                  <BookOpen size={14} /> Formal Method (~{ex.formalTimeSec}s)
                                </strong>
                                {ex.formal[langKey]}
                              </div>
                              <div style={{ background: 'var(--teal-soft)', padding: 13, borderRadius: 12, border: '1px solid var(--teal)', fontSize: 13.6, lineHeight: 1.56, color: 'var(--teal-ink)' }}>
                                <strong style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                                  <Zap size={14} /> 705+ Fast Shortcut (~{ex.shortcutTimeSec}s)
                                </strong>
                                {ex.shortcut[langKey]}
                              </div>
                            </div>
                            <div className="trap-box" style={{ padding: '10px 13px' }}>
                              <strong style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13 }}>
                                <AlertTriangle size={14} />
                                {isThai ? 'ระวังกับดักข้อสอบจริง' : 'Exam Trap Alert'}
                              </strong>
                              <div style={{ fontSize: 13.3 }}>{ex.trapWarning[langKey]}</div>
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              {/* STEP 5: INLINE QUICK MASTERY CHECK + CONFETTI COMPLETION */}
              {showStep(4) && (
                <div key={`st4-${activeLesson.id}`} className="lesson-stage-card">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <StudyOwlMascot mood={isDone ? 'celebrate' : 'peek'} size={62} isThai={isThai} />
                    <div>
                      <h3 style={{ fontSize: 16.5, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 7 }}>
                        <CheckCircle2 size={18} color="var(--teal)" />
                        {isThai ? 'เช็กความเข้าใจก่อนลุยคลังโจทย์จริง' : 'Quick Mastery Check Before Drilling'}
                      </h3>
                      <p style={{ fontSize: 13.2, color: 'var(--muted)' }}>
                        {isThai ? 'ตอบถูกแล้วรับ +40 XP เพื่อปลดล็อกโมเมนตัมวันนี้!' : 'Pass the quick check and claim +40 XP toward your daily streak!'}
                      </p>
                    </div>
                  </div>

                  {enrichment?.quickCheck ? (
                    enrichment.quickCheck.map((qc, qIdx) => {
                      const key = `${activeLesson.id}-${qIdx}`;
                      const picked = quickAnswers[key];
                      const answered = picked !== undefined;
                      const right = picked === qc.correctIndex;
                      return (
                        <div key={key} style={{ padding: 16, borderRadius: 14, background: 'var(--surface-2)', border: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: 10 }}>
                          <strong style={{ fontSize: 14.8 }}>{isThai ? qc.promptTh : qc.prompt}</strong>
                          <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                            {qc.options.map((opt, oIdx) => {
                              let cls = 'choice-item pressable';
                              if (answered && oIdx === qc.correctIndex) cls += ' correct';
                              else if (answered && oIdx === picked && oIdx !== qc.correctIndex) cls += ' wrong';
                              return (
                                <button
                                  key={opt}
                                  type="button"
                                  className={cls}
                                  style={{ padding: '10px 13px' }}
                                  onClick={() => {
                                    setQuickAnswers((prev) => ({ ...prev, [key]: oIdx }));
                                    if (oIdx === qc.correctIndex) fireCelebration();
                                  }}
                                >
                                  <span className="choice-letter">{String.fromCharCode(65 + oIdx)}</span>
                                  <span style={{ fontSize: 14 }}>{opt}</span>
                                </button>
                              );
                            })}
                          </div>
                          {answered && (
                            <div style={{ padding: '10px 12px', borderRadius: 10, background: right ? 'var(--success-soft)' : 'var(--danger-soft)', fontSize: 13.5, fontWeight: 600, display: 'flex', gap: 7, alignItems: 'flex-start' }}>
                              {right ? <CheckCircle2 size={16} color="var(--success)" style={{ flexShrink: 0, marginTop: 2 }} /> : <XCircle size={16} color="var(--danger)" style={{ flexShrink: 0, marginTop: 2 }} />}
                              <span>{qc.explanation[langKey]}</span>
                            </div>
                          )}
                        </div>
                      );
                    })
                  ) : (
                    <div className="trap-box">
                      <strong>{isThai ? 'ทบทวนสั้น ๆ ก่อนกดจบ' : 'Final Lock-In Review'}</strong>
                      <div>{activeLesson.workedExample.shortcut[langKey]}</div>
                    </div>
                  )}

                  <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      className={`btn btn-sheen hover-lift ${isDone ? 'btn-secondary' : 'btn-navy'}`}
                      onClick={handleMarkComplete}
                    >
                      <CheckCircle2 size={16} />
                      {isDone ? (isThai ? 'เรียนจบบทนี้แล้ว' : 'Lesson Mastered') : (isThai ? 'จบการเรียนบทนี้ (+40 XP)' : 'Complete Lesson (+40 XP)')}
                    </button>
                    <button
                      type="button"
                      className="btn btn-primary btn-sheen hover-lift"
                      onClick={() => onPracticeSubtopic(activeLesson.section, activeLesson.id)}
                    >
                      {isThai ? 'ขั้นที่ 2: ฝึกโจทย์บทนี้ทันที' : 'Stage 2: Practice This Topic'} <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              )}

              {/* Stepper Prev / Next Navigation Footer */}
              {viewMode === 'STEPPER' && (
                <div className="step-nav-bar">
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    disabled={lessonStep === 0}
                    onClick={() => setLessonStep((s) => Math.max(0, s - 1))}
                  >
                    <ArrowLeft size={15} /> {isThai ? 'ขั้นก่อนหน้า' : 'Previous Step'}
                  </button>

                  {lessonStep < 4 ? (
                    <button
                      type="button"
                      className="btn btn-primary btn-sheen btn-sm"
                      onClick={() => setLessonStep((s) => Math.min(4, s + 1))}
                    >
                      {isThai ? 'ขั้นถัดไป' : 'Next Step'}: {stepLabels[lessonStep + 1]} <ArrowRight size={15} />
                    </button>
                  ) : (
                    <button
                      type="button"
                      className="btn btn-primary btn-sheen btn-sm"
                      onClick={() => onPracticeSubtopic(activeLesson.section, activeLesson.id)}
                    >
                      {isThai ? 'ไปฝึกโจทย์จริงเลย →' : 'Start Practice Drills →'}
                    </button>
                  )}
                </div>
              )}
            </article>
          </div>
        </>
      )}
    </div>
  );
};
