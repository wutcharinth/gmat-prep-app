import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Check, CircleCheck, Crosshair, Flag, Languages, Lightbulb, Pencil, Target, X, Zap } from 'lucide-react';
import type { Mission, UserState } from '../types/gmat';
import { exercise, skills } from '../data/missions';
import { levelSize, missionCount, recommend, reviewDate, sessionSize, weekProgress, type MissionAction } from '../utils/missions';

interface Props {
  state: UserState;
  today: string;
  xp: number;
  onMission: (action: MissionAction) => void;
}

function labels(state: UserState) {
  const th = state.languageMode === 'TH_ASSIST';
  return { lang: th ? 1 : 0, t: (en: string, thai: string) => th ? thai : en };
}

export function MissionHeader({ state, today, xp, onMission, onOpenPlan, onStart, onReview, onLearn }: Props & {
  onOpenPlan: () => void; onStart: () => void; onReview: () => void; onLearn: () => void;
}) {
  const { lang, t } = labels(state);
  const [minutes, setMinutes] = useState<Mission['minutes']>(10);
  const { next, due, completed } = recommend(state, today);
  const week = weekProgress(state, today);
  const active = state.mission;
  const recall = active?.recall ?? !!due.length;
  const weekly = active ? active.weeklyCheck : due[0]?.weeklyCheck;
  const done = !active && !recall && (!!completed || !next);
  const section = active?.section ?? due[0]?.section ?? (done ? state.missionHistory?.[0]?.section : next?.section) ?? 'QR';
  const skill = skills[section];
  const example = next?.last ? t('Practice this skill again with fresh questions.', 'ลองฝึกทักษะนี้อีกครั้งด้วยโจทย์ใหม่') :
    t('Learn the rule, try it yourself, then check what you remember tomorrow.', 'เรียนรู้หลักการ ลองทำด้วยตัวเอง แล้วกลับมาทบทวนพรุ่งนี้');
  const progress = active && !recall ? t(`${active.answers.length} of ${missionCount(active)} questions answered · ${active.minutes} min mission`, `ตอบแล้ว ${active.answers.length} จาก ${missionCount(active)} ข้อ · ภารกิจ ${active.minutes} นาที`) : '';
  const why = next?.misses.length
    ? t(`${next.misses.length} of your last ${next.recent.length} ${section} answers were missed or guided. Try this skill today.`,
      `ตอบผิดหรือใช้คำใบ้ ${next.misses.length} จาก ${next.recent.length} ข้อล่าสุดใน ${section} ลองฝึกทักษะนี้วันนี้`) : example;
  const count = sessionSize[minutes];
  return <div className="mission-grid">
    <section className="summit daily">
      <div className="mountains" aria-hidden="true"><img src="/trail-owl.svg" alt="" /></div>
      <div className="summit-copy">
        <div className="mission-kicker"><Crosshair size={16}/>{done ? t('Mission complete','ภารกิจสำเร็จ') : weekly ? t('7-day check', 'ทบทวนครบ 7 วัน') : recall ? t('Review due', 'ถึงเวลาทบทวน') : t('Elo’s daily mission','ภารกิจวันนี้กับเอโล')} · {section}</div>
        <h1>{done ? t('Great work today!', 'วันนี้ทำได้ดีมาก!') : recall ? skill.name[lang] : skill.title[lang]}</h1>
        <p>{done ? t('Your progress is saved. Review your answers or continue with a lesson.', 'บันทึกผลแล้ว ทบทวนคำตอบหรือเรียนบทต่อไปได้เลย') :
          weekly ? t('Can you still solve it a week later? Try a new problem without hints.', 'ผ่านไปหนึ่งสัปดาห์ ลองทำโจทย์ใหม่โดยไม่ใช้คำใบ้') : recall ? t('One fresh problem. Solve it without a hint to earn a skill badge.', 'ทำโจทย์ใหม่หนึ่งข้อด้วยตัวเองเพื่อรับเหรียญทักษะ') : progress || why}</p>
        {!done && !active && !recall && <div className="mission-times" role="group" aria-label={t('Time available', 'เวลาที่มี')}>
          {([5,10,20] as const).map(n => <button key={n} aria-pressed={minutes === n} onClick={() => setMinutes(n)}>{n} {t('min','นาที')}</button>)}
        </div>}
        <div className="summit-actions">
          <button className="btn btn-primary start-study" onClick={() => {
            if (done) return onReview();
            if (!active) onMission({ type: 'start', minutes });
            onStart();
          }}>
            {done ? t('Open review','ทบทวน') : active ? t('Resume','ทำต่อ') : recall ? t('Start review','เริ่มทบทวน') : t('Start mission','เริ่มภารกิจ')} <ArrowRight size={18}/>
          </button>
          {done ? <button className="text-link" onClick={onLearn}>{t('Lessons','บทเรียน')}</button> :
            !active && <span><Zap size={15} fill="#ffca53"/>{t('Up to','สูงสุด')} {recall ? 20 : count * 10 + 5} XP</span>}
        </div>
      </div>
    </section>
    <section className="study-panel goal-panel">
      <div className="mission-level">
        <img src="/trail-medal.svg" alt="" width="62"/>
        <div><div className="mission-kicker">{t('Level','เลเวล')} {1 + Math.floor(xp / levelSize)}</div>
          <strong>{[t('Trail starter','เริ่มเดินทาง'), t('Explorer','นักสำรวจ'), t('Climber','นักปีนเขา'), t('Summit seeker','ผู้พิชิตยอดเขา')][Math.min(3, Math.floor(xp / levelSize))]}</strong>
          <progress aria-label="XP" max={levelSize} value={xp % levelSize}/>
          <small>{xp} / {(Math.floor(xp / levelSize) + 1) * levelSize} XP</small>
        </div>
      </div>
      <details className="xp-rules"><summary>{t('How XP works','วิธีรับ XP')}</summary>
        <p>{t('Earn 10 XP for a correct first try without hints, 5 for reflection and 20 for an independent review. Repeats earn zero. Lessons earn 40, new recall cards 15 and each mini mock slot 120 once. XP tracks study, separate from GMAT scores.',
          'ตอบเองถูกครั้งแรก 10 XP สรุปหลักการ 5 XP ทบทวนถูกโดยไม่ใช้คำใบ้ 20 XP ทำซ้ำไม่ได้เพิ่ม จบบท 40 บัตรใหม่ 15 และสอบสั้นครั้งแรกของแต่ละชุด 120 XP แยกจากคะแนน GMAT')}</p>
      </details>
      <div className="week-heading"><button onClick={onOpenPlan}>{t('Weekly goal','เป้าหมายรายสัปดาห์')} <Pencil size={13}/></button><b>{week.count} / {week.goal} {t('days','วัน')}</b></div>
      <div className="week-days">{week.days.map(({ day, done }, index) =>
        <div key={day} aria-current={today === day ? 'date' : undefined} className={done ? 'hit' : ''}>
          {t('MTWTFSS'[index], ['จ','อ','พ','พฤ','ศ','ส','อา'][index])}
          <span aria-label={day + (done ? t(' complete',' สำเร็จ') : '')}>{done ? <Check size={17}/> : day === today ? <Flag size={15}/> : '·'}</span>
        </div>)}</div>
      <small>{week.count >= week.goal ? t('Weekly goal reached. Enjoy your win!', 'สำเร็จตามเป้าสัปดาห์นี้แล้ว!') : t('Finish a mission or a scheduled review to count today.', 'จบภารกิจหรือทบทวนตามกำหนดเพื่อนับวันนี้')}</small>
    </section>
  </div>;
}

