import type {
  IeltsListeningDrill,
  IeltsReadingDrill,
  IeltsSpeakingPrompt,
  IeltsWritingPrompt
} from '../types/ielts';

export const IELTS_LISTENING_DRILLS: IeltsListeningDrill[] = [
  {
    id: 'ielts-ld-p1',
    part: 1,
    title: {
      en: 'Part 1 · Community Workshop Registration (Self-Correction Trap)',
      th: 'Part 1 · ลงทะเบียนเวิร์กชอปชุมชน (กับดักเปลี่ยนคำตอบ)'
    },
    timeLimitSec: 90,
    wordLimitNote: {
      en: 'Write ONE WORD AND/OR A NUMBER',
      th: 'พิมพ์ไม่เกิน 1 คำและ/หรือตัวเลข'
    },
    transcriptCues: [
      { speaker: 'Coordinator', line: 'Good morning! You’re calling about the weekend pottery course, right? We usually charge £65 for materials.' },
      { speaker: 'Caller', line: 'Yes — I read online there’s a concession rate for local library members.' },
      { speaker: 'Coordinator', line: 'Oh, good catch! That drops the fee to £52 — wait, sorry, that was last term’s leaflet. From April the member rate is £58, which still includes kiln firing.', highlight: true }
    ],
    question: {
      en: 'Current workshop fee for local library members: £ _____',
      th: 'ค่าธรรมเนียมเวิร์กชอปปัจจุบันสำหรับสมาชิกห้องสมุด: £ _____'
    },
    type: 'FILL',
    acceptedAnswers: ['58', '£58'],
    steps: [
      { en: 'Predict slot: The prompt already prints the currency symbol (£), so write ONLY the number.', th: 'เดาช่องว่าง: โจทย์มีสัญลักษณ์ £ แล้ว ให้กรอกเฉพาะตัวเลข' },
      { en: 'Eliminate £65: That is the standard non-member price.', th: 'ตัด £65: เป็นราคาปกติสำหรับบุคคลทั่วไป' },
      { en: 'Eliminate £52: Canceled immediately by the pivot phrase "wait, sorry, that was last term’s leaflet".', th: 'ตัด £52: ถูกยกเลิกทันทีด้วยคำเปลี่ยนใจ "wait, sorry, that was last term’s leaflet"' },
      { en: 'Confirm £58: "From April the member rate is £58" is the active fee.', th: 'ยืนยัน 58: เป็นอัตราปัจจุบันตั้งแต่เดือนเมษายน' }
    ],
    answerLabel: '58',
    commonTrap: {
      en: 'Typing 52 as soon as you hear "drops the fee to £52" without waiting for the speaker’s self-correction.',
      th: 'รีบพิมพ์ 52 ทันทีที่ได้ยินคำว่าลดราคาโดยไม่รอฟังคำแก้ไขประโยคถัดไป'
    }
  },
  {
    id: 'ielts-ld-p2',
    part: 2,
    title: {
      en: 'Part 2 · Botanical Park Map Orientation',
      th: 'Part 2 · จับทิศทางแผนที่สวนพฤกษศาสตร์'
    },
    timeLimitSec: 90,
    wordLimitNote: {
      en: 'Choose the correct location (A, B, C, or D)',
      th: 'เลือกตำแหน่งที่ถูกต้อง (A, B, C หรือ D)'
    },
    transcriptCues: [
      { speaker: 'Park Guide', line: 'Starting from the South Gate, walk straight north along Cedar Avenue past the lily pond on your left.' },
      { speaker: 'Park Guide', line: 'Before you reach the Glass Conservatory at the far end, turn east onto the gravel path. You’ll see the Seed Library immediately on the north side of that path, directly across from the picnic lawn.', highlight: true }
    ],
    question: {
      en: 'Where is the Seed Library located?',
      th: 'ห้องสมุดเมล็ดพันธุ์ (Seed Library) ตั้งอยู่ตำแหน่งใด?'
    },
    type: 'MCQ',
    options: [
      'A. West of Cedar Avenue beside the lily pond',
      'B. Inside the Glass Conservatory at the northern end',
      'C. North side of the east-bound gravel path, opposite the picnic lawn',
      'D. South of the east-bound gravel path, on the picnic lawn'
    ],
    correctIndex: 2,
    steps: [
      { en: 'Anchor at the South Gate and trace north up Cedar Avenue (lily pond = left/west).', th: 'ปักจุดเริ่มต้นที่ South Gate แล้วเดินขึ้นเหนือตาม Cedar Avenue' },
      { en: 'Spot the stopping boundary: "Before you reach the Glass Conservatory" eliminates Option B.', th: 'คำว่า "Before you reach..." ตัดตัวเลือก B (ข้างในเรือนกระจก) ทิ้งทันที' },
      { en: 'Follow the turn: east onto the gravel path → north side, opposite the picnic lawn → Option C.', th: 'เลี้ยวตะวันออกเข้าทางกรวด → ฝั่งเหนือตรงข้ามสนามปิกนิก → ข้อ C' }
    ],
    answerLabel: 'C',
    commonTrap: {
      en: 'Picking Option B just because "Glass Conservatory" was mentioned right before the turn.',
      th: 'เลือกข้อ B เพียงเพราะได้ยินชื่อ Glass Conservatory โดยพลาดคำว่า "Before you reach"'
    }
  },
  {
    id: 'ielts-ld-p3',
    part: 3,
    title: {
      en: 'Part 3 · University Research Design Discussion (Polite Disagreement)',
      th: 'Part 3 · บทสนทนาออกแบบงานวิจัย (การปฏิเสธแบบสุภาพ)'
    },
    timeLimitSec: 120,
    wordLimitNote: {
      en: 'Choose ONE letter (A–D)',
      th: 'เลือกคำตอบที่ถูกต้อง 1 ข้อ (A–D)'
    },
    transcriptCues: [
      { speaker: 'Maya', line: 'Dr. Patel suggested we interview 200 commuters at train stations. Should we keep that sample size?' },
      { speaker: 'Ken', line: 'Two hundred sounds impressive on paper, though transcribing that many recordings before Friday would be unrealistic. What if we run an online survey of 200 people and do 15 deeper interviews?' },
      { speaker: 'Maya', line: 'That actually solves both problems — we keep statistical breadth and still capture rich personal stories. Let’s go with that.', highlight: true }
    ],
    question: {
      en: 'What methodology do Maya and Ken agree to use?',
      th: 'Maya และ Ken ตกลงจะใช้วิธีเก็บข้อมูลแบบใด?'
    },
    type: 'MCQ',
    options: [
      'A. 200 face-to-face interviews at train stations',
      'B. An online survey of 200 respondents combined with 15 in-depth interviews',
      'C. Only 15 interviews with no quantitative survey',
      'D. Postponing the deadline past Friday'
    ],
    correctIndex: 1,
    steps: [
      { en: 'Notice Ken’s polite rejection: "sounds impressive on paper, though... unrealistic" rules out Option A.', th: 'จับคำปฏิเสธสุภาพของ Ken ("sounds impressive, though... unrealistic") ตัดข้อ A ทิ้ง' },
      { en: 'Notice Maya’s explicit confirmation: "That actually solves both problems... Let’s go with that" locks Option B.', th: 'Maya ยืนยันชัดเจนว่า "Let’s go with that" ตรงกับข้อ B (แบบสอบถามออนไลน์ 200 คน + สัมภาษณ์ลึก 15 คน)' }
    ],
    answerLabel: 'B',
    commonTrap: {
      en: 'Hearing "Two hundred sounds impressive" and stopping before Ken’s "though" clause.',
      th: 'ได้ยินคำชม "sounds impressive" แล้วรีบตอบข้อ A ก่อนฟังส่วนที่ขัดแย้งหลังคำว่า though'
    }
  },
  {
    id: 'ielts-ld-p4',
    part: 4,
    title: {
      en: 'Part 4 · Urban Sponge-City Lecture (Signpost & Paraphrase)',
      th: 'Part 4 · เลคเชอร์เมืองฟองน้ำ (คำบอกทางและคำพ้องความหมาย)'
    },
    timeLimitSec: 120,
    wordLimitNote: {
      en: 'Write ONE WORD ONLY',
      th: 'พิมพ์เพียง 1 คำเท่านั้น'
    },
    transcriptCues: [
      { speaker: 'Lecturer', line: 'Turning now to underground storage. Traditional concrete drains push storm water out as quickly as possible, which often overwhelms rivers downstream.' },
      { speaker: 'Lecturer', line: 'By replacing solid asphalt with permeable paving, cities allow rainwater to filter slowly into the soil, replenishing local groundwater while cutting peak flood volume.', highlight: true }
    ],
    question: {
      en: 'Permeable surfaces help refill local _____ and reduce peak flooding.',
      th: 'พื้นผิวซึมน้ำได้ช่วยเติมเต็ม _____ ในพื้นที่และลดปริมาณน้ำท่วมฉับพลัน'
    },
    type: 'FILL',
    acceptedAnswers: ['groundwater'],
    steps: [
      { en: 'Predict slot: "local _____" requires a singular/uncountable noun.', th: 'เดาช่องว่าง: หลังคำว่า local ต้องเป็นคำนาม' },
      { en: 'Track paraphrase: "refill" in the question = "replenishing" in the lecture.', th: 'จับคำพ้องความหมาย: refill ในโจทย์ = replenishing ในเลคเชอร์' },
      { en: 'Extract exact single word: "groundwater" (1 word — fits ONE WORD ONLY).', th: 'ดึงคำตรงตัวเพียง 1 คำ: groundwater' }
    ],
    answerLabel: 'groundwater',
    commonTrap: {
      en: 'Writing "local groundwater" (2 words, violating ONE WORD ONLY) or typing "rivers" from the previous sentence.',
      th: 'พิมพ์เกิน 1 คำ ("local groundwater") หรือหยิบคำว่า rivers จากประโยคก่อนหน้ามาตอบ'
    }
  }
];

