import React, { useMemo, useRef, useState } from 'react';
import './lesson-reader.css';
import confetti from 'canvas-confetti';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Headphones,
  Lightbulb,
  ListOrdered,
  Target,
  X,
  XCircle
} from 'lucide-react';
import { getIeltsLessonsForTrack, IELTS_LESSONS } from '../data/ieltsCurriculum';
import { IeltsLessonVisual } from '../components/IeltsLessonVisual';
import type { LanguageMode } from '../types/gmat';
import type { IeltsLesson, IeltsSkill, IeltsTrack } from '../types/ielts';

interface IeltsLearnViewProps {
  languageMode: LanguageMode;
  track: IeltsTrack;
  onTrackChange: (track: IeltsTrack) => void;
  completedLessons: string[];
  initialLessonId?: string | null;
  onToggleLessonComplete: (lessonId: string) => void;
  onOpenPodcast: (episodeId: string) => void;
  onPracticeSkill: (skill: IeltsSkill) => void;
}

export const IeltsLearnView: React.FC<IeltsLearnViewProps> = ({
  languageMode,
  track,
  onTrackChange,
  completedLessons,
  initialLessonId = null,
  onToggleLessonComplete,
  onOpenPodcast,
  onPracticeSkill
}) => {
  const isThai = languageMode === 'TH_ASSIST';
  const showThHint = languageMode === 'EN_HINT';
  const langKey: 'th' | 'en' = isThai ? 'th' : 'en';
  const libraryRef = useRef<HTMLDialogElement>(null);
  const stepsRef = useRef<HTMLElement>(null);

  const trackLessons = useMemo(() => getIeltsLessonsForTrack(track), [track]);
  const [skillFilter, setSkillFilter] = useState<'ALL' | IeltsSkill>('ALL');
  const [selectedId, setSelectedId] = useState<string>(() => {
    if (initialLessonId && IELTS_LESSONS.some((l) => l.id === initialLessonId)) {
      return initialLessonId;
    }
    const next = trackLessons.find((l) => !completedLessons.includes(l.id));
    return next ? next.id : trackLessons[0].id;
  });
  const [lessonStep, setLessonStep] = useState(0); // 0..4
  const [revealedSteps, setRevealedSteps] = useState<Record<string, number>>({});
  const [quickAnswers, setQuickAnswers] = useState<Record<string, number>>({});

  // Keep active lesson aligned with selected Academic vs. General Training track
  const activeLesson: IeltsLesson =
    trackLessons.find((l) => l.id === selectedId) ?? trackLessons[0];

  const position = Math.max(0, trackLessons.findIndex((l) => l.id === activeLesson.id));
  const visibleLessons = IELTS_LESSONS.filter(
    (l) => skillFilter === 'ALL' || l.skill === skillFilter
  );
  const isDone = completedLessons.includes(activeLesson.id);

  const selectLesson = (lesson: IeltsLesson) => {
    libraryRef.current?.close();
    if (lesson.trackScope === 'ACADEMIC_ONLY' && track !== 'ACADEMIC') onTrackChange('ACADEMIC');
    if (lesson.trackScope === 'GT_ONLY' && track !== 'GENERAL_TRAINING') onTrackChange('GENERAL_TRAINING');
    setSelectedId(lesson.id);
    setLessonStep(0);
    window.scrollTo(0, 0);
  };

  const goToStep = (idx: number) => {
    setLessonStep(idx);
    requestAnimationFrame(() => {
      stepsRef.current?.scrollIntoView({ block: 'start' });
    });
  };

  const stepLabels = [
    isThai ? '1. แผนภาพ & เกณฑ์สอบ' : '1. Visual & Rubric',
    isThai ? '2. กฎทอง Band 8+' : '2. Core Band 8+ Rules',
    isThai ? '3. เทียบ Band 6 vs 8.5' : '3. Band 6 vs. 8.5',
    isThai ? '4. ตัวอย่างทีละขั้น' : '4. Worked Examples',
    isThai ? '5. เช็กความเข้าใจ (+XP)' : '5. Mastery Check'
  ];

  const scopeBadge = (lesson: IeltsLesson) => {
    if (lesson.trackScope === 'ACADEMIC_ONLY') return isThai ? 'Academic เท่านั้น' : 'Academic only';
    if (lesson.trackScope === 'GT_ONLY') return isThai ? 'General Training เท่านั้น' : 'General Training only';
    return isThai ? 'Academic & GT' : 'Academic & GT';
  };

  const handleComplete = () => {
    if (!isDone) {
      confetti({
        particleCount: 50,
        spread: 68,
        origin: { y: 0.65 },
        colors: ['#9c4b36', '#efaf77', '#FB923C', '#2563EB']
      });
    }
    onToggleLessonComplete(activeLesson.id);
  };

  return (
    <div className="lesson-reader" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className="page-header" style={{ flexWrap: 'wrap', gap: 10 }}>
        <button
          type="button"
          className="library-trigger"
          aria-haspopup="dialog"
          onClick={() => {
            setSkillFilter('ALL');
            libraryRef.current?.showModal();
          }}
        >
          <ListOrdered size={19} />
          {isThai
            ? `เลือกบทเรียน (${trackLessons.length} บทในสายนี้ / 10 ทั้งหมด)`
            : `All lessons (${trackLessons.length} in ${track === 'ACADEMIC' ? 'Academic' : 'GT'} / 10 total)`}
          <ChevronDown size={16} />
        </button>

        <div className="seg-tabs" role="group" aria-label={isThai ? 'เลือกสายสอบ IELTS' : 'IELTS Track'}>
          <button
            type="button"
            className={`seg-tab ${track === 'ACADEMIC' ? 'active' : ''}`}
            aria-pressed={track === 'ACADEMIC'}
            onClick={() => {
              onTrackChange('ACADEMIC');
              setLessonStep(0);
            }}
          >
            Academic
          </button>
          <button
            type="button"
            className={`seg-tab ${track === 'GENERAL_TRAINING' ? 'active' : ''}`}
            aria-pressed={track === 'GENERAL_TRAINING'}
            onClick={() => {
              onTrackChange('GENERAL_TRAINING');
              setLessonStep(0);
            }}
          >
            General Training
          </button>
        </div>
      </div>

      {/* Lesson picker modal */}
      <dialog ref={libraryRef} className="lesson-library" aria-labelledby="ielts-library-title">
        <header>
          <div className="panel-title">
            <h2 id="ielts-library-title">{isThai ? 'บทเรียน IELTS 2026 ทั้งหมด (10 บท)' : 'All IELTS 2026 lessons (10)'}</h2>
            <button type="button" className="icon-btn" aria-label={isThai ? 'ปิด' : 'Close'} onClick={() => libraryRef.current?.close()}>
              <X size={20} />
            </button>
          </div>
          <div className="library-filters">
            {(['ALL', 'LISTENING', 'READING', 'WRITING', 'SPEAKING'] as const).map((sk) => (
              <button key={sk} type="button" aria-pressed={skillFilter === sk} onClick={() => setSkillFilter(sk)}>
                {sk === 'ALL' ? (isThai ? 'ทั้งหมด' : 'All') : sk.charAt(0) + sk.slice(1).toLowerCase()}
              </button>
            ))}
          </div>
        </header>
        <div className="library-list">
          {visibleLessons.map((lesson) => (
            <button
              key={lesson.id}
              type="button"
              aria-current={lesson.id === activeLesson.id ? 'true' : undefined}
              onClick={() => selectLesson(lesson)}
            >
              <span className="badge badge-teal">{lesson.epNumber} · {lesson.skill}</span>
              <span>
                {lesson.title[langKey]}
                <small>{scopeBadge(lesson)}</small>
              </span>
              <small>
                {completedLessons.includes(lesson.id) && (
                  <CheckCircle2 aria-label={isThai ? 'เรียนจบแล้ว' : 'Complete'} size={16} />
                )}
                {lesson.estMinutes} {isThai ? 'นาที' : 'min'}
              </small>
            </button>
          ))}
        </div>
      </dialog>

      {/* Active Lesson Header Card */}
      <section className="card-elevated" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 10 }}>
          <div style={{ flex: '1 1 280px' }}>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 6 }}>
              <span className="badge badge-teal">{activeLesson.epNumber} · {activeLesson.skill}</span>
              <span className="badge badge-slate">{scopeBadge(activeLesson)}</span>
              <span className="badge badge-slate">{activeLesson.estMinutes} {isThai ? 'นาที' : 'min'}</span>
            </div>
            <h1 style={{ fontSize: 'clamp(21px, 2.4vw, 27px)', fontWeight: 800, lineHeight: 1.28 }}>
              {activeLesson.title[langKey]}
            </h1>
            {showThHint && (
              <small style={{ display: 'block', marginTop: 4, color: 'var(--teal-ink)', fontWeight: 600 }}>
                TH hint: {activeLesson.title.th}
              </small>
            )}
            {isThai && (
              <small style={{ display: 'block', marginTop: 4, color: 'var(--ink-soft)', fontWeight: 600 }}>
                EN: {activeLesson.title.en}
              </small>
            )}
            <p style={{ marginTop: 6, color: 'var(--ink-soft)', fontSize: 14.5, lineHeight: 1.55 }}>
              {activeLesson.summary[langKey]}
            </p>
          </div>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => onOpenPodcast(activeLesson.id)}>
              <Headphones size={15} />
              <span>{isThai ? 'ฟังพอดแคสต์บทนี้' : 'Open episode podcast'}</span>
            </button>
            <button type="button" className="btn btn-primary btn-sm" onClick={() => onPracticeSkill(activeLesson.skill)}>
              <Target size={15} />
              <span>{isThai ? 'ฝึกโจทย์จับเวลา' : 'Timed practice'}</span>
            </button>
          </div>
        </div>

        {/* 5-Step Storyboard Tabs (uses .lesson-tabs for clean mobile wrapping) */}
        <nav ref={stepsRef} className="seg-tabs lesson-tabs" aria-label={isThai ? 'ขั้นตอนบทเรียน' : 'Lesson steps'}>
          {stepLabels.map((lbl, idx) => (
            <button
              key={lbl}
              type="button"
              aria-current={lessonStep === idx ? 'step' : undefined}
              className={`seg-tab ${lessonStep === idx ? 'active' : ''}`}
              onClick={() => goToStep(idx)}
            >
              {lbl}
            </button>
          ))}
        </nav>
      </section>

      {/* Step 0: Visual Concept & Official Rubric */}
      {lessonStep === 0 && (
        <section className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <IeltsLessonVisual lessonId={activeLesson.id} isThai={isThai} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <h2 style={{ fontSize: 17.5, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 8 }}>
              <Lightbulb size={18} color="var(--teal)" />
              {isThai ? 'กรอบวิธีคิดระดับ Band 8+' : 'Band 8+ Mental Model'}
            </h2>
            <p style={{ fontSize: 15, lineHeight: 1.7, color: 'var(--ink)' }}>
              {activeLesson.mentalModel[langKey]}
            </p>
            {showThHint && (
              <p style={{ margin: 0, fontSize: 13.8, lineHeight: 1.6, color: 'var(--teal-ink)', padding: '8px 12px', borderRadius: 10, background: 'var(--teal-soft)' }}>
                <strong>TH hint: </strong>{activeLesson.mentalModel.th}
              </p>
            )}
          </div>
          <div style={{ display: 'grid', gap: 10 }}>
            <strong style={{ fontSize: 14, color: 'var(--teal-ink)' }}>
              {isThai ? 'เกณฑ์คะแนนทางการ & ความต่าง Academic / GT' : 'Official Rubric & Academic / GT Scope'}
            </strong>
            {activeLesson.rubricFocus.map((r, i) => (
              <div
                key={i}
                style={{
                  padding: '11px 14px',
                  borderRadius: 12,
                  background: 'var(--surface-2, var(--surface))',
                  border: '1px solid var(--border)',
                  fontSize: 14,
                  lineHeight: 1.55
                }}
              >
                {r[langKey]}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Step 1: Core Rules */}
      {lessonStep === 1 && (
        <section className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <h2 style={{ fontSize: 18, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 8 }}>
            <BookOpen size={18} color="var(--teal)" />
            {isThai ? 'กฎทองและเทคนิคหลักสู่ Band 8+' : 'Core Band 8+ Rules & Mechanics'}
          </h2>
          <ol style={{ display: 'grid', gap: 12, paddingLeft: 20, margin: 0 }}>
            {activeLesson.coreRules.map((rule, i) => (
              <li key={i} style={{ fontSize: 15, lineHeight: 1.65, color: 'var(--ink)' }}>
                {rule[langKey]}
              </li>
            ))}
          </ol>
          <div style={{ marginTop: 6, padding: '12px 14px', borderRadius: 12, background: 'var(--teal-soft)', border: '1px solid var(--border)' }}>
            <strong style={{ fontSize: 13.5, color: 'var(--teal-ink)', display: 'block', marginBottom: 6 }}>
              {isThai ? 'เช็กลิสต์วันสอบจริง' : 'Exam-Day Checklist'}
            </strong>
            <ul style={{ margin: 0, paddingLeft: 18, display: 'grid', gap: 6, fontSize: 14 }}>
              {activeLesson.examDayChecklist.map((c, i) => (
                <li key={i}>{c[langKey]}</li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Step 2: Band 6 vs Band 8.5 Makeovers & Thai L1 Traps */}
      {lessonStep === 2 && (
        <section className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <h2 style={{ fontSize: 18, fontWeight: 800 }}>
            {isThai ? 'เทียบชัด ๆ: Band 6.0 vs Band 8.5' : 'Side-by-Side Makeover: Band 6.0 vs. Band 8.5'}
          </h2>
          {activeLesson.makeovers.map((m, i) => (
            <div key={i} style={{ display: 'grid', gap: 10, padding: 14, borderRadius: 14, border: '1px solid var(--border)', background: 'var(--surface)' }}>
              <strong style={{ fontSize: 14.5, color: 'var(--teal-ink)' }}>{m.label[langKey]}</strong>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 10 }}>
                <div style={{ padding: 12, borderRadius: 10, border: '1px solid var(--danger)', background: 'var(--danger-soft, rgba(220,38,38,0.06))' }}>
                  <small style={{ fontWeight: 800, color: 'var(--danger)', display: 'block', marginBottom: 4 }}>Band 6.0</small>
                  <p style={{ fontSize: 13.8, lineHeight: 1.55, margin: 0 }}>{m.band6[langKey]}</p>
                </div>
                <div style={{ padding: 12, borderRadius: 10, border: '1px solid var(--success)', background: 'var(--success-soft, rgba(15,118,110,0.07))' }}>
                  <small style={{ fontWeight: 800, color: 'var(--success)', display: 'block', marginBottom: 4 }}>Band 8.5</small>
                  <p style={{ fontSize: 13.8, lineHeight: 1.55, margin: 0 }}>{m.band8[langKey]}</p>
                </div>
              </div>
              <p style={{ fontSize: 13.5, color: 'var(--ink-soft)', margin: 0 }}>
                <strong>{isThai ? 'ทำไมต่างกัน: ' : 'Why it works: '}</strong>
                {m.why[langKey]}
              </p>
            </div>
          ))}

          <div style={{ padding: 14, borderRadius: 14, border: '1px solid var(--border)', background: 'var(--coral-soft)' }}>
            <h3 style={{ fontSize: 15, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 7, marginBottom: 8, color: 'var(--coral-ink)' }}>
              <AlertTriangle size={16} />
              {isThai ? 'กับดักเฉพาะของคนไทย (Thai L1 Traps)' : 'High-Frequency Thai L1 Traps'}
            </h3>
            <ul style={{ margin: 0, paddingLeft: 18, display: 'grid', gap: 8, fontSize: 14, lineHeight: 1.6 }}>
              {activeLesson.thaiL1Traps.map((trap, i) => (
                <li key={i}>{trap[langKey]}</li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Step 3: Progressive Step-by-Step Worked Examples */}
      {lessonStep === 3 && (
        <section className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <h2 style={{ fontSize: 18, fontWeight: 800 }}>
            {isThai ? 'ตัวอย่างเฉลยแบบทีละขั้น' : 'Step-by-Step Worked Examples'}
          </h2>
          {activeLesson.workedExamples.map((ex) => {
            const shown = revealedSteps[ex.id] ?? 1;
            const complete = shown >= ex.steps.length;
            return (
              <div key={ex.id} className="course-exercise" style={{ padding: 16, borderRadius: 14, border: '1px solid var(--border)' }}>
                <span className="badge badge-teal" style={{ marginBottom: 8 }}>{ex.tag}</span>
                <p className="course-exercise-prompt" style={{ fontWeight: 700, fontSize: 15, lineHeight: 1.55 }}>
                  {ex.prompt[langKey]}
                </p>
                {ex.context && (
                  <blockquote style={{ margin: '10px 0', padding: '10px 14px', borderLeft: '3px solid var(--teal)', background: 'var(--surface-2, var(--surface))', fontSize: 14, lineHeight: 1.6 }}>
                    {ex.context}
                  </blockquote>
                )}
                <ol style={{ display: 'grid', gap: 10, paddingLeft: 20, margin: '12px 0' }}>
                  {ex.steps.slice(0, shown).map((st, idx) => (
                    <li key={idx} style={{ fontSize: 14.2, lineHeight: 1.6 }}>
                      <strong>{st.title[langKey]}</strong>
                      {st.cue && <span className="badge badge-slate" style={{ marginLeft: 8 }}>{st.cue}</span>}
                      <div>{st.detail[langKey]}</div>
                    </li>
                  ))}
                </ol>
                {complete && (
                  <div style={{ display: 'grid', gap: 8, marginTop: 10 }}>
                    <p className="course-exercise-answer" style={{ display: 'flex', gap: 8, alignItems: 'flex-start', margin: 0 }}>
                      <CheckCircle2 size={17} style={{ marginTop: 2 }} />
                      <span>
                        <strong>{isThai ? 'คำตอบ: ' : 'Answer: '}</strong>
                        {ex.answer[langKey]}
                      </span>
                    </p>
                    <p style={{ fontSize: 13.5, color: 'var(--ink-soft)', margin: 0 }}>
                      <strong>{isThai ? 'กับดักที่พลาดบ่อย: ' : 'Common trap: '}</strong>
                      {ex.commonTrap[langKey]}
                    </p>
                  </div>
                )}
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  style={{ marginTop: 12 }}
                  onClick={() =>
                    setRevealedSteps((prev) => ({
                      ...prev,
                      [ex.id]: complete ? 1 : shown + 1
                    }))
                  }
                >
                  {complete
                    ? isThai
                      ? 'เริ่มดูทีละขั้นใหม่'
                      : 'Reset steps'
                    : isThai
                      ? `เปิดขั้นที่ ${shown + 1} / ${ex.steps.length}`
                      : `Reveal step ${shown + 1} of ${ex.steps.length}`}
                </button>
              </div>
            );
          })}
        </section>
      )}

      {/* Step 4: Quick Mastery Check & Completion */}
      {lessonStep === 4 && (
        <section className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <h2 style={{ fontSize: 18, fontWeight: 800 }}>
            {isThai ? 'เช็กความเข้าใจท้ายบท' : 'End-of-Lesson Mastery Check'}
          </h2>
          {activeLesson.quickCheck.map((qc) => {
            const picked = quickAnswers[qc.id];
            const answered = picked !== undefined;
            const correct = picked === qc.correctIndex;
            return (
              <div key={qc.id} style={{ display: 'grid', gap: 10, padding: 16, borderRadius: 14, border: '1px solid var(--border)' }}>
                <p style={{ fontWeight: 700, fontSize: 15, margin: 0, lineHeight: 1.55 }}>{qc.prompt[langKey]}</p>
                {isThai && (
                  <small style={{ color: 'var(--ink-soft)' }}>
                    ตัวเลือกจำลองตามภาษาอังกฤษในห้องสอบจริง — เฉลยและอธิบายเหตุผลเป็นภาษาไทยหลังเลือกคำตอบ
                  </small>
                )}
                <div style={{ display: 'grid', gap: 8 }}>
                  {qc.options.map((opt, idx) => {
                    const isPicked = picked === idx;
                    const isCorrectOpt = idx === qc.correctIndex;
                    return (
                      <button
                        key={opt}
                        type="button"
                        className="btn btn-secondary"
                        style={{
                          justifyContent: 'flex-start',
                          textAlign: 'left',
                          borderColor: answered
                            ? isCorrectOpt
                              ? 'var(--success)'
                              : isPicked
                                ? 'var(--danger)'
                                : undefined
                            : undefined,
                          background: answered
                            ? isCorrectOpt
                              ? 'var(--success-soft, rgba(15,118,110,0.12))'
                              : isPicked
                                ? 'var(--danger-soft, rgba(185,28,28,0.1))'
                                : undefined
                            : undefined
                        }}
                        onClick={() => setQuickAnswers((prev) => ({ ...prev, [qc.id]: idx }))}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {answered && (
                  <div style={{ padding: 12, borderRadius: 10, background: 'var(--surface-2, var(--surface))', border: '1px solid var(--border)', display: 'grid', gap: 6 }}>
                    <strong style={{ display: 'flex', alignItems: 'center', gap: 6, color: correct ? 'var(--success)' : 'var(--danger)' }}>
                      {correct ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
                      {correct ? (isThai ? 'ถูกต้อง!' : 'Correct!') : isThai ? 'ยังไม่ใช่ — ดูเหตุผลด้านล่าง' : 'Not quite — see why below'}
                    </strong>
                    <p style={{ fontSize: 14, margin: 0, lineHeight: 1.55 }}>{qc.explanation[langKey]}</p>
                    <p style={{ fontSize: 13, color: 'var(--ink-soft)', margin: 0 }}>
                      <strong>{isThai ? 'กับดัก: ' : 'Trap: '}</strong>
                      {qc.trapNote[langKey]}
                    </p>
                  </div>
                )}
              </div>
            );
          })}

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
            <button type="button" className={`btn ${isDone ? 'btn-secondary' : 'btn-primary'}`} onClick={handleComplete}>
              <CheckCircle2 size={16} />
              <span>
                {isDone
                  ? isThai
                    ? 'เรียนจบบทนี้แล้ว (กดเพื่อยกเลิก)'
                    : 'Lesson completed (click to undo)'
                  : isThai
                    ? 'ทำเครื่องหมายว่าเรียนจบ (+40 XP)'
                    : 'Mark lesson complete (+40 XP)'}
              </span>
            </button>
            <button type="button" className="btn btn-secondary" onClick={() => onPracticeSkill(activeLesson.skill)}>
              <Target size={16} />
              <span>{isThai ? 'ไปฝึกโจทย์จับเวลาทักษะนี้' : 'Go to timed practice'}</span>
            </button>
          </div>
        </section>
      )}

      {/* Bottom Step & Lesson Navigation */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
        <button
          type="button"
          className="btn btn-secondary"
          disabled={lessonStep === 0 && position === 0}
          onClick={() => {
            if (lessonStep > 0) goToStep(lessonStep - 1);
            else if (position > 0) selectLesson(trackLessons[position - 1]);
          }}
        >
          <ArrowLeft size={16} />
          <span>{lessonStep > 0 ? (isThai ? 'ขั้นก่อนหน้า' : 'Previous step') : isThai ? 'บทก่อนหน้า' : 'Previous lesson'}</span>
        </button>

        <button
          type="button"
          className="btn btn-primary"
          disabled={lessonStep === stepLabels.length - 1 && position >= trackLessons.length - 1}
          onClick={() => {
            if (lessonStep < stepLabels.length - 1) goToStep(lessonStep + 1);
            else if (position < trackLessons.length - 1) selectLesson(trackLessons[position + 1]);
          }}
        >
          <span>
            {lessonStep < stepLabels.length - 1
              ? isThai
                ? 'ขั้นถัดไป'
                : 'Next step'
              : isThai
                ? 'บทเรียนถัดไป'
                : 'Next lesson'}
          </span>
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
};
