import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Layers,
  RefreshCw,
  SlidersHorizontal,
  Sparkles,
  RotateCcw,
  Zap
} from 'lucide-react';
import type {
  AttemptRecord,
  DifficultyBand,
  ErrorRootCause,
  LanguageMode,
  Question,
  SectionId,
  SM2State
} from '../types/gmat';
import { CURATED_QUESTIONS } from '../data/questions';
import { generateParametricQuestions } from '../data/parametricGenerator';
import { FLASHCARDS } from '../data/flashcards';
import { QuestionRenderer } from '../components/QuestionRenderer';
import { VoiceButton } from '../components/VoiceButton';
import { pickNextAdaptiveQuestion, updateAbilityEstimate } from '../utils/catEngine';

interface PracticeViewProps {
  languageMode: LanguageMode;
  attempts: AttemptRecord[];
  bookmarkedIds: string[];
  sm2States: Record<string, SM2State>;
  initialSection?: 'ALL' | SectionId;
  onRecordAttempt: (attempt: AttemptRecord) => void;
  onUpdateErrorCause: (attemptId: string, cause: ErrorRootCause) => void;
  onToggleBookmark: (questionId: string) => void;
  onReviewFlashcard: (cardId: string, quality: 1 | 3 | 4 | 5) => void;
}

const ROOT_CAUSE_LABELS: Record<ErrorRootCause, { en: string; th: string }> = {
  CONCEPT_GAP: { en: 'Concept Gap', th: 'ยังไม่แม่นสูตร/หลักการ' },
  CARELESS: { en: 'Careless / Misread', th: 'สะเพร่า/อ่านพลาด' },
  TIME_PRESSURE: { en: 'Time Pressure', th: 'ทำไม่ทัน/รีบเกิน' },
  TRAP_CHOICE: { en: 'Trap Answer', th: 'โดนตัวลวง' },
  ENGLISH_NUANCE: { en: 'English Nuance', th: 'ตีความภาษาอังกฤษคลาดเคลื่อน' }
};