export const IELTS_READING_DRILLS: IeltsReadingDrill[] = [
  {
    id: 'ielts-rd-acad-1',
    track: 'ACADEMIC',
    title: {
      en: 'Academic Passage · Vertical Farming & Urban Energy Trade-Offs (TFNG + Summary)',
      th: 'บทความ Academic · ฟาร์มแนวตั้งกับสมดุลพลังงานในเมือง (TFNG + Summary)'
    },
    timeLimitSec: 360,
    passageSentences: [
      'Indoor vertical farms stack hydroponic trays inside climate-controlled warehouses, allowing leafy greens to grow year-round within kilometers of urban supermarkets.',
      'Because water recirculates in closed loops, these facilities typically use up to 90 percent less water than conventional open-field agriculture.',
      'However, replacing free sunlight with high-intensity LED arrays creates substantial electricity demand, making energy pricing the decisive factor in whether a vertical farm breaks even.',
      'While herbs and lettuce reach harvest quickly enough to justify lighting costs, calorie-dense staple crops such as wheat, rice, and maize remain economically unviable indoors under current LED efficiencies.',
      'Several municipalities in northern Europe now pilot waste-heat partnerships that pipe surplus thermal energy from nearby data centers directly into indoor greenhouses during winter months.'
    ],
    questions: [
      {
        id: 'ielts-rq-a1',
        type: 'TFNG',
        statement: 'Closed-loop vertical farms generally consume far less water than traditional open-field farming.',
        options: ['TRUE', 'FALSE', 'NOT GIVEN'],
        correctIndex: 0,
        evidenceSentenceIndex: 1,
        steps: [
          { en: 'Locate water comparison in Sentence 2: "recirculates in closed loops... up to 90 percent less water than conventional open-field agriculture."', th: 'หาจุดเปรียบเทียบน้ำในประโยคที่ 2: ใช้น้ำน้อยกว่าการปลูกกลางแจ้งสูงสุดถึง 90%' },
          { en: '"far less water" accurately paraphrases "up to 90 percent less water" → TRUE.', th: '"far less water" ตรงความหมายกับ "up to 90 percent less water" → TRUE' }
        ],
        commonTrap: { en: 'Second-guessing TRUE just because the statement omits the exact "90 percent" figure.', th: 'ลังเลไม่กล้าตอบ TRUE เพียงเพราะโจทย์ไม่ได้ใส่ตัวเลข 90% ตรง ๆ' }
      },
      {
        id: 'ielts-rq-a2',
        type: 'TFNG',
        statement: 'Under current LED technology, growing staple grains such as wheat inside vertical farms is already commercially profitable.',
        options: ['TRUE', 'FALSE', 'NOT GIVEN'],
        correctIndex: 1,
        evidenceSentenceIndex: 3,
        steps: [
          { en: 'Locate "wheat" and "LED" in Sentence 4.', th: 'หาคำว่า wheat และ LED ในประโยคที่ 4' },
          { en: 'Passage states wheat, rice, and maize "remain economically unviable indoors under current LED efficiencies" → direct contradiction → FALSE.', th: 'บทความระบุชัดว่า "remain economically unviable" (ไม่คุ้มทุนในเชิงเศรษฐกิจ) ขัดแย้งโดยตรง → FALSE' }
        ],
        commonTrap: { en: 'Confusing herbs/lettuce (viable) with staple grains (unviable) in the same sentence.', th: 'สลับกลุ่มพืชสมุนไพร/ผักกาด (คุ้มทุน) กับธัญพืชหลักอย่างข้าวสาลี (ยังไม่คุ้มทุน)' }
      },
      {
        id: 'ielts-rq-a3',
        type: 'TFNG',
        statement: 'Data-center heat partnerships in northern Europe have already cut vertical farm electricity bills by half.',
        options: ['TRUE', 'FALSE', 'NOT GIVEN'],
        correctIndex: 2,
        evidenceSentenceIndex: 4,
        steps: [
          { en: 'Locate "northern Europe" and "data centers" in Sentence 5.', th: 'หาคำว่า northern Europe และ data centers ในประโยคที่ 5' },
          { en: 'Passage only states cities "now pilot waste-heat partnerships" — it gives ZERO percentage savings ("cut by half") → NOT GIVEN.', th: 'บทความบอกเพียงว่ากำลังทดลองนำร่อง ไม่ได้ระบุเปอร์เซ็นต์การประหยัดค่าไฟว่าลดลงครึ่งหนึ่ง → NOT GIVEN' }
        ],
        commonTrap: { en: 'Answering FALSE because no 50% cut is proven. Absent statistics = NOT GIVEN, not FALSE.', th: 'ตอบ FALSE เพราะไม่เห็นเลข 50% จำไว้ว่า "ไม่มีข้อมูล" คือ NOT GIVEN ไม่ใช่ FALSE' }
      },
      {
        id: 'ielts-rq-a4',
        type: 'SUMMARY',
        statement: 'Summary Completion: Because indoor lighting replaces sunlight, _____ determines whether a vertical farm can break even financially.',
        options: ['water recirculation', 'energy pricing', 'supermarket distance', 'winter rainfall'],
        correctIndex: 1,
        evidenceSentenceIndex: 2,
        steps: [
          { en: 'Locate the break-even financial factor in Sentence 3.', th: 'หาปัจจัยชี้ขาดจุดคุ้มทุนในประโยคที่ 3' },
          { en: 'Sentence 3 explicitly states "making energy pricing the decisive factor in whether a vertical farm breaks even." → energy pricing.', th: 'ประโยคที่ 3 ระบุตรงตัวว่า "energy pricing the decisive factor in whether a vertical farm breaks even"' }
        ],
        commonTrap: { en: 'Picking "water recirculation" because water savings appeared in the previous sentence.', th: 'เลือก water recirculation เพียงเพราะเห็นเด่นในประโยคก่อนหน้า' }
      }
    ]
  },
  {
    id: 'ielts-rd-gt-1',
    track: 'GENERAL_TRAINING',
    title: {
      en: 'General Training Section 2 · Workplace Hybrid-Work & Equipment Policy (TFNG + Headings)',
      th: 'บทความ General Training · นโยบายทำงานแบบ Hybrid และอุปกรณ์สำนักงาน (TFNG + Headings)'
    },
    timeLimitSec: 300,
    passageSentences: [
      'Full-time staff who have completed their three-month probation may work remotely up to two days per week with line-manager approval.',
      'Core collaboration hours run from 10:00 to 15:00 local time on all working days, during which both remote and in-office employees must remain reachable on team messaging.',
      'The company provides a one-off ergonomic allowance of £350 for chairs or external monitors, reimbursed only when itemized VAT receipts are submitted within 30 days of purchase.',
      'Company laptops remain the property of Northbridge Logistics and must never be connected to unsecured public Wi-Fi without the corporate VPN enabled.',
      'Requests to work temporarily from outside the country require written approval from Human Resources at least four weeks in advance due to tax and insurance compliance.'
    ],
    questions: [
      {
        id: 'ielts-rq-g1',
        type: 'TFNG',
        statement: 'Newly hired full-time employees are immediately eligible to work remotely two days a week from their first day.',
        options: ['TRUE', 'FALSE', 'NOT GIVEN'],
        correctIndex: 1,
        evidenceSentenceIndex: 0,
        steps: [
          { en: 'Locate remote-work eligibility in Sentence 1.', th: 'เช็กเงื่อนไขสิทธิ์ทำงานระยะไกลในประโยคที่ 1' },
          { en: 'Staff must have "completed their three-month probation" first — contradicting "immediately from their first day" → FALSE.', th: 'ต้องผ่านช่วงทดลองงาน 3 เดือนก่อน ขัดแย้งกับคำว่าเริ่มได้ทันทีตั้งแต่วันแรก → FALSE' }
        ],
        commonTrap: { en: 'Seeing "Full-time staff... two days per week" and skipping the relative clause "who have completed their three-month probation".', th: 'เห็นคำว่า Full-time staff และ 2 วันต่อสัปดาห์แล้วข้ามเงื่อนไขผ่านโปร 3 เดือน' }
      },
      {
        id: 'ielts-rq-g2',
        type: 'TFNG',
        statement: 'Employees can receive the £350 ergonomic reimbursement if they submit an itemized VAT receipt 45 days after buying a chair.',
        options: ['TRUE', 'FALSE', 'NOT GIVEN'],
        correctIndex: 1,
        evidenceSentenceIndex: 2,
        steps: [
          { en: 'Check deadline in Sentence 3: "reimbursed only when itemized VAT receipts are submitted within 30 days of purchase."', th: 'ตรวจเส้นตายในประโยคที่ 3: เบิกได้เฉพาะเมื่อยื่นใบเสร็จภายใน 30 วัน' },
          { en: '45 days exceeds the strict "within 30 days" rule → FALSE.', th: '45 วันเกินกำหนด 30 วันอย่างชัดเจน → FALSE' }
        ],
        commonTrap: { en: 'Focusing on "£350" and "itemized VAT receipt" while missing the 30-day vs 45-day numeric mismatch.', th: 'เช็กยอดเงิน £350 กับใบกำกับภาษีถูกหมด แต่พลาดเช็กตัวเลข 30 วันกับ 45 วัน' }
      },
      {
        id: 'ielts-rq-g3',
        type: 'TFNG',
        statement: 'Human Resources approves most requests to work temporarily from abroad.',
        options: ['TRUE', 'FALSE', 'NOT GIVEN'],
        correctIndex: 2,
        evidenceSentenceIndex: 4,
        steps: [
          { en: 'Locate overseas work requests in Sentence 5.', th: 'เช็กเงื่อนไขการทำงานจากต่างประเทศในประโยคที่ 5' },
          { en: 'Sentence 5 explains the procedure (written HR approval 4 weeks ahead), NOT the approval rate ("approves most") → NOT GIVEN.', th: 'ประโยคที่ 5 บอกเฉพาะขั้นตอนการขออนุมัติล่วงหน้า 4 สัปดาห์ ไม่ได้บอกอัตราการอนุมัติ → NOT GIVEN' }
        ],
        commonTrap: { en: 'Assuming HR usually says yes because a formal process exists.', th: 'เดาเอาเองว่าเมื่อมีขั้นตอนให้ขอก็คงอนุมัติเป็นส่วนใหญ่' }
      },
      {
        id: 'ielts-rq-g4',
        type: 'HEADING',
        statement: 'Matching Heading: Choose the best heading for Sentence [4] ("Company laptops remain the property... corporate VPN enabled.").',
        options: [
          'i. Claiming home-office furniture expenses',
          'ii. Hardware ownership and network security rules',
          'iii. Mandatory daily collaboration hours',
          'iv. Tax compliance for overseas travel'
        ],
        correctIndex: 1,
        evidenceSentenceIndex: 3,
        steps: [
          { en: 'Summarize Sentence [4] in 5 words before scanning options: "Company owns laptops + VPN required."', th: 'สรุปใจความหลักประโยค [4] ใน 5 คำ: "โน้ตบุ๊กเป็นของบริษัท + ต้องใช้ VPN"' },
          { en: 'Option ii ("Hardware ownership and network security rules") captures BOTH halves accurately.', th: 'ตัวเลือก ii ครอบคลุมทั้งความเป็นเจ้าของอุปกรณ์และความปลอดภัยเครือข่ายครบถ้วน' }
        ],
        commonTrap: { en: 'Picking headings that match other sentences (i = S3, iii = S2, iv = S5).', th: 'เผลอเลือกหัวข้อของประโยคอื่นแทนประโยคที่โจทย์ระบุ' }
      }
    ]
  }
];

