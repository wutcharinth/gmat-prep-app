import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Headphones,
  Lightbulb,
  BookOpen,
  Sparkles,
  PlayCircle,
  Info
} from 'lucide-react';
import { CURRICULUM_LESSONS } from '../data/curriculum';
import type { LanguageMode, Lesson, SectionId, StudyTrack } from '../types/gmat';
import { VoiceButton } from '../components/VoiceButton';
import { ExamGuide } from '../components/ExamGuide';
import { LessonVisual } from '../components/LessonVisual';

interface LearnViewProps {
  languageMode: LanguageMode;
  studyTrack: StudyTrack;
  completedLessons: string[];
  initialTab?: 'LESSONS' | 'GUIDE';
  onToggleLessonComplete: (lessonId: string) => void;
  onPracticeSubtopic: (section: SectionId, subtopicId: string) => void;
  onOpenMocks?: () => void;
}

export const LearnView: React.FC<LearnViewProps> = ({
  languageMode,
  studyTrack,
  completedLessons,
  initialTab = 'LESSONS',
  onToggleLessonComplete,
  onPracticeSubtopic,
  onOpenMocks
}) => {
  const [learnTab, setLearnTab] = useState<'LESSONS' | 'GUIDE'>(initialTab);
  const [sectionFilter, setSectionFilter] = useState<'ALL' | SectionId>('ALL');
  const [selectedId, setSelectedId] = useState<string>(CURRICULUM_LESSONS[0].id);
  const [commuteMode, setCommuteMode] = useState(false);

  const isThai = languageMode === 'TH_ASSIST';
  const langKey: 'th' | 'en' = languageMode === 'TH_ASSIST' ? 'th' : 'en';

  const visibleLessons = useMemo(() => {
    return CURRICULUM_LESSONS.filter((l) => {
      if (sectionFilter !== 'ALL' && l.section !== sectionFilter) return false;
      if (studyTrack === 'FAST_TRACK' && l.track === 'DEEP_ONLY') return false;
      return true;
    });
  }, [sectionFilter, studyTrack]);

  const activeLesson: Lesson =
    visibleLessons.find((l) => l.id === selectedId) ?? visibleLessons[0] ?? CURRICULUM_LESSONS[0];

  const isDone = completedLessons.includes(activeLesson.id);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className="page-header">
        <div>
          <h1 className="page-title">{isThai ? 'บทเรียนหลัก & คู่มือข้อสอบ GMAT 2026' : 'Curriculum & Latest GMAT Exam Guide'}</h1>
          <p className="page-sub">
            {learnTab === 'GUIDE'
              ? isThai ? 'เข้าใจโครงสร้างข้อสอบ GMAT ล่าสุด (Focus Edition) ตั้งแต่ต้นจนจบในหน้าเดียว' : 'End-to-end overview of the latest GMAT Focus Edition format, timing, scoring & rules.'
              : studyTrack === 'FAST_TRACK'
                ? isThai ? 'โหมดเร่งรัด 20 ชม. — เน้นสูตรลัดและจุดออกสอบสูงสุด' : 'Fast-Track 20h Mode — highest-yield core lessons & shortcuts.'
                : isThai ? 'โหมดเจาะลึก 3–6 เดือน — ครบทุกบทและเทคนิคระดับ 675–705+' : 'Deep Mastery Track — full 675–705+ syllabus with mastery gates.'}
          </p>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', alignItems: 'center' }}>
          <div className="seg-tabs">
            <button type="button" className={`seg-tab ${learnTab === 'LESSONS' ? 'active' : ''}`} onClick={() => setLearnTab('LESSONS')}>
              <BookOpen size={14} style={{ marginRight: 5, verticalAlign: '-2px' }} />
              {isThai ? 'บทเรียน & สูตร' : 'Lessons'}
            </button>
            <button type="button" className={`seg-tab ${learnTab === 'GUIDE' ? 'active' : ''}`} onClick={() => setLearnTab('GUIDE')}>
              <Info size={14} style={{ marginRight: 5, verticalAlign: '-2px' }} />
              {isThai ? 'คู่มือสอบ GMAT 2026' : 'Latest GMAT Guide'}
            </button>
          </div>

          {learnTab === 'LESSONS' && (
            <button
              type="button"
              className={`btn btn-sm ${commuteMode ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setCommuteMode((v) => !v)}
            >
              <Headphones size={15} />
              <span>{isThai ? 'ฟังสรุปเดินทาง' : 'Commute Audio'}</span>
            </button>
          )}
        </div>
      </div>

      {learnTab === 'GUIDE' ? (
        <ExamGuide
          languageMode={languageMode}
          onStartPractice={() => onPracticeSubtopic('QR', 'qr-number-properties')}
          onStartMock={onOpenMocks}
        />
      ) : (
        <>

      {/* Commute Audio Playlist Drawer */}
      {commuteMode && (
        <div
          className="card-elevated"
          style={{
            background: 'linear-gradient(135deg, var(--navy) 0%, var(--navy-2) 100%)',
            color: '#FFFFFF',
            border: 'none'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
            <div>
              <strong style={{ fontSize: 17, display: 'flex', alignItems: 'center', gap: 8 }}>
                <PlayCircle size={19} color="#2DD4BF" />
                {isThai ? 'เพลย์ลิสต์เสียงสรุป ElevenLabs (ไทย / อังกฤษ)' : 'ElevenLabs Commute Audio Briefings'}
              </strong>
              <p style={{ fontSize: 13, color: '#CBD5E1', marginTop: 3 }}>
                {isThai ? 'กดฟังสรุปสูตรและกับดักสำคัญแต่ละบทได้ทันทีระหว่างเดินทางบนรถไฟฟ้าหรือขับรถ' : 'Hands-free 1-minute audio briefings for each core GMAT Focus domain.'}
              </p>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 10 }}>
            {CURRICULUM_LESSONS.map((l) => (
              <div
                key={l.id}
                style={{
                  background: 'rgba(255,255,255,0.08)',
                  borderRadius: 12,
                  padding: '12px 14px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 8
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6 }}>
                  <span className="badge badge-teal">{l.section}</span>
                  <span style={{ fontSize: 11.5, color: '#94A3B8' }}>~2 min audio</span>
                </div>
                <strong style={{ fontSize: 14, lineHeight: 1.35 }}>{l.title[langKey]}</strong>
                <div style={{ display: 'flex', gap: 6, marginTop: 'auto' }}>
                  <VoiceButton text={l.audioScript.th} lang="th" label="TH ฟังไทย" />
                  <VoiceButton text={l.audioScript.en} lang="en" label="EN Listen" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Section Filter */}
      <div className="seg-tabs" role="tablist">
        {(['ALL', 'QR', 'VR', 'DI'] as const).map((sec) => (
          <button
            key={sec}
            type="button"
            className={`seg-tab ${sectionFilter === sec ? 'active' : ''}`}
            onClick={() => setSectionFilter(sec)}
          >
            {sec === 'ALL'
              ? isThai ? 'ทุกพาร์ท' : 'All Sections'
              : sec === 'QR'
                ? 'Quant (QR)'
                : sec === 'VR'
                  ? 'Verbal (VR)'
                  : 'Data Insights (DI)'}
          </button>
        ))}
      </div>

      {/* Master-Detail Curriculum Layout */}
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(240px, 320px) 1fr', gap: 18, alignItems: 'start' }} className="exam-split">
        {/* Lesson List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {visibleLessons.map((lesson) => {
            const done = completedLessons.includes(lesson.id);
            const active = lesson.id === activeLesson.id;
            return (
              <button
                key={lesson.id}
                type="button"
                className="card"
                onClick={() => setSelectedId(lesson.id)}
                style={{
                  textAlign: 'left',
                  padding: '14px 16px',
                  borderColor: active ? 'var(--teal)' : 'var(--border)',
                  background: active ? 'var(--teal-soft)' : 'var(--surface)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="badge badge-blue">{lesson.section}</span>
                  <span style={{ fontSize: 12, color: done ? 'var(--success)' : 'var(--muted)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 4 }}>
                    {done && <CheckCircle2 size={14} />}
                    {lesson.estMinutes} min
                  </span>
                </div>
                <strong style={{ fontSize: 14.5, lineHeight: 1.35, color: 'var(--ink)' }}>
                  {lesson.title[langKey]}
                </strong>
                {languageMode === 'TH_ASSIST' && (
                  <span style={{ fontSize: 12, color: 'var(--muted)' }}>{lesson.title.en}</span>
                )}
              </button>
            );
          })}
        </div>

        {/* Active Lesson Content */}
        <article className="card-elevated" style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 }}>
            <div>
              <div style={{ display: 'flex', gap: 8, marginBottom: 6 }}>
                <span className="badge badge-teal">{activeLesson.section}</span>
                <span className="badge badge-muted">Mastery Gate: 80% E / 75% M / 65% H</span>
              </div>
              <h2 style={{ fontSize: 22, fontWeight: 800, lineHeight: 1.3 }}>
                {activeLesson.title[langKey]}
              </h2>
              {languageMode === 'TH_ASSIST' && (
                <div style={{ fontSize: 14, color: 'var(--muted)', marginTop: 2 }}>{activeLesson.title.en}</div>
              )}
            </div>

            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <VoiceButton
                text={activeLesson.audioScript[langKey]}
                lang={langKey}
                label={isThai ? 'ฟังสรุปบทนี้' : 'Audio Briefing'}
              />
              <button
                type="button"
                className={`btn btn-sm ${isDone ? 'btn-primary' : 'btn-secondary'}`}
                onClick={() => onToggleLessonComplete(activeLesson.id)}
              >
                <CheckCircle2 size={15} />
                {isDone ? (isThai ? 'เรียนจบแล้ว' : 'Completed') : (isThai ? 'ทำเครื่องหมายว่าเรียนจบ' : 'Mark Complete')}
              </button>
            </div>
          </div>

          <p style={{ fontSize: 15, lineHeight: 1.65, color: 'var(--ink-2)' }}>
            {activeLesson.summary[langKey]}
          </p>

          {/* Animated Visual Concept Diagram */}
          <LessonVisual lessonId={activeLesson.id} isThai={isThai} />

          {/* Core Rules */}
          <div>
            <h3 style={{ fontSize: 15.5, fontWeight: 800, marginBottom: 10, display: 'flex', alignItems: 'center', gap: 7 }}>
              <BookOpen size={16} color="var(--teal)" />
              {isThai ? 'หลักการสำคัญที่ต้องแม่น' : 'Core Rules & Frameworks'}
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {activeLesson.keyRules.map((rule, i) => (
                <div key={i} style={{ padding: '11px 14px', borderRadius: 10, background: 'var(--surface-2)', border: '1px solid var(--border)', fontSize: 14.5 }}>
                  <div>{rule[langKey]}</div>
                  {languageMode === 'TH_ASSIST' && (
                    <div style={{ fontSize: 13, color: 'var(--muted)', marginTop: 4 }}>{rule.en}</div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Formula Vault */}
          {activeLesson.formulas && (
            <div>
              <h3 style={{ fontSize: 15.5, fontWeight: 800, marginBottom: 10 }}>
                {isThai ? 'คลังสูตรลัด (Formula Vault)' : 'Formula Vault'}
              </h3>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {activeLesson.formulas.map((f) => (
                  <code
                    key={f}
                    className="mono"
                    style={{
                      background: 'var(--navy)',
                      color: '#2DD4BF',
                      padding: '8px 13px',
                      borderRadius: 10,
                      fontSize: 13.5,
                      fontWeight: 700
                    }}
                  >
                    {f}
                  </code>
                ))}
              </div>
            </div>
          )}

          {/* Thai Trap Callout */}
          <div className="trap-box">
            <strong>
              <Lightbulb size={15} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 5 }} />
              {isThai ? 'กับดักที่คนไทยมักพลาด (675–705+)' : 'High-Frequency 700+ Trap'}
            </strong>
            <div>{activeLesson.thaiTrapCallout[langKey]}</div>
          </div>

          {/* Worked Example: Formal vs Shortcut */}
          <div style={{ padding: 16, borderRadius: 14, background: 'var(--surface-2)', border: '1px solid var(--border)' }}>
            <div style={{ fontSize: 13, fontWeight: 800, color: 'var(--teal)', marginBottom: 6, display: 'flex', alignItems: 'center', gap: 6 }}>
              <Sparkles size={14} /> {isThai ? 'ตัวอย่างโจทย์จริง: วิธีเต็ม vs ทางลัด' : 'Worked Example: Formal vs. Fast Shortcut'}
            </div>
            <p style={{ fontWeight: 700, fontSize: 14.8, marginBottom: 12 }}>{activeLesson.workedExample.problem}</p>
            <div className="grid-2">
              <div style={{ background: 'var(--surface)', padding: 12, borderRadius: 10, border: '1px solid var(--border)', fontSize: 13.8 }}>
                <strong style={{ display: 'block', marginBottom: 4, color: 'var(--blue)' }}>📘 Formal Method</strong>
                {activeLesson.workedExample.formal[langKey]}
              </div>
              <div style={{ background: 'var(--surface)', padding: 12, borderRadius: 10, border: '1px solid var(--border)', fontSize: 13.8 }}>
                <strong style={{ display: 'block', marginBottom: 4, color: 'var(--teal)' }}>⚡ 705+ Shortcut</strong>
                {activeLesson.workedExample.shortcut[langKey]}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onPracticeSubtopic(activeLesson.section, activeLesson.id)}
            >
              {isThai ? 'ฝึกโจทย์บทนี้ทันที' : 'Drill This Topic Now'} →
            </button>
          </div>
        </article>
      </div>
        </>
      )}
    </div>
  );
};