export function MissionView({ state, today, xp, onMission, onExit }: Props & { onExit: () => void }) {
  const { lang, t } = labels(state);
  const m = state.mission;
  const seconds = useRef(0);
  const feedback = useRef<HTMLDivElement>(null);
  const answer = m?.answers[m.index];
  const timing = !!m && !answer;
  useEffect(() => {
    seconds.current = 0;
    window.scrollTo(0, 0);
    if (!timing) return;
    const timer = setInterval(() => { if (!document.hidden) seconds.current++; }, 1000);
    return () => clearInterval(timer);
  }, [m?.index, timing]);
  useEffect(() => {
    if (feedback.current) feedback.current.scrollIntoView({ block: 'nearest' });
  }, [answer, m?.hinted, m?.selected]);
  if (!m) {
    const result = state.missionHistory?.[0];
    if (!result) return null;
    const due = recommend(state, today).rankings.find(s => s.section === result.section)?.due ?? reviewDate(result);
    const won = result.recall && result.xp === 20;
    const week = weekProgress(state, today);
    return <div className="study-panel mission-card mission-result">
      <img src={won ? '/trail-medal.svg' : '/trail-owl.svg'} alt="" width="118"/>
      <div className="mission-kicker">{skills[result.section].name[lang]}</div>
      <h1>{won && result.weeklyCheck ? t('Skill retained!', 'ยังจำวิธีทำได้!') : won ? t('Skill badge earned!', 'ได้รับเหรียญทักษะ!') : result.recall ? t('Keep practicing', 'ฝึกต่ออีกนิด') : t('Mission complete!', 'ภารกิจสำเร็จ!')}</h1>
      <p>{result.correct} / {result.count} {t('correct', 'ข้อถูก')} · +{result.xp} XP · {xp} XP {t('total', 'รวม')}</p>
      <div className="mission-note">
        <strong>{week.count >= week.goal ? t('Weekly goal reached!', 'ถึงเป้ารายสัปดาห์แล้ว!') : t(`${week.count} of ${week.goal} study days`, `เรียนแล้ว ${week.count} จาก ${week.goal} วัน`)}</strong>
        <p>{won ? t('You solved a new problem independently. Revisit this skill in a week.', 'แก้โจทย์ใหม่ด้วยตัวเองสำเร็จ กลับมาทบทวนอีกครั้งในสัปดาห์หน้า') :
          due !== reviewDate(result) ? t('Your next review is already scheduled.', 'กำหนดวันทบทวนถัดไปไว้แล้ว') : t('Come back tomorrow for a fresh question. Solve it without a hint to earn a badge.', 'พรุ่งนี้กลับมาทำโจทย์ใหม่โดยไม่ใช้คำใบ้เพื่อรับเหรียญ')}</p>
        <small>{t('Next review','ทบทวนครั้งถัดไป')} · {due}</small>
      </div>
      <button className="btn btn-primary" onClick={onExit}>{t('Back to dashboard','กลับหน้าหลัก')} <ArrowRight size={17}/></button>
    </div>;
  }
  const skill = skills[m.section];
  const count = missionCount(m);
  const reflection = m.index === count;
  const q = exercise(m.section, m.sequence + Math.max(m.index, 0), m.recall);
  const help = state.languageMode !== 'EN_EXAM';
  const choices = reflection ? skill.reflect.map(row => row[lang]) : q.choices;
  const right = reflection ? skill.answer : q.answer;
  const locked = !!answer || (reflection && m.selected === right);
  const next = () => onMission({ type: 'next' });
  return <section className="mission-session">
    <div className="panel-title"><button className="text-link" onClick={onExit}><ArrowLeft size={16}/>{t('Save & exit','บันทึกแล้วออก')}</button>
      <b>{m.recall ? t('Review','ทบทวน') : skill.name[lang]}</b></div>
    <progress aria-label="Progress" max={m.recall ? 1 : count + 2} value={m.answers.length + Number(!m.recall && m.index >= 0)}/>
    <div className="study-panel mission-card" key={m.index}>
      {m.index < 0 ? <>
        <div className="mission-kicker"><BookOpen size={17}/>{t('Worked example','ตัวอย่าง')} · {m.section}</div>
        <h1>{skill.example[lang]}</h1>
        <div className="mission-example">{skill.steps.map((step, i) => i % 2 ? <small key={i}>{step}</small> : <strong key={i}>{step}</strong>)}</div>
        <p>{skill.rule[lang]}</p>
        {help && <details><summary><Languages size={17}/> {t('Explain in Thai','อธิบายภาษาอังกฤษ')}</summary>{skill.rule[1-lang]}</details>}
        <button className="btn btn-primary" onClick={next}>{t('Try it','ลองทำโจทย์')} · {count} {t(count === 1 ? 'question' : 'questions','ข้อ')} <ArrowRight size={17}/></button>
      </> : <>
        <div className="mission-kicker">{reflection ? <Lightbulb size={17}/> : <Target size={17}/>}
          {reflection ? t('Reflect','สรุปหลักการ') : m.recall ? t('Fresh challenge','โจทย์ทบทวน') : t(`Question ${m.index+1} of ${count}`, `ข้อ ${m.index+1} จาก ${count}`)} · {m.section}</div>
        <h1>{reflection ? t('Which rule will you use next time?', 'ครั้งหน้าจะใช้หลักการใด?') : q.prompt}</h1>
        <div className="mission-options">{choices.map((choice, i) => {
          const selected = m.selected === i;
          const correct = locked && i === right;
          const wrong = (locked || reflection) && selected && i !== right;
          return <button key={i} disabled={locked} aria-pressed={selected} className={correct ? 'correct' : wrong ? 'incorrect' : ''}
            onClick={() => onMission({ type: 'pick', choice: i })}>
            <b>{'ABCDE'[i]}</b>{choice}{correct ? <Check size={18}/> : wrong ? <X size={18}/> : null}
          </button>;
        })}</div>
        {reflection ? m.selected != null && <div ref={feedback} role="status">
          <div className="mission-note">{locked ? <CircleCheck size={18}/> : t('Try again.','ลองอีกครั้ง')} {skill.rule[lang]}</div>
          {locked && <button className="btn btn-primary" onClick={() => onMission({ type: 'finish' })}>{t('Finish mission','จบภารกิจ')} · +5 XP</button>}
        </div> : answer ? <div ref={feedback}>
          <div className={'mission-note' + (answer.correct ? '' : ' missed')} role="status">
            <strong>{answer.correct ? t('Correct','ถูกต้อง') : t('Let’s work through it','ลองดูวิธีทำ')} {answer.xp > 0 && `· +${answer.xp} XP`}</strong>
            {q.formula && <b>{q.formula}</b>}<p>{q.explanation[lang]}</p>
            {help && <details><summary>{t('Explain in Thai','อธิบายภาษาอังกฤษ')}</summary>{q.explanation[1-lang]}</details>}
          </div>
          <button className="btn btn-primary" onClick={next}>{m.recall ? t('See results', 'ดูผล') : m.index+1 === count ? t('Reflect','สรุปหลักการ') : t('Next question','ข้อถัดไป')} <ArrowRight size={18}/></button>
        </div> : <div ref={m.hinted ? feedback : undefined}>
          {help && (m.hinted ? <div className="mission-note" lang="th">{q.hint}</div> :
            <button className="text-link" onClick={() => onMission({ type: 'hint' })}><Lightbulb size={16}/>{t('Thai hint · guided practice','คำใบ้ภาษาไทย · ฝึกแบบมีตัวช่วย')}</button>)}
          <button className="btn btn-primary" disabled={m.selected == null} onClick={() => onMission({ type: 'submit', seconds: seconds.current })}>{t('Check answer','ตรวจคำตอบ')}</button>
          {help && <small>{t('Only independent answers earn question XP.', 'เฉพาะคำตอบที่ไม่ใช้คำใบ้เท่านั้นที่จะได้ XP สำหรับข้อนี้')}</small>}
        </div>}
      </>}
    </div>
  </section>;
}
