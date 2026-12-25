import React from 'react';
import {
  ArrowRight,
  BookOpen,
  BookOpenCheck,
  Check,
  ChevronRight,
  Flag,
  Headphones,
  ListChecks,
  Mic,
  PenTool,
  Target,
  Timer
} from 'lucide-react';
import { getIeltsLessonsForTrack } from '../data/ieltsCurriculum';
import type { LanguageMode } from '../types/gmat';
import type { IeltsNavTab, IeltsSkill, IeltsTrack, IeltsUserState } from '../types/ielts';
import type { SignedInUser } from '../components/GoogleSignInPanel';

interface IeltsHomeViewProps {
  languageMode: LanguageMode;
  state: IeltsUserState;
  user: SignedInUser | null;
  onTrackChange: (track: IeltsTrack) => void;
  onTargetBandChange: (band: number) => void;
  onNavigate: (tab: IeltsNavTab, skill?: IeltsSkill, lessonId?: string) => void;
}

export const IeltsHomeView: React.FC<IeltsHomeViewProps> = ({
  languageMode,
  state,
  user,
  onTrackChange,
  onTargetBandChange,
  onNavigate
}) => {
  const th = languageMode === 'TH_ASSIST';
  const t = (en: string, thai: string) => (th ? thai : en);

  const trackLessons = getIeltsLessonsForTrack(state.track);
  const completedCount = trackLessons.filter((l) => state.completedLessons.includes(l.id)).length;
  const nextLesson = trackLessons.find((l) => !state.completedLessons.includes(l.id)) ?? trackLessons[0];
  const uniquePracticed = new Set(state.attempts.map((a) => a.itemId)).size;
  const writingActiveCount = Object.values(state.writingDrafts).filter((d) => d.text.trim().length > 0).length;
  const latestOfficial = [...state.officialScores].sort((a, b) => b.date.localeCompare(a.date))[0];

  const isAcademic = state.track === 'ACADEMIC';

  const skills = [
    {
      key: 'LISTENING' as const,
      icon: Headphones,
      color: 'blue',
      name: t('Listening', 'Listening (การฟัง)'),
      meta: t('30m + 2m check · Shared Academic & GT · approx. 35/40 ≈ Band 8.0', '30 นาที + ทวน 2 นาที · สอบเหมือนกันทั้ง Academic & GT · ~35/40 ≈ Band 8.0')
    },
    {
      key: 'READING' as const,
      icon: BookOpen,
      color: 'mint',
      name: isAcademic ? t('Academic Reading', 'Reading (สาย Academic)') : t('General Training Reading', 'Reading (สาย General Training)'),
      meta: isAcademic
        ? t('60m · 3 long academic passages · approx. ~35/40 ≈ Band 8.0', '60 นาที · บทความวิชาการ 3 บท · โดยประมาณ ~35/40 ≈ Band 8.0')
        : t('60m · Workplace notices + long text · approx. ~37/40 ≈ Band 8.0', '60 นาที · เอกสารงานจริง + บทความยาว · โดยประมาณ ~37/40 ≈ Band 8.0')
    },
    {
      key: 'WRITING' as const,
      icon: PenTool,
      color: 'orange',
      name: isAcademic ? t('Academic Writing (Charts + Essay)', 'Writing (กราฟ/แผนภาพ + เรียงความ)') : t('GT Writing (Letter + Essay)', 'Writing (จดหมาย 3 โทน + เรียงความ)'),
      meta: isAcademic
        ? t('60m · Task 1 Visual Report (33%) + Task 2 Essay (67%)', '60 นาที · Task 1 บรรยายกราฟ/แผนที่ + Task 2 เรียงความ')
        : t('60m · Task 1 Formal/Semi/Informal Letter + Task 2 Essay', '60 นาที · Task 1 จดหมาย 3 โทน + Task 2 เรียงความ')
    },
    {
      key: 'SPEAKING' as const,
      icon: Mic,
      color: 'violet',
      name: t('Speaking & Pronunciation', 'Speaking & การออกเสียง'),
      meta: t('11–14m live interview · Parts 1–3 · Shared Academic & GT', 'สัมภาษณ์สด 11–14 นาที · พาร์ท 1–3 · สอบเหมือนกันทั้ง 2 สาย')
    }
  ];

  const stages = [
    {
      name: t('Master 2026 Delivery Options & Rubrics', 'เข้าใจรูปแบบสอบปี 2026 & เกณฑ์คะแนน'),
      detail: t('Computer & Writing on Paper (6 Oct 2026), Academic vs. GT & OSR', 'สอบคอมพิวเตอร์ & Writing on Paper (6 ต.ค. 2026), Academic vs GT และ OSR'),
      time: t('Week 1', 'สัปดาห์ 1'),
      done: completedCount >= 2,
      action: () => onNavigate('guide')
    },
    {
      name: t('Complete Core Lessons (Listening, Reading, Writing, Speaking)', 'เรียนครบทุกบทหลักทั้ง 4 ทักษะ'),
      detail: t(`${completedCount} of ${trackLessons.length} ${isAcademic ? 'Academic' : 'GT'} lessons completed`, `เรียนจบ ${completedCount} จาก ${trackLessons.length} บท (${isAcademic ? 'Academic' : 'GT'})`),
      time: t('Weeks 2–4', 'สัปดาห์ 2–4'),
      done: completedCount === trackLessons.length,
      action: () => onNavigate('learn', nextLesson.skill, nextLesson.id)
    },
    {
      name: t('Drill Timed Exercises & Writing/Speaking Studios', 'ฝึกโจทย์จับเวลา Writing & Speaking Studio'),
      detail: t(`${uniquePracticed} drills solved · ${writingActiveCount} essays drafted · ${state.speakingSessions.length} speaking sessions`, `ทำโจทย์ ${uniquePracticed} ข้อ · ร่างงานเขียน ${writingActiveCount} ชิ้น · ฝึกพูด ${state.speakingSessions.length} รอบ`),
      time: t('Weeks 5–7', 'สัปดาห์ 5–7'),
      done: uniquePracticed >= 4 && (writingActiveCount > 0 || state.speakingSessions.length > 0),
      action: () => onNavigate('practice', 'READING')
    },
    {
      name: t('Log Official Practice Band Result', 'บันทึกผลสอบจำลองทางการ'),
      detail: latestOfficial
        ? t(`Latest logged: Band ${latestOfficial.overall.toFixed(1)} (${latestOfficial.date})`, `ผลล่าสุด: Band ${latestOfficial.overall.toFixed(1)} (${latestOfficial.date})`)
        : t(`Target Band ${state.targetBand.toFixed(1)} — log official IDP/BC/Cambridge mocks`, `เป้าหมาย Band ${state.targetBand.toFixed(1)} — บันทึกผลสอบจำลองทางการ`),
      time: t('Week 8', 'สัปดาห์ 8'),
      done: Boolean(latestOfficial && latestOfficial.overall >= state.targetBand),
      action: () => onNavigate('guide')
    }
  ];

  const currentStage = stages.findIndex((s) => !s.done);
  const progressPct = Math.round((completedCount / Math.max(1, trackLessons.length)) * 100);

  return (
    <div className="dashboard">
      <section className="elo-intro">
        <div>
          <h2 className={user ? '' : 'elo-guest'}>
            {user ? t('Welcome back, ', 'สวัสดี ') + user.name.split(' ')[0] : <>Elo<span>Focus</span> · IELTS</>}
          </h2>
          <em>{t('IELTS 2026 Academic & General Training', 'เตรียมสอบ IELTS 2026 ทั้งสาย Academic และ General Training')}</em>
          <p>
            {isAcademic
              ? t('Academic pathway active: university admission, visual data Task 1 & academic reading.', 'โหมด Academic: สมัครเรียนต่อมหาวิทยาลัย, Task 1 กราฟ/แผนภาพ และบทความวิชาการ')
              : t('General Training pathway active: migration/work, 3-tone letters Task 1 & practical reading.', 'โหมด General Training: ทำงาน/ย้ายถิ่นฐาน, Task 1 จดหมาย 3 โทน และบทความเชิงปฏิบัติ')}
          </p>
        </div>

        <div className="elo-actions">
          <div className="seg-tabs ielts-seg-fill" role="group" aria-label="IELTS pathway">
            <button
              type="button"
              className={`seg-tab ${isAcademic ? 'active' : ''}`}
              aria-pressed={isAcademic}
              onClick={() => onTrackChange('ACADEMIC')}
            >
              Academic
            </button>
            <button
              type="button"
              className={`seg-tab ${!isAcademic ? 'active' : ''}`}
              aria-pressed={!isAcademic}
              onClick={() => onTrackChange('GENERAL_TRAINING')}
            >
              General Training
            </button>
          </div>
          <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 700 }}>
            <Target size={15} />
            <span>{t('Target', 'เป้า')}</span>
            <select
              aria-label="Target IELTS Band"
              value={state.targetBand}
              onChange={(e) => onTargetBandChange(Number(e.target.value))}
              style={{ padding: '6px 10px', borderRadius: 10, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--ink)', fontWeight: 700 }}
            >
              {[6.0, 6.5, 7.0, 7.5, 8.0, 8.5, 9.0].map((b) => (
                <option key={b} value={b}>Band {b.toFixed(1)}</option>
              ))}
            </select>
          </label>
        </div>
      </section>

      {/* Balanced 2-Column Hero Row (matches live GMAT Summit + Progress proportions) */}
      <div className="ielts-hero-row">
        <section className="summit">
          <div className="mountains" aria-hidden="true" />
          <div className="summit-copy">
            <span className="track-picker">
              <Flag size={14} />
              {isAcademic
                ? t('IELTS Academic · Computer & Writing on Paper', 'IELTS Academic · คอมพิวเตอร์ & Writing on Paper')
                : t('IELTS General Training · Computer & Writing on Paper', 'IELTS General Training · คอมพิวเตอร์ & Writing on Paper')}
            </span>
            <h1>
              {t('Reach ', 'ปั้นคะแนน ')}
              <button type="button" onClick={() => onNavigate('guide')}>Band {state.targetBand.toFixed(1)}+</button>
            </h1>
            <p>
              {t(
                `Next up: ${nextLesson.epNumber} — ${nextLesson.title.en}`,
                `บทถัดไป: ${nextLesson.epNumber} — ${nextLesson.title.th}`
              )}
              {languageMode === 'EN_HINT' && (
                <small style={{ display: 'block', marginTop: 4, color: 'var(--teal-ink)', fontWeight: 600 }}>
                  TH hint: {nextLesson.title.th}
                </small>
              )}
              {languageMode === 'TH_ASSIST' && (
                <small style={{ display: 'block', marginTop: 4, color: 'var(--ink-soft)', fontWeight: 600 }}>
                  EN: {nextLesson.title.en}
                </small>
              )}
            </p>
            <div className="summit-actions">
              <button type="button" className="btn btn-primary start-study" onClick={() => onNavigate('learn', nextLesson.skill, nextLesson.id)}>
                {t('Continue lesson', 'เรียนบทถัดไป')}
                <ArrowRight size={17} />
              </button>
              <button type="button" className="btn btn-secondary" onClick={() => onNavigate('audio')}>
                <Headphones size={16} />
                {t('IELTS Podcasts', 'พอดแคสต์ IELTS')}
              </button>
            </div>
          </div>
        </section>

        <aside className="study-panel" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 14 }}>
          <div>
            <span className="badge badge-teal">{isAcademic ? t('Academic Pathway', 'สาย Academic') : t('General Training Pathway', 'สาย General Training')}</span>
            <h2 style={{ fontSize: 19, fontWeight: 800, margin: '10px 0 4px' }}>
              {t('Band Readiness', 'ความพร้อมสู่เป้าหมาย')}
            </h2>
            <p style={{ margin: 0, fontSize: 13.5, color: 'var(--ink-soft)', lineHeight: 1.55 }}>
              {isAcademic
                ? t('9 curated lessons · Academic charts/maps Task 1 + 3-passage reading.', '9 บทเรียนตรงสาย · Task 1 กราฟ/แผนที่ + Reading วิชาการ 3 บท')
                : t('9 curated lessons · 3-tone letters Task 1 + steeper GT reading curve.', '9 บทเรียนตรงสาย · Task 1 จดหมาย 3 โทน + Reading เกณฑ์ GT')}
            </p>
          </div>
          <div style={{ display: 'grid', gap: 6 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, fontWeight: 700 }}>
              <span>{t('Lesson mastery', 'ความคืบหน้าบทเรียน')}</span>
              <span className="mono">{completedCount} / {trackLessons.length} ({progressPct}%)</span>
            </div>
            <div style={{ height: 8, borderRadius: 99, background: 'var(--teal-soft)', overflow: 'hidden' }}>
              <div style={{ width: `${Math.max(4, progressPct)}%`, height: '100%', background: 'var(--teal)', borderRadius: 99 }} />
            </div>
          </div>
          <button type="button" className="btn btn-secondary" onClick={() => onNavigate('guide')}>
            {t('Open Band Calculator & 2026 Guide', 'เปิดเครื่องคำนวณ Band & คู่มือ 2026')}
          </button>
        </aside>
      </div>

      {/* 4 Study Stats Cards */}
      <div className="study-stats">
        <button type="button" onClick={() => onNavigate('guide')}>
          <span className="tile-icon mint"><Target /></span>
          <span>
            <small>{latestOfficial ? t('Latest logged band', 'ผลสอบล่าสุด') : t('Target band', 'คะแนนเป้าหมาย')}</small>
            <strong>{latestOfficial ? latestOfficial.overall.toFixed(1) : state.targetBand.toFixed(1)} <em>/ 9.0</em></strong>
          </span>
        </button>
        <button type="button" onClick={() => onNavigate('learn')}>
          <span className="tile-icon blue"><BookOpen /></span>
          <span>
            <small>{isAcademic ? t('Academic lessons', 'บทเรียน Academic') : t('GT lessons', 'บทเรียน GT')}</small>
            <strong>{completedCount} <em>/ {trackLessons.length}</em></strong>
          </span>
        </button>
        <button type="button" onClick={() => onNavigate('practice')}>
          <span className="tile-icon violet"><ListChecks /></span>
          <span>
            <small>{t('Drills solved', 'โจทย์ที่ฝึกแล้ว')}</small>
            <strong>{uniquePracticed}</strong>
          </span>
        </button>
        <button type="button" onClick={() => onNavigate('practice', 'WRITING')}>
          <span className="tile-icon orange"><Timer /></span>
          <span>
            <small>{t('Writing & Speaking', 'เขียน & พูด')}</small>
            <strong>{writingActiveCount + state.speakingSessions.length}</strong>
          </span>
        </button>
      </div>

      {/* 2-Column Roadmap + 4-Skill Modules */}
      <div className="dashboard-columns">
        <section className="study-panel">
          <div className="panel-title">
            <h2>{t('8-Week IELTS Roadmap', 'แผนติว IELTS 8 สัปดาห์')}</h2>
            <button type="button" className="text-link" onClick={() => onNavigate('guide')}>
              <BookOpenCheck size={14} />{t('2026 Guide', 'คู่มือสอบ 2026')}
            </button>
          </div>
          <div className="trail">
            {stages.map((st, i) => (
              <button
                key={st.name}
                type="button"
                className={st.done ? 'done' : currentStage === i ? 'current' : ''}
                onClick={st.action}
              >
                <span className="trail-marker">{st.done ? <Check size={18} /> : i + 1}</span>
                <span className="trail-detail">
                  <strong>{st.name}</strong>
                  <small>{st.time} · {st.detail}</small>
                </span>
                <ChevronRight size={17} />
              </button>
            ))}
          </div>
        </section>

        <section className="study-panel">
          <div className="panel-title">
            <h2>{t('4 Official IELTS Skills', 'ครบ 4 ทักษะหลัก IELTS')}</h2>
            <button type="button" className="text-link" onClick={() => onNavigate('practice')}>
              {t('Timed drills', 'ฝึกจับเวลา')}
            </button>
          </div>
          <div style={{ display: 'grid', gap: 10 }}>
            {skills.map((sk) => (
              <button
                key={sk.key}
                type="button"
                className="practice-jump"
                onClick={() => onNavigate('practice', sk.key)}
              >
                <span className={`tile-icon ${sk.color}`}><sk.icon size={20} /></span>
                <span>
                  <strong>{sk.name}</strong>
                  <small>{sk.meta}</small>
                </span>
                <ChevronRight size={17} />
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
