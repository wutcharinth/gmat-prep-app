import React from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Brain,
  Cloud,
  Flame,
  Headphones,
  Target,
  Timer,
  TrendingUp,
  CheckCircle2,
  Trophy,
  Zap,
  Sparkles,
  UserCheck
} from 'lucide-react';
import type { NavTab, StudyTrack, UserState } from '../types/gmat';
import type { SignedInUser } from '../components/GoogleSignInPanel';
import { StudyOwlMascot } from '../components/StudyOwlMascot';
import { computeFocusTotalScore, estimateSectionScore, getFocusPercentile } from '../utils/catEngine';
import { CURRICULUM_LESSONS } from '../data/curriculum';

interface HomeViewProps {
  state: UserState;
  user: SignedInUser | null;
  onNavigate: (tab: NavTab) => void;
  onOpenExamGuide: () => void;
  onOpenAudioHub?: () => void;
  onOpenSignIn: () => void;
  onReplayOnboarding?: () => void;
  onSelectTrack: (track: StudyTrack) => void;
  onUpdateTargetScore: (score: number) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  state,
  user,
  onNavigate,
  onOpenExamGuide,
  onOpenAudioHub,
  onOpenSignIn,
  onReplayOnboarding,
  onSelectTrack,
  onUpdateTargetScore
}) => {
  const isThai = state.languageMode === 'TH_ASSIST';
  const qr = estimateSectionScore(state.attempts, 'QR');
  const vr = estimateSectionScore(state.attempts, 'VR');
  const di = estimateSectionScore(state.attempts, 'DI');
  const total = computeFocusTotalScore(qr, vr, di);
  const percentile = getFocusPercentile(total);
  const gap = Math.max(0, state.targetScore - total);

  const lessonPct = Math.round((state.completedLessons.length / CURRICULUM_LESSONS.length) * 100);
  const wrongCount = state.attempts.filter((a) => !a.isCorrect).length;
  const correctCount = state.attempts.filter((a) => a.isCorrect).length;
  const weeklyHoursDone = Math.round((state.studyMinutesLogged / 60) * 10) / 10;

  // Gamification XP, Level & Rank
  const xp =
    state.completedLessons.length * 40 +
    correctCount * 20 +
    state.attempts.length * 5 +
    Object.keys(state.sm2States).length * 15 +
    state.mockResults.length * 120;
  const level = Math.floor(xp / 150) + 1;
  const xpInLevel = xp % 150;
  const xpPct = Math.round((xpInLevel / 150) * 100);

  const rankTitle =
    total >= 705
      ? '705+ Elite'
      : total >= 675
        ? '675+ Contender'
        : total >= 635
          ? '655+ Tactician'
          : 'Rising Strategist';

  const dailyQuests = [
    {
      id: 'q-lesson',
      title: isThai ? 'เรียนจบบทเรียนแบบภาพอย่างน้อย 1 บท' : 'Complete 1 Visual Concept Lesson',
      xp: '+40 XP',
      done: state.completedLessons.length >= 1,
      action: () => onNavigate('learn')
    },
    {
      id: 'q-drill',
      title: isThai ? 'ฝึกโจทย์ปรับระดับอย่างน้อย 3 ข้อ' : 'Solve 3 Adaptive Practice Questions',
      xp: '+60 XP',
      done: state.attempts.length >= 3,
      action: () => onNavigate('practice')
    },
    {
      id: 'q-mock',
      title: isThai ? 'ลองทำข้อสอบจำลอง CAT หรือบันทึก mba.com' : 'Run 1 CAT Mock or Log mba.com Score',
      xp: '+120 XP',
      done: state.mockResults.length >= 1 || state.officialMocks.length >= 1,
      action: () => onNavigate('mocks')
    }
  ];
  const questsDone = dailyQuests.filter((q) => q.done).length;

  const badges = [
    { id: 'b1', icon: <Zap size={12} />, label: isThai ? 'เริ่มต้นไว' : 'First Step', unlocked: state.completedLessons.length >= 1 || state.attempts.length >= 1 },
    { id: 'b2', icon: <Target size={12} />, label: isThai ? 'แม่นระดับ 700+' : '700+ Sniper', unlocked: state.attempts.some((a) => a.isCorrect && a.difficultyRating >= 675) },
    { id: 'b3', icon: <Brain size={12} />, label: isThai ? 'นักปราบจุดอ่อน' : 'Error Hunter', unlocked: state.attempts.some((a) => Boolean(a.rootCause)) },
    { id: 'b4', icon: <Trophy size={12} />, label: isThai ? 'ผู้พิชิต CAT' : 'CAT Finisher', unlocked: state.mockResults.length >= 1 }
  ];

  const phases = [
    {
      num: '1',
      weeks: isThai ? 'สัปดาห์ 1–4' : 'Weeks 1–4',
      title: isThai ? 'ปูพื้นฐาน & ทางลัด' : 'Foundation & Shortcuts',
      desc: isThai
        ? 'เรียนคอร์สเร่งรัด 20 ชม. อธิบายไทย เก็บสูตรสำคัญและกับดักที่คนไทยมักพลาด'
        : '20-hr Thai-assisted core logic, Quant formulas, CR frameworks, and DI shortcuts.',
      done: lessonPct >= 50,
      action: () => onNavigate('learn')
    },
    {
      num: '2',
      weeks: isThai ? 'สัปดาห์ 4' : 'Week 4',
      title: isThai ? 'สอบวัดระดับตั้งต้น' : 'Baseline Diagnostic',
      desc: isThai
        ? 'ทำข้อสอบวัดระดับในแอป + บันทึกผลชุดฟรี mba.com เพื่อหาจุดอ่อนจริง'
        : 'Run a calibrated diagnostic mock + log free mba.com Starter Kit Exam 1.',
      done: state.mockResults.length > 0 || state.officialMocks.length > 0,
      action: () => onNavigate('mocks')
    },
    {
      num: '3',
      weeks: isThai ? 'สัปดาห์ 5–14' : 'Weeks 5–14',
      title: isThai ? 'เจาะจุดอ่อนระดับ 700+' : 'Targeted 700+ Mastery',
      desc: isThai
        ? 'ฝึกโจทย์ปรับความยาก สร้างควิซเอง ทบทวนสมุดข้อผิด และฟังเสียงสรุปทุกวัน'
        : 'Adaptive 655–705+ drills, Custom Quiz Builder, Smart Error Log & SM-2 flashcards.',
      done: state.attempts.length >= 30,
      action: () => onNavigate('practice')
    },
    {
      num: '4',
      weeks: isThai ? 'สัปดาห์ 15–18' : 'Weeks 15–18',
      title: isThai ? 'สอบจำลอง CAT & จับเวลาจริง' : 'CAT Mocks & Official',
      desc: isThai
        ? 'ทำข้อสอบจำลองปรับระดับ 6 ชุด ควบคู่กับ mba.com 1–6 จนคะแนนนิ่งที่ 675–705+'
        : '6 full adaptive CAT mocks + side-by-side Official mba.com Exams 1–6 calibration.',
      done: total >= 675,
      action: () => onNavigate('mocks')
    }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* Personalized Greeting Header */}
      <div className="page-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <StudyOwlMascot mood={total >= 675 ? 'celebrate' : 'hero'} size={66} isThai={isThai} />
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4, flexWrap: 'wrap' }}>
              <span className="badge badge-teal">
                <Trophy size={12} /> Lv.{level} • {rankTitle}
              </span>
              {user ? (
                <span className="badge badge-success">
                  <UserCheck size={12} /> {user.email}
                </span>
              ) : (
                <button type="button" className="badge badge-amber" onClick={onOpenSignIn} style={{ cursor: 'pointer' }}>
                  <Cloud size={12} /> {isThai ? 'เข้าสู่ระบบเพื่อบันทึกอัตโนมัติ' : 'Sign in to Cloud Sync'}
                </button>
              )}
            </div>
            <h1 className="page-title">
              {user
                ? isThai
                  ? `สวัสดีคุณ ${user.name} — ลุยสู่ ${state.targetScore}+ กัน!`
                  : `Welcome back, ${user.name} — Road to ${state.targetScore}+`
                : isThai
                  ? `แดชบอร์ดเตรียมสอบ GMAT Focus สู่ ${state.targetScore}+`
                  : `GMAT Focus ${state.targetScore}+ Personal Dashboard`}
            </h1>
            <p className="page-sub">
              {isThai
                ? 'กดที่นกฮูกเพื่อดูเทคนิคสั้นๆ ได้เลย — เรียนจากภาพประกอบ ฝึกทำโจทย์ และจับเวลาสอบจริงได้ครบในที่เดียว'
                : 'Tap the Study Owl for quick GMAT tips — visual lessons, adaptive practice, and timed CAT mocks in one place.'}
            </p>
          </div>
        </div>

        <div className="seg-tabs" role="group" aria-label="Study Track">
          <button
            type="button"
            className={`seg-tab ${state.studyTrack === 'FAST_TRACK' ? 'active' : ''}`}
            onClick={() => onSelectTrack('FAST_TRACK')}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}
          >
            <Zap size={13} />
            {isThai ? 'เร่งรัด 20 ชม.' : 'Fast-Track (20h)'}
          </button>
          <button
            type="button"
            className={`seg-tab ${state.studyTrack === 'DEEP_MASTERY' ? 'active' : ''}`}
            onClick={() => onSelectTrack('DEEP_MASTERY')}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}
          >
            <Target size={13} />
            {isThai ? 'เจาะลึก 3–6 เดือน' : 'Deep Mastery (3–6 Mo)'}
          </button>
        </div>
      </div>

      {/* Core 3-Step Flow: Learn -> Practice -> Mock Exam */}
      <div className="core-loop-strip" aria-label="Core Study Flow">
        <button
          type="button"
          className={`loop-step-btn ${state.completedLessons.length === 0 ? 'primary' : ''}`}
          onClick={() => onNavigate('learn')}
        >
          <span className="loop-num">1</span>
          <div>
            <strong style={{ display: 'block', fontSize: 14 }}>{isThai ? 'เรียนรู้ (บทเรียนภาพ)' : '1. Learn Visually'}</strong>
            <span style={{ fontSize: 12, color: 'var(--muted)' }}>
              {isThai ? `${state.completedLessons.length}/${CURRICULUM_LESSONS.length} บท • สูตร & กับดัก` : `${state.completedLessons.length}/${CURRICULUM_LESSONS.length} lessons • Diagrams`}
            </span>
          </div>
        </button>

        <button
          type="button"
          className={`loop-step-btn ${state.completedLessons.length > 0 && state.attempts.length < 10 ? 'primary' : ''}`}
          onClick={() => onNavigate('practice')}
        >
          <span className="loop-num">2</span>
          <div>
            <strong style={{ display: 'block', fontSize: 14 }}>{isThai ? 'ฝึกโจทย์ปรับระดับ' : '2. Practice Drills'}</strong>
            <span style={{ fontSize: 12, color: 'var(--muted)' }}>
              {isThai ? `${state.attempts.length} ข้อที่ฝึก • ครบ 8 แบบ` : `${state.attempts.length} solved • 8 formats`}
            </span>
          </div>
        </button>

        <button
          type="button"
          className={`loop-step-btn ${state.attempts.length >= 10 ? 'primary' : ''}`}
          onClick={() => onNavigate('mocks')}
        >
          <span className="loop-num">3</span>
          <div>
            <strong style={{ display: 'block', fontSize: 14 }}>{isThai ? 'สอบจำลอง CAT' : '3. CAT Mock Exam'}</strong>
            <span style={{ fontSize: 12, color: 'var(--muted)' }}>
              {isThai ? `${state.mockResults.length}/6 ชุด • จับเวลาจริง` : `${state.mockResults.length}/6 mocks • 3-edit review`}
            </span>
          </div>
        </button>
      </div>

      {/* Encouraging Sign-In & Cross-Device Sync Banner (hidden once signed in) */}
      {!user && (
        <div className="signin-encourage-banner">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, flex: 1, minWidth: 220 }}>
            <div className="signin-encourage-icon">
              <Cloud size={20} />
            </div>
            <div>
              <strong style={{ display: 'block', fontSize: 14.5, color: 'var(--ink)' }}>
                {isThai
                  ? `บันทึกสถิติสู่ ${state.targetScore}+ ข้ามมือถือและคอมพ์อัตโนมัติ`
                  : `Keep your ${state.targetScore}+ progress safe across phone & desktop`}
              </strong>
              <span style={{ fontSize: 12.8, color: 'var(--muted)' }}>
                {isThai
                  ? 'เข้าสู่ระบบ Google ใน 1 คลิก — เก็บ XP บทเรียน สมุดข้อผิด และผลสอบ CAT ฟรีตลอดชีพ'
                  : '1-tap Google Sign-In auto-saves your streak, lessons, Error Log & CAT mocks for free.'}
              </span>
            </div>
          </div>
          <button
            type="button"
            className="btn btn-primary btn-sm btn-sheen hover-lift"
            onClick={onOpenSignIn}
            style={{ whiteSpace: 'nowrap' }}
          >
            <Cloud size={14} />
            <span>{isThai ? 'เข้าสู่ระบบด้วย Google' : 'Sign in with Google'}</span>
            <ArrowRight size={14} />
          </button>
        </div>
      )}

      {/* Hero Score & Daily Momentum Quests */}
      <div className="grid-2">
        <div
          className="card-elevated"
          style={{
            background: 'linear-gradient(145deg, var(--navy) 0%, var(--navy-2) 100%)',
            color: '#FFFFFF',
            border: 'none',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: 16
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
            <div>
              <span style={{ fontSize: 12.5, fontWeight: 700, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: 0.8 }}>
                {isThai ? 'คาดการณ์คะแนน GMAT Focus' : 'Projected GMAT Focus Score'}
              </span>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginTop: 4 }}>
                <span className="mono" style={{ fontSize: 48, fontWeight: 800, lineHeight: 1, color: '#2DD4BF' }}>
                  {total}
                </span>
                <span style={{ fontSize: 14, color: '#CBD5E1', fontWeight: 600 }}>
                  ({percentile}
                  {percentile % 100 >= 11 && percentile % 100 <= 13
                    ? 'th'
                    : percentile % 10 === 1
                      ? 'st'
                      : percentile % 10 === 2
                        ? 'nd'
                        : percentile % 10 === 3
                          ? 'rd'
                          : 'th'}{' '}
                  percentile)
                </span>
              </div>
            </div>

            <div style={{ textAlign: 'right' }}>
              <label htmlFor="target-score-select" style={{ fontSize: 11.5, color: '#94A3B8', display: 'block', marginBottom: 4 }}>
                {isThai ? 'เป้าหมายคะแนน' : 'Target Score'}
              </label>
              <select
                id="target-score-select"
                value={state.targetScore}
                onChange={(e) => onUpdateTargetScore(Number(e.target.value))}
                style={{
                  background: 'rgba(255,255,255,0.12)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  color: '#FFFFFF',
                  borderRadius: 8,
                  padding: '5px 10px',
                  fontWeight: 700,
                  fontSize: 14
                }}
              >
                {[655, 675, 685, 695, 705, 715, 735].map((s) => (
                  <option key={s} value={s} style={{ color: '#0F172A' }}>{s}+</option>
                ))}
              </select>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
            {[
              { code: 'QR', name: 'Quant', score: qr, target: 85 },
              { code: 'VR', name: 'Verbal', score: vr, target: 84 },
              { code: 'DI', name: 'Data Insights', score: di, target: 83 }
            ].map((sec) => (
              <div
                key={sec.code}
                style={{
                  background: 'rgba(255,255,255,0.08)',
                  borderRadius: 12,
                  padding: '10px 12px'
                }}
              >
                <div style={{ fontSize: 11.5, color: '#94A3B8', fontWeight: 700 }}>{sec.name}</div>
                <div className="mono" style={{ fontSize: 22, fontWeight: 800, color: '#FFFFFF', marginTop: 2 }}>
                  {sec.score}
                  <span style={{ fontSize: 11.5, color: '#2DD4BF', marginLeft: 4 }}>/{sec.target}</span>
                </div>
              </div>
            ))}
          </div>

          <div style={{ fontSize: 13.5, color: '#CBD5E1', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              {gap === 0 ? (
                <>
                  <Trophy size={15} color="#2DD4BF" />
                  <span>{isThai ? 'ถึงเป้าหมายแล้ว! รักษาความสม่ำเสมอด้วย CAT Mocks' : 'Target reached! Lock consistency with CAT Mocks.'}</span>
                </>
              ) : isThai ? (
                `อีก ${gap} คะแนนจะถึงเป้า ${state.targetScore}+`
              ) : (
                `${gap} points to reach your ${state.targetScore}+ goal`
              )}
            </span>
            <button type="button" className="btn btn-primary btn-sm" onClick={() => onNavigate('practice')}>
              {isThai ? 'เริ่มฝึกเลย' : 'Start Drill'} <ArrowRight size={14} />
            </button>
          </div>
        </div>

        {/* Gamified Momentum & Daily Quests Card */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 14 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <div style={{ background: 'var(--surface-2)', padding: '12px 14px', borderRadius: 12, border: '1px solid var(--border)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 5, color: 'var(--coral)', fontWeight: 700, fontSize: 12 }}>
                <Flame size={14} /> {isThai ? 'สถิติต่อเนื่อง' : 'Momentum Streak'}
              </div>
              <div className="mono" style={{ fontSize: 22, fontWeight: 800, marginTop: 2 }}>
                {state.streakDays} {isThai ? 'วัน' : 'days'}
              </div>
            </div>

            <div style={{ background: 'var(--surface-2)', padding: '12px 14px', borderRadius: 12, border: '1px solid var(--border)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 5, color: 'var(--teal)', fontWeight: 700, fontSize: 12 }}>
                <Zap size={14} /> {isThai ? `เลเวล ${level} (${xp} XP)` : `Level ${level} (${xp} XP)`}
              </div>
              <div className="progress-track" style={{ marginTop: 10 }}>
                <div className="progress-fill" style={{ width: `${Math.max(8, xpPct)}%` }} />
              </div>
              <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 4 }}>
                {150 - xpInLevel} XP {isThai ? 'สู่เลเวลถัดไป' : 'to next level'}
              </div>
            </div>
          </div>

          {/* Daily Momentum Quests */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: 13, fontWeight: 800 }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                <Sparkles size={14} color="var(--teal)" />
                {isThai ? 'ภารกิจสร้างโมเมนตัมวันนี้' : 'Today’s Momentum Quests'}
              </span>
              <span className="badge badge-teal">{questsDone}/3</span>
            </div>
            {dailyQuests.map((q) => (
              <button
                key={q.id}
                type="button"
                onClick={q.action}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 8,
                  padding: '9px 12px',
                  borderRadius: 10,
                  background: q.done ? 'var(--success-soft)' : 'var(--surface-2)',
                  border: `1px solid ${q.done ? 'var(--success)' : 'var(--border)'}`,
                  fontSize: 13,
                  textAlign: 'left',
                  width: '100%'
                }}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 600 }}>
                  <CheckCircle2 size={15} color={q.done ? 'var(--success)' : 'var(--muted)'} />
                  <span style={{ textDecoration: q.done ? 'line-through' : 'none', opacity: q.done ? 0.8 : 1 }}>{q.title}</span>
                </span>
                <span className="mono" style={{ fontSize: 11.5, fontWeight: 800, color: 'var(--teal)' }}>{q.xp}</span>
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-primary btn-sm" onClick={onOpenExamGuide}>
              <BookOpen size={14} /> {isThai ? 'คู่มือสอบ GMAT 2026' : '2026 GMAT Guide'}
            </button>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => (onOpenAudioHub ? onOpenAudioHub() : onNavigate('learn'))}>
              <Headphones size={14} /> {isThai ? 'พอดแคสต์ & โหมดฟังเดินทาง' : 'Audio Hub & Commute'}
            </button>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => onNavigate('practice')}>
              <Target size={14} /> {isThai ? `สมุดข้อผิด (${wrongCount})` : `Error Log (${wrongCount})`}
            </button>
            {onReplayOnboarding && (
              <button type="button" className="btn btn-ghost btn-sm" onClick={onReplayOnboarding}>
                <Sparkles size={14} /> {isThai ? 'ดูแนะนำแอป' : 'Replay Tour'}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Achievements & Weekly Study Bar */}
      <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <strong style={{ fontSize: 14, display: 'flex', alignItems: 'center', gap: 6 }}>
            <Award size={16} color="var(--coral)" /> {isThai ? 'เหรียญความสำเร็จ:' : 'Achievements:'}
          </strong>
          {badges.map((b) => (
            <span
              key={b.id}
              className={`badge ${b.unlocked ? 'badge-teal' : 'badge-muted'}`}
              style={{ opacity: b.unlocked ? 1 : 0.55 }}
            >
              {b.icon} {b.label}
            </span>
          ))}
        </div>
        <div style={{ fontSize: 13, color: 'var(--muted)', display: 'flex', alignItems: 'center', gap: 6 }}>
          <TrendingUp size={15} color="var(--teal)" />
          <span>
            {isThai ? `สัปดาห์นี้: ${weeklyHoursDone} / ${state.weeklyHoursGoal} ชม. • บทเรียน ${lessonPct}%` : `Weekly: ${weeklyHoursDone}/${state.weeklyHoursGoal}h • Lessons ${lessonPct}%`}
          </span>
        </div>
      </div>

      {/* 4-Phase Hybrid Roadmap */}
      <section>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
          <h2 style={{ fontSize: 19, fontWeight: 800 }}>
            {isThai ? 'เส้นทางเตรียมสอบ 4 ขั้นตอน (Hybrid Strategy)' : '4-Phase Hybrid Study Roadmap'}
          </h2>
          <span className="badge badge-teal">
            <Award size={13} /> {isThai ? 'กลยุทธ์สู่ 675–705+' : '675–705+ Blueprint'}
          </span>
        </div>

        <div className="grid-4">
          {phases.map((p) => (
            <div
              key={p.num}
              className="card"
              style={{
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: 12
              }}
            >
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                  <span className={`badge ${p.done ? 'badge-success' : 'badge-teal'}`}>
                    {p.done && <CheckCircle2 size={12} />}
                    {isThai ? `ขั้นที่ ${p.num}` : `Phase ${p.num}`}
                  </span>
                  <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--muted)' }}>{p.weeks}</span>
                </div>
                <strong style={{ display: 'block', fontSize: 15.5, marginBottom: 5 }}>{p.title}</strong>
                <p style={{ fontSize: 13.5, color: 'var(--muted)', lineHeight: 1.5 }}>{p.desc}</p>
              </div>
              <button type="button" className="btn btn-secondary btn-sm" onClick={p.action} style={{ alignSelf: 'flex-start' }}>
                {isThai ? 'เข้าสู่ขั้นนี้' : 'Open Phase'} <ArrowRight size={13} />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Quick Action Cards */}
      <div className="grid-3">
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 800, fontSize: 16 }}>
            <BookOpen size={18} color="var(--teal)" />
            <span>{isThai ? 'บทเรียนแบบภาพ & คลังสูตรลัด' : 'Visual Lessons & Formula Vault'}</span>
          </div>
          <p style={{ fontSize: 13.5, color: 'var(--muted)' }}>
            {isThai
              ? 'แผนภาพเคลื่อนไหวทุกบท เข้าใจง่ายจำแม่น พร้อมคำอธิบายไทยและเสียงสรุปตอนเดินทาง'
              : 'Animated visual diagrams for every topic, Thai trap callouts, and audio briefings.'}
          </p>
          <button type="button" className="btn btn-secondary btn-sm" style={{ alignSelf: 'flex-start' }} onClick={() => onNavigate('learn')}>
            {isThai ? 'เปิดบทเรียน' : 'Browse Lessons'}
          </button>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 800, fontSize: 16 }}>
            <Target size={18} color="var(--coral)" />
            <span>{isThai ? 'คลังโจทย์ปรับระดับ + ควิซเอง' : 'Adaptive Bank & Custom Quiz'}</span>
          </div>
          <p style={{ fontSize: 13.5, color: 'var(--muted)' }}>
            {isThai
              ? 'ฝึกโจทย์ครบทั้ง 8 รูปแบบ GMAT Focus พร้อมเครื่องคิดเลข DI และระบบสร้างโจทย์เลขไม่ซ้ำ'
              : 'All 8 official GMAT Focus formats, DI calculator, parametric generator, and SM-2 flashcards.'}
          </p>
          <button type="button" className="btn btn-secondary btn-sm" style={{ alignSelf: 'flex-start' }} onClick={() => onNavigate('practice')}>
            {isThai ? 'เริ่มฝึกโจทย์' : 'Launch Practice'}
          </button>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 800, fontSize: 16 }}>
            <Timer size={18} color="var(--blue)" />
            <span>{isThai ? 'สอบจำลอง CAT 6 ชุด + mba.com' : '6 CAT Mocks + mba.com Log'}</span>
          </div>
          <p style={{ fontSize: 13.5, color: 'var(--muted)' }}>
            {isThai
              ? 'จำลองห้องสอบจริง เลือกลำดับพาร์ทได้ แก้คำตอบได้ 3 ข้อ/พาร์ท พร้อมบันทึกผลสอบ mba.com 1–6'
              : 'Authentic section order picker, 3-edit review screen, and Official mba.com 1–6 score tracker.'}
          </p>
          <button type="button" className="btn btn-secondary btn-sm" style={{ alignSelf: 'flex-start' }} onClick={() => onNavigate('mocks')}>
            {isThai ? 'เข้าห้องสอบจำลอง' : 'Open Mock Center'}
          </button>
        </div>
      </div>
    </div>
  );
};
