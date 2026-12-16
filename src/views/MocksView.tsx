import React, { useEffect, useMemo, useState } from 'react';
import {
  BarChart3,
  CheckCircle2,
  Clock,
  Edit3,
  Play,
  Plus,
  ShieldCheck,
  Trophy
} from 'lucide-react';
import type {
  AttemptRecord,
  LanguageMode,
  MockExamResult,
  OfficialMockEntry,
  Question,
  SectionId
} from '../types/gmat';
import { CURATED_QUESTIONS } from '../data/questions';
import { generateParametricQuestions } from '../data/parametricGenerator';
import { QuestionRenderer } from '../components/QuestionRenderer';
import {
  computeFocusTotalScore,
  computeSubtopicStats,
  estimateSectionScore,
  getFocusPercentile
} from '../utils/catEngine';

import { localDay } from '../utils/missions';

interface MocksViewProps {
  showOfficial: boolean;
  languageMode: LanguageMode;
  attempts: AttemptRecord[];
  mockResults: MockExamResult[];
  officialMocks: OfficialMockEntry[];
  bookmarkedIds: string[];
  onToggleBookmark: (id: string) => void;
  onCompleteMock: (res: MockExamResult, newAttempts: AttemptRecord[]) => void;
  onAddOfficialMock: (entry: OfficialMockEntry) => void;
}

const SECTION_ORDERS: SectionId[][] = [
  ['QR', 'VR', 'DI'],
  ['QR', 'DI', 'VR'],
  ['VR', 'QR', 'DI'],
  ['VR', 'DI', 'QR'],
  ['DI', 'QR', 'VR'],
  ['DI', 'VR', 'QR']
];

interface ActiveMockState {
  mockNumber: number;
  sectionOrder: SectionId[];
  sectionIdx: number;
  questionsBySection: Record<SectionId, Question[]>;
  qIdx: number;
  answers: Record<string, { isCorrect: boolean; timeSec: number; summary: string }>;
  editsUsed: Record<SectionId, number>;
  phase: 'TESTING' | 'REVIEW_EDIT' | 'FINISHED';
  sectionSecondsLeft: number;
  editingQuestionId: string | null;
}

