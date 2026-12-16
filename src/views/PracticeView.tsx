import React, { useMemo, useState } from 'react';
import {
  Archive, ArchiveRestore, History,
  Layers,
  RefreshCw,
  SlidersHorizontal,
  Sparkles,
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
import { CURRICULUM_LESSONS } from '../data/curriculum';
import { generateParametricQuestions, legacyPrompt } from '../data/parametricGenerator';
import { missionQuestion, skills } from '../data/missions';
import { FLASHCARDS } from '../data/flashcards';
import { QuestionRenderer } from '../components/QuestionRenderer';
import { VoiceButton } from '../components/VoiceButton';
import { pickNextAdaptiveQuestion, updateAbilityEstimate } from '../utils/catEngine';

export type PracticeTab = 'ADAPTIVE' | 'CUSTOM' | 'ERRORS' | 'FLASHCARDS';
interface PracticeViewProps {
  subTab: PracticeTab;
  setSubTab: (tab: PracticeTab) => void;
  languageMode: LanguageMode;
  attempts: AttemptRecord[];
  bookmarkedIds: string[];
  sm2States: Record<string, SM2State>;
  initialSection?: 'ALL' | SectionId;
  onRecordAttempt: (attempt: AttemptRecord) => void;
  onArchive: (id: string, archived: boolean) => void;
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
  subTab, setSubTab,
  onRecordAttempt,
  onArchive,
  onUpdateErrorCause,
  onToggleBookmark,
  onReviewFlashcard
}) => {
  const [sectionFilter, setSectionFilter] = useState<'ALL' | SectionId>(initialSection);
  const [diffFilter, setDiffFilter] = useState<'ALL' | DifficultyBand>('ALL');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'UNSEEN' | 'INCORRECT' | 'BOOKMARKED'>('ALL');
  const [includeDynamic, setIncludeDynamic] = useState(true);

  const [dynamicPool, setDynamicPool] = useState<Question[]>(() => generateParametricQuestions(8, 'ALL'));
  const [ability, setAbility] = useState<number>(645);
  const [usedIds, setUsedIds] = useState<Set<string>>(new Set());
  const [activeQuizQueue, setActiveQuizQueue] = useState<Question[] | null>(null);
  const [quizIndex, setQuizIndex] = useState(0);

  const [revealedCard, setRevealedCard] = useState<string | null>(null);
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
    const initialPool = CURATED_QUESTIONS.filter(q => initialSection === 'ALL' || q.section === initialSection);
    return pickNextAdaptiveQuestion(initialPool, new Set(), 625) ?? initialPool[0] ?? null;
  });

  const currentAdaptiveQuestion = lockedAdaptiveQ ?? adaptivePool[0] ?? CURATED_QUESTIONS[0];

  const handleAdaptiveSubmit = (q: Question, isCorrect: boolean, timeSec: number, answerText: string, usedHint: boolean) => {
    setAbility((prev) => updateAbilityEstimate(prev, q.difficultyRating, isCorrect));
    onRecordAttempt({
      id: `att-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      questionId: q.id, answerText, usedHint,
      contentKey: q.isParametric ? [q.stem, ...q.statements ?? []].join(' ') : undefined,
      reviewQuestion: q.isParametric && (!isCorrect || usedHint || timeSec > 150) ? q : undefined,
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

  const [archive, setArchive] = useState(false);
  const reviews = useMemo(() => {
    return [...attempts]
      .filter((a) => !a.isCorrect || a.usedHint || a.timeSec > 150)
      .sort((a, b) => b.timestamp - a.timestamp);
  }, [attempts]);

  const archivedCount = reviews.filter(a=>a.archived).length;
  const errorAttempts = reviews.filter(a => !!a.archived === archive);
  const reviewing = subTab === 'ERRORS' || subTab === 'FLASHCARDS';
  const due = (id: string) => sm2States[id]?.nextReviewTs ?? Infinity;
  const [now, setNow] = useState(() => Date.now());
  React.useEffect(() => {
    if (!reviewing) return;
    const timer = window.setInterval(() => setNow(Date.now()), 60000);
    return () => window.clearInterval(timer);
  }, [reviewing]);
  const queue = FLASHCARDS.filter(card => !sm2States[card.id] || due(card.id) <= now)
    .sort((a, b) => due(a.id) - due(b.id));
  const currentCard = queue[0];
  const revealed = currentCard && revealedCard === currentCard.id;
  const nextReview = new Date(Math.min(...FLASHCARDS.map(card => due(card.id))));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className="page-header">
        <div>
          <h1 className="page-title">{({
            ADAPTIVE: isThai ? 'ฝึกโจทย์' : 'Practice', CUSTOM: isThai ? 'สร้างควิซ' : 'Custom quiz',
            ERRORS: isThai ? 'ทบทวน' : 'Review', FLASHCARDS: isThai ? 'ทบทวน' : 'Review'
          })[subTab]}</h1>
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
          <button type="button" className={`seg-tab ${reviewing ? 'active' : ''}`} onClick={() => setSubTab('ERRORS')}>
            <History size={14} style={{ marginRight: 5, verticalAlign: '-2px' }} />
            {isThai ? 'ทบทวน' : 'Review'}
          </button>
        </div>
      </div>

      {reviewing && (
        <div className="review-switch">
          <button aria-pressed={subTab === 'ERRORS' && !archive} onClick={() => {setArchive(false);setSubTab('ERRORS')}}>
            <History size={18}/>{isThai ? 'ทบทวนข้อผิด' : 'Review mistakes'} <span>{reviews.length-archivedCount}</span>
          </button>
          <button aria-pressed={subTab==='ERRORS' && archive} onClick={()=>{setArchive(true);setSubTab('ERRORS')}}>
            <Archive size={18}/>{isThai?'เก็บถาวร':'Archived'} <span>{archivedCount}</span>
          </button>
          <button aria-pressed={subTab === 'FLASHCARDS'} onClick={() => setSubTab('FLASHCARDS')}>
            <Layers size={18}/>{isThai ? 'ฝึกจำ' : 'Quick recall'} <span>{queue.length}</span>
          </button>
        </div>
      )}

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
              onSubmitAnswer={(ok, sec, answer, hint) => handleAdaptiveSubmit(currentAdaptiveQuestion, ok, sec, answer, hint)}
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
                onSubmitAnswer={(ok, sec, answer, hint) => handleAdaptiveSubmit(activeQuizQueue[quizIndex], ok, sec, answer, hint)}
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
                {archive ? (isThai?'รายการที่เก็บถาวร':'Archived questions') : isThai ? 'ข้อที่ควรทบทวน' : 'Worth another look'}
              </h2>
              <p style={{ fontSize: 13.5, color: 'var(--muted)' }}>
                {archive ? (isThai?'กู้คืนได้ทุกเมื่อ สถิติและ XP ยังอยู่ครบ':'Restore any question here. Archiving keeps your statistics and XP intact.') : isThai ? 'บันทึกข้อที่ตอบผิด ใช้คำใบ้ หรือใช้เวลาเกิน 2:30 นาที เพื่อระบุสาเหตุและกลับมาซ่อมจุดอ่อน' : 'Review missed questions, guided answers and attempts over 2½ minutes. Mark what slowed you down to spot patterns.'}
              </p>
            </div>
          </div>

          {!archive && attempts.some(a => !a.archived && a.questionId.startsWith('mission-')) &&
            <details className="mission-history">
              <summary>{isThai ? 'คำตอบภารกิจล่าสุด' : 'Recent mission answers'}</summary>
              {attempts.filter(a => !a.archived && a.questionId.startsWith('mission-')).slice(0,6).map(a => {
                const q = missionQuestion(a.section, Number(a.questionId.split('-')[2]));
                return <div key={a.id}>
                  <b>{q.prompt}</b>
                  <p>{isThai ? 'คำตอบของคุณ' : 'Your answer'} · {a.answerText} {a.isCorrect ? '✓' : '✗'}</p>
                  <p>{isThai ? 'คำตอบที่ถูก' : 'Correct answer'} · {q.choices[q.answer]}</p>
                  <p>{q.explanation[isThai ? 1 : 0]}</p>
                </div>;
              })}
            </details>}
          {errorAttempts.length === 0 ? (
            <div style={{ padding: 28, textAlign: 'center', color: 'var(--muted)', background: 'var(--surface-2)', borderRadius: 12 }}>
              <p>{archive ? (isThai?'ยังไม่มีรายการ':'No archived questions yet.') : isThai ? 'ยังไม่มีข้อที่ต้องทบทวน' : 'You have no questions to review yet.'}</p>
              <button className="btn btn-primary" style={{marginTop: 16}} onClick={() => setSubTab('ADAPTIVE')}>
                {isThai ? 'ฝึกโจทย์' : 'Practice questions'}
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {errorAttempts.map((att) => {
                const matchedQ = att.reviewQuestion ?? CURATED_QUESTIONS.find((q) => q.id === att.questionId)
                  ?? dynamicPool.find(q => q.id === att.questionId);
                const mission = att.questionId.startsWith('mission-') ? missionQuestion(att.section, Number(att.questionId.split('-')[2])) : null;
                const old = matchedQ ? undefined : legacyPrompt(att.questionId);
                const prompt = mission?.prompt ?? matchedQ?.stem ?? old?.stem ?? att.contentKey;
                const lesson = CURRICULUM_LESSONS.find(l=>l.id===att.subtopicId);
                const selected = att.answerText && /^[A-E]$/.test(att.answerText) ? matchedQ?.choices?.[att.answerText.charCodeAt(0)-65] : null;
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
                            {att.isCorrect ? att.usedHint ? (isThai ? 'ใช้คำใบ้' : 'Guided') : isThai ? 'ใช้เวลานาน' : 'Over time' : isThai ? 'ตอบผิด' : 'Missed'} · {att.timeSec}s
                          </span>
                          <span className="badge badge-muted">{att.difficultyBand}</span>
                        </div>
                        <div style={{ fontSize: 13.8, fontWeight: 700 }}>
                          {mission ? skills[att.section].name[isThai ? 1 : 0] : matchedQ?.subtopicName ?? old?.name ?? lesson?.title[langKey] ?? att.format}
                        </div>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                        <button type="button" className="btn btn-sm btn-secondary" onClick={()=>{setReviewErrorId(null);onArchive(att.id,!archive)}}>
                          {archive ? <ArchiveRestore size={16}/> : <Archive size={16}/>}
                          {archive ? isThai?'กู้คืน':'Restore' : isThai?'เก็บถาวร':'Archive'}
                        </button>
                          <button
                            type="button"
                            className={`btn btn-sm ${isOpen ? 'btn-primary' : 'btn-secondary'}`}
                            aria-expanded={isOpen}
                            onClick={() => setReviewErrorId(isOpen ? null : att.id)}
                          >
                            {isOpen
                              ? isThai ? 'ซ่อนเฉลย' : 'Hide Solution'
                              : isThai ? 'ดูเฉลย' : 'View solution'}
                          </button>
                        <select
                          className="select"
                          aria-label={isThai?'สาเหตุที่พลาด':'Root cause'}
                          style={{ width: 'auto', maxWidth:'100%', padding: '6px 10px', fontSize: 13 }}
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

                    <small>{new Date(att.timestamp).toLocaleString(isThai?'th-TH':'en-US',{dateStyle:'medium',timeStyle:'short'})}</small>
                    {(!isOpen || (!mission && !matchedQ)) && <p className={isOpen?'review-full':'review-preview'}>{prompt || (isThai?'ไม่ได้บันทึกโจทย์เดิมไว้':'The original question was not saved.')}</p>}
                    {isOpen && old && <div className="mission-note"><b>{isThai?'คำตอบที่ถูก':'Correct answer'} · {old.correct}</b>
                      <p>{old.explanation[langKey]}</p><small>{isThai?'กู้โจทย์จากรหัสเดิม ไม่ได้บันทึกลำดับตัวเลือก':'Recovered from the saved ID. Original choice order unavailable.'}</small></div>}
                    {isOpen && att.answerText && <p>{isThai ? 'คำตอบของคุณ' : 'Your answer'} · {att.answerText}{selected && ' · '+selected}</p>}
                    {isOpen && mission && <div className="mission-note">
                      <strong style={{ whiteSpace: 'pre-line' }}>{mission.prompt}</strong>
                      <ol type="A" style={{paddingLeft:24}}>{mission.choices.map(c=><li key={c}>{c}</li>)}</ol>
                      <b>{isThai ? 'คำตอบที่ถูก' : 'Correct answer'} · {mission.choices[mission.answer]}</b>
                      {mission.formula}<p>{mission.explanation[isThai ? 1 : 0]}</p>
                    </div>}
                    {isOpen && matchedQ && (
                      <div style={{ borderTop: '1px solid var(--border)', paddingTop: 12 }}>
                        <QuestionRenderer
                          question={matchedQ}
                          languageMode={languageMode}
                          mode="TUTOR"
                          isBookmarked={bookmarkedIds.includes(matchedQ.id)}
                          onToggleBookmark={() => onToggleBookmark(matchedQ.id)}
                          onSubmitAnswer={() => {}}
                          reviewSeconds={att.timeSec} reviewChoice={att.answerText}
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

      {subTab === 'FLASHCARDS' && (
        <section className="card-elevated recall" aria-live="polite">
          {currentCard ? <>
            <div className="panel-title">
              <span className="badge badge-teal">{currentCard.section} · {currentCard.tag}</span>
              <small>{isThai ? `เหลือ ${queue.length} ใบ` : `${queue.length} left today`}</small>
            </div>
            <h2>{currentCard.front[langKey]}</h2>
            {revealed && <div className="recall-answer">
              <p>{currentCard.back[langKey]}</p>
              <strong><Zap size={16}/> {currentCard.shortcut[langKey]}</strong>
            </div>}
            <div className="recall-actions">
              {!revealed && <button className="btn btn-primary" onClick={() => setRevealedCard(currentCard.id)}>
                {isThai ? 'ดูคำตอบ' : 'Reveal answer'}
              </button>}
              <VoiceButton lang={langKey}
                text={revealed ? `${currentCard.back[langKey]}. ${currentCard.shortcut[langKey]}` : currentCard.front[langKey]}
                label={revealed ? (isThai ? 'ฟังคำตอบ' : 'Play answer') : (isThai ? 'ฟังคำถาม' : 'Play question')}/>
            </div>
            {revealed && <>
              <p>{isThai ? 'คุณจำได้ดีแค่ไหน? เลือกเพื่อกำหนดวันทบทวน' : 'How well did you remember? Your rating schedules the next review.'}</p>
              <div className="recall-actions">
                {([1, 3, 4, 5] as const).map((quality, i) => (
                  <button className="btn btn-secondary" key={quality} onClick={() => {
                    onReviewFlashcard(currentCard.id, quality);
                    setRevealedCard(null);
                  }}>{(isThai ? ['ลืม', 'ยาก', 'จำได้', 'ง่าย'] : ['Forgot', 'Hard', 'Good', 'Easy'])[i]}</button>
                ))}
              </div>
            </>}
          </> : <>
            <Layers color="var(--teal)" size={32}/>
            <h2>{isThai ? 'ทบทวนครบแล้ว' : 'All caught up'}</h2>
            <p>{isThai ? 'ทบทวนครั้งถัดไป ' : 'Next review on '}
              {nextReview.toLocaleString(isThai ? 'th-TH' : 'en-US', {dateStyle:'medium', timeStyle:'short'})}
            </p>
            <button className="btn btn-primary" onClick={() => setSubTab('ADAPTIVE')}>
              {isThai ? 'ฝึกโจทย์' : 'Practice questions'}
            </button>
          </>}
        </section>
      )}
    </div>
  );
};
