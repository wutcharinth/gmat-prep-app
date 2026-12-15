import React from 'react';
import {
  Award,
  CheckCircle2,
  Clock,
  Flame,
  Lightbulb,
  Target,
  Zap
} from 'lucide-react';
import type { LanguageMode } from '../types/gmat';
import { VoiceButton } from './VoiceButton';

interface TipsPlaybookProps {
  languageMode: LanguageMode;
}

export const TipsPlaybook: React.FC<TipsPlaybookProps> = ({ languageMode }) => {
  const isThai = languageMode === 'TH_ASSIST';
  const langKey: 'th' | 'en' = isThai ? 'th' : 'en';

  const voiceSummary = isThai
    ? 'สรุป 6 เคล็ดลับสู่คะแนน GMAT 705 บวกจากผู้สอบได้คะแนนท็อปทั่วโลกครับ หนึ่ง เป้าหมายคะแนนรวม 3 พาร์ทต้องถึง 255 บวก เช่น Q85 V85 DI85 ห้ามพาร์ทไหนอ่อนเกินไป สอง ใช้สูตรฝึก 3 ขั้นคือ เข้าใจเนื้อหา ฝึกแบบไม่จับเวลาจนแม่น แล้วค่อยเร่งความเร็ว สาม ใช้ Streaks Method ฝึกให้ถูกติดกัน 15 ถึง 20 ข้อเพื่อกำจัดความสะเพร่า สี่ ใช้กฎ 1 นาทีและห้ามจมเกิน 3 นาทีต่อข้อ ถ้าติดให้ปักธงและใช้สิทธิ์แก้ 3 ข้อตอนท้ายพาร์ท ห้า จดทุกขั้นลงกระดาษลดพลาดได้กว่าครึ่ง และหก อย่าทิ้ง Data Insights เพราะคิดเป็น 1 ใน 3 ของคะแนนรวมครับ'
    : 'Six proven strategies from 705 plus GMAT Focus top scorers. First, target a combined section sum of 255 plus with no weak section. Second, master one topic at a time: concepts, then untimed accuracy, then test pace. Third, use the Streaks Method aiming for 15 to 20 correct in a row. Fourth, obey the 1-minute checkpoint and never spend over 3 minutes on any single question—bookmark and use your 3 section edits. Fifth, write intermediate steps on paper to eliminate careless errors. Sixth, treat Data Insights as a full third of your score.';

  const strategies = [
    {
      num: '01',
      badge: 'Score Math',
      title: isThai ? 'กฎ 255+ (ห้ามมีพาร์ทอ่อน!)' : 'The 255+ Rule (No Weak Sections)',
      desc: isThai
        ? 'การได้ 705+ ต้องทำผลรวม 3 พาร์ทอย่างน้อย 255 คะแนน (เช่น Q85 / V85 / DI85 หรือทำถูกราว 18/21 QR, 17/23 VR, 15/20 DI) จำไว้ว่าพลาดข้อง่าย-กลางโดนหักคะแนนแรงกว่าพลาดข้อยากมาก!'
        : 'Scoring 705+ requires a combined section score of 255+ (e.g., Q85/V85/DI85 ≈ 18/21 QR, 17/23 VR, 15/20 DI). Missing easy/medium questions penalizes your score far more than missing hard ones.',
      tip: isThai ? 'โฟกัสทำข้อ Medium ให้ถูก 90%+ ก่อนตะลุยข้อ 755+' : 'Lock 90%+ accuracy on Medium questions first—they unlock the Hard ceiling.'
    },
    {
      num: '02',
      badge: 'Mastery Loop',
      title: isThai ? 'สูตรฝึก 3 ขั้น: เข้าใจ → ไม่จับเวลา → จับเวลาจริง' : '3-Stage Loop: Concept → Untimed → Timed',
      desc: isThai
        ? 'คนส่วนใหญ่มักรีบจับเวลาเร็วเกินไปจนติดนิสัยเดา วิธีที่ผู้สอบ 705+ ใช้คือ เรียนทีละบท → ฝึกแบบ "ไม่จับเวลา" จนแม่น 85–90% → แล้วค่อยเร่งสปีดสู่เวลาสอบจริง (~2 นาที/ข้อ)'
        : 'Jumping straight into timed sets reinforces guessing. Top scorers master one topic at a time: learn concepts deeply → practice UNTIMED until 85–90%+ accurate → then compress to 2:00/Q.',
      tip: isThai ? 'ใช้โหมด Tutor แบบไม่กดดันเวลาก่อน แล้วค่อยเปิด CAT Mock' : 'Use untimed Tutor drills first; use CAT Mocks to build speed & stamina.'
    },
    {
      num: '03',
      badge: 'Consistency',
      title: isThai ? 'เทคนิค Streaks Method (ถูกติดกัน 15–20 ข้อ)' : 'The Streaks Method (15–20 In a Row)',
      desc: isThai
        ? 'แทนที่จะดูแค่ % รวม ให้ตั้งเป้าทำถูก "ติดกัน" 15–20 ข้อในระดับ Medium ถ้าผิด 1 ข้อให้นับใหม่ วิธีนี้บังคับให้คุณอ่านละเอียดทุกคำและกำจัดความสะเพร่า (Careless Errors) ได้ชะงัด'
        : 'Go beyond overall accuracy: aim for 15–20 consecutive correct answers on a topic/difficulty band. Resetting on a single careless miss trains laser-sharp execution.',
      tip: isThai ? 'จดทุกขั้นตอนลงกระดาษช่วยลดความสะเพร่าใน Quant ได้เกิน 50%' : 'Writing every constraint & step with pen cuts Quant careless errors by 50%+.'
    },
    {
      num: '04',
      badge: 'Time Management',
      title: isThai ? 'กฎ 1 นาที + ห้ามจมเกิน 3 นาที & สูตรปักธงแก้ 3 ข้อ' : '1-Min Checkpoint + 3-Min Hard Cap + 3-Edit Rule',
      desc: isThai
        ? 'ภายใน 1 นาทีแรกคุณต้องเข้าใจเงื่อนไขและเห็นทางไปต่อ ห้ามใช้เวลาเกิน 3 นาทีในข้อเดียวเด็ดขาด! ถ้าติดให้เดาอย่างมีหลักการ กดปักธง (Bookmark) แล้วเดินหน้าต่อ เหลือเวลาท้ายพาร์ทค่อยย้อนกลับมาใช้สิทธิ์แก้ 3 ข้อ'
        : 'By 60 seconds, you must have a plan. Never sink >3 minutes into one question—it wrecks the rest of the section! Make an educated guess, Bookmark it, keep moving, and use your 3 section edits at the end.',
      tip: isThai ? 'จำไว้: ผิดข้อยากเร็ว ๆ ดีกว่าเสีย 4 นาทีแล้วต้องเดา 3 ข้อสุดท้าย!' : 'Missing a hard question fast beats losing 4 minutes and guessing the last 3!'
    },
    {
      num: '05',
      badge: 'Quant + Verbal',
      title: isThai ? 'แก้เลขให้ได้ 2 วิธี & คิดเชิงลึกใน Verbal (V85+)' : 'Multi-Path Quant & Sophisticated Verbal',
      desc: isThai
        ? 'ใน Quant ฝึกแก้ข้อเดิมด้วย 2 วิธี (พีชคณิต vs แทนเลขสวย/Backsolve จากช้อยส์) เพื่อให้มีแผนสำรองเสมอ ส่วนใน Verbal ระดับ V85+ ให้วิเคราะห์ความสัมพันธ์เชิงตรรกะจริง ๆ ไม่พึ่งสูตรตัดคำแบบผิวเผิน'
        : 'Solve Quant review questions two ways (Algebra + Smart Numbers/Backsolving) so you never freeze. On Hard Verbal (V85+), analyze exact logical scope & implications rather than superficial keyword hacks.',
      tip: isThai ? 'คุณภาพสำคัญกว่าปริมาณ: แกะโจทย์ 100 ข้อให้ทะลุ ดีกว่าทำ 1,000 ข้อแบบผ่าน ๆ' : 'Quality > Quantity: deeply dissecting 100 official-style questions beats skimming 1,000.'
    },
    {
      num: '06',
      badge: 'Data Insights',
      title: isThai ? 'วินัย Data Insights (1/3 ของคะแนนทั้งหมด!)' : 'Data Insights Execution Discipline (1/3 of Score)',
      desc: isThai
        ? 'DI ไม่ใช่พาร์ทเสริมอีกต่อไป! กด Sort ตารางทันทีใน Table Analysis, เช็กหน่วยบนแกนกราฟก่อนเสมอ, สแกนหัวข้อแท็บ MSR ใน 45 วินาที, และประมาณค่าในใจก่อนกดเปิดเครื่องคิดเลข'
        : 'DI is a full third of your GMAT Focus score. Sort columns first on Table Analysis, check axis units first on Graphics, map MSR tabs in 45 seconds, and estimate before touching the calculator.',
      tip: isThai ? 'ฝึก DI ให้ชินทุก 5 รูปแบบตั้งแต่เดือนแรก อย่าเก็บไว้ฝึกสัปดาห์สุดท้าย!' : 'Practice all 5 DI formats from Month 1—never leave DI for the final week!'
    }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div
        className="card-elevated"
        style={{
          background: 'linear-gradient(145deg, var(--navy) 0%, var(--navy-2) 100%)',
          color: '#FFFFFF',
          border: 'none',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 14
        }}
      >
        <div style={{ maxWidth: 680 }}>
          <span className="badge badge-teal" style={{ marginBottom: 8 }}>
            <Award size={12} /> {isThai ? 'รวมสุดยอดเทคนิคจากผู้สอบได้ 705+ ทั่วโลก' : 'Researched from 705+ Scorers, TTP, e-GMAT & mba.com'}
          </span>
          <h2 style={{ fontSize: 23, fontWeight: 800, lineHeight: 1.25 }}>
            {isThai ? 'คัมภีร์เทคนิค & สูตรลับพิชิต GMAT Focus 675–705+' : 'Proven 675–705+ GMAT Focus Tips & Tricks Playbook'}
          </h2>
          <p style={{ fontSize: 14, color: '#CBD5E1', marginTop: 6 }}>
            {isThai
              ? 'สรุปกลยุทธ์ที่พิสูจน์แล้วว่าดันคะแนนขึ้นจริง ทั้งการบริหารเวลา กฎ 255+ เทคนิค Streaks และการใช้สิทธิ์แก้ 3 ข้อ'
              : 'Battle-tested pacing benchmarks, the 255+ score formula, Streaks Method, and 3-edit review tactics.'}
          </p>
        </div>
        <VoiceButton
          text={voiceSummary}
          lang={langKey}
          label={isThai ? 'ฟังสรุป 6 เคล็ดลับ' : 'Listen Playbook'}
        />
      </div>

      {/* Visual Pacing Benchmarks Bar */}
      <div className="card">
        <strong style={{ fontSize: 15, display: 'flex', alignItems: 'center', gap: 7, marginBottom: 12 }}>
          <Clock size={16} color="var(--teal)" />
          {isThai ? 'เกณฑ์เวลาทองต่อข้อ (Pacing Benchmarks)' : 'Official Pacing Checkpoints (1-Min Plan / Hard 3-Min Cap)'}
        </strong>
        <div className="grid-4">
          {[
            { label: 'Quant (PS)', avg: '2:08 / Q', rule: isThai ? 'ทุก 7 ข้อ ≈ 15 นาที' : '7 Qs every 15m' },
            { label: 'Verbal (CR)', avg: '2:00 / Q', rule: isThai ? 'Pre-think 5 วิ ก่อนอ่านช้อยส์' : '5s pre-think gap' },
            { label: 'Verbal (RC)', avg: '1:45 / Q', rule: isThai ? 'อ่านแผนที่บทความ 2–2.5 นาที' : '2–2.5m passage map' },
            { label: 'Data Insights', avg: '2:15 / Q', rule: isThai ? 'MSR สแกนแท็บ 45 วิ ก่อนทำ' : '45s MSR tab index' }
          ].map((b) => (
            <div key={b.label} style={{ padding: 12, borderRadius: 12, background: 'var(--surface-2)', border: '1px solid var(--border)' }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--muted)' }}>{b.label}</div>
              <div className="mono" style={{ fontSize: 20, fontWeight: 800, color: 'var(--teal)', margin: '2px 0' }}>{b.avg}</div>
              <div style={{ fontSize: 12, color: 'var(--ink-2)' }}>{b.rule}</div>
            </div>
          ))}
        </div>
      </div>

      {/* 6 Proven Strategy Cards */}
      <div className="grid-2">
        {strategies.map((s) => (
          <div key={s.num} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="badge badge-teal mono" style={{ fontSize: 12.5 }}>
                <Zap size={12} /> TIP {s.num}
              </span>
              <span className="badge badge-muted">{s.badge}</span>
            </div>
            <strong style={{ fontSize: 16.5, lineHeight: 1.35 }}>{s.title}</strong>
            <p style={{ fontSize: 14, color: 'var(--ink-2)', lineHeight: 1.6 }}>{s.desc}</p>
            <div style={{ marginTop: 'auto', padding: '10px 12px', borderRadius: 10, background: 'var(--teal-soft)', color: 'var(--teal-ink)', fontSize: 13, fontWeight: 700, display: 'flex', gap: 7, alignItems: 'flex-start' }}>
              <Lightbulb size={15} style={{ flexShrink: 0, marginTop: 2 }} />
              <span>{s.tip}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Golden Checklist */}
      <div className="card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <Flame size={20} color="var(--coral)" />
          <div>
            <strong style={{ display: 'block', fontSize: 15 }}>
              {isThai ? 'สูตรสำเร็จ 675–705+ ที่ทำได้จริงในแอปนี้' : 'Your Daily 705+ Execution Formula'}
            </strong>
            <span style={{ fontSize: 13.5, color: 'var(--muted)' }}>
              {isThai
                ? '1. อ่านบทเรียนภาพ + ทำ Quick Check → 2. ฝึกปรับระดับจนได้ Streak 15 ข้อ → 3. สอบ CAT Mock + บันทึก mba.com'
                : '1. Visual Lesson + Quick Check → 2. Untimed-to-Timed Streaks → 3. Full CAT Mocks + mba.com Official 1–6'}
            </span>
          </div>
        </div>
        <span className="badge badge-success">
          <CheckCircle2 size={13} /> <Target size={13} /> 255+ Combined Goal
        </span>
      </div>
    </div>
  );
};
