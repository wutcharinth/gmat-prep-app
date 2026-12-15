import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Headphones,
  Lightbulb,
  BookOpen,
  Sparkles,
  PlayCircle,
  Info,
  Zap,
  Layers,
  XCircle
} from 'lucide-react';
import { CURRICULUM_LESSONS } from '../data/curriculum';
import { LESSON_ENRICHMENT } from '../data/lessonDeepContent';
import type { LanguageMode, Lesson, SectionId, StudyTrack } from '../types/gmat';
import { VoiceButton } from '../components/VoiceButton';
import { ExamGuide } from '../components/ExamGuide';
import { LessonVisual } from '../components/LessonVisual';
import { TipsPlaybook } from '../components/TipsPlaybook';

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
  const [chapterTab, setChapterTab] = useState<'ALL' | 'CORE' | 'DEEP' | 'EXAMPLES' | 'CHECK'>('ALL');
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

  const showSection = (part: 'CORE' | 'DEEP' | 'EXAMPLES' | 'CHECK') =>
    chapterTab === 'ALL' || chapterTab === part;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className="page-header">
        <div>
          <h1 className="page-title">
            {isThai ? 'ศูนย์การเรียนรู้แบบภาพ & เทคนิค 705+' : 'Visual Lessons, 705+ Tricks & Exam Guide'}
          </h1>
          <p className="page-sub">
            {learnTab === 'GUIDE'
              ? isThai ? 'เข้าใจโครงสร้างข้อสอบ GMAT ล่าสุด (Focus Edition) ตั้งแต่ต้นจนจบในหน้าเดียว' : 'End-to-end overview of the latest GMAT Focus Edition format, timing, scoring & rules.'
              : learnTab === 'TIPS'
                ? isThai ? 'รวมสุดยอดกลยุทธ์บริหารเวลา กฎ 255+ และเทคนิคที่ผู้สอบได้ 705+ ใช้จริง' : 'Proven 705+ strategies: 255+ rule, Streaks Method, 1-min pacing & 3-edit tactics.'
                : isThai ? 'บทเรียนเจาะลึกพร้อมแผนภาพเคลื่อนไหว ตารางเปรียบเทียบ ตัวอย่าง 3 ระดับ และเช็กความเข้าใจทันที' : 'Comprehensive visual lessons with animated SVG diagrams, comparison tables, tiered examples & Quick Checks.'}
          </p>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
          <div className="seg-tabs">
            <button type="button" className={`seg-tab ${learnTab === 'LESSONS' ? 'active' : ''}`} onClick={() => setLearnTab('LESSONS')}>
              <BookOpen size={14} style={{ marginRight: 5, verticalAlign: '-2px' }} />
              {isThai ? 'บทเรียนแบบภาพ' : 'Visual Lessons'}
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
            {/* Lesson Rail */}
            <div className="lesson-rail">
              {visibleLessons.map((lesson) => {
                const done = completedLessons.includes(lesson.id);
                const active = lesson.id === activeLesson.id;
                const hasDeep = Boolean(LESSON_ENRICHMENT[lesson.id]);
                return (
                  <button
                    key={lesson.id}
                    type="button"
                    className="card"
                    onClick={() => {
                      setSelectedId(lesson.id);
                      setChapterTab('ALL');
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

            {/* Active Comprehensive Visual Lesson */}
            <article className="card-elevated" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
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
                    className={`btn btn-sm ${isDone ? 'btn-primary' : 'btn-secondary'}`}
                    onClick={() => onToggleLessonComplete(activeLesson.id)}
                  >
                    <CheckCircle2 size={15} />
                    {isDone ? (isThai ? 'เรียนจบแล้ว (+40 XP)' : 'Completed (+40 XP)') : (isThai ? 'ทำเครื่องหมายว่าเรียนจบ' : 'Mark Complete')}
                  </button>
                </div>
              </div>

              {/* Intuitive Chapter Filter Pills */}
              <div className="seg-tabs">
                {[
                  { id: 'ALL' as const, label: isThai ? 'อ่านทั้งหมด' : 'Full Lesson' },
                  { id: 'CORE' as const, label: isThai ? '1. แผนภาพ & แก่นหลัก' : '1. Visual & Core' },
                  { id: 'DEEP' as const, label: isThai ? '2. เจาะลึก & ตาราง' : '2. Deep Dive' },
                  { id: 'EXAMPLES' as const, label: isThai ? '3. ตัวอย่างโจทย์' : '3. Examples' },
                  { id: 'CHECK' as const, label: isThai ? '4. เช็กความเข้าใจ' : '4. Quick Check' }
                ].map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    className={`seg-tab ${chapterTab === c.id ? 'active' : ''}`}
                    onClick={() => setChapterTab(c.id)}
                  >
                    {c.label}
                  </button>
                ))}
              </div>

              {/* PART 1: VISUAL DIAGRAM, INTUITION & CORE RULES */}
              {showSection('CORE') && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  <p style={{ fontSize: 15, lineHeight: 1.65, color: 'var(--ink-2)' }}>
                    {activeLesson.summary[langKey]}
                  </p>

                  {/* Animated Visual Concept Diagram */}
                  <LessonVisual lessonId={activeLesson.id} isThai={isThai} />

                  {/* Intuitive Mental Model */}
                  {enrichment?.intuition && (
                    <div style={{ padding: '14px 16px', borderRadius: 14, background: 'var(--teal-soft)', color: 'var(--teal-ink)', fontSize: 14.5, lineHeight: 1.62 }}>
                      <strong style={{ display: 'block', marginBottom: 4 }}>
                        💡 {isThai ? 'วิธีคิดแบบเข้าใจแก่น (705+ Mental Model)' : '705+ Intuitive Mental Model'}
                      </strong>
                      {enrichment.intuition[langKey]}
                    </div>
                  )}

                  {/* Core Rules */}
                  <div>
                    <h3 style={{ fontSize: 15.5, fontWeight: 800, marginBottom: 10, display: 'flex', alignItems: 'center', gap: 7 }}>
                      <BookOpen size={16} color="var(--teal)" />
                      {isThai ? 'กฎทองและโครงสร้างหลักที่ต้องแม่น' : 'Core Rules & Frameworks'}
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                      {activeLesson.keyRules.map((rule, i) => (
                        <div key={i} style={{ padding: '11px 14px', borderRadius: 10, background: 'var(--surface-2)', border: '1px solid var(--border)', fontSize: 14.5 }}>
                          <div>{rule[langKey]}</div>
                          {languageMode === 'TH_ASSIST' && (
                            <div style={{ fontSize: 13, color: 'var(--muted)', marginTop: 4 }}>{rule.en}</div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Formula Vault */}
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
                              padding: '8px 13px',
                              borderRadius: 10,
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

                  {/* Thai Trap Callout */}
                  <div className="trap-box">
                    <strong>
                      <Lightbulb size={15} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 5 }} />
                      {isThai ? 'กับดักที่คนไทยมักพลาด (675–705+)' : 'High-Frequency 700+ Trap'}
                    </strong>
                    <div>{activeLesson.thaiTrapCallout[langKey]}</div>
                  </div>
                </div>
              )}

              {/* PART 2: DEEP DIVE SUB-CHAPTERS & COMPARISON TABLE */}
              {showSection('DEEP') && enrichment && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  <h3 style={{ fontSize: 16.5, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 7 }}>
                    <Layers size={17} color="var(--teal)" />
                    {isThai ? 'เจาะลึกทีละหัวข้อย่อย (ฉบับสมบูรณ์ระดับ 705+)' : 'Comprehensive 705+ Deep Dive'}
                  </h3>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                    {enrichment.deepDiveSections.map((sec) => (
                      <div key={sec.heading.en} style={{ padding: 16, borderRadius: 14, background: 'var(--surface-2)', border: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: 8 }}>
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

                  {/* Visual Comparison Table */}
                  <div>
                    <h3 style={{ fontSize: 15.5, fontWeight: 800, marginBottom: 10 }}>
                      {isThai ? 'ตารางสรุปสูตร & จุดหลอกที่ออกบ่อย' : 'Visual Pattern & Trap Comparison Matrix'}
                    </h3>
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
                  </div>
                </div>
              )}

              {/* PART 3: TIERED WORKED EXAMPLES */}
              {showSection('EXAMPLES') && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  <h3 style={{ fontSize: 16.5, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 7 }}>
                    <Sparkles size={17} color="var(--teal)" />
                    {isThai ? 'ตัวอย่างโจทย์จริง: วิธีเต็ม vs ทางลัด 705+' : 'Tiered Worked Examples: Formal vs. 705+ Shortcut'}
                  </h3>

                  {/* Core Worked Example */}
                  <div style={{ padding: 16, borderRadius: 14, background: 'var(--surface-2)', border: '1px solid var(--border)' }}>
                    <span className="badge badge-teal" style={{ marginBottom: 8 }}>Core 605 Example</span>
                    <p style={{ fontWeight: 700, fontSize: 14.8, marginBottom: 12 }}>{activeLesson.workedExample.problem}</p>
                    <div className="grid-2">
                      <div style={{ background: 'var(--surface)', padding: 12, borderRadius: 10, border: '1px solid var(--border)', fontSize: 13.8 }}>
                        <strong style={{ display: 'block', marginBottom: 4, color: 'var(--blue)' }}>📘 Formal Method</strong>
                        {activeLesson.workedExample.formal[langKey]}
                      </div>
                      <div style={{ background: 'var(--surface)', padding: 12, borderRadius: 10, border: '1px solid var(--border)', fontSize: 13.8 }}>
                        <strong style={{ display: 'block', marginBottom: 4, color: 'var(--teal)' }}>⚡ 705+ Shortcut</strong>
                        {activeLesson.workedExample.shortcut[langKey]}
                      </div>
                    </div>
                  </div>

                  {/* Extra 655 / 705+ Worked Examples */}
                  {enrichment?.extraWorkedExamples.map((ex, idx) => (
                    <div key={idx} style={{ padding: 16, borderRadius: 14, background: 'var(--surface-2)', border: '1px solid var(--border)' }}>
                      <span className="badge badge-coral" style={{ marginBottom: 8 }}>{ex.level}</span>
                      <p style={{ fontWeight: 700, fontSize: 14.8, marginBottom: 12 }}>{ex.problem}</p>
                      <div className="grid-2">
                        <div style={{ background: 'var(--surface)', padding: 12, borderRadius: 10, border: '1px solid var(--border)', fontSize: 13.8 }}>
                          <strong style={{ display: 'block', marginBottom: 4, color: 'var(--blue)' }}>📘 Formal Method</strong>
                          {ex.formal[langKey]}
                        </div>
                        <div style={{ background: 'var(--surface)', padding: 12, borderRadius: 10, border: '1px solid var(--border)', fontSize: 13.8 }}>
                          <strong style={{ display: 'block', marginBottom: 4, color: 'var(--teal)' }}>⚡ 705+ Shortcut</strong>
                          {ex.shortcut[langKey]}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* PART 4: INLINE QUICK MASTERY CHECK */}
              {showSection('CHECK') && enrichment?.quickCheck && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <h3 style={{ fontSize: 16.5, fontWeight: 800 }}>
                    ✅ {isThai ? 'เช็กความเข้าใจทันทีก่อนไปฝึกโจทย์จริง' : 'Quick Mastery Check (Instant Feedback)'}
                  </h3>
                  {enrichment.quickCheck.map((qc, qIdx) => {
                    const key = `${activeLesson.id}-${qIdx}`;
                    const picked = quickAnswers[key];
                    const answered = picked !== undefined;
                    const right = picked === qc.correctIndex;
                    return (
                      <div key={key} style={{ padding: 16, borderRadius: 14, background: 'var(--surface-2)', border: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: 10 }}>
                        <strong style={{ fontSize: 14.8 }}>{isThai ? qc.promptTh : qc.prompt}</strong>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                          {qc.options.map((opt, oIdx) => {
                            let cls = 'choice-item';
                            if (answered && oIdx === qc.correctIndex) cls += ' correct';
                            else if (answered && oIdx === picked && oIdx !== qc.correctIndex) cls += ' wrong';
                            return (
                              <button
                                key={opt}
                                type="button"
                                className={cls}
                                style={{ padding: '10px 13px' }}
                                onClick={() => setQuickAnswers((prev) => ({ ...prev, [key]: oIdx }))}
                              >
                                <span className="choice-letter">{String.fromCharCode(65 + oIdx)}</span>
                                <span style={{ fontSize: 14 }}>{opt}</span>
                              </button>
                            );
                          })}
                        </div>
                        {answered && (
                          <div style={{ padding: '10px 12px', borderRadius: 10, background: right ? 'var(--success-soft)' : 'var(--danger-soft)', color: right ? 'var(--success)' : 'var(--danger)', fontSize: 13.5, fontWeight: 600, display: 'flex', gap: 7, alignItems: 'flex-start' }}>
                            {right ? <CheckCircle2 size={16} style={{ flexShrink: 0, marginTop: 2 }} /> : <XCircle size={16} style={{ flexShrink: 0, marginTop: 2 }} />}
                            <span style={{ color: 'var(--ink)' }}>{qc.explanation[langKey]}</span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Bottom Flow CTA: Step 1 Learn -> Step 2 Practice */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, paddingTop: 10, borderTop: '1px solid var(--border)' }}>
                <button
                  type="button"
                  className={`btn btn-sm ${isDone ? 'btn-secondary' : 'btn-navy'}`}
                  onClick={() => onToggleLessonComplete(activeLesson.id)}
                >
                  <CheckCircle2 size={15} />
                  {isDone ? (isThai ? 'เรียนจบบทนี้แล้ว' : 'Lesson Mastered') : (isThai ? 'บันทึกว่าเรียนจบ (+40 XP)' : 'Complete Lesson (+40 XP)')}
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={() => onPracticeSubtopic(activeLesson.section, activeLesson.id)}
                >
                  {isThai ? 'ขั้นถัดไป: ฝึกโจทย์บทนี้ทันที' : 'Next Step: Practice This Topic'} →
                </button>
              </div>
            </article>
          </div>
        </>
      )}
    </div>
  );
};
