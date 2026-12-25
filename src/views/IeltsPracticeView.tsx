import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  Clock,
  Eye,
  Headphones,
  Mic,
  Pause,
  PenTool,
  Play,
  RotateCcw,
  Volume2,
  XCircle
} from 'lucide-react';
import {
  IELTS_LISTENING_DRILLS,
  IELTS_READING_DRILLS,
  IELTS_SPEAKING_PROMPTS,
  IELTS_WRITING_PROMPTS
} from '../data/ieltsPractice';
import { countWords } from '../utils/ieltsScoring';
import type { LanguageMode } from '../types/gmat';
import type {
  IeltsAttemptRecord,
  IeltsSkill,
  IeltsSpeakingSession,
  IeltsTrack,
  IeltsUserState,
  IeltsWritingDraft
} from '../types/ielts';

interface IeltsPracticeViewProps {
  languageMode: LanguageMode;
  state: IeltsUserState;
  initialSkill?: IeltsSkill;
  onTrackChange: (track: IeltsTrack) => void;
  onRecordAttempt: (attempt: Omit<IeltsAttemptRecord, 'id' | 'timestamp'>) => void;
  onSaveWritingDraft: (promptId: string, draft: IeltsWritingDraft) => void;
  onLogSpeaking: (session: Omit<IeltsSpeakingSession, 'id' | 'timestamp'>) => void;
}

function fmtClock(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}

