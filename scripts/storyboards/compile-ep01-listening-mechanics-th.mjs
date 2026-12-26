#!/usr/bin/env node
/**
 * Curated, narration-aligned full Thai storyboard compiler for EP 01 TH:
 * IELTS Listening Parts 1 & 2 — กลไกการฟัง กับดักเปลี่ยนคำตอบ และโปรโตคอล 30 วินาที (28m 30s).
 *
 * 65 bespoke curated Thai slides (every slide strictly 15–30s, avg ~26.3s,
 * exact timestamp alignment to real NotebookLM Thai audio, strict post-pause Drill A/B/C reveals,
 * zero static headline/statement spoilers, natural authentic Thai copy, Unicode → arrows, zero emojis).
 */

import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { compileEpisodeStoryboard } from './storyboard-compiler-lib.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '../..');

const RAW_SLIDES = [
  // ── 0..336s: จิตวิทยา Band 6.0 vs 8.5, Parts 1-2 = 50% และอัปเดต 2026 ──────
  {
    id: 'ep01-th-s01-fluent-stuck-at-6',
    startSec: 0,
    kind: 'hero',
    eyebrow: 'EP 01 · IELTS LISTENING PARTS 1 & 2 (ภาษาไทย)',
    headline: 'ฟังสำเนียง British / Australian ออกทุกคำ — แต่คะแนนออกมายังติด Band 6.0?',
    badge: 'Listening P1–P2',
    subline: 'เข้าใจทุกประโยคไม่ได้แปลว่าจะได้ Band 8.5 โดยอัตโนมัติ ถ้ายังไม่รู้กลไกของข้อสอบ',
    metrics: [
      { label: 'ทักษะหู', value: 'ฟังออกครบ', note: 'เข้าใจทั้งสำเนียง UK, AU และ US' },
      { label: 'ผลสอบจริง', value: 'Band 6.0', note: 'คะแนนตกแบบไม่รู้ตัวหลังออกจากห้องสอบ' },
      { label: 'ช่องว่าง', value: 'ห่าง 2.5 แบนด์', note: 'ความต่างระหว่าง Band 6.0 กับ Band 8.5+' }
    ],
    revealOffsetsSec: [5.0, 15.0, 22.0]
  },
  {
    id: 'ep01-th-s02-psychology-not-just-ears',
    startSec: 28,
    kind: 'statement',
    eyebrow: 'ความจริงของข้อสอบการฟัง',
    headline: 'IELTS Listening ไม่ได้วัดแค่ “หู” แต่วัดจิตวิทยาและความนิ่งภายใต้แรงกดดัน',
    lines: [
      'ข้อสอบไม่ได้ทดสอบเพียงการฟังภาษาอังกฤษให้รู้เรื่อง',
      'แต่ถูกออกแบบให้เป็นบททดสอบจิตวิทยาและความรอบคอบ',
      'ความนิ่งและวินัยในเสี้ยววินาทีคือตัวตัดสินคะแนนจริง'
    ],
    lineOffsetsSec: [6.0, 14.0, 22.0]
  },
  {
    id: 'ep01-th-s03-hidden-traps-unnoticed',
    startSec: 56,
    kind: 'diagram',
    eyebrow: 'ทำไมคะแนนจึงหลุดแบบไม่รู้ตัว',
    headline: 'สามสาเหตุหลักที่ทำให้คนฟังเก่งเสียคะแนนฟรีในห้องสอบ',
    nodes: [
      { step: '1', title: 'หลงกลตัวหลอก', detail: 'รีบจดคำตอบแรกก่อนผู้พูดเปลี่ยนใจ' },
      { step: '2', title: 'หลุดโฟกัส', detail: 'พะวงข้อที่พลาดจนเสียจังหวะข้อถัดไป' },
      { step: '3', title: 'สะกด/ไวยากรณ์พลาด', detail: 'ตกตัว -s หรือพิมพ์เกินโควตาคำที่กำหนด' }
    ],
    revealOffsetsSec: [3.0, 11.0, 19.0]
  },
  {
    id: 'ep01-th-s04-solid-foundation-need',
    startSec: 84,
    kind: 'statement',
    eyebrow: 'สร้างรากฐานก่อนลงสนาม',
    headline: 'ถ้าฐาน Parts 1–2 แน่น โอกาสพุ่งสู่ Band 8+ จะเปิดกว้างทันที',
    lines: [
      'ก่อนลงลึกเทคนิค ต้องเข้าใจกติกาและโครงสร้างสนามสอบจริง',
      'คะแนนครึ่งหนึ่งของข้อสอบทั้งชุดซ่อนอยู่ในสองพาร์ตแรก',
      'เตรียมวางแผนเก็บแต้มแบบไม่ปล่อยหลุดแม้แต่ข้อเดียว'
    ],
    lineOffsetsSec: [3.0, 12.0, 21.0]
  },
  {
    id: 'ep01-th-s05-parts12-fifty-percent',
    startSec: 112,
    kind: 'math_board',
    eyebrow: 'กติกาสนามสอบปี 2026',
    headline: 'Part 1 + Part 2 รวม 20 จาก 40 ข้อ = ครึ่งหนึ่งของคะแนนฟังทั้งหมด',
    prompt: 'สัดส่วนคะแนนที่ง่ายที่สุดแต่ตัดสินเพดาน Band Score ทั้งหมด',
    items: [
      { badge: 'Part 1 + Part 2', value: '20 ข้อ', note: 'ครึ่งแรกของข้อสอบฟังทั้งหมด 40 ข้อ', tone: 'gold' },
      { badge: 'สัดส่วนคะแนน', value: '50%', note: 'เก็บฐานแน่นก่อนเจอ Part 3–4 ที่ยากกว่า', tone: 'cream' }
    ],
    itemOffsetsSec: [7.0, 16.0],
    result: {
      label: 'โครงสร้างเนื้อหา',
      value: 'ชีวิตประจำวัน',
      explanation: 'เป็นช่วงที่เก็บคะแนนเต็มได้ง่ายที่สุดในข้อสอบทั้ง 4 พาร์ต'
    },
    resultTone: 'sage',
    resultOffsetSec: 23.0
  },
  {
    id: 'ep01-th-s06-part1-vs-part2-format',
    startSec: 140,
    kind: 'comparison',
    eyebrow: 'รูปแบบเสียงในสองพาร์ตแรก',
    headline: 'Part 1 บทสนทนา 2 คนในชีวิตประจำวัน · Part 2 พูดคนเดียวให้ข้อมูลสถานที่',
    leftTitle: 'Part 1 (บทสนทนา 2 คน)',
    rightTitle: 'Part 2 (พูดเดี่ยว 1 คน)',
    rows: [
      { label: 'สถานการณ์', left: 'จองโรงแรม · เช่ารถ · สมัครสมาชิก', right: 'แนะนำสถานที่ · แผนผังสวนสาธารณะ' },
      { label: 'ระดับความยาก', left: 'เนื้อหาคุ้นเคย เก็บคะแนนง่ายที่สุด', right: 'โฟกัสทิศทาง แผนที่ และข้อมูลบริการ' }
    ],
    revealOffsetsSec: [4.0, 15.0]
  },
  {
    id: 'ep01-th-s07-band8-mindset-18-20',
    startSec: 168,
    kind: 'math_board',
    eyebrow: 'MINDSET ของคนได้ BAND 8+',
    headline: 'ห้ามต่อรองเด็ดขาด — ตั้งเป้าเก็บ 18–20 เต็ม 20 ใน Parts 1–2',
    prompt: 'กันพื้นที่เผื่อความยากของ Part 3 และ Part 4 ไว้ล่วงหน้า',
    items: [
      { badge: 'เป้าหมาย P1–P2', value: '18–20 / 20', note: 'เก็บแทบเต็มเพื่อสร้างเบาะกันชนคะแนน', tone: 'sage' },
      { badge: 'วินัย', value: 'ห้ามต่อรอง', note: 'พลาดง่ายในครึ่งแรก = ปิดประตู Band 8+', tone: 'terracotta' }
    ],
    itemOffsetsSec: [5.0, 14.0],
    result: {
      label: 'ทำไมต้องสูงขนาดนี้?',
      value: 'กันชน Part 3–4',
      explanation: 'Part 3–4 เป็นเนื้อหาวิชาการและเร็วกว่ามาก ต้องตุนแต้มตั้งแต่ต้น'
    },
    resultTone: 'sage',
    resultOffsetSec: 22.0
  },
  {
    id: 'ep01-th-s08-approximate-raw-to-band',
    startSec: 196,
    kind: 'comparison',
    eyebrow: 'เกณฑ์แปลงคะแนนดิบ (โดยประมาณ)',
    headline: 'คะแนนดิบ ~35–36 / 40 สำหรับ Band 8+ เป็นค่าเฉลี่ยโดยประมาณ',
    leftTitle: 'ความเข้าใจคลาดเคลื่อน',
    rightTitle: 'ข้อเท็จจริงจาก IELTS ทางการ',
    rows: [
      { label: 'ตารางแปลงคะแนน', left: 'คิดว่าเป็นตัวเลขตายตัวทุกชุดสอบ', right: 'เป็นค่าเฉลี่ยโดยประมาณ ยืดหยุ่นตามความยาก' },
      { label: 'กลยุทธ์ที่ปลอดภัย', left: 'หวังพึ่งเส้นยาแดงพอดีเป๊ะ', right: 'เก็บ Parts 1–2 ให้ได้ 18–20 ข้อไว้ก่อน' }
    ],
    revealOffsetsSec: [4.0, 16.0]
  },
  {
    id: 'ep01-th-s09-2026-idp-thailand-update',
    startSec: 224,
    kind: 'statement',
    eyebrow: 'อัปเดตสนามสอบไทยปี 2026',
    headline: 'สนามสอบไทยยุค 2026 เน้นสอบบนคอมพิวเตอร์ — พร้อมทางเลือกเขียนลงกระดาษ',
    lines: [
      'สนามสอบไทยปี 2026 ใช้รูปแบบสอบบนคอมพิวเตอร์เป็นแกนหลัก',
      'IDP ไทยเพิ่มทางเลือกทำพาร์ตเขียนลงกระดาษ (แบบผสมผสาน)',
      'แต่พาร์ต Listening และ Reading ยังคงสอบผ่านหน้าจอคอมพิวเตอร์ทั้งหมด'
    ],
    lineOffsetsSec: [4.0, 14.0, 22.0]
  },
  {
    id: 'ep01-th-s10-computer-single-play',
    startSec: 252,
    kind: 'diagram',
    eyebrow: 'กติกาเหล็กพาร์ต LISTENING บนคอมพิวเตอร์',
    headline: 'เปิดเสียงแค่ “รอบเดียว” ไม่มีรีเพลย์ — พลาดแล้วหลุดทันที',
    nodes: [
      { step: '1', title: 'หน้าจอคอมพิวเตอร์', detail: 'ฟังผ่านหูฟังพร้อมอ่านโจทย์บนจอพร้อมกัน' },
      { step: '2', title: 'เล่นรอบเดียว', detail: 'เสียงออดิโอเปิดเพียง 1 ครั้งตลอดการสอบ' },
      { step: '3', title: 'ห้ามค้างคา', detail: 'พลาดแล้วต้องปล่อยผ่านเพื่อรักษาข้อถัดไป' }
    ],
    revealOffsetsSec: [4.0, 13.0, 21.0]
  },
  {
    id: 'ep01-th-s11-no-10min-transfer-multitask',
    startSec: 280,
    kind: 'comparison',
    eyebrow: 'ความต่างสำคัญของระบบคอมพิวเตอร์',
    headline: 'ไม่มีเวลา 10 นาทีคัดลอกคำตอบแล้ว — ต้องฟัง อ่าน และพิมพ์สดพร้อมกัน',
    leftTitle: 'สอบกระดาษแบบเดิม',
    rightTitle: 'สอบบนคอมพิวเตอร์ (ปัจจุบัน)',
    rows: [
      { label: 'เวลาท้ายคาบ', left: 'มี 10 นาทีลอกลงกระดาษคำตอบ', right: 'ไม่มี 10 นาทีแล้ว — เหลือเวลาตรวจแค่ 2 นาที' },
      { label: 'ทักษะที่ใช้', left: 'จดใส่กระดาษแล้วค่อยลอกทีหลัง', right: 'Multitasking: หูฟัง · ตาอ่าน · มือพิมพ์สด' }
    ],
    revealOffsetsSec: [3.0, 14.0]
  },
  {
    id: 'ep01-th-s12-gold-coins-and-mousetraps',
    startSec: 308,
    kind: 'statement',
    eyebrow: 'ภาพจำของ PARTS 1 & 2',
    headline: 'เหมือนเหรียญทองวางเกลื่อนพื้น — แต่มีกับดักหนูวางประกบทุกก้าว',
    lines: [
      'เวลาตรวจทานตอนท้ายมีเพียง 2 นาทีสั้น ๆ เท่านั้น',
      'Parts 1–2 ดูเหมือนง่ายจนคนสอบประมาทและเดินก้มเก็บสบาย ๆ',
      'แต่คนออกข้อสอบวางกับดักหนูประกบข้างเหรียญทองไว้ทุกข้อ'
    ],
    lineOffsetsSec: [3.0, 11.0, 20.0]
  },

  // ── 336..728s: 4 โครงสร้างหลัก (30s Recon · Distractors · Spelling · Maps) ─
  {
    id: 'ep01-th-s13-protocol-30s-intro',
    startSec: 336,
    kind: 'hero',
    eyebrow: 'โครงสร้างที่ 1 · PROTOCOL 30 วินาที',
    headline: 'วิธีหลบกับดักหนูทุกจุดเริ่มต้นตั้งแต่ 30 วินาทีก่อนเสียงจะดัง',
    badge: '30-Sec Recon',
    subline: 'ช่วงเตรียมตัว 30 วินาทีก่อนเริ่มแต่ละพาร์ต ห้ามนั่งรอเฉย ๆ เด็ดขาด',
    metrics: [
      { label: 'ขั้นที่ 1', value: 'เช็กโควตาคำ', note: 'ดูคำสั่ง ONE WORD / NUMBER ทันที' },
      { label: 'ขั้นที่ 2', value: 'เดาชนิดคำ', note: 'คาดการณ์ไวยากรณ์ล่วงหน้าก่อนฟัง' },
      { label: 'ขั้นที่ 3', value: 'ล็อกคีย์เวิร์ด', note: 'ปักหมุดคำนำทางแบบ GPS บนหน้าจอ' }
    ],
    revealOffsetsSec: [6.0, 14.0, 22.0]
  },
  {
    id: 'ep01-th-s14-30s-three-steps-action',
    startSec: 364,
    kind: 'roadmap',
    eyebrow: 'ลงมือทำจริงใน 30 วินาทีทอง',
    headline: 'ห้ามนั่งรอเงียบ ๆ — ไล่ครบ 3 ขั้นตอนก่อนเสียงออดิโอเริ่ม',
    milestones: [
      { phase: 'STEP 1', title: 'เช็กโควตาคำ', detail: 'ขีดเส้นใต้ข้อจำกัดจำนวนคำและตัวเลขทุกชุด' },
      { phase: 'STEP 2', title: 'เดาชนิดคำตอบ', detail: 'วิเคราะห์บริบทว่าเป็นนาม พหูพจน์ หรือตัวเลข' },
      { phase: 'STEP 3', title: 'ล็อกคำนำทาง', detail: 'จับคำสำคัญไว้ติดตามตำแหน่งเสียงแบบเรียลไทม์' }
    ],
    revealOffsetsSec: [4.0, 14.0, 22.0]
  },
  {
    id: 'ep01-th-s15-predict-grammar-and-keywords',
    startSec: 392,
    kind: 'statement',
    eyebrow: 'ทำไม 30 วินาทีจึงดูเหมือนน้อยเกินไป',
    headline: 'อย่าพยายามอ่านทุกตัวอักษร — ให้ใช้สายตาสแกนเหมือนเรดาร์',
    lines: [
      '30 วินาทีสั้นมาก ถ้าอ่านละเอียดทุกคำจะดูโจทย์ไม่ทันแน่นอน',
      'เดาโครงสร้างคำตอบไว้ในหัวล่วงหน้าก่อนได้ยินเสียงพูด',
      'เลือกโฟกัสเฉพาะคีย์เวิร์ดที่เปลี่ยนรูปไม่ได้เท่านั้น'
    ],
    lineOffsetsSec: [3.0, 12.0, 21.0]
  },
  {
    id: 'ep01-th-s16-radar-scan-unparaphrasable',
    startSec: 420,
    kind: 'comparison',
    eyebrow: 'หลักการสแกนแบบเรดาร์',
    headline: 'คีย์เวิร์ดที่ดีที่สุดคือคำที่คนออกข้อสอบ “เปลี่ยนคำพูดแทนไม่ได้”',
    leftTitle: 'อ่านแบบผิด (อ่านทุกคำ)',
    rightTitle: 'สแกนแบบเรดาร์ (Band 8.5)',
    rows: [
      { label: 'ความเร็ว', left: 'อ่านไม่จบ 10 ข้อ เสียงก็ดังขึ้นแล้ว', right: 'กวาดสายตาเฉพาะจุดยึดหลักทันใน 30 วิ' },
      { label: 'คำที่เลือก', left: 'จำคำทั่วไปที่มักถูก Paraphrase', right: 'ล็อกคำที่เปลี่ยนคำพ้องความหมายไม่ได้' }
    ],
    revealOffsetsSec: [3.0, 16.0]
  },
  {
    id: 'ep01-th-s17-gps-anchors-recovery',
    startSec: 448,
    kind: 'diagram',
    eyebrow: 'GPS นำทางในห้องสอบ',
    headline: 'ชื่อเฉพาะ · ชื่อเมือง · เวลาชัดเจน = GPS พาคุณกลับมาเข้าเลนได้เสมอ',
    nodes: [
      { step: '1', title: 'ชื่อเฉพาะ & เมือง', detail: 'ชื่อคน สถานที่ และตัวเลขที่เปลี่ยนไม่ได้' },
      { step: '2', title: 'ล็อกหมุด GPS', detail: 'รู้ตำแหน่งเสียงพูดตลอดเวลาแบบไม่หลง' },
      { step: '3', title: 'ดึงสติกลับทันที', detail: 'แม้หลุดไป 1 ข้อก็กระโดดจับข้อถัดไปได้' }
    ],
    revealOffsetsSec: [3.0, 11.0, 20.0]
  },
  {
    id: 'ep01-th-s18-structure2-distractor-immunity',
    startSec: 476,
    kind: 'statement',
    eyebrow: 'โครงสร้างที่ 2 · ภูมิคุ้มกันกับดักเปลี่ยนคำตอบ',
    headline: 'คนออกข้อสอบรู้ว่าเรารอฟังคีย์เวิร์ด — จึงวาง “ทางเบี่ยงหลอก” ไว้เสมอ',
    lines: [
      'แค่มี GPS อย่างเดียวไม่พอ เพราะเสียงพูดมักโยนคำตอบผิดมาก่อน',
      'คนออกข้อสอบตั้งใจหลอกให้ผู้สอบรีบพิมพ์คำแรกแล้วปิดหู',
      'ต้องรู้จัก 4 รูปแบบทางเบี่ยงที่โผล่ซ้ำบ่อยที่สุดใน IELTS'
    ],
    lineOffsetsSec: [4.0, 12.0, 21.0]
  },
  {
    id: 'ep01-th-s19-four-distractor-patterns',
    startSec: 504,
    kind: 'roadmap',
    eyebrow: '4 รูปแบบกับดักเปลี่ยนคำตอบยอดฮิต',
    headline: 'จับทาง 4 มุกคลาสสิกที่ทำให้คนสอบเลี้ยวผิดซอยทั้งที่มี GPS',
    milestones: [
      { phase: 'แบบ 1', title: 'เปลี่ยนใจกะทันหัน', detail: 'ผู้พูดแก้ข้อมูลที่เพิ่งพูดไปในประโยคถัดมา' },
      { phase: 'แบบ 2', title: 'เห็นต่างกันตอนแรก', detail: 'สองคนถกเถียงก่อนตกลงเลือกคำตอบสุดท้าย' },
      { phase: 'แบบ 3', title: 'เทียบอดีตกับปัจจุบัน', detail: 'เคยทำแบบเก่า (used to) แต่ตอนนี้เปลี่ยนแล้ว' },
      { phase: 'แบบ 4', title: 'วางข้อยกเว้นทีหลัง', detail: 'ให้ข้อมูลหลักก่อนแล้วค่อยยกเว้นในตอนท้าย' }
    ],
    revealOffsetsSec: [3.0, 9.0, 15.0, 21.0]
  },
  {
    id: 'ep01-th-s20-never-stop-listening-pivots',
    startSec: 532,
    kind: 'diagram',
    eyebrow: 'วัคซีนป้องกันทางเบี่ยง',
    headline: 'กฎเหล็ก: ห้ามหยุดฟังทันทีที่ได้ยินคำตอบแรก — เงี่ยหูรอ “Pivot Words”',
    nodes: [
      { step: '1', title: 'อย่ารีบปักใจ', detail: 'ได้ยินคำแรกให้ฟังต่อจนจบความคิดเสมอ' },
      { step: '2', title: 'จับคำจุดหมุน', detail: 'Pivot Words คือสัญญาณไฟเลี้ยวเปลี่ยนทิศ' },
      { step: '3', title: 'อัปเดตทันที', detail: 'ลบคำหลอกทิ้งแล้วพิมพ์คำตอบจริงหลังคำหมุน' }
    ],
    revealOffsetsSec: [4.0, 13.0, 21.0]
  },
  {
    id: 'ep01-th-s21-five-pivot-words',
    startSec: 560,
    kind: 'worked_example',
    eyebrow: '5 สัญญาณเตือนภัยเปลี่ยนคำตอบ',
    headline: 'ได้ยินคำเหล่านี้เมื่อไหร่ เตรียมลบคำตอบแรกทิ้งได้เลย',
    prompt: 'คำจุดหมุน (Pivot Words) ที่พบบ่อยที่สุดใน Part 1 และ Part 2:',
    statement: '"Actually... / Sorry... / Wait... / Originally... / Instead..."',
    highlightWords: ['Actually', 'Sorry', 'Wait', 'Originally', 'Instead'],
    highlightOffsetSec: 2.0,
    steps: [
      'คำเหล่านี้ส่งสัญญาณว่าข้อมูลก่อนหน้ากำลังถูกแก้หรือยกเลิก',
      'คำตอบที่ได้คะแนนจริงมักตามมาหลังคำจุดหมุนเสมอ'
    ],
    stepOffsetsSec: [8.0, 16.0],
    answerReveal: 'ฟังทะลุคำจุดหมุน = รอดกับดักเปลี่ยนคำตอบเกือบ 100%',
    answerOffsetSec: 22.0
  },
  {
    id: 'ep01-th-s22-structure3-brutal-spelling',
    startSec: 588,
    kind: 'math_board',
    eyebrow: 'โครงสร้างที่ 3 · สะกดคำและตัวเลขแบบโหดร้าย',
    headline: 'พิมพ์ผิดแค่ 1 ตัวอักษร หรือตกตัว -s ท้ายคำ = 0 คะแนนทันที',
    prompt: 'IELTS Listening ไม่มีคะแนนความพยายามหรือคะแนนครึ่งข้อ',
    items: [
      { badge: 'ผิด 1 ตัวอักษร', value: '0 แต้ม', note: 'สะกดคลาดเคลื่อนเพียงตัวเดียวถือว่าผิดทั้งหมด', tone: 'terracotta' },
      { badge: 'ลืมเติม -s', value: '0 แต้ม', note: 'คำนามพหูพจน์ที่ขาด -s ไม่ได้คะแนนเลย', tone: 'terracotta' }
    ],
    itemOffsetsSec: [5.0, 14.0],
    result: {
      label: 'มาตรฐานการตรวจ',
      value: 'ถูก 100% หรือ 0',
      explanation: 'ความแม่นยำในการสะกดและตัวเลขสำคัญเท่ากับการฟังออก'
    },
    resultTone: 'terracotta',
    resultOffsetSec: 22.0
  },
  {
    id: 'ep01-th-s23-double-letters-and-dates',
    startSec: 616,
    kind: 'comparison',
    eyebrow: 'จุดพลาดยอดฮิตด้านตัวอักษรและวันที่',
    headline: 'ระวังเสียง Double · คู่เสียงคล้าย G/J, A/E · และรูปแบบวันที่มาตรฐาน',
    leftTitle: 'จุดที่คนไทยสับสนบ่อย',
    rightTitle: 'วิธีรับมือให้แม่นยำ',
    rows: [
      { label: 'ตัวอักษร', left: 'Double (เช่น double L) · G กับ J · A กับ E', right: 'ฝึกแยกเสียงพยัญชนะ-สระทีละตัวให้ขาด' },
      { label: 'วันที่', left: 'เขียนปนกันจนสับสนหรือเกินโควตาคำ', right: 'พิมพ์สั้นชัด เช่น 14 July (ประหยัดคำ)' }
    ],
    revealOffsetsSec: [4.0, 15.0]
  },
  {
    id: 'ep01-th-s24-structure4-map-strategy-intro',
    startSec: 644,
    kind: 'statement',
    eyebrow: 'โครงสร้างที่ 4 · กลยุทธ์พิชิตแผนที่ (PART 2)',
    headline: 'ข้อสอบแผนที่ทำให้คนสอบหลงทิศง่ายที่สุด — ต้องคุมเกมด้วย 4 ขั้นตอน',
    lines: [
      'เอกลักษณ์ของ Part 2: โจทย์แผนที่และแผนผังอาคารที่ไม่ใช่การเติมคำ',
      'คนจำนวนมากแพ้ทางเพราะฟังไม่ทันและหลงทิศซ้าย-ขวาอย่างรวดเร็ว',
      'กุญแจสำคัญคือการจัดระบบสายตาและมือตั้งแต่ก่อนเสียงจะเริ่ม'
    ],
    lineOffsetsSec: [4.0, 13.0, 21.0]
  },
  {
    id: 'ep01-th-s25-map-you-are-here-cursor',
    startSec: 672,
    kind: 'roadmap',
    eyebrow: '4 ขั้นตอนพิชิตแผนที่บนหน้าจอคอมพิวเตอร์',
    headline: 'หา “You are here” → สแกนอาคารที่มีชื่อ → ลากเมาส์ตามเสียงพูด',
    milestones: [
      { phase: 'ขั้น 1', title: 'จุดสตาร์ต', detail: 'หาคำว่า "You are here" หรือทางเข้าหลักก่อน' },
      { phase: 'ขั้น 2', title: 'สแกนจุดอ้างอิง', detail: 'จดจำอาคารหรือจุดที่มีชื่อกำกับไว้แล้ว' },
      { phase: 'ขั้น 3', title: 'ลากเคอร์เซอร์เมาส์', detail: 'อย่าใช้แค่สายตา — ลากเมาส์เดินตามเสียงพูดจริง' }
    ],
    revealOffsetsSec: [2.0, 9.0, 18.0]
  },
  {
    id: 'ep01-th-s26-spatial-prepositions-to-cases',
    startSec: 700,
    kind: 'diagram',
    eyebrow: 'คำบอกตำแหน่ง → ตัวอย่างจริงในห้องสอบ',
    headline: 'แม่นยำคำบอกทิศทาง (opposite / next to / bend) แล้วไปดูเคสจริง',
    nodes: [
      { step: '1', title: 'คำบอกทิศทาง', detail: 'แม่น opposite · next to · far side · bend' },
      { step: '2', title: 'แรงกดดันจริง', detail: 'ในห้องสอบเวลาจำกัด ตัดสินกันในเสี้ยววินาที' },
      { step: '3', title: '3 เคสเปรียบเทียบ', detail: 'เทียบวิธีคิด Band 6.0 vs. Band 8.5 ทีละเคส' }
    ],
    revealOffsetsSec: [3.0, 13.0, 21.0]
  },

  // ── 728..1036s: 3 เคสจริง Band 6.0 vs Band 8.5 (Kayak · Map · Spelling) ───
  {
    id: 'ep01-th-s27-case1-kayak-prompt',
    startSec: 728,
    kind: 'statement',
    eyebrow: 'เคสตัวอย่างที่ 1 · ร้านเช่าเรือคายัค (PART 1)',
    headline: 'โจทย์ช่องว่างอุปกรณ์ที่แถมให้: "Life jacket and ___" (ONE WORD)',
    lines: [
      'เปรียบเทียบชัด ๆ ระหว่างผู้สอบ Band 6.0 กับ Band 8.5 ในสถานการณ์จริง',
      'สถานการณ์: โทรจองเช่าเรือคายัคพร้อมอุปกรณ์ความปลอดภัย',
      'โจทย์ให้เติมแค่ 1 คำต่อท้าย "Life jacket and ___"'
    ],
    lineOffsetsSec: [3.0, 13.0, 21.0]
  },
  {
    id: 'ep01-th-s28-case1-kayak-audio-trap',
    startSec: 756,
    kind: 'worked_example',
    eyebrow: 'ฟังเสียงออดิโอเคสเช่าเรือคายัค',
    headline: '"We USED TO lend waterproof cameras... so now we include a pair of PADDLES"',
    prompt: 'เสียงพูดจริงจากข้อสอบจำลอง:',
    statement: '"We used to lend out waterproof cameras too, though too many got lost last summer, so now we just include a pair of paddles."',
    highlightWords: ['used to', 'a pair of', 'paddles'],
    highlightOffsetSec: 5.0,
    steps: [
      'มือใหม่ได้ยิน "cameras" ปุ๊บ รีบพิมพ์ทันทีโดยไม่ทันจับคำว่า "used to"',
      'ส่วนบางคนฟังออกว่า "paddles" แต่ดันลืมเติม -s ท้ายคำ!'
    ],
    stepOffsetsSec: [14.0, 22.0],
    answerReveal: 'หลุมพรางซ้อนสองชั้น: อดีต (used to) + พหูพจน์ (-s)',
    answerOffsetSec: 25.0
  },
  {
    id: 'ep01-th-s29-case1-band6-double-fail',
    startSec: 784,
    kind: 'comparison',
    eyebrow: 'เคสที่ 1 · ทำไม BAND 6.0 ถึงตกม้าตาย',
    headline: 'หลงกล “cameras” หรือพิมพ์ “paddle” ขาด -s = สูญคะแนนทั้งคู่',
    leftTitle: 'พลาดชั้นที่ 1 (หลงกับดัก)',
    rightTitle: 'พลาดชั้นที่ 2 (ตก -s ตอนจบ)',
    rows: [
      { label: 'คำตอบที่พิมพ์', left: 'cameras (พลาดคำว่า used to)', right: 'paddle (ไม่มีตัว s ต่อท้าย)' },
      { label: 'ผลคะแนน', left: '0 คะแนน — ปัจจุบันไม่ให้ยืมแล้ว', right: '0 คะแนน — ตกม้าตายตอนจบ' }
    ],
    revealOffsetsSec: [4.0, 15.0]
  },
  {
    id: 'ep01-th-s30-case1-band85-mastery',
    startSec: 812,
    kind: 'worked_example',
    eyebrow: 'เคสที่ 1 · วิธีคิดระดับ BAND 8.5',
    headline: 'หูจับ “used to” → ตัดกล้องทิ้งทันที · ได้ยิน “a pair of” → ล็อกพหูพจน์ -s',
    prompt: 'กระบวนการคิดสองจังหวะของผู้สอบระดับ 8.5:',
    statement: 'ตัด "cameras" ทิ้งหลังได้ยิน "used to" แล้วฟังต่อจนเจอสัญญาณพหูพจน์ "a pair of" → พิมพ์ "paddles"',
    highlightWords: ['used to', 'a pair of', 'paddles'],
    highlightOffsetSec: 3.0,
    steps: [
      'นิ่งพอจะรู้ว่า "used to" คืออดีต ตอนนี้ไม่รวมกล้องแล้ว',
      'ได้ยิน "a pair of" สมองสั่งเติม -s อัตโนมัติทันที → "paddles"'
    ],
    stepOffsetsSec: [6.0, 15.0],
    answerReveal: 'คำตอบเต็มคะแนน: paddles (ครบทั้งความหมายและไวยากรณ์)',
    answerOffsetSec: 22.0
  },
  {
    id: 'ep01-th-s31-case2-park-map-setup',
    startSec: 840,
    kind: 'roadmap',
    eyebrow: 'เคสตัวอย่างที่ 2 · แผนที่สวนสาธารณะ (PART 2)',
    headline: 'เริ่มประตูทิศใต้ → เดินขึ้นเหนือผ่านจุดขายตั๋วซ้ายมือ → เจอสระน้ำตรงหน้า',
    milestones: [
      { phase: 'จุดเริ่ม', title: 'ประตูทิศใต้', detail: 'วางเคอร์เซอร์เมาส์ที่ทางเข้าด้านล่างของแผนที่' },
      { phase: 'เดินผ่าน', title: 'จุดขายตั๋ว (ซ้าย)', detail: 'เดินขึ้นเหนือผ่านห้องจำหน่ายตั๋วทางซ้ายมือ' },
      { phase: 'ทางแยก', title: 'สระน้ำตรงหน้า', detail: 'มีทางแยกไปทิศตะวันตก (จุด B) กับอ้อมอีกฝั่ง' }
    ],
    revealOffsetsSec: [4.0, 12.0, 20.0]
  },
  {
    id: 'ep01-th-s32-case2-park-audio-pivot',
    startSec: 868,
    kind: 'worked_example',
    eyebrow: 'เคสที่ 2 · กับดักทิศทางในแผนที่',
    headline: '"DON’T take the western track... INSTEAD, circle around the FAR SIDE of the pond"',
    prompt: 'เสียงนำเที่ยวในข้อสอบแผนที่:',
    statement: '"Don’t take the western track — that’s staff access only. Instead, circle around the far side of the pond; that’s where our new picnic pavilion overlooks the water."',
    highlightWords: ['Don’t take', 'Instead', 'far side'],
    highlightOffsetSec: 3.0,
    steps: [
      'ได้ยิน "western track" หลายคนสติหลุดรีบตอบจุด B ทันที',
      'คำจุดหมุน "Don’t take" + "Instead" สั่งให้ตัดทางตะวันตกทิ้ง'
    ],
    stepOffsetsSec: [12.0, 20.0],
    answerReveal: 'ลากเมาส์อ้อมไปฝั่งตรงข้ามสระน้ำ (far side) = จุดศาลาปิกนิก',
    answerOffsetSec: 24.0
  },
  {
    id: 'ep01-th-s33-case2-cursor-saves-score',
    startSec: 896,
    kind: 'comparison',
    eyebrow: 'เคสที่ 2 · ใช้สายตาเปล่า vs. ลากเมาส์ตามเสียง',
    headline: 'จับคำว่า “Don’t take” + “Instead” แล้วลากเมาส์อ้อมฝั่งไกลของสระ',
    leftTitle: 'หลุดโฟกัส (Band 6.0)',
    rightTitle: 'คุมเส้นทางด้วยเมาส์ (Band 8.5)',
    rows: [
      { label: 'ปฏิกิริยา', left: 'ได้ยิน western track แล้วลนลานเลือกทันที', right: 'หยุดตามคำสั่ง Don’t take แล้วเปลี่ยนทางตาม Instead' },
      { label: 'ผลลัพธ์', left: 'หลงทิศและพลาดข้อถัดไปเป็นโดมิโน', right: 'ลากเคอร์เซอร์ถึง far side ตรงจุดเป๊ะ' }
    ],
    revealOffsetsSec: [4.0, 15.0]
  },
  {
    id: 'ep01-th-s34-case3-graeme-mcalister-trap',
    startSec: 924,
    kind: 'worked_example',
    eyebrow: 'เคสตัวอย่างที่ 3 · สะกดนามสกุลและรหัสไปรษณีย์',
    headline: 'สะกดชื่อ “G-R-A-E-M-E” จนจบ — แล้วเพิ่งบอกว่า “ขอโทษ นั่นชื่อต้น นามสกุลคือ McAlister!”',
    prompt: 'โจทย์ถาม Surname (นามสกุล) และ Postcode (รหัสไปรษณีย์):',
    statement: '"G-R-A-E-M-E — oh sorry, that’s my first name! Surname is M-C-A-L-I-S-T-E-R. Postcode BH14 8QJ."',
    highlightWords: ['sorry', 'M-C-A-L-I-S-T-E-R', 'BH14 8QJ'],
    highlightOffsetSec: 5.0,
    steps: [
      'คนออกข้อสอบจงใจเล่นสงครามจิตวิทยาให้พิมพ์ชื่อต้นจนเสร็จก่อนหักมุม',
      'ต่อด้วยรหัสไปรษณีย์ที่มีเสียงคล้ายกันมากอย่าง B/P และ 8/A'
    ],
    stepOffsetsSec: [12.0, 20.0],
    answerReveal: 'คำตอบจริง: McAlister + BH14 8QJ',
    answerOffsetSec: 24.0
  },
  {
    id: 'ep01-th-s35-case3-psychological-fakeout',
    startSec: 952,
    kind: 'statement',
    eyebrow: 'สงครามจิตวิทยาใน PART 1',
    headline: 'จงใจปล่อยให้พิมพ์ชื่อแรกจนจบเพื่อป่วนสมาธิ — ห้ามหงุดหงิดเด็ดขาด',
    lines: [
      'ให้สะกด G-R-A-E-M-E จนเสร็จแล้วค่อยหักมุมว่า "นั่นชื่อแรกของฉัน"',
      'เป้าหมายของข้อสอบคือทำให้คนสอบเสียจังหวะและพิมพ์นามสกุลไม่ทัน',
      'คนได้ Band 8.5 จะไม่โวยวายในใจ — แค่ปล่อยผ่านแล้วพิมพ์คำจริงทันที'
    ],
    lineOffsetsSec: [5.0, 14.0, 22.0]
  },
  {
    id: 'ep01-th-s36-case3-calm-band85-and-bh14',
    startSec: 980,
    kind: 'comparison',
    eyebrow: 'ความนิ่งระดับ BAND 8.5',
    headline: 'ปล่อยผ่านคำหลอกแบบนิ่ง ๆ + แยกเสียง B/P และเลข 8 กับตัว A ให้ขาด',
    leftTitle: 'เสียจังหวะ (Band 6.0)',
    rightTitle: 'นิ่งและแม่นยำ (Band 8.5)',
    rows: [
      { label: 'เมื่อถูกหลอก', left: 'ตกใจลนลานจนฟัง M-C-A-L-I-S-T-E-R ไม่ทัน', right: 'ปล่อยชื่อแรกทิ้งอย่างใจเย็น รอสะกดนามสกุล' },
      { label: 'รหัสไปรษณีย์', left: 'สับสนเสียง B กับ P หรือเลข 8 กับตัว A', right: 'พิมพ์ BH14 8QJ ถูกต้องทุกตัวอักษร' }
    ],
    revealOffsetsSec: [4.0, 15.0]
  },
  {
    id: 'ep01-th-s37-transition-thai-l1-blindspots',
    startSec: 1008,
    kind: 'statement',
    eyebrow: 'เจาะลึกจุดอ่อนเฉพาะทางของคนไทย',
    headline: 'ทำไมคนไทยที่ฟังภาษาอังกฤษเก่งจึงมักพลาดจุดเดิมซ้ำ ๆ ในห้องสอบ?',
    lines: [
      'ไม่ใช่เพราะตั้งใจไม่พอ แต่เกิดจากโครงสร้างภาษาแม่ (L1 Interference)',
      'หูของคนไทยถูกฝึกให้กรองเสียงบางชนิดทิ้งโดยอัตโนมัติ',
      'มาดูกลไกทางภาษาศาสตร์ของ “ภาษาคำโดด” ที่ส่งผลตรงต่อ IELTS'
    ],
    lineOffsetsSec: [4.0, 12.0, 21.0]
  },

  // ── 1036..1267s: จุดอ่อนคนไทย (ภาษาคำโดด -s · -teen/-ty · พยากรณ์ไวยากรณ์) ─
  {
    id: 'ep01-th-s38-thai-isolating-language',
    startSec: 1036,
    kind: 'comparison',
    eyebrow: 'ภาษาศาสตร์ · ทำไมคนไทยตกตัว -S บ่อย',
    headline: 'ภาษาไทยเป็น “ภาษาคำโดด” — ไม่ผันรูปคำนามหรือเติมตัวอักษรท้ายคำ',
    leftTitle: 'ภาษาไทย (ภาษาคำโดด)',
    rightTitle: 'ภาษาอังกฤษ (ผันรูปท้ายคำ)',
    rows: [
      { label: 'พหูพจน์', left: '“หมาหลายตัว” — คำว่าหมายังรูปเดิม', right: '“dogs / paddles” — ต้องเติม -s ท้ายคำ' },
      { label: 'ตัวบอกจำนวน', left: 'ใช้คำขยายปริมาณอย่าง “หลาย / พวก” แทน', right: 'ความหมายพหูพจน์ซ่อนอยู่ตรงเสียงท้ายคำ' }
    ],
    revealOffsetsSec: [4.0, 16.0]
  },
  {
    id: 'ep01-th-s39-brain-filters-s-as-noise',
    startSec: 1064,
    kind: 'diagram',
    eyebrow: 'ทำไมหูจึงไม่ได้ยินเสียง -S',
    headline: 'สมองคนไทยโปรแกรมให้มองเสียงลม “สสส” ท้ายคำเป็นแค่ Background Noise',
    nodes: [
      { step: '1', title: 'คำเดิมไม่เปลี่ยนรูป', detail: 'คุ้นชินกับคำบอกปริมาณแทนการเปลี่ยนท้ายคำ' },
      { step: '2', title: 'สมองกรองทิ้ง', detail: 'ตัดเสียง -s ท้ายคำเหมือนเสียงลมรบกวน' },
      { step: '3', title: 'ผลในห้องสอบ', detail: 'พิมพ์คำนามเอกพจน์แล้วเสียคะแนนเต็มข้อ' }
    ],
    revealOffsetsSec: [3.0, 12.0, 21.0]
  },
  {
    id: 'ep01-th-s40-l1-no-ending-system',
    startSec: 1092,
    kind: 'statement',
    eyebrow: 'ผลกระทบจากภาษาแม่',
    headline: 'เพราะภาษาแม่ไม่มีเสียงท้ายคำเปลี่ยนความหมาย หูจึงปิดรับโดยอัตโนมัติ',
    lines: [
      'ไม่ใช่เรื่องหูไม่ดี แต่สมองตีความว่าเสียงท้ายคำไม่มีความหมาย',
      'นี่คือเหตุผลที่คนฟังเก่งยังคงตก -s และ -ed ซ้ำแล้วซ้ำเล่า',
      'และยังมีกับดักคู่เสียงตัวเลขที่ปราบเซียนคนไทยอีกหนึ่งชุด'
    ],
    lineOffsetsSec: [3.0, 12.0, 21.0]
  },
  {
    id: 'ep01-th-s41-teen-vs-ty-stress-trap',
    startSec: 1120,
    kind: 'comparison',
    eyebrow: 'กับดักปราบเซียน · -TEEN VS. -TY',
    headline: '15 (fif-TEEN) vs. 50 (FIF-ty) — อย่าฟังแค่เสียงท้าย ให้ฟัง “จุดเน้นพยางค์”',
    leftTitle: 'กลุ่ม -teen (13–19)',
    rightTitle: 'กลุ่ม -ty (30–90)',
    rows: [
      { label: 'ตำแหน่งเน้นเสียง', left: 'เน้นหนักพยางค์หลัง (fif-TEEN)', right: 'เน้นหนักพยางค์หน้า (FIF-ty)' },
      { label: 'ความยาวเสียง', left: 'พยางค์ท้ายลากยาวและชัดกว่า', right: 'พยางค์ท้ายสั้นและเบาลงอย่างรวดเร็ว' }
    ],
    revealOffsetsSec: [4.0, 15.0]
  },
  {
    id: 'ep01-th-s42-dont-rely-on-ears-alone',
    startSec: 1148,
    kind: 'statement',
    eyebrow: 'ทางแก้แบบเหนือชั้น',
    headline: 'เมื่อหูอาจถูกหลอกได้ในห้องสอบ — เราไม่ได้แก้ปัญหาด้วย “หู” อย่างเดียว',
    lines: [
      'ภายใต้ความตึงเครียด เสียงลมท้ายคำและตัวเลขคล้ายกันหลุดได้ง่ายมาก',
      'การฝึกฟังอย่างเดียวไม่พอที่จะกันพลาด 100% ในวันสอบจริง',
      'ทางออกระดับ Band 8.5 คือการใช้ “ไวยากรณ์พยากรณ์ล่วงหน้า”'
    ],
    lineOffsetsSec: [4.0, 13.0, 21.0]
  },
  {
    id: 'ep01-th-s43-grammar-prediction-available-for',
    startSec: 1176,
    kind: 'worked_example',
    eyebrow: 'กุญแจสำคัญ · พยากรณ์ด้วยไวยากรณ์ล่วงหน้า',
    headline: 'เห็นคำว่า "available for ___" โดยไม่มี a / an = รู้ล่วงหน้าว่าต้องเติม -s!',
    prompt: 'ตัวอย่างการวิเคราะห์โจทย์ในช่วง 30 วินาทีแรกก่อนเสียงมา:',
    statement: 'โจทย์เขียนว่า "available for ___" (ไม่มี article a หรือ an อยู่ด้านหน้าช่องว่าง)',
    highlightWords: ['available for', 'ไม่มี article a หรือ an'],
    highlightOffsetSec: 14.0,
    steps: [
      'เมื่อหูอาจพึ่งพาได้ไม่ครบ 100% ให้ใช้หลักไวยากรณ์ช่วยล็อกคำตอบ',
      'ไม่มี a/an นำหน้า → เตรียมใจรอคำนามพหูพจน์ (-s) หรือคำนามนับไม่ได้'
    ],
    stepOffsetsSec: [15.0, 22.0],
    answerReveal: '99% เป็นคำนามพหูพจน์ (-s) หรือคำนามนับไม่ได้!',
    answerOffsetSec: 25.0
  },
  {
    id: 'ep01-th-s44-grammar-covers-ear-blindspot',
    startSec: 1204,
    kind: 'diagram',
    eyebrow: 'ปิดจุดอ่อนด้วยโครงสร้างประโยค',
    headline: 'ใช้ความรู้เรื่อง Article & โครงสร้างประโยคอุดรอยรั่วตอนหูฟังไม่ชัด',
    nodes: [
      { step: '1', title: 'ไม่มี a / an', detail: 'ตัดคำนามเอกพจน์นับได้ทิ้งทันที' },
      { step: '2', title: 'ล็อก 99%', detail: 'ต้องเป็นคำนามพหูพจน์ (-s) หรือนามนับไม่ได้' },
      { step: '3', title: 'เซฟคะแนนจริง', detail: 'ช่วยเติม -s ถูกแม้เสียงพูดกลืนท้ายคำ' }
    ],
    revealOffsetsSec: [3.0, 11.0, 20.0]
  },
  {
    id: 'ep01-th-s45-drills-intro-realtime',
    startSec: 1232,
    kind: 'hero',
    eyebrow: 'สนามซ้อมจริง · ลองคิดตามแบบเรียลไทม์',
    headline: 'นำทฤษฎีทั้งหมดมาทดสอบความไวสมองใน 3 โจทย์จำลองห้องสอบจริง',
    badge: '3 โจทย์ฝึกคิด',
    subline: 'สมมติว่าผู้คุมสอบกำลังกดเปิดออดิโอ — ลองตอบในใจให้ทันก่อนฟังเฉลย',
    metrics: [
      { label: 'โจทย์ A', value: 'โควตาคำ & สัญลักษณ์', note: 'ทดสอบ ONE WORD AND/OR A NUMBER' },
      { label: 'โจทย์ B', value: 'กับดักเปลี่ยนคำตอบ', note: 'จับ Pivot Words ในโจทย์ที่จอดรถ' },
      { label: 'โจทย์ C', value: 'พยากรณ์ไวยากรณ์', note: 'จับคำนามพหูพจน์ก่อนเสียงจะมา' }
    ],
    revealOffsetsSec: [5.0, 14.0, 23.0]
  },

  // ── 1267..1441s: 3 โจทย์ฝึกคิดตาม (STRICT POST-PAUSE REVEALS) ──────────────
  {
    id: 'ep01-th-s46-drill-a-prompt',
    startSec: 1262,
    kind: 'statement',
    eyebrow: 'โจทย์ A · ลองคิดตามก่อนเฉลย',
    headline: 'เงื่อนไข: ONE WORD AND/OR A NUMBER — ฟังแล้วจะพิมพ์ลงช่องว่าอะไร?',
    lines: [
      'เสียงพูด: "The workshop starts on the 23rd of October..."',
      '"...and costs 45 pounds." (หน้าช่องค่าธรรมเนียมมีสัญลักษณ์ £ อยู่แล้ว)',
      'ลองคิดในใจก่อน: ช่องวันที่และช่องค่าธรรมเนียมควรพิมพ์อย่างไร?'
    ],
    lineOffsetsSec: [6.0, 16.0, 24.0]
  },
  {
    id: 'ep01-th-s47-drill-a-reveal',
    startSec: 1292,
    kind: 'worked_example',
    eyebrow: 'เฉลยโจทย์ A · กฎสัญลักษณ์ซ้ำและโควตาคำ',
    headline: 'ได้ยิน “45 pounds” แล้วพิมพ์ £45 ซ้ำ = คะแนนหายวับทันที!',
    prompt: 'ตรวจสอบคำตอบที่ถูกต้องสำหรับทั้งสองช่องภายใต้เงื่อนไข ONE WORD AND/OR A NUMBER:',
    statement: 'ช่องวันที่พิมพ์เพียง "23 October" และช่องค่าธรรมเนียมพิมพ์แค่ตัวเลข "45" เท่านั้น',
    highlightWords: ['23 October', '45'],
    highlightOffsetSec: 17.5,
    steps: [
      'ได้ยินครบสองหูแต่พิมพ์เกินหรือใส่สัญลักษณ์ซ้ำ = 0 คะแนน',
      'หน้าช่องมีเครื่องหมาย £ อยู่แล้ว ห้ามพิมพ์ £ หรือ pounds ซ้ำเด็ดขาด'
    ],
    stepOffsetsSec: [18.0, 24.0],
    answerReveal: 'เฉลยเต็มคะแนน: 23 October และ 45 (ห้ามพิมพ์ £ ซ้ำ!)',
    answerOffsetSec: 26.5
  },
  {
    id: 'ep01-th-s48-drill-a-zero-symbol-rule',
    startSec: 1322,
    kind: 'comparison',
    eyebrow: 'กฎเหล็กโจทย์ A → เตรียมเข้าโจทย์ B',
    headline: 'หน้าช่องมีสัญลักษณ์ £ / $ / % อยู่แล้ว ห้ามพิมพ์ซ้ำลงไปเด็ดขาด',
    leftTitle: 'พิมพ์ซ้ำ (0 คะแนนทันที)',
    rightTitle: 'พิมพ์ถูกต้อง (เต็มคะแนน)',
    rows: [
      { label: 'ช่องค่าธรรมเนียม', left: '£ 45 pounds / £45 (ซ้ำสัญลักษณ์)', right: '45 (ตัวเลขล้วนสอดคล้องหน้าช่อง)' },
      { label: 'ด่านถัดไป', left: 'พลาดจากความรีบไม่ดูรอบช่องว่าง', right: 'โจทย์ B: ทดสอบภูมิคุ้มกันทางเบี่ยง' }
    ],
    revealOffsetsSec: [2.0, 11.0]
  },
  {
    id: 'ep01-th-s49-drill-b-parking-prompt-reveal',
    startSec: 1342,
    kind: 'worked_example',
    eyebrow: 'โจทย์ B · ลองคิดตามก่อนเฉลย',
    headline: 'โจทย์ถาม: Recommended parking area — ฟังเสียงแล้วเลือกที่จอดรถไหน?',
    prompt: '"Visitors normally try the North lot first, which is right by the gate, except it’s closed for resurfacing all month, so head around to the riverfront garage instead."',
    statement: 'จับคำจุดหมุนให้ทันก่อนตัดสินใจเลือกที่จอดรถที่แนะนำจริง',
    highlightWords: ['normally', 'except', 'instead'],
    highlightOffsetSec: 19.5,
    steps: [
      'North lot คือกับดักสุดคลาสสิกที่วางไว้หลังคำว่า "normally"',
      'คำว่า "except" และ "instead" พลิกคำตอบไปยังที่จอดรถจริงทันที'
    ],
    stepOffsetsSec: [20.0, 23.0],
    answerReveal: 'เฉลยโจทย์ B: Riverfront Garage (ไม่ใช่ North Lot!)',
    answerOffsetSec: 23.8
  },
  {
    id: 'ep01-th-s50-drill-b-pivot-debrief',
    startSec: 1369,
    kind: 'diagram',
    eyebrow: 'ถอดรหัสโจทย์ B · สัญญาณพลิกคำตอบ',
    headline: '“Normally” (ปกติ) → “Except” (ยกเว้นว่า) → ตัดคำตอบแรกทิ้งทันที',
    nodes: [
      { step: '1', title: 'Normally', detail: 'สัญญาณเตือนว่า North lot มักเป็นตัวหลอก' },
      { step: '2', title: 'Except / Instead', detail: 'Pivot Words สั่งยกเลิกคำตอบแรกทันที' },
      { step: '3', title: 'คำตอบจริง', detail: 'Riverfront Garage คือจุดที่เปิดใช้งานจริง' }
    ],
    revealOffsetsSec: [2.5, 8.5, 14.0]
  },
  {
    id: 'ep01-th-s51-drill-c-prompt',
    startSec: 1388,
    kind: 'statement',
    eyebrow: 'โจทย์ C · ลองคิดตามก่อนเฉลย',
    headline: 'โจทย์บนหน้าจอ: "Volunteers must bring strong ___" — คำตอบควรเป็นรูปไหน?',
    lines: [
      'ทดสอบเทคนิคพยากรณ์ไวยากรณ์ล่วงหน้าก่อนเสียงจะมา',
      'สังเกตโครงสร้างหน้าช่องว่าง: "Volunteers must bring strong ___"',
      'ลองคิดในใจก่อน: คำนามในช่องว่างควรเป็นเอกพจน์หรือพหูพจน์?'
    ],
    lineOffsetsSec: [2.0, 9.0, 18.0]
  },
  {
    id: 'ep01-th-s52-drill-c-reveal-boots',
    startSec: 1418,
    kind: 'worked_example',
    eyebrow: 'เฉลยโจทย์ C · ไวยากรณ์ช่วยเซฟคะแนน',
    headline: 'หน้าคำว่า “strong” ไม่มี a / an → เฉลยต้องเป็นพหูพจน์ “boots” เติม -s!',
    prompt: 'เหตุผลเชิงโครงสร้างที่ล็อกคำตอบได้แม้หูจะถูกกลบด้วยเสียงรบกวน:',
    statement: 'โครงสร้าง "bring strong ___" ไม่มี article a/an → ต้องเติมคำนามพหูพจน์ "boots" (มี -s)',
    highlightWords: ['ไม่มี article a/an', 'boots'],
    highlightOffsetSec: 2.0,
    steps: [
      'หน้าคำคุณศัพท์ "strong" ไม่มี a หรือ an กำกับอยู่เลย',
      'การฝึกวิเคราะห์โครงสร้างล่วงหน้าช่วยเซฟคะแนนในวินาทีที่หูฟังพลาด'
    ],
    stepOffsetsSec: [4.0, 11.0],
    answerReveal: 'เฉลยเต็มคะแนน: boots (ไวยากรณ์ล็อกตัว -s แม่นยำ)',
    answerOffsetSec: 16.0
  },

  // ── 1441..1710.13s: 2 นาทีทองนักสืบ 4 ข้อ, สรุปจบ & มุมมองฝากคิด ───────────
  {
    id: 'ep01-th-s53-golden-2min-intro',
    startSec: 1441,
    kind: 'math_board',
    eyebrow: '2 นาทีทองคำก่อนระบบปิด (COMPUTER)',
    headline: 'จบครบ 40 ข้อแล้ว เหลือเวลาชี้เป็นชี้ตายอีก 2 นาทีเพื่อรักษา Band 8+',
    prompt: 'บริหาร 120 วินาทีสุดท้ายในระบบคอมพิวเตอร์ให้เฉียบขาด',
    items: [
      { badge: 'เวลาที่เหลือ', value: '2 นาที', note: 'ก่อนระบบคอมพิวเตอร์ล็อกหน้าจออัตโนมัติ', tone: 'gold' },
      { badge: 'บทบาทของคุณ', value: 'นักสืบ 4 ข้อ', note: 'ห้ามนั่งเสียดายข้อที่พลาด — รีบสแกนทันที', tone: 'sage' }
    ],
    itemOffsetsSec: [6.0, 18.0],
    result: {
      label: 'เป้าหมาย 2 นาที',
      value: 'กู้คะแนนหล่น',
      explanation: 'ตรวจเช็กลิสต์ 4 ข้ออย่างเป็นระบบเพื่อปิดช่องโหว่ทั้งหมด'
    },
    resultTone: 'sage',
    resultOffsetSec: 23.0
  },
  {
    id: 'ep01-th-s54-2min-checklist-1-2',
    startSec: 1471,
    kind: 'comparison',
    eyebrow: 'เช็กลิสต์นักสืบ 2 นาที · ข้อ 1 & ข้อ 2',
    headline: 'สวมวิญญาณนักสืบ: 1) เช็กโควตาคำทุกข้อ · 2) เช็กไวยากรณ์และตัว -s',
    leftTitle: 'ข้อ 1 · Word Limit',
    rightTitle: 'ข้อ 2 · Grammar Fit',
    rows: [
      { label: 'สิ่งที่ต้องสแกน', left: 'เช็กว่าไม่ได้เผลอพิมพ์เกิน 1 หรือ 2 คำ', right: 'อ่านทวนประโยคเช็กการเติม -s และรูปกริยา' },
      { label: 'ผลลัพธ์', left: 'ป้องกันการถูกตัด 0 จากโควตาคำ', right: 'กู้คะแนนจากคำนามพหูพจน์ที่ตกหล่น' }
    ],
    revealOffsetsSec: [12.0, 25.0]
  },
  {
    id: 'ep01-th-s55-2min-checklist-3-hotspots-1',
    startSec: 1501,
    kind: 'worked_example',
    eyebrow: 'เช็กลิสต์นักสืบ 2 นาที · ข้อ 3 SPELLING HOTSPOTS',
    headline: 'คำศัพท์คลาสสิกที่คนสอบสะกดผิดบ่อยสุดภายใต้แรงกดดัน',
    prompt: 'จับตาตัวอักษรซ้ำและตัวที่ชอบตกหล่น:',
    statement: 'accommodation (ดับเบิล c + ดับเบิล m) · environment (อย่าลืมตัว n ตรงกลาง!)',
    highlightWords: ['cc', 'mm', 'environment'],
    highlightOffsetSec: 18.0,
    steps: [
      'accommodation ต้องมีทั้ง cc และ mm ครบคู่ (พลาดกันบ่อยมาก)',
      'environment ห้ามลืมตัว n ตรงกลางเด็ดขาด'
    ],
    stepOffsetsSec: [20.0, 28.0],
    answerReveal: 'ตรวจคำศัพท์เสี่ยงสูงทีละตัวอักษรใน 2 นาทีสุดท้าย',
    answerOffsetSec: 28.5
  },
  {
    id: 'ep01-th-s56-spelling-hotspots-2',
    startSec: 1531,
    kind: 'comparison',
    eyebrow: 'คำศัพท์สะกดผิดบ่อยชุดที่ 2',
    headline: 'government · library · February · Wednesday · questionnaire',
    leftTitle: 'กลุ่มที่ชอบตกตัวอักษร',
    rightTitle: 'กลุ่มที่ชอบสลับตำแหน่ง',
    rows: [
      { label: 'ตัวอย่าง 1', left: 'environment · government (ตกตัว n)', right: 'Wednesday (สลับ d กับ n/e บ่อย)' },
      { label: 'ตัวอย่าง 2', left: 'library · February (ตกตัว r)', right: 'questionnaire (nn ต้องครบคู่)' }
    ],
    revealOffsetsSec: [4.0, 16.0]
  },
  {
    id: 'ep01-th-s57-spelling-hotspots-3-to-rule4',
    startSec: 1560,
    kind: 'roadmap',
    eyebrow: 'ชุดสุดท้าย + เช็กลิสต์ข้อ 4',
    headline: 'committee · maintenance · separate — และ “ห้ามปล่อยช่องว่างเด็ดขาด!”',
    milestones: [
      { phase: 'คำเสี่ยง', title: 'committee / maintenance', detail: 'เช็กตัวซ้ำ mm-tt-ee และ separate (a-r-a)' },
      { phase: 'ข้อ 4', title: 'ห้ามเว้นว่าง', detail: 'ทุกช่องบนหน้าจอต้องมีคำตอบครบ 40 ข้อ' },
      { phase: 'กติกา', title: 'Zero Negative Marking', detail: 'ตอบผิดไม่หักคะแนนติดลบ เดามีสิทธิ์ได้แต้ม' }
    ],
    revealOffsetsSec: [1.5, 16.0, 24.0]
  },
  {
    id: 'ep01-th-s58-zero-negative-marking',
    startSec: 1586,
    kind: 'statement',
    eyebrow: 'กฎทองข้อสุดท้าย · ZERO NEGATIVE MARKING',
    headline: 'ตอบผิดไม่ติดลบ — ถ้าฟังไม่ทันจริง ๆ ให้เดาอย่างมีหลักการลงไปเสมอ',
    lines: [
      'ระบบให้คะแนน IELTS ไม่มีนโยบายหักคะแนนติดลบ (Zero Negative Marking)',
      'หากฟังไม่ทันจริง ๆ ให้ใช้บริบทและไวยากรณ์เดาคำที่น่าจะเป็นที่สุด',
      'อย่าทิ้งช่องว่างให้เสียโอกาส — บริหาร 2 นาทีสุดท้ายอย่างผู้เชี่ยวชาญ'
    ],
    lineOffsetsSec: [2.0, 8.0, 16.0]
  },
  {
    id: 'ep01-th-s59-full-episode-recap',
    startSec: 1610,
    kind: 'diagram',
    eyebrow: 'สรุปครบทุกกลไก · EP 01 LISTENING P1–P2',
    headline: '4 โครงสร้าง + แก้จุดอ่อนภาษาแม่ + 2 นาทีนักสืบ = แยก 6.0 ออกจาก 8.5+',
    nodes: [
      { step: '1', title: '4 โครงสร้างหลัก', detail: '30s Recon · Distractors · Spelling · Maps' },
      { step: '2', title: 'อุดรอยรั่ว L1', detail: 'ใช้ไวยากรณ์พยากรณ์ปิดจุดอ่อนเสียง -s' },
      { step: '3', title: '2 นาทีสุดท้าย', detail: 'เช็กโควตา ไวยากรณ์ คำสะกด และห้ามเว้นว่าง' }
    ],
    revealOffsetsSec: [5.0, 14.0, 21.0]
  },
  {
    id: 'ep01-th-s60-reading-and-predicting-insight',
    startSec: 1640,
    kind: 'statement',
    eyebrow: 'มุมมองฝากคิดต่อยอด',
    headline: 'แท้จริงแล้ว IELTS Listening คือทักษะ “Reading & Predicting” ล่วงหน้า',
    lines: [
      'ข้อสอบการฟังไม่ได้วัดเพียงความสามารถในการรับเสียงที่ลอยเข้ามา',
      'แต่หัวใจคือการอ่านโจทย์และวิเคราะห์โครงสร้างคำถามไว้ก่อนเสียงดัง',
      'ยิ่งพยากรณ์ล่วงหน้าแม่นเท่าไหร่ หูยิ่งจับคำตอบได้เฉียบคมขึ้น'
    ],
    lineOffsetsSec: [4.0, 11.0, 17.0]
  },
  {
    id: 'ep01-th-s60b-daily-listening-upgrade',
    startSec: 1662,
    kind: 'comparison',
    eyebrow: 'เปลี่ยนวิธีฝึกฟังในชีวิตประจำวัน',
    headline: 'นำนิสัย “อ่านและคาดการณ์ล่วงหน้า” ไปใช้กับการรับสื่ออังกฤษทุกวัน',
    leftTitle: 'ฟังแบบตั้งรับ (Passive)',
    rightTitle: 'ฟังแบบคาดการณ์ (Active)',
    rows: [
      { label: 'นิสัยการฟัง', left: 'รอฟังเสียงลอยเข้าหูทีละคำ', right: 'ตั้งคำถามและคาดเดาโครงสร้างก่อนฟัง' },
      { label: 'ผลในห้องสอบ', left: 'สะดุดเมื่อเจอสำเนียงเร็วหรือทางเบี่ยง', right: 'จับใจความและรายละเอียดได้แม้ความเร็วสูง' }
    ],
    revealOffsetsSec: [3.0, 11.0]
  },
  {
    id: 'ep01-th-s61-closing-band-85',
    startSec: 1682,
    kind: 'hero',
    eyebrow: 'EP 01 ครบถ้วน · พร้อมเดินเข้าห้องสอบอย่างมั่นใจ',
    headline: 'พกเทคนิคและกลยุทธ์จิตวิทยานี้ไปพิชิต Band 7.5–8.5+ ในปี 2026',
    badge: 'ถัดไป: EP 02 P3–P4',
    subline: 'ฝึกโปรโตคอล 30 วินาที จับ Pivot Words และตรวจ 2 นาทีสุดท้ายจนเป็นนิสัย',
    metrics: [
      { label: 'เป้าหมาย P1–2', value: '18–20 / 20', note: 'สร้างฐานแน่น 50% ของข้อสอบฟังทั้งหมด' },
      { label: 'อาวุธลับ', value: '30s + ไวยากรณ์', note: 'สแกนเรดาร์และดัก -s ล่วงหน้า' },
      { label: 'ปิดเกม', value: '2 นาทีนักสืบ', note: 'โควตา · ไวยากรณ์ · สะกด · ห้ามเว้นว่าง' }
    ],
    revealOffsetsSec: [4.0, 12.0, 20.0]
  }
];

compileEpisodeStoryboard({
  episodeId: 'ielts-listening-mechanics',
  epNumber: 1,
  lang: 'th',
  title: 'IELTS Listening Parts 1 & 2: กลไกการฟัง กับดักเปลี่ยนคำตอบ และโปรโตคอล 30 วินาที',
  targetBadge: 'Band 8.0+',
  headerLabel: 'EP 01 · LISTENING P1–P2 (TH)',
  transcriptPath: path.join(REPO_ROOT, 'qa-reports/transcripts/ielts-listening-mechanics-th.full.transcript.json'),
  outPath: path.join(REPO_ROOT, 'shared/storyboards/ielts-listening-mechanics-th.full.json'),
  rawSlides: RAW_SLIDES
});
