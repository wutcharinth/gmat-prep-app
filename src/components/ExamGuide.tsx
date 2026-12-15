import React from 'react';
import {
  Award,
  BookOpenCheck,
  Calculator,
  CalendarClock,
  CheckCircle2,
  Clock,
  Edit3,
  Globe,
  Layers,
  ShieldCheck,
  Sparkles,
  XCircle
} from 'lucide-react';
import type { LanguageMode } from '../types/gmat';
import { VoiceButton } from './VoiceButton';

interface ExamGuideProps {
  languageMode: LanguageMode;
  onStartPractice?: () => void;
  onStartMock?: () => void;
}

export const ExamGuide: React.FC<ExamGuideProps> = ({
  languageMode,
  onStartPractice,
  onStartMock
}) => {
  const isThai = languageMode === 'TH_ASSIST';
  const langKey: 'th' | 'en' = isThai ? 'th' : 'en';

  const audioOverview = isThai
    ? 'สรุปภาพรวมข้อสอบ GMAT ล่าสุด หรือ GMAT Focus Edition ครับ ข้อสอบใช้เวลาทั้งหมด 2 ชั่วโมง 15 นาที แบ่งเป็น 3 พาร์ท พาร์ทละ 45 นาที รวม 64 ข้อ ได้แก่ คณิตศาสตร์ 21 ข้อ ภาษาอังกฤษ 23 ข้อ และวิเคราะห์ข้อมูล 20 ข้อ โดยพาร์ทวิเคราะห์ข้อมูลมีเครื่องคิดเลขบนจอให้ใช้ คะแนนเต็ม 205 ถึง 805 คะแนน เป้าหมาย 675 ถึง 705 บวก คือระดับท็อป 1 ถึง 5 เปอร์เซ็นต์ของโลกครับ จุดเด่นคือเลือกเรียงลำดับพาร์ทสอบได้ 6 แบบ มีเวลาพัก 10 นาที และสามารถย้อนกลับมาแก้คำตอบได้สูงสุด 3 ข้อต่อพาร์ทครับ'
    : 'Here is your end-to-end overview of the latest GMAT Exam, Focus Edition. Total testing time is 2 hours and 15 minutes across 3 equally weighted 45-minute sections totaling 64 questions: Quantitative Reasoning with 21 questions, Verbal Reasoning with 23 questions, and Data Insights with 20 questions plus an on-screen calculator. Total scores run from 205 to 805, and 675 to 705 plus places you in the 95th to 99th percentile. You can choose any of 6 section orders, take one optional 10-minute break, and edit up to 3 answers per section.';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* Hero Overview Card */}
      <div
        className="card-elevated"
        style={{
          background: 'linear-gradient(145deg, var(--navy) 0%, var(--navy-2) 100%)',
          color: '#FFFFFF',
          border: 'none',
          display: 'flex',
          flexDirection: 'column',
          gap: 14
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 }}>
          <div>
            <span className="badge badge-teal" style={{ marginBottom: 8 }}>
              {isThai ? 'อัปเดตล่าสุด 2026 • GMAT Focus Edition' : 'Latest 2026 Official Format • GMAT Focus Edition'}
            </span>
            <h2 style={{ fontSize: 24, fontWeight: 800, lineHeight: 1.25 }}>
              {isThai ? 'คู่มือเข้าใจข้อสอบ GMAT ฉบับล่าสุดแบบครบจบในหน้าเดียว' : 'Complete End-to-End Guide to the Latest GMAT Exam'}
            </h2>
            <p style={{ fontSize: 14.5, color: '#CBD5E1', marginTop: 6, maxWidth: 740, lineHeight: 1.55 }}>
              {isThai
                ? 'ข้อสอบ GMAT ปัจจุบันใช้รูปแบบ GMAT Focus Edition 100% — สั้นลง กระชับขึ้น ตัดเรียงความ (AWA) ตัดแกรมมาร์ (SC) และตัดเรขาคณิตออกทั้งหมด เน้นทักษะการคิดวิเคราะห์และตีความข้อมูลสำหรับธุรกิจยุคใหม่'
                : 'The current GMAT Exam (Focus Edition) is shorter, sharper, and 100% focused on modern business reasoning—with the Essay (AWA), Sentence Correction, and Geometry completely removed.'}
            </p>
          </div>
          <VoiceButton
            text={audioOverview}
            lang={langKey}
            label={isThai ? 'ฟังสรุปภาพรวม 1 นาที' : 'Listen 1-Min Overview'}
          />
        </div>

        <div className="grid-4">
          {[
            { val: '2h 15m', lbl: isThai ? 'เวลาสอบรวม (+พัก 10 นาที)' : 'Total Time (+10m break)' },
            { val: '64 Qs', lbl: isThai ? 'จำนวนข้อรวม 3 พาร์ท' : 'Total Questions (3 Sections)' },
            { val: '205–805', lbl: isThai ? 'ช่วงคะแนน (ลงท้ายด้วย 5)' : 'Score Scale (ends in 5)' },
            { val: '5 Years', lbl: isThai ? 'อายุผลคะแนน' : 'Official Score Validity' }
          ].map((item) => (
            <div key={item.val} style={{ background: 'rgba(255,255,255,0.08)', borderRadius: 12, padding: '12px 14px' }}>
              <div className="mono" style={{ fontSize: 22, fontWeight: 800, color: '#2DD4BF' }}>{item.val}</div>
              <div style={{ fontSize: 12.5, color: '#CBD5E1', marginTop: 2 }}>{item.lbl}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Section-by-Section Breakdown */}
      <div className="card">
        <h3 style={{ fontSize: 18, fontWeight: 800, marginBottom: 4, display: 'flex', alignItems: 'center', gap: 8 }}>
          <Layers size={18} color="var(--teal)" />
          {isThai ? '1. โครงสร้างข้อสอบทั้ง 3 พาร์ท (น้ำหนักคะแนนเท่ากัน 1/3 ทุกพาร์ท)' : '1. The 3 Equally Weighted Sections (45 Minutes Each)'}
        </h3>
        <p style={{ fontSize: 13.5, color: 'var(--muted)', marginBottom: 14 }}>
          {isThai
            ? 'แต่ละพาร์ทมีคะแนน 60–90 และนำมารวมกันอย่างเท่าเทียมเพื่อคำนวณคะแนนรวม 205–805'
            : 'Each section is scored 60–90 and contributes an equal one-third to your 205–805 Total Score.'}
        </p>

        <div className="grid-3">
          {/* QR */}
          <div style={{ padding: 16, borderRadius: 14, background: 'var(--surface-2)', border: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="badge badge-teal">Quantitative (QR)</span>
              <span className="mono" style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--muted)' }}>21 Qs • 45m</span>
            </div>
            <strong style={{ fontSize: 15.5 }}>{isThai ? 'คณิตศาสตร์เชิงวิเคราะห์ (~2:08 นาที/ข้อ)' : 'Problem Solving Only (~2:08/Q)'}</strong>
            <p style={{ fontSize: 13.5, color: 'var(--ink-2)', lineHeight: 1.55 }}>
              {isThai
                ? 'วัดการแก้โจทย์เลข: เลขคณิต, สมบัติจำนวน, พีชคณิต, อัตราส่วน/ร้อยละ, อัตราเร็ว/งาน, สถิติ/เซต, ความน่าจะเป็น'
                : 'Tests Arithmetic, Number Properties, Algebra, Ratios/Percents, Rates/Work, Stats/Sets, and Combinatorics & Probability.'}
            </p>
            <div style={{ fontSize: 12.5, color: 'var(--coral)', fontWeight: 700, display: 'flex', alignItems: 'flex-start', gap: 5 }}>
              <XCircle size={13} style={{ flexShrink: 0, marginTop: 2 }} />
              <span>{isThai ? 'ไม่มีเรขาคณิต • ไม่มี Data Sufficiency • ห้ามใช้เครื่องคิดเลข' : 'No Geometry • No Data Sufficiency • No Calculator'}</span>
            </div>
          </div>

          {/* VR */}
          <div style={{ padding: 16, borderRadius: 14, background: 'var(--surface-2)', border: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="badge badge-blue">Verbal (VR)</span>
              <span className="mono" style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--muted)' }}>23 Qs • 45m</span>
            </div>
            <strong style={{ fontSize: 15.5 }}>{isThai ? 'การอ่านและวิเคราะห์เหตุผล (~1:57 นาที/ข้อ)' : 'CR + Reading Comprehension (~1:57/Q)'}</strong>
            <p style={{ fontSize: 13.5, color: 'var(--ink-2)', lineHeight: 1.55 }}>
              {isThai
                ? 'แบ่งเป็น 2 แนวหลัก: Critical Reasoning (วิเคราะห์สมมติฐาน/หักล้าง/สนับสนุน) และ Reading Comprehension (อ่านบทความวิชาการ)'
                : 'Two question types: Critical Reasoning (Assumptions, Weaken, Strengthen, Evaluate, Inference) and Reading Comprehension passages.'}
            </p>
            <div style={{ fontSize: 12.5, color: 'var(--coral)', fontWeight: 700, display: 'flex', alignItems: 'flex-start', gap: 5 }}>
              <XCircle size={13} style={{ flexShrink: 0, marginTop: 2 }} />
              <span>{isThai ? 'ตัด Sentence Correction (แกรมมาร์) และ Essay ออกแล้ว' : 'No Sentence Correction • No AWA Essay'}</span>
            </div>
          </div>

          {/* DI */}
          <div style={{ padding: 16, borderRadius: 14, background: 'var(--surface-2)', border: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="badge badge-coral">Data Insights (DI)</span>
              <span className="mono" style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--muted)' }}>20 Qs • 45m</span>
            </div>
            <strong style={{ fontSize: 15.5 }}>{isThai ? 'วิเคราะห์ข้อมูล 5 รูปแบบ (~2:15 นาที/ข้อ)' : '5 Interactive Data Formats (~2:15/Q)'}</strong>
            <p style={{ fontSize: 13.5, color: 'var(--ink-2)', lineHeight: 1.55 }}>
              {isThai
                ? 'รวม 5 แบบ: Data Sufficiency (ย้ายมาจากเลข), Multi-Source Reasoning (หลายแท็บ), Table Analysis (ตารางเรียงได้), Graphics และ Two-Part'
                : 'Combines Data Sufficiency, Multi-Source Reasoning, sortable Table Analysis, Graphics Interpretation, and Two-Part Analysis.'}
            </p>
            <div style={{ fontSize: 12.5, color: 'var(--success)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 4 }}>
              <Calculator size={13} /> {isThai ? 'มีเครื่องคิดเลขบนจอให้ใช้เฉพาะพาร์ทนี้!' : 'On-Screen Basic Calculator Enabled!'}
            </div>
          </div>
        </div>
      </div>

      {/* End-to-End Test Day Flow */}
      <div className="card">
        <h3 style={{ fontSize: 18, fontWeight: 800, marginBottom: 12, display: 'flex', alignItems: 'center', gap: 8 }}>
          <Clock size={18} color="var(--teal)" />
          {isThai ? '2. ลำดับเหตุการณ์วันสอบจริงตั้งแต่ต้นจนจบ (End-to-End)' : '2. End-to-End Test-Day Experience'}
        </h3>
        <div className="grid-4">
          {[
            {
              step: 'Step 1',
              title: isThai ? 'เช็กอิน & เลือกลำดับพาร์ท' : 'Check-In & Section Order',
              desc: isThai
                ? 'แสดงพาสปอร์ต รับกระดานทด (ศูนย์สอบ) แล้วเลือกลำดับ 3 พาร์ทที่ถนัดที่สุดจาก 6 แบบ'
                : 'ID check, dry-erase notepad (center) or whiteboard (online), then pick any of the 6 section orders.'
            },
            {
              step: 'Step 2',
              title: isThai ? 'ทำข้อสอบปรับความยาก (CAT)' : 'Question-Adaptive Testing',
              desc: isThai
                ? 'ทำถูกข้อต่อไปจะยากขึ้น ห้ามข้ามข้อเปล่า และต้องทำให้ครบทุกข้อเพื่อเลี่ยงบทลงโทษคะแนน'
                : 'Difficulty adapts question-by-question. Every question must be answered in order—never leave blanks!'
            },
            {
              step: 'Step 3',
              title: isThai ? 'ปักธง & แก้คำตอบได้ 3 ข้อ' : 'Bookmark & 3-Edit Review',
              desc: isThai
                ? 'ปักธงข้อที่ลังเลไว้ได้ เมื่อทำครบพาร์ทแล้วมีเวลาเหลือ สามารถย้อนแก้คำตอบได้สูงสุด 3 ข้อต่อพาร์ท'
                : 'Bookmark tricky items and, if time remains at section end, review and change up to 3 answers per section.'
            },
            {
              step: 'Step 4',
              title: isThai ? 'พัก 10 นาที & ดูคะแนนทันที' : '10-Min Break & Instant Score',
              desc: isThai
                ? 'เลือกพัก 10 นาทีหลังพาร์ท 1 หรือ 2 จบสอบเห็นคะแนนทันที แล้วค่อยเลือกส่งให้ 5 มหาวิทยาลัยฟรีใน 48 ชม.'
                : 'Take one optional 10-min break after Sec 1 or 2. See your unofficial score immediately, then send 5 free reports within 48h.'
            }
          ].map((item) => (
            <div key={item.step} style={{ padding: 14, borderRadius: 12, background: 'var(--surface-2)', border: '1px solid var(--border)' }}>
              <span className="badge badge-teal" style={{ marginBottom: 6 }}>{item.step}</span>
              <strong style={{ display: 'block', fontSize: 14.5, marginBottom: 4 }}>{item.title}</strong>
              <p style={{ fontSize: 13.2, color: 'var(--muted)', lineHeight: 1.5 }}>{item.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Scoring & Percentile Guide for 675-705+ */}
      <div className="grid-2">
        <div className="card">
          <h3 style={{ fontSize: 17, fontWeight: 800, marginBottom: 10, display: 'flex', alignItems: 'center', gap: 8 }}>
            <Award size={18} color="var(--coral)" />
            {isThai ? '3. ตารางคะแนน & เปอร์เซ็นไทล์ (เทียบเป้า 675–705+)' : '3. Score Scale & Percentile Guide (675–705+)'}
          </h3>
          <div className="data-table-wrap">
            <table className="data-table" style={{ minWidth: 300 }}>
              <thead>
                <tr>
                  <th style={{ cursor: 'default' }}>GMAT Focus</th>
                  <th style={{ cursor: 'default' }}>Percentile</th>
                  <th style={{ cursor: 'default' }}>{isThai ? 'ระดับความแข็งแกร่ง' : 'Competitiveness'}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="mono" style={{ fontWeight: 800, color: 'var(--teal)' }}>705–805</td>
                  <td className="mono">99th–100th</td>
                  <td>{isThai ? 'ระดับท็อปโลก (M7 / ทุนการศึกษา)' : 'Elite M7 / Scholarship Tier'}</td>
                </tr>
                <tr>
                  <td className="mono" style={{ fontWeight: 800, color: 'var(--teal)' }}>675–695</td>
                  <td className="mono">95th–98th</td>
                  <td>{isThai ? 'แข็งแกร่งมาก (Top 10–20 / INSEAD / LBS)' : 'Very Strong (M7 / Top 15 / INSEAD / LBS)'}</td>
                </tr>
                <tr>
                  <td className="mono" style={{ fontWeight: 700 }}>645–665</td>
                  <td className="mono">88th–93rd</td>
                  <td>{isThai ? 'แข่งขันได้ดีมาก (Top 20–30 Global)' : 'Competitive Top 20–30 Global'}</td>
                </tr>
                <tr>
                  <td className="mono" style={{ fontWeight: 700 }}>595–635</td>
                  <td className="mono">68th–85th</td>
                  <td>{isThai ? 'MBA ชั้นนำในไทย / อินเตอร์ (Chula/Sasin)' : 'Top Regional / International MBA'}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p style={{ fontSize: 12.5, color: 'var(--muted)', marginTop: 10 }}>
            {isThai
              ? '* เป้าหมาย 675–705+ ต้องทำคะแนนรวม 3 พาร์ทราว 252–261 (เช่น Q85+ / V84+ / DI83+)'
              : '* Reaching 675–705+ typically requires a combined section sum of ~252–261 (e.g., Q85+ / V84+ / DI83+).'}
          </p>
        </div>

        {/* Registration, Fees, Retake & Score Sending */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 12 }}>
          <div>
            <h3 style={{ fontSize: 17, fontWeight: 800, marginBottom: 10, display: 'flex', alignItems: 'center', gap: 8 }}>
              <CalendarClock size={18} color="var(--blue)" />
              {isThai ? '4. ค่าสอบ การสมัคร และกติกาสอบใหม่ (อัปเดต 2026)' : '4. Registration, Fees & Retake Policy (2026)'}
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 9, fontSize: 13.8, color: 'var(--ink-2)' }}>
              <div style={{ display: 'flex', gap: 8 }}>
                <Globe size={16} color="var(--teal)" style={{ flexShrink: 0, marginTop: 2 }} />
                <div>
                  <strong>{isThai ? 'ศูนย์สอบ vs ออนไลน์:' : 'Test Center vs. Online:'}</strong>{' '}
                  {isThai ? 'ศูนย์สอบ ~USD 275 (เช่น Pearson VUE กรุงเทพฯ) หรือสอบออนไลน์ที่บ้าน ~USD 300 จองได้ตลอดทั้งปีที่ mba.com' : 'Test Center ~$275 or Online ~$300, bookable year-round on mba.com.'}
                </div>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <Edit3 size={16} color="var(--teal)" style={{ flexShrink: 0, marginTop: 2 }} />
                <div>
                  <strong>{isThai ? 'กติกาสอบใหม่ (Retake):' : 'Retake Limits:'}</strong>{' '}
                  {isThai ? 'สอบได้สูงสุด 5 ครั้งในรอบ 12 เดือน (รวมศูนย์สอบและออนไลน์) เว้นห่างอย่างน้อย 16 วัน และไม่จำกัดจำนวนครั้งตลอดชีวิต' : 'Up to 5 times in a rolling 12-month period (center + online combined), 16-day wait between attempts, no lifetime limit.'}
                </div>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <ShieldCheck size={16} color="var(--teal)" style={{ flexShrink: 0, marginTop: 2 }} />
                <div>
                  <strong>{isThai ? 'การส่งคะแนนปลอดภัย 100%:' : 'Stress-Free Score Sending:'}</strong>{' '}
                  {isThai ? 'เห็นคะแนนก่อนแล้วค่อยเลือกส่งฟรี 5 มหาวิทยาลัยภายใน 48 ชม. มหาวิทยาลัยจะเห็นเฉพาะครั้งที่คุณเลือกส่งเท่านั้น' : 'View your score first, then send up to 5 free reports within 48 hours. Schools only see scores you choose to send.'}
                </div>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <CheckCircle2 size={16} color="var(--teal)" style={{ flexShrink: 0, marginTop: 2 }} />
                <div>
                  <strong>{isThai ? 'อายุคะแนน:' : 'Score Validity:'}</strong>{' '}
                  {isThai ? 'คะแนนใช้ยื่นสมัครได้นาน 5 ปีนับจากวันสอบ' : 'Valid for 5 full years from your exam date.'}
                </div>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', paddingTop: 6 }}>
            {onStartPractice && (
              <button type="button" className="btn btn-primary btn-sm" onClick={onStartPractice}>
                <Sparkles size={14} /> {isThai ? 'ลองฝึกโจทย์จริงเลย' : 'Try Practice Questions'}
              </button>
            )}
            {onStartMock && (
              <button type="button" className="btn btn-secondary btn-sm" onClick={onStartMock}>
                <BookOpenCheck size={14} /> {isThai ? 'ลองห้องสอบจำลอง CAT' : 'Try CAT Mock Simulator'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