export const PracticeView: React.FC<PracticeViewProps> = ({
  languageMode,
  attempts,
  bookmarkedIds,
  sm2States,
  initialSection = 'ALL',
  onRecordAttempt,
  onUpdateErrorCause,
  onToggleBookmark,
  onReviewFlashcard
}) => {
  const [subTab, setSubTab] = useState<'ADAPTIVE' | 'CUSTOM' | 'ERRORS' | 'FLASHCARDS'>('ADAPTIVE');
  const [sectionFilter, setSectionFilter] = useState<'ALL' | SectionId>(initialSection);
  const [diffFilter, setDiffFilter] = useState<'ALL' | DifficultyBand>('ALL');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'UNSEEN' | 'INCORRECT' | 'BOOKMARKED'>('ALL');
  const [includeDynamic, setIncludeDynamic] = useState(true);

  const [dynamicPool, setDynamicPool] = useState<Question[]>(() => generateParametricQuestions(8, 'ALL'));
  const [ability, setAbility] = useState<number>(645);
  const [usedIds, setUsedIds] = useState<Set<string>>(new Set());
  const [activeQuizQueue, setActiveQuizQueue] = useState<Question[] | null>(null);
  const [quizIndex, setQuizIndex] = useState(0);

  // Flashcards state
  const [fcIndex, setFcIndex] = useState(0);
  const [fcFlipped, setFcFlipped] = useState(false);

  // Error log inline visual solution viewer
  const [reviewErrorId, setReviewErrorId] = useState<string | null>(null);

  const isThai = languageMode === 'TH_ASSIST';
  const langKey: 'th' | 'en' = languageMode === 'TH_ASSIST' ? 'th' : 'en';

  const fullPool = useMemo(() => {
    return includeDynamic ? [...CURATED_QUESTIONS, ...dynamicPool] : CURATED_QUESTIONS;
  }, [includeDynamic, dynamicPool]);

  const adaptivePool = useMemo(() => {
    return sectionFilter === 'ALL'
      ? fullPool
      : fullPool.filter((q) => q.section === sectionFilter);
  }, [fullPool, sectionFilter]);

  // Lock the currently displayed adaptive question so updating ability on Check Answer
  // NEVER replaces the question before the user sees the visual step-by-step explanation!
  const [lockedAdaptiveQ, setLockedAdaptiveQ] = useState<Question | null>(() => {
    const initialPool = [...CURATED_QUESTIONS];
    return pickNextAdaptiveQuestion(initialPool, new Set(), 625) ?? initialPool[0] ?? null;
  });

  const currentAdaptiveQuestion = lockedAdaptiveQ ?? adaptivePool[0] ?? CURATED_QUESTIONS[0];

  const handleAdaptiveSubmit = (q: Question, isCorrect: boolean, timeSec: number) => {
    setAbility((prev) => updateAbilityEstimate(prev, q.difficultyRating, isCorrect));
    onRecordAttempt({
      id: `att-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      questionId: q.id,
      section: q.section,
      format: q.format,
      subtopicId: q.subtopicId,
      difficultyBand: q.difficultyBand,
      difficultyRating: q.difficultyRating,
      isCorrect,
      timeSec,
      timestamp: Date.now()
    });
  };

  const handleNextAdaptive = () => {
    if (!currentAdaptiveQuestion) return;
    const nextUsed = new Set(usedIds);
    nextUsed.add(currentAdaptiveQuestion.id);
    if (nextUsed.size >= adaptivePool.length) {
      // Replenish parametric bank so drills never run out!
      const fresh = generateParametricQuestions(8, sectionFilter);
      setDynamicPool(fresh);
      setUsedIds(new Set());
      const nextPool =
        sectionFilter === 'ALL'
          ? [...CURATED_QUESTIONS, ...fresh]
          : [...CURATED_QUESTIONS, ...fresh].filter((q) => q.section === sectionFilter);
      setLockedAdaptiveQ(pickNextAdaptiveQuestion(nextPool, new Set(), ability) ?? nextPool[0] ?? CURATED_QUESTIONS[0]);
    } else {
      setUsedIds(nextUsed);
      setLockedAdaptiveQ(pickNextAdaptiveQuestion(adaptivePool, nextUsed, ability) ?? adaptivePool[0] ?? CURATED_QUESTIONS[0]);
    }
  };

  const handleSwitchSection = (sec: 'ALL' | SectionId) => {
    setSectionFilter(sec);
    setUsedIds(new Set());
    const nextPool = sec === 'ALL' ? fullPool : fullPool.filter((q) => q.section === sec);
    setLockedAdaptiveQ(pickNextAdaptiveQuestion(nextPool, new Set(), ability) ?? nextPool[0] ?? CURATED_QUESTIONS[0]);
  };

  const handleRefreshDynamic = () => {
    const fresh = generateParametricQuestions(8, sectionFilter);
    setDynamicPool(fresh);
    setUsedIds(new Set());
    const nextPool =
      sectionFilter === 'ALL'
        ? [...CURATED_QUESTIONS, ...fresh]
        : [...CURATED_QUESTIONS, ...fresh].filter((q) => q.section === sectionFilter);
    setLockedAdaptiveQ(pickNextAdaptiveQuestion(nextPool, new Set(), ability) ?? nextPool[0] ?? CURATED_QUESTIONS[0]);
  };

  const buildCustomQuiz = () => {
    const seenIds = new Set(attempts.map((a) => a.questionId));
    const missedIds = new Set(attempts.filter((a) => !a.isCorrect).map((a) => a.questionId));
    const bSet = new Set(bookmarkedIds);

    const filtered = fullPool.filter((q) => {
      if (sectionFilter !== 'ALL' && q.section !== sectionFilter) return false;
      if (diffFilter !== 'ALL' && q.difficultyBand !== diffFilter) return false;
      if (statusFilter === 'UNSEEN' && seenIds.has(q.id)) return false;
      if (statusFilter === 'INCORRECT' && !missedIds.has(q.id)) return false;
      if (statusFilter === 'BOOKMARKED' && !bSet.has(q.id)) return false;
      return true;
    });

    const finalQueue = filtered.length > 0 ? filtered.slice(0, 10) : generateParametricQuestions(5, sectionFilter);
    setActiveQuizQueue(finalQueue);
    setQuizIndex(0);
  };

  const errorAttempts = useMemo(() => {
    return [...attempts]
      .filter((a) => !a.isCorrect || a.timeSec > 150)
      .sort((a, b) => b.timestamp - a.timestamp);
  }, [attempts]);

  const currentCard = FLASHCARDS[fcIndex % FLASHCARDS.length];
  const cardState = sm2States[currentCard.id];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className="page-header">
        <div>
          <h1 className="page-title">{isThai ? 'ศูนย์ฝึกโจทย์ปรับระดับ & ทบทวน' : 'Adaptive Practice & Mastery Studio'}</h1>
          <p className="page-sub">
            {isThai
              ? 'ฝึกโจทย์ครบ 8 รูปแบบ GMAT Focus พร้อมเฉลยแบบเห็นภาพทีละขั้น สร้างควิซเอง และสมุดทบทวนข้อผิด'
              : 'IRT adaptive drills with visual step-by-step solutions, Custom Quiz Builder, Smart Error Log & SM-2 Flashcards.'}
          </p>
        </div>

        <div className="seg-tabs">
          <button type="button" className={`seg-tab ${subTab === 'ADAPTIVE' ? 'active' : ''}`} onClick={() => setSubTab('ADAPTIVE')}>
            <Sparkles size={14} style={{ marginRight: 5, verticalAlign: '-2px' }} />
            {isThai ? 'ฝึกปรับระดับ' : 'Adaptive'}
          </button>
          <button type="button" className={`seg-tab ${subTab === 'CUSTOM' ? 'active' : ''}`} onClick={() => setSubTab('CUSTOM')}>
            <SlidersHorizontal size={14} style={{ marginRight: 5, verticalAlign: '-2px' }} />
            {isThai ? 'สร้างควิซเอง' : 'Custom Quiz'}
          </button>
          <button type="button" className={`seg-tab ${subTab === 'ERRORS' ? 'active' : ''}`} onClick={() => setSubTab('ERRORS')}>
            <AlertTriangle size={14} style={{ marginRight: 5, verticalAlign: '-2px' }} />
            {isThai ? `สมุดข้อผิด (${errorAttempts.length})` : `Error Log (${errorAttempts.length})`}
          </button>
          <button type="button" className={`seg-tab ${subTab === 'FLASHCARDS' ? 'active' : ''}`} onClick={() => setSubTab('FLASHCARDS')}>
            <Layers size={14} style={{ marginRight: 5, verticalAlign: '-2px' }} />
            {isThai ? 'บัตรคำ SM-2' : 'Flashcards'}
          </button>
        </div>
      </div>

      {/* TAB 1: ADAPTIVE DRILL */}
      {subTab === 'ADAPTIVE' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12, padding: '14px 18px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              {(['ALL', 'QR', 'VR', 'DI'] as const).map((sec) => (
                <button
                  key={sec}
                  type="button"
                  className={`btn btn-sm ${sectionFilter === sec ? 'btn-primary' : 'btn-secondary'}`}
                  onClick={() => handleSwitchSection(sec)}
                >
                  {sec === 'ALL' ? (isThai ? 'ทุกพาร์ท' : 'All') : sec}
                </button>
              ))}
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={handleRefreshDynamic}
              >
                <RefreshCw size={14} /> {isThai ? 'สุ่มโจทย์เลข/DI ใหม่' : 'Fresh Dynamic Set'}
              </button>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontSize: 13, color: 'var(--muted)', fontWeight: 600 }}>
                {isThai ? 'ระดับความยากปัจจุบัน:' : 'Live Adaptive Level:'}
              </span>
              <span className="badge badge-coral mono" style={{ fontSize: 13.5 }}>{ability}</span>
            </div>
          </div>

          {currentAdaptiveQuestion && (
            <QuestionRenderer
              question={currentAdaptiveQuestion}
              languageMode={languageMode}
              mode="TUTOR"
              isBookmarked={bookmarkedIds.includes(currentAdaptiveQuestion.id)}
              onToggleBookmark={() => onToggleBookmark(currentAdaptiveQuestion.id)}
              onSubmitAnswer={(ok, sec) => handleAdaptiveSubmit(currentAdaptiveQuestion, ok, sec)}
              onNext={handleNextAdaptive}
              nextLabel={isThai ? 'ข้อถัดไป (ปรับระดับอัตโนมัติ)' : 'Next Adaptive Question'}
            />
          )}
        </div>
      )}

      {/* TAB 2: CUSTOM QUIZ BUILDER */}
      {subTab === 'CUSTOM' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {!activeQuizQueue ? (
            <div className="card-elevated" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <h2 style={{ fontSize: 18, fontWeight: 800 }}>
                {isThai ? 'ตัวสร้างชุดควิซส่วนตัว (เทียบเท่า TTP / Magoosh)' : 'Custom Quiz Builder'}
              </h2>
              <div className="grid-3">
                <div>
                  <label style={{ fontSize: 13, fontWeight: 700, display: 'block', marginBottom: 6 }}>Section</label>
                  <select className="select" value={sectionFilter} onChange={(e) => setSectionFilter(e.target.value as 'ALL' | SectionId)}>
                    <option value="ALL">All Sections (QR + VR + DI)</option>
                    <option value="QR">Quantitative Reasoning (QR)</option>
                    <option value="VR">Verbal Reasoning (VR)</option>
                    <option value="DI">Data Insights (DI)</option>
                  </select>
                </div>

                <div>
                  <label style={{ fontSize: 13, fontWeight: 700, display: 'block', marginBottom: 6 }}>Difficulty Band</label>
                  <select className="select" value={diffFilter} onChange={(e) => setDiffFilter(e.target.value as 'ALL' | DifficultyBand)}>
                    <option value="ALL">All Levels (505–755+)</option>
                    <option value="505-555">505–555 (Foundation)</option>
                    <option value="555-605">555–605 (Medium)</option>
                    <option value="605-655">605–655 (Hard)</option>
                    <option value="655-705+">655–705+ (Elite 700+)</option>
                  </select>
                </div>

                <div>
                  <label style={{ fontSize: 13, fontWeight: 700, display: 'block', marginBottom: 6 }}>Question Status</label>
                  <select className="select" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value as 'ALL' | 'UNSEEN' | 'INCORRECT' | 'BOOKMARKED')}>
                    <option value="ALL">All Questions</option>
                    <option value="UNSEEN">Unseen Only</option>
                    <option value="INCORRECT">Previously Incorrect</option>
                    <option value="BOOKMARKED">Bookmarked Only</option>
                  </select>
                </div>
              </div>

              <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, fontWeight: 600 }}>
                <input type="checkbox" checked={includeDynamic} onChange={(e) => setIncludeDynamic(e.target.checked)} />
                {isThai ? 'รวมคลังโจทย์สุ่มเลข/DI ไม่ซ้ำ (Parametric 4,000+ Engine)' : 'Include Layer-2 Parametric Quant/DI Bank (unlimited unique drills)'}
              </label>

              <div>
                <button type="button" className="btn btn-primary" onClick={buildCustomQuiz}>
                  {isThai ? 'เริ่มทำควิซชุดนี้' : 'Launch Custom Quiz'} →
                </button>
              </div>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span className="badge badge-teal">
                  Custom Quiz: Question {quizIndex + 1} / {activeQuizQueue.length}
                </span>
                <button type="button" className="btn btn-secondary btn-sm" onClick={() => setActiveQuizQueue(null)}>
                  Exit Quiz
                </button>
              </div>
              <QuestionRenderer
                question={activeQuizQueue[quizIndex]}
                languageMode={languageMode}
                mode="TUTOR"
                isBookmarked={bookmarkedIds.includes(activeQuizQueue[quizIndex].id)}
                onToggleBookmark={() => onToggleBookmark(activeQuizQueue[quizIndex].id)}
                onSubmitAnswer={(ok, sec) => handleAdaptiveSubmit(activeQuizQueue[quizIndex], ok, sec)}
                onNext={() => {
                  if (quizIndex + 1 < activeQuizQueue.length) setQuizIndex((i) => i + 1);
                  else setActiveQuizQueue(null);
                }}
                nextLabel={quizIndex + 1 < activeQuizQueue.length ? 'Next Question' : 'Finish Quiz'}
              />
            </div>
          )}
        </div>
      )}

      {/* TAB 3: SMART ERROR LOG */}
      {subTab === 'ERRORS' && (
        <div className="card-elevated" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
            <div>
              <h2 style={{ fontSize: 18, fontWeight: 800 }}>
                {isThai ? 'สมุดจดข้อผิดอัจฉริยะ (Smart Error Log)' : 'Smart Error & Slow-Pacing Log'}
              </h2>
              <p style={{ fontSize: 13.5, color: 'var(--muted)' }}>
                {isThai ? 'บันทึกอัตโนมัติทุกข้อที่ตอบผิดหรือใช้เวลาเกิน 2:30 นาที เพื่อระบุสาเหตุและกลับมาซ่อมจุดอ่อน' : 'Every incorrect or slow (>2:30) attempt is captured automatically. Tag root causes to eliminate recurring leaks.'}
              </p>
            </div>
          </div>

          {errorAttempts.length === 0 ? (
            <div style={{ padding: 28, textAlign: 'center', color: 'var(--muted)', background: 'var(--surface-2)', borderRadius: 12 }}>
              {isThai ? 'ยังไม่มีข้อผิดในสมุดบันทึก — ลองฝึกโจทย์ในแท็บ "ฝึกปรับระดับ" ก่อนได้เลยครับ!' : 'No errors logged yet. Complete a few practice questions to build your diagnostic error log.'}
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {errorAttempts.map((att) => {
                const matchedQ = fullPool.find((q) => q.id === att.questionId) || CURATED_QUESTIONS.find((q) => q.subtopicId === att.subtopicId);
                const isOpen = reviewErrorId === att.id;
                return (
                  <div
                    key={att.id}
                    style={{
                      padding: 14,
                      borderRadius: 12,
                      background: 'var(--surface-2)',
                      border: `1px solid ${isOpen ? 'var(--teal)' : 'var(--border)'}`,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 12
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        flexWrap: 'wrap',
                        gap: 10
                      }}
                    >
                      <div>
                        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 4 }}>
                          <span className="badge badge-teal">{att.section}</span>
                          <span className="badge badge-blue">{att.format}</span>
                          <span className={`badge ${att.isCorrect ? 'badge-amber' : 'badge-danger'}`}>
                            {att.isCorrect ? `Slow (${att.timeSec}s)` : `Wrong (${att.timeSec}s)`}
                          </span>
                          <span className="badge badge-muted">{att.difficultyBand}</span>
                        </div>
                        <div style={{ fontSize: 13.8, fontWeight: 700 }}>
                          {matchedQ ? matchedQ.subtopicName : att.subtopicId}
                        </div>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                        {matchedQ && (
                          <button
                            type="button"
                            className={`btn btn-sm ${isOpen ? 'btn-primary' : 'btn-secondary'}`}
                            onClick={() => setReviewErrorId(isOpen ? null : att.id)}
                          >
                            {isOpen
                              ? isThai ? 'ซ่อนเฉลย' : 'Hide Solution'
                              : isThai ? 'ดูเฉลยและวิธีคิดแบบเห็นภาพ' : 'View Visual Solution'}
                          </button>
                        )}
                        <select
                          className="select"
                          style={{ width: 'auto', padding: '6px 10px', fontSize: 13 }}
                          value={att.rootCause ?? ''}
                          onChange={(e) => onUpdateErrorCause(att.id, e.target.value as ErrorRootCause)}
                        >
                          <option value="" disabled>{isThai ? 'ระบุสาเหตุที่พลาด...' : 'Tag root cause...'}</option>
                          {(Object.keys(ROOT_CAUSE_LABELS) as ErrorRootCause[]).map((rc) => (
                            <option key={rc} value={rc}>{ROOT_CAUSE_LABELS[rc][langKey]}</option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {isOpen && matchedQ && (
                      <div style={{ borderTop: '1px solid var(--border)', paddingTop: 12 }}>
                        <QuestionRenderer
                          question={matchedQ}
                          languageMode={languageMode}
                          mode="TUTOR"
                          isBookmarked={bookmarkedIds.includes(matchedQ.id)}
                          onToggleBookmark={() => onToggleBookmark(matchedQ.id)}
                          onSubmitAnswer={() => {}}
                          initialSubmitted
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* TAB 4: SM-2 VOICE FLASHCARDS */}
      {subTab === 'FLASHCARDS' && (
        <div className="card-elevated" style={{ maxWidth: 720, width: '100%', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
            <div style={{ display: 'flex', gap: 8 }}>
              <span className="badge badge-teal">{currentCard.section}</span>
              <span className="badge badge-blue">{currentCard.tag}</span>
              <span className="badge badge-muted">Card {(fcIndex % FLASHCARDS.length) + 1} / {FLASHCARDS.length}</span>
            </div>
            <VoiceButton
              text={
                fcFlipped
                  ? `${currentCard.back[langKey]}. ${currentCard.shortcut[langKey]}`
                  : currentCard.front[langKey]
              }
              lang={langKey}
              label={isThai ? 'ฟังบัตรคำ (ElevenLabs)' : 'Voice Flashcard'}
            />
          </div>

          <div
            onClick={() => setFcFlipped((f) => !f)}
            style={{
              minHeight: 210,
              padding: 24,
              borderRadius: 16,
              background: fcFlipped ? 'var(--teal-soft)' : 'var(--surface-2)',
              border: '1.5px solid var(--border-strong)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: 12,
              cursor: 'pointer'
            }}
          >
            <span style={{ fontSize: 12, fontWeight: 800, textTransform: 'uppercase', color: 'var(--muted)' }}>
              {fcFlipped ? (isThai ? 'คำตอบ & ทางลัด' : 'Answer & Shortcut') : (isThai ? 'คำถาม (แตะเพื่อพลิกดูเฉลย)' : 'Prompt (Tap to reveal)')}
            </span>
            <div style={{ fontSize: 18, fontWeight: 700, lineHeight: 1.5 }}>
              {fcFlipped ? currentCard.back[langKey] : currentCard.front[langKey]}
            </div>
            {fcFlipped && (
              <div style={{ fontSize: 14, color: 'var(--teal-ink)', fontWeight: 600, display: 'flex', alignItems: 'flex-start', gap: 6 }}>
                <Zap size={15} style={{ flexShrink: 0, marginTop: 3 }} />
                <span>{currentCard.shortcut[langKey]}</span>
              </div>
            )}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => setFcFlipped((f) => !f)}>
              <RotateCcw size={14} /> {fcFlipped ? 'Show Front' : 'Flip Card'}
            </button>

            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {([
                { q: 1 as const, label: 'Again (1d)', cls: 'btn-secondary' },
                { q: 3 as const, label: 'Hard', cls: 'btn-secondary' },
                { q: 4 as const, label: 'Good', cls: 'btn-primary' },
                { q: 5 as const, label: 'Easy', cls: 'btn-navy' }
              ]).map((btn) => (
                <button
                  key={btn.q}
                  type="button"
                  className={`btn btn-sm ${btn.cls}`}
                  onClick={() => {
                    onReviewFlashcard(currentCard.id, btn.q);
                    setFcFlipped(false);
                    setFcIndex((i) => i + 1);
                  }}
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>

          {cardState && (
            <div style={{ fontSize: 12.5, color: 'var(--muted)', textAlign: 'right' }}>
              SM-2 Interval: {cardState.intervalDays} day(s) • Ease: {cardState.easeFactor}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
