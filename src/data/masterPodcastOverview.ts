export type MasterSceneId =
  | 'evolution'
  | 'sections'
  | 'scoring'
  | 'cat_edit'
  | 'data_insights'
  | 'roadmap';

export interface MasterPodcastTurn {
  speaker: 'MaleHost' | 'FemaleHost';
  sceneId: MasterSceneId;
  startSec: number;
  endSec: number;
  chapter: string;
  keyTakeaway: string;
  text: string;
}

export interface MasterSceneMeta {
  id: MasterSceneId;
  index: number;
  startSec: number;
  endSec: number;
  shortTh: string;
  shortEn: string;
  headlineTh: string;
  headlineEn: string;
  statBadge: string;
}

export const MASTER_OVERVIEW_SCENES: MasterSceneMeta[] = [
  {
    id: 'evolution',
    index: 1,
    startSec: 0,
    endSec: 49,
    shortTh: 'GMAT Focus 2026',
    shortEn: 'Focus 2026 Shift',
    headlineTh: 'ตัด AWA & แกรมมาร์ทิ้ง — สั้นลงเกือบ 1 ชม. เน้นตรรกะธุรกิจจริง',
    headlineEn: 'No AWA or Sentence Correction — 52 mins shorter, pure business logic',
    statBadge: '-52 นาที'
  },
  {
    id: 'sections',
    index: 2,
    startSec: 49,
    endSec: 96,
    shortTh: '3 พาร์ต 64 ข้อ',
    shortEn: '3 Sections • 64 Qs',
    headlineTh: 'Quant 21 • Verbal 23 • Data Insights 20 (พาร์ตละ 45 นาที)',
    headlineEn: 'QR 21 • VR 23 • DI 20 — 45 mins each, choose any of 6 section orders',
    statBadge: '2 ชม. 15 น.'
  },
  {
    id: 'scoring',
    index: 3,
    startSec: 96,
    endSec: 140.4,
    shortTh: 'คะแนน 205–805',
    shortEn: '205–805 Scale',
    headlineTh: 'สเกลลงท้ายเลข 5 เสมอ: 675 ≈ Top 5% และ 705+ ≈ Top 1% โลก',
    headlineEn: 'Ends in 5: 675 ≈ 95th+ %ile (Old 730) • 705+ ≈ Top 1% worldwide',
    statBadge: '675–705+'
  },
  {
    id: 'cat_edit',
    index: 4,
    startSec: 140.4,
    endSec: 187,
    shortTh: 'CAT & แก้ได้ 3 ข้อ',
    shortEn: 'CAT & 3 Edits',
    headlineTh: 'ห้ามปล่อยข้อว่างเด็ดขาด! ใช้ Bookmark + Review & Edit แก้ได้ 3 ข้อ/พาร์ต',
    headlineEn: 'Never leave blanks! Use Bookmark + Review & Edit (up to 3 changes/section)',
    statBadge: 'แก้ได้ 3 ข้อ'
  },
  {
    id: 'data_insights',
    index: 5,
    startSec: 187,
    endSec: 234,
    shortTh: 'Data Insights',
    shortEn: 'Data Insights Edge',
    headlineTh: 'พาร์ต DI มีเครื่องคิดเลขบนจอ (Quant ห้ามใช้) — 5 รูปแบบโจทย์ชี้ขาด 705+',
    headlineEn: 'On-screen calculator in DI (not Quant) — 5 formats decide 705+ scores',
    statBadge: 'Calc ใน DI'
  },
  {
    id: 'roadmap',
    index: 6,
    startSec: 234,
    endSec: 285,
    shortTh: 'แผน 8–12 สัปดาห์',
    shortEn: '8–12 Wk Plan',
    headlineTh: 'สูตร 3 ขั้น: เรียนบทภาพ 10 บท → ฝึกจับเวลา+Error Log → สอบ CAT 4–6 ชุด',
    headlineEn: '3-Step Blueprint: 10 Visual Lessons → Timed Drills + Error Log → 4–6 Mocks',
    statBadge: '8–12 สัปดาห์'
  }
];