export const IELTS_WRITING_PROMPTS: IeltsWritingPrompt[] = [
  {
    id: 'ielts-wp-t1-acad',
    task: 'TASK_1_ACADEMIC',
    trackScope: 'ACADEMIC_ONLY',
    title: {
      en: 'Academic Task 1 · City Commuter Mode Share (2005 vs. 2025)',
      th: 'Academic Task 1 · สัดส่วนการเดินทางของคนเมือง (ปี 2005 เทียบ 2025)'
    },
    timeLimitMin: 20,
    minWords: 150,
    promptText:
      'The table below shows the percentage of daily commuter journeys by four transport modes in a European city in 2005, 2015, and 2025. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
    chartData: {
      caption: 'Percentage of Daily Commuter Journeys (%)',
      headers: ['Transport Mode', '2005', '2015', '2025'],
      rows: [
        ['Private Car', '52%', '44%', '31%'],
        ['Metro & Rail', '21%', '29%', '39%'],
        ['Public Bus', '19%', '16%', '14%'],
        ['Cycling & Walking', '8%', '11%', '16%']
      ]
    },
    planSteps: [
      { en: 'P1 Intro (1 sentence): Paraphrase the prompt (daily travel modes across 2005–2025).', th: 'P1 Intro (1 ประโยค): เปลี่ยนรูปประโยคโจทย์' },
      { en: 'P2 Overview (2 sentences, NO micro stats): Rail & active travel climbed steeply; rail overtook private cars to lead by 2025, while cars and buses fell.', th: 'P2 Overview (2 ประโยค ไม่มีตัวเลขยิบย่อย): รถไฟฟ้าและการปั่นจักรยานพุ่งขึ้นจนรถไฟฟ้าแซงรถยนต์ส่วนตัวในปี 2025 ส่วนรถยนต์และรถเมล์ลดลง' },
      { en: 'P3 Body 1 (Rising group): Metro & Rail (21% → 39%) + Cycling & Walking (doubled from 8% → 16%).', th: 'P3 Body 1 (กลุ่มขาขึ้น): รถไฟฟ้า + จักรยาน/เดิน (เพิ่มเป็น 2 เท่า)' },
      { en: 'P4 Body 2 (Falling group): Private Car (52% → 31%, -21 pp) + Public Bus (19% → 14%).', th: 'P4 Body 2 (กลุ่มขาลง): รถยนต์ส่วนตัว (-21 percentage points) + รถเมล์' }
    ],
    band6Sample:
      'The table shows transport in 2005, 2015 and 2025. In 2005 private car was 52%, in 2015 it was 44% and in 2025 it was 31%. Metro was 21%, 29% and 39%. Bus went down from 19% to 16% to 14%. Cycling and walking went up from 8% to 11% to 16%. In conclusion, people probably care more about climate change now.',
    band6Issues: {
      en: 'Missing a true Overview, mechanical cell-by-cell listing with zero comparisons, and ends with an opinionated outside cause ("climate change").',
      th: 'ไม่มี Overview ชัดเจน, ไล่ตัวเลขทุกช่องแบบทื่อ ๆ ไม่เปรียบเทียบ และใส่การเดาเหตุผลนอกตาราง (climate change)'
    },
    band8Model:
      'The table compares the proportions of daily commuter trips taken by four modes of transport in a European city across three years between 2005 and 2025.\n\nOverall, commuting shifted decisively away from road vehicles toward rail and active travel. While private cars accounted for just over half of all journeys in 2005, metro and rail overtook them to become the dominant mode by 2025.\n\nBoth rail and active commuting recorded substantial growth over the twenty-year period. Metro and rail rose steadily from 21% in 2005 to 29% in 2015 before reaching 39% in 2025, an increase of 18 percentage points. Cycling and walking followed a similar upward trajectory, exactly doubling their share from 8% to 16%, though they still represented a smaller proportion than rail.\n\nConversely, road-based modes experienced sustained declines. Private car usage dropped most sharply, falling by 21 percentage points from 52% in 2005 to 31% in 2025. Public buses also lost ground, declining more gradually from 19% to 14% to become the least popular commuter option by the final year.',
    band8Strengths: {
      en: '173 words (cleanly above 150 minimum), unmistakable Overview in Paragraph 2, smart rising-vs-falling grouping, accurate percentage-point terminology, zero outside speculation.',
      th: '173 คำ (เกินเกณฑ์ขั้นต่ำ 150 คำอย่างชัดเจน), Overview คมชัดในย่อหน้าที่ 2, จัดกลุ่มขาขึ้นเทียบขาลง, ใช้คำว่า percentage points แม่นยำ และไม่มีการเดานอกข้อมูล'
    },
    rubricChecks: [
      { id: 'ta-overview', criterion: 'TA/TR', label: { en: 'Includes a clear 2-sentence Overview (no micro figures, no personal opinions)', th: 'มีย่อหน้า Overview สรุปภาพใหญ่ชัดเจนโดยไม่ใส่ความเห็นส่วนตัว' } },
      { id: 'ta-group', criterion: 'TA/TR', label: { en: 'Groups rising vs. falling modes and highlights the car-to-rail crossover', th: 'จัดกลุ่มข้อมูลขาขึ้น/ขาลงและชี้จุดแซงหน้าระหว่างรถยนต์กับรถไฟฟ้า' } },
      { id: 'cc-para', criterion: 'CC', label: { en: 'Clean 4-paragraph layout with natural contrast markers (While / Conversely)', th: 'แบ่ง 4 ย่อหน้าสะอาดตา ใช้คำเชื่อมเปรียบเทียบเป็นธรรมชาติ' } },
      { id: 'lr-pp', criterion: 'LR', label: { en: 'Uses accurate trend/ratio vocabulary (doubled, percentage points, overtook)', th: 'ใช้คำศัพท์บอกแนวโน้มและสัดส่วนแม่นยำ (doubled, percentage points, overtook)' } },
      { id: 'gra-clean', criterion: 'GRA', label: { en: 'Consistent past tense (2005–2025) and error-free articles/SVA', th: 'คุม Past Tense สม่ำเสมอตลอดช่วงปี 2005–2025 และไร้จุดผิด SVA/Articles' } }
    ]
  },
  {
    id: 'ielts-wp-t1-gt',
    task: 'TASK_1_GT',
    trackScope: 'GT_ONLY',
    title: {
      en: 'General Training Task 1 · Semi-Formal Letter to Your Apartment Manager',
      th: 'General Training Task 1 · จดหมายกึ่งทางการถึงผู้จัดการอาคารเรื่องซ่อมบำรุง'
    },
    timeLimitMin: 20,
    minWords: 150,
    promptText:
      'You live in a rented apartment managed by Ms. Hannah Reed. Over the past week, the shared hallway lighting on your floor has repeatedly failed at night. Write a letter to Ms. Reed. In your letter:',
    bullets: [
      'explain what the problem is and when it started',
      'describe the safety or daily issues it has caused for residents',
      'suggest what action you would like her to take'
    ],
    planSteps: [
      { en: 'Tone: Semi-Formal (named property manager → "Dear Ms. Reed," ... "Kind regards,").', th: 'โทนภาษา: กึ่งทางการ (รู้จักชื่อผู้จัดการ → Dear Ms. Reed, ... Kind regards,)' },
      { en: 'Bullet 1: Hallway LEDs outside Apartments 4A–4D flicker/cut out after 8 p.m. since Monday.', th: 'Bullet 1: ไฟทางเดินหน้าห้อง 4A–4D ดับหลัง 2 ทุ่มตั้งแต่คืนวันจันทร์' },
      { en: 'Bullet 2: Hazard on stairwell for elderly neighbors & returning late-shift workers.', th: 'Bullet 2: เสี่ยงล้มตรงบันไดโดยเฉพาะผู้สูงอายุและคนกลับงานดึก' },
      { en: 'Bullet 3: Request qualified electrician this week + temporary motion-sensor backup lights.', th: 'Bullet 3: ขอให้ส่งช่างไฟมาตรวจสัปดาห์นี้พร้อมติดตั้งไฟสำรองชั่วคราว' }
    ],
    band6Sample:
      'Dear Sir or Madam, I’m writing cuz the lights on floor 4 are totally broken! It started last week and it is super dark when I come home. Please fix it ASAP. Thanks, Alex.',
    band6Issues: {
      en: 'Wrong greeting ("Dear Sir or Madam" when her name is given!), slang/register clash ("cuz", "ASAP"), under 150 words, and underdeveloped bullets.',
      th: 'คำขึ้นต้นผิด (โจทย์ให้ชื่อ Ms. Reed มาแล้ว), ภาษาพูดปนทางการ, สั้นกว่า 150 คำ และขยายไม่ครบ 3 Bullets'
    },
    band8Model:
      'Dear Ms. Reed,\n\nI am writing from Apartment 4B regarding an ongoing issue with the shared hallway lighting on the fourth floor. Since Monday evening, the main ceiling lights outside units 4A to 4D have repeatedly switched off after 8:00 p.m., leaving the corridor and the top of the stairwell completely dark.\n\nThis has created a genuine safety hazard for several residents. Earlier this week, my elderly neighbor nearly tripped on the top step while carrying groceries, and those of us who return from evening shifts currently have to use our phone flashlights just to unlock our front doors safely.\n\nCould you please arrange for a qualified electrician to inspect the circuit before the weekend? In the meantime, placing temporary battery-powered sensor lights near the stairwell would immediately reduce the risk of an accident. I would appreciate a brief update once a repair time has been scheduled.\n\nKind regards,\nAlex Tan\nApartment 4B',
    band8Strengths: {
      en: '153 words (above 150 minimum), consistent polite Semi-Formal register throughout, every single bullet developed with realistic details, clear polite request.',
      th: '153 คำ (เกินเกณฑ์ขั้นต่ำ 150 คำ), คุมโทน Semi-Formal สุภาพสม่ำเสมอทั้งฉบับ, ขยายครบทั้ง 3 Bullets อย่างเป็นธรรมชาติและชัดเจน'
    },
    rubricChecks: [
      { id: 'gt-tone', criterion: 'TA/TR', label: { en: 'Matches Semi-Formal tone consistently ("Dear Ms. Reed," → "Kind regards,")', th: 'คุมโทน Semi-Formal สม่ำเสมอตั้งแต่คำขึ้นต้นจนลงท้าย' } },
      { id: 'gt-b123', criterion: 'TA/TR', label: { en: 'Develops all 3 prompt bullets clearly (problem/when, impact, requested action)', th: 'ขยายครบทั้ง 3 หัวข้อย่อยชัดเจนไม่ตกหล่น' } },
      { id: 'gt-cc', criterion: 'CC', label: { en: 'Dedicated paragraph per bullet with smooth transitions ("In the meantime,")', th: 'แยกย่อหน้าละ 1 Bullet พร้อมคำเชื่อมธรรมชาติ' } },
      { id: 'gt-lr', criterion: 'LR', label: { en: 'Precise everyday/formal collocations (safety hazard, qualified electrician, brief update)', th: 'ใช้ Collocation เหมาะระดับภาษา (safety hazard, qualified electrician)' } },
      { id: 'gt-gra', criterion: 'GRA', label: { en: 'Polite request syntax ("Could you please...") + zero article/tense leaks', th: 'ใช้รูปประโยคขอร้องสุภาพถูกต้องและไร้จุดผิด Articles/Tense' } }
    ]
  },
  {
    id: 'ielts-wp-t2',
    task: 'TASK_2',
    trackScope: 'SHARED',
    title: {
      en: 'Writing Task 2 (Academic & GT) · Public Transit vs. Highway Expansion',
      th: 'Writing Task 2 (Academic & GT) · ลงทุนขนส่งสาธารณะ vs ขยายถนนแก้รถติด'
    },
    timeLimitMin: 40,
    minWords: 250,
    promptText:
      'Some people believe that governments should invest heavily in public transportation, while others argue that expanding roads and highways is a better way to reduce traffic congestion. Discuss both views and give your own opinion.',
    planSteps: [
      { en: 'Minutes 0–5 (Plan): Intro (both views + clear thesis favoring public transit) → Body 1 (Road expansion + induced demand limit) → Body 2 (Public transit PEEL + Tokyo/Singapore) → Conclusion.', th: 'นาที 0–5 วางโครง 4 ย่อหน้า: Intro (วางจุดยืนชัด) → Body 1 (มุมถนนอย่างยุติธรรม) → Body 2 (มุมรถไฟฟ้าแบบ PEEL) → Conclusion' },
      { en: 'Minutes 5–35 (Write): Aim for 270–310 clean words with zero fabricated survey percentages.', th: 'นาที 5–35 เขียน 270–310 คำ โดยไม่แต่งสถิติปลอม' },
      { en: 'Minutes 35–40 (Proofread): Check articles, SVA, semicolons, and prompt coverage.', th: 'นาที 35–40 ตรวจ Articles, SVA, Semicolon และเช็กว่าตอบครบทั้งสองมุม + ความเห็นตัวเอง' }
    ],
    band6Sample:
      'Nowadays, every coin has two sides. Firstly, more roads mean more cars can drive fast. Secondly, trucks deliver goods faster. For example, a 2024 survey showed 80% of drivers want bigger highways. On the other hand, trains are good for environment. In conclusion, both are important.',
    band6Issues: {
      en: 'Memorized cliche, shallow bullet-style listing, fabricated survey stat, and wishy-washy conclusion that never clearly defends a position.',
      th: 'ใช้สำนวนท่องจำ ไล่ไอเดียตื้น ๆ แต่งสถิติปลอม และสรุปแบบกั๊กไม่แสดงจุดยืนชัดเจน'
    },
    band8Model:
      'Traffic congestion has become a defining challenge for rapidly growing cities, sparking debate over whether public funds are better spent expanding road networks or upgrading public transit. While wider highways can relieve short-term bottlenecks, I firmly believe that prioritizing mass transit offers the only durable solution to urban gridlock.\n\nAdvocates of road construction contend that adding lanes directly increases vehicle capacity and speeds up commercial logistics. When freight trucks and regional commuters can bypass congested city centers via ring roads, delivery costs decline and suburban districts become more accessible to local businesses. In fast-industrializing corridors outside Bangkok, for example, elevated expressways have shortened travel times between factories and major ports. Nevertheless, this relief often proves temporary, as smoother roads tend to encourage even more residents to purchase private cars—a self-defeating cycle that urban planners call induced demand.\n\nInvesting in reliable public transportation, by contrast, addresses congestion at its root by moving far more people within the exact same urban footprint. A single metro line or dedicated bus lane can carry thousands of passengers per hour, removing tens of thousands of single-occupancy cars from crowded city streets. Cities such as Singapore and Tokyo clearly demonstrate that when rail networks are punctual, affordable, and seamlessly connected to residential neighborhoods, even affluent commuters willingly leave their vehicles at home. Beyond easing daily gridlock, this modal shift lowers air pollution and household fuel costs, delivering long-term economic and environmental gains that wider asphalt roads simply cannot match.\n\nIn conclusion, although new highways can temporarily ease freight and suburban travel, they rarely resolve chronic urban congestion on their own. Governments should therefore direct the majority of infrastructure budgets toward accessible, high-capacity public transit systems.',
    band8Strengths: {
      en: '279 words (right inside the 270–310 Band 8 target range), clear position throughout all 4 paragraphs, authentic PEEL depth, natural collocations ("urban footprint", "induced demand", "single-occupancy cars"), zero grammar leaks.',
      th: '279 คำ (พอดีในช่วงเป้าหมาย 270–310 คำ), จุดยืนคมชัดทั้ง 4 ย่อหน้า, ขยายลึกแบบ PEEL, Collocation เป็นธรรมชาติ และสะอาดไร้จุดผิดไวยากรณ์'
    },
    rubricChecks: [
      { id: 't2-both', criterion: 'TA/TR', label: { en: 'Explores BOTH views fairly AND states own opinion clearly in Intro & Conclusion', th: 'อภิปรายครบทั้งสองมุมอย่างยุติธรรมและระบุจุดยืนของตัวเองชัดทั้ง Intro และ Conclusion' } },
      { id: 't2-peel', criterion: 'CC', label: { en: 'Each body paragraph develops ONE central argument deeply (Point → Explain → Example → Link)', th: 'แต่ละย่อหน้าขยายเพียง 1 แก่นหลักให้ลึกด้วยโครง PEEL' } },
      { id: 't2-nofake', criterion: 'TA/TR', label: { en: 'Uses grounded real-world examples (zero fabricated survey percentages)', th: 'ใช้ตัวอย่างโลกจริงที่น่าเชื่อถือ ไม่แต่งสถิติปลอม' } },
      { id: 't2-lr', criterion: 'LR', label: { en: 'Natural academic collocations and hedging (tends to, rarely, chronic congestion)', th: 'ใช้ Collocation และคำชั่งน้ำหนักเป็นธรรมชาติ' } },
      { id: 't2-gra', criterion: 'GRA', label: { en: 'Mixes concessive/relative clauses cleanly with zero Thai L1 leaks (a/an/the, SVA, comma splices)', th: 'ใช้ประโยคซับซ้อนหลากหลายและตรวจอุด 6 จุดผิดคนไทยเรียบร้อย' } }
    ]
  }
];

