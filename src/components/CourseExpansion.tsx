import { useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, Lightbulb } from 'lucide-react';
import quant from '../data/courseExpansionQuant.json';
import verbalDi from '../data/courseExpansionVerbalDI.json';
import './course-expansion.css';

type Item = {
  prompt: string; steps: string[]; answer: string; trap?: string; hint?: string;
  plot?: { title: string; labels: string[]; values: number[]; unit: string };
  data?: { headers: string[]; rows: string[][] };
};
type Unit = { skills: string[]; worked: Item[]; practice: Item[] };
const units: Record<string, Record<'en' | 'th', Unit>> = { ...quant, ...verbalDi };
const examSource = 'https://www.mba.com/exams/gmat-exam/about/exam-content';
const quantSource = 'https://www.gmatninja.com/free-gmat-course/quant/';
const criticalSource = 'https://www.youtube.com/playlist?list=PLn5y_RKBkchT3AjwYBn0c_HgR56gcoCp2';
const readingSource = 'https://www.youtube.com/playlist?list=PLn5y_RKBkchSxrPyqSJh5f0ixAXhjJXs6';
const diSource = 'https://gmatclub.com/forum/data-insights-live-videos-with-gmat-ninja-october-419033.html';

function RateChart({ plot }: { plot: NonNullable<Item['plot']> }) {
  const x = (i: number) => 48 + i * 116;
  const y = (value: number) => 137 - value * 1.9;
  return <figure className="course-chart">
    <figcaption>{plot.title}</figcaption>
    <svg viewBox="0 0 320 166" role="img" aria-label={plot.labels.map((label, i) => label + ': ' + plot.values[i] + plot.unit).join(', ')}>
      {[0, 20, 40, 60].map(tick => <g key={tick}>
        <text x="33" y={y(tick) + 4} textAnchor="end">{tick}{plot.unit}</text>
        <line x1="42" x2="289" y1={y(tick)} y2={y(tick)} className="course-chart-grid" />
      </g>)}
      <polyline points={plot.values.map((value, i) => x(i) + ',' + y(value)).join(' ')} className="course-chart-line" />
      {plot.values.map((value, i) => <g key={i}>
        <circle cx={x(i)} cy={y(value)} r="4" className="course-chart-dot" />
        <text x={x(i)} y={y(value)-8} textAnchor="middle">{value}{plot.unit}</text>
        <text x={x(i)} y="156" textAnchor="middle">{plot.labels[i]}</text>
      </g>)}
    </svg>
  </figure>;
}

function Answer({ item, th, worked }: { item: Item; th: boolean; worked: boolean }) {
  const [shown, setShown] = useState(0);
  const [hint, setHint] = useState(false);
  const complete = shown >= item.steps.length;
  return (
    <div className="course-exercise">
      <p className="course-exercise-prompt">{item.prompt}</p>
      {item.plot && <RateChart plot={item.plot} />}
      {item.data && <div className="course-table-scroll" tabIndex={0}
        role="region" aria-label={th ? 'ตารางข้อมูลประกอบโจทย์' : 'Exercise data table'}>
        <table><thead><tr>{item.data.headers.map((header, i) => <th key={i} scope="col">{header}</th>)}</tr></thead>
          <tbody>{item.data.rows.map((row, i) => <tr key={i}>{row.map((cell, j) => <td key={j}>{cell}</td>)}</tr>)}</tbody>
        </table>
      </div>}
      {!worked && shown === 0 && <p className="course-exercise-meta">{th
        ? 'ลองเขียนวิธีคิดของคุณก่อนเปิดเฉลย'
        : 'Work it out first, then reveal and compare each step.'}</p>}
      {!worked && item.hint && shown === 0 && <>
        <button type="button" className="text-link" aria-expanded={hint} onClick={() => setHint(!hint)}>
          <Lightbulb size={15} aria-hidden="true" />{hint ? (th ? 'ซ่อนคำใบ้' : 'Hide hint') : (th ? 'ดูคำใบ้' : 'Show hint')}
        </button>
        {hint && <p className="course-exercise-meta">{item.hint}</p>}
      </>}
      <div aria-live="polite">
        {shown > 0 && <ol>{item.steps.slice(0, shown).map((step, i) => <li key={i}>{step}</li>)}</ol>}
        {complete && <>
          <p className="course-exercise-answer"><CheckCircle2 size={17} aria-hidden="true" />
            <strong>{th ? 'คำตอบ:' : 'Answer:'}</strong> {item.answer}
          </p>
          {item.trap && <p className="course-exercise-meta"><strong>{th ? 'กับดัก:' : 'Common trap:'}</strong> {item.trap}</p>}
        </>}
      </div>
      <button type="button" className="btn btn-secondary btn-sm" onClick={() => setShown(complete ? 0 : shown + 1)}>
        {!complete && <ArrowRight size={15} aria-hidden="true" />}
        {complete ? (th ? 'ซ่อนวิธีทำ' : 'Hide solution') : shown === 0
          ? (th ? 'เปิดวิธีทำขั้นแรก' : 'Reveal first step')
          : (th ? 'เปิดขั้นถัดไป' : 'Reveal next step')}
      </button>
    </div>
  );
}

