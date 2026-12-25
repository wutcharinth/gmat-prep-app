import React, { useState } from 'react';
import { BookOpenCheck, Calculator, CheckCircle2, Plus, Trash2 } from 'lucide-react';
import {
  academicReadingRawToBand,
  gtReadingRawToBand,
  listeningRawToBand,
  roundOverallBand
} from '../utils/ieltsScoring';
import type { LanguageMode } from '../types/gmat';
import type { IeltsOfficialScoreEntry, IeltsTrack } from '../types/ielts';

interface IeltsGuideViewProps {
  languageMode: LanguageMode;
  track: IeltsTrack;
  officialScores: IeltsOfficialScoreEntry[];
  onTrackChange: (track: IeltsTrack) => void;
  onAddOfficialScore: (entry: Omit<IeltsOfficialScoreEntry, 'id'>) => void;
  onDeleteOfficialScore: (id: string) => void;
}

const BAND_STEPS = [4.0, 4.5, 5.0, 5.5, 6.0, 6.5, 7.0, 7.5, 8.0, 8.5, 9.0];

export const IeltsGuideView: React.FC<IeltsGuideViewProps> = ({
  languageMode,
  track,
  officialScores,
  onTrackChange,
  onAddOfficialScore,
  onDeleteOfficialScore
}) => {
  const th = languageMode === 'TH_ASSIST';
  const t = (en: string, thai: string) => (th ? thai : en);

  // Interactive raw-to-band converter
  const [rawL, setRawL] = useState(35);
  const [rawR, setRawR] = useState(35);
  const [calcW, setCalcW] = useState(7.5);
  const [calcS, setCalcS] = useState(7.5);

  const estL = listeningRawToBand(rawL);
  const estRAcad = academicReadingRawToBand(rawR);
  const estRGt = gtReadingRawToBand(rawR);
  const estR = track === 'ACADEMIC' ? estRAcad : estRGt;
  const overall = roundOverallBand(estL, estR, calcW, calcS);

  // Official practice logger form
  const [logDate, setLogDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [logL, setLogL] = useState(7.5);
  const [logR, setLogR] = useState(7.5);
  const [logW, setLogW] = useState(7.0);
  const [logS, setLogS] = useState(7.5);
  const [logNotes, setLogNotes] = useState('');

  const handleSaveOfficial = (e: React.FormEvent) => {
    e.preventDefault();
    onAddOfficialScore({
      date: logDate,
      track,
      listening: logL,
      reading: logR,
      writing: logW,
      speaking: logS,
      overall: roundOverallBand(logL, logR, logW, logS),
      notes: logNotes.trim()
    });
    setLogNotes('');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
      <div className="page-header" style={{ flexWrap: 'wrap', gap: 10 }}>
        <div>
          <h1 className="page-title">{t('IELTS 2026 Exam Guide & Official Band Calculator', 'คู่มือสอบ IELTS 2026 และเครื่องคำนวณ Band ทางการ')}</h1>
          <p className="page-sub">
            {t(
              'Verified 2026 delivery options (IELTS on Computer & IDP Thailand Writing on Paper from 6 Oct 2026), Academic vs. GT differences, Thailand fees, and official rounding rules.',
              'ข้อมูลอัปเดตปี 2026 (สอบคอมพิวเตอร์และตัวเลือก Writing on Paper จาก IDP ไทย ตั้งแต่ 6 ต.ค. 2026) ความต่าง Academic กับ GT ค่าสอบไทย และสูตรปัดเศษ Band ทางการ'
            )}
            {languageMode === 'EN_HINT' && (
              <small style={{ display: 'block', marginTop: 4, color: 'var(--teal-ink)', fontWeight: 600 }}>
                TH hint: คู่มือสอบ IELTS 2026 (คอมพิวเตอร์ & Writing on Paper 6 ต.ค. 2026), เทียบ Academic vs GT และเครื่องคำนวณ Band
              </small>
            )}
          </p>
        </div>

        <div className="seg-tabs ielts-seg-fill" role="group" aria-label={t('IELTS pathway', 'สายสอบ IELTS')}>
          <button type="button" aria-pressed={track === 'ACADEMIC'} className={`seg-tab ${track === 'ACADEMIC' ? 'active' : ''}`} onClick={() => onTrackChange('ACADEMIC')}>
            Academic
          </button>
          <button type="button" aria-pressed={track === 'GENERAL_TRAINING'} className={`seg-tab ${track === 'GENERAL_TRAINING' ? 'active' : ''}`} onClick={() => onTrackChange('GENERAL_TRAINING')}>
            General Training
          </button>
        </div>
      </div>

      {/* 2026 Format & Thailand Facts */}
      <section className="card" style={{ display: 'grid', gap: 14 }}>
        <h2 style={{ fontSize: 18, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 8 }}>
          <BookOpenCheck size={18} color="var(--teal)" />
          {t('2026 Format Updates & Thailand Reference', 'อัปเดตรูปแบบสอบปี 2026 และข้อมูลสนามสอบไทย')}
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
          {[
            {
              title: t('Computer Delivery & Writing on Paper (6 Oct 2026)', 'สอบคอมพิวเตอร์ & ตัวเลือก Writing on Paper (6 ต.ค. 2026)'),
              body: t(
                'Listening & Reading run on computer with fast results (1–5 days; typically 1–2 days in Thailand). From 6 Oct 2026, IDP Thailand (Silom centre) offers IELTS on Computer (Writing on Paper): prompts appear on screen while you handwrite Task 1 & 2 on paper; Speaking stays live with an examiner (Academic & GT; UKVI remains on computer).',
                'Listening และ Reading สอบบนคอมพิวเตอร์ทั้งหมด (ผลออกไว 1–5 วัน โดยปกติ 1–2 วันในไทย) โดย IDP ประเทศไทย (ศูนย์สีลม) เปิดตัวเลือก IELTS on computer (Writing on Paper) ตั้งแต่ 6 ต.ค. 2026: ดูโจทย์ Writing บนหน้าจอแล้วเขียนคำตอบด้วยลายมือบนกระดาษ และสอบ Speaking กับกรรมการตามปกติ (ใช้ได้ทั้ง Academic & GT ส่วน UKVI สอบคอมพิวเตอร์)'
              )
            },
            {
              title: t('One Skill Retake (OSR)', 'สอบซ่อมเฉพาะทักษะเดียว (OSR)'),
              body: t('Retake just 1 of the 4 skills within 60 days of your computer-delivered test — accepted by many universities and migration authorities (check your target institution).', 'ซ่อมเฉพาะ 1 ทักษะภายใน 60 วันหลังสอบคอมพิวเตอร์ ประหยัดทั้งเวลาและค่าสอบ (เช็กการยอมรับของสถาบันปลายทางก่อนสมัคร)')
            },
            {
              title: t('Thailand Official Fees (IDP & BC)', 'ค่าสอบมาตรฐานในไทย (IDP / British Council)'),
              body: t('Standard Academic / GT (Computer or Writing on Paper): THB 8,860 · IELTS for UKVI: THB 9,750 · One Skill Retake: THB 5,150 (verify current rate on official booking portals).', 'Academic / GT (Computer หรือ Writing on Paper): 8,860 บาท · UKVI: 9,750 บาท · One Skill Retake: 5,150 บาท (ตรวจสอบราคาล่าสุดบนเว็บทางการก่อนจอง)')
            }
          ].map((c) => (
            <div key={c.title} style={{ padding: 14, borderRadius: 12, border: '1px solid var(--border)', background: 'var(--surface-2, var(--surface))' }}>
              <strong style={{ fontSize: 14.2, color: 'var(--teal-ink)' }}>{c.title}</strong>
              <p style={{ margin: '6px 0 0', fontSize: 13.5, lineHeight: 1.55, color: 'var(--ink-2)' }}>{c.body}</p>
            </div>
          ))}
        </div>

        {/* Academic vs General Training Comparison */}
        <div className="course-table-scroll" role="region" aria-label="Academic vs General Training comparison">
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
            <thead>
              <tr>
                <th style={{ textAlign: 'left', padding: '10px', borderBottom: '2px solid var(--border)' }}>{t('Section', 'พาร์ทสอบ')}</th>
                <th style={{ textAlign: 'left', padding: '10px', borderBottom: '2px solid var(--border)' }}>IELTS Academic</th>
                <th style={{ textAlign: 'left', padding: '10px', borderBottom: '2px solid var(--border)' }}>IELTS General Training</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ padding: '10px', borderBottom: '1px solid var(--border)', fontWeight: 700 }}>{t('Listening (30m + 2m)', 'Listening (30 นาที + 2 นาที)')}</td>
                <td colSpan={2} style={{ padding: '10px', borderBottom: '1px solid var(--border)' }}>
                  {t('IDENTICAL — 4 parts, 40 questions, computer-delivered (approx. ~35/40 ≈ Band 8.0; varies slightly by test version).', 'เหมือนกัน 100% — 4 พาร์ท 40 ข้อ สอบบนคอมพิวเตอร์ (โดยประมาณ ~35/40 ≈ Band 8.0 เกณฑ์จริงอาจต่างกันเล็กน้อยตามชุดข้อสอบ)')}
                </td>
              </tr>
              <tr>
                <td style={{ padding: '10px', borderBottom: '1px solid var(--border)', fontWeight: 700 }}>{t('Reading (60m)', 'Reading (60 นาที)')}</td>
                <td style={{ padding: '10px', borderBottom: '1px solid var(--border)' }}>
                  {t('3 long academic texts · approx. ~35/40 ≈ Band 8.0 (varies slightly by version)', 'บทความวิชาการยาว 3 บท · โดยประมาณ ~35/40 ≈ Band 8.0 (อาจต่างกันเล็กน้อยตามชุดข้อสอบ)')}
                </td>
                <td style={{ padding: '10px', borderBottom: '1px solid var(--border)' }}>
                  {t('Workplace/everyday notices + 1 long text · approx. ~37/40 ≈ Band 8.0 (steeper curve)', 'เอกสารงาน/ประกาศชีวิตจริง + บทความยาว 1 บท · โดยประมาณ ~37/40 ≈ Band 8.0 (เกณฑ์ช่วงบนสูงกว่า Academic)')}
                </td>
              </tr>
              <tr>
                <td style={{ padding: '10px', borderBottom: '1px solid var(--border)', fontWeight: 700 }}>{t('Writing Task 1 (20m · 33%)', 'Writing Task 1 (20 นาที · 33%)')}</td>
                <td style={{ padding: '10px', borderBottom: '1px solid var(--border)' }}>
                  {t('Objective visual report: charts, tables, maps, processes (150+ words · typed or Writing on Paper)', 'รายงานสรุปข้อมูล: กราฟ ตาราง แผนที่ กระบวนการ (150+ คำ · พิมพ์หรือเลือกเขียนกระดาษ)')}
                </td>
                <td style={{ padding: '10px', borderBottom: '1px solid var(--border)' }}>
                  {t('Letter writing: Formal, Semi-Formal, or Informal covering 3 bullets (150+ words · typed or Writing on Paper)', 'เขียนจดหมาย: Formal / Semi-Formal / Informal ครบ 3 Bullets (150+ คำ · พิมพ์หรือเลือกเขียนกระดาษ)')}
                </td>
              </tr>
              <tr>
                <td style={{ padding: '10px', borderBottom: '1px solid var(--border)', fontWeight: 700 }}>{t('Writing Task 2 (40m · 67%)', 'Writing Task 2 (40 นาที · 67%)')}</td>
                <td colSpan={2} style={{ padding: '10px', borderBottom: '1px solid var(--border)' }}>
                  {t('SAME rubric & 5 essay types (250+ words) — GT topics are slightly more everyday.', 'เกณฑ์และโครงสร้าง 5 แนวเหมือนกัน (250+ คำ) — หัวข้อ GT เน้นสังคมทั่วไปมากกว่าเล็กน้อย')}
                </td>
              </tr>
              <tr>
                <td style={{ padding: '10px', fontWeight: 700 }}>{t('Speaking (11–14m)', 'Speaking (11–14 นาที)')}</td>
                <td colSpan={2} style={{ padding: '10px' }}>
                  {t('IDENTICAL — Live examiner interview (face-to-face or video call), Parts 1–3, 4 equal criteria (25% each).', 'เหมือนกัน 100% — สัมภาษณ์สดกับกรรมการ (ต่อหน้าหรือวิดีโอคอล) พาร์ท 1–3 เกณฑ์ 4 ด้านเท่ากัน')}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Interactive Official Band Calculator */}
      <section className="card" style={{ display: 'grid', gap: 14 }}>
        <h2 style={{ fontSize: 18, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 8 }}>
          <Calculator size={18} color="var(--teal)" />
          {t('Interactive Band Calculator (Exact Rounding · Approximate Raw-to-Band)', 'เครื่องคำนวณ Band (ปัดเศษทางการ · แปลงคะแนนดิบโดยประมาณ)')}
        </h2>
        <p style={{ margin: 0, fontSize: 13.2, color: 'var(--ink-soft)', lineHeight: 1.55 }}>
          {t(
            'Overall Band rounding (.25 → .5, .75 → next whole band) is exact per official IELTS rules. Raw-to-band estimates below are approximate averages — per ielts.org, exact raw cutoffs vary slightly across test versions, and General Training Reading typically requires more correct answers than Academic Reading.',
            'สูตรปัดเศษ Overall Band (.25 → .5, .75 → จำนวนเต็มถัดไป) เป็นกฎทางการเป๊ะ ส่วนการแปลงคะแนนดิบเป็น Band ด้านล่างเป็นค่าเฉลี่ยโดยประมาณ — ตามเกณฑ์ ielts.org เกณฑ์คะแนนดิบจริงอาจต่างกันเล็กน้อยในแต่ละชุดข้อสอบ และ General Training Reading มักต้องตอบถูกมากกว่า Academic Reading'
          )}
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))', gap: 12 }}>
          <label style={{ display: 'grid', gap: 6, fontSize: 13.5, fontWeight: 700 }}>
            <span>{t('Listening Raw', 'คะแนนดิบ Listening')}: {rawL}/40 → <strong style={{ color: 'var(--teal-ink)' }}>≈ Band {estL.toFixed(1)}</strong></span>
            <input type="range" min={0} max={40} value={rawL} style={{ accentColor: 'var(--teal)' }} onChange={(e) => setRawL(Number(e.target.value))} />
          </label>
          <label style={{ display: 'grid', gap: 6, fontSize: 13.5, fontWeight: 700 }}>
            <span>{track === 'ACADEMIC' ? t('Academic Reading Raw', 'คะแนนดิบ Academic Reading') : t('GT Reading Raw', 'คะแนนดิบ GT Reading')}: {rawR}/40 → <strong style={{ color: 'var(--teal-ink)' }}>≈ Band {estR.toFixed(1)}</strong></span>
            <input type="range" min={0} max={40} value={rawR} style={{ accentColor: 'var(--teal)' }} onChange={(e) => setRawR(Number(e.target.value))} />
            <small style={{ fontWeight: 500, color: 'var(--ink-soft)' }}>
              {t(`Approx. at ${rawR}/40: Academic ≈ ${estRAcad.toFixed(1)} vs. GT ≈ ${estRGt.toFixed(1)}`, `โดยประมาณที่ ${rawR}/40: Academic ≈ ${estRAcad.toFixed(1)} เทียบกับ GT ≈ ${estRGt.toFixed(1)}`)}
            </small>
          </label>
          <label style={{ display: 'grid', gap: 6, fontSize: 13.5, fontWeight: 700 }}>
            <span>{t('Writing Band', 'คะแนน Writing')}</span>
            <select value={calcW} onChange={(e) => setCalcW(Number(e.target.value))} style={{ padding: '8px 10px', borderRadius: 10, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--ink)' }}>
              {BAND_STEPS.map((b) => <option key={b} value={b}>{b.toFixed(1)}</option>)}
            </select>
          </label>
          <label style={{ display: 'grid', gap: 6, fontSize: 13.5, fontWeight: 700 }}>
            <span>{t('Speaking Band', 'คะแนน Speaking')}</span>
            <select value={calcS} onChange={(e) => setCalcS(Number(e.target.value))} style={{ padding: '8px 10px', borderRadius: 10, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--ink)' }}>
              {BAND_STEPS.map((b) => <option key={b} value={b}>{b.toFixed(1)}</option>)}
            </select>
          </label>
        </div>

        <div style={{ padding: 14, borderRadius: 12, background: 'var(--teal-soft)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <div>
            <small style={{ color: 'var(--teal-ink)', fontWeight: 700 }}>{t('ESTIMATED OVERALL BAND (EXACT ROUNDING)', 'คะแนนรวม OVERALL BAND โดยประมาณ (สูตรปัดเศษทางการ)')}</small>
            <div style={{ fontSize: 28, fontWeight: 900, color: 'var(--teal-dark)' }}>Band {overall.toFixed(1)}</div>
          </div>
          <small className="mono" style={{ color: 'var(--ink-2)' }}>
            ({estL.toFixed(1)} + {estR.toFixed(1)} + {calcW.toFixed(1)} + {calcS.toFixed(1)}) / 4 = {((estL + estR + calcW + calcS) / 4).toFixed(3)} → {overall.toFixed(1)}
          </small>
        </div>
      </section>

      {/* Official Practice Score Logger */}
      <section className="card" style={{ display: 'grid', gap: 14 }}>
        <h2 style={{ fontSize: 18, fontWeight: 800 }}>
          {t('Log Official Practice Exam Results', 'บันทึกผลสอบจำลองทางการ (Cambridge / IDP / BC)')}
        </h2>
        <form onSubmit={handleSaveOfficial} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: 10, alignItems: 'end' }}>
          <label style={{ display: 'grid', gap: 4, fontSize: 12.5, fontWeight: 700 }}>
            {t('Date', 'วันที่')}
            <input type="date" value={logDate} onChange={(e) => setLogDate(e.target.value)} required style={{ padding: 8, borderRadius: 8, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--ink)' }} />
          </label>
          {[
            [t('Listening', 'Listening'), logL, setLogL],
            [t('Reading', 'Reading'), logR, setLogR],
            [t('Writing', 'Writing'), logW, setLogW],
            [t('Speaking', 'Speaking'), logS, setLogS]
          ].map(([label, val, setter]) => (
            <label key={label as string} style={{ display: 'grid', gap: 4, fontSize: 12.5, fontWeight: 700 }}>
              {label as string}
              <select
                value={val as number}
                onChange={(e) => (setter as React.Dispatch<React.SetStateAction<number>>)(Number(e.target.value))}
                style={{ padding: 8, borderRadius: 8, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--ink)' }}
              >
                {BAND_STEPS.map((b) => <option key={b} value={b}>{b.toFixed(1)}</option>)}
              </select>
            </label>
          ))}
          <label style={{ display: 'grid', gap: 4, fontSize: 12.5, fontWeight: 700 }}>
            {t('Notes', 'บันทึกเพิ่มเติม')}
            <input type="text" value={logNotes} onChange={(e) => setLogNotes(e.target.value)} placeholder={t('e.g. Cambridge 19 Test 1', 'เช่น Cambridge 19 ชุดที่ 1')} style={{ padding: 8, borderRadius: 8, border: '1px solid var(--border)', background: 'var(--surface)', color: 'var(--ink)' }} />
          </label>
          <button type="submit" className="btn btn-primary btn-sm">
            <Plus size={15} />
            <span>{t('Log result', 'บันทึกผล')}</span>
          </button>
        </form>

        {officialScores.length > 0 && (
          <div style={{ display: 'grid', gap: 8 }}>
            {officialScores.map((s) => (
              <div key={s.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, padding: '10px 12px', borderRadius: 10, border: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                  <CheckCircle2 size={16} color="var(--teal)" />
                  <strong>Band {s.overall.toFixed(1)}</strong>
                  <span className="badge badge-slate">{s.track === 'ACADEMIC' ? 'Academic' : 'GT'}</span>
                  <small className="mono">L {s.listening} · R {s.reading} · W {s.writing} · S {s.speaking}</small>
                  <small style={{ color: 'var(--ink-soft)' }}>{s.date}{s.notes ? ` · ${s.notes}` : ''}</small>
                </div>
                <button type="button" className="btn btn-ghost btn-sm" aria-label="Delete logged score" onClick={() => onDeleteOfficialScore(s.id)}>
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
