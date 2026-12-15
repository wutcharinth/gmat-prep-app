import React, { useMemo, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Headphones,
  Lightbulb,
  BookOpen,
  Sparkles,
  PlayCircle,
  Info,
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
import { TipsPlaybook } from '../components/TipsPlaybook';
import { StudyOwlMascot } from '../components/StudyOwlMascot';

interface LearnViewProps {
  languageMode: LanguageMode;
  studyTrack: StudyTrack;
  completedLessons: string[];
  initialTab?: 'LESSONS' | 'GUIDE' | 'TIPS';
  onToggleLessonComplete: (lessonId: string) => void;
  onPracticeSubtopic: (section: SectionId, subtopicId: string) => void;
  onOpenMocks?: () => void;
}

export const LearnView: React.FC<LearnViewProps> = ({
  languageMode,
  studyTrack,
  completedLessons,
  initialTab = 'LESSONS',
  onToggleLessonComplete,
  onPracticeSubtopic,
  onOpenMocks
}) => {
  const [learnTab, setLearnTab] = useState<'LESSONS' | 'TIPS' | 'GUIDE'>(initialTab);
  const [sectionFilter, setSectionFilter] = useState<'ALL' | SectionId>('ALL');
  const [selectedId, setSelectedId] = useState<string>(CURRICULUM_LESSONS[0].id);
  const [commuteMode, setCommuteMode] = useState(false);

  // Interactive Step-by-Step Storyboard State (default) + Full Scroll option
  const [viewMode, setViewMode] = useState<'STEPPER' | 'FULL'>('STEPPER');
  const [lessonStep, setLessonStep] = useState<number>(0); // 0..4
  const [revealedShortcuts, setRevealedShortcuts] = useState<Record<string, boolean>>({});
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
            {isThai ? 'บทเรียนแบบภาพทีละขั้น & เทคนิค 705+' : 'Step-by-Step Visual Lessons & 705+ Tricks'}
          </h1>
          <p className="page-sub">
            {learnTab === 'GUIDE'
              ? isThai ? 'เข้าใจโครงสร้างข้อสอบ GMAT ล่าสุด (Focus Edition) ตั้งแต่ต้นจนจบในหน้าเดียว' : 'End-to-end overview of the latest GMAT Focus Edition format, timing, scoring & rules.'
              : learnTab === 'TIPS'
                ? isThai ? 'รวมสุดยอดกลยุทธ์บริหารเวลา กฎ 255+ และเทคนิคที่ผู้สอบได้ 705+ ใช้จริง' : 'Proven 705+ strategies: 255+ rule, Streaks Method, 1-min pacing & 3-edit tactics.'
                : isThai ? 'เรียนทีละก้าวพร้อมแผนภาพเคลื่อนไหว ตัวอย่างเปรียบเทียบทางลัด และทดสอบความเข้าใจทันที' : 'Interactive step-by-step explanations with animated diagrams, worked shortcuts & instant checks.'}
          </p>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
          <div className="seg-tabs">
            <button type="button" className={`seg-tab ${learnTab === 'LESSONS' ? 'active' : ''}`} onClick={() => setLearnTab('LESSONS')}>
              <BookOpen size={14} style={{ marginRight: 5, verticalAlign: '-2px' }} />
              {isThai ? 'บทเรียนทีละขั้น' : 'Visual Lessons'}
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

      {learnTab === 'GUIDE' ? (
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
                <strong style={{ fontSize: 17, display: 'flex', alignItems: 'center', gap: 8 }}>
                  <PlayCircle size={19} color="#2DD4BF" />
                  {isThai ? 'เพลย์ลิสต์เสียงสรุป (ไทย / อังกฤษ)' : 'Commute Audio Briefings (TH / EN)'}
                </strong>
                <p style={{ fontSize: 13, color: '#CBD5E1', marginTop: 3 }}>
                  {isThai ? 'กดฟังสรุปสูตรและกับดักสำคัญแต่ละบทได้ทันทีระหว่างเดินทาง' : 'Hands-free 1-minute audio briefings for every core GMAT Focus domain.'}
                </p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: 10 }}>
                {CURRICULUM_LESSONS.map((l) => (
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
                      <span style={{ fontSize: 11.5, color: '#94A3B8' }}>~2 min</span>
                    </div>
                    <strong style={{ fontSize: 14, lineHeight: 1.35 }}>{l.title[langKey]}</strong>
                    <div style={{ display: 'flex', gap: 6, marginTop: 'auto' }}>
                      <VoiceButton text={l.audioScript.th} lang="th" label="TH ฟังไทย" />
                      <VoiceButton text={l.audioScript.en} lang="en" label="EN Listen" />
                    </div>
                  </div>
                ))}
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
                    text={activeLesson.audioScript[langKey]}
                    lang={langKey}
                    label={isThai ? 'ฟังสรุปบทนี้' : 'Audio Briefing'}
                  />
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
                      <strong style={{ display: 'block', marginBottom: 4 }}>
                        💡 {isThai ? 'แก่นวิธีคิดให้จำได้ตลอด (705+ Mental Model)' : '705+ Intuitive Mental Model'}
                      </strong>
                      {enrichment?.intuition
                        ? enrichment.intuition[langKey]
                        : activeLesson.keyRules[0]?.[langKey]}
                    </div>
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
                    <strong>
                      <Lightbulb size={15} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 5 }} />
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
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                        {enrichment.deepDiveSections.map((sec, idx) => (
                          <div
                            key={sec.heading.en}
                            style={{
                              padding: 16,
                              borderRadius: 14,
                              background: 'var(--surface-2)',
                              border: '1px solid var(--border)',
                              display: 'flex',
                              flexDirection: 'column',
                              gap: 8,
                              animation: `itemStaggerIn 0.3s var(--ease-spring) ${idx * 65}ms both`
                            }}
                          >
                            <strong style={{ fontSize: 15.5, color: 'var(--ink)' }}>{sec.heading[langKey]}</strong>
                            <p style={{ fontSize: 14.3, lineHeight: 1.66, color: 'var(--ink-2)' }}>{sec.body[langKey]}</p>
                            <div style={{ padding: '8px 12px', borderRadius: 9, background: 'var(--teal-soft)', color: 'var(--teal-ink)', fontSize: 13.2, fontWeight: 700 }}>
                              ⚡ {sec.keyTakeaway[langKey]}
                            </div>
                            {sec.miniExample && (
                              <div className="mono" style={{ fontSize: 12.8, padding: '8px 11px', borderRadius: 8, background: 'var(--surface)', border: '1px solid var(--border)', color: 'var(--ink-2)' }}>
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
                      <p style={{ marginTop: 10, color: 'var(--teal)', fontWeight: 700 }}>
                        ⚡ {activeLesson.thaiTrapCallout[langKey]}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* STEP 4: INTERACTIVE WORKED EXAMPLES (FORMAL VS 705+ SHORTCUT) */}
              {showStep(3) && (
                <div key={`st3-${activeLesson.id}`} className="lesson-stage-card">
                  <h3 style={{ fontSize: 16.5, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 7 }}>
                    <Sparkles size={17} color="var(--teal)" />
                    {isThai ? 'ตัวอย่างโจทย์จริงทีละขั้น: ลองคิดก่อนกดดูทางลัด!' : 'Interactive Worked Examples: Formal vs. 705+ Shortcut'}
                  </h3>

                  {[
                    { level: 'Core 605 Example', ...activeLesson.workedExample },
                    ...(enrichment?.extraWorkedExamples ?? [])
                  ].map((ex, idx) => {
                    const exKey = `${activeLesson.id}-ex-${idx}`;
                    const shown = Boolean(revealedShortcuts[exKey]);
                    return (
                      <div key={exKey} style={{ padding: 16, borderRadius: 14, background: 'var(--surface-2)', border: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: 12 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                          <span className={`badge ${idx === 0 ? 'badge-teal' : 'badge-coral'}`}>{ex.level}</span>
                          <button
                            type="button"
                            className="btn btn-secondary btn-sm"
                            onClick={() => setRevealedShortcuts((prev) => ({ ...prev, [exKey]: !prev[exKey] }))}
                          >
                            {shown
                              ? isThai ? 'ซ่อนวิธีทำ' : 'Hide Solution'
                              : isThai ? '👀 กดดูวิธีทำ + ทางลัด 705+' : '👀 Reveal Formal + 705+ Shortcut'}
                          </button>
                        </div>
                        <p style={{ fontWeight: 700, fontSize: 15, lineHeight: 1.55 }}>{ex.problem}</p>

                        {shown && (
                          <div className="grid-2" style={{ animation: 'fadeSlideUp 0.25s var(--ease-spring)' }}>
                            <div style={{ background: 'var(--surface)', padding: 13, borderRadius: 12, border: '1px solid var(--border)', fontSize: 13.8, lineHeight: 1.58 }}>
                              <strong style={{ display: 'block', marginBottom: 4, color: 'var(--blue)' }}>📘 Formal Method</strong>
                              {ex.formal[langKey]}
                            </div>
                            <div style={{ background: 'var(--teal-soft)', padding: 13, borderRadius: 12, border: '1px solid var(--teal)', fontSize: 13.8, lineHeight: 1.58, color: 'var(--teal-ink)' }}>
                              <strong style={{ display: 'block', marginBottom: 4 }}>⚡ 705+ Fast Shortcut</strong>
                              {ex.shortcut[langKey]}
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
                      <h3 style={{ fontSize: 16.5, fontWeight: 800 }}>
                        ✅ {isThai ? 'เช็กความเข้าใจก่อนลุยคลังโจทย์จริง' : 'Quick Mastery Check Before Drilling'}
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
                      {isDone ? (isThai ? 'เรียนจบบทนี้แล้ว ✓' : 'Lesson Mastered ✓') : (isThai ? 'จบการเรียนบทนี้ (+40 XP)' : 'Complete Lesson (+40 XP)')}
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
