#!/usr/bin/env node
/**
 * Compiles the curated full-length Thai IELTS Master Overview storyboard
 * (0s..1698.52s, 28m 18.5s) from the real NotebookLM Thai audio transcript,
 * keeping Gauntlet-R3-PASS pilot slides th-s01..th-s10 (0..240s) verbatim and
 * adding bespoke curated transcript-grounded Thai slides through 1698.52s.
 *
 * Strictly zero early spoilers, natural Thai phrasing, explicit approximate
 * raw-to-band disclaimers (ielts.org), and exact IDP Writing on Paper facts.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { findCueTimestamp, loadAsrTranscriptFile } from '../lib/asr-adapter.mjs';
import { validateStoryboard } from '../lib/storyboard-schema.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '../..');

function resolveOffset(transcript, slideStart, slideEnd, pattern, fallbackOffset, minOffsetSec = 0) {
  const dur = slideEnd - slideStart;
  const maxOff = Math.max(0.8, dur - 1.2);
  const floorOff = Math.min(maxOff, Math.max(0.4, minOffsetSec));
  if (!pattern) return Number(Math.min(maxOff, Math.max(floorOff, fallbackOffset)).toFixed(2));
  const hit = findCueTimestamp(transcript, pattern, {
    minSec: Math.max(0, slideStart + floorOff - 0.45),
    maxSec: slideEnd + 0.5
  });
  if (!hit) return Number(Math.min(maxOff, Math.max(floorOff, fallbackOffset)).toFixed(2));
  const rawOff = hit.sec - slideStart + 0.15;
  return Number(Math.min(maxOff, Math.max(floorOff, rawOff)).toFixed(2));
}

function alignSlide(raw, transcript) {
  const slide = { ...raw, durationSec: Number((raw.endSec - raw.startSec).toFixed(3)) };
  const dur = slide.durationSec;

  const alignList = (patterns, count, startMinOff = 0.4) => {
    const out = [];
    for (let i = 0; i < count; i++) {
      const fb = Math.min(dur - 1.5, Math.max(startMinOff, 1.8 + i * Math.max(2.2, (dur - 4) / Math.max(1, count))));
      const minOff = i > 0 ? out[i - 1] + 0.35 : startMinOff;
      const off = resolveOffset(transcript, slide.startSec, slide.endSec, patterns?.[i], fb, minOff);
      out.push(Number(Math.min(dur - 1.2, Math.max(off, minOff)).toFixed(2)));
    }
    return out;
  };

  if (slide.kind === 'hero' && slide.metrics) {
    slide.revealOffsetsSec = alignList(slide.revealCuePatterns, slide.metrics.length);
  } else if (slide.kind === 'comparison' && slide.rows) {
    slide.revealOffsetsSec = alignList(slide.revealCuePatterns, slide.rows.length);
  } else if (slide.kind === 'diagram' && slide.nodes) {
    slide.revealOffsetsSec = alignList(slide.revealCuePatterns, slide.nodes.length);
    const lastNode = slide.revealOffsetsSec[slide.revealOffsetsSec.length - 1] ?? 2;
    if (slide.callout) {
      slide.calloutOffsetSec = resolveOffset(transcript, slide.startSec, slide.endSec, slide.calloutCuePattern, Math.max(dur - 3.5, lastNode + 0.4), lastNode + 0.35);
    }
  } else if (slide.kind === 'chart' && slide.series) {
    slide.revealOffsetsSec = alignList(slide.revealCuePatterns, slide.series.length);
    const lastBar = slide.revealOffsetsSec[slide.revealOffsetsSec.length - 1] ?? 2;
    if (slide.footnote) {
      slide.footnoteOffsetSec = resolveOffset(transcript, slide.startSec, slide.endSec, slide.footnoteCuePattern, Math.max(dur - 3.2, lastBar + 0.3), lastBar + 0.25);
    }
  } else if (slide.kind === 'statement') {
    slide.lineOffsetsSec = alignList(slide.lineCuePatterns, (slide.lines || []).length);
    if (slide.tiles) {
      slide.tileOffsetsSec = alignList(slide.tileCuePatterns, slide.tiles.length);
    }
    const lastEl = Math.max(...(slide.lineOffsetsSec || [0.4]), ...(slide.tileOffsetsSec || [0.4]));
    if (slide.takeaway) {
      slide.takeawayOffsetSec = resolveOffset(transcript, slide.startSec, slide.endSec, slide.takeawayCuePattern, Math.max(dur - 3.0, lastEl + 0.4), lastEl + 0.35);
    }
  } else if (slide.kind === 'math_board') {
    slide.itemOffsetsSec = alignList(slide.itemCuePatterns, (slide.items || []).length);
    if (slide.result) {
      const lastItem = slide.itemOffsetsSec[slide.itemOffsetsSec.length - 1] ?? 2;
      const resOff = resolveOffset(transcript, slide.startSec, slide.endSec, slide.resultCuePattern, Math.min(dur - 1.5, lastItem + 1.5), lastItem + 0.35);
      slide.resultOffsetSec = Number(Math.min(dur - 1.2, Math.max(resOff, lastItem + 0.35)).toFixed(2));
    }
  } else if (slide.kind === 'worked_example') {
    slide.highlightOffsetSec = resolveOffset(transcript, slide.startSec, slide.endSec, slide.highlightCuePattern, 2.2, 0.4);
    slide.stepOffsetsSec = alignList(slide.stepCuePatterns, (slide.steps || []).length, (slide.highlightOffsetSec ?? 0.4) + 0.25);
    const lastStep = Math.max(...slide.stepOffsetsSec, slide.highlightOffsetSec ?? 0.4);
    if (slide.answerReveal) {
      slide.answerOffsetSec = resolveOffset(transcript, slide.startSec, slide.endSec, slide.answerCuePattern, Math.max(dur - 3.2, lastStep + 0.4), lastStep + 0.35);
    }
  }

  if (slide.factNote) {
    slide.factNoteOffsetSec = resolveOffset(transcript, slide.startSec, slide.endSec, slide.factNoteCuePattern, dur - 2.5, 0.4);
  }
  return slide;
}

const TAIL_SLIDES = [
  // 240 - 298: Computer Listening transfer time abolished (2 slides)
  {
    id: 'th-s11-listening-no-10min',
    kind: 'comparison',
    startSec: 240,
    endSec: 268,
    eyebrow: 'จุดซุ่มโจมตีของการสอบบนคอมพิวเตอร์',
    headline: 'Listening บนคอมพิวเตอร์: ยกเลิกเวลาโอนคำตอบ 10 นาที',
    leftTitle: 'ระบบกระดาษเดิม (Legacy)',
    rightTitle: 'IELTS on Computer',
    rows: [
      { label: 'เวลาโอนคำตอบ', left: 'มีเวลา 10 นาทีตอนท้ายให้คัดลอกลงกระดาษคำตอบ', right: 'ไม่มีเวลาโอนคำตอบ 10 นาทีอีกต่อไป' },
      { label: 'การพิมพ์คำตอบ', left: 'จดร่างบนกระดาษแล้วค่อยตรวจทวนทีหลัง', right: 'ต้องฟังพร้อมพิมพ์คำตอบสดแบบ Multitask' }
    ],
    revealCuePatterns: ['10 นาที', 'เมาตีทาส|คอมพิเตอ']
  },
  {
    id: 'th-s12-listening-2min-concert',
    kind: 'statement',
    startSec: 268,
    endSec: 298,
    eyebrow: 'จังหวะสอบจริงในพาร์ท LISTENING',
    headline: 'เหลือเวลาทวนตัวสะกดแค่ 2 นาทีสั้นๆ',
    lines: [
      'หลังเสียงจบ มีเวลาตรวจตัวสะกด -s / -es แค่ 2 นาทีเท่านั้น',
      'เหมือนการเล่นดนตรีสดบนเวที ห้ามกดคอร์ดพลาดตอนเปลี่ยนจังหวะ'
    ],
    lineCuePatterns: ['2 นาที', 'ดนตรีสด'],
    tiles: [
      { label: 'ตรวจทวน 2 นาที', sub: 'เช็กสะกดคำและพหูพจน์', tone: 'terracotta' },
      { label: 'เล่นสดรอบเดียว', sub: 'ห้ามหลุดสมาธิกลางทาง', tone: 'cream' }
    ],
    tileCuePatterns: ['เติม S', 'จังหวะ|จับว่า']
  },
  // 298 - 418: 2h45m Marathon + Writing 1/3 vs 2/3 + Perfectionism Trap (4 slides)
  {
    id: 'th-s13-marathon-2h45',
    kind: 'diagram',
    startSec: 298,
    endSec: 338,
    speechWarranted: true,
    pacingReason: 'ครอบคลุมโครงสร้างเวลารวดเดียว 2 ชม. 45 นาที ครบทั้ง 4 ทักษะต่อเนื่องในช่วง 298-338 วินาที',
    eyebrow: 'โครงสร้างเวลาสอบจริงทั้ง 4 ทักษะ',
    headline: 'วิ่งมาราธอน 2 ชม. 45 นาที แบบไม่มีพักเบรก',
    nodes: [
      { step: 'L', title: 'Listening 30 นาที · 40 ข้อ', detail: 'เสียงเล่นเพียงรอบเดียว ต้องจับคำตอบให้ทัน' },
      { step: 'R', title: 'Reading 60 นาที · 40 ข้อ', detail: 'Academic 3 บทความวิชาการ · GT ประกาศ/คู่มือทั่วไป' },
      { step: 'W+S', title: 'Writing 60 นาที · Speaking 11–14 นาที', detail: 'Writing 2 งานเขียน ปิดท้ายด้วยสัมภาษณ์สด' }
    ],
    revealCuePatterns: ['30', '60', 'writing'],
    callout: 'L + R + W สอบต่อเนื่องไม่มีพักเบรก ต้องซ้อมความอึดให้ครบเวลาจริง',
    calloutCuePattern: '11 ถึง 14|speaking'
  },
  {
    id: 'th-s14-writing-weight-trap',
    kind: 'math_board',
    startSec: 338,
    endSec: 366,
    eyebrow: 'กับดักน้ำหนักคะแนนพาร์ท WRITING',
    headline: 'Task 2 มีน้ำหนักคะแนนมากกว่า Task 1 ถึง 2 เท่า',
    prompt: 'เทียบเวลาแนะนำ จำนวนคำขั้นต่ำ และสัดส่วนคะแนนของทั้ง 2 งานเขียน',
    items: [
      { badge: 'Task 1 (20 นาที)', value: '1 ใน 3', note: 'อย่างน้อย 150 คำ (33.3%)', tone: 'cream' },
      { badge: 'Task 2 (40 นาที)', value: '2 ใน 3', note: 'อย่างน้อย 250 คำ (66.7%)', tone: 'terracotta' }
    ],
    itemCuePatterns: ['1 ใน 3|150', '2 ใน 3|250'],
    result: { label: 'กฎคณิตศาสตร์ Writing', value: 'ปกป้อง 40 นาที', explanation: 'Task 2 หนักเป็น 2 เท่าของ Task 1 — ห้ามยอมเสียเวลาให้ Task 1' },
    resultCuePattern: '2 ใน 3|คนนี้ตะสาด'
  },
  {
    id: 'th-s15-perfectionism-trap',
    kind: 'statement',
    startSec: 366,
    endSec: 396,
    eyebrow: 'จิตวิทยาห้องสอบที่ทำให้พลาด',
    headline: 'กับดัก Perfectionism: ยึดติดความเป๊ะใน Task 1',
    lines: [
      'ข้อมูลกราฟที่ตายตัวใน Task 1 ทำให้ผู้สอบรู้สึกปลอดภัยและคุมเกมได้',
      'จึงเผลอปั้นแต่งประโยคบรรยายทุกจุดเล็กน้อยจนละลายเวลาทิ้ง'
    ],
    lineCuePatterns: ['perfectionism|สมมุน', 'ปลอดพร้าย|บัญญาย'],
    tiles: [
      { label: 'กับดักความเป๊ะ', sub: 'รู้สึกคุมกราฟ Task 1 ได้', tone: 'terracotta' },
      { label: 'ละลายเวลาทิ้ง', sub: 'ปั้นประโยคเพลินจนเกิน 20 นาที', tone: 'cream' }
    ],
    tileCuePatterns: ['perfectionism', 'บัญญาย|ประโยก']
  },
  {
    id: 'th-s16-clock-collapse',
    kind: 'diagram',
    startSec: 396,
    endSec: 418,
    eyebrow: 'ผลลัพธ์ของการลืมมองนาฬิกา',
    headline: 'เกินเวลา Task 1 → Task 2 เหลือน้อย → คะแนนรวมดิ่ง',
    nodes: [
      { step: '01', title: 'ลืมมองนาฬิกา', detail: 'ทุ่มเวลาเกิน 20 นาทีกับงานน้ำหนักแค่ 1/3' },
      { step: '02', title: 'Task 2 เร่งรีบ', detail: 'ไม่มีเวลาวางโครงสร้างความคิดที่ลึกซึ้ง' },
      { step: '03', title: 'คะแนนรวมพัง', detail: 'ฉุดคะแนน Writing ที่หนัก 2/3 ดิ่งลงทั้งพาร์ท' }
    ],
    revealCuePatterns: ['นาลิกา', 'Task 2', 'พัง|จิตตะวิทยา'],
    callout: 'คุมเวลา 20 / 40 นาทีอย่างเคร่งครัด คือหัวใจของการไม่พลาดซ้ำ',
    calloutCuePattern: 'จิตตะวิทยา'
  },
  // 418 - 558: 4 Criteria + Band 6.0 vs 8.5 + Collocations + Task 1 Overview Cap (4 slides)
  {
    id: 'th-s17-four-criteria',
    kind: 'math_board',
    startSec: 418,
    endSec: 452,
    speechWarranted: true,
    pacingReason: 'ไล่เรียงเกณฑ์ประเมินทางการครบทั้ง 4 แกนหลัก (TA/TR, CC, LR, GRA) ในช่วง 418-452 วินาที',
    eyebrow: 'เกณฑ์ประเมินทางการพาร์ท WRITING (ด้านละ 25%)',
    headline: 'รู้จัก 4 แกนหลักที่ผู้คุมสอบใช้ตัดคะแนนงานเขียน',
    prompt: 'ทุกงานเขียน (Writing) ถูกประเมินอย่างสมดุลครบทั้ง 4 เกณฑ์ (ส่วน Speaking ใช้ FC, LR, GRA และ Pronunciation)',
    items: [
      { badge: '25%', value: 'TA / TR', note: 'ตอบตรงคำถามและครบถ้วน', tone: 'cream' },
      { badge: '25%', value: 'CC', note: 'ตรรกะและการเชื่อมประโยค', tone: 'gold' },
      { badge: '25%', value: 'LR', note: 'ความหลากหลายและแม่นยำคำศัพท์', tone: 'cream' },
      { badge: '25%', value: 'GRA', note: 'ความถูกต้องและซับซ้อนไวยากรณ์', tone: 'terracotta' }
    ],
    itemCuePatterns: ['คำถาม', 'CC', 'LR', 'GRA'],
    result: { label: 'ล้างความเชื่อผิดๆ', value: 'สมดุล 4 ด้าน', explanation: 'เก่งด้านเดียวไม่สามารถกลบจุดอ่อนอีก 3 ด้านได้' },
    resultCuePattern: 'ทั้ง 4 ข้อ'
  },
  {
    id: 'th-s18-band6-vs-85-style',
    kind: 'comparison',
    startSec: 452,
    endSec: 486,
    speechWarranted: true,
    pacingReason: 'เปรียบเทียบลักษณะงานเขียน Band 6.0 กับ Band 8.5 และคำเชื่อมสูตรสำเร็จใน 452-486 วินาที',
    eyebrow: 'เปรียบเทียบงานเขียนจริง',
    headline: 'Band 6.0 ฝืนใส่สูตรสำเร็จ vs. Band 8.5 แม่นยำเป็นธรรมชาติ',
    leftTitle: 'งานเขียนระดับ Band 6.0',
    rightTitle: 'งานเขียนระดับ Band 8.5',
    rows: [
      { label: 'คำเชื่อมประโยค', left: 'Firstly, Secondly, Last but not least แบบแข็งทื่อ', right: 'เชื่อมโยงลื่นไหลเป็นธรรมชาติตามบริบท' },
      { label: 'การเลือกคำศัพท์', left: 'ฝืนยัดคำศัพท์หรูแปลกประหลาดให้ดูยาก', right: 'ใช้กลุ่มคำ Collocation ที่แม่นยำและเข้ากัน' }
    ],
    revealCuePatterns: ['firstly|force', 'โคลโคลโคชน์|แปลกประลาด']
  },
  {
    id: 'th-s19-collocation-examples',
    kind: 'worked_example',
    startSec: 486,
    endSec: 518,
    speechWarranted: true,
    pacingReason: 'ยกตัวอย่าง Collocation ระดับ Band 8.5 (mitigate congestion, stark contrast) จนจบบทสนทนาที่ 518 วินาที',
    eyebrow: 'ตัวอย่างจริง · LEXICAL RESOURCE',
    headline: 'อัปเกรดคำศัพท์ด้วย Collocation ที่เจ้าของภาษาใช้จริง',
    prompt: 'โจทย์ตัวอย่าง: การบรรยายปัญหารถติดและความแตกต่างอย่างสิ้นเชิง',
    statement: 'Band 6.0 พยายามปั้นคำใหญ่โตแต่ไม่เข้าคู่กัน — Band 8.5 เลือกคู่คำธรรมชาติที่ทรงพลัง',
    highlightWords: ['Band 8.5', 'คู่คำธรรมชาติ'],
    highlightCuePattern: '6 จุดสูง|มิติเก็ด',
    steps: [
      'บรรยายการลดปัญหารถติด → ใช้ "mitigate congestion" แทนคำแปลตรงตัว',
      'บอกความแตกต่างอย่างสิ้นเชิง → ใช้ "a stark contrast" แทน very different'
    ],
    stepCuePatterns: ['มิติเก็ด', 'คอนทราส'],
    answerReveal: 'หัวใจของ Band 8.5 คือเข้าใจบริบทและเลือกคู่คำที่ถูกต้อง',
    answerCuePattern: 'เป็นธรรมชาติ|บริบอด'
  },
  {
    id: 'th-s20-task1-overview-cap',
    kind: 'math_board',
    startSec: 518,
    endSec: 558,
    speechWarranted: true,
    pacingReason: 'อธิบายจุดตาย Task 1 การลืมย่อหน้า Overview และเพดาน Band 5.0 จนปิดช่วงที่ 558 วินาที',
    eyebrow: 'จุดตายอันดับหนึ่งของ WRITING TASK 1',
    headline: 'ลืมเขียนย่อหน้า Overview = ล็อกเพดาน TA ที่ Band 5.0',
    prompt: 'ต่อให้บรรยายตัวเลขครบและไวยากรณ์สวยแค่ไหน หากขาดภาพรวม...',
    items: [
      { badge: 'จุดที่มักพลาด', value: 'ไม่มี Overview', note: 'ข้ามย่อหน้าสรุปภาพรวมกราฟ', tone: 'cream' },
      { badge: 'ผลต่อเกณฑ์ TA', value: 'เพดาน 5.0', note: 'Task Achievement ถูกตัดจบ', tone: 'terracotta' }
    ],
    itemCuePatterns: ['Overview', '5'],
    resultTone: 'terracotta',
    result: { label: 'กฎเหล็ก Task 1', value: 'ห้ามขาด Overview', explanation: 'สรุปแนวโน้มหลัก 2 ประโยคตั้งแต่ต้น เพื่อปลดล็อก Band 7.0–8.5' },
    resultCuePattern: 'ตัดจบ|5'
  },
  // 558 - 712: Overall Rounding Math + Carrying Strategy + Acad vs GT Raw Benchmarks (5 slides)
  {
    id: 'th-s21-rounding-up-math',
    kind: 'math_board',
    startSec: 558,
    endSec: 593,
    speechWarranted: true,
    pacingReason: 'อธิบายสูตรค่าเฉลี่ย 4 ทักษะและเกณฑ์ปัดขึ้น .25 -> .5 พร้อมตัวอย่าง 7.25 -> 7.5 ครบถ้วน',
    eyebrow: 'คณิตศาสตร์การปัดเศษ (BAND SCORING MATH)',
    headline: 'ค่าเฉลี่ยลงท้าย .25 ปัดขึ้นเป็น .5 ทันที',
    prompt: 'คะแนนรวม Overall Band = ผลรวม 4 ทักษะ หารด้วย 4',
    items: [
      { badge: 'เกณฑ์ปัดขึ้น', value: 'ลงท้าย .25', note: 'ระบบปัดขึ้นสู่ .5 ทันที', tone: 'cream' },
      { badge: 'ตัวอย่างจริง', value: '7.25', note: 'ผลหาร 4 ทักษะได้ 7.25', tone: 'gold' }
    ],
    itemCuePatterns: ['2 5|25', '7 จุด 2 5|7\\.25'],
    result: { label: 'คะแนนทางการที่ได้รับ', value: 'Band 7.5', explanation: 'ได้เปรียบเชิงคณิตศาสตร์เมื่อคำนวณเป้าหมายล่วงหน้า' },
    resultCuePattern: '7 จุด 5|7\\.5'
  },
  {
    id: 'th-s22-rounding-75-vs-down',
    kind: 'comparison',
    startSec: 593,
    endSec: 618,
    eyebrow: 'ขอบปัดขึ้น vs. ขอบปัดลง',
    headline: 'ระวังขอบ .125 และ .625 ที่ระบบปัดลงทันที',
    leftTitle: 'ขอบปัดขึ้น (ได้เปรียบ)',
    rightTitle: 'ขอบปัดลง (ต้องระวังหนัก)',
    rows: [
      { label: 'ลงท้าย .75', left: '7.75 → ปัดขึ้นเป็น Band 8.0', right: '7.625 → ปัดลงเหลือ Band 7.5' },
      { label: 'ลงท้าย .25', left: '7.25 → ปัดขึ้นเป็น Band 7.5', right: '7.125 → ปัดลงเหลือ Band 7.0' }
    ],
    revealCuePatterns: ['75|8 จุด 0', '125|ปัดลง']
  },
  {
    id: 'th-s23-carry-strategy',
    kind: 'statement',
    startSec: 618,
    endSec: 644,
    eyebrow: 'กลยุทธ์ “การอุ้มคะแนน” สำหรับผู้สอบไทย',
    headline: 'ปั้น Listening & Reading แตะ 8.0–8.5 เป็นหัวหอกก่อน',
    lines: [
      'สถิติผู้สอบไทยชี้ว่า L & R ดันคะแนนสู่ 8.0–8.5 ได้เร็วกว่าพาร์ทอื่น',
      'ช่วยดึงค่าเฉลี่ยรวมให้ทะลุเส้นปัดขึ้น .25 หรือ .75 ได้อย่างมีประสิทธิภาพ'
    ],
    lineCuePatterns: ['listening และ reading', '2 5|75'],
    tiles: [
      { label: 'หัวหอก L & R', sub: 'เป้าหมาย 8.0 – 8.5', tone: 'sage' },
      { label: 'ดึงค่าเฉลี่ยรวม', sub: 'ข้ามเส้น .25 / .75', tone: 'cream' }
    ],
    tileCuePatterns: ['8\\.0|8\\.5', '2 5|75']
  },
  {
    id: 'th-s24-raw-band-approx',
    kind: 'chart',
    startSec: 644,
    endSec: 676,
    speechWarranted: true,
    pacingReason: 'เปรียบเทียบการแปลงคะแนนดิบ (Raw Score) โดยประมาณระหว่าง Academic และ General Training Reading',
    eyebrow: 'เทียบคะแนนดิบโดยประมาณ (APPROXIMATE · IELTS.ORG)',
    headline: 'อยากได้ Band 7.0 Reading: Academic vs. GT ต่างกันชัดเจน',
    legendLeft: 'กรอบล่างโดยประมาณ',
    legendRight: 'กรอบบนโดยประมาณ',
    yMin: 24,
    yMax: 40,
    yPrefix: '',
    ySuffix: '/40',
    series: [
      { label: 'Academic Reading', acad: 30, gt: 32, listen: 30 },
      { label: 'GT Reading (เข้มกว่า)', acad: 34, gt: 35, listen: 34 }
    ],
    revealCuePatterns: ['30', 'Generals Training'],
    footnote: 'ตัวเลขเป็นค่าโดยประมาณและผันแปรเล็กน้อยตามชุดข้อสอบแต่ละรอบ (อ้างอิง ielts.org)',
    footnoteCuePattern: 'Generals Training'
  },
  {
    id: 'th-s25-gt-precision-trap',
    kind: 'comparison',
    startSec: 676,
    endSec: 712,
    speechWarranted: true,
    pacingReason: 'อธิบายเหตุผลที่ GT Reading เนื้อหาอ่านง่ายกว่าแต่ห้ามสะเพร่าจนปิดประเด็นที่ 712 วินาที',
    eyebrow: 'ทำไม GT READING ถึงห้ามพลาด?',
    headline: 'บทความอ่านง่ายกว่า → เกณฑ์ตัดคะแนนจึงเข้มงวดกว่า',
    leftTitle: 'ลักษณะข้อสอบ GT Reading',
    rightTitle: 'ผลต่อความแม่นยำที่ต้องมี',
    rows: [
      { label: 'เนื้อหาที่พบ', left: 'ประกาศที่ทำงาน คู่มือเครื่องใช้ไฟฟ้าในชีวิตประจำวัน', right: 'โครงสร้างภาษาซับซ้อนน้อยกว่า Academic' },
      { label: 'เกณฑ์ความผิดพลาด', left: 'ผู้สอบมักประมาทเพราะรู้สึกว่าอ่านเข้าใจง่าย', right: 'แทบไม่อนุญาตให้ความผิดพลาดจากความสะเพร่าเลย' }
    ],
    revealCuePatterns: ['ชีวิตประจำวัน|คู่มือ', 'ความผิดพลาด|ห้ามพลาด']
  },
  // 712 - 786: One Skill Retake (OSR) scenario, 60-day rule & verification warning (3 slides)
  {
    id: 'th-s26-osr-scenario',
    kind: 'math_board',
    startSec: 712,
    endSec: 740,
    eyebrow: 'ตัวช่วยกู้สถานการณ์เมื่อหลุดพาร์ทเดียว',
    headline: 'One Skill Retake (OSR): สอบซ่อมเฉพาะทักษะที่พลาด',
    prompt: 'กรณีศึกษา: เตรียมตัวมาดีมาก แต่ช็อกพิมพ์ไม่ทันในพาร์ท Writing',
    items: [
      { badge: 'Reading', value: '8.5', note: 'ผ่านฉลุย', tone: 'cream' },
      { badge: 'Listening', value: '8.0', note: 'ผ่านฉลุย', tone: 'cream' },
      { badge: 'Speaking', value: '7.5', note: 'ผ่านฉลุย', tone: 'gold' }
    ],
    itemCuePatterns: ['8\\.5', '8\\.0', '7\\.5'],
    resultTone: 'sage',
    result: { label: 'ทางออก OSR', value: 'ซ่อมแค่ 1 ทักษะ', explanation: 'ไม่ต้องสอบใหม่ครบทั้ง 4 ทักษะหากพลาดเพียงพาร์ทเดียว' },
    resultCuePattern: 'ทักษาเดียว|โอสร'
  },
  {
    id: 'th-s27-osr-60days-fee',
    kind: 'diagram',
    startSec: 740,
    endSec: 764,
    eyebrow: 'กติกาสำคัญของ ONE SKILL RETAKE',
    headline: 'ยื่นสอบซ่อมภายใน 60 วัน ช่วยลดความกดดันวันสอบจริง',
    nodes: [
      { step: '01', title: 'กรอบเวลา 60 วัน', detail: 'ลงทะเบียนสอบซ่อมเฉพาะ 1 ทักษะภายใน 60 วันหลังสอบรอบหลัก' },
      { step: '02', title: 'ค่าธรรมเนียมเพิ่ม', detail: 'ประมาณ 5,150 บาท (อ้างอิงตามช่วงเวลาในคลิป — ตรวจราคาล่าสุดก่อนจอง)' },
      { step: '03', title: 'ชูชีพทางใจ', detail: 'ช่วยลดความเครียดและอาการตื่นเต้นในห้องสอบจริง' }
    ],
    revealCuePatterns: ['60 วัน', '5150', 'ลดความกดดัน'],
    callout: 'OSR ช่วยให้เข้าห้องสอบด้วยใจที่นิ่งขึ้น แต่ต้องตรวจเงื่อนไขปลายทางก่อน',
    calloutCuePattern: 'ภาพใหญ่|ความกดดัน'
  },
  {
    id: 'th-s28-osr-verify-warning',
    kind: 'statement',
    startSec: 764,
    endSec: 786,
    eyebrow: 'ข้อควรระวังขั้นสูงสุดก่อนใช้สิทธิ์ OSR',
    headline: 'ต้องเช็กมหาวิทยาลัยและองค์กรปลายทางด้วยตัวเองเสมอ',
    lines: [
      'ตรวจสอบให้ชัวร์ว่าปลายทางยอมรับใบผลสอบที่ใช้สิทธิ์ OSR หรือไม่',
      'สถาบันดังหลายแห่งยังคงยืนกรานขอผลสอบจากรอบเดียวครบ 4 ทักษะ'
    ],
    lineCuePatterns: ['ปลายทาง|OSR', 'รูดเดียว|วันเดียว'],
    tiles: [
      { label: 'เช็กก่อนเสมอ', sub: 'อย่าชะล่าใจเด็ดขาด', tone: 'terracotta' },
      { label: 'One-Sitting Rule', sub: 'บางแห่งไม่รับ OSR', tone: 'cream' }
    ],
    tileCuePatterns: ['OSR', 'อย่าทร้าใจ|วันเดียว']
  },
  // 786 - 860: Thai L1 Pitfalls Intro + Pitfall 1 Final Consonants (3 slides)
  {
    id: 'th-s29-thai-l1-pitfall1',
    kind: 'diagram',
    startSec: 786,
    endSec: 818,
    speechWarranted: true,
    pacingReason: 'ครอบคลุมบทนำ 6 กับดักผู้สอบไทยและข้อ 1 เสียงพยัญชนะท้ายลามหลายพาร์ทถึง 818 วินาที',
    eyebrow: '6 กับดักและจุดอ่อนผู้สอบไทย (THAI L1 PITFALLS)',
    headline: 'จุดตายข้อ 1: ไม่ออกเสียงพยัญชนะท้าย (-s, -ed, -t, -ks)',
    nodes: [
      { step: '01', title: 'เพดาน 6.0–6.5', detail: 'สาเหตุหลักที่ผู้สอบไทยจำนวนมากติดหล่มคะแนน' },
      { step: '02', title: 'พยัญชนะท้ายหาย', detail: 'เผลอละเสียง -s, -ed, -t, -ks ตามความคุ้นชินภาษาไทย' },
      { step: '03', title: 'ลามหลายพาร์ท', detail: 'ไม่ได้กระทบแค่ Speaking แต่ส่งผลต่อการเขียนและการฟังด้วย' }
    ],
    revealCuePatterns: ['6\\.0|6\\.5', 'S-E-D|ฟายนอก', 'ลามไปไกล'],
    callout: 'ฝึกปล่อยลมเสียงท้ายคำทุกครั้ง เพื่อหยุดคะแนนรั่วพร้อมกันทั้ง 3 พาร์ท',
    calloutCuePattern: 'ลามไปไกล'
  },
  {
    id: 'th-s30-final-consonant-cascade',
    kind: 'comparison',
    startSec: 818,
    endSec: 840,
    eyebrow: 'ผลกระทบลูกโซ่ของเสียงท้ายคำ',
    headline: 'ละเสียงท้ายคำเพียงจุดเดียว แต่โดนหักคะแนนข้ามทักษะ',
    leftTitle: 'ทักษะที่ได้รับผลกระทบ',
    rightTitle: 'ความเสียหายที่เกิดขึ้นจริง',
    rows: [
      { label: 'Speaking & Writing', left: 'Pronunciation โดนหักและไวยากรณ์เพี้ยน', right: 'ผู้คุมสอบแยกไม่ออกระหว่างเอกพจน์/พหูพจน์หรืออดีต' },
      { label: 'Listening', left: 'คลิปเสียงพูด "students" เติม -s ชัดเจน', right: 'หูที่ชินภาษาไทยมักฟังตกเสียงท้ายไปต่อหน้าต่อตา' }
    ],
    revealCuePatterns: ['พรนันซิ|แกร้มมา', 'Students']
  },
  {
    id: 'th-s31-students-zero-score',
    kind: 'worked_example',
    startSec: 840,
    endSec: 860,
    eyebrow: 'ตัวอย่างความเสียหายจริง · LISTENING',
    headline: 'ได้ยิน "student" ขาด -s = 0 คะแนนทันที',
    prompt: 'เสียงพูดในข้อสอบ: "students" (พหูพจน์) → ผู้สอบพิมพ์ตอบ "student"',
    statement: 'ระบบคอมพิวเตอร์ตรวจแบบไม่มีคะแนนสงสาร ขาด -s เพียงตัวเดียวคือผิดทั้งข้อ',
    highlightWords: ['students', 'student'],
    highlightCuePattern: 'student',
    steps: [
      'ขั้นที่ 1: หูที่ไม่ชินเสียงท้ายจะตัด -s ออกโดยอัตโนมัติ',
      'ขั้นที่ 2: พอพิมพ์แบบไม่มี -s ลงช่องคำตอบ ระบบให้ 0 คะแนนทันที'
    ],
    stepCuePatterns: ['student', 'สูญขนาน|0'],
    answerReveal: 'เช็กพหูพจน์ -s/-es ทุกข้อใน 2 นาทีสุดท้าย — และเตรียมดูจุดตายข้อ 2 เรื่อง Articles',
    answerCuePattern: 'อติโคลส|A& The'
  },
  // 860 - 1040: Thai L1 Pitfalls 2-6 + Thai Accent Myth-Buster (6 slides)
  {
    id: 'th-s32-articles-tense-gra',
    kind: 'comparison',
    startSec: 860,
    endSec: 899,
    speechWarranted: true,
    pacingReason: 'ครอบคลุมจุดตาย Articles (a/an/the) และ Verb Tense ที่กดคะแนน GRA อยู่แค่ 6.0 ตลอดช่วง 860-899 วินาที',
    eyebrow: 'จุดตายผู้สอบไทย · ข้อ 2 & ข้อ 3',
    headline: 'ตกม้าตายเรื่อง Articles (a/an/the) และสลับ Verb Tense',
    leftTitle: 'โครงสร้างภาษาไทย (L1)',
    rightTitle: 'ผลกระทบต่อคะแนน GRA',
    rows: [
      { label: 'Verb Tense', left: 'ภาษาไทยไม่มีระบบผันกริยาตามกาลเวลา', right: 'เผลอสลับอดีต–ปัจจุบันไปมาในย่อหน้าเดียวกัน' },
      { label: 'Articles', left: 'ไม่มี a / an / the นำหน้าคำนาม', right: 'รอยรั่วสะสมกดคะแนนไวยากรณ์ (GRA) ไว้ที่ 6.0' }
    ],
    revealCuePatterns: ['เวลา|tense', '6\\.0|G\\.I\\.A']
  },
  {
    id: 'th-s33-memorized-cliche',
    kind: 'worked_example',
    startSec: 899,
    endSec: 921,
    eyebrow: 'จุดตายผู้สอบไทย · ข้อ 4 (แพตเทิร์นท่องจำ)',
    headline: 'ประโยคเปิดอลังการแบบท่องจำคือสัญญาณเตือนภัย',
    prompt: 'ตัวอย่างประโยคท่องจำ: "นับตั้งแต่รุ่งอรุณแห่งกาลเวลา..." (Since the dawn of time...)',
    statement: 'ดูเหมือนจะหรูหราอลังการ แต่ขัดกับบริบทและถูกจับทางได้ทันที',
    highlightWords: ['รุ่งอรุณแห่งกาลเวลา', 'หรูหราอลังการ'],
    highlightCuePattern: 'เปิดประโยชน์|รุ่งอรุ่น',
    steps: [
      'ขั้นที่ 1: หยิบประโยคสำเร็จรูปที่ท่องจำมาเปิดเรียงความทุกหัวข้อ',
      'ขั้นที่ 2: โครงสร้างประโยคดูหรูเกินจริงแต่ไม่เข้ากับเนื้อหาหลัก'
    ],
    stepCuePatterns: ['รุ่งอรุ่น', 'อลังการ|อร่างการ'],
    answerReveal: 'ผู้คุมสอบมองออกทันทีว่าเป็นการท่องจำ ไม่ใช่การใช้ภาษาจริง',
    answerCuePattern: 'อร่างการ|ประเด็น'
  },
  {
    id: 'th-s34-memorized-penalty',
    kind: 'math_board',
    startSec: 921,
    endSec: 944,
    eyebrow: 'เกณฑ์ตรวจจับแพตเทิร์นสำเร็จรูป',
    headline: 'ฝืนใช้แพตเทิร์นท่องจำ → โดนกดคะแนนเหลือ Band 5.0–6.0',
    prompt: 'กรรมการผ่านการอบรมมาอย่างเข้มข้นเพื่อตรวจจับประโยคท่องจำโดยเฉพาะ',
    items: [
      { badge: 'จุดสังเกต', value: 'ขัดบริบท', note: 'ไม่สอดคล้องกับส่วนอื่นของเรียงความ', tone: 'cream' },
      { badge: 'บทลงโทษ', value: '5.0–6.0', note: 'ถูกตัดคะแนนลงทันที', tone: 'terracotta' }
    ],
    itemCuePatterns: ['บอลิบส์|ขัดแย้ง|คัดแย้ง', '5\\.0'],
    resultTone: 'terracotta',
    result: { label: 'เหตุผลจากกรรมการ', value: 'ไม่ใช่ภาษาจริง', explanation: 'สะท้อนว่าผู้เขียนไม่สามารถสื่อสารอย่างเป็นธรรมชาติได้ด้วยตนเอง' },
    resultCuePattern: 'ประสาจ|5\\.0'
  },
  {
    id: 'th-s35-reading-false-ng',
    kind: 'comparison',
    startSec: 944,
    endSec: 971,
    eyebrow: 'จุดตายผู้สอบไทย · ข้อ 5 (READING)',
    headline: 'แยกให้ขาดระหว่าง FALSE กับ NOT GIVEN',
    leftTitle: 'FALSE (ขัดแย้งชัดเจน)',
    rightTitle: 'NOT GIVEN (ไม่มีข้อมูลระบุ)',
    rows: [
      { label: 'หลักตัดสิน', left: 'ข้อความในบทความตรงหน้าขัดแย้งกับโจทย์โดยตรง', right: 'บทความไม่ได้พูดถึงข้อมูลนั้น — ห้ามเดาจากความรู้รอบตัว' },
      { label: 'การลงมือทำ', left: 'ชี้จุดขัดแย้งในย่อหน้าได้ชัดเจน', right: 'ถ้านอกเหนือจากที่อ่าน ต้องกล้าตอบ NOT GIVEN ทันที' }
    ],
    revealCuePatterns: ['False', 'not given']
  },
  {
    id: 'th-s36-speaking-p3-short',
    kind: 'diagram',
    startSec: 971,
    endSec: 1000,
    eyebrow: 'จุดตายผู้สอบไทย · ข้อ 6 (SPEAKING PART 3)',
    headline: 'ตอบ Speaking Part 3 สั้นประโยคเดียวจบ = คะแนนไม่ขยับ',
    nodes: [
      { step: '01', title: 'ตอบสั้นเกินไป', detail: 'ถามมาประโยคเดียว ตอบกลับประโยคเดียวแล้วหยุด' },
      { step: '02', title: 'เป้าหมาย Part 3', detail: 'ต้องการการอธิบาย วิเคราะห์ และขยายความเชิงลึก' },
      { step: '03', title: 'ผลลัพธ์', detail: 'หากไม่ขยายความและยกตัวอย่าง คะแนนไม่มีทางขยับขึ้นสูง' }
    ],
    revealCuePatterns: ['สั่นเกินไป|ประโยกเดียว', 'ขยายความ', 'สูงแน่นอน|ขยับ'],
    callout: 'Part 3 ต้องเปิดประเด็น → ให้เหตุผล → ยกตัวอย่าง → สรุปมุมมองให้ครบ',
    calloutCuePattern: 'ขยับ|สูง'
  },
  {
    id: 'th-s37-thai-accent-myth',
    kind: 'statement',
    startSec: 1000,
    endSec: 1040,
    speechWarranted: true,
    pacingReason: 'ล้างความเชื่อเรื่องสำเนียง British/American และยืนยันว่าสำเนียงไทยมีสิทธิ์ได้ Pronunciation 9.0 ครบในช่วง 1000-1040 วินาที',
    eyebrow: 'ล้างความเชื่อผิดๆ เรื่องสำเนียง (SPEAKING)',
    headline: 'สำเนียงไทยไม่เคยโดนหักคะแนน — ลุ้น Pronunciation 9.0 ได้!',
    lines: [
      'ไม่จำเป็นต้องดัดสำเนียงเป็น British หรือ American เพื่อได้คะแนนสูง',
      'ออกเสียงคำชัด + ลง Stress ถูกพยางค์ + ออกเสียงท้ายคำครบ = ลุ้นเต็ม 9.0'
    ],
    lineCuePatterns: ['บริธิช|ไทย', '9\\.0'],
    tiles: [
      { label: 'Thai Accent = OK', sub: 'ไม่เคยถูกหักแม้แต่คะแนนเดียว', tone: 'sage' },
      { label: '3 หัวใจ Pronunciation', sub: 'ชัด · Stress ถูก · ท้ายคำครบ', tone: 'cream' }
    ],
    tileCuePatterns: ['100%|ไทย', '9\\.0']
  },
  // 1040 - 1266: Interactive Audio Drills 1, 2, 3 (6 slides)
  {
    id: 'th-s38-drills-intro',
    kind: 'hero',
    startSec: 1040,
    endSec: 1076,
    speechWarranted: true,
    pacingReason: 'เปิดช่วง Interactive Audio Drills และปูโจทย์ Drill 1 ทั้ง 4 ทักษะในช่วง 1040-1076 วินาที',
    eyebrow: 'ช่วงทดสอบสถานการณ์จริง · INTERACTIVE DRILLS',
    headline: 'ท้าทาย 3 สถานการณ์หินจาก Master Guide',
    badge: '3 Drills',
    subline: 'ฝึกคิดวิเคราะห์แบบจับเวลาจริง ครอบคลุมการปัดเศษคะแนน กับดัก Listening และน้ำหนัก Writing',
    metrics: [
      { label: 'Drill 01', value: 'Rounding Math', note: 'คำนวณ Overall Band จาก 4 ทักษะ' },
      { label: 'Drill 02', value: 'Self-Correction', note: 'จับกับดักแก้คำพูดกลางคลิป Listening' },
      { label: 'Drill 03', value: 'Writing Weight', note: 'เทียบกลยุทธ์เวลา Task 1 vs. Task 2' }
    ],
    revealCuePatterns: ['ออดีโอดเรียว|ดริว', 'ลิสนิง', 'โอเวอร์แบน']
  },
  {
    id: 'th-s39-drill1-math',
    kind: 'math_board',
    startSec: 1076,
    endSec: 1113,
    speechWarranted: true,
    pacingReason: 'คำนวณ Drill 1 ทีละตัวเลข 8.0 + 7.5 + 6.5 + 7.0 = 29.0 / 4 = 7.25 และเฉลยปัดขึ้น Band 7.5 ที่ 1108-1111 วินาที',
    eyebrow: 'DRILL 01 · ทดสอบคณิตศาสตร์ปัดเศษ',
    headline: 'Drill 01: รวมคะแนนทั้ง 4 ทักษะ แล้วตรวจเกณฑ์ปัดเศษ',
    prompt: 'นำคะแนนทั้ง 4 พาร์ทมาบวกกัน หารด้วย 4 แล้วดูจุดทศนิยม',
    items: [
      { badge: 'Listening', value: '8.0', note: 'พาร์ทฟัง', tone: 'cream' },
      { badge: 'Reading', value: '7.5', note: 'พาร์ทอ่าน', tone: 'cream' },
      { badge: 'Writing', value: '6.5', note: 'พาร์ทเขียน', tone: 'terracotta' },
      { badge: 'Speaking', value: '7.0', note: 'พาร์ทพูด', tone: 'gold' }
    ],
    operator: '+',
    itemCuePatterns: ['แบทจุดสูน|8', '7 จุด 5', '6 จุด 5', '7 จุดสูน|29'],
    result: { label: '29.0 ÷ 4 = 7.25 (≥ .25)', value: 'Band 7.5', explanation: 'เศษ .25 ปัดขึ้นเป็น .5 ทันที คว้า Band 7.5 ไปครอง' },
    resultCuePattern: 'คว้าแบน 7\\.5|7\\.5'
  },
  {
    id: 'th-s40-drill2-14b-40d',
    kind: 'worked_example',
    startSec: 1113,
    endSec: 1143,
    eyebrow: 'DRILL 02 · สถานการณ์จริง LISTENING บนคอมพิวเตอร์',
    headline: 'Drill 02: ฟังให้จบประโยคก่อนพิมพ์คำตอบลงหน้าจอ',
    prompt: 'หน้าจอคอมพิวเตอร์เปิดอยู่ — ตั้งใจฟังคลิปเสียงแจ้งหมายเลขห้องประชุมให้ครบทุกคำ',
    statement: 'หากมือไวรีบพิมพ์คำแรกที่ได้ยินแล้วตัดสมาธิไปรอข้อถัดไป อาจเสียคะแนนฟรีทันที',
    highlightWords: ['หน้าจอคอมพิวเตอร์', 'หมายเลขห้องประชุม'],
    highlightCuePattern: 'พิเตอร์',
    steps: [
      'จังหวะ 1: เสียงปล่อยคำลวง "Room 14B" ออกมาก่อนเพื่อให้ผู้สอบตายใจ',
      'จังหวะ 2: ผู้พูดขอโทษและแก้คำตอบจริงเป็น "Room 40D" ในวินาทีถัดมา'
    ],
    stepCuePatterns: ['14b', '4d|40'],
    answerReveal: 'ห้ามหยุดฟังก่อนจบประโยค — รอจนสถานการณ์นิ่งแล้วค่อยล็อกคำตอบ',
    answerCuePattern: 'หยุดฟัง|เสียขนาด'
  },
  {
    id: 'th-s41-drill2-self-correction',
    kind: 'diagram',
    startSec: 1143,
    endSec: 1176,
    speechWarranted: true,
    pacingReason: 'อธิบายเทคนิค Self-Correction ซ้อนทับกับเสียงลงท้าย -teen (14) กับ -ty (40) ตลอดช่วง 1143-1176 วินาที',
    eyebrow: 'DRILL 02 · ถอดรหัสหลุมพราง LISTENING',
    headline: 'รับมือ Self-Correction ซ้อนกับเสียง -teen vs. -ty',
    nodes: [
      { step: '01', title: 'Self-Correction', detail: 'ผู้พูดในคลิปเสียงจงใจพูดผิดแล้วแก้คำพูดตัวเองในวินาทีถัดมา' },
      { step: '02', title: '14 vs. 40', detail: 'ซ้อนทับกับดักเสียงลงท้าย -teen (fourteen) และ -ty (forty)' },
      { step: '03', title: 'ตั้งสติฟังให้จบ', detail: 'จับน้ำหนักเสียงพยางค์ท้ายให้ชัวร์ว่าเป็น 14B หรือ 40D' }
    ],
    revealCuePatterns: ['Self-Correction|แก้คำพู', '14 กับ 4T|ทีน', '14B หรือ 40D'],
    callout: 'ฟังจนจบประโยคทุกครั้งก่อนย้ายสายตาไปข้อต่อไป',
    calloutCuePattern: '14B หรือ 40D'
  },
  {
    id: 'th-s42a-drill3-candA',
    kind: 'math_board',
    startSec: 1176,
    endSec: 1201,
    eyebrow: 'DRILL 03 · ศึกชิงน้ำหนัก WRITING · ผู้สอบ A',
    headline: 'ผู้สอบ A (สายเป๊ะ): ลาก Task 1 ยาว 35 นาที',
    prompt: 'เชี่ยวชาญกราฟมาก ทุ่มเวลาจัดเต็มใน Task 1 จนเหลือเวลาให้ Task 2 น้อยเกินไป',
    items: [
      { badge: 'Task 1 (35 นาที)', value: 'Band 8.0', note: 'เขียนสวยมากแต่น้ำหนัก 1/3', tone: 'cream' },
      { badge: 'Task 2 (25 นาที)', value: 'Band 6.0', note: 'เวลาเร่งรีบ งานหลุดโครงสร้าง', tone: 'terracotta' }
    ],
    itemCuePatterns: ['8', '25 นาที'],
    resultTone: 'terracotta',
    result: { label: 'สัดส่วนเวลาเสียสมดุล', value: '35 / 25 นาที', explanation: 'ลากงานน้ำหนัก 1/3 ยาวเกินไปจนบีบเวลาของ Task 2' },
    resultCuePattern: '25 นาที|งานเลย'
  },
  {
    id: 'th-s42b-drill3-candB',
    kind: 'math_board',
    startSec: 1201,
    endSec: 1222,
    eyebrow: 'DRILL 03 · ศึกชิงน้ำหนัก WRITING · ผู้สอบ B',
    headline: 'ผู้สอบ B (สายวินัย): จบ Task 1 เป๊ะ 20 นาที ลุย Task 2 เต็ม 40 นาที',
    prompt: 'คุมเวลาตามสัดส่วนน้ำหนักจริง 20 / 40 นาทีอย่างเคร่งครัด',
    items: [
      { badge: 'Task 1 (20 นาที)', value: 'Band 7.0', note: 'จบเป๊ะตามเป้าใน 20 นาที', tone: 'cream' },
      { badge: 'Task 2 (40 นาที)', value: 'Band 7.5', note: 'มีเวลาวางโครงและประณีตเต็มที่', tone: 'gold' }
    ],
    itemCuePatterns: ['20 นาที', '7\\.5'],
    resultTone: 'sage',
    result: { label: 'คำถามชวนคิด', value: 'ใครได้คะแนนสูงกว่า?', explanation: 'มาคำนวณสมการน้ำหนัก (Task 1 + Task 2 + Task 2) ÷ 3 กัน' },
    resultCuePattern: 'Writing|สรุปแล้ว'
  },
  {
    id: 'th-s43-drill3-verdict',
    kind: 'math_board',
    startSec: 1222,
    endSec: 1266,
    speechWarranted: true,
    pacingReason: 'คำนวณน้ำหนัก Task 2 สองเท่าและเฉลยผลผู้สอบ A (6.5) vs ผู้สอบ B (7.5) จนจบบทเรียนที่ 1266 วินาที',
    eyebrow: 'DRILL 03 · เฉลยสมการน้ำหนัก WRITING',
    headline: 'เฉลย Drill 03: สมการน้ำหนักคะแนน (Task 2 นับเป็น 2 เท่า)',
    prompt: 'สูตรคำนวณ: (Task 1 + Task 2 + Task 2) ÷ 3',
    items: [
      { badge: 'ผู้สอบ A', value: 'Band 6.5', note: '(8.0 + 6.0 + 6.0) ÷ 3 = 6.67', tone: 'terracotta' },
      { badge: 'ผู้สอบ B', value: 'Band 7.5', note: '(7.0 + 7.5 + 7.5) ÷ 3 = 7.33', tone: 'gold' }
    ],
    itemCuePatterns: ['6\\.5', '7\\.5|7\\.3\\.3'],
    result: { label: 'บทเรียนเปลี่ยนชีวิต', value: 'ห่างกัน +1.0 แบนด์', explanation: 'วินัยคุมเวลา 20 / 40 นาทีสร้างความต่างเต็มๆ 1 แบนด์' },
    resultCuePattern: 'วินาย|ชีวิตเปลี่ยน'
  },
  // 1266 - 1323: Thailand Exam Fees & Test Centers (2 crisp slides)
  {
    id: 'th-s44-thailand-fees-2026',
    kind: 'math_board',
    startSec: 1266,
    endSec: 1295,
    eyebrow: 'อัปเดตข้อมูลค่าสอบในประเทศไทย 2026',
    headline: 'วางงบประมาณก่อนเริ่มแผนเตรียมสอบ 8 สัปดาห์',
    prompt: 'อัตราค่าสอบมาตรฐานในประเทศไทย (อ้างอิงตามช่วงเวลาในคลิป — ตรวจราคาล่าสุดก่อนสมัคร)',
    items: [
      { badge: 'Academic / GT', value: '8,860 บาท', note: 'ค่าสอบ IELTS ปกติในไทย', tone: 'cream' },
      { badge: 'IELTS for UKVI', value: '9,750 บาท', note: 'สำหรับยื่นวีซ่าสหราชอาณาจักร', tone: 'gold' }
    ],
    itemCuePatterns: ['8,860|8860', '9,750|9750|UKVI'],
    result: { label: 'แผนที่ลงมือทำ', value: '8 สัปดาห์', explanation: 'เคลียร์เรื่องงบประมาณและศูนย์สอบให้ลงตัวก่อนเข้าสู่ตารางซ้อม' },
    resultCuePattern: '9,750|UKVI'
  },
  {
    id: 'th-s45-thailand-test-centers',
    kind: 'comparison',
    startSec: 1295,
    endSec: 1323,
    eyebrow: 'เครือข่ายศูนย์สอบในประเทศไทย',
    headline: 'เลือกศูนย์สอบ IDP หรือ British Council ให้เหมาะกับรูปแบบที่ถนัด',
    leftTitle: 'IDP Thailand',
    rightTitle: 'British Council Thailand',
    rows: [
      { label: 'ความครอบคลุม', left: 'กระจาย 22 ศูนย์สอบใน 13 จังหวัดทั่วประเทศ', right: '8 ศูนย์สอบในกรุงเทพฯ และจังหวัดหลัก' },
      { label: 'ทางเลือกพิเศษ', left: 'เปิดโหมด Writing on Paper ณ ศูนย์ IDP สีลม', right: 'รอบ IELTS on Computer มาตรฐานครบทุกสัปดาห์' }
    ],
    revealCuePatterns: ['IDP|2200', 'สีลม|บริทิช']
  },
  // 1323 - 1568: 8-Week Action Plan & Root Cause Analysis (10 crisp 17-30s slides)
  {
    id: 'th-s46-weeks12-foundation',
    kind: 'diagram',
    startSec: 1323,
    endSec: 1349,
    eyebrow: 'แผน 8 สัปดาห์ · สัปดาห์ที่ 1–2 (ช่วงตั้งไข่)',
    headline: 'ทำ Computer Mock ตั้งแต่สัปดาห์แรก + ปั้นความเร็วพิมพ์ 40 WPM',
    nodes: [
      { step: '01', title: 'Mock จับเวลาจริง', detail: 'ปรับสายตาให้คุ้นเคยกับ User Interface ของหน้าจอสอบ' },
      { step: '02', title: 'พิมพ์ ≥ 40 คำ/นาที', detail: 'ฝึกความเร็วคีย์บอร์ดให้ไม่เป็นคอขวดในพาร์ทเขียน' },
      { step: '03', title: 'อุดรอยรั่วพื้นฐาน', detail: 'เก็บกวาดจุดผิดซ้ำเรื่อง Articles และพหูพจน์ตั้งแต่ต้น' }
    ],
    revealCuePatterns: ['Mock|UI|interface', '40', 'อาติโคลซ์|ผ่าหูโพด'],
    callout: 'คุ้นชินเครื่องมือก่อน เพื่อไม่เสียคะแนนฟรีจากอาการเกร็งหน้าจอ',
    calloutCuePattern: 'อาติโคลซ์|40'
  },
  {
    id: 'th-s47-olympic-muscle-memory',
    kind: 'statement',
    startSec: 1349,
    endSec: 1369,
    eyebrow: 'หลักคิดแบบนักกีฬาอาชีพ',
    headline: 'ซ้อมในสนามจำลองจริงเพื่อสร้าง Muscle Memory',
    lines: [
      'การลง Mock บนคอมพิวเตอร์ตั้งแต่สัปดาห์แรกเหมือนนักกีฬาซ้อมในสนามโอลิมปิกจริง',
      'ไม่ได้มีไว้กอดตำราอย่างเดียว แต่เพื่อให้มือและสายตาคุ้นกับเครื่องมือรบจริง'
    ],
    lineCuePatterns: ['โอลิมปิก', 'เมมโรย|รบจริง'],
    tiles: [
      { label: 'สนามซ้อมจริง', sub: 'จำลองแรงกดดันตั้งแต่วันแรก', tone: 'cream' },
      { label: 'Muscle Memory', sub: 'ลดอาการประหม่าในห้องสอบ', tone: 'sage' }
    ],
    tileCuePatterns: ['โอลิมปิก', 'เมมโรย|รบจริง']
  },
  {
    id: 'th-s48-weeks34-boost-lr',
    kind: 'math_board',
    startSec: 1369,
    endSec: 1397,
    eyebrow: 'แผน 8 สัปดาห์ · สัปดาห์ที่ 3–4 (BOOST L & R)',
    headline: 'เจาะขยี้โจทย์ที่โดนหลอกซ้ำๆ จนคะแนนดิบนิ่งที่ 34–37 / 40',
    prompt: 'ยกระดับพาร์ทรับสาร (Listening & Reading) ให้เป็นหัวหอกดึงคะแนนรวม',
    items: [
      { badge: 'จุดเจาะลึก', value: 'Headings', note: 'Matching Headings ใน Reading', tone: 'cream' },
      { badge: 'จุดเจาะลึก', value: 'Distractors', note: 'ตัวหลอกแก้คำพูดใน Listening', tone: 'gold' }
    ],
    itemCuePatterns: ['เฮดิง|3 -4', 'ดีส์ทรักเตอร์|โตลอก'],
    result: { label: 'เป้าหมายคะแนนดิบนิ่ง', value: '34–37 / 40', explanation: 'เทียบระดับ ~Band 7.5–8.5 โดยประมาณ (ผันแปรตามชุดสอบ · GT เกณฑ์สูงกว่า Academic · ielts.org)' },
    resultCuePattern: '34-37'
  },
  {
    id: 'th-s49-weeks56-5305-plan',
    kind: 'diagram',
    startSec: 1397,
    endSec: 1427,
    eyebrow: 'แผน 8 สัปดาห์ · สัปดาห์ที่ 5–6 (WRITING สูตร 5–30–5)',
    headline: 'สูตร 5–30–5: แยกสมองส่วนคิดไอเดียออกจากสมองส่วนตรวจแกรมมาร์',
    nodes: [
      { step: '01', title: 'สลับสู่ Productive', detail: 'โฟกัสการผลิตงานใน Writing และ Speaking อย่างเข้มข้น' },
      { step: '02', title: '5 นาทีแรก: วางโครง', detail: 'ระดมสมองร่างแก่นไอเดียอย่างเดียว ห้ามกังวลแกรมมาร์เด็ดขาด' },
      { step: '03', title: 'แยกบทบาทสมอง', detail: 'วางโครงให้ชัดก่อนลงมือพิมพ์ เพื่อไม่สะดุดกลางทาง' }
    ],
    revealCuePatterns: ['รายติง|5-6', '535|5 นาที', 'ไอดีย|แก่มา'],
    callout: '5 นาทีแรกโฟกัสแค่โครงสร้างเหตุผลและตัวอย่าง ห้ามหยุดแก้ไวยากรณ์',
    calloutCuePattern: 'แก่มา|ไอดีย'
  },
  {
    id: 'th-s50-weeks56-5305-execute',
    kind: 'math_board',
    startSec: 1427,
    endSec: 1446,
    eyebrow: 'สูตร 5–30–5 · ขั้นลงมือเขียนและตรวจทวน',
    headline: '30 นาทีเขียนตามแผน + 5 นาทีล่าจุดผิด -s และ Tense',
    prompt: 'ตัดอาการจ้องหน้าจอขาวนานๆ ด้วยกรอบเวลาที่ชัดเจน',
    items: [
      { badge: 'ลงมือเขียน', value: '30 นาที', note: 'พิมพ์ตามแผน ปล่อยไอเดียไหลลื่น', tone: 'cream' },
      { badge: 'ตรวจทวน', value: '5 นาทีท้าย', note: 'ตามล่าลืมเติม -s และใช้ Tense ผิด', tone: 'terracotta' }
    ],
    operator: '+',
    itemCuePatterns: ['สามสิบนาที', '5 นาที|ไอส'],
    result: { label: 'ผลลัพธ์ที่ได้', value: 'ไม่ตันหน้าจอ', explanation: 'ลดอาการจ้องจอค้างและเก็บคะแนน Grammar คืนได้ทันที' },
    resultCuePattern: 'หน้าจอ|เท้นส'
  },
  {
    id: 'th-s51-weeks56-speaking-monologue',
    kind: 'worked_example',
    startSec: 1446,
    endSec: 1463,
    eyebrow: 'สัปดาห์ที่ 5–6 · ฝึก SPEAKING ด้วยตัวเอง',
    headline: 'อัดเสียงพูดเดี่ยว (Monologue) วันละ 2 นาที แล้วเปิดฟังซ้ำ',
    prompt: 'ภารกิจประจำวัน: พูดคนเดียวต่อเนื่อง 2 นาทีเต็มในหัวข้อ Part 2 / Part 3',
    statement: 'หัวใจสำคัญไม่ได้อยู่ที่การพูดจบ แต่อยู่ที่การกดฟังเสียงตัวเองซ้ำเพื่อจับจุดรั่ว',
    highlightWords: ['2 นาทีเต็ม', 'ฟังเสียงตัวเองซ้ำ'],
    highlightCuePattern: 'อัดเสียง|โมโนลอก',
    steps: [
      'ขั้นที่ 1: กดอัดเสียงพูด Monologue ต่อเนื่องวันละ 2 นาทีทุกวัน',
      'ขั้นที่ 2: เปิดฟังย้อนหลังเพื่อตรวจจับว่าพยัญชนะท้าย (-s/-ed) หายไปคำไหนบ้าง'
    ],
    stepCuePatterns: ['2 นาที', 'ชนะท้าย|เปิดฟัง'],
    answerReveal: 'การฟังเสียงตัวเองซ้ำทุกวันช่วยแก้จุดบอดการออกเสียงได้เร็วที่สุด',
    answerCuePattern: 'ชนะท้าย|แบแผน'
  },
  {
    id: 'th-s52-weeks78-full-sim',
    kind: 'statement',
    startSec: 1463,
    endSec: 1492,
    eyebrow: 'แผน 8 สัปดาห์ · สัปดาห์ที่ 7–8 (โค้งสุดท้าย)',
    headline: 'จำลองสอบรวดเดียว 2 ชม. 45 นาที ให้ครบ 3–4 ครั้ง',
    lines: [
      'นั่งสอบจำลองเต็มรูปแบบ 2 ชม. 45 นาทีโดยไม่หยุดพัก 3 ถึง 4 รอบ',
      'คำถามยอดฮิต: ซ้อมหนักขนาดนี้จะทำให้หมดไฟ (Burnout) ก่อนวันสอบจริงหรือไม่?'
    ],
    lineCuePatterns: ['2 ช\\.|3-4', 'เบินเอา|หมดไฟ'],
    tiles: [
      { label: 'Full Mock 3–4×', sub: '2 ชม. 45 นาทีรวดเดียว', tone: 'cream' },
      { label: 'สร้างความอึด', sub: 'ไม่ใช่ซ้อมให้หมดไฟ', tone: 'terracotta' }
    ],
    tileCuePatterns: ['3-4', 'หมดไฟ|เบินเอา']
  },
  {
    id: 'th-s53-marathon-brain-fatigue',
    kind: 'comparison',
    startSec: 1492,
    endSec: 1514,
    eyebrow: 'เหตุผลที่ต้องซ้อมเต็มเวลาจริง',
    headline: 'เหมือนนักวิ่งระยะยาว: ป้องกันสมองล้าในครึ่งชั่วโมงสุดท้าย',
    leftTitle: 'ไม่เคยซ้อมรวดเดียว 2 ชม. 45 นาที',
    rightTitle: 'ซ้อมจำลองเต็มรูปแบบ 3–4 รอบ',
    rows: [
      { label: 'ความอึดสมอง', left: 'สมองเริ่มล้าและตัดสินใจพลาดช่วงท้าย', right: 'ร่างกายและสมาธิชินกับระยะทางจริง' },
      { label: 'ผลต่อ Writing', left: 'พาร์ท Writing ซึ่งอยู่ท้ายสุดพังเพราะหมดแรง', right: 'รักษาความคมของเหตุผลจนครบ 60 นาทีสุดท้าย' }
    ],
    revealCuePatterns: ['นักวิ่ง', 'writing|หลา']
  },
  {
    id: 'th-s54-root-cause-analysis',
    kind: 'diagram',
    startSec: 1514,
    endSec: 1546,
    speechWarranted: true,
    pacingReason: 'จบประเด็น Root Cause Analysis ครบทั้ง 3 ขั้นถึง 1546 วินาที',
    eyebrow: 'หัวใจสำคัญที่สุดของโค้งสุดท้าย',
    headline: 'ไม่ใช่ปริมาณโจทย์ที่ทำ — แต่คือ Root Cause Analysis',
    nodes: [
      { step: '01', title: 'ห้ามตรวจแค่ถูก/ผิด', detail: 'การเช็กเฉลยผ่านๆ ไม่ช่วยอุดรอยรั่วเดิม' },
      { step: '02', title: 'ห้ามจดว่า "เดาผิด"', detail: 'คำอธิบายกว้างเกินไปทำให้แก้ปัญหาไม่ได้จริง' },
      { step: '03', title: 'ระบุต้นตอให้ชัด', detail: 'แยกให้ได้ว่าผิดเพราะโดนหลอก แปลศัพท์ไม่ออก หรือสติหลุด' }
    ],
    revealCuePatterns: ['ประเมืนผล|ผิดถูก', 'ดาวผิด|อันนาลิซิส', 'สติลุด|ไม่ออก'],
    callout: 'วิเคราะห์สาเหตุความผิดพลาดตรงไปตรงมาคือตัวเร่งคะแนนที่ดีที่สุด',
    calloutCuePattern: 'สติลุด|ประเด็น'
  },
  {
    id: 'th-s55-65-vs-80-divide',
    kind: 'comparison',
    startSec: 1546,
    endSec: 1568,
    eyebrow: 'เส้นแบ่งบางๆ ของคะแนน IELTS',
    headline: 'ความต่างระหว่างคนติด 6.5 ตลอดไป กับคนข้ามกำแพง 8.0+',
    leftTitle: 'สอบกี่รอบก็ได้แค่ 6.5',
    rightTitle: 'ก้าวข้ามสู่ Band 8.0+',
    rows: [
      { label: 'หลังทำ Mock', left: 'ทำโจทย์เพิ่มไปเรื่อยๆ โดยไม่แกะสาเหตุผิด', right: 'นั่งวิเคราะห์ความผิดพลาดของตัวเองตรงไปตรงมา' },
      { label: 'วิธีเตรียมตัว', left: 'พึ่งดวงและท่องจำแบบเดิมซ้ำทุกครั้ง', right: 'รู้กติกา อุดจุดอ่อน L1 และซ้อมอย่างมีระบบ' }
    ],
    revealCuePatterns: ['6\\.5', '8\\.0|จุดออน']
  },
  // 1568 - 1698.52: Big Picture 2026 Philosophy & Closing Action (5 crisp 21-32s slides)
  {
    id: 'th-s56-2026-system-shift',
    kind: 'diagram',
    startSec: 1568,
    endSec: 1598,
    eyebrow: 'มองภาพใหญ่ของระบบสอบ IELTS ยุค 2026',
    headline: 'เปลี่ยนจากการท่องจำบนกระดาษ สู่การสื่อสารเรียลไทม์บนหน้าจอ',
    nodes: [
      { step: '01', title: 'ยุคกระดาษเดิม', detail: 'เน้นการท่องจำและพึ่งพาแพตเทิร์นสำเร็จรูป' },
      { step: '02', title: 'ยุคดิจิทัล 2026', detail: 'วัดศักยภาพการสื่อสารแบบเรียลไทม์บนคอมพิวเตอร์' },
      { step: '03', title: 'นโยบาย OSR', detail: 'เปิดช่องให้รับมือความผิดพลาดเฉพาะหน้าได้อย่างยืดหยุ่น' }
    ],
    revealCuePatterns: ['กระดาศ|ภาพร่วม', 'เบียวทาม|คอมพิวเตอร์', 'One Skill Retake'],
    callout: 'โครงสร้างใหม่ทั้งหมดสะท้อนทักษะการทำงานจริงในโลกยุคใหม่',
    calloutCuePattern: 'One Skill Retake'
  },
  {
    id: 'th-s57-strategic-self-management',
    kind: 'statement',
    startSec: 1598,
    endSec: 1630,
    speechWarranted: true,
    pacingReason: 'จบประเด็น Strategic Self-Management ท่ามกลางวิกฤตเวลาถึง 1630 วินาที',
    eyebrow: 'สิ่งที่มหาวิทยาลัยและองค์กรระดับโลกมองหา',
    headline: 'มากกว่าความเป๊ะไวยากรณ์: คือ Strategic Self-Management',
    lines: [
      'มหาวิทยาลัยชั้นนำและองค์กรยุค 2026 ไม่ได้มองหาแค่คนแม่นไวยากรณ์',
      'แต่มองหาคนที่บริหารความกดดันเฉพาะหน้าได้ท่ามกลางวิกฤตเวลา'
    ],
    lineCuePatterns: ['2026|ว่ายกรณ์', 'ความกดดัน|วิกริดเวลา'],
    tiles: [
      { label: 'Self-Management', sub: 'คุมสติและเวลาได้ดี', tone: 'sage' },
      { label: 'ภายใต้ความกดดัน', sub: 'ตัดสินใจแม่นยำในวิกฤต', tone: 'cream' }
    ],
    tileCuePatterns: ['เซฟเมนดเม้น|ความกดดัน', 'วิกริดเวลา']
  },
  {
    id: 'th-s58-no-walking-dictionary',
    kind: 'comparison',
    startSec: 1630,
    endSec: 1655,
    eyebrow: 'เจตนารมณ์ที่แท้จริงของข้อสอบยุคใหม่',
    headline: 'โลกการทำงานไม่ต้องการ “พจนานุกรมเดินได้”',
    leftTitle: 'พจนานุกรมเดินได้ (แบบเดิม)',
    rightTitle: 'ผู้สื่อสารยุคดิจิทัล (Band 8.0+)',
    rows: [
      { label: 'ทักษะที่ใช้จริง', left: 'ท่องคำศัพท์ยากแต่ปรับตัวกับงานจริงไม่ได้', right: 'ปรับตัวเข้ากับ Digital Interface และสื่อสารชัด' },
      { label: 'คุณค่าในองค์กร', left: 'ไม่มีบริษัทไหนจ้างคนมาท่องตำรา', right: 'แก้ปัญหาและสื่อสารได้แม่นยำภายใต้เวลาจำกัด' }
    ],
    revealCuePatterns: ['Digital|Interfate', 'จนานุกลม|เจตนารม']
  },
  {
    id: 'th-s59-arena-of-wit',
    kind: 'diagram',
    startSec: 1655,
    endSec: 1676,
    eyebrow: 'เปลี่ยนมุมมองก่อนลงสนามจริง',
    headline: 'IELTS ไม่ใช่เครื่องชี้ถูกผิด — แต่คือสนามประลองไหวพริบ',
    nodes: [
      { step: '01', title: 'เข้าใจสนาม', detail: 'รู้ทันกติกา ตัวหลอก และสมการคะแนนทั้งหมด' },
      { step: '02', title: 'วางแผนรับมือ', detail: 'นำตารางฝึกซ้อม 8 สัปดาห์ไปปรับใช้กับเวลาของตัวเอง' },
      { step: '03', title: 'ลงมือทำจริง', detail: 'ฝึกอย่างสม่ำเสมอจนชนะแรงกดดันในวันสอบได้' }
    ],
    revealCuePatterns: ['ไหวพริฟ|วางแพ้น', '8 สับดา', 'ลงมือทำ'],
    callout: 'เมื่อเห็นกลไกทั้งหมดชัดเจน คุณสามารถวางแผนเอาชนะสนามนี้ได้จริง',
    calloutCuePattern: 'ลงมือทำ'
  },
  {
    id: 'th-s60-closing-action',
    kind: 'statement',
    startSec: 1676,
    endSec: 1698.52,
    eyebrow: 'EP 00 · บทสรุปส่งท้าย',
    headline: 'แผนที่สมบูรณ์แบบที่สุด คือแผนที่ถูกนำไปลงมือทำจริง',
    lines: [
      'เลิกมองข้อสอบ IELTS ด้วยความหวาดกลัว — เปลี่ยนเป็นความท้าทายเพื่อพัฒนาตัวเอง',
      'แผนที่สมบูรณ์แบบที่สุด คือแผนที่ถูกนำไปลงมือทำอย่างจริงจัง'
    ],
    lineCuePatterns: ['หวัดกลัว|ถาดท้าย', 'ลงมือทำ'],
    tiles: [
      { label: 'เริ่มลงมือทำ', sub: 'ทำตามแผน 8 สัปดาห์ทีละขั้น', tone: 'sage' },
      { label: 'สำเร็จตามเป้า', sub: 'เปลี่ยนความกลัวเป็นความท้าทาย', tone: 'cream' }
    ],
    tileCuePatterns: ['ลงมือทำ', 'ป่าวไหม|สวัสดี']
  }
];

function main() {
  const trPath = path.join(REPO_ROOT, 'qa-reports', 'transcripts', 'ielts-master-overview-th.full.transcript.json');
  const pilotPath = path.join(REPO_ROOT, 'shared', 'storyboards', 'ielts-master-overview-th.pilot.json');
  const outPath = path.join(REPO_ROOT, 'shared', 'storyboards', 'ielts-master-overview-th.full.json');

  const transcript = loadAsrTranscriptFile(trPath);
  const pilot = JSON.parse(fs.readFileSync(pilotPath, 'utf8'));

  // Reorder th-s07 chronologically so resultOffsetSec (25.9s) fires strictly after all 3 items (4.0s, 13.7s, 19.7s)
  const pilotSlides = pilot.slides.map((s) => {
    if (s.id !== 'th-s07-idp-silom-oct6') return s;
    return {
      ...s,
      items: [
        { badge: 'วันเริ่มเปิดสอบ', value: '6 ต.ค. 2026', note: 'เปิดตัวในไทย', tone: 'cream' },
        { badge: 'รูปแบบใหม่ · IDP สีลม', value: 'Writing on Paper', note: 'IELTS on Computer (ลูกผสม)', tone: 'gold' },
        { badge: 'ค่าสอบเท่าเดิม', value: '8,860 บาท', note: 'เท่ากับรอบคอมพิวเตอร์ปกติ', tone: 'terracotta' }
      ],
      itemOffsetsSec: [4.0, 13.7, 19.7],
      itemCuePatterns: ['ตุลาคม', 'Writing On Paper', 'เท่าเดิม'],
      result: {
        label: 'สายสอบที่รองรับ',
        value: 'Acad & GT',
        explanation: 'ใช้ได้กับ Academic & General Training (ส่วน UKVI ยังสอบคอมพิวเตอร์ทั้งหมด)'
      },
      resultTone: 'sage',
      resultOffsetSec: 25.9,
      resultCuePattern: 'UKV|UKVI'
    };
  });

  const alignedTail = TAIL_SLIDES.map((raw) => alignSlide(raw, transcript));
  const fullSlides = [...pilotSlides, ...alignedTail];

  const fullStoryboard = {
    schemaVersion: 2,
    episodeId: 'ielts-master-overview',
    epNumber: 'EP 00',
    lang: 'th',
    title: 'เจาะลึก IELTS 2026 ฉบับเต็ม: วิดีโอซิงก์เสียงจริง (28 นาที 18 วินาที)',
    targetBadge: 'Band 7.5 → 8.5',
    headerLabel: 'IELTS  /  ภาพรวม  •  TH',
    audioPolicy: 'original_notebooklm_only_zero_music_zero_synthetic_tts',
    clipStartSec: 0,
    clipEndSec: Number(transcript.durationSec.toFixed(3)),
    slides: fullSlides
  };

  const check = validateStoryboard(fullStoryboard, transcript, {
    clipStartSec: 0,
    clipEndSec: fullStoryboard.clipEndSec
  });
  const avgDur = (fullStoryboard.clipEndSec / fullSlides.length).toFixed(1);
  console.log(
    `[TH FULL] slides=${fullSlides.length} avgDur=${avgDur}s ok=${check.ok} guardedCues=${check.guardedCueCount} errors=${check.errors.length} warnings=${check.warnings.length}`
  );
  for (const w of check.warnings) console.log('  WARN:', w);
  if (!check.ok) {
    for (const e of check.errors) console.error('  ERROR:', e);
    process.exit(1);
  }

  fs.writeFileSync(outPath, JSON.stringify(fullStoryboard, null, 2) + '\n', 'utf8');
  console.log(`[TH FULL] Wrote ${outPath}`);
}

main();
