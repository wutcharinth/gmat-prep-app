import { useState, type RefObject } from 'react';
import {
  ArrowRight, BookOpen, Brain, ChartColumn, Check, ChevronDown, ChevronRight,
  Clock3, Compass, Flag, Headphones, ListChecks, Pencil, Radical, Target, Timer, Trophy, X, Zap
} from 'lucide-react';
import type { SectionId, StudyTrack, UserState } from '../types/gmat';
import type { Destination } from '../components/Layout';
import type { SignedInUser } from '../components/GoogleSignInPanel';
import { StudyOwlMascot } from '../components/StudyOwlMascot';
import { computeFocusTotalScore, estimateSectionScore, getFocusPercentile } from '../utils/catEngine';
import { CURRICULUM_LESSONS } from '../data/curriculum';

export function StudySettings({ dialogRef, state, onSave }: {
  dialogRef: RefObject<HTMLDialogElement | null>;
  state: UserState;
  onSave: (score: number, track: StudyTrack) => void;
}) {
  const th = state.languageMode === 'TH_ASSIST';
  return (
    <dialog ref={dialogRef} className="study-settings" aria-labelledby="settings-title"
      onClose={e => e.currentTarget.querySelector('form')?.reset()}>
      <form method="dialog" key={state.targetScore + state.studyTrack} onSubmit={event => {
        const form = new FormData(event.currentTarget);
        onSave(Number(form.get('target')), form.get('track') as StudyTrack);
      }}>
        <div className="panel-title">
          <h2 id="settings-title">{th ? 'ตั้งค่าแผนการเรียน' : 'Study settings'}</h2>
          <button type="button" className="icon-btn" aria-label="Close" onClick={() => dialogRef.current?.close()}><X size={18}/></button>
        </div>
        <label>{th ? 'คะแนนเป้าหมาย' : 'Target score'}
          <select name="target" defaultValue={state.targetScore}>
            {Array.from({ length: 61 }, (_, i) => 205 + i * 10).map(n => <option key={n} value={n}>{n}+</option>)}
          </select>
        </label>
        <fieldset>
          <legend>{th ? 'แผนการเรียน' : 'Study track'}</legend>
          <label><Compass size={21}/><span>Deep mastery<small>{th ? 'ครบ 10 บท • 3–6 เดือน' : 'All 10 lessons • 3–6 months'}</small></span>
            <input type="radio" name="track" value="DEEP_MASTERY" defaultChecked={state.studyTrack === 'DEEP_MASTERY'} /></label>
          <label><Zap size={21}/><span>Fast track<small>{th ? '8 บทหลัก • 20 ชั่วโมง' : '8 core lessons • 20 hours'}</small></span>
            <input type="radio" name="track" value="FAST_TRACK" defaultChecked={state.studyTrack === 'FAST_TRACK'}/></label>
        </fieldset>
        <button className="btn btn-primary" type="submit">{th ? 'บันทึกแผน' : 'Save changes'}</button>
      </form>
    </dialog>
  );
}

interface HomeViewProps {
  state: UserState;
  user: SignedInUser | null;
  onNavigate: (destination: Destination, section?: SectionId) => void;
  onOpenPlan: () => void;
  onTour: () => void;
  xp: number;
}

