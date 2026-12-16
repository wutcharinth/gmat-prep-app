import { useState, type RefObject } from 'react';
import {
  ArrowRight, BookOpen, Brain, ChartColumn, Check, Award, ChevronRight,
  MessagesSquare, Shuffle, Clock3, Compass, Flag, Headphones, ListChecks, Pencil, Radical, Target, Timer, Trophy, X, Zap
} from 'lucide-react';
import type { SectionId, StudyTrack, UserState } from '../types/gmat';
import type { Destination } from '../components/Layout';
import type { SignedInUser } from '../components/GoogleSignInPanel';
import { StudyOwlMascot } from '../components/StudyOwlMascot';
import { MissionHeader, MissionView } from './MissionView';
import { skills } from '../data/missions';
import { MixedPractice } from './MixedPractice';
import { mixedSet, recommend, type MissionAction } from '../utils/missions';
import { CURRICULUM_LESSONS } from '../data/curriculum';

export function StudySettings({ dialogRef, state, onSave }: {
  dialogRef: RefObject<HTMLDialogElement | null>;
  state: UserState;
  onSave: (score: number, track: StudyTrack, weeklyDays: number) => void;
}) {
  const th = state.languageMode === 'TH_ASSIST';
  return (
    <dialog ref={dialogRef} className="study-settings" aria-labelledby="settings-title"
      onClose={e => e.currentTarget.querySelector('form')?.reset()}>
      <form method="dialog" key={state.targetScore + state.studyTrack + state.weeklyDays} onSubmit={event => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        dialogRef.current?.close();
        onSave(Number(form.get('target')), form.get('track') as StudyTrack, Number(form.get('days')));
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
        <label>{th ? 'เป้าหมายภารกิจต่อสัปดาห์' : 'Weekly mission goal'}
          <select name="days" defaultValue={state.weeklyDays ?? 4}>
            {[1,2,3,4,5,6,7].map(n => <option key={n} value={n}>{n} {th ? 'วัน' : n === 1 ? 'day' : 'days'}</option>)}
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
  onNavigate: (destination: Destination, section?: SectionId, lesson?: string) => void;
  onOpenPlan: () => void;
  onTour: () => void;
  onOfficial: () => void;
  today: string;
  onMission: (action: MissionAction) => void;
  xp: number;
}

export function HomeView({ state, user, onNavigate, onOpenPlan, onTour, onOfficial, xp, today, onMission }: HomeViewProps) {
  const th = state.languageMode === 'TH_ASSIST';
  const t = (en: string, thai: string) => th ? thai : en;
  const fast = state.studyTrack === 'FAST_TRACK';
  const lessons = CURRICULUM_LESSONS.filter(l => !fast || l.track !== 'DEEP_ONLY');
  const completed = lessons.filter(l => state.completedLessons.includes(l.id)).length;
  const next = lessons.find(l => !state.completedLessons.includes(l.id));
  const { attempts, targetScore, studyMinutesLogged: minutes } = state;
  const mocks = state.mockResults.length + state.officialMocks.length;
  const official = state.officialMocks.filter(m => m.reportedTotal).sort((a,b) => b.date.localeCompare(a.date))[0];
  const [mixed, setMixed] = useState(false);
  const [open, setOpen] = useState(false);
  const props = { state, xp, today, onMission };
  const { rankings } = recommend(state, today);
  const medals = new Set(state.missionHistory?.filter(m => m.recall && m.xp === 20).map(m => m.section));
  const distinct = [...new Map([...attempts].reverse().map(a => [a.contentKey ?? a.questionId, a])).values()];
  const showMission = (value: boolean) => { setOpen(value); window.scrollTo(0, 0); };
  const mixedProgress = mixedSet(state, today).answers.length;
  const retained = state.missionHistory?.filter(m => m.weeklyCheck) ?? [];
  if (mixed && !state.mission) return <MixedPractice {...props} key={today} onNavigate={onNavigate} onExit={() => setMixed(false)}/>;
  if (open && (state.mission || state.missionHistory?.length)) {
    return <MissionView {...props} onExit={() => showMission(false)}/>;
  }
  const sections = [
    { key: 'QR', icon: Radical, color: 'violet', name: t('Quantitative Reasoning', 'การให้เหตุผลเชิงปริมาณ'), meta: t('Problem solving', 'การแก้โจทย์ปัญหา') },
    { key: 'VR', icon: BookOpen, color: 'blue', name: t('Verbal Reasoning', 'การให้เหตุผลเชิงภาษา'), meta: t('Reading & critical reasoning', 'อ่านจับใจความและวิเคราะห์เหตุผล') },
    { key: 'DI', icon: ChartColumn, color: 'orange', name: t('Data Insights', 'การวิเคราะห์ข้อมูล'), meta: t('Data analysis & sufficiency', 'วิเคราะห์ความเพียงพอของข้อมูล') }
  ] as const;
  const stages = [
    { name: t('Build your foundation', 'ปูพื้นฐาน'), icon: BookOpen, dest: 'learn', done: !next,
      detail: t(`${completed} of ${lessons.length} lessons completed`, `เรียนจบ ${completed} จาก ${lessons.length} บท`), time: t('Weeks 1–4', 'สัปดาห์ 1–4') },
    { name: t('Take a diagnostic test', 'สอบวัดระดับ'), icon: Timer, dest: 'mocks', done: mocks > 0,
      detail: t('Try a mini mock or log an official result', 'ลองสอบสั้นหรือบันทึกผลสอบทางการ'), time: t('Week 4', 'สัปดาห์ 4') },
    { name: t('Target weak areas', 'ฝึกเจาะจุดอ่อน'), icon: Target, dest: 'practice', done: medals.size === 3,
      detail: t(`${medals.size} of 3 skill badges earned`, `ได้รับ ${medals.size} จาก 3 เหรียญทักษะ`), time: t('Weeks 5–14', 'สัปดาห์ 5–14') },
    { name: t('Get exam ready', 'เตรียมพร้อมวันสอบจริง'), icon: Flag, dest: 'mocks',
      done: state.officialMocks.some(m => m.reportedTotal && m.totalScore >= targetScore),
      detail: t(`Reach ${targetScore}+ on an official practice exam`, `ทำคะแนนสอบฝึกทางการให้ถึง ${targetScore}+`), time: t('Weeks 15–18', 'สัปดาห์ 15–18') }
  ] as const;
  const current = stages.findIndex(s => !s.done);
  const badges = [
    { icon: Zap, label: t('First step', 'ก้าวแรก'), earned: completed > 0 || attempts.length > 0 },
    { icon: Target, label: t('Sharp shooter', 'แม่นโจทย์ยาก'), earned: attempts.some(a => a.isCorrect && !a.usedHint && a.difficultyRating >= 675) },
    { icon: Brain, label: t('Error hunter', 'นักปราบจุดอ่อน'), earned: attempts.some(a => a.rootCause) },
    { icon: Award, label: t('Weekly champion', 'แชมป์ประจำสัปดาห์'), earned: state.missionHistory?.some(m => m.weeklyWin) },
    { icon: Trophy, label: t('Mock finisher', 'ผู้พิชิตข้อสอบสั้น'), earned: state.mockResults.length > 0 }
  ];
  return (
    <div className="dashboard">
      <section className="elo-intro">
        <div>
          <h2 className={user?'':'elo-guest'}>{user ? t('Welcome back, ', 'สวัสดี ') + user.name.split(' ')[0] : <>Elo<span>Focus</span></>}</h2>
          <em>Smarter practice. Higher scores.</em>
          <p>{t('GMAT preparation in Thai and English', 'เตรียมสอบ GMAT ทั้งภาษาไทยและอังกฤษ')} 🇹🇭</p>
        </div>
        <div className="elo-actions">
          <button onClick={onOpenPlan}><Target size={17}/>{targetScore}+ · {fast ? t('Fast track','เร่งรัด') : t('Deep mastery','เจาะลึก')} <Pencil size={13}/></button>
          <button onClick={() => onNavigate('mocks')}><Timer size={17}/>{t('Diagnostic','วัดระดับ')}</button>
        </div>
      </section>
      <MissionHeader {...props} onOpenPlan={onOpenPlan} onStart={() => showMission(true)}
        onReview={() => onNavigate('review')} onLearn={() => onNavigate('learn')}/>
      <div className="elo-shortcuts">
        <button onClick={() => { if (state.mission) showMission(true); else { setMixed(true); window.scrollTo(0,0); } }}>
          <span className="tile-icon violet"><Shuffle size={20}/></span>
          <span><strong>{t('Daily mix','โจทย์ผสมประจำวัน')} · {mixedProgress}/3</strong>
            <small>{state.mission ? t('Finish your mission first','ทำภารกิจที่เริ่มไว้ให้จบก่อน') : mixedProgress === 3 ? t('Review your answers','ดูคำตอบของคุณ') : t('Quant, Verbal & Data Insights','คณิต ภาษา และการวิเคราะห์ข้อมูล')}</small></span>
          <ChevronRight size={18}/>
        </button>
        <button onClick={() => onNavigate('community')}>
          <span className="tile-icon mint"><MessagesSquare size={21}/></span>
          <span><strong>{t('Community','ชุมชน')}</strong><small>{t('Ask a question or suggest an idea','ถามโจทย์หรือเสนอไอเดีย')}</small></span>
          <ChevronRight size={18}/>
        </button>
      </div>
      <div className="study-stats">
        <button onClick={onOfficial}>
          <span className="tile-icon mint"><Target /></span>
          <span><small>{official ? t('Official practice', 'ผลสอบฝึกทางการ') : t('Baseline', 'คะแนนตั้งต้น')}</small>
            {official ? <><strong>{official.totalScore} <em>/ 805</em></strong><small>{official.date}</small></>
            : <b className="baseline-link">{t('Log score','บันทึกคะแนน')} <ChevronRight size={14}/></b>}</span>
        </button>
        <button onClick={() => onNavigate('learn')}>
          <span className="tile-icon blue"><BookOpen /></span>
          <span><small>{t('Lessons done', 'บทเรียนที่จบ')}</small><strong>{completed} <em>/ {lessons.length}</em></strong></span>
        </button>
        <button onClick={() => onNavigate('practice')}>
          <span className="tile-icon violet"><ListChecks /></span>
          <span><small>{t('Unique questions', 'โจทย์ไม่ซ้ำ')}</small><strong>{distinct.length}</strong></span>
        </button>
        <button onClick={onOpenPlan}>
          <span className="tile-icon orange"><Clock3 /></span>
          <span><small>{t('Study time', 'เวลาเรียน')}</small><strong>{Math.floor(minutes / 60)}<em>{t('h', 'ชม.')}</em> {minutes % 60}<em>{t('m', 'น.')}</em></strong></span>
        </button>
      </div>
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
            const history = distinct.filter(a => a.section === s.key);
            const accuracy = history.length ? Math.round(history.filter(a => a.isCorrect).length / history.length * 100) : null;
            return <button className="practice-jump" onClick={() => onNavigate('practice', s.key)} key={s.key}>
              <span className={`tile-icon ${s.color}`}><Icon size={23}/></span>
              <span><strong>{s.name}</strong><small>{accuracy === null ? s.meta : t(`${accuracy}% first try · ${history.length} questions`, `ครั้งแรกถูก ${accuracy}% · ทำแล้ว ${history.length} ข้อ`)}</small></span>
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
            { name: t('Solve 3 practice questions', 'ฝึกโจทย์สามข้อ'), done: distinct.length >= 3, go: 'practice' },
            { name: t('Take or record a mock exam', 'สอบจำลองหรือบันทึกคะแนน'), done: !!mocks, go: 'mocks' }
          ].map(item => <button key={item.go} className="milestone" onClick={() => onNavigate(item.go as Destination)}>
            <span className={item.done ? 'complete' : ''}>{item.done && <Check size={15}/>}</span>{item.name}<ChevronRight size={16}/></button>)}
          <h3 className="retention">{t('7-day checks','ผลทบทวนครบ 7 วัน')}</h3>
          <small>{retained.length ? t(`${retained.filter(r => r.xp===20).length} of ${retained.length} solved independently`, `ทำเองถูก ${retained.filter(r => r.xp===20).length} จาก ${retained.length} ครั้ง`) :
            t('Pass a review without hints to unlock a check a week later.', 'ทบทวนถูกโดยไม่ใช้คำใบ้เพื่อปลดล็อกโจทย์ในอีกหนึ่งสัปดาห์')}</small>
          <div className="skill-awards">{rankings.map(({ section, due }) =>
            <div key={section} className={medals.has(section) ? 'earned' : ''}>
              <Award size={21}/><span>{skills[section].name[th ? 1 : 0]}
                <small>{due ? (due <= today ? t('Review due today','ถึงเวลาทบทวน') :
                  t('Next review', 'ทบทวนครั้งต่อไป') + ' · ' + due) : t('Pass a follow-up without hints','ทบทวนให้ถูกโดยไม่ใช้คำใบ้')}</small>
              </span>{medals.has(section) && <Check size={17}/>}
            </div>)}</div>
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