export function CourseExpansion({ lessonId, lang, mode }: {
  lessonId: string; lang: 'en' | 'th'; mode: 'concept' | 'worked' | 'practice';
}) {
  const unit = units[lessonId]?.[lang];
  const th = lang === 'th';
  if (!unit) return null;
  if (mode === 'concept') {
    const resource = lessonId.startsWith('qr-') ? quantSource : lessonId.startsWith('di-') ? diSource
      : lessonId.startsWith('vr-rc-') ? readingSource : criticalSource;
    const label = lessonId.startsWith('di-') ? 'GMAT Club: Data Insights' : lessonId.startsWith('qr-')
      ? 'GMAT Ninja: Quant' : lessonId.startsWith('vr-rc-') ? 'GMAT Ninja: Reading Comprehension' : 'GMAT Ninja: Critical Reasoning';
    return <section className="course-expansion">
      <h3><BookOpen size={18} aria-hidden="true" />{th ? 'เป้าหมายของบทเรียน' : 'What you’ll learn'}</h3>
      <ul className="course-skills">{unit.skills.map((skill, i) => <li key={i}>{skill}</li>)}</ul>
      <details className="course-sources">
        <summary>{th ? 'แหล่งเรียนรู้เสริม' : 'Further study'}</summary>
        <p>{th ? 'วิดีโอเสริมเป็นภาษาอังกฤษ ตัวอย่างและแบบฝึกหัดในบทเรียนนี้เขียนขึ้นใหม่' :
          'The worked examples and exercises here are original. These English-language sources offer further study.'}</p>
        <ul>
          <li><a href={examSource} target="_blank" rel="noopener noreferrer">{th ? 'GMAC: ขอบเขตข้อสอบปัจจุบัน' : 'GMAC: Current exam content'}</a></li>
          <li><a href={resource} target="_blank" rel="noopener noreferrer">{label}</a></li>
        </ul>
      </details>
    </section>;
  }
  const worked = mode === 'worked';
  const items = worked ? unit.worked : unit.practice;
  return <section className="course-expansion">
    <h3><BookOpen size={18} aria-hidden="true" />{worked
      ? (th ? 'ตัวอย่างเพิ่มเติมแบบทีละขั้น' : 'More step-by-step examples')
      : (th ? 'แบบฝึกหัดเพิ่มเติม' : 'More practice, with solutions')}</h3>
    <div className="course-exercises">{items.map((item, i) => <details key={i} open={worked && i === 0 ? true : undefined}>
      <summary>{worked ? (th ? 'ตัวอย่าง' : 'Example') : (th ? 'ข้อ' : 'Exercise')} {i + 1}</summary>
      <Answer item={item} th={th} worked={worked} />
    </details>)}</div>
  </section>;
}
