import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Bookmark,
  BookOpen,
  Calculator,
  Check,
  CheckCircle2,
  Clock,
  Eye,
  Layers,
  Lightbulb,
  ListOrdered,
  X,
  XCircle,
  ArrowUpDown,
  ChevronRight,
  Zap
} from 'lucide-react';
import type { LanguageMode, Question } from '../types/gmat';
import { DICalculator } from './DICalculator';
import { LessonVisual } from './LessonVisual';
import { MathText } from './MathText';
import { VoiceButton } from './VoiceButton';

interface QuestionRendererProps {
  question: Question;
  languageMode: LanguageMode;
  mode: 'TUTOR' | 'EXAM';
  isBookmarked: boolean;
  onToggleBookmark: () => void;
  onSubmitAnswer: (isCorrect: boolean, timeSec: number, selectedSummary: string, usedHint: boolean) => void;
  onNext?: () => void;
  nextLabel?: string;
  initialSubmitted?: boolean;
  reviewSeconds?: number;
  reviewChoice?: string;
}

export const QuestionRenderer: React.FC<QuestionRendererProps> = ({
  question,
  languageMode,
  mode,
  isBookmarked,
  onToggleBookmark,
  onSubmitAnswer,
  onNext,
  nextLabel = 'Next Question',
  reviewSeconds = 0, reviewChoice,
  initialSubmitted = false
}) => {
  const [selectedChoice, setSelectedChoice] = useState<number | null>(null);
  const [giSelections, setGiSelections] = useState<Record<string, number>>({});
  const [tpaCol1, setTpaCol1] = useState<number | null>(null);
  const [tpaCol2, setTpaCol2] = useState<number | null>(null);
  const [eliminated, setEliminated] = useState<Set<number>>(new Set());
  const [submitted, setSubmitted] = useState(initialSubmitted);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [elapsedSec, setElapsedSec] = useState(0);
  const guided = useRef(false);
  const [showHint, setShowHint] = useState(false);
  const [calcOpen, setCalcOpen] = useState(false);
  const [activeMsrTab, setActiveMsrTab] = useState(0);
  const [sortCol, setSortCol] = useState<number | null>(null);
  const [sortAsc, setSortAsc] = useState(true);
  const [solutionTab, setSolutionTab] = useState<'STEPS' | 'SHORTCUT' | 'FORMAL' | 'DIAGRAM'>('STEPS');

  useEffect(() => {
    setSelectedChoice(reviewChoice && /^[A-E]$/.test(reviewChoice) ? reviewChoice.charCodeAt(0)-65 : null);
    setGiSelections({});
    setTpaCol1(null);
    setTpaCol2(null);
    setEliminated(new Set());
    setSubmitted(initialSubmitted);
    setIsCorrect(null);
    setElapsedSec(reviewSeconds);
    setShowHint(false);
    guided.current = false;
    setActiveMsrTab(0);
    setSortCol(null);
    setSortAsc(true);
    setSolutionTab('STEPS');
  }, [question.id, initialSubmitted, reviewChoice, reviewSeconds]);

  useEffect(() => {
    if (submitted) return;
    const t = window.setInterval(() => setElapsedSec((s) => s + 1), 1000);
    return () => window.clearInterval(t);
  }, [submitted, question.id]);

  useEffect(() => {
    if (question.stemThHint && languageMode === 'TH_ASSIST') guided.current = true;
  }, [question, languageMode]);

  const sortedRows = useMemo(() => {
    if (!question.tableData) return [];
    const rows = [...question.tableData.rows];
    if (sortCol === null) return rows;
    rows.sort((a, b) => {
      const av = a[sortCol];
      const bv = b[sortCol];
      if (typeof av === 'number' && typeof bv === 'number') {
        return sortAsc ? av - bv : bv - av;
      }
      return sortAsc ? String(av).localeCompare(String(bv)) : String(bv).localeCompare(String(av));
    });
    return rows;
  }, [question.tableData, sortCol, sortAsc]);

  const canSubmit = useMemo(() => {
    if (question.format === 'GI' && question.giDropdowns) {
      return question.giDropdowns.every((d) => giSelections[d.id] !== undefined);
    }
    if (question.format === 'TPA') {
      return tpaCol1 !== null && tpaCol2 !== null;
    }
    return selectedChoice !== null;
  }, [question, giSelections, tpaCol1, tpaCol2, selectedChoice]);

  const handleSubmit = () => {
    if (!canSubmit || submitted) return;
    let correct = false;
    let summary = '';

    if (question.format === 'GI' && question.giDropdowns) {
      correct = question.giDropdowns.every((d) => giSelections[d.id] === d.correctIndex);
      summary = question.giDropdowns.map((d) => d.options[giSelections[d.id]]).join(' | ');
    } else if (question.format === 'TPA' && question.tpaData) {
      correct =
        tpaCol1 === question.tpaData.correctCol1Index &&
        tpaCol2 === question.tpaData.correctCol2Index;
      summary = `${question.tpaData.rows[tpaCol1!]} / ${question.tpaData.rows[tpaCol2!]}`;
    } else {
      correct = selectedChoice === question.correctIndex;
      summary = String.fromCharCode(65 + (selectedChoice ?? 0));
    }

    setSubmitted(true);
    setIsCorrect(correct);
    onSubmitAnswer(correct, elapsedSec, summary, showHint || guided.current);
  };

  const toggleEliminate = (idx: number, e: React.MouseEvent) => {
    e.stopPropagation();
    setEliminated((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const timerClass =
    elapsedSec > question.targetTimeSec + 30
      ? 'timer-pill over'
      : elapsedSec > question.targetTimeSec
        ? 'timer-pill warn'
        : 'timer-pill';

  const hasLeftPane = Boolean(question.passage || question.msrTabs || question.tableData || question.chartSummary);
  const preferThai = languageMode !== 'EN_EXAM';
  const langKey: 'th' | 'en' = languageMode === 'TH_ASSIST' ? 'th' : 'en';

  const leftPaneContent = (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {question.passage && (
        <div className="card" style={{ background: 'var(--surface-2)', maxHeight: 420, overflowY: 'auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <span className="badge badge-blue">Reading Passage</span>
            <VoiceButton text={question.passage} lang="en" label="Listen Passage" />
          </div>
          <div style={{ fontSize: 14.5, lineHeight: 1.72, whiteSpace: 'pre-line', color: 'var(--ink-2)' }}>
            {question.passage}
          </div>
        </div>
      )}

      {question.msrTabs && (
        <div className="card" style={{ background: 'var(--surface-2)' }}>
          <div className="seg-tabs" style={{ marginBottom: 12 }}>
            {question.msrTabs.map((t, i) => (
              <button
                key={t.title}
                type="button"
                className={`seg-tab ${activeMsrTab === i ? 'active' : ''}`}
                onClick={() => setActiveMsrTab(i)}
              >
                {t.title}
              </button>
            ))}
          </div>
          <div style={{ fontSize: 14.5, lineHeight: 1.68, whiteSpace: 'pre-line', color: 'var(--ink-2)' }}>
            {question.msrTabs[activeMsrTab]?.content}
          </div>
        </div>
      )}

      {question.tableData && (
        <div className="card" style={{ background: 'var(--surface-2)', padding: 14 }}>
          <div style={{ fontSize: 12.5, color: 'var(--muted)', marginBottom: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
            <ArrowUpDown size={13} /> Click any column header to sort (official GMAT Table Analysis)
          </div>
          <div className="data-table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  {question.tableData.headers.map((h, i) => (
                    <th
                      key={h}
                      onClick={() => {
                        if (sortCol === i) setSortAsc(!sortAsc);
                        else {
                          setSortCol(i);
                          setSortAsc(true);
                        }
                      }}
                    >
                      {h} {sortCol === i ? (sortAsc ? '↑' : '↓') : '↕'}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {sortedRows.map((row, rIdx) => (
                  <tr key={rIdx}>
                    {row.map((cell, cIdx) => (
                      <td key={cIdx} className={typeof cell === 'number' ? 'mono' : ''}>
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {question.chartSummary && (
        <div className="card" style={{ background: 'var(--surface-2)' }}>
          <strong style={{ display: 'block', fontSize: 15, marginBottom: 14 }}>{question.chartSummary.title}</strong>
          <div style={{ display: 'flex', alignItems: 'flex-end', gap: 16, height: 170, padding: '12px 8px 4px', borderBottom: '2px solid var(--border-strong)' }}>
            {(() => {
              const maxVal = Math.max(...question.chartSummary.bars.map((b) => b.value), 1);
              return question.chartSummary.bars.map((b) => (
                <div key={b.label} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                  <span className="mono" style={{ fontSize: 13, fontWeight: 700, color: 'var(--teal)' }}>
                    {b.value} {b.unit ?? ''}
                  </span>
                  <div
                    style={{
                      width: '72%',
                      height: `${Math.max(16, (b.value / maxVal) * 120)}px`,
                      background: 'linear-gradient(180deg, var(--teal), var(--navy-2))',
                      borderRadius: '8px 8px 0 0'
                    }}
                  />
                  <span style={{ fontSize: 13, fontWeight: 700 }}>{b.label}</span>
                </div>
              ));
            })()}
          </div>
          {question.chartSummary.note && (
            <p style={{ fontSize: 12.5, color: 'var(--muted)', marginTop: 10 }}>{question.chartSummary.note}</p>
          )}
        </div>
      )}
    </div>
  );

  const rightPaneContent = (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* Question Stem */}
      <div className="card">
        <div style={{ fontSize: 15.5, lineHeight: 1.65, whiteSpace: 'pre-line', fontWeight: 500 }}>
          {question.stem}
        </div>

        {/* Data Sufficiency Statements */}
        {question.statements && (
          <div style={{ marginTop: 14, padding: '12px 14px', background: 'var(--surface-2)', borderRadius: 12, border: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ fontSize: 15, fontWeight: 600 }}>(1) {question.statements[0]}</div>
            <div style={{ fontSize: 15, fontWeight: 600 }}>(2) {question.statements[1]}</div>
          </div>
        )}

        {/* Thai Hint (based on 3-mode language switcher) */}
        {question.stemThHint && languageMode === 'TH_ASSIST' && (
          <div style={{ marginTop: 12, padding: '10px 12px', borderRadius: 10, background: 'var(--teal-soft)', color: 'var(--teal-ink)', fontSize: 13.5, fontWeight: 600, display: 'flex', alignItems: 'flex-start', gap: 7 }}>
            <Lightbulb size={15} style={{ flexShrink: 0, marginTop: 2 }} />
            <span>สรุปโจทย์ (TH): {question.stemThHint}</span>
          </div>
        )}
        {question.stemThHint && languageMode === 'EN_HINT' && (
          <div style={{ marginTop: 10 }}>
            {showHint ? (
              <div style={{ padding: '10px 12px', borderRadius: 10, background: 'var(--teal-soft)', color: 'var(--teal-ink)', fontSize: 13.5, fontWeight: 600, display: 'flex', alignItems: 'flex-start', gap: 7 }}>
                <Lightbulb size={15} style={{ flexShrink: 0, marginTop: 2 }} />
                <span>{question.stemThHint}</span>
              </div>
            ) : (
              <button type="button" className="btn btn-ghost btn-sm" onClick={() => setShowHint(true)}>
                <Eye size={14} /> Show Thai Hint
              </button>
            )}
          </div>
        )}
      </div>

      {/* Format-Specific Answer Controls */}
      {question.format === 'GI' && question.giDropdowns ? (
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {question.giDropdowns.map((dd) => {
            const val = giSelections[dd.id];
            const showRight = submitted && mode === 'TUTOR';
            return (
              <div key={dd.id} style={{ fontSize: 15, lineHeight: 1.8 }}>
                <span>{dd.promptBefore} </span>
                <select
                  className="select"
                  style={{ width: 'auto', display: 'inline-block', minWidth: 160, margin: '0 6px', padding: '6px 10px' }}
                  disabled={submitted}
                  value={val ?? ''}
                  onChange={(e) =>
                    setGiSelections((prev) => ({ ...prev, [dd.id]: Number(e.target.value) }))
                  }
                >
                  <option value="" disabled>Select...</option>
                  {dd.options.map((opt, idx) => (
                    <option key={opt} value={idx}>{opt}</option>
                  ))}
                </select>
                <span>{dd.promptAfter ?? ''}</span>
                {showRight && (
                  <span style={{ marginLeft: 8, fontWeight: 700, color: val === dd.correctIndex ? 'var(--success)' : 'var(--danger)', display: 'inline-flex', alignItems: 'center', gap: 4, verticalAlign: 'middle' }}>
                    {val === dd.correctIndex ? (
                      <Check size={15} />
                    ) : (
                      <>
                        <X size={15} /> ({dd.options[dd.correctIndex]})
                      </>
                    )}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      ) : question.format === 'TPA' && question.tpaData ? (
        <div className="card">
          <div className="data-table-wrap">
            <table className="data-table" style={{ minWidth: 320 }}>
              <thead>
                <tr>
                  <th style={{ cursor: 'default' }}>{question.tpaData.col1Header}</th>
                  <th style={{ cursor: 'default' }}>{question.tpaData.col2Header}</th>
                  <th style={{ cursor: 'default' }}>Option</th>
                </tr>
              </thead>
              <tbody>
                {question.tpaData.rows.map((label, idx) => (
                  <tr key={label}>
                    <td>
                      <input
                        type="radio"
                        name="tpa-col1"
                        disabled={submitted}
                        checked={tpaCol1 === idx}
                        onChange={() => setTpaCol1(idx)}
                      />
                    </td>
                    <td>
                      <input
                        type="radio"
                        name="tpa-col2"
                        disabled={submitted}
                        checked={tpaCol2 === idx}
                        onChange={() => setTpaCol2(idx)}
                      />
                    </td>
                    <td style={{ fontWeight: 700 }}>
                      {label}
                      {submitted && mode === 'TUTOR' && idx === question.tpaData!.correctCol1Index && (
                        <span className="badge badge-success" style={{ marginLeft: 8 }}>
                          <Check size={11} /> Col 1
                        </span>
                      )}
                      {submitted && mode === 'TUTOR' && idx === question.tpaData!.correctCol2Index && (
                        <span className="badge badge-teal" style={{ marginLeft: 6 }}>
                          <Check size={11} /> Col 2
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
          {(question.choices ?? []).map((choice, idx) => {
            const letter = String.fromCharCode(65 + idx);
            const showFeedback = submitted && mode === 'TUTOR';
            let cls = 'choice-item';
            if (showFeedback && idx === question.correctIndex) cls += ' correct';
            else if (showFeedback && idx === selectedChoice && idx !== question.correctIndex) cls += ' wrong';
            else if (idx === selectedChoice) cls += ' selected';
            if (eliminated.has(idx) && !submitted) cls += ' eliminated';

            return (
              <button
                key={idx}
                type="button"
                className={cls}
                disabled={submitted}
                onClick={() => setSelectedChoice(idx)}
              >
                <span className="choice-letter">{letter}</span>
                <span style={{ flex: 1, fontSize: 14.5, lineHeight: 1.48 }}>{choice}</span>
                {!submitted && (
                  <span
                    role="button"
                    tabIndex={0}
                    onClick={(e) => toggleEliminate(idx, e)}
                    title="Strikethrough / eliminate choice"
                    style={{
                      fontSize: 11.5,
                      color: 'var(--muted)',
                      padding: '2px 7px',
                      borderRadius: 6,
                      border: '1px solid var(--border)'
                    }}
                  >
                    {eliminated.has(idx) ? 'Undo' : 'Cross'}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      )}

      {/* Action Bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
        {!submitted ? (
          <button
            type="button"
            className="btn btn-primary"
            disabled={!canSubmit}
            onClick={handleSubmit}
          >
            {mode === 'EXAM' ? 'Confirm & Continue' : 'Check Answer'}
          </button>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            {mode === 'TUTOR' && isCorrect !== null && (
              <span className={`badge ${isCorrect ? 'badge-success' : 'badge-danger'}`} style={{ fontSize: 13.5, padding: '6px 12px' }}>
                {isCorrect ? <CheckCircle2 size={15} /> : <XCircle size={15} />}
                {isCorrect ? 'Correct! Great work' : 'Incorrect · Saved to Review'}
              </span>
            )}
            {onNext && (
              <button type="button" className="btn btn-primary" onClick={onNext}>
                {nextLabel} <ChevronRight size={16} />
              </button>
            )}
          </div>
        )}
      </div>

      {/* Visual Solution Walkthrough (Tutor Mode after submit) */}
      {submitted && mode === 'TUTOR' && (() => {
        const correctChoiceLabel =
          question.choices && typeof question.correctIndex === 'number' && question.choices[question.correctIndex]
            ? `${String.fromCharCode(65 + question.correctIndex)}. ${question.choices[question.correctIndex]}`
            : null;
        return (
          <div className="card-elevated" style={{ display: 'flex', flexDirection: 'column', gap: 14, border: '1.5px solid rgba(13, 148, 136, 0.35)' }}>
            {/* Correct Answer & Timing Hero Strip */}
            <div
              style={{
                padding: '12px 14px',
                borderRadius: 12,
                background: isCorrect ? 'var(--success-soft)' : 'linear-gradient(135deg, rgba(13,148,136,0.09) 0%, var(--surface-2) 100%)',
                border: `1.5px solid ${isCorrect ? 'var(--success)' : 'var(--teal)'}`,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                flexWrap: 'wrap',
                gap: 10
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                <span style={{ fontSize: 11.5, fontWeight: 800, color: 'var(--teal-dark)', textTransform: 'uppercase', letterSpacing: 0.5 }}>
                  {preferThai ? 'เฉลยคำตอบที่ถูกต้อง' : 'Correct Answer'}
                </span>
                {correctChoiceLabel ? (
                  <strong style={{ fontSize: 15, color: 'var(--ink)' }}>
                    <MathText text={correctChoiceLabel} />
                  </strong>
                ) : (
                  <strong style={{ fontSize: 14.5, color: 'var(--ink)' }}>
                    {preferThai ? 'ดูคำตอบที่ถูกต้องในช่องสีเขียวด้านบน' : 'See highlighted correct selections above'}
                  </strong>
                )}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span className="badge badge-navy mono" style={{ fontSize: 11.5 }}>
                  <Clock size={12} /> {formatTimer(elapsedSec)} / {formatTimer(question.targetTimeSec)}
                </span>
                <VoiceButton
                  text={
                    solutionTab === 'FORMAL'
                      ? question.explanationFormal[langKey]
                      : question.explanationShortcut[langKey]
                  }
                  lang={langKey}
                  label={preferThai ? 'ฟังเฉลย' : 'Narrate'}
                />
              </div>
            </div>

            {/* Solution Mode Tabs */}
            <div className="seg-tabs" style={{ width: 'fit-content' }}>
              <button type="button" className={`seg-tab ${solutionTab === 'STEPS' ? 'active' : ''}`} onClick={() => setSolutionTab('STEPS')} style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <ListOrdered size={13} /> {preferThai ? 'วิธีคิดทีละขั้น' : 'Step-by-Step'}
              </button>
              <button type="button" className={`seg-tab ${solutionTab === 'SHORTCUT' ? 'active' : ''}`} onClick={() => setSolutionTab('SHORTCUT')} style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <Zap size={13} /> {preferThai ? 'ทางลัด 705+' : '705+ Shortcut'}
              </button>
              <button type="button" className={`seg-tab ${solutionTab === 'FORMAL' ? 'active' : ''}`} onClick={() => setSolutionTab('FORMAL')} style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <BookOpen size={13} /> {preferThai ? 'วิธีเต็ม' : 'Formal'}
              </button>
              <button type="button" className={`seg-tab ${solutionTab === 'DIAGRAM' ? 'active' : ''}`} onClick={() => setSolutionTab('DIAGRAM')} style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <Layers size={13} /> {preferThai ? 'แผนภาพประกอบ' : 'Concept Visual'}
              </button>
            </div>

            {/* 1. Connected Visual Step-by-Step Timeline + Quick Shortcut Banner */}
            {solutionTab === 'STEPS' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
                  {question.steps.map((step, i) => (
                    <div key={i} style={{ display: 'flex', gap: 12, alignItems: 'stretch' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
                        <span
                          className="mono"
                          style={{
                            width: 28,
                            height: 28,
                            borderRadius: 99,
                            background: i === question.steps.length - 1 ? 'var(--navy)' : 'var(--teal)',
                            color: i === question.steps.length - 1 ? '#2DD4BF' : '#FFFFFF',
                            fontWeight: 800,
                            fontSize: 12.5,
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            border: '2px solid var(--surface)',
                            boxShadow: 'var(--shadow-sm)'
                          }}
                        >
                          {i + 1}
                        </span>
                        {i < question.steps.length - 1 && (
                          <div style={{ width: 2, flex: 1, minHeight: 16, background: 'rgba(13, 148, 136, 0.35)', margin: '3px 0' }} />
                        )}
                      </div>
                      <div
                        style={{
                          flex: 1,
                          padding: '10px 14px',
                          borderRadius: 12,
                          marginBottom: i < question.steps.length - 1 ? 10 : 0,
                          background: i === question.steps.length - 1 ? 'var(--teal-soft)' : 'var(--surface-2)',
                          border: `1.5px solid ${i === question.steps.length - 1 ? 'var(--teal)' : 'var(--border)'}`
                        }}
                      >
                        <strong style={{ display: 'block', fontSize: 13.5, color: 'var(--teal-dark)', marginBottom: 3 }}>
                          {preferThai ? `ขั้นที่ ${i + 1}: ` : `Step ${i + 1}: `}
                          {step.title[langKey]}
                        </strong>
                        <div style={{ fontSize: 14.2, lineHeight: 1.58, color: 'var(--ink)' }}>
                          <MathText text={step.body[langKey]} />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Quick 705+ Shortcut Callout */}
                <div
                  style={{
                    padding: '11px 14px',
                    borderRadius: 12,
                    background: 'var(--navy)',
                    color: '#E2E8F0',
                    fontSize: 13.6,
                    lineHeight: 1.6
                  }}
                >
                  <strong style={{ display: 'inline-flex', alignItems: 'center', gap: 5, color: '#2DD4BF', marginBottom: 3 }}>
                    <Zap size={13} /> {preferThai ? 'สรุปทางลัดคิดไวระดับ 705+' : '705+ Fast Shortcut'}
                  </strong>
                  <div><MathText text={question.explanationShortcut[langKey]} /></div>
                </div>

                {/* Inline Concept Visual Diagram so every Check Answer is immediately visual */}
                <div style={{ borderRadius: 14, overflow: 'hidden', border: '1px solid var(--border)', background: 'var(--surface-2)', padding: 10 }}>
                  <div style={{ fontSize: 12, fontWeight: 800, color: 'var(--teal-dark)', marginBottom: 6, display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                    <Layers size={13} />
                    {preferThai ? 'แผนภาพช่วยจำคอนเซ็ปต์ของข้อนี้' : 'Visual Concept Diagram for This Problem'}
                  </div>
                  <LessonVisual lessonId={question.subtopicId} isThai={preferThai} />
                </div>
              </div>
            )}

            {solutionTab === 'SHORTCUT' && (
              <div style={{ fontSize: 14.8, lineHeight: 1.65 }}>
                <p><MathText text={question.explanationShortcut[langKey]} /></p>
                {languageMode === 'TH_ASSIST' && (
                  <p style={{ marginTop: 8, color: 'var(--muted)', fontSize: 13.5 }}>
                    <strong>EN:</strong> <MathText text={question.explanationShortcut.en} />
                  </p>
                )}
              </div>
            )}

            {solutionTab === 'FORMAL' && (
              <div style={{ fontSize: 14.8, lineHeight: 1.65 }}>
                <p><MathText text={question.explanationFormal[langKey]} /></p>
                {languageMode === 'TH_ASSIST' && (
                  <p style={{ marginTop: 8, color: 'var(--muted)', fontSize: 13.5 }}>
                    <strong>EN:</strong> <MathText text={question.explanationFormal.en} />
                  </p>
                )}
              </div>
            )}

            {solutionTab === 'DIAGRAM' && (
              <div style={{ borderRadius: 14, overflow: 'hidden', border: '1px solid var(--border)', background: 'var(--surface-2)', padding: 10 }}>
                <LessonVisual lessonId={question.subtopicId} isThai={preferThai} />
              </div>
            )}

            <div className="trap-box">
              <strong>
                <Lightbulb size={14} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 5 }} />
                {preferThai ? 'กับดักระดับ 705+' : '705+ Trap Warning'}
              </strong>
              <div><MathText text={question.trapNote[langKey]} /></div>
            </div>
          </div>
        );
      })()}
    </div>
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* Question Header Bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <span className="badge badge-teal">{question.section}</span>
          <span className="badge badge-blue">{question.format}</span>
          <span className="badge badge-muted">{question.subtopicName}</span>
          <span className="badge badge-coral">{question.difficultyBand}</span>
          {question.isParametric && <span className="badge badge-amber">Dynamic Bank</span>}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span className={timerClass} title={`Target: ${formatTimer(question.targetTimeSec)}`}>
            <Clock size={14} /> {formatTimer(elapsedSec)}
          </span>
          {question.section === 'DI' && (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => setCalcOpen((v) => !v)}
            >
              <Calculator size={14} /> Calc
            </button>
          )}
          <button
            type="button"
            className={`btn btn-sm ${isBookmarked ? 'btn-navy' : 'btn-secondary'}`}
            onClick={onToggleBookmark}
            title="Bookmark question"
          >
            <Bookmark size={14} fill={isBookmarked ? 'currentColor' : 'none'} />
            <span>{isBookmarked ? 'Saved' : 'Flag'}</span>
          </button>
        </div>
      </div>

      {hasLeftPane ? (
        <div className="exam-split">
          {leftPaneContent}
          {rightPaneContent}
        </div>
      ) : (
        rightPaneContent
      )}

      <DICalculator open={calcOpen} onClose={() => setCalcOpen(false)} />
    </div>
  );
};