export function HomeView({ state, user, onNavigate, onOpenPlan, onTour, xp }: HomeViewProps) {
  const th = state.languageMode === 'TH_ASSIST';
  const t = (en: string, thai: string) => th ? thai : en;
  const fast = state.studyTrack === 'FAST_TRACK';
  const lessons = CURRICULUM_LESSONS.filter(l => !fast || l.track !== 'DEEP_ONLY');
  const completed = lessons.filter(l => state.completedLessons.includes(l.id)).length;
  const next = lessons.find(l => !state.completedLessons.includes(l.id));
  const { attempts, targetScore, studyMinutesLogged: minutes } = state;
  const mocks = state.mockResults.length + state.officialMocks.length;
  const [qr, vr, di] = (['QR', 'VR', 'DI'] as const).map(key => estimateSectionScore(attempts, key));
  const score = computeFocusTotalScore(qr, vr, di);
  const [showScores, setShowScores] = useState(false);
  const sections = [
    { key: 'QR', icon: Radical, color: 'violet', score: qr, name: t('Quantitative Reasoning', 'การให้เหตุผลเชิงปริมาณ'), meta: t('Problem solving', 'การแก้โจทย์ปัญหา') },
    { key: 'VR', icon: BookOpen, color: 'blue', score: vr, name: t('Verbal Reasoning', 'การให้เหตุผลเชิงภาษา'), meta: t('Reading & critical reasoning', 'อ่านจับใจความและวิเคราะห์เหตุผล') },
    { key: 'DI', icon: ChartColumn, color: 'orange', score: di, name: t('Data Insights', 'การวิเคราะห์ข้อมูล'), meta: t('Data analysis & sufficiency', 'วิเคราะห์ความเพียงพอของข้อมูล') }
  ] as const;
  const stages = [
    { name: t('Build your foundation', 'ปูพื้นฐาน'), icon: BookOpen, dest: 'learn', done: !next,
      detail: t(`${completed} of ${lessons.length} lessons completed`, `เรียนจบ ${completed} จาก ${lessons.length} บท`), time: t('Weeks 1–4', 'สัปดาห์ 1–4') },
    { name: t('Take a diagnostic test', 'สอบวัดระดับ'), icon: Timer, dest: 'mocks', done: mocks > 0,
      detail: t('Set your baseline score', 'วัดระดับคะแนนเริ่มต้น'), time: t('Week 4', 'สัปดาห์ 4') },
    { name: t('Target weak areas', 'ฝึกเจาะจุดอ่อน'), icon: Target, dest: 'practice', done: attempts.length >= 30,
      detail: t('Complete 30 practice questions', 'ฝึกทำโจทย์ 30 ข้อ'), time: t('Weeks 5–14', 'สัปดาห์ 5–14') },
    { name: t('Get exam ready', 'เตรียมพร้อมวันสอบจริง'), icon: Flag, dest: 'mocks',
      done: state.mockResults.some(m => m.totalScore >= targetScore) || state.officialMocks.some(m => m.totalScore >= targetScore),
      detail: t(`Reach ${targetScore}+ in a mock exam`, `ทำคะแนนสอบจำลองให้ถึง ${targetScore}+`), time: t('Weeks 15–18', 'สัปดาห์ 15–18') }
  ] as const;
  const current = stages.findIndex(s => !s.done);
  const badges = [
    { icon: Zap, label: t('First step', 'ก้าวแรก'), earned: completed > 0 || attempts.length > 0 },
    { icon: Target, label: t('Sharp shooter', 'แม่นระดับ 700+'), earned: attempts.some(a => a.isCorrect && a.difficultyRating >= 675) },
    { icon: Brain, label: t('Error hunter', 'นักปราบจุดอ่อน'), earned: attempts.some(a => a.rootCause) },
    { icon: Trophy, label: t('Mock finisher', 'ผู้พิชิต CAT'), earned: state.mockResults.length > 0 }
  ];
  return (
    <div className="dashboard">
      <section className="summit">
        <div className="mountains" aria-hidden="true"><img src="/trail-owl.svg" alt="" /></div>
        <div className="summit-copy">
          <button className="track-picker" onClick={onOpenPlan}>
            <Compass size={16}/>{fast ? t('Fast track', 'เร่งรัด') : t('Deep mastery', 'เจาะลึก')}<ChevronDown size={14}/>
          </button>
          <h1>{t('Your road to', 'เส้นทางสู่')} <button onClick={onOpenPlan} aria-label={t('Edit target score', 'ปรับคะแนนเป้าหมาย')}>{targetScore}+ <Pencil size={17}/></button></h1>
          <p>{user && `${t('Welcome back', 'สวัสดี')}, ${user.name.split(' ')[0]}! `}
            {next ? t('Up next', 'บทเรียนถัดไป') + ' · ' + next.title[th ? 'th' : 'en'] : t('All lessons complete. Ready for your next challenge?', 'เรียนครบทุกบทแล้ว พร้อมลุยต่อหรือยัง?')}</p>
          <div className="summit-actions">
            <button className="btn btn-primary start-study" onClick={() => onNavigate(stages[current]?.dest ?? 'practice')}>
              {next ? completed ? t('Continue learning', 'เรียนต่อ') : t('Start learning', 'เริ่มเรียน')
                : stages[current]?.name ?? t('Keep practicing', 'ฝึกต่อ')}
              <ArrowRight size={18}/>
            </button>
            {next && <span><Clock3 size={16}/>{next.estMinutes} {t('min', 'นาที')}</span>}
          </div>
        </div>
      </section>
      <div className="study-stats">
        <button onClick={() => setShowScores(!showScores)} aria-expanded={showScores}>
          <span className="tile-icon mint"><Target /></span>
          <span><small>{attempts.length ? t('Projected score', 'คะแนนคาดการณ์') : t('Starting estimate', 'คะแนนตั้งต้น')}</small>
            <strong>{score} <em>/ 805</em></strong></span>
          <ChevronDown size={15}/>
        </button>
        <button onClick={() => onNavigate('learn')}>
          <span className="tile-icon blue"><BookOpen /></span>
          <span><small>{t('Lessons done', 'บทเรียนที่จบ')}</small><strong>{completed} <em>/ {lessons.length}</em></strong></span>
        </button>
        <button onClick={() => onNavigate('practice')}>
          <span className="tile-icon violet"><ListChecks /></span>
          <span><small>{t('Questions solved', 'ข้อที่ทำแล้ว')}</small><strong>{attempts.length}</strong></span>
        </button>
        <button onClick={onOpenPlan}>
          <span className="tile-icon orange"><Clock3 /></span>
          <span><small>{t('Study time', 'เวลาเรียน')}</small><strong>{Math.floor(minutes / 60)}<em>{t('h', 'ชม.')}</em> {minutes % 60}<em>{t('m', 'น.')}</em></strong></span>
        </button>
      </div>
      {showScores && <section className="study-panel scores">
        <div className="panel-title"><h2>{t('Score breakdown', 'รายละเอียดคะแนน')}</h2>
          <button className="icon-btn" onClick={() => setShowScores(false)} aria-label="Close"><X size={17}/></button>
        </div>
        <p>{attempts.length
          ? t(`Estimated percentile: ${getFocusPercentile(score)}%. Unattempted sections use a baseline of 78.`, `เปอร์เซ็นไทล์โดยประมาณ ${getFocusPercentile(score)}% พาร์ทที่ยังไม่ได้ทำเริ่มต้นที่ 78`)
          : t('This is a starting estimate using 78 per section. Practice to get a personal estimate.', 'คะแนนตั้งต้นคำนวณจาก 78 ต่อพาร์ท ฝึกโจทย์เพื่อปรับคะแนนตามผลของคุณ')}</p>
        {sections.map(s => <button key={s.key} onClick={() => onNavigate('practice', s.key)}>{s.name} <b>{s.score}/90</b><ChevronRight size={15}/></button>)}
      </section>}
      <div className="dashboard-columns">
        <section className="study-panel">
          <div className="panel-title">
            <h2>{t('Study roadmap', 'แผนการเรียน')}</h2>
            <button className="text-link" onClick={onOpenPlan}><Pencil size={14}/>{t('Edit plan', 'แก้ไขแผน')}</button>
          </div>
          <div className="trail">
            {stages.map((stage, i) =>
              <button key={stage.name} className={stage.done ? 'done' : current === i ? 'current' : ''} onClick={() => onNavigate(stage.dest)}>
                <span className="trail-marker">{stage.done ? <Check size={19}/> : i + 1}</span>
                <span className="trail-detail"><strong>{stage.name}</strong>
                  <small>{!fast && <>{stage.time} <span>·</span> </>}{stage.detail}</small>
                </span>
                {i === current && <span className="now">{t('Current', 'กำลังเรียน')}</span>}
                <ChevronRight size={17}/>
              </button>
            )}
          </div>
        </section>
        <section className="study-panel quick-practice">
          <div className="panel-title">
            <h2>{t('Quick practice', 'ฝึกแยกพาร์ท')}</h2>
            <button className="text-link" onClick={() => onNavigate('practice')}>{t('View all', 'ดูทั้งหมด')} <ArrowRight size={15}/></button>
          </div>
          {sections.map(({icon: Icon, ...s}) => {
            const history = attempts.filter(a => a.section === s.key);
            const accuracy = history.length ? Math.round(history.filter(a => a.isCorrect).length / history.length * 100) : null;
            return <button className="practice-jump" onClick={() => onNavigate('practice', s.key)} key={s.key}>
              <span className={`tile-icon ${s.color}`}><Icon size={23}/></span>
              <span><strong>{s.name}</strong><small>{accuracy === null ? s.meta : t(`${accuracy}% accuracy · ${history.length} attempts`, `ถูก ${accuracy}% · ทำแล้ว ${history.length} ข้อ`)}</small></span>
              <ChevronRight size={18}/>
            </button>;
          })}
        </section>
      </div>
      <div className="dashboard-columns">
        <section className="study-panel">
          <div className="panel-title"><h2>{t('Milestones', 'เป้าหมายย่อย')}</h2><b className="text-link">{xp} XP</b></div>
          {[
            { name: t('Finish a lesson', 'เรียนจบหนึ่งบท'), done: !!completed, go: 'learn' },
            { name: t('Solve 3 practice questions', 'ฝึกโจทย์สามข้อ'), done: attempts.length >= 3, go: 'practice' },
            { name: t('Take or record a mock exam', 'สอบจำลองหรือบันทึกคะแนน'), done: !!mocks, go: 'mocks' }
          ].map(item => <button key={item.go} className="milestone" onClick={() => onNavigate(item.go as Destination)}>
            <span className={item.done ? 'complete' : ''}>{item.done && <Check size={15}/>}</span>{item.name}<ChevronRight size={16}/></button>)}
          <div className="awards">{badges.map(b => <span key={b.label} className={b.earned ? 'earned' : ''}><b.icon size={14}/>{b.label}</span>)}</div>
        </section>
        <section className="study-panel resources">
          <div className="panel-title"><h2>{t('Study tools', 'เครื่องมือช่วยเรียน')}</h2><StudyOwlMascot size={38} isThai={th} /></div>
          <button onClick={() => onNavigate('audio')}><Headphones size={19}/>{t('Listen to podcasts', 'ฟังพอดแคสต์')}<ChevronRight size={16}/></button>
          <button onClick={() => onNavigate('review')}><Brain size={19}/>{t('Review & recall', 'ทบทวนความรู้')}<ChevronRight size={16}/></button>
          <button onClick={() => onNavigate('guide')}><BookOpen size={19}/>{t('Exam guide', 'คู่มือสอบ')}<ChevronRight size={16}/></button>
          <button onClick={onTour}><Compass size={19}/>{t('App tour', 'แนะนำแอป')}<ChevronRight size={16}/></button>
        </section>
      </div>
    </div>
  );
}
