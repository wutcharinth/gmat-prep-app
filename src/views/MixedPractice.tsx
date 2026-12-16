import { useState } from 'react';
import { ArrowLeft, BookOpen, Headphones, MessagesSquare } from 'lucide-react';
import type { SectionId, UserState } from '../types/gmat';
import type { Destination } from '../components/Layout';
import { missionQuestion, skills } from '../data/missions';
import { mixedSet, type MissionAction } from '../utils/missions';

export function MixedPractice({ state, today, onMission, onNavigate, onExit }: {
  state: UserState; today: string; onMission: (action: MissionAction) => void;
  onNavigate: (tab: Destination, section: SectionId, lesson: string) => void;
  onExit: () => void;
}) {
  const { section, question, answers } = mixedSet(state, today);
  const [choice, pick] = useState<number>();
  const [start, setStart] = useState(() => Date.now());
  const th = state.languageMode === 'TH_ASSIST';
  const t = (en:string, thai:string) => th ? thai : en;
  return <section className="mission-session">
    <div className="panel-title"><button className="text-link" onClick={onExit}><ArrowLeft size={16}/>{t('Dashboard','หน้าหลัก')}</button>
      <b>{t('Daily mix','โจทย์ผสมประจำวัน')} · {answers.length}/3</b></div>
    <progress aria-label={t('Progress','ความคืบหน้า')} value={answers.length} max={3}/>
    {question ? <div className="study-panel mission-card" key={section}>
      <div className="mission-kicker">{section} · {skills[section].name[th ? 1 : 0]}</div>
      <h1>{question.prompt}</h1>
      <div className="mission-options">{question.choices.map((c,i) =>
        <button key={i} aria-pressed={choice===i} onClick={() => pick(i)}><b>{'ABCDE'[i]}</b>{c}</button>)}</div>
      <button className="btn btn-primary" disabled={choice==null} onClick={() => {
        if (choice == null) return;
        onMission({type:'mixed', section, day:today, choice, seconds:Math.round((Date.now()-start)/1000)});
        setStart(Date.now());
        pick(undefined);
        window.scrollTo(0,0);
      }}>{answers.length===2 ? t('See results','ดูผล') : t('Next question','ข้อถัดไป')}</button>
    </div> : <div className="study-panel mission-card">
      <h1>{answers.filter(a => a.isCorrect).length}/3 {t('correct','ข้อถูก')} · +{answers.reduce((n,a)=>n+(a.xp??0),0)} XP</h1>
      <p>{t('A new set will be ready tomorrow.','ชุดใหม่จะพร้อมในวันพรุ่งนี้')}</p>
      {answers.map(a => {
        const q = missionQuestion(a.section, Number(a.questionId.split('-').pop()));
        const topic = skills[a.section];
        return <div key={a.id} className={'mission-note'+(a.isCorrect?'':' missed')}>
          <strong>{a.section} · {topic.name[th?1:0]}</strong><p>{q.prompt}</p>
          <p>{t('Your answer','คำตอบของคุณ')} · {a.answerText}</p>
          <b>{t('Correct answer','คำตอบที่ถูก')} · {q.choices[q.answer]}</b>
          <p>{q.explanation[th?1:0]}</p>
          <div className="elo-actions">
            <button onClick={()=>onNavigate('learn',a.section,topic.id)}><BookOpen size={15}/>{t('Lesson','บทเรียน')}</button>
            <button onClick={()=>onNavigate('audio',a.section,topic.id)}><Headphones size={15}/>{t('Podcast','พอดแคสต์')}</button>
            <button onClick={()=>onNavigate('community',a.section,topic.id)}><MessagesSquare size={15}/>{t('Ask','ถาม')}</button>
          </div>
        </div>;
      })}
      <button className="btn btn-primary" onClick={onExit}>{t('Back to dashboard','กลับหน้าหลัก')}</button>
    </div>}
  </section>;
}
