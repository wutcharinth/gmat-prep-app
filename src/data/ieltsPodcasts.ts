export type IeltsSkillTag = 'OVERVIEW' | 'LISTENING' | 'READING' | 'WRITING' | 'SPEAKING';

export interface IeltsPodcastItem {
  id: string;
  epNumber: string;
  exam: 'ielts';
  section: IeltsSkillTag;
  titleTh: string;
  titleEn: string;
  subtitleTh: string;
  subtitleEn: string;
  highlightsTh: string[];
  highlightsEn: string[];
  accentFrom: string;
  accentTo: string;
}

export const IELTS_PODCAST_EPISODES: IeltsPodcastItem[] = [
  {
    id: 'ielts-master-overview',
    epNumber: 'EP 00',
    exam: 'ielts',
    section: 'OVERVIEW',
    titleTh: 'เจาะลึก IELTS 2026 ฉบับเต็ม: สอบคอมพิวเตอร์ เกณฑ์คะแนน และแผนปั้น Band 8.0',
    titleEn: 'IELTS 2026 Complete Master Guide: Computer Test, Scoring & Band 8 Roadmap',
    subtitleTh: 'สอบคอมพิวเตอร์ + ตัวเลือก Writing on Paper (6 ต.ค. 2026), Academic vs GT, OSR และแผนติว 8 สัปดาห์',
    subtitleEn: 'IELTS on Computer & Writing on Paper (6 Oct 2026), Academic vs. GT, OSR, rounding & 8-week plan',
    highlightsTh: ['สอบคอมพิวเตอร์ & Writing on Paper (IDP 6 ต.ค. 2026)', 'สูตรปัดเศษ Overall Band & One Skill Retake', 'แผนติว 8 สัปดาห์สู่ Band 7.5–8.5'],
    highlightsEn: ['Computer delivery & Writing on Paper (6 Oct 2026)', 'Overall Band rounding & One Skill Retake', '8-week roadmap to Band 7.5–8.5'],
    accentFrom: '#9c4b36',
    accentTo: '#36201c'
  },
  {
    id: 'ielts-listening-mechanics',
    epNumber: 'EP 01',
    exam: 'ielts',
    section: 'LISTENING',
    titleTh: 'Listening พาร์ท 1–2: เดาคำก่อนฟัง แผนที่ และหนีกับดักเปลี่ยนคำตอบ',
    titleEn: 'Listening Parts 1–2: Prediction, Maps, Spelling & Distractor Immunity',
    subtitleTh: 'จับทาง Self-Correction, ตัวเลข/รหัสไปรษณีย์, แผนที่ทิศทาง และ 2 นาทีตรวจทานบนคอมพิวเตอร์',
    subtitleEn: 'Self-correction distractors, numbers/postcodes, map signposts & the 2-minute computer check',
    highlightsTh: ['สูตรเดา Part of Speech ใน 30 วินาที', 'จับกับดักเปลี่ยนใจกลางประโยค', 'เช็กตัวสะกด เอกพจน์/พหูพจน์'],
    highlightsEn: ['30-second prediction workflow', 'Self-correction distractor immunity', 'Plural, date & spelling precision'],
    accentFrom: '#2563EB',
    accentTo: '#36201c'
  },
  {
    id: 'ielts-listening-academic',
    epNumber: 'EP 02',
    exam: 'ielts',
    section: 'LISTENING',
    titleTh: 'Listening พาร์ท 3–4: บทสนทนามหาวิทยาลัย เลคเชอร์ยาว และจับคำพ้องความหมาย',
    titleEn: 'Listening Parts 3–4: Academic Discussions, Lectures & Paraphrase Tracking',
    subtitleTh: 'แยกข้อตกลงของคู่สนทนาใน Part 3 และไหลตามเลคเชอร์ยาว 10 ข้อรวดใน Part 4 ไม่ให้หลุด',
    subtitleEn: 'Multi-speaker agreement traps, MCQ elimination & zero-pause Part 4 lecture note completion',
    highlightsTh: ['จับน้ำเสียงเห็นด้วย/คัดค้านใน Part 3', 'ฟังคำบอกทาง (Signposting) ใน Part 4', 'ระบบ Paraphrase mapping สู่ 36+/40'],
    highlightsEn: ['Agreement & attitude cues in Part 3', 'Lecture signposting in Part 4', 'Paraphrase tracking for 36+/40'],
    accentFrom: '#2563EB',
    accentTo: '#36201c'
  },
  {
    id: 'ielts-reading-tfng-ynng',
    epNumber: 'EP 03',
    exam: 'ielts',
    section: 'READING',
    titleTh: 'Reading แก่นหลัก: พิชิต True/False/Not Given และ Yes/No/Not Given แบบไม่เดา',
    titleEn: 'Reading Core: True/False/Not Given, Yes/No/Not Given & Paraphrase Logic',
    subtitleTh: 'เส้นแบ่งระหว่าง False กับ Not Given, กับดักคำสุดโต่ง และวิธีอ่านแบบไม่คิดไปเอง',
    subtitleEn: 'Direct contradiction vs. missing evidence, extreme qualifiers & eliminating over-inference',
    highlightsTh: ['กฎแยก False vs Not Given 100%', 'จับคำกับดัก only / always / most', 'อ่านคำถามก่อนสแกนหาคำพ้องความหมาย'],
    highlightsEn: ['False vs. Not Given decision test', 'Extreme qualifier trap radar', 'Synonym scanning without over-reading'],
    accentFrom: '#0F766E',
    accentTo: '#36201c'
  },
  {
    id: 'ielts-reading-matching-speed',
    epNumber: 'EP 04',
    exam: 'ielts',
    section: 'READING',
    titleTh: 'Reading ระดับสูง: จับคู่หัวข้อ เติมสรุปความ และบริหารเวลา 60 นาทีครบ 3 บท',
    titleEn: 'Reading Mastery: Matching Headings, Summary Completion & 60-Min Pacing',
    subtitleTh: 'แยกใจความหลักออกจากรายละเอียดปลีกย่อย พร้อมสูตรแบ่งเวลา 15 / 20 / 25 นาที',
    subtitleEn: 'Main idea vs. detail traps, ordered vs. unordered question types & the 15/20/25 pacing split',
    highlightsTh: ['เทคนิคจับ Matching Headings ไม่ติดกับดักคำซ้ำ', 'สูตรคุมเวลา 15–20–25 นาทีครบ 40 ข้อ', 'เทียบเกณฑ์คะแนน Academic vs General Training'],
    highlightsEn: ['Matching Headings without keyword traps', '15 / 20 / 25-minute pacing split', 'Academic vs. GT raw-to-band curve'],
    accentFrom: '#0F766E',
    accentTo: '#36201c'
  },
  {
    id: 'ielts-writing-t1-academic',
    epNumber: 'EP 05',
    exam: 'ielts',
    section: 'WRITING',
    titleTh: 'Writing Task 1 (Academic): เขียนกราฟ ตาราง แผนที่ และกระบวนการให้ทะลุ Band 8',
    titleEn: 'Academic Writing Task 1: Charts, Tables, Maps & Processes for Band 8+',
    subtitleTh: 'สูตรย่อหน้า Overview ปลดล็อกเพดาน Band 5, การจัดกลุ่มตัวเลข และ Passive Voice สำหรับกระบวนการ',
    subtitleEn: 'The mandatory Overview formula, smart data grouping, comparison grammar & map/process templates',
    highlightsTh: ['Overview 2 ประโยคที่กรรมการต้องเห็น', 'จัดกลุ่มข้อมูลแทนการไล่ตัวเลขทีละจุด', 'Map Tense Shift & Process Passive Voice'],
    highlightsEn: ['Clear Overview to avoid the Band 5 cap', 'Grouping trends vs. mechanical listing', 'Map tense shifts & process passive voice'],
    accentFrom: '#EA580C',
    accentTo: '#36201c'
  },
  {
    id: 'ielts-writing-t1-gt',
    epNumber: 'EP 06',
    exam: 'ielts',
    section: 'WRITING',
    titleTh: 'Writing Task 1 (General Training): เขียนจดหมายครบ 3 โทนและเก็บครบทุก Bullet',
    titleEn: 'General Training Writing Task 1: Formal, Semi-Formal & Informal Letters',
    subtitleTh: 'ปรับระดับภาษา Formal / Semi-Formal / Informal ให้เป๊ะ และขยายครบทั้ง 3 หัวข้อย่อยอย่างเป็นธรรมชาติ',
    subtitleEn: 'Calibrating register across all 3 letter tones and fully developing every prompt bullet',
    highlightsTh: ['เลือกโทน Formal / Semi-Formal / Informal ให้แม่น', 'ขยายครบ 3 Bullets แบบไม่หลุดประเด็น', 'คำขึ้นต้น-ลงท้ายที่เป็นธรรมชาติระดับ Band 8'],
    highlightsEn: ['Register control across all 3 tones', 'Full 3-bullet task coverage', 'Natural openings, transitions & sign-offs'],
    accentFrom: '#EA580C',
    accentTo: '#36201c'
  },
  {
    id: 'ielts-writing-t2-blueprint',
    epNumber: 'EP 07',
    exam: 'ielts',
    section: 'WRITING',
    titleTh: 'Writing Task 2: โครงสร้างเรียงความทุกแนว การวาง Thesis และขยายไอเดียให้ลึก',
    titleEn: 'Writing Task 2 Blueprint: Essay Types, Clear Position & Paragraph Depth',
    subtitleTh: 'คุมนาฬิกา 5–30–5 นาที ครบทั้ง 5 แนวคำถาม และปั้นย่อหน้าลึกด้วยโครงสร้าง PEEL แบบไม่ใช้ Template ท่องจำ',
    subtitleEn: 'All 5 essay types, 5–30–5 minute timing, PEEL paragraph depth & why memorized templates fail',
    highlightsTh: ['วางจุดยืน (Thesis) ครบทั้ง 5 แนวคำถาม', 'โครงสร้าง PEEL 1 ย่อหน้า 1 แก่นคิดลึก ๆ', 'เทียบเรียงความ Band 6.0 กับ Band 8.5'],
    highlightsEn: ['Exact stance strategy for all 5 essay types', 'PEEL paragraph depth engine', 'Band 6.0 vs. Band 8.5 worked essay makeover'],
    accentFrom: '#EA580C',
    accentTo: '#36201c'
  },
  {
    id: 'ielts-writing-lexis-grammar',
    epNumber: 'EP 08',
    exam: 'ielts',
    section: 'WRITING',
    titleTh: 'คำศัพท์ Collocation ระดับ Band 8+ และการอุดรอยรั่วไวยากรณ์ที่คนไทยพลาดบ่อย',
    titleEn: 'Band 8+ Vocabulary, Collocations & Eliminating Thai-Speaker Grammar Leaks',
    subtitleTh: 'ใช้ Collocation แม่นยำกว่าการยัดศัพท์หรู พร้อมเช็กลิสต์แก้จุดอ่อนคนไทย 6 จุดใน 5 นาทีสุดท้าย',
    subtitleEn: 'Natural academic collocations, 6 high-ROI complex structures & the 5-minute Thai L1 grammar audit',
    highlightsTh: ['Collocation แท้ ชนะ ศัพท์ยากผิดบริบท', '6 โครงสร้างประโยคซับซ้อนที่ใช้ง่ายได้ผลสูง', 'แก้จุดอ่อน a/an/the, SVA, Comma Splice'],
    highlightsEn: ['Precision collocations over forced synonyms', '6 versatile Band 8 complex structures', 'Fixing the top 6 Thai L1 grammar leaks'],
    accentFrom: '#EA580C',
    accentTo: '#36201c'
  },
  {
    id: 'ielts-speaking-p1-p2',
    epNumber: 'EP 09',
    exam: 'ielts',
    section: 'SPEAKING',
    titleTh: 'Speaking พาร์ท 1–2: พูดคล่องเป็นธรรมชาติและสูตรเล่า Cue Card 2 นาทีแบบไม่ตัน',
    titleEn: 'Speaking Parts 1–2: Natural Fluency & The 2-Minute Cue Card Engine',
    subtitleTh: 'จังหวะตอบ Part 1 แบบ 3 ท่อน, จดโน้ตคีย์เวิร์ด 1 นาที และสูตรเล่าเรื่อง 4 ช่วงจนครบ 2 นาทีเต็ม',
    subtitleEn: '3-beat natural Part 1 answers, 1-minute keyword grid & the 4-stage Past-to-Future storytelling arc',
    highlightsTh: ['เลิกใช้สคริปต์ท่องจำที่กรรมการจับได้', 'จดคีย์เวิร์ด 4 ช่องใน 60 วินาที', 'ตัวช่วยกู้สถานการณ์เมื่อได้หัวข้อที่ไม่ถนัด'],
    highlightsEn: ['Anti-template conversational fluency', '60-second 4-box keyword prep grid', 'Emergency pivots for unfamiliar cue cards'],
    accentFrom: '#9c4b36',
    accentTo: '#36201c'
  },
  {
    id: 'ielts-speaking-p3-pronunciation',
    epNumber: 'EP 10',
    exam: 'ielts',
    section: 'SPEAKING',
    titleTh: 'Speaking พาร์ท 3 & การออกเสียง: ตอบคำถามเชิงลึกและแก้จุดอ่อนเสียงคนไทย',
    titleEn: 'Speaking Part 3 & Pronunciation: Abstract Arguments, Intonation & Thai L1 Fixes',
    subtitleTh: 'โครงสร้างตอบคำถามสังคม 4 ขั้น, ภาษาชั่งน้ำหนัก และแก้เสียงท้ายคำ -s/-ed/-t/-l กับ Word Stress',
    subtitleEn: '4-step Part 3 analytical reasoning, hedging & fixing Thai L1 final consonants, stress & intonation',
    highlightsTh: ['สูตรตอบ Part 3 เชิงวิเคราะห์ 4 ขั้นตอน', 'ไขความเข้าใจผิด: สำเนียงไทยไม่ถูกหักคะแนน', 'ฝึก Final Consonants, Word Stress & Chunking'],
    highlightsEn: ['4-step societal reasoning engine', 'Thai accent myth vs. true intelligibility', 'Final consonants, stress & natural rhythm'],
    accentFrom: '#9c4b36',
    accentTo: '#36201c'
  }
];

export function isIeltsEpisodeId(id: string | null | undefined): boolean {
  return Boolean(id && id.startsWith('ielts-'));
}