export const IeltsPracticeView: React.FC<IeltsPracticeViewProps> = ({
  languageMode,
  state,
  initialSkill = 'LISTENING',
  onTrackChange,
  onRecordAttempt,
  onSaveWritingDraft,
  onLogSpeaking
}) => {
  const isThai = languageMode === 'TH_ASSIST';
  const showThHint = languageMode === 'EN_HINT';
  const langKey: 'th' | 'en' = isThai ? 'th' : 'en';
  const [skill, setSkill] = useState<IeltsSkill>(initialSkill);

  // Listening state
  const [listenIdx, setListenIdx] = useState(0);
  const [listenInput, setListenInput] = useState('');
  const [listenChoice, setListenChoice] = useState<number | null>(null);
  const [listenChecked, setListenChecked] = useState(false);
  const [showListenScript, setShowListenScript] = useState(false);
  const [isSpeakingCue, setIsSpeakingCue] = useState(false);
  const [listenAudioError, setListenAudioError] = useState(false);
  const listeningAudioRef = useRef<HTMLAudioElement | null>(null);
  const [listenTimer, setListenTimer] = useState(IELTS_LISTENING_DRILLS[0].timeLimitSec);
  const [listenRunning, setListenRunning] = useState(false);

  // Reading state
  const readingForTrack = useMemo(() => {
    const exact = IELTS_READING_DRILLS.filter((d) => d.track === state.track);
    return exact.length > 0 ? exact : IELTS_READING_DRILLS;
  }, [state.track]);
  const [readIdx, setReadIdx] = useState(0);
  const activeReading = readingForTrack[readIdx] ?? readingForTrack[0];
  const [readAnswers, setReadAnswers] = useState<Record<string, number>>({});
  const [readChecked, setReadChecked] = useState<Record<string, boolean>>({});
  const [readTimer, setReadTimer] = useState(activeReading.timeLimitSec);
  const [readRunning, setReadRunning] = useState(false);

  // Writing state
  const writingForTrack = useMemo(
    () =>
      IELTS_WRITING_PROMPTS.filter(
        (p) =>
          p.trackScope === 'SHARED' ||
          (state.track === 'ACADEMIC' ? p.trackScope === 'ACADEMIC_ONLY' : p.trackScope === 'GT_ONLY')
      ),
    [state.track]
  );
  const [writeIdx, setWriteIdx] = useState(0);
  const activeWriting = writingForTrack[writeIdx] ?? writingForTrack[0];
  const savedDraft = state.writingDrafts[activeWriting.id];
  const draftText = savedDraft?.text ?? '';
  const checkedRubric = savedDraft?.checkedRubric ?? [];
  const [showWriteModels, setShowWriteModels] = useState(false);
  const [writeTimer, setWriteTimer] = useState(activeWriting.timeLimitMin * 60);
  const [writeRunning, setWriteRunning] = useState(false);

  // Speaking state
  const [speakIdx, setSpeakIdx] = useState(1); // default to Part 2 Cue Card showcase
  const activeSpeaking = IELTS_SPEAKING_PROMPTS[speakIdx] ?? IELTS_SPEAKING_PROMPTS[0];
  const [speakPhase, setSpeakPhase] = useState<'prep' | 'speak'>(activeSpeaking.prepSec > 0 ? 'prep' : 'speak');
  const [speakTimer, setSpeakTimer] = useState(activeSpeaking.prepSec > 0 ? activeSpeaking.prepSec : activeSpeaking.speakSec);
  const [speakRunning, setSpeakRunning] = useState(false);
  const [cueBoxes, setCueBoxes] = useState(['', '', '', '']);
  const [speakChecks, setSpeakChecks] = useState<number[]>([]);
  const [showSpeakModel, setShowSpeakModel] = useState(false);
  const [speakSavedMsg, setSpeakSavedMsg] = useState(false);

  const stopListeningAudio = () => {
    const audio = listeningAudioRef.current;
    listeningAudioRef.current = null;
    if (audio) {
      audio.onended = null;
      audio.onerror = null;
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
    }
    setIsSpeakingCue(false);
  };

  const handleTrackSwitch = (nextTrack: IeltsTrack) => {
    stopListeningAudio();
    setListenRunning(false);
    setListenAudioError(false);
    onTrackChange(nextTrack);
    const nextRead = IELTS_READING_DRILLS.find((d) => d.track === nextTrack) ?? IELTS_READING_DRILLS[0];
    const nextWrite =
      IELTS_WRITING_PROMPTS.find(
        (p) =>
          p.trackScope === 'SHARED' ||
          (nextTrack === 'ACADEMIC' ? p.trackScope === 'ACADEMIC_ONLY' : p.trackScope === 'GT_ONLY')
      ) ?? IELTS_WRITING_PROMPTS[0];
    setReadIdx(0);
    setReadTimer(nextRead.timeLimitSec);
    setReadRunning(false);
    setWriteIdx(0);
    setWriteTimer(nextWrite.timeLimitMin * 60);
    setWriteRunning(false);
    setShowWriteModels(false);
  };

  // Release the recording when navigating away or unmounting.
  useEffect(() => () => {
    const audio = listeningAudioRef.current;
    listeningAudioRef.current = null;
    if (audio) {
      audio.onended = null;
      audio.onerror = null;
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
    }
  }, []);

  // Countdown tick
  useEffect(() => {
    if (!listenRunning && !readRunning && !writeRunning && !speakRunning) return;
    const id = window.setInterval(() => {
      if (listenRunning) setListenTimer((t) => (t > 0 ? t - 1 : 0));
      if (readRunning) setReadTimer((t) => (t > 0 ? t - 1 : 0));
      if (writeRunning) setWriteTimer((t) => (t > 0 ? t - 1 : 0));
      if (speakRunning) {
        setSpeakTimer((t) => {
          if (t > 1) return t - 1;
          if (speakPhase === 'prep') {
            setSpeakPhase('speak');
            return activeSpeaking.speakSec;
          }
          setSpeakRunning(false);
          return 0;
        });
      }
    }, 1000);
    return () => window.clearInterval(id);
  }, [listenRunning, readRunning, writeRunning, speakRunning, speakPhase, activeSpeaking.speakSec]);

  const activeListen = IELTS_LISTENING_DRILLS[listenIdx] ?? IELTS_LISTENING_DRILLS[0];
  const listenCorrect = activeListen.type === 'FILL'
    ? (activeListen.acceptedAnswers ?? []).some((a) => a.toLowerCase() === listenInput.trim().toLowerCase())
    : listenChoice === activeListen.correctIndex;

  const playListeningAudioCue = async () => {
    if (listeningAudioRef.current) {
      stopListeningAudio();
      return;
    }
    setListenAudioError(false);
    // Prepared recordings keep speakers, accents, and pacing identical across devices.
    const audio = new Audio(`/ielts-listening/${activeListen.id}-v1.mp3`);
    audio.preload = 'auto';
    listeningAudioRef.current = audio;
    setIsSpeakingCue(true);
    const finish = () => {
      if (listeningAudioRef.current !== audio) return;
      listeningAudioRef.current = null;
      setIsSpeakingCue(false);
    };
    const fail = () => {
      if (listeningAudioRef.current !== audio) return;
      finish();
      setListenAudioError(true);
      setListenRunning(false);
    };
    audio.onended = finish;
    audio.onerror = fail;
    try {
      await audio.play();
      if (listeningAudioRef.current === audio) setListenRunning(true);
    } catch {
      fail();
    }
  };

  const handleCheckListening = () => {
    stopListeningAudio();
    setListenChecked(true);
    setShowListenScript(true);
    setListenRunning(false);
    onRecordAttempt({
      skill: 'LISTENING',
      track: state.track,
      itemId: activeListen.id,
      isCorrect: listenCorrect,
      timeSec: Math.max(1, activeListen.timeLimitSec - listenTimer)
    });
  };

  const handleCheckReadingQ = (qId: string, correctIndex: number) => {
    const picked = readAnswers[qId];
    if (picked === undefined) return;
    setReadChecked((prev) => ({ ...prev, [qId]: true }));
    onRecordAttempt({
      skill: 'READING',
      track: state.track,
      itemId: qId,
      isCorrect: picked === correctIndex,
      timeSec: Math.max(1, activeReading.timeLimitSec - readTimer)
    });
  };

  const highlightedSentenceIndexes = new Set(
    activeReading.questions
      .filter((q) => readChecked[q.id])
      .map((q) => q.evidenceSentenceIndex)
  );

  const words = countWords(draftText);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className="page-header" style={{ flexWrap: 'wrap', gap: 10 }}>
        <div>
          <h1 className="page-title">{isThai ? 'ฝึกโจทย์จับเวลา IELTS' : 'IELTS Timed Practice'}</h1>
          <p className="page-sub">
            {isThai
              ? 'ฝึกครบ 4 ทักษะพร้อมเฉลยละเอียดทีละขั้น กับดักที่พบบ่อย และเช็กลิสต์เกณฑ์ทางการ (ไม่สร้างคะแนนปลอม)'
              : 'Original timed drills across all 4 skills with step-by-step worked solutions, trap analysis, and official rubric self-checks.'}
          </p>
        </div>

        <div className="seg-tabs" role="group" aria-label={isThai ? 'สายสอบ IELTS' : 'IELTS Track'}>
          <button
            type="button"
            className={`seg-tab ${state.track === 'ACADEMIC' ? 'active' : ''}`}
            aria-pressed={state.track === 'ACADEMIC'}
            onClick={() => handleTrackSwitch('ACADEMIC')}
          >
            Academic
          </button>
          <button
            type="button"
            className={`seg-tab ${state.track === 'GENERAL_TRAINING' ? 'active' : ''}`}
            aria-pressed={state.track === 'GENERAL_TRAINING'}
            onClick={() => handleTrackSwitch('GENERAL_TRAINING')}
          >
            General Training
          </button>
        </div>
      </div>

      {/* 4-Skill Selector (compact labels avoid mobile orphan wraps) */}
      <div className="seg-tabs lesson-tabs" role="tablist" aria-label={isThai ? 'เลือกทักษะ IELTS' : 'IELTS Skills'}>
        {[
          { id: 'LISTENING' as const, icon: Headphones, label: isThai ? 'Listening · พาร์ท 1–4' : 'Listening · P1–4' },
          { id: 'READING' as const, icon: BookOpen, label: isThai ? `Reading · ${state.track === 'ACADEMIC' ? 'Academic' : 'GT'}` : `Reading · ${state.track === 'ACADEMIC' ? 'Acad' : 'GT'}` },
          { id: 'WRITING' as const, icon: PenTool, label: isThai ? 'Writing · T1 & T2' : 'Writing · T1 & T2' },
          { id: 'SPEAKING' as const, icon: Mic, label: isThai ? 'Speaking · พาร์ท 1–3' : 'Speaking · P1–3' }
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={skill === tab.id}
            className={`seg-tab ${skill === tab.id ? 'active' : ''}`}
            onClick={() => { if (tab.id !== skill) { stopListeningAudio(); setListenRunning(false); setListenAudioError(false); } setSkill(tab.id); }}
          >
            <tab.icon size={15} style={{ marginRight: 6, verticalAlign: '-2px' }} />
            {tab.label}
          </button>
        ))}
      </div>

      {/* LISTENING TAB */}
      {skill === 'LISTENING' && (
        <section className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
            <div className="seg-tabs ielts-seg-fill">
              {IELTS_LISTENING_DRILLS.map((d, idx) => (
                <button
                  key={d.id}
                  type="button"
                  className={`seg-tab ${listenIdx === idx ? 'active' : ''}`}
                  onClick={() => {
                    stopListeningAudio();
                    setListenAudioError(false);
                    setListenIdx(idx);
                    setListenInput('');
                    setListenChoice(null);
                    setListenChecked(false);
                    setShowListenScript(false);
                    setListenTimer(d.timeLimitSec);
                    setListenRunning(false);
                  }}
                >
                  {isThai ? `พาร์ท ${d.part}` : `Part ${d.part}`}
                </button>
              ))}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span className="badge badge-teal mono"><Clock size={13} style={{ marginRight: 4 }} />{fmtClock(listenTimer)}</span>
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => setListenRunning((r) => !r)}>
                {listenRunning ? <Pause size={14} /> : <Play size={14} />}
                <span>{listenRunning ? (isThai ? 'หยุดเวลา' : 'Pause') : isThai ? 'เริ่มจับเวลา' : 'Start timer'}</span>
              </button>
              <button type="button" className="btn btn-ghost btn-sm" aria-label="Reset timer" onClick={() => { stopListeningAudio(); setListenAudioError(false); setListenRunning(false); setListenTimer(activeListen.timeLimitSec); }}>
                <RotateCcw size={14} />
              </button>
            </div>
          </div>

          <div>
            <span className="badge badge-slate">{activeListen.wordLimitNote[langKey]}</span>
            <h2 style={{ fontSize: 18, fontWeight: 800, marginTop: 6 }}>{activeListen.title[langKey]} <small style={{ fontSize: 11, fontWeight: 500, color: 'var(--text-secondary)' }}>· {isThai ? 'เสียงจาก' : 'Audio by'} elevenlabs.io</small></h2>
            {showThHint && (
              <small style={{ display: 'block', marginTop: 4, color: 'var(--teal-ink)', fontWeight: 600 }}>
                TH hint: {activeListen.title.th}
              </small>
            )}
          </div>

          {/* Part 2 Map Orientation Diagram — ALL FOUR locations A, B, C, D styled identically (zero spoiler!) */}
          {activeListen.id === 'ielts-ld-p2' && (
            <figure style={{ margin: 0, padding: 12, borderRadius: 14, background: '#241613', color: '#fbf6f2' }}>
              <svg viewBox="0 0 540 206" width="100%" role="img" aria-label="Botanical Park Map Orientation with locations A, B, C, and D">
                <rect width="540" height="206" rx="12" fill="#241613" />
                <text x="484" y="28" fill="#efaf77" fontSize="13" fontWeight="800">N ↑</text>
                <line x1="195" y1="176" x2="195" y2="42" stroke="#d6c1b4" strokeWidth="5" strokeLinecap="round" />
                <text x="203" y="138" fill="#d6c1b4" fontSize="10.5">Cedar Ave</text>
                <rect x="135" y="170" width="120" height="24" rx="6" fill="#9c4b36" />
                <text x="195" y="186" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="700">South Gate (Start)</text>
                <line x1="195" y1="90" x2="476" y2="90" stroke="#d6c1b4" strokeWidth="4" strokeDasharray="6 4" />
                <text x="334" y="105" fill="#d6c1b4" fontSize="10.5">East Gravel Path</text>

                <rect x="26" y="88" width="136" height="36" rx="8" fill="#36201c" stroke="rgba(239,175,119,0.55)" />
                <text x="94" y="110" textAnchor="middle" fill="#fbf6f2" fontSize="11" fontWeight="700">A · Lily Pond</text>

                <rect x="117" y="12" width="156" height="32" rx="8" fill="#36201c" stroke="rgba(239,175,119,0.55)" />
                <text x="195" y="32" textAnchor="middle" fill="#fbf6f2" fontSize="11" fontWeight="700">B · Glass Conservatory</text>

                <rect x="296" y="44" width="156" height="34" rx="8" fill="#36201c" stroke="rgba(239,175,119,0.55)" />
                <text x="374" y="65" textAnchor="middle" fill="#fbf6f2" fontSize="11" fontWeight="700">C · North Lawn Plot</text>

                <rect x="296" y="116" width="156" height="34" rx="8" fill="#36201c" stroke="rgba(239,175,119,0.55)" />
                <text x="374" y="137" textAnchor="middle" fill="#fbf6f2" fontSize="11" fontWeight="700">D · Picnic Lawn</text>
              </svg>
            </figure>
          )}

          {/* Audio Cue Controls + Optional Hidden Transcript */}
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
            <button type="button" className="btn btn-primary btn-sm" onClick={playListeningAudioCue}>
              <Volume2 size={15} />
              <span>
                {isSpeakingCue
                  ? isThai ? 'หยุดเสียงโจทย์' : 'Stop recording'
                  : isThai ? 'ฟังเสียงโจทย์ (เล่น 1 รอบเหมือนห้องสอบ)' : 'Play listening recording'}
              </span>
            </button>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => setShowListenScript((v) => !v)}>
              <Eye size={15} />
              <span>
                {showListenScript
                  ? isThai ? 'ซ่อนสคริปต์เสียง' : 'Hide transcript'
                  : isThai ? 'ดูสคริปต์ (ตัวช่วย)' : 'Show transcript (aid)'}
              </span>
            </button>
          </div>

          {listenAudioError && (
            <p role="alert" style={{ margin: 0, color: 'var(--text-secondary)' }}>
              {isThai ? 'ไม่สามารถเล่นเสียงได้ ลองกดฟังอีกครั้งหรือตรวจสอบอินเทอร์เน็ต' : 'The recording could not play. Please check your connection and try again.'}
            </p>
          )}

          {showListenScript && (
            <div style={{ padding: 14, borderRadius: 12, background: 'var(--surface-2, var(--surface))', border: '1px solid var(--border)', display: 'grid', gap: 8 }}>
              <strong style={{ fontSize: 13, color: 'var(--teal-ink)' }}>
                {isThai ? 'สคริปต์เสียงพูด (ตรวจคำเปลี่ยนใจและคำพ้องความหมาย)' : 'Spoken Script (Check self-corrections & paraphrases)'}
              </strong>
              {activeListen.transcriptCues.map((c, idx) => (
                <p
                  key={idx}
                  style={{
                    margin: 0,
                    fontSize: 14.5,
                    lineHeight: 1.6,
                    padding: listenChecked && c.highlight ? '6px 10px' : 0,
                    borderRadius: 8,
                    background: listenChecked && c.highlight ? 'var(--teal-soft)' : 'transparent'
                  }}
                >
                  <strong>{c.speaker}:</strong> “{c.line}”
                </p>
              ))}
            </div>
          )}

          <p style={{ fontWeight: 700, fontSize: 15.5, margin: 0 }}>{activeListen.question[langKey]}</p>

          {activeListen.type === 'FILL' ? (
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
              <input
                type="text"
                value={listenInput}
                onChange={(e) => setListenInput(e.target.value)}
                placeholder={isThai ? 'พิมพ์คำตอบของคุณ...' : 'Type your exact answer...'}
                style={{
                  padding: '10px 14px',
                  borderRadius: 10,
                  border: '1px solid var(--border-strong)',
                  background: 'var(--surface)',
                  color: 'var(--ink)',
                  minWidth: 220,
                  fontSize: 15
                }}
              />
              <button type="button" className="btn btn-primary" disabled={!listenInput.trim()} onClick={handleCheckListening}>
                {isThai ? 'ตรวจคำตอบ' : 'Check answer'}
              </button>
            </div>
          ) : (
            <div style={{ display: 'grid', gap: 8 }}>
              {(activeListen.options ?? []).map((opt, idx) => (
                <button
                  key={opt}
                  type="button"
                  className="btn btn-secondary"
                  style={{
                    justifyContent: 'flex-start',
                    textAlign: 'left',
                    borderColor: listenChoice === idx ? 'var(--teal)' : undefined,
                    background: listenChoice === idx ? 'var(--teal-soft)' : undefined
                  }}
                  onClick={() => setListenChoice(idx)}
                >
                  {opt}
                </button>
              ))}
              <div>
                <button type="button" className="btn btn-primary" disabled={listenChoice === null} onClick={handleCheckListening}>
                  {isThai ? 'ตรวจคำตอบ' : 'Check answer'}
                </button>
              </div>
            </div>
          )}

          {listenChecked && (
            <div style={{ padding: 14, borderRadius: 12, border: '1px solid var(--border)', background: 'var(--surface-2, var(--surface))', display: 'grid', gap: 8 }}>
              <strong style={{ display: 'flex', alignItems: 'center', gap: 6, color: listenCorrect ? 'var(--success)' : 'var(--danger)' }}>
                {listenCorrect ? <CheckCircle2 size={17} /> : <XCircle size={17} />}
                {listenCorrect
                  ? isThai ? `ถูกต้อง! คำตอบคือ ${activeListen.answerLabel}` : `Correct! Answer: ${activeListen.answerLabel}`
                  : isThai ? `คำตอบที่ถูกคือ ${activeListen.answerLabel}` : `Correct answer: ${activeListen.answerLabel}`}
              </strong>
              <ol style={{ margin: 0, paddingLeft: 20, display: 'grid', gap: 5, fontSize: 14, lineHeight: 1.55 }}>
                {activeListen.steps.map((s, i) => <li key={i}>{s[langKey]}</li>)}
              </ol>
              <p style={{ margin: 0, fontSize: 13.5, color: 'var(--ink-soft)' }}>
                <strong>{isThai ? 'กับดักที่พลาดบ่อย: ' : 'Common trap: '}</strong>
                {activeListen.commonTrap[langKey]}
              </p>
            </div>
          )}
        </section>
      )}

      {/* READING TAB (Split-Pane Evidence Highlighter) */}
      {skill === 'READING' && (
        <section className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
            <div>
              <span className="badge badge-teal">
                {activeReading.track === 'ACADEMIC'
                  ? isThai ? 'Reading สาย Academic' : 'Academic Reading'
                  : isThai ? 'Reading สาย General Training' : 'General Training Reading'}
              </span>
              <h2 style={{ fontSize: 18, fontWeight: 800, marginTop: 4 }}>{activeReading.title[langKey]}</h2>
              {showThHint && (
                <small style={{ display: 'block', marginTop: 3, color: 'var(--teal-ink)', fontWeight: 600 }}>
                  TH hint: {activeReading.title.th}
                </small>
              )}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span className="badge badge-teal mono"><Clock size={13} style={{ marginRight: 4 }} />{fmtClock(readTimer)}</span>
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => setReadRunning((r) => !r)}>
                {readRunning ? <Pause size={14} /> : <Play size={14} />}
                <span>{readRunning ? (isThai ? 'หยุดเวลา' : 'Pause') : isThai ? 'เริ่มจับเวลา' : 'Start timer'}</span>
              </button>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                aria-label="Reset reading timer"
                onClick={() => {
                  setReadRunning(false);
                  setReadTimer(activeReading.timeLimitSec);
                }}
              >
                <RotateCcw size={14} />
              </button>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))', gap: 16, alignItems: 'start' }}>
            {/* Passage Pane */}
            <article style={{ padding: 16, borderRadius: 14, border: '1px solid var(--border)', background: 'var(--surface-2, var(--surface))', display: 'grid', gap: 10 }}>
              <strong style={{ fontSize: 13, color: 'var(--teal-ink)' }}>
                {isThai ? 'บทความ (ประโยคหลักฐานจะไฮไลต์อัตโนมัติเมื่อตรวจคำตอบ)' : 'Passage (evidence sentence highlights automatically on Check)'}
              </strong>
              {activeReading.passageSentences.map((sentence, idx) => {
                const isEv = highlightedSentenceIndexes.has(idx);
                return (
                  <p
                    key={idx}
                    style={{
                      margin: 0,
                      fontSize: 14.5,
                      lineHeight: 1.65,
                      padding: isEv ? '6px 10px' : 0,
                      borderRadius: 8,
                      background: isEv ? 'var(--teal-soft)' : 'transparent',
                      borderLeft: isEv ? '3px solid var(--teal)' : 'none'
                    }}
                  >
                    <span className="mono" style={{ fontSize: 11, color: 'var(--muted)', marginRight: 6 }}>[{idx + 1}]</span>
                    {sentence}
                  </p>
                );
              })}
            </article>

            {/* Questions Pane */}
            <div style={{ display: 'grid', gap: 14 }}>
              {activeReading.questions.map((q, qIdx) => {
                const picked = readAnswers[q.id];
                const checked = Boolean(readChecked[q.id]);
                const correct = picked === q.correctIndex;
                return (
                  <div key={q.id} style={{ padding: 14, borderRadius: 14, border: '1px solid var(--border)', display: 'grid', gap: 10 }}>
                    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                      <span className="badge badge-slate">Q{qIdx + 1} · {q.type}</span>
                    </div>
                    <p style={{ margin: 0, fontWeight: 700, fontSize: 14.5, lineHeight: 1.5 }}>{q.statement}</p>
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                      {q.options.map((opt, oIdx) => (
                        <button
                          key={opt}
                          type="button"
                          className={`btn btn-sm ${picked === oIdx ? 'btn-primary' : 'btn-secondary'}`}
                          onClick={() => setReadAnswers((prev) => ({ ...prev, [q.id]: oIdx }))}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                    <div>
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        disabled={picked === undefined}
                        onClick={() => handleCheckReadingQ(q.id, q.correctIndex)}
                      >
                        <CheckCircle2 size={14} />
                        <span>{isThai ? 'ตรวจคำตอบข้อนี้' : 'Check answer'}</span>
                      </button>
                    </div>
                    {checked && (
                      <div style={{ padding: 10, borderRadius: 10, background: 'var(--surface-2, var(--surface))', display: 'grid', gap: 6 }}>
                        <strong style={{ color: correct ? 'var(--success)' : 'var(--danger)', fontSize: 13.5 }}>
                          {correct
                            ? isThai ? `ถูกต้อง (${q.options[q.correctIndex]}) — หลักฐานประโยค [${q.evidenceSentenceIndex + 1}]` : `Correct (${q.options[q.correctIndex]}) — Evidence Sentence [${q.evidenceSentenceIndex + 1}]`
                            : isThai ? `คำตอบคือ ${q.options[q.correctIndex]} — ดูหลักฐานประโยค [${q.evidenceSentenceIndex + 1}]` : `Answer: ${q.options[q.correctIndex]} — See Evidence Sentence [${q.evidenceSentenceIndex + 1}]`}
                        </strong>
                        <ol style={{ margin: 0, paddingLeft: 18, fontSize: 13.5, display: 'grid', gap: 4 }}>
                          {q.steps.map((st, si) => <li key={si}>{st[langKey]}</li>)}
                        </ol>
                        <small style={{ color: 'var(--ink-soft)' }}>
                          <strong>{isThai ? 'กับดัก: ' : 'Trap: '}</strong>{q.commonTrap[langKey]}
                        </small>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* WRITING STUDIO TAB */}
      {skill === 'WRITING' && (
        <section className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
            <div className="seg-tabs ielts-seg-fill">
              {writingForTrack.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  className={`seg-tab ${writeIdx === idx ? 'active' : ''}`}
                  onClick={() => {
                    setWriteIdx(idx);
                    setWriteTimer(p.timeLimitMin * 60);
                    setWriteRunning(false);
                    setShowWriteModels(false);
                  }}
                >
                  {p.task === 'TASK_2'
                    ? isThai ? 'Task 2 เรียงความ (40 นาที)' : 'Task 2 (40m)'
                    : state.track === 'ACADEMIC'
                      ? isThai ? 'Task 1 กราฟ (20 นาที)' : 'Task 1 Academic (20m)'
                      : isThai ? 'Task 1 จดหมาย GT (20 นาที)' : 'Task 1 GT Letter (20m)'}
                </button>
              ))}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span className="badge badge-teal mono"><Clock size={13} style={{ marginRight: 4 }} />{fmtClock(writeTimer)}</span>
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => setWriteRunning((r) => !r)}>
                {writeRunning ? <Pause size={14} /> : <Play size={14} />}
                <span>{writeRunning ? (isThai ? 'หยุดเวลา' : 'Pause') : isThai ? 'เริ่มจับเวลา' : 'Start timer'}</span>
              </button>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                aria-label="Reset writing timer"
                onClick={() => {
                  setWriteRunning(false);
                  setWriteTimer(activeWriting.timeLimitMin * 60);
                }}
              >
                <RotateCcw size={14} />
              </button>
            </div>
          </div>

          <div>
            <h2 style={{ fontSize: 18, fontWeight: 800 }}>{activeWriting.title[langKey]}</h2>
            {showThHint && (
              <small style={{ display: 'block', marginTop: 3, color: 'var(--teal-ink)', fontWeight: 600 }}>
                TH hint: {activeWriting.title.th}
              </small>
            )}
            <p style={{ fontSize: 14.5, lineHeight: 1.6, marginTop: 6 }}>{activeWriting.promptText}</p>
            {activeWriting.bullets && (
              <ul style={{ margin: '8px 0 0', paddingLeft: 20, fontSize: 14.2, lineHeight: 1.6 }}>
                {activeWriting.bullets.map((b) => <li key={b}>{b}</li>)}
              </ul>
            )}
          </div>

          {activeWriting.chartData && (
            <div className="course-table-scroll" role="region" aria-label={activeWriting.chartData.caption}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
                <caption style={{ textAlign: 'left', fontWeight: 700, marginBottom: 6 }}>{activeWriting.chartData.caption}</caption>
                <thead>
                  <tr>
                    {activeWriting.chartData.headers.map((h) => (
                      <th key={h} style={{ textAlign: 'left', padding: '8px 10px', borderBottom: '2px solid var(--border)' }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {activeWriting.chartData.rows.map((r, i) => (
                    <tr key={i}>
                      {r.map((cell, j) => (
                        <td key={j} style={{ padding: '8px 10px', borderBottom: '1px solid var(--border)' }}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div style={{ display: 'grid', gap: 8 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
              <strong style={{ fontSize: 13.5 }}>{isThai ? 'พื้นที่พิมพ์คำตอบ (จำลองหน้าจอสอบคอมพิวเตอร์)' : 'Computer-Test Writing Area'}</strong>
              <span className={`badge ${words >= activeWriting.minWords ? 'badge-teal' : 'badge-slate'} mono`}>
                {words} / {activeWriting.minWords}+ {isThai ? 'คำ' : 'words'}
              </span>
            </div>
            <textarea
              rows={9}
              value={draftText}
              onChange={(e) => {
                onSaveWritingDraft(activeWriting.id, { text: e.target.value, checkedRubric, updatedAt: Date.now() });
              }}
              placeholder={isThai ? 'เริ่มวางโครงและพิมพ์คำตอบของคุณที่นี่ (บันทึกอัตโนมัติในเครื่อง)...' : 'Plan and write your response here (auto-saved locally)...'}
              style={{
                width: '100%',
                padding: 14,
                borderRadius: 12,
                border: '1px solid var(--border-strong)',
                background: 'var(--surface)',
                color: 'var(--ink)',
                fontFamily: 'inherit',
                fontSize: 15,
                lineHeight: 1.65
              }}
            />
          </div>

          {/* Official 4-Criterion Self-Audit Checklist (No fabricated AI band scores!) */}
          <div style={{ padding: 14, borderRadius: 12, border: '1px solid var(--border)', background: 'var(--surface-2, var(--surface))', display: 'grid', gap: 8 }}>
            <strong style={{ fontSize: 14, color: 'var(--teal-ink)' }}>
              {isThai ? 'เช็กลิสต์ตรวจงานตามเกณฑ์ทางการ 4 ด้าน (ตรวจด้วยตนเอง — ไม่สร้าง Band ปลอม)' : 'Official 4-Criterion Self-Audit Checklist (No fabricated band scores)'}
            </strong>
            {activeWriting.rubricChecks.map((rc) => {
              const checked = checkedRubric.includes(rc.id);
              return (
                <label key={rc.id} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontSize: 13.8, cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => {
                      const next = checked ? checkedRubric.filter((x) => x !== rc.id) : [...checkedRubric, rc.id];
                      onSaveWritingDraft(activeWriting.id, { text: draftText, checkedRubric: next, updatedAt: Date.now() });
                    }}
                  />
                  <span><span className="badge badge-slate" style={{ marginRight: 6 }}>{rc.criterion}</span>{rc.label[langKey]}</span>
                </label>
              );
            })}
          </div>

          <div>
            <button type="button" className="btn btn-secondary" onClick={() => setShowWriteModels((v) => !v)}>
              {showWriteModels
                ? isThai ? 'ซ่อนแผนเขียน & ตัวอย่าง Band 6 vs Band 8.5' : 'Hide plan & Band 6 vs. 8.5 models'
                : isThai ? 'เปิดแผนเขียน & เปรียบเทียบ Band 6.0 vs Band 8.5' : 'Reveal plan & Band 6.0 vs. 8.5 models'}
            </button>
          </div>

          {showWriteModels && (
            <div style={{ display: 'grid', gap: 14 }}>
              <div style={{ padding: 14, borderRadius: 12, border: '1px solid var(--border)' }}>
                <strong>{isThai ? 'แผนวางโครง 5 นาที' : '5-Minute Structural Plan'}</strong>
                <ol style={{ margin: '8px 0 0', paddingLeft: 20, fontSize: 14, display: 'grid', gap: 6 }}>
                  {activeWriting.planSteps.map((s, i) => <li key={i}>{s[langKey]}</li>)}
                </ol>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 12 }}>
                <div style={{ padding: 14, borderRadius: 12, border: '1px solid var(--danger)', background: 'var(--danger-soft, rgba(185,28,28,0.05))' }}>
                  <strong style={{ color: 'var(--danger)' }}>{isThai ? 'ตัวอย่างระดับ Band 6.0 (จุดที่ควรแก้)' : 'Band 6.0 Sample'}</strong>
                  <p style={{ fontSize: 13.8, lineHeight: 1.6, whiteSpace: 'pre-line' }}>{activeWriting.band6Sample}</p>
                  <small style={{ color: 'var(--ink-soft)' }}><strong>{isThai ? 'จุดอ่อน: ' : 'Why capped: '}</strong>{activeWriting.band6Issues[langKey]}</small>
                </div>
                <div style={{ padding: 14, borderRadius: 12, border: '1px solid var(--success)', background: 'var(--success-soft, rgba(15,118,110,0.06))' }}>
                  <strong style={{ color: 'var(--success)' }}>{isThai ? 'ต้นแบบระดับ Band 8.5' : 'Band 8.5 Reference Model'}</strong>
                  <p style={{ fontSize: 13.8, lineHeight: 1.65, whiteSpace: 'pre-line' }}>{activeWriting.band8Model}</p>
                  <small style={{ color: 'var(--ink-soft)' }}><strong>{isThai ? 'จุดเด่น: ' : 'Why Band 8.5: '}</strong>{activeWriting.band8Strengths[langKey]}</small>
                </div>
              </div>
            </div>
          )}
        </section>
      )}

      {/* SPEAKING LAB TAB */}
      {skill === 'SPEAKING' && (
        <section className="card" style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
            <div className="seg-tabs ielts-seg-fill">
              {IELTS_SPEAKING_PROMPTS.map((sp, idx) => (
                <button
                  key={sp.id}
                  type="button"
                  className={`seg-tab ${speakIdx === idx ? 'active' : ''}`}
                  onClick={() => {
                    setSpeakIdx(idx);
                    setSpeakPhase(sp.prepSec > 0 ? 'prep' : 'speak');
                    setSpeakTimer(sp.prepSec > 0 ? sp.prepSec : sp.speakSec);
                    setSpeakRunning(false);
                    setSpeakChecks([]);
                    setShowSpeakModel(false);
                    setSpeakSavedMsg(false);
                  }}
                >
                  {isThai ? `พาร์ท ${sp.part}` : `Part ${sp.part}`}
                </button>
              ))}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span className="badge badge-teal mono">
                {speakPhase === 'prep' ? (isThai ? 'ช่วงเตรียมตัว' : 'Prep') : isThai ? 'พูดจริง' : 'Speak'} · {fmtClock(speakTimer)}
              </span>
              <button type="button" className="btn btn-primary btn-sm" onClick={() => setSpeakRunning((r) => !r)}>
                {speakRunning ? <Pause size={14} /> : <Play size={14} />}
                <span>{speakRunning ? (isThai ? 'หยุด' : 'Pause') : isThai ? 'เริ่มจับเวลา' : 'Start'}</span>
              </button>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                aria-label="Reset speaking timer"
                onClick={() => {
                  setSpeakRunning(false);
                  setSpeakPhase(activeSpeaking.prepSec > 0 ? 'prep' : 'speak');
                  setSpeakTimer(activeSpeaking.prepSec > 0 ? activeSpeaking.prepSec : activeSpeaking.speakSec);
                }}
              >
                <RotateCcw size={14} />
              </button>
            </div>
          </div>

          <div style={{ padding: 16, borderRadius: 14, border: '1.5px solid var(--teal)', background: 'var(--teal-soft)' }}>
            <span className="badge badge-teal">{isThai ? `Speaking พาร์ท ${activeSpeaking.part}` : `Speaking Part ${activeSpeaking.part}`}</span>
            <h2 style={{ fontSize: 18, fontWeight: 800, marginTop: 6 }}>{activeSpeaking.promptText}</h2>
            {showThHint && (
              <small style={{ display: 'block', marginTop: 4, color: 'var(--teal-ink)', fontWeight: 600 }}>
                TH hint: {activeSpeaking.pronunciationFocus.th}
              </small>
            )}
            {activeSpeaking.bullets && (
              <ul style={{ margin: '8px 0 0', paddingLeft: 20, fontSize: 14.5, lineHeight: 1.6 }}>
                {activeSpeaking.bullets.map((b) => <li key={b}>{b}</li>)}
              </ul>
            )}
          </div>

          {/* Part 2 4-Box Keyword Scratchpad */}
          {activeSpeaking.part === 2 && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 10 }}>
              {[
                isThai ? '1. Setup (20 วิ · อดีต)' : '1. Setup (20s · Past)',
                isThai ? '2. Core Story (45 วิ · เหตุการณ์)' : '2. Core Story (45s · Details)',
                isThai ? '3. Impact (30 วิ · ปัจจุบัน)' : '3. Impact (30s · Present)',
                isThai ? '4. Future (25 วิ · อนาคต)' : '4. Future (25s · Conditional)'
              ].map((lbl, idx) => (
                <label key={lbl} style={{ display: 'grid', gap: 4, fontSize: 12.5, fontWeight: 700 }}>
                  {lbl}
                  <input
                    type="text"
                    value={cueBoxes[idx]}
                    onChange={(e) => setCueBoxes((prev) => prev.map((v, i) => (i === idx ? e.target.value : v)))}
                    placeholder={isThai ? 'จดเฉพาะ 2–3 คีย์เวิร์ด...' : '2–3 keywords only...'}
                    style={{ padding: '8px 10px', borderRadius: 8, border: '1px solid var(--border-strong)', background: 'var(--surface)', color: 'var(--ink)' }}
                  />
                </label>
              ))}
            </div>
          )}

          <div style={{ padding: 14, borderRadius: 12, border: '1px solid var(--border)', background: 'var(--coral-soft)' }}>
            <strong style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13.5, color: 'var(--coral-ink)' }}>
              <AlertTriangle size={15} />
              {isThai ? 'โฟกัสการออกเสียงคนไทย (Pronunciation 25%)' : 'Thai L1 Pronunciation Focus (25%)'}
            </strong>
            <p style={{ margin: '6px 0 0', fontSize: 14, lineHeight: 1.55 }}>{activeSpeaking.pronunciationFocus[langKey]}</p>
          </div>

          <div style={{ display: 'grid', gap: 8 }}>
            {activeSpeaking.selfChecks.map((sc, idx) => {
              const on = speakChecks.includes(idx);
              return (
                <label key={idx} style={{ display: 'flex', gap: 8, alignItems: 'center', fontSize: 14, cursor: 'pointer' }}>
                  <input
                    type="checkbox"
                    checked={on}
                    onChange={() => setSpeakChecks((prev) => (on ? prev.filter((x) => x !== idx) : [...prev, idx]))}
                  />
                  <span>{sc[langKey]}</span>
                </label>
              );
            })}
          </div>

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                onLogSpeaking({
                  promptId: activeSpeaking.id,
                  part: activeSpeaking.part,
                  durationSec: Math.max(10, activeSpeaking.speakSec - (speakPhase === 'speak' ? speakTimer : activeSpeaking.speakSec)),
                  checkedCount: speakChecks.length
                });
                setSpeakSavedMsg(true);
              }}
            >
              <CheckCircle2 size={16} />
              <span>{isThai ? 'บันทึกรอบฝึกพูด (+25 XP)' : 'Log speaking session (+25 XP)'}</span>
            </button>
            <button type="button" className="btn btn-secondary" onClick={() => setShowSpeakModel((v) => !v)}>
              {showSpeakModel ? (isThai ? 'ซ่อนตัวอย่าง Band 8.5' : 'Hide Band 8.5 model') : isThai ? 'ดูตัวอย่าง Band 6 vs Band 8.5' : 'Compare Band 6 vs. Band 8.5'}
            </button>
            {speakSavedMsg && <small style={{ color: 'var(--success)', fontWeight: 700 }}>{isThai ? 'บันทึกเรียบร้อย!' : 'Session logged!'}</small>}
          </div>

          {showSpeakModel && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 12 }}>
              <div style={{ padding: 14, borderRadius: 12, border: '1px solid var(--danger)', background: 'var(--danger-soft, rgba(185,28,28,0.05))' }}>
                <strong style={{ color: 'var(--danger)' }}>{isThai ? 'ตัวอย่างคำตอบระดับ Band 6.0' : 'Band 6.0 Reply'}</strong>
                <p style={{ fontSize: 14, lineHeight: 1.6 }}>{activeSpeaking.band6Sample}</p>
              </div>
              <div style={{ padding: 14, borderRadius: 12, border: '1px solid var(--success)', background: 'var(--success-soft, rgba(15,118,110,0.06))' }}>
                <strong style={{ color: 'var(--success)' }}>{isThai ? 'ต้นแบบคำตอบระดับ Band 8.5' : 'Band 8.5 Natural Model'}</strong>
                <p style={{ fontSize: 14, lineHeight: 1.65 }}>{activeSpeaking.band8Model}</p>
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
};
