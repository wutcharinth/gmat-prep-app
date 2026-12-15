import React from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  Flame,
  Headphones,
  Target,
  Timer,
  TrendingUp,
  CheckCircle2
} from 'lucide-react';
import type { NavTab, StudyTrack, UserState } from '../types/gmat';
import { computeFocusTotalScore, estimateSectionScore, getFocusPercentile } from '../utils/catEngine';
import { CURRICULUM_LESSONS } from '../data/curriculum';

interface HomeViewProps {
  state: UserState;
  onNavigate: (tab: NavTab) => void;
  onOpenExamGuide: () => void;
  onReplayOnboarding?: () => void;
  onSelectTrack: (track: StudyTrack) => void;
  onUpdateTargetScore: (score: number) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  state,
  onNavigate,
  onOpenExamGuide,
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
  const weeklyHoursDone = Math.round((state.studyMinutesLogged / 60) * 10) / 10;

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
      <div className="page-header">
        <div>
          <h1 className="page-title">
            {isThai ? 'แผนเตรียมสอบ GMAT Focus สู่ 675–705+' : 'GMAT Focus 675–705+ Command Center'}
          </h1>
          <p className="page-sub">
            {isThai
              ? 'รวมจุดแข็งการปูพื้นฐานภาษาไทย + ระบบฝึกเข้มระดับโลก + เสียงพากย์ ElevenLabs'
              : 'Hybrid study system combining Thai-assisted foundation clarity with global 700+ adaptive mastery.'}
          </p>
        </div>

        <div className="seg-tabs" role="group" aria-label="Study Track">
          <button
            type="button"
            className={`seg-tab ${state.studyTrack === 'FAST_TRACK' ? 'active' : ''}`}
            onClick={() => onSelectTrack('FAST_TRACK')}
          >
            {isThai ? '⚡ เร่งรัด 20 ชม.' : '⚡ Fast-Track (20h)'}
          </button>
          <button
            type="button"
            className={`seg-tab ${state.studyTrack === 'DEEP_MASTERY' ? 'active' : ''}`}
            onClick={() => onSelectTrack('DEEP_MASTERY')}
          >
            {isThai ? '🎯 เจาะลึก 3–6 เดือน' : '🎯 Deep Mastery (3–6 Mo)'}
          </button>
        </div>
      </div>

      {/* Hero Score & Section Breakdown */}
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
                  ({percentile}th %ile)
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
            <span>
              {gap === 0
                ? isThai ? '🎉 ถึงเป้าหมายแล้ว! รักษาความสม่ำเสมอด้วย CAT Mocks' : '🎉 Target reached! Lock consistency with CAT Mocks.'
                : isThai ? `อีก ${gap} คะแนนจะถึงเป้า ${state.targetScore}+` : `${gap} points to reach your ${state.targetScore}+ goal`}
            </span>
            <button type="button" className="btn btn-primary btn-sm" onClick={() => onNavigate('practice')}>
              {isThai ? 'เริ่มฝึกเลย' : 'Start Drill'} <ArrowRight size={14} />
            </button>
          </div>
        </div>

        {/* Daily Study Stats & Quick Launch */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 14 }}>
          <div className="grid-2" style={{ gap: 12 }}>
            <div style={{ background: 'var(--surface-2)', padding: 14, borderRadius: 12, border: '1px solid var(--border)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--coral)', fontWeight: 700, fontSize: 12.5 }}>
                <Flame size={15} /> {isThai ? 'สถิติเรียนต่อเนื่อง' : 'Study Streak'}
              </div>
              <div className="mono" style={{ fontSize: 24, fontWeight: 800, marginTop: 4 }}>
                {state.streakDays} {isThai ? 'วัน' : 'days'}
              </div>
            </div>

            <div style={{ background: 'var(--surface-2)', padding: 14, borderRadius: 12, border: '1px solid var(--border)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--teal)', fontWeight: 700, fontSize: 12.5 }}>
                <TrendingUp size={15} /> {isThai ? 'ชั่วโมงฝึกสัปดาห์นี้' : 'Weekly Study'}
              </div>
              <div className="mono" style={{ fontSize: 24, fontWeight: 800, marginTop: 4 }}>
                {weeklyHoursDone}h <span style={{ fontSize: 13, color: 'var(--muted)' }}>/ {state.weeklyHoursGoal}h</span>
              </div>
            </div>
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, fontWeight: 700, marginBottom: 6 }}>
              <span>{isThai ? 'ความคืบหน้าบทเรียนหลัก' : 'Core Curriculum Progress'}</span>
              <span className="mono">{lessonPct}%</span>
            </div>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${lessonPct}%` }} />
            </div>
          </div>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            <button type="button" className="btn btn-primary btn-sm" onClick={onOpenExamGuide}>
              <BookOpen size={14} /> {isThai ? 'คู่มือสอบ GMAT 2026' : '2026 GMAT Guide'}
            </button>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => onNavigate('learn')}>
              <Headphones size={14} /> {isThai ? 'โหมดฟังสรุปเดินทาง' : 'Commute Audio'}
            </button>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => onNavigate('practice')}>
              <Target size={14} /> {isThai ? `สมุดข้อผิด (${wrongCount})` : `Error Log (${wrongCount})`}
            </button>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => onNavigate('mocks')}>
              <Timer size={14} /> {isThai ? 'สอบจำลอง CAT' : 'CAT Mock'}
            </button>
            {onReplayOnboarding && (
              <button type="button" className="btn btn-ghost btn-sm" onClick={onReplayOnboarding}>
                ✨ {isThai ? 'ดูแนะนำแอป' : 'Replay Tour'}
              </button>
            )}
          </div>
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
            <span>{isThai ? 'คอร์ส & คลังสูตรลัด' : 'Lessons & Formula Vault'}</span>
          </div>
          <p style={{ fontSize: 13.5, color: 'var(--muted)' }}>
            {isThai
              ? 'บทเรียนครบทั้ง QR, VR, DI พร้อมคำอธิบายไทย กับดักที่คนไทยมักพลาด และเสียงพากย์ ElevenLabs'
              : 'Structured bilingual lessons with Thai trap warnings, worked shortcuts, and ElevenLabs audio.'}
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
