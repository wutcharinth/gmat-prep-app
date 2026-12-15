export type MasterSceneId =
  | 'evolution'
  | 'quant_tricks'
  | 'scoring'
  | 'cat_edit'
  | 'verbal_tricks'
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
  visualBulletsTh: string[];
}

export const MASTER_OVERVIEW_SCENES: MasterSceneMeta[] = [
  {
    id: 'evolution',
    index: 1,
    startSec: 0,
    endSec: 135,
    shortTh: 'ภาพรวมสอบ',
    shortEn: 'Mindset Shift',
    headlineTh: 'เปลี่ยน Mindset จากการคิดเลขถึกทนสู่ Executive Decision Making',
    headlineEn: 'From Brute Force Calculation to Executive Decision Making',
    statBadge: '24 นาที • 675–705+',
    visualBulletsTh: [
      'สเกลคะแนนใหม่ 205 ถึง 805 มุ่งเป้าหมาย 675 ถึง 705 ขึ้นไป',
      'ไม่ใช่การจำสูตรเป็นร้อยหน้าหรือแข่งคิดเลขเร็ว',
      'Roadmap 8 ถึง 12 สัปดาห์ในการสร้างโมเดลความคิดแบบผู้บริหาร'
    ]
  },
  {
    id: 'quant_tricks',
    index: 2,
    startSec: 135,
    endSec: 490,
    shortTh: 'กลยุทธ์เลข',
    shortEn: 'Quant 21 Qs',
    headlineTh: 'ถอดรหัส Quant 21 ข้อ: แว่นเอกซเรย์ตัวเลขและสูตรลัดตัวประกอบ',
    headlineEn: 'Quantitative Reasoning: Prime Factorization & Unit Digit Cyclicity',
    statBadge: 'Quant 21 ข้อ',
    visualBulletsTh: [
      'Prime Factorization เปรียบเหมือนการมองลึกถึง DNA ตัวเลข (72 = 2³ × 3²)',
      'สูตรจำนวนตัวประกอบทั้งหมด นำเลขชี้กำลังบวก 1 แล้วคูณกัน (180 → 18 ตัว)',
      'วัฏจักรหลักหน่วย Unit Digit Cyclicity วนซ้ำไม่เกินรอบละ 4'
    ]
  },
  {
    id: 'scoring',
    index: 3,
    startSec: 490,
    endSec: 690,
    shortTh: 'กับดักพีชคณิต',
    shortEn: 'Algebra Traps',
    headlineTh: 'ดักจับหลุมพรางสมการ อสมการ และโยโย่เอฟเฟกต์ของเปอร์เซ็นต์',
    headlineEn: 'Algebra Pitfalls: Square Roots, Fractions & Successive Percentages',
    statBadge: 'กับดักยอดฮิต',
    visualBulletsTh: [
      'รากที่สองของ x² เท่ากับค่าสัมบูรณ์ |x| เสมอ (ไม่ใช่แค่ x)',
      'ถ้า x² < x ค่า x ต้องอยู่ในโซนเศษส่วน 0 < x < 1 เท่านั้น',
      'เปอร์เซ็นต์ห้ามบวกลบตรงๆ: +20% แล้ว -20% = 1.2 × 0.8 = 0.96 (เหลือ 96)'
    ]
  },
  {
    id: 'cat_edit',
    index: 4,
    startSec: 690,
    endSec: 905,
    shortTh: 'CAT & โมเดล',
    shortEn: 'CAT & Models',
    headlineTh: 'ระบบ Computer Adaptive Test และเทคนิคคานงัดแก้โจทย์ผสม',
    headlineEn: 'CAT Strategy, 3-Edit Review Quota & Teeter-Totter Mixture Method',
    statBadge: '3 Review Quota',
    visualBulletsTh: [
      'ฟีเจอร์ Review & Edit แก้ไขได้ 3 ข้อต่อพาร์ต — ต้องตอบให้ดีตั้งแต่รอบแรก',
      'โมเดลคานงัด Teeter-Totter สลับระยะห่างเป็นสัดส่วนผสม (30%–50%–100% → 5:2)',
      'ตาราง Double-Set Matrix 2×2 จัดการข้อมูลเร็วกว่าแผนภาพเวนน์ 3 เท่า'
    ]
  },
  {
    id: 'verbal_tricks',
    index: 5,
    startSec: 905,
    endSec: 1145,
    shortTh: 'ทักษะ Verbal',
    shortEn: 'Verbal 23 Qs',
    headlineTh: 'เจาะลึก Verbal 23 ข้อ: สวมวิญญาณทนายความและแผนที่บทความ',
    headlineEn: 'Verbal Reasoning: Negation Test, Variance Test & 5-Word RC Map',
    statBadge: 'Verbal 23 ข้อ',
    visualBulletsTh: [
      'โครงสร้าง Critical Reasoning 3 เสา: ข้อเท็จจริง → ช่องโหว่ตรรกะ → ข้อสรุป',
      'Negation Test (เติมคำว่าไม่แล้วข้อสรุปพัง) & Variance Test (สองขั้ว ใช่/ไม่ใช่)',
      'แผนที่บทความ RC ย่อหน้าละ 5 คำ + จับตา Pivot Words (However / Yet = 80%)'
    ]
  },
  {
    id: 'data_insights',
    index: 6,
    startSec: 1145,
    endSec: 1365,
    shortTh: 'Data Insights',
    shortEn: 'DI 20 Qs',
    headlineTh: 'Data Insights 20 ข้อ: Definite No และเทคนิค FROZEN',
    headlineEn: 'Data Insights: Definite NO = Sufficient, C-Trap & FROZEN Test',
    statBadge: 'DI 20 ข้อ',
    visualBulletsTh: [
      'มี On-Screen Calculator แต่คนคะแนน 705+ เน้นประมาณค่าเพื่อประหยัดเวลา',
      'คำตอบ Definite No ถือว่าข้อมูลเพียงพอ (Sufficient) สำหรับการตัดสินใจ',
      'ล้างข้อมูลข้อ 1 กัน C-Trap และทดสอบอสมการด้วย FROZEN'
    ]
  },
  {
    id: 'roadmap',
    index: 7,
    startSec: 1365,
    endSec: 1445,
    shortTh: 'MSR & บทสรุป',
    shortEn: 'MSR & Executive',
    headlineTh: 'สแกน MSR 45 วิ & เปลี่ยนเลนส์มุมมองสู่การบริหารจัดการจริง',
    headlineEn: '45s MSR Scan, Table Sort & Stepping Back to See Patterns',
    statBadge: 'สรุป 24:05 น.',
    visualBulletsTh: [
      'สแกน MSR 45 วินาทีแรกทำสารบัญแท็บ + กด Sort ตารางหามัธยฐานทันที',
      'หยุดวิ่งแล้วถอยออกมาหนึ่งก้าวเพื่อมองหาแพทเทิร์นเบื้องหลังโจทย์',
      'ยกระดับจากผู้รับข้อมูลเป็นผู้ควบคุมข้อมูลระดับบริหาร (Executive Lens)'
    ]
  }
];