export const MocksView: React.FC<MocksViewProps> = ({
  languageMode, showOfficial,
  attempts,
  mockResults,
  officialMocks,
  bookmarkedIds,
  onToggleBookmark,
  onCompleteMock,
  onAddOfficialMock
}) => {
  const [subTab, setSubTab] = useState<'CAT' | 'OFFICIAL' | 'ANALYTICS'>(showOfficial ? 'OFFICIAL' : 'CAT');
  const [selectedOrderIdx, setSelectedOrderIdx] = useState(0);
  const [activeMock, setActiveMock] = useState<ActiveMockState | null>(null);

  // Official mba.com mock form
  const [offExamNum, setOffExamNum] = useState(1);
  const [reported, setReported] = useState('');
  const [examDate, setExamDate] = useState(localDay());
  const [offQR, setOffQR] = useState('');
  const [offVR, setOffVR] = useState('');
  const [offDI, setOffDI] = useState('');
  const [offNotes, setOffNotes] = useState('');

  const isThai = languageMode === 'TH_ASSIST';

  const running = !!activeMock && activeMock.phase !== 'FINISHED';
  useEffect(() => {
    if (!running) return;
    const t = window.setInterval(() => {
      setActiveMock((prev) => {
        if (!prev || prev.phase === 'FINISHED') return prev;
        return { ...prev, sectionSecondsLeft: Math.max(0, prev.sectionSecondsLeft - 1) };
      });
    }, 1000);
    return () => window.clearInterval(t);
  }, [running, activeMock?.sectionIdx]);

  const startMiniMock = (mockNumber: number) => {
    const qrQ = [
      ...CURATED_QUESTIONS.filter((q) => q.section === 'QR'),
      ...generateParametricQuestions(2, 'QR')
    ].slice(0, 5);
    const vrQ = CURATED_QUESTIONS.filter((q) => q.section === 'VR').slice(0, 3);
    const diQ = [
      ...CURATED_QUESTIONS.filter((q) => q.section === 'DI'),
      ...generateParametricQuestions(1, 'DI')
    ].slice(0, 5);

    setActiveMock({
      mockNumber,
      sectionOrder: SECTION_ORDERS[selectedOrderIdx],
      sectionIdx: 0,
      questionsBySection: { QR: qrQ, VR: vrQ, DI: diQ },
      qIdx: 0,
      answers: {},
      editsUsed: { QR: 0, VR: 0, DI: 0 },
      phase: 'TESTING',
      sectionSecondsLeft: 10 * 60,
      editingQuestionId: null
    });
  };

  const finishMockExam = (mock: ActiveMockState) => {
    const newAttempts: AttemptRecord[] = [];
    const allQs = [
      ...mock.questionsBySection.QR,
      ...mock.questionsBySection.VR,
      ...mock.questionsBySection.DI
    ];
    for (const q of allQs) {
      const ans = mock.answers[q.id];
      if (!ans) continue;
      newAttempts.push({
        id: `mock-${mock.mockNumber}-${q.id}-${Date.now()}`,
        questionId: q.id, answerText: ans.summary,
        contentKey: q.isParametric ? [q.stem, ...q.statements ?? []].join(' ') : undefined,
        reviewQuestion: q.isParametric && (!ans.isCorrect || ans.timeSec > 150) ? q : undefined,
        section: q.section,
        format: q.format,
        subtopicId: q.subtopicId,
        difficultyBand: q.difficultyBand,
        difficultyRating: q.difficultyRating,
        isCorrect: ans.isCorrect,
        timeSec: ans.timeSec,
        timestamp: Date.now()
      });
    }

    const qrScore = estimateSectionScore(newAttempts, 'QR');
    const vrScore = estimateSectionScore(newAttempts, 'VR');
    const diScore = estimateSectionScore(newAttempts, 'DI');
    const totalScore = computeFocusTotalScore(qrScore, vrScore, diScore);
    const result: MockExamResult = {
      xp: mockResults.some(r => r.mockNumber === mock.mockNumber) ? 0 : 120,
      id: `mockres-${Date.now()}`,
      mockNumber: mock.mockNumber,
      dateTs: Date.now(),
      sectionOrder: mock.sectionOrder,
      qrScore,
      vrScore,
      diScore,
      totalScore,
      percentile: getFocusPercentile(totalScore),
      editsUsed: mock.editsUsed,
      totalTimeSec: newAttempts.reduce((s, a) => s + a.timeSec, 0),
      questionCount: newAttempts.length,
      correctCount: newAttempts.filter((a) => a.isCorrect).length
    };
    onCompleteMock(result, newAttempts);
    setActiveMock({ ...mock, phase: 'FINISHED' });
  };

  const subtopicStats = useMemo(() => computeSubtopicStats(attempts), [attempts]);

  const formatClock = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  // Active mini mock
  if (activeMock) {
    const currentSection = activeMock.sectionOrder[activeMock.sectionIdx];
    const secQuestions = activeMock.questionsBySection[currentSection];

    if (activeMock.phase === 'FINISHED') {
      const latest = mockResults[0];
      return (
        <div className="card-elevated" style={{ maxWidth: 680, margin: '0 auto', textAlign: 'center', display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Trophy size={42} color="var(--teal)" style={{ margin: '0 auto' }} />
          <h2 style={{ fontSize: 24, fontWeight: 800 }}>
            Mini mock #{activeMock.mockNumber} Complete!
          </h2>
          {latest && <>
            <strong style={{ fontSize: 38, color: 'var(--teal)' }}>{latest.correctCount} / {latest.questionCount}</strong>
            <p>{isThai ? 'จำนวนข้อถูกในการสอบสั้น คะแนนสอบฝึกทางการบันทึกแยกกัน' : 'Questions correct. Log your official practice score separately.'}</p>
            <div className="grid-3">{activeMock.sectionOrder.map(key => {
              const questions = activeMock.questionsBySection[key];
              return <div key={key} className="card"><strong>{key}</strong>
                <div>{questions.filter(q => activeMock.answers[q.id]?.isCorrect).length} / {questions.length}</div>
              </div>;
            })}</div>
          </>}
          <button type="button" className="btn btn-primary" style={{ alignSelf: 'center' }} onClick={() => setActiveMock(null)}>
            Back to Mock Center
          </button>
        </div>
      );
    }

    if (activeMock.phase === 'REVIEW_EDIT') {
      const editsLeft = 3 - activeMock.editsUsed[currentSection];
      const editingQ = activeMock.editingQuestionId
        ? secQuestions.find((q) => q.id === activeMock.editingQuestionId) ?? null
        : null;

      return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
            <div>
              <strong style={{ fontSize: 17 }}>
                Section {currentSection} — Question Review &amp; Edit
              </strong>
              <p style={{ fontSize: 13.5, color: 'var(--muted)' }}>
                Official GMAT Focus Rule: You may edit up to <strong>3 answers</strong> per section. Edits remaining: <strong style={{ color: 'var(--teal)' }}>{editsLeft}</strong>
              </p>
            </div>
            <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
              <span className="timer-pill"><Clock size={14} /> {activeMock.sectionSecondsLeft ? formatClock(activeMock.sectionSecondsLeft) : (isThai ? 'เกินเวลาเป้าหมาย' : 'Over target')}</span>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  if (activeMock.sectionIdx + 1 < activeMock.sectionOrder.length) {
                    setActiveMock({
                      ...activeMock,
                      sectionIdx: activeMock.sectionIdx + 1,
                      qIdx: 0,
                      phase: 'TESTING',
                      sectionSecondsLeft: 10 * 60,
                      editingQuestionId: null
                    });
                  } else {
                    finishMockExam(activeMock);
                  }
                }}
              >
                {activeMock.sectionIdx + 1 < activeMock.sectionOrder.length ? 'End Section & Continue →' : 'Submit Mock Exam →'}
              </button>
            </div>
          </div>

          {editingQ ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                style={{ alignSelf: 'flex-start' }}
                onClick={() => setActiveMock({ ...activeMock, editingQuestionId: null })}
              >
                ← Back to Review Grid
              </button>
              <QuestionRenderer
                question={editingQ}
                languageMode="EN_EXAM"
                mode="EXAM"
                isBookmarked={bookmarkedIds.includes(editingQ.id)}
                onToggleBookmark={() => onToggleBookmark(editingQ.id)}
                onSubmitAnswer={(ok, sec, summary) => {
                  setActiveMock((prev) => {
                    if (!prev) return prev;
                    return {
                      ...prev,
                      answers: { ...prev.answers, [editingQ.id]: { isCorrect: ok, timeSec: sec, summary } },
                      editsUsed: { ...prev.editsUsed, [currentSection]: prev.editsUsed[currentSection] + 1 },
                      editingQuestionId: null
                    };
                  });
                }}
              />
            </div>
          ) : (
            <div className="grid-2">
              {secQuestions.map((q, idx) => {
                const ans = activeMock.answers[q.id];
                const flagged = bookmarkedIds.includes(q.id);
                return (
                  <div key={q.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
                    <div>
                      <div style={{ display: 'flex', gap: 6, marginBottom: 4 }}>
                        <span className="badge badge-teal">Q{idx + 1}</span>
                        <span className="badge badge-blue">{q.format}</span>
                        {flagged && <span className="badge badge-amber">Bookmarked</span>}
                      </div>
                      <div style={{ fontSize: 13.5, color: 'var(--muted)' }}>
                        Answer: <strong>{ans?.summary ?? '—'}</strong> • {ans?.timeSec ?? 0}s
                      </div>
                    </div>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      disabled={editsLeft <= 0}
                      onClick={() => setActiveMock({ ...activeMock, editingQuestionId: q.id })}
                    >
                      <Edit3 size={14} /> Edit
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      );
    }

    const currentQ = secQuestions[activeMock.qIdx];
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, padding: '12px 16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <span className="badge badge-teal">Mini mock #{activeMock.mockNumber}</span>
            <strong>Section {activeMock.sectionIdx + 1}/3: {currentSection}</strong>
            <span className="badge badge-muted">Q {activeMock.qIdx + 1} / {secQuestions.length}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span className="timer-pill"><Clock size={14} /> {activeMock.sectionSecondsLeft ? formatClock(activeMock.sectionSecondsLeft) : (isThai ? 'เกินเวลาเป้าหมาย' : 'Over target')}</span>
            <button type="button" className="btn btn-ghost btn-sm" onClick={() => setActiveMock(null)}>Exit</button>
          </div>
        </div>

        <QuestionRenderer
          question={currentQ}
          languageMode="EN_EXAM"
          mode="EXAM"
          isBookmarked={bookmarkedIds.includes(currentQ.id)}
          onToggleBookmark={() => onToggleBookmark(currentQ.id)}
          onSubmitAnswer={(ok, sec, summary) => {
            setActiveMock((prev) => {
              if (!prev) return prev;
              const nextAnswers = { ...prev.answers, [currentQ.id]: { isCorrect: ok, timeSec: sec, summary } };
              if (prev.qIdx + 1 < secQuestions.length) {
                return { ...prev, answers: nextAnswers, qIdx: prev.qIdx + 1 };
              }
              return { ...prev, answers: nextAnswers, phase: 'REVIEW_EDIT' };
            });
          }}
        />
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className="page-header">
        <div>
          <h1 className="page-title">{isThai ? 'สอบจำลอง' : 'Mock exams'}</h1>
          <p className="page-sub">{isThai ? 'ฝึกจับเวลาและตรวจสอบผลสอบแต่ละพาร์ท' : 'Practice under timed conditions and review your results by section.'}</p>
        </div>

        <div className="seg-tabs">
          <button type="button" className={`seg-tab ${subTab === 'CAT' ? 'active' : ''}`} onClick={() => setSubTab('CAT')}>
            {isThai ? 'สอบสั้น' : 'Mini mocks'}
          </button>
          <button type="button" className={`seg-tab ${subTab === 'OFFICIAL' ? 'active' : ''}`} onClick={() => setSubTab('OFFICIAL')}>
            {isThai ? 'บันทึก mba.com 1–6' : 'mba.com 1–6 Log'}
          </button>
          <button type="button" className={`seg-tab ${subTab === 'ANALYTICS' ? 'active' : ''}`} onClick={() => setSubTab('ANALYTICS')}>
            <BarChart3 size={14} style={{ marginRight: 5, verticalAlign: '-2px' }} />
            {isThai ? 'กราฟจุดอ่อน' : 'Analytics'}
          </button>
        </div>
      </div>

      {/* SUB-TAB 1: MINI MOCKS */}
      {subTab === 'CAT' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card">
            <strong style={{ display: 'block', fontSize: 15, marginBottom: 8 }}>
              {isThai ? 'เลือกลำดับพาร์ทสอบ GMAT Focus (เลือกได้ 6 แบบเหมือนวันสอบจริง)' : 'Choose your section order'}
            </strong>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {SECTION_ORDERS.map((order, idx) => (
                <button
                  key={order.join('-')}
                  type="button"
                  className={`btn btn-sm ${selectedOrderIdx === idx ? 'btn-primary' : 'btn-secondary'}`}
                  onClick={() => setSelectedOrderIdx(idx)}
                >
                  {order.join(' → ')}
                </button>
              ))}
            </div>
          </div>

          <p className="page-sub">{isThai ? 'บันทึกได้หกชุด ชุดละ 13 ข้อจากคลังเดียวกัน อาจพบข้อซ้ำ' : 'Six practice slots with 13 questions each. Questions can repeat across slots.'}</p>
          <div className="grid-3">
            {[1, 2, 3, 4, 5, 6].map((num) => {
              const prev = mockResults.find((m) => m.mockNumber === num);
              return (
                <div key={num} className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 12 }}>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                      <span className="badge badge-teal">Mini mock #{num}</span>
                      {prev && <span className="badge badge-success"><CheckCircle2 size={12} /> {prev.correctCount}/{prev.questionCount}</span>}
                    </div>
                    <strong style={{ fontSize: 16, display: 'block' }}>
                      {num === 1 ? (isThai ? 'วัดระดับเบื้องต้น' : 'Quick diagnostic') : (isThai ? 'ฝึกจับเวลา' : 'Timed practice')}
                    </strong>
                    <p style={{ fontSize: 13, color: 'var(--muted)', marginTop: 4 }}>
                      {isThai ? '3 พาร์ท • เป้าหมาย 10 นาที/พาร์ท • แก้คำตอบได้ 3 ข้อ/พาร์ท' : '3 sections • 10 min target per section • 3-edit review'}
                    </p>
                  </div>
                  <button type="button" className="btn btn-primary btn-sm" onClick={() => startMiniMock(num)}>
                    <Play size={14} /> {prev ? (isThai ? 'สอบใหม่อีกครั้ง' : 'Retake Mock') : (isThai ? 'เริ่มทำข้อสอบ' : 'Start mini mock')}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* SUB-TAB 2: OFFICIAL MBA.COM EXAMS 1–6 TRACKER */}
      {subTab === 'OFFICIAL' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div className="card-elevated" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <ShieldCheck size={20} color="var(--teal)" />
              <h2 style={{ fontSize: 18, fontWeight: 800 }}>
                {isThai ? 'บันทึกผลสอบจริง Official mba.com Practice Exams 1–6' : 'Official mba.com Practice Exams 1–6 Tracker'}
              </h2>
            </div>
            <div className="grid-2">
              <label>{isThai ? 'คะแนนรวมตามรายงาน' : 'Reported total'} (205–805)
                <input type="number" className="input mono" min={205} max={805} step={10} value={reported} onChange={e => setReported(e.target.value)}/>
              </label>
              <label>{isThai ? 'วันที่สอบ' : 'Exam date'}
                <input type="date" className="input" max={localDay()} value={examDate} onChange={e => setExamDate(e.target.value)}/>
              </label>
            </div>
            <div className="grid-4">
              <div>
                <label style={{ fontSize: 12.5, fontWeight: 700, display: 'block', marginBottom: 4 }}>mba.com Exam #</label>
                <select className="select" value={offExamNum} onChange={(e) => setOffExamNum(Number(e.target.value))}>
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <option key={n} value={n}>Official Practice Exam {n}</option>
                  ))}
                </select>
              </div>
              <div>
                <label style={{ fontSize: 12.5, fontWeight: 700, display: 'block', marginBottom: 4 }}>QR (60–90)</label>
                <input type="number" min={60} max={90} className="input mono" aria-label="QR" value={offQR} onChange={(e) => setOffQR(e.target.value)} />
              </div>
              <div>
                <label style={{ fontSize: 12.5, fontWeight: 700, display: 'block', marginBottom: 4 }}>VR (60–90)</label>
                <input type="number" min={60} max={90} className="input mono" aria-label="VR" value={offVR} onChange={(e) => setOffVR(e.target.value)} />
              </div>
              <div>
                <label style={{ fontSize: 12.5, fontWeight: 700, display: 'block', marginBottom: 4 }}>DI (60–90)</label>
                <input type="number" min={60} max={90} className="input mono" aria-label="DI" value={offDI} onChange={(e) => setOffDI(e.target.value)} />
              </div>
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
              <input
                type="text"
                className="input"
                style={{ flex: 1, minWidth: 220 }}
                placeholder={isThai ? 'บันทึกจุดพลาดหรือปัญหาเวลาของชุดนี้...' : 'Notes on pacing, fatigue, or key misses...'}
                value={offNotes}
                onChange={(e) => setOffNotes(e.target.value)}
              />
              <button
                type="button"
                className="btn btn-primary"
                disabled={!examDate || examDate > localDay() || Number(reported) < 205 || Number(reported) > 805 ||
                  Number(reported) % 10 !== 5 || ![offQR, offVR, offDI].every(score => Number.isInteger(+score) && +score >= 60 && +score <= 90)}
                onClick={() => {
                  onAddOfficialMock({
                    id: `off-${Date.now()}`,
                    examNumber: offExamNum,
                    date: examDate, reportedTotal: true,
                    qrScore: Number(offQR),
                    vrScore: Number(offVR),
                    diScore: Number(offDI),
                    totalScore: Number(reported),
                    notes: offNotes
                  });
                  setReported('');
                  setOffNotes('');
                }}
              >
                <Plus size={15} /> {isThai ? 'บันทึกคะแนน' : 'Log official score'}
              </button>
            </div>
          </div>

          {officialMocks.length > 0 && (
            <div className="card">
              <div className="data-table-wrap">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Exam</th>
                      <th>Date</th>
                      <th>Total</th>
                      <th>QR</th>
                      <th>VR</th>
                      <th>DI</th>
                      <th>Notes</th>
                    </tr>
                  </thead>
                  <tbody>
                    {officialMocks.map((m) => (
                      <tr key={m.id}>
                        <td><strong>mba.com #{m.examNumber}</strong></td>
                        <td>{m.date}</td>
                        <td className="mono" style={{ fontWeight: 800, color: 'var(--teal)' }}>{m.totalScore} {!m.reportedTotal && (isThai ? '(ประมาณ)' : '(estimated)')}</td>
                        <td className="mono">{m.qrScore}</td>
                        <td className="mono">{m.vrScore}</td>
                        <td className="mono">{m.diScore}</td>
                        <td>{m.notes || '—'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {/* SUB-TAB 3: ANALYTICS & ACCURACY-VS-SPEED QUADRANT */}
      {subTab === 'ANALYTICS' && (
        <div className="card-elevated" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div>
            <h2 style={{ fontSize: 18, fontWeight: 800 }}>
              {isThai ? 'วิเคราะห์ความแม่นยำ vs ความเร็วรายหัวข้อย่อย (Scholaranium Style)' : 'Sub-Topic Ability & Accuracy-vs-Speed Quadrant'}
            </h2>
            <p style={{ fontSize: 13.5, color: 'var(--muted)' }}>
              {isThai
                ? 'แยกให้เห็นชัดว่าบทไหน "แม่นและไว (Mastered)" บทไหน "แม่นแต่ช้า" หรือ "ต้องรีบซ่อมด่วน"'
                : 'Identifies Mastered topics, Accurate-but-Slow pacing leaks, Fast-and-Careless traps, and Priority Gaps.'}
            </p>
          </div>

          {subtopicStats.length === 0 ? (
            <div style={{ padding: 28, textAlign: 'center', color: 'var(--muted)', background: 'var(--surface-2)', borderRadius: 12 }}>
              {isThai ? 'เริ่มฝึกโจทย์หรือทำ ชุดสอบสั้นอย่างน้อย 1 ชุด เพื่อดูกราฟวิเคราะห์จุดอ่อนรายบทครับ' : 'Complete a few practice questions or a mini mock to populate your sub-topic analytics.'}
            </div>
          ) : (
            <div className="grid-2">
              {subtopicStats.map((st) => {
                const qBadge =
                  st.quadrant === 'MASTERED'
                    ? { cls: 'badge-success', text: 'Mastered' }
                    : st.quadrant === 'ACCURATE_SLOW'
                      ? { cls: 'badge-amber', text: 'Accurate but Slow' }
                      : st.quadrant === 'FAST_CARELESS'
                        ? { cls: 'badge-coral', text: 'Fast & Careless' }
                        : { cls: 'badge-danger', text: 'Priority Gap' };

                return (
                  <div key={st.subtopicId} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span className="badge badge-teal">{st.section}</span>
                      <span className={`badge ${qBadge.cls}`}>{qBadge.text}</span>
                    </div>
                    <strong style={{ fontSize: 15 }}>{st.subtopicId}</strong>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, color: 'var(--muted)' }}>
                      <span>Accuracy: <strong>{st.accuracy}%</strong> ({st.correct}/{st.attempts})</span>
                      <span>Avg Time: <strong className="mono">{st.avgTimeSec}s</strong></span>
                    </div>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, fontWeight: 700, marginBottom: 4 }}>
                        <span>Ability Score</span>
                        <span className="mono">{st.abilityScore}/100</span>
                      </div>
                      <div className="progress-track">
                        <div className="progress-fill" style={{ width: `${st.abilityScore}%` }} />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