export const IELTS_SPEAKING_PROMPTS: IeltsSpeakingPrompt[] = [
  {
    id: 'ielts-sp-p1',
    part: 1,
    title: {
      en: 'Part 1 · Work, Commuting & Daily Routines (3-Beat Natural Rhythm)',
      th: 'Part 1 · การงาน การเดินทาง และกิจวัตรประจำวัน (จังหวะ 3 ท่อน)'
    },
    prepSec: 0,
    speakSec: 30,
    promptText: 'Do you prefer spending your evenings out with friends or relaxing quietly at home?',
    frameworkSteps: [
      { en: 'Beat 1 (Direct Answer): State a natural preference (or weekday vs. weekend contrast).', th: 'ท่อน 1: ตอบตรง ๆ อย่างเป็นธรรมชาติ (หรือแยกวันธรรมดากับวันหยุด)' },
      { en: 'Beat 2 (Reason): Explain why briefly.', th: 'ท่อน 2: ให้เหตุผลสั้น ๆ ที่สมจริง' },
      { en: 'Beat 3 (Micro-Detail): Add one vivid real habit (~18–25 seconds total).', th: 'ท่อน 3: เติมรายละเอียดจริง 1 อย่าง (รวมราว 18–25 วินาที)' }
    ],
    band6Sample: 'I prefer staying at home because I am tired from work. I watch Netflix and sleep early.',
    band8Model:
      'On weeknights I’m definitely a homebody. After staring at spreadsheets all day, I just want to cook something simple, put on a podcast, and unwind without much noise. That said, by Friday evening I usually get cabin fever, so I love meeting a couple of close friends for dinner somewhere lively.',
    pronunciationFocus: {
      en: 'Release final consonants cleanly in "weeknights", "spreadsheets", "friends", and stress contrast words ("WEEKnights" vs. "FRIday").',
      th: 'ปล่อยเสียงท้ายคำให้ชัดใน weeknights, spreadsheets, friends และเน้นคำเทียบความต่าง WEEKnights กับ FRIday'
    },
    selfChecks: [
      { en: 'Spoke 2–4 natural sentences (~20 sec) without a robotic memorized opener', th: 'พูด 2–4 ประโยค (~20 วินาที) โดยไม่ใช้ประโยคเปิดท่องจำ' },
      { en: 'Included at least one natural contrast marker ("That said," / "Though...")', th: 'มีคำเชื่อมความต่างแบบภาษาพูดธรรมชาติอย่างน้อย 1 จุด' }
    ]
  },
  {
    id: 'ielts-sp-p2',
    part: 2,
    title: {
      en: 'Part 2 Cue Card · A Skill That Took Time to Learn (1m Prep + 2m Talk)',
      th: 'Part 2 Cue Card · ทักษะที่ใช้เวลานานกว่าจะฝึกได้ (เตรียม 1 นาที + พูด 2 นาที)'
    },
    prepSec: 60,
    speakSec: 120,
    promptText: 'Describe a skill that took you a long time to learn.',
    bullets: [
      'what the skill was',
      'where and how you learned it',
      'why it was difficult at first',
      'and explain how you felt once you finally mastered it'
    ],
    frameworkSteps: [
      { en: 'Box 1 Setup (20s · Past): Name the skill, when/where you started, who inspired you.', th: 'ช่อง 1 ปูเรื่อง (20 วิ · อดีต): ทักษะอะไร เริ่มเมื่อไหร่ ใครสอน' },
      { en: 'Box 2 Core Struggle (45s · Past): Specific early mistakes & the turning point that worked.', th: 'ช่อง 2 จุดยาก (45 วิ · อดีต): ปัญหาช่วงแรกและจุดเปลี่ยนที่ทำให้ทำได้' },
      { en: 'Box 3 Impact (30s · Present): How it feels & fits into your life today.', th: 'ช่อง 3 ปัจจุบัน (30 วิ · ปัจจุบัน): ความภูมิใจและบทบาทในชีวิตวันนี้' },
      { en: 'Box 4 Future (25s · Conditional): Next level you’d like to explore.', th: 'ช่อง 4 อนาคต (25 วิ · สมมติ/อนาคต): แผนต่อยอดหรืออยากแนะนำใคร' }
    ],
    band6Sample:
      'I want to talk about swimming. I learned it at a pool near my house when I was young. It was hard because I was scared of water. Now I can swim well and I feel very happy.',
    band8Model:
      'I’d like to talk about learning how to brew a genuinely balanced pour-over coffee using a V60 dripper, which sounds deceptively simple until you actually try it. I picked it up a few years ago while working from home, after a barista friend in Chiang Mai walked me through the basics over a video call. What surprised me was how unforgiving tiny variables were—slightly coarse grounds made the cup painfully sour, while pouring too fast turned it bitter. Eventually I kept a quick log on my phone and adjusted just one variable per morning. After three months, everything clicked, and tasting bright citrus notes from an Ethiopian light roast gave me quiet satisfaction. Today those five unhurried morning minutes are my favorite way to clear my head before work, and if I get a free weekend next year I’d love to take a short roasting workshop.',
    pronunciationFocus: {
      en: 'Keep smooth thought-group pauses (/) and watch /v/ vs /w/ in "variable", "video", "favorite", and "workshop".',
      th: 'เว้นวรรคตามกลุ่มความหมายอย่างเป็นธรรมชาติ และแยกเสียง /v/ กับ /w/ ใน variable, video, favorite, workshop'
    },
    selfChecks: [
      { en: 'Used keywords only during 60s prep and spoke continuously past 1:45–2:00', th: 'จดเฉพาะคีย์เวิร์ดใน 60 วินาที และพูดต่อเนื่องได้เกิน 1:45–2:00 นาที' },
      { en: 'Naturally used Past, Present Perfect, and Future/Conditional tenses', th: 'ใช้ครบทั้งอดีต ปัจจุบัน และอนาคต/เงื่อนไขอย่างเป็นธรรมชาติ' }
    ]
  },
  {
    id: 'ielts-sp-p3',
    part: 3,
    title: {
      en: 'Part 3 Abstract Debate · AI, Work & Lifelong Learning (4-Step Analysis)',
      th: 'Part 3 ถกประเด็นเชิงลึก · AI การทำงาน และการเรียนรู้ตลอดชีวิต (สูตร 4 ขั้น)'
    },
    prepSec: 0,
    speakSec: 50,
    promptText: 'Do you think schools today prepare students effectively for careers that may be reshaped by automation?',
    frameworkSteps: [
      { en: '1. Nuanced Stance: Avoid black-and-white extremes ("Only partially, I’d say...").', th: '1. จุดยืนแบบชั่งน้ำหนัก (เลี่ยงขาว-ดำสุดโต่ง)' },
      { en: '2. Cause: Explain why curricula lag behind fast-moving industries.', th: '2. เหตุผลเบื้องหลัง: ทำไมหลักสูตรมักปรับช้ากว่าเทคโนโลยี' },
      { en: '3. Societal Example: Contrast rote exams vs. project-based critical thinking.', th: '3. ตัวอย่างสังคม: เทียบการสอบท่องจำกับการฝึกคิดวิเคราะห์และแก้โจทย์จริง' },
      { en: '4. Future Implication: What balanced education should look like next decade.', th: '4. มุมมองอนาคต: ทิศทางที่โรงเรียนควรปรับในทศวรรษหน้า' }
    ],
    band6Sample:
      'No, schools only teach old books. AI is very smart now so students must study computer and coding to get good jobs.',
    band8Model:
      'Only partially, I’d argue. Most traditional curricula still reward memorizing fixed procedures and passing standardized exams, which are precisely the routine tasks software automates fastest. Where schools could make a far bigger difference is teaching durable human skills—like evaluating whether an AI-generated answer is actually reliable, collaborating across disciplines, and adapting to unfamiliar problems. We’re already seeing progressive schools blend coding with ethics and open-ended design projects. Of course foundational literacy and math still matter deeply, yet in the coming decade a graduate’s ability to keep re-learning will probably outweigh any single technical tool they mastered at eighteen.',
    pronunciationFocus: {
      en: 'Nail multisyllabic stress: "au-to-MA-tion", "cur-RIC-u-la", "col-LAB-o-rat-ing", "re-LI-a-ble", and release "-ed" in "reshaped", "standardized".',
      th: 'เน้นพยางค์ให้เป๊ะ: au-to-MA-tion, cur-RIC-u-la, col-LAB-o-rat-ing, re-LI-a-ble และปล่อยเสียงท้าย -ed ชัดเจน'
    },
    selfChecks: [
      { en: 'Kept focus on society/schools rather than reverting to personal anecdotes', th: 'ตอบในมุมสังคม/ระบบการศึกษา ไม่หลุดกลับมาเล่าเรื่องส่วนตัวเหมือน Part 1' },
      { en: 'Used hedging ("Only partially", "probably outweigh") and weighed both sides', th: 'ใช้ภาษาชั่งน้ำหนักและมองครบทั้งสองด้านอย่างมีเหตุผล' }
    ]
  }
];