export const GMAT_MASTER_OVERVIEW_PODCAST_TH = {
  lessonId: 'master-overview',
  durationSec: 1445,
  titleTh: 'EP 00: เจาะลึก GMAT Focus 705+ ฉบับเต็ม (NotebookLM Podcast • 24:05 นาที)',
  titleEn: 'EP 00: Complete GMAT Focus 705+ Deep Dive (NotebookLM Thai • 24:05)',
  subtitleTh:
    'พอดแคสต์ฉบับเต็มจาก Google NotebookLM ความยาว 24 นาที พร้อมภาพอินโฟกราฟิกเล่าเรื่อง 7 ฉากและบทถอดเสียงซิงค์เวลาจริง 22 ช่วง — แตะที่ฉากหรือบรรทัดใดก็ได้เพื่อข้ามเสียงทันที',
  subtitleEn:
    'Full 24-minute Google NotebookLM Thai Deep Dive with 7 live-synced visual narrative scenes and 22 clickable timestamped transcript segments.',
  chapters: MASTER_OVERVIEW_SCENES.map((s) => s.shortTh),
  turns: [
    {
      speaker: 'FemaleHost',
      sceneId: 'evolution',
      startSec: 0,
      endSec: 60,
      chapter: 'ภาพจำการสอบ',
      keyTakeaway: 'การสอบระดับท็อปไม่ใช่เรื่องของการท่องจำสูตรหรือคิดเลขเร็วแบบถึกทน',
      text: 'เวลาเราพูดถึงการสอบที่เน้นวิเคราะห์ข้อมูลยากๆ เพื่อให้ได้คะแนนระดับท็อป ภาพแรกที่เข้ามาในหัวของหลายคนคือการนั่งท่องจำสูตรคณิตศาสตร์เป็นร้อยหน้า หรือฝึกตัวเองให้เป็นอัจฉริยะคิดเลขเร็วแบบถึกทน แต่แท้จริงแล้วมันคือการเปลี่ยนกระบวนทัศน์วิธีคิด'
    },
    {
      speaker: 'MaleHost',
      sceneId: 'evolution',
      startSec: 60,
      endSec: 135,
      chapter: 'Executive Decision Making',
      keyTakeaway: 'GMAT Focus Edition วัดการตัดสินใจแบบผู้บริหารบนข้อมูลมหาศาล (สเกล 205–805)',
      text: 'ในระบบใหม่สเกล 205 ถึง 805 เพื่อทะลุเพดานไปถึง 675 หรือ 705 ขึ้นไป ไม่ใช่การแข่งกันถึกทน แต่คือการตัดสินใจแบบผู้บริหาร หรือ Executive Decision Making ซึ่งต้องใช้ Roadmap การฝึกฝนประมาณ 8 ถึง 12 สัปดาห์ในการสร้างโมเดลทางความคิดให้แม่นยำ'
    },
    {
      speaker: 'FemaleHost',
      sceneId: 'quant_tricks',
      startSec: 135,
      endSec: 205,
      chapter: 'อุปมาเปรียบเทียบกับเกม',
      keyTakeaway: 'การเอาชนะบอสในเกมต้องอาศัยการมองเห็นจังหวะและจุดอ่อน ไม่ใช่แค่รัวปุ่ม',
      text: 'เหมือนเวลาเราสู้กับบอสใหญ่ในวิดีโอเกม ถ้าเราเอาแต่กดปุ่มโจมตีรัวๆ แบบหลับหูหลับตา สุดท้ายนิ้วล็อกแล้วก็แพ้ คนที่ชนะคือคนที่รู้สูตรลับและมีโมเดลความคิด มองเห็นจังหวะหลบและจุดอ่อนได้อย่างทะลุปรุโปร่ง'
    },
    {
      speaker: 'MaleHost',
      sceneId: 'quant_tricks',
      startSec: 205,
      endSec: 280,
      chapter: 'แว่นเอกซเรย์ตัวเลข',
      keyTakeaway: 'Prime Factorization เปรียบเหมือนการเอกซเรย์มองลึกถึง DNA ของตัวเลข (72 = 2³ × 3²)',
      text: 'พาร์ตคณิตศาสตร์ 21 ข้อไม่ได้วัดการคำนวณพื้นฐาน แต่วัดว่าเรามีแว่นเอกซเรย์มองทะลุตัวเลขใหญ่ๆ เข้าไปถึงโครงสร้างข้างในหรือไม่ โดยการแยกตัวประกอบเฉพาะ เช่น 72 แตกตัวเป็น 2 ยกกำลัง 3 คูณกับ 3 ยกกำลัง 2 ทำให้เห็นความสัมพันธ์ของการหารลงตัวได้ทันที'
    },
    {
      speaker: 'FemaleHost',
      sceneId: 'quant_tricks',
      startSec: 280,
      endSec: 350,
      chapter: 'กลไกสูตรตัวประกอบ',
      keyTakeaway: 'ทำไมต้องนำเลขชี้กำลังบวกหนึ่ง (+1) ก่อนนำมาคูณกัน',
      text: 'สูตรลัดหาจำนวนตัวประกอบทั้งหมดบอกให้นำเลขชี้กำลังของตัวประกอบเฉพาะแต่ละตัวบวก 1 แล้วคูณกัน การบวก 1 นั้นมาจากหลักการนับกรณีที่เราไม่เลือกหยิบเลขนั้นมาเลย หรือกำลังศูนย์ ซึ่งเป็นกลไกที่น่าทึ่งมาก'
    },
    {
      speaker: 'MaleHost',
      sceneId: 'quant_tricks',
      startSec: 350,
      endSec: 420,
      chapter: 'ตัวอย่างเลข 180',
      keyTakeaway: '180 = 2² × 3² × 5¹ → (2+1)(2+1)(1+1) = 18 ตัวประกอบทันที',
      text: 'อย่าง 180 แยกได้เป็น 2 กำลัง 2 คูณ 3 กำลัง 2 คูณ 5 กำลัง 1 ตัวเลข 2 มีทางเลือก 3 แบบ เลข 3 มี 3 แบบ และเลข 5 มี 2 แบบ เมื่อนำ 3 คูณ 3 คูณ 2 จะได้ 18 ตัวประกอบพอดี โดยไม่ต้องเสียเวลานั่งไล่จับคู่คูณทีละคู่ให้เสี่ยงตกหล่น'
    },
    {
      speaker: 'FemaleHost',
      sceneId: 'quant_tricks',
      startSec: 420,
      endSec: 490,
      chapter: 'กำลังสองสมบูรณ์และวัฏจักร',
      keyTakeaway: 'ตัวประกอบเป็นเลขคี่ = Perfect Square เสมอ • Unit Digit วนลูปไม่เกิน 4 จังหวะ',
      text: 'ถ้าตัวประกอบรวมกันได้เป็นเลขคี่ แปลว่าเป็นกำลังสองสมบูรณ์ทันที เพราะมีตัวที่คูณตัวเอง เช่น 6 คูณ 6 นอกจากนี้ยังมีเรื่อง Unit Digit Cyclicity ของเลขยกกำลังที่เดินวนลูปซ้ำไม่เกิน 4 จังหวะเสมอ ช่วยให้หาหลักหน่วยของโจทย์ยกกำลังมหาศาลได้ใน 15 วินาที'
    },
    {
      speaker: 'MaleHost',
      sceneId: 'scoring',
      startSec: 490,
      endSec: 560,
      chapter: 'ตัวอย่างหลักหน่วยเลข 7',
      keyTakeaway: '7²⁰²⁶ → นำ 2026 ÷ 4 เหลือเศษ 2 → ตกจังหวะที่ 2 ของลูป [7, 9, 3, 1] = เลข 9',
      text: 'ตัวเลข 7 ยกกำลังจะมีหลักหน่วยวนรอบเป็น 7, 9, 3, 1 เมื่อเจอ 7 ยกกำลัง 2026 ให้นำ 2026 หาร 4 เหลือเศษ 2 แปลว่าเดินไปตกจังหวะที่สองของลูป ซึ่งก็คือเลข 9 นั่นเอง ช่วยประหยัดเวลาการคิดเลขได้มหาศาล'
    },
    {
      speaker: 'FemaleHost',
      sceneId: 'scoring',
      startSec: 560,
      endSec: 625,
      chapter: 'กับดักพีชคณิต',
      keyTakeaway: 'หลุมพราง √(x²) = |x| และเงื่อนไข x² < x ที่บังคับช่วง 0 < x < 1',
      text: 'ข้อสอบมักดักเรื่องรากที่สองของ x กำลังสองว่าต้องได้ค่าสัมบูรณ์ของ x ไม่ใช่ x เฉยๆ และหากพบเงื่อนไข x กำลังสอง น้อยกว่า x ค่าของ x จะต้องถูกจำกัดอยู่ในช่วงเศษส่วนระหว่าง 0 ถึง 1 เท่านั้น เป็นการทดสอบความรอบคอบบนเส้นจำนวน'
    },
    {
      speaker: 'MaleHost',
      sceneId: 'scoring',
      startSec: 625,
      endSec: 690,
      chapter: 'โยโย่เอฟเฟกต์ของราคา',
      keyTakeaway: 'ขึ้น 20% แล้วลด 20% เหลือ 96 บาท (1.2 × 0.8 = 0.96) ห้ามบวกลบเปอร์เซ็นต์ตรงๆ',
      text: 'สินค้า 100 บาทขึ้นราคา 20 เปอร์เซ็นต์กลายเป็น 120 บาท เมื่อลดราคาลง 20 เปอร์เซ็นต์ จะเป็นการลดจากฐานใหม่ 120 บาท คิดเป็นลดลง 24 บาท จึงเหลือเพียง 96 บาท เทคนิคคือใช้ตัวคูณ 1.2 คูณ 0.8 ได้ 0.96 ทันที ห้ามนำเปอร์เซ็นต์มาบวกลบกันตรงๆ'
    },
    {
      speaker: 'FemaleHost',
      sceneId: 'cat_edit',
      startSec: 690,
      endSec: 760,
      chapter: 'ระบบ CAT และฟีเจอร์ใหม่',
      keyTakeaway: 'บริหารโควตาแก้คำตอบ 3 ข้อ (Review & Edit) โดยต้องตั้งใจตอบรอบแรกให้แม่น',
      text: 'ระบบข้อสอบ CAT จะปรับความยากตามคำตอบแบบเรียลไทม์ และใน Focus Edition มีฟังก์ชัน Review and Edit ให้แก้ไขคำตอบได้ 3 ข้อตอนท้าย แต่เราต้องตั้งใจตอบให้ดีตั้งแต่แรก อย่ากดข้ามมั่วๆ เพราะระบบใช้คำตอบแรกประเมินระดับความสามารถ'
    },
    {
      speaker: 'MaleHost',
      sceneId: 'cat_edit',
      startSec: 760,
      endSec: 830,
      chapter: 'เทคนิคคานงัดแก้โจทย์ผสม',
      keyTakeaway: 'Teeter-Totter: ผสม 30% กับ 100% ให้ได้ 50% → ระยะห่าง 20 : 50 → สลับฝั่งได้ 5 : 2',
      text: 'โจทย์ของผสมใช้โมเดลคานงัดม้านั่งกระดก วางสาร 30 เปอร์เซ็นต์ไว้ซ้าย 100 เปอร์เซ็นต์ไว้ขวา และจุดหมุนเป้าหมาย 50 เปอร์เซ็นต์ตรงกลาง ระยะห่างฝั่งซ้ายคือ 20 ฝั่งขวาคือ 50 สลับฝั่งระยะห่างจะได้สัดส่วน 50 ต่อ 20 หรือ 5 ต่อ 2 ทันที'
    },
    {
      speaker: 'FemaleHost',
      sceneId: 'cat_edit',
      startSec: 830,
      endSec: 905,
      chapter: 'กฎส่วนเติมเต็มและตารางเซต',
      keyTakeaway: 'At least 1 = 1 − P(None) • เปลี่ยนวงกลมเวนน์เป็น Double-Set Matrix 2×2 เร็วกว่า 3 เท่า',
      text: 'โจทย์ความน่าจะเป็นคำว่าอย่างน้อยหนึ่ง ให้เอา 1 ตั้งแล้วลบด้วยโอกาสที่ไม่เกิดเลย ส่วนโจทย์การจัดกลุ่มคนมัดติดกันด้วยกาว แล้วคลายกาวคูณวิธีสลับ และควรเปลี่ยนจากการวาดวงกลมเวนน์มาใช้ตาราง Double-Set Matrix 2x2 ที่จัดการข้อมูลได้เร็วกว่า 3 เท่า'
    },
    {
      speaker: 'MaleHost',
      sceneId: 'verbal_tricks',
      startSec: 905,
      endSec: 970,
      chapter: 'ภาพรวม Verbal 23 ข้อ',
      keyTakeaway: 'Verbal ไม่ใช่การท่องศัพท์ยาก แต่คือการสวมวิญญาณทนายความจับช่องโหว่ตรรกะ',
      text: 'พาร์ต Verbal มี 23 ข้อ ไม่ใช่การวัดคลังคำศัพท์วิจิตร แต่คือการตรวจจับช่องโหว่ทางตรรกะเหมือนการสวมวิญญาณทนายความในชั้นศาล โครงสร้างของ Critical Reasoning จะประกอบด้วย ข้อเท็จจริง ข้อสรุป และช่องว่างตรรกะที่ถูกซ่อนไว้'
    },
    {
      speaker: 'FemaleHost',
      sceneId: 'verbal_tricks',
      startSec: 970,
      endSec: 1030,
      chapter: 'Negation Test',
      keyTakeaway: 'ใส่คำว่า "ไม่" ลงในช้อยส์ Assumption → ถ้าข้อสรุปพังทลาย แปลว่าช้อยส์นั้นถูก!',
      text: 'การหา Assumption หรือข้อสมมุติฐาน ให้ใช้ท่าไม้ตาย Negation Test โดยใส่คำว่าไม่เข้าไปในช้อยส์ ถ้าการปฏิเสธนั้นทำให้ข้อสรุปหลักพังทลายลง แปลว่าช้อยส์ข้อนั้นคือคำตอบที่ถูกต้องแน่นอน และต้องระวังว่าการปฏิเสธคำว่าทั้งหมดไม่ใช่คำว่าไม่มีเลย'
    },
    {
      speaker: 'MaleHost',
      sceneId: 'verbal_tricks',
      startSec: 1030,
      endSec: 1090,
      chapter: 'Variance Test',
      keyTakeaway: 'โจทย์ Evaluate: ตอบสองขั้ว ใช่ / ไม่ใช่ → ถ้าผลเหวี่ยงแผนสำเร็จ vs พังพินาศ = คำตอบ!',
      text: 'สำหรับโจทย์ Evaluate หรือประเมินแผนงาน ให้ใช้ Variance Test ตอบคำถามด้วยสองขั้วตรงข้าม ถ้าคำตอบหนึ่งทำให้แผนสำเร็จ แต่อีกคำตอบทำให้แผนพังพินาศ ผลลัพธ์เหวี่ยงไปคนละทางอย่างชัดเจน แปลว่าข้อนั้นคือจุดชี้วัดที่ถูกต้องของโจทย์'
    },
    {
      speaker: 'FemaleHost',
      sceneId: 'verbal_tricks',
      startSec: 1090,
      endSec: 1145,
      chapter: 'แผนที่บทความ RC',
      keyTakeaway: 'Paragraph Mapping ย่อหน้าละ 5 คำ + จับตา Pivot Words (However, Yet = จุดออกสอบ 80%)',
      text: 'การอ่าน Reading Comprehension อย่าอ่านทีละคำแบบ word-for-word ให้ทำ Paragraph Mapping สรุปย่อหน้าละไม่เกิน 5 คำในหัว เช่น ทฤษฎีเก่า แล้วตามด้วยหลักฐานคัดค้าน และสังเกต Pivot Words เช่น However, Yet ซึ่งข้อสอบ 80 เปอร์เซ็นต์มักดักอยู่ตรงนั้น'
    },
    {
      speaker: 'MaleHost',
      sceneId: 'data_insights',
      startSec: 1145,
      endSec: 1215,
      chapter: 'Data Insights และเครื่องคิดเลข',
      keyTakeaway: 'DI มีเครื่องคิดเลขบนจอ แต่คน 705+ เน้นประมาณค่าเพื่อประหยัดเวลา + ระวังโทนสุดโต่ง',
      text: 'พาร์ต Data Insights 20 ข้อมี On-Screen Calculator ให้ใช้ แต่คนระดับท็อปแทบจะไม่แตะเลย เพราะจะเสียเวลามาก พวกเขาอาศัยการประมาณค่าอย่างมีชั้นเชิง และระวังโทนเสียงบทความทางวิชาการที่จะมีความกังขาอย่างมีเงื่อนไข ไม่ฟันธงสุดโต่ง'
    },
    {
      speaker: 'FemaleHost',
      sceneId: 'data_insights',
      startSec: 1215,
      endSec: 1290,
      chapter: 'นิยาม Definite No ใน DS',
      keyTakeaway: 'ตอบ "ไม่" ได้อย่างแน่นอน (Definite NO) = ข้อมูลเพียงพอ (Sufficient) เสมอ!',
      text: 'ในโจทย์ Data Sufficiency คำถามแบบ Yes/No ถ้าเราพิสูจน์ได้ว่าคำตอบคือ ไม่ เสมอ ถือว่าข้อมูลนั้นเพียงพอแล้ว เพราะในการบริหาร การรู้แน่ชัดว่าไม่ใช่ช่วยให้ตัดทางเลือกทิ้งได้ทันที ต่างจากคำว่า Insufficient ที่ข้อมูลคลุมเครือจนตัดสินใจไม่ได้'
    },
    {
      speaker: 'MaleHost',
      sceneId: 'data_insights',
      startSec: 1290,
      endSec: 1365,
      chapter: 'C-Trap และเทคนิค FROZEN',
      keyTakeaway: 'ล้างข้อมูล (1) ก่อนตรวจ (2) กัน C-Trap • ทดสอบอสมการด้วย FROZEN 6 กลุ่มเลข',
      text: 'ต้องล้างข้อมูลข้อ 1 ออกก่อนตรวจข้อ 2 เพื่อไม่ให้ตกหลุมพราง C-Trap ที่รีบนำข้อมูลมารวมกัน และในโจทย์อสมการให้ใช้เทคนิค FROZEN แทนค่าด้วย Fractions, Zero, One, Extremes และ Negatives เพื่อเขย่าระบบดูความเสถียรของเงื่อนไข'
    },
    {
      speaker: 'FemaleHost',
      sceneId: 'roadmap',
      startSec: 1365,
      endSec: 1410,
      chapter: 'สแกน 45 วินาทีแรกใน MSR',
      keyTakeaway: 'สแกน 3 แท็บ MSR ใน 45 วินาทีแรก + กด Sort ตารางหามัธยฐาน + แยก % Change vs มูลค่าจริง',
      text: 'โจทย์ Multi-Source Reasoning ให้ใช้เวลา 45 วินาทีแรกสแกนดูว่าแต่ละแท็บเก็บข้อมูลอะไรเพื่อลดอาการแพนิก เมื่อเจอกราฟหรือตารางให้ใช้การ Sort เรียงข้อมูลหาค่ามัธยฐานทันที และระวังสับสนระหว่างเปอร์เซ็นต์การเปลี่ยนแปลงกับมูลค่าจริง'
    },
    {
      speaker: 'MaleHost',
      sceneId: 'roadmap',
      startSec: 1410,
      endSec: 1445,
      chapter: 'สรุปเชื่อมโยงสู่ชีวิตจริง',
      keyTakeaway: 'หยุดวิ่งแล้วถอย 1 ก้าวเพื่อเห็นแพทเทิร์น — ก้าวจากผู้รับข้อมูลสู่ผู้บริหารข้อมูล',
      text: 'สิ่งที่เราเรียนรู้วันนี้ไม่ใช่แค่ทริกสอบ แต่คือเลนส์ในการมองโลกของคนระดับบริหาร ยกระดับตัวเองจากผู้รับข้อมูลที่ต้องแบกรับทุกอย่าง มาเป็นผู้ควบคุมทิศทางข้อมูลอย่างมีประสิทธิภาพสูงสุด หวังว่าทุกคนจะนำโมเดลความคิดนี้ไปปรับใช้กันครับ'
    }
  ] as MasterPodcastTurn[]
};