export const GMAT_MASTER_OVERVIEW_PODCAST_TH = {
  lessonId: 'master-overview',
  durationSec: 285,
  titleTh: 'EP 00: ภาพรวมข้อสอบ GMAT Focus Edition 2026 (พอดแคสต์ + ภาพเล่าเรื่อง)',
  titleEn: 'EP 00: GMAT Focus Edition 2026 Visual Story Podcast (Thai)',
  subtitleTh:
    'ฟังพอดแคสต์ 2 พิธีกร (Male & Female Voice) พร้อมภาพอินโฟกราฟิกเล่าเรื่องและสคริปต์ซิงค์ตามเวลาจริง แตะที่ฉากหรือประโยคใดก็ได้เพื่อข้ามเสียงไปจุดนั้นทันที',
  subtitleEn:
    'Listen to the 2-host overview (Male & Female Voices) with live-synced visual story scenes and clickable timestamped transcript—tap any scene or turn to jump right there.',
  chapters: MASTER_OVERVIEW_SCENES.map((s) => s.shortTh),
  turns: [
    {
      speaker: 'FemaleHost',
      sceneId: 'evolution',
      startSec: 0,
      endSec: 25,
      chapter: 'GMAT Focus 2026 คืออะไร?',
      keyTakeaway: 'เปิดรายการ: ทำไม GMAT Focus 2026 จึงเปลี่ยนเกมการสอบเข้า MBA ระดับโลก',
      text: 'สวัสดีค่ะทุกคน ยินดีต้อนรับสู่พอดแคสต์สรุปภาพรวมข้อสอบ GMAT Focus Edition ปี 2026 ฉบับภาษาไทยค่ะ วันนี้เราจะมาเล่าตั้งแต่โครงสร้างข้อสอบ ระบบคะแนนใหม่ ไปจนถึงแผนเก็บคะแนนระดับ 675 ถึง 705 บวก ให้ฟังจบในตอนเดียวเลยค่ะ ข้อสอบ GMAT ยุคใหม่นี้ต่างจากรุ่นเก่าตรงไหนบ้างคะ?'
    },
    {
      speaker: 'MaleHost',
      sceneId: 'evolution',
      startSec: 25,
      endSec: 49,
      chapter: 'ตัด AWA และ Sentence Correction ออกแล้ว',
      keyTakeaway: 'ตัด AWA Essay + Sentence Correction ทิ้งทั้งหมด สั้นลงเกือบ 1 ชั่วโมงเต็ม',
      text: 'สวัสดีครับ และสวัสดีผู้ฟังทุกคนครับ ข่าวดีอันดับแรกของ GMAT Focus Edition คือเขาลดความยาวข้อสอบลงเกือบหนึ่งชั่วโมงเต็มครับ ตัดพาร์ตเขียนเรียงความ AWA และตัดแกรมมาร์แบบท่องจำอย่าง Sentence Correction ออกไปทั้งหมดเลย เหลือแค่สามพาร์ตที่โรงเรียนธุรกิจระดับโลกอย่าง Harvard, Wharton หรือ INSEAD ใช้ดูทักษะการตัดสินใจจริงครับ'
    },
    {
      speaker: 'FemaleHost',
      sceneId: 'sections',
      startSec: 49,
      endSec: 61,
      chapter: 'โครงสร้าง 3 พาร์ต เวลา 2 ชม. 15 นาที',
      keyTakeaway: 'เจาะ 3 พาร์ตหลัก: กี่ข้อ กี่นาที และเลือกเรียงลำดับวันสอบจริงยังไง?',
      text: 'ว้าว สั้นลงและตรงจุดขึ้นเยอะเลยนะคะ แล้วสามพาร์ตที่เหลือมีอะไรบ้างคะ แต่ละพาร์ตกี่ข้อ กี่นาที แล้วเราเลือกเรียงลำดับพาร์ตเองได้ด้วยใช่ไหมคะ?'
    },
    {
      speaker: 'MaleHost',
      sceneId: 'sections',
      startSec: 61,
      endSec: 96,
      chapter: 'Quant 21 • Verbal 23 • Data Insights 20',
      keyTakeaway: '64 ข้อรวม 2 ชม. 15 น. (QR 21 / VR 23 / DI 20) เลือกลำดับได้ 6 แบบ + พัก 10 น.',
      text: 'ถูกต้องครับ ทั้งหมดมี 64 ข้อ ใช้เวลาสอบรวม 2 ชั่วโมง 15 นาที แบ่งเป็นพาร์ตละ 45 นาทีเท่ากันเป๊ะครับ พาร์ตแรกคือ Quantitative Reasoning มี 21 ข้อ เน้นเลขและตรรกะ พาร์ตที่สองคือ Verbal Reasoning มี 23 ข้อ เหลือแค่ Critical Reasoning กับ Reading Comprehension และพาร์ตที่สามคือ Data Insights มี 20 ข้อ รวมโจทย์วิเคราะห์ตาราง กราฟ และ Data Sufficiency ครับ ที่ดีมากคือวันสอบจริงเราเลือกได้ทั้งหกแบบว่าจะเริ่มพาร์ตไหนก่อน และมีเวลาพัก 10 นาทีให้หนึ่งครั้งครับ'
    },
    {
      speaker: 'FemaleHost',
      sceneId: 'scoring',
      startSec: 96,
      endSec: 108,
      chapter: 'ระบบคะแนนใหม่ 205–805 และเป้า 675–705+',
      keyTakeaway: 'ไขข้อสงสัย: ทำไมคะแนนระบบใหม่ต้องลงท้ายด้วยเลข 5 (เช่น 675 / 705)?',
      text: 'เรื่องคะแนนก็เปลี่ยนด้วยใช่ไหมคะ เห็นรุ่นพี่สมัยก่อนพูดถึง 700 หรือ 730 แต่ตอนนี้ทำไมลงท้ายด้วยเลขห้า อย่าง 675 หรือ 705 ล่ะคะ?'
    },
    {
      speaker: 'MaleHost',
      sceneId: 'scoring',
      startSec: 108,
      endSec: 140.4,
      chapter: '675 = 95th+ Percentile • 705+ = Top 1%',
      keyTakeaway: '675 ≈ 730 รุ่นเก่า (Top 5%) • เป้า 705+ ให้ตั้ง Q85+ / V84+ / DI82+ น้ำหนักเท่ากัน',
      text: 'จุดนี้คนไทยเข้าใจผิดกันเยอะมากครับ ระบบคะแนนใหม่ของ GMAT Focus อยู่ที่ 205 ถึง 805 และลงท้ายด้วยเลขห้าเสมอ เพื่อไม่ให้สับสนกับระบบเก่าครับ คะแนน 675 ในระบบใหม่เทียบเท่าประมาณ 730 ของรุ่นเก่า หรือระดับท็อปห้าเปอร์เซ็นต์แรกของโลกแล้วครับ ส่วน 705 บวกคือระดับท็อปหนึ่งเปอร์เซ็นต์เลย โดยแต่ละพาร์ตคิดสเกล 60 ถึง 90 และมีน้ำหนักเท่ากันเป๊ะทั้งสามพาร์ตครับ ถ้าอยากแตะ 695 ถึง 705 บวก เป้าหมายในใจคือ Quant ประมาณ 85 ขึ้นไป Verbal 84 ขึ้นไป และ Data Insights 82 ขึ้นไปครับ'
    },
    {
      speaker: 'FemaleHost',
      sceneId: 'cat_edit',
      startSec: 140.4,
      endSec: 151,
      chapter: 'ระบบ CAT และอาวุธลับ Review & Edit',
      keyTakeaway: 'กลไกปรับความยากอัตโนมัติ (CAT) กับฟีเจอร์ย้อนแก้คำตอบทำงานอย่างไร?',
      text: 'แล้วเรื่องระบบข้อสอบปรับความยากอัตโนมัติ หรือ CAT ล่ะคะ เขาบอกว่าห้ามทิ้งข้อว่างเด็ดขาดจริงไหมคะ แล้วฟีเจอร์ที่ให้ย้อนกลับมาแก้คำตอบได้ทำงานยังไงคะ?'
    },
    {
      speaker: 'MaleHost',
      sceneId: 'cat_edit',
      startSec: 151,
      endSec: 187,
      chapter: 'ห้ามปล่อยว่าง! แก้คำตอบได้สูงสุด 3 ข้อต่อพาร์ต',
      keyTakeaway: 'ห้ามปล่อยว่าง (หักแรง!) • ห้ามจมเกิน 2.5 นาที • Bookmark ไว้แก้ได้ 3 ข้อ/พาร์ต',
      text: 'จริงร้อยเปอร์เซ็นต์ครับ กฎเหล็กของ GMAT คือห้ามปล่อยข้อว่างแม้แต่ข้อเดียว เพราะบทลงโทษข้อที่ทำไม่ทันจะหักคะแนนแรงกว่าการเดาผิดหลายเท่าครับ แต่ใน GMAT Focus เขามีฟีเจอร์เด็ดชื่อ Question Review and Edit ครับ ระหว่างทำเราต้องเลือกคำตอบไปก่อนแล้วกดบุ๊กมาร์กข้อที่ไม่มั่นใจไว้ พอทำครบทุกข้อและยังมีเวลาเหลือ เราย้อนกลับมาเปลี่ยนคำตอบได้สูงสุดสามข้อต่อพาร์ตครับ เทคนิคระดับ 705 บวกคืออย่ายอมจมกับข้อยากเกินสองนาทีครึ่ง ให้เลือกคำตอบที่ดีที่สุด บุ๊กมาร์กไว้ แล้วไปต่อเพื่อรักษาจังหวะเวลาครับ'
    },
    {
      speaker: 'FemaleHost',
      sceneId: 'data_insights',
      startSec: 187,
      endSec: 197,
      chapter: 'Data Insights ตัวชี้ขาด และข้อควรระวังเรื่องเครื่องคิดเลข',
      keyTakeaway: 'ทริกเอาชนะพาร์ต Data Insights ที่คนสอบส่วนใหญ่ทำเวลาไม่ทัน',
      text: 'ฟังดูวางแผนเกมเวลาได้สนุกขึ้นมากเลยค่ะ แล้วพาร์ต Data Insights ที่หลายคนบอกว่ายากและเวลาน้อย มีทริกอะไรให้คนไทยเอาชนะพาร์ตนี้ไหมคะ?'
    },
    {
      speaker: 'MaleHost',
      sceneId: 'data_insights',
      startSec: 197,
      endSec: 234,
      chapter: 'DI ใช้เครื่องคิดเลขได้ แต่ Quant ห้ามใช้',
      keyTakeaway: 'DI ใช้เครื่องคิดเลขบนจอได้ • กด Sort ตาราง • เช็กหน่วย K/M • ตัดช้อยส์ AD/BCE',
      text: 'พาร์ต Data Insights คือตัวชี้ขาดคะแนน 705 บวกเลยครับ ข้อดีคือพาร์ตนี้มีเครื่องคิดเลขบนหน้าจอให้กดได้ ซึ่งต่างจากพาร์ต Quant ที่ห้ามใช้เครื่องคิดเลขครับ โจทย์จะมีห้าแบบคือ Data Sufficiency, Multi-Source Reasoning, Table Analysis, Graphics Interpretation และ Two-Part Analysis กับดักยอดฮิตคือคนสอบมักอ่านรายละเอียดทุกคำจนเวลาหมด เทคนิคคือให้ดูปุ่ม Sort ในตารางก่อน เช็กหน่วยพันหรือล้านบนแกนกราฟเสมอ และใช้ตารางตัดช้อยส์ AD กับ BCE ในข้อ Data Sufficiency จะช่วยประหยัดเวลาไปได้เกือบครึ่งครับ'
    },
    {
      speaker: 'FemaleHost',
      sceneId: 'roadmap',
      startSec: 234,
      endSec: 248,
      chapter: 'แผนเตรียมสอบ 3 ขั้นใน 8–12 สัปดาห์',
      keyTakeaway: 'ถ้าเริ่มต้นเตรียมสอบวันนี้ วางแผน 8–12 สัปดาห์ยังไงให้แตะ 675–705+?',
      text: 'ชัดเจนมากเลยค่ะ ก่อนจบตอนนี้ ถ้าคนฟังกำลังเริ่มต้นเตรียมสอบวันนี้ ควรวางแผนเรียนและฝึกยังไงใน 8 ถึง 12 สัปดาห์ เพื่อให้คะแนนพุ่งถึง 675 ถึง 705 บวกได้จริงคะ?'
    },
    {
      speaker: 'MaleHost',
      sceneId: 'roadmap',
      startSec: 248,
      endSec: 285,
      chapter: 'Learn → Practice + Error Log → Mock CAT',
      keyTakeaway: '1. เก็บ 10 บทเรียนภาพ → 2. จับเวลา + Error Log → 3. สอบ CAT 4–6 ชุด + ฟังทบทวน',
      text: 'จำสูตรง่ายๆ แค่สามขั้นครับ ขั้นที่หนึ่งคือ เรียนให้เข้าใจแก่นและภาพจำก่อน อย่าเพิ่งตะลุยทำโจทย์มั่วๆ ให้เก็บทั้งสิบบทเรียนในแอปนี้ให้แม่นทางลัดและกับดักก่อน ขั้นที่สองคือ ฝึกโจทย์แบบจับเวลาและจดสมุดข้อผิด หรือ Error Log ทุกครั้งที่พลาด เพื่ออุดรอยรั่วซ้ำซาก และขั้นที่สามคือ สอบจำลองแบบ CAT เต็มเวลาอย่างน้อยสี่ถึงหกชุด พร้อมเปิดฟังพอดแคสต์สรุปในแอปนี้ทบทวนระหว่างเดินทางครับ ทำตามสามขั้นนี้สม่ำเสมอ เป้าหมาย 675 ถึง 705 บวกอยู่ในมือแน่นอนครับ ลุยบทเรียนแรกกันได้เลย!'
    }
  ] as MasterPodcastTurn[]
};
