import type { IeltsLesson } from '../types/ielts';

export const IELTS_WS_LESSONS: IeltsLesson[] = [
  {
    id: 'ielts-writing-t1-academic',
    epNumber: 'EP 05',
    skill: 'WRITING',
    trackScope: 'ACADEMIC_ONLY',
    estMinutes: 24,
    title: {
      en: 'Academic Writing Task 1: Charts, Tables, Maps & Processes for Band 8+',
      th: 'Writing Task 1 (Academic): เขียนกราฟ ตาราง แผนที่ และกระบวนการให้ทะลุ Band 8'
    },
    summary: {
      en: 'Unlock Band 8 in Academic Task 1 (20 mins, 150+ words) with a crystal-clear Overview paragraph, smart data grouping, accurate comparisons, and zero personal opinions.',
      th: 'ปลดล็อก Band 8 ใน Academic Task 1 (20 นาที, 150+ คำ) ด้วยย่อหน้า Overview ที่คมชัด การจัดกลุ่มข้อมูล และการเปรียบเทียบแบบไม่ใส่ความเห็นส่วนตัว'
    },
    mentalModel: {
      en: 'Academic Task 1 is a concise objective executive report (33.3% of Writing). Missing a clear Overview paragraph caps Task Achievement at Band 5.0—no matter how impressive your vocabulary is.',
      th: 'Academic Task 1 คือรายงานสรุปข้อมูลตามข้อเท็จจริง (33.3% ของ Writing) หากไม่มีย่อหน้า Overview ที่ชัดเจน คะแนน Task Achievement จะถูกจำกัดเพดานไว้ที่ Band 5.0 ทันทีแม้ใช้ศัพท์หรูแค่ไหน'
    },
    rubricFocus: [
      { en: 'ACADEMIC ONLY: General Training candidates write a Letter (EP 06) instead of a visual report.', th: 'เฉพาะ ACADEMIC เท่านั้น: ผู้สอบ General Training จะเขียนจดหมาย (EP 06) แทนการบรรยายกราฟ' },
      { en: 'Target 170–195 words in 4 clean paragraphs: Paraphrase → Overview (2–3 big trends, NO micro numbers) → Body 1 → Body 2.', th: 'เป้าหมาย 170–195 คำใน 4 ย่อหน้าสะอาดตา: Paraphrase → Overview (สรุปภาพใหญ่โดยไม่ยัดตัวเลขยิบย่อย) → Body 1 → Body 2' }
    ],
    coreRules: [
      { en: 'Write the Overview right after the 1-sentence Introduction so the examiner sees your big-picture synthesis immediately.', th: 'วางย่อหน้า Overview ต่อจาก Intro ทันที เพื่อให้กรรมการเห็นภาพรวมชัดเจนตั้งแต่ต้น' },
      { en: 'Group data logically (e.g., rising categories vs. falling categories, or highest vs. lowest) instead of listing every single bar mechanically.', th: 'จัดกลุ่มข้อมูลอย่างมีตรรกะ (เช่น กลุ่มขาขึ้น vs ขาลง) แทนการไล่ตัวเลขทุกแท่งแบบหุ่นยนต์' },
      { en: 'For Process Diagrams, use Present Simple Passive ("beans are washed and roasted") + clean stage sequencers; for Maps, match past/present/future tenses accurately.', th: 'แผนภาพกระบวนการใช้ Present Simple Passive + คำเชื่อมลำดับขั้น ส่วนแผนที่ใช้ Tense ให้ตรงช่วงเวลา (อดีต/ปัจจุบัน/อนาคต)' },
      { en: 'NEVER add outside causes or opinions ("probably because of the economy") — report ONLY what is visible.', th: 'ห้ามเดาเหตุผลนอกกราฟหรือใส่ความเห็นส่วนตัวเด็ดขาด ให้รายงานเฉพาะสิ่งที่เห็นในภาพ' }
    ],
    makeovers: [
      {
        label: { en: 'Mechanical Listing vs. Grouped Band 8 Comparison', th: 'ไล่ตัวเลขทีละจุด vs การจัดกลุ่มเปรียบเทียบ Band 8' },
        band6: {
          en: 'In 2010 rail was 15%. In 2015 it was 22%. In 2020 it was 34%. Bus was 40%, then 35%, then 28%.',
          th: '"In 2010 rail was 15%. In 2015 it was 22%. In 2020 it was 34%. Bus was 40%, then 35%, then 28%." (ไล่ตัวเลขทีละปีโดยไม่เทียบสัดส่วน)'
        },
        band8: {
          en: 'Rail usage more than doubled from 15% in 2010 to 34% in 2020, overtaking bus travel, which declined steadily from 40% to 28% over the same decade.',
          th: '"Rail usage more than doubled from 15% in 2010 to 34% in 2020, overtaking bus travel, which declined steadily from 40% to 28% over the same decade." (รวมสัดส่วน จุดแซงหน้า และ relative clause)'
        },
        why: { en: 'Combines ratio language ("more than doubled"), crossover tracking ("overtaking"), and relative clause cohesion.', th: 'รวมภาษาบอกสัดส่วน (more than doubled) จุดตัดแซงหน้า (overtaking) และโครงสร้างประโยคเชื่อมลื่นไหล' }
      }
    ],
    thaiL1Traps: [
      { en: 'Confusing percentage (%) with percentage points (pp): rising from 20% to 30% is a 10-percentage-point rise (or a 50% relative increase), NOT "increased by 10%".', th: 'สับสน % กับ percentage points: เพิ่มจาก 20% เป็น 30% คือเพิ่ม 10 percentage points (หรือเพิ่มขึ้น 50% เทียบฐานเดิม)' }
    ],
    workedExamples: [
      {
        id: 'ielts-ex-w1a',
        tag: 'Academic Task 1 · 2-Sentence Overview',
        trackScope: 'ACADEMIC_ONLY',
        prompt: {
          en: 'Table shows electricity share in Country X (2000 vs 2025): Coal 58% → 24%, Gas 27% → 31%, Solar & Wind 4% → 34%, Hydro 11% → 11%. Write a Band 8.5 Overview.',
          th: 'ตารางสัดส่วนไฟฟ้าประเทศ X (ปี 2000 vs 2025): ถ่านหิน 58% → 24%, ก๊าซ 27% → 31%, โซลาร์และลม 4% → 34%, พลังน้ำ 11% → 11% เขียน Overview ระดับ Band 8.5'
        },
        steps: [
          { title: { en: 'Identify biggest structural shift', th: 'หาจุดเปลี่ยนหลักที่สุด' }, detail: { en: 'Coal plunged from #1 to third while Solar & Wind surged to surpass both coal and gas individually (note: Coal 24% + Gas 31% = 55% combined, so never claim renewables overtook fossil fuels combined!).', th: 'ถ่านหินร่วงจากอันดับ 1 ขณะที่โซลาร์และลมพุ่งแซงทั้งถ่านหินและก๊าซแบบรายแหล่ง (ข้อควรระวัง: ถ่านหิน+ก๊าซรวมกันยังเป็น 55% ห้ามเขียนว่าแซงฟอสซิลรวม)' }, cue: 'Single-source leader' },
          { title: { en: 'Note steady/minor categories', th: 'สรุปกลุ่มที่คงที่/เปลี่ยนน้อย' }, detail: { en: 'Gas edged up moderately and hydropower remained unchanged.', th: 'ก๊าซเพิ่มเล็กน้อย ส่วนพลังน้ำคงที่' }, cue: 'Zero micro numbers in Overview' }
        ],
        answer: {
          en: 'Overall, Country X underwent a decisive shift away from coal toward wind and solar power, which surpassed both coal and natural gas individually to become the single largest electricity source by 2025. By contrast, natural gas rose only modestly, while hydropower’s contribution remained stable.',
          th: 'ตัวอย่าง Overview (Band 8.5): "Overall, Country X underwent a decisive shift away from coal toward wind and solar power, which surpassed both coal and natural gas individually to become the single largest electricity source by 2025. By contrast, natural gas rose only modestly, while hydropower’s contribution remained stable." (สรุปครบ 2 แนวโน้มใหญ่โดยไม่ใส่ตัวเลขยิบย่อย)'
        },
        commonTrap: { en: 'Claiming renewables "overtook fossil fuels" when Coal (24%) + Gas (31%) still total 55%, or speculating about climate policy.', th: 'เผลอเขียนว่าพลังงานหมุนเวียนแซงเชื้อเพลิงฟอสซิลรวม ทั้งที่ถ่านหิน (24%) + ก๊าซ (31%) ยังรวมเป็น 55%' }
      }
    ],
    quickCheck: [
      {
        id: 'ielts-qc-w1a',
        prompt: {
          en: 'What happens to your Academic Writing Task 1 score if you describe every figure accurately but omit an Overview?',
          th: 'จะเกิดอะไรขึ้นหากคุณรายงานตัวเลขใน Academic Task 1 ถูกหมดแต่ไม่ได้เขียนย่อหน้า Overview?'
        },
        options: [
          'No impact if word count exceeds 180',
          'Task Achievement is capped at Band 5.0',
          'Only Grammar loses 0.5',
          'You still score Band 7.5'
        ],
        correctIndex: 1,
        explanation: {
          en: 'Under official IELTS Academic Task 1 rubrics, failing to present a clear overview of main trends/stages caps Task Achievement at Band 5.',
          th: 'ตามเกณฑ์ทางการ หากไม่มีย่อหน้า Overview สรุปแนวโน้มหลัก คะแนน Task Achievement จะถูกจำกัดไม่เกิน Band 5'
        },
        trapNote: { en: 'Always place "Overall, ..." as Paragraph 2 so you never run out of time before writing it.', th: 'วางย่อหน้า Overall เป็นย่อหน้าที่ 2 เสมอ เพื่อกันลืมหรือเขียนไม่ทัน' }
      }
    ],
    examDayChecklist: [
      { en: 'Finish Academic Task 1 strictly at the 20-minute mark so Task 2 (worth 2x) keeps its full 40 minutes.', th: 'จบ Task 1 ให้ตรงเวลา 20 นาทีเสมอ เพื่อรักษาเวลา 40 นาทีเต็มให้ Task 2 ที่มีน้ำหนักเป็น 2 เท่า' }
    ]
  },
  {
    id: 'ielts-writing-t1-gt',
    epNumber: 'EP 06',
    skill: 'WRITING',
    trackScope: 'GT_ONLY',
    estMinutes: 22,
    title: {
      en: 'General Training Writing Task 1: Formal, Semi-Formal & Informal Letters',
      th: 'Writing Task 1 (General Training): เขียนจดหมายครบ 3 โทนและเก็บครบทุก Bullet'
    },
    summary: {
      en: 'Master GT Task 1 (20 mins, 150+ words) by calibrating register accurately across Formal, Semi-Formal, and Informal letters and fully developing all 3 prompt bullets.',
      th: 'พิชิต GT Task 1 (20 นาที, 150+ คำ) ด้วยการคุมระดับภาษา Formal / Semi-Formal / Informal ให้เป๊ะ และขยายครบทั้ง 3 หัวข้อย่อยอย่างเป็นธรรมชาติ'
    },
    mentalModel: {
      en: 'GT Task 1 rewards two things above all: consistent TONE matching the recipient (stranger/manager vs. landlord/colleague vs. close friend) and complete development of ALL THREE bullet points.',
      th: 'หัวใจของ GT Task 1 คือ 2 อย่าง: คุมโทนภาษาให้ตรงกับผู้รับอย่างสม่ำเสมอตลอดฉบับ และขยายความครบทั้ง 3 หัวข้อย่อย (Bullets) โดยไม่ตกหล่นแม้แต่ข้อเดียว'
    },
    rubricFocus: [
      { en: 'GENERAL TRAINING ONLY: Academic candidates write a visual data report (EP 05) instead of a letter.', th: 'เฉพาะ GENERAL TRAINING เท่านั้น: ผู้สอบ Academic จะเขียนบรรยายกราฟ/แผนภาพ (EP 05) แทน' },
      { en: 'Missing or barely mentioning 1 of the 3 bullets drops Task Achievement to Band 5–6 immediately.', th: 'หากลืมหรือแตะแค่ผิวเผินเพียง 1 ใน 3 Bullets คะแนน Task Achievement จะร่วงเหลือ Band 5–6 ทันที' }
    ],
    coreRules: [
      { en: 'Formal (unknown recipient / complaint / application): "Dear Sir or Madam," → NO contractions → "Yours faithfully,".', th: 'Formal (ไม่รู้จักชื่อผู้รับ/ร้องเรียน/สมัครงาน): Dear Sir or Madam → ไม่ใช้รูปย่อ (I’m/can’t) → ลงท้าย Yours faithfully' },
      { en: 'Semi-Formal (named landlord, HR manager, neighbor): "Dear Mr. Carter," → polite & clear → "Yours sincerely," or "Kind regards,".', th: 'Semi-Formal (รู้จักชื่อ เช่น เจ้าของบ้าน/หัวหน้า/เพื่อนบ้าน): Dear Mr./Ms. + นามสกุล → สุภาพชัดเจน → ลงท้าย Yours sincerely / Kind regards' },
      { en: 'Informal (close friend / family): "Hi Ben," → natural contractions & warm idioms → "Best," or "See you soon,".', th: 'Informal (เพื่อนสนิท/ครอบครัว): Hi + ชื่อเล่น → ใช้รูปย่อและสำนวนเป็นกันเองได้ → ลงท้าย Best / Speak soon' },
      { en: 'Give each of the 3 prompt bullets its own dedicated short paragraph (2–3 concrete sentences each) for effortless clarity.', th: 'แบ่ง 1 ย่อหน้าสั้น (2–3 ประโยคชัดเจน) ต่อ 1 Bullet เพื่อให้อ่านง่ายและครบทุกประเด็น 100%' }
    ],
    makeovers: [
      {
        label: { en: 'Register Clash vs. Clean Formal Tone', th: 'โทนภาษาปนกัน vs โทนทางการที่สม่ำเสมอ' },
        band6: {
          en: 'Dear Sir or Madam, I’m super annoyed cuz the Wi-Fi at your hotel didn’t work at all! Cheers, Somchai.',
          th: '"Dear Sir or Madam, I’m super annoyed cuz the Wi-Fi at your hotel didn’t work at all! Cheers, Somchai." (คำขึ้นต้นทางการแต่ใช้สแลงและ Cheers ปนกัน)'
        },
        band8: {
          en: 'Dear Sir or Madam, I am writing to express my disappointment regarding the unreliable internet service during my recent stay from 10 to 13 November. I would appreciate a prompt review of my billing statement. Yours faithfully, Somchai S.',
          th: '"Dear Sir or Madam, I am writing to express my disappointment regarding the unreliable internet service during my recent stay from 10 to 13 November. I would appreciate a prompt review of my billing statement. Yours faithfully, Somchai S." (คงโทนทางการสม่ำเสมอตลอดฉบับ)'
        },
        why: { en: 'Consistent tone from greeting to sign-off is an explicit Band 7–8 GT Task Achievement criterion.', th: 'ความสม่ำเสมอของโทนภาษาตั้งแต่คำขึ้นต้นจนลงท้ายคือเกณฑ์ Band 7–8 ของ GT โดยตรง' }
      }
    ],
    thaiL1Traps: [
      { en: 'Writing overly stiff textbook phrases ("I hope this letter finds you in the pink of health") in an informal letter to a friend.', th: 'ใช้ประโยคท่องจำแข็งทื่อในจดหมายถึงเพื่อนสนิท ทำให้ฟังดูไม่เป็นธรรมชาติและเสียคะแนน Tone' }
    ],
    workedExamples: [
      {
        id: 'ielts-ex-w1g',
        tag: 'GT Task 1 · Semi-Formal Opening & Bullet Map',
        trackScope: 'GT_ONLY',
        prompt: {
          en: 'Write to your apartment manager (Ms. Reed) about a noisy elevator near your unit: (1) explain the problem, (2) describe how it affects you, (3) suggest what should be done.',
          th: 'เขียนจดหมายถึงผู้จัดการอาคาร (Ms. Reed) เรื่องลิฟต์เสียงดังใกล้ห้อง: (1) อธิบายปัญหา (2) ผลกระทบ (3) ข้อเสนอแนวทางแก้ไข'
        },
        steps: [
          { title: { en: 'Choose register', th: 'เลือกโทนภาษา' }, detail: { en: 'Named building manager → Semi-Formal ("Dear Ms. Reed," / "Kind regards,").', th: 'รู้จักชื่อผู้จัดการอาคาร → โทน Semi-Formal' }, cue: 'Semi-Formal' },
          { title: { en: 'Map 3 balanced body paragraphs', th: 'วาง 3 ย่อหน้าให้ตรง 3 Bullets' }, detail: { en: 'P1: Metallic rattling since Tuesday night. P2: Disrupts sleep & morning video calls. P3: Request technician inspection and temporary quiet-hours adjustment.', th: 'P1 เสียงดังตั้งแต่คืนวันอังคาร P2 รบกวนการนอนและประชุมเช้า P3 ขอช่างตรวจสอบด่วน' }, cue: '100% bullet coverage' }
        ],
        answer: {
          en: 'Dear Ms. Reed, I am writing from Apartment 6B to report a persistent mechanical noise coming from the north elevator shaft since Tuesday evening, which has disrupted sleep and morning calls; could you please arrange a technician inspection this week? Kind regards, Alex Tan.',
          th: 'ตัวอย่างโครงเปิด-ปิด (Semi-Formal): "Dear Ms. Reed, I am writing from Apartment 6B to report a persistent mechanical noise coming from the north elevator shaft since Tuesday evening, which has disrupted sleep and morning calls; could you please arrange a technician inspection this week? Kind regards, Alex Tan." (เปิดโทนสุภาพ ระบุปัญหา ผลกระทบ และข้อเสนอครบทั้ง 3 Bullets)'
        },
        commonTrap: { en: 'Using "Dear Sir or Madam" when the prompt implies a known manager/landlord, or forgetting the 3rd bullet.', th: 'ใช้ Dear Sir or Madam กับคนที่รู้จักชื่อ หรือลืมขยายหัวข้อที่ 3 (ข้อเสนอแนะ)' }
      }
    ],
    quickCheck: [
      {
        id: 'ielts-qc-w1g',
        prompt: {
          en: 'If you open a Formal General Training letter with "Dear Sir or Madam,", which sign-off matches standard English convention?',
          th: 'หากขึ้นต้นจดหมาย Formal ด้วย "Dear Sir or Madam," ควรลงท้ายด้วยคำใดตามมาตรฐานภาษาอังกฤษ?'
        },
        options: ['Yours sincerely,', 'Yours faithfully,', 'See you soon,', 'Cheers,'],
        correctIndex: 1,
        explanation: {
          en: 'Use "Yours faithfully," when you do NOT know the recipient’s name ("Dear Sir or Madam,"), and "Yours sincerely," when you DO ("Dear Ms. Reed,").',
          th: 'ใช้ Yours faithfully เมื่อไม่ทราบชื่อผู้รับ (Dear Sir or Madam) และใช้ Yours sincerely เมื่อระบุชื่อ (Dear Ms. Reed)'
        },
        trapNote: { en: 'Mixing "Dear Sir or Madam" with "Cheers" signals poor register control.', th: 'ใช้คำขึ้นต้นทางการคู่กับคำลงท้ายแบบเพื่อนจะถูกหักคะแนน Tone ทันที' }
      }
    ],
    examDayChecklist: [
      { en: 'Verify every single plural in the prompt bullets (e.g., "suggest ways" = give at least TWO suggestions!).', th: 'เช็กคำพหูพจน์ใน Bullets เช่น "suggest ways" ต้องเสนออย่างน้อย 2 แนวทาง' }
    ]
  },
  {
    id: 'ielts-writing-t2-blueprint',
    epNumber: 'EP 07',
    skill: 'WRITING',
    trackScope: 'SHARED',
    estMinutes: 25,
    title: {
      en: 'Writing Task 2 Blueprint: All 5 Essay Types, Thesis Clarity & PEEL Depth',
      th: 'Writing Task 2: โครงสร้างเรียงความทุกแนว การวาง Thesis และขยายไอเดียให้ลึก'
    },
    summary: {
      en: 'Command 66.7% of your Writing score (40 mins, 250+ words) with the 5–30–5 clock, exact stance control across all 5 essay types, and deep PEEL paragraphs.',
      th: 'คุมน้ำหนักคะแนน 66.7% ของ Writing (40 นาที, 250+ คำ) ด้วยนาฬิกา 5–30–5 นาที การวางจุดยืนครบ 5 แนว และย่อหน้าลึกแบบ PEEL'
    },
    mentalModel: {
      en: 'Band 8 Task 2 essays do NOT list 5 shallow bullet points or rely on memorized cliches ("every coin has two sides"). They defend ONE crisp position across 4 clean paragraphs (270–310 words), developing 1 central idea deeply per body paragraph.',
      th: 'เรียงความ Band 8 ไม่ยัดไอเดียตื้น ๆ 5 ข้อและไม่ใช้ประโยคท่องจำ แต่ยืนจุดยืนคมชัดใน 4 ย่อหน้า (270–310 คำ) โดยขยายเพียง 1 แก่นหลักต่อย่อหน้าให้ลึกและเชื่อมโยงด้วยเหตุผลจริง'
    },
    rubricFocus: [
      { en: 'Shared by Academic & GT — Task 2 carries DOUBLE the weight (66.7%) of Task 1.', th: 'สอบเหมือนกันทั้ง Academic และ GT โดยมีน้ำหนักคะแนนเป็น 2 เท่าของ Task 1 (66.7%)' },
      { en: 'Task Response requires answering EVERY part of the prompt explicitly (both views? outweigh? both direct questions?).', th: 'Task Response ต้องตอบครบทุกคำถามย่อยของโจทย์ หากหลุดครึ่งหนึ่งคะแนนจะติดเพดาน Band 5' }
    ],
    coreRules: [
      { en: 'Spend Minutes 0–5 planning Thesis + Body 1 + Body 2 before typing a single word; reserve Minutes 35–40 strictly for proofreading.', th: 'ใช้นาที 0–5 วางโครง Thesis + Body 1 + Body 2 ก่อนเริ่มพิมพ์ และกันนาที 35–40 ไว้ตรวจแก้คำผิดเสมอ' },
      { en: 'Match structure to prompt type: Opinion, Discuss Both + Opinion, Advantages/Disadvantages (Outweigh), Problem/Solution, or Two-Part Question.', th: 'เลือกโครงสร้างให้ตรงแนวคำถามทั้ง 5 แบบ ห้ามใช้แพตเทิร์นเดียวครอบจักรวาล' },
      { en: 'Build each body paragraph with PEEL: Point (1 clear claim) → Explain (why/how mechanism) → Example (realistic real-world support, NO fake percentages) → Link back to thesis.', th: 'สร้างย่อหน้าเนื้อหาด้วย PEEL: ประโยคหลัก → อธิบายกลไกเหตุ-ผล → ตัวอย่างจริง (ห้ามแต่งสถิติปลอม) → เชื่อมกลับจุดยืน' }
    ],
    makeovers: [
      {
        label: { en: 'Fake Stat Listing vs. Grounded PEEL Depth', th: 'แต่งสถิติปลอมและไล่ข้อตื้น ๆ vs การขยายความแบบ PEEL' },
        band6: {
          en: 'Firstly, public transit is cheap. Secondly, it cuts traffic. According to a 2024 survey, 82% of citizens love trains.',
          th: '"Firstly, public transit is cheap. Secondly, it cuts traffic. According to a 2024 survey, 82% of citizens love trains." (ไล่ข้อตื้น ๆ + แต่งสถิติปลอม)'
        },
        band8: {
          en: 'A single metro line moves thousands of passengers within the same urban footprint, removing tens of thousands of single-occupancy cars. In dense hubs such as Tokyo and Singapore, punctual rail networks persuade even affluent drivers to commute by train.',
          th: '"A single metro line moves thousands of passengers within the same urban footprint... In dense hubs such as Tokyo and Singapore, punctual rail networks persuade even affluent drivers to commute by train." (อธิบายกลไก + ตัวอย่างจริง)'
        },
        why: { en: 'Examiners recognize fabricated percentages instantly; grounded real-world examples prove authentic Task Response.', th: 'กรรมการจับสถิติปลอมได้ทันที ตัวอย่างโลกจริงที่มีเหตุผลรองรับได้คะแนน Task Response สูงกว่ามาก' }
      }
    ],
    thaiL1Traps: [
      { en: 'Writing "It has both advantages and disadvantages" without declaring which side outweighs when the prompt explicitly asks "Do the advantages outweigh the disadvantages?".', th: 'เขียนแค่ว่ามีทั้งข้อดีและข้อเสียโดยไม่ฟันธงว่าฝั่งไหนมากกว่าเมื่อโจทย์ถามคำว่า "outweigh"' }
    ],
    workedExamples: [
      {
        id: 'ielts-ex-w2',
        tag: 'Task 2 · Discuss Both Views + Own Opinion',
        trackScope: 'SHARED',
        prompt: {
          en: 'Some believe governments should invest in public transit; others argue expanding highways reduces congestion better. Discuss both views and give your own opinion.',
          th: 'บางคนเชื่อว่ารัฐควรลงทุนขนส่งสาธารณะ อีกฝ่ายเชื่อว่าขยายถนนแก้รถติดได้ดีกว่า จงอภิปรายทั้งสองมุมและให้ความเห็นของคุณ'
        },
        steps: [
          { title: { en: 'Intro (2 sentences)', th: 'คำนำ 2 ประโยค' }, detail: { en: 'Paraphrase the debate + declare unmistakable thesis favoring public transit.', th: 'เกริ่นประเด็นใหม่ + ฟันธงสนับสนุนขนส่งสาธารณะ' }, cue: 'Clear position from line 2' },
          { title: { en: 'Body 1 (Other view + limit)', th: 'ย่อหน้า 1 (มุมอีกฝ่ายอย่างเป็นธรรม)' }, detail: { en: 'Explain highway freight/suburban capacity, then note induced demand limits long-term relief.', th: 'อธิบายประโยชน์ด้านโลจิสติกส์แล้วชี้ข้อจำกัดเรื่องรถยิ่งเพิ่มเมื่อถนนกว้างขึ้น' }, cue: 'Balanced nuance' },
          { title: { en: 'Body 2 (Your view — PEEL)', th: 'ย่อหน้า 2 (มุมของคุณแบบ PEEL)' }, detail: { en: 'High-capacity rail moves far more people per lane + Singapore/Tokyo example + air/cost co-benefits.', th: 'ชี้ความจุต่อพื้นที่ + ตัวอย่างสิงคโปร์/โตเกียว + ผลพลอยได้ลดมลพิษ' }, cue: 'Deep development' }
        ],
        answer: {
          en: '4-paragraph essay (~280 words) with clear thesis in Intro, fair exploration of highways in Body 1, deep PEEL defense of mass transit in Body 2, and clean restatement in Conclusion.',
          th: 'เรียงความ 4 ย่อหน้า (~280 คำ) ที่วางจุดยืนชัดเจนตั้งแต่ Intro อภิปรายฝั่งถนนอย่างยุติธรรมใน Body 1 ขยายฝั่งรถไฟฟ้าแบบ PEEL ใน Body 2 และสรุปย้ำจุดยืนใน Conclusion'
        },
        commonTrap: { en: 'Hiding your own opinion until the final sentence of the Conclusion (caps Task Response at Band 6).', th: 'เก็บความเห็นตัวเองไปโผล่แค่ประโยคสุดท้ายของบทสรุป ทำให้จุดยืนไม่ชัดตลอดเรื่อง' }
      }
    ],
    quickCheck: [
      {
        id: 'ielts-qc-w2',
        prompt: {
          en: 'What is the ideal target word range for a Band 8.0+ Writing Task 2 essay?',
          th: 'จำนวนคำที่เหมาะที่สุดสำหรับเรียงความ Writing Task 2 ระดับ Band 8.0+ คือเท่าไร?'
        },
        options: ['150–180 words', '200–240 words', '270–310 words', '450–550 words'],
        correctIndex: 2,
        explanation: {
          en: '270–310 words safely exceeds the 250-word minimum while leaving 5 minutes to proofread and keeping grammar clean.',
          th: '270–310 คำเกินเกณฑ์ขั้นต่ำ 250 คำอย่างปลอดภัย ขยายไอเดียได้ลึกพอ และยังเหลือ 5 นาทีสุดท้ายไว้ตรวจคำผิด'
        },
        trapNote: { en: 'Writing 450+ words rarely boosts your band; it usually multiplies careless grammar slips.', th: 'เขียนยาวเกิน 450 คำมักทำให้พลาดไวยากรณ์เยอะขึ้นและไม่เหลือเวลาตรวจทาน' }
      }
    ],
    examDayChecklist: [
      { en: 'Check the computer word counter before submitting: confirm >= 260 words with zero memorized clichés.', th: 'ตรวจตัวนับคำบนหน้าจอคอมพิวเตอร์ให้เกิน 260 คำ และตัดสำนวนท่องจำออกทั้งหมด' }
    ]
  },
  {
    id: 'ielts-writing-lexis-grammar',
    epNumber: 'EP 08',
    skill: 'WRITING',
    trackScope: 'SHARED',
    estMinutes: 22,
    title: {
      en: 'Band 8+ Vocabulary, Collocations & Eliminating Thai-Speaker Grammar Leaks',
      th: 'คำศัพท์ Collocation ระดับ Band 8+ และการอุดรอยรั่วไวยากรณ์ที่คนไทยพลาดบ่อย'
    },
    summary: {
      en: 'Upgrade Lexical Resource with natural academic collocations instead of forced synonyms, and fix the top 6 Thai L1 grammar leaks in a 4-pass 5-minute audit.',
      th: 'ยกระดับคำศัพท์ด้วย Collocation ที่เป็นธรรมชาติแทนการยัดศัพท์หรู และอุดรอยรั่วไวยากรณ์คนไทย 6 จุดใน 5 นาทีสุดท้าย'
    },
    mentalModel: {
      en: 'Half of Writing and Speaking (50%) comes from Lexical Resource + Grammatical Range & Accuracy. Band 8 rewards natural collocations and error-free clauses—NOT obscure C2 words jammed into broken grammar.',
      th: 'ครึ่งหนึ่งของคะแนน Writing และ Speaking มาจากศัพท์และไวยากรณ์ Band 8 ให้คะแนนความแม่นยำของ Collocation และประโยคที่สะอาดไร้จุดผิด ไม่ใช่ศัพท์หายากที่วางผิดบริบท'
    },
    rubricFocus: [
      { en: 'Lexical Resource Band 8: skillful use of less common lexical items with natural collocation and style.', th: 'Lexical Resource Band 8: ใช้คำศัพท์เฉพาะทางอย่างเป็นธรรมชาติ ถูกคู่คำ (Collocation) และตรงระดับภาษา' },
      { en: 'GRA Band 8: wide range of structures where the majority of sentences are error-free.', th: 'GRA Band 8: โครงสร้างประโยคหลากหลาย โดยประโยคส่วนใหญ่ถูกต้องแม่นยำไร้จุดผิด' }
    ],
    coreRules: [
      { en: 'Learn verbs + nouns as pairs: "allocate funding", "curb emissions", "narrow disparities", "alleviate congestion".', th: 'จำคำศัพท์เป็นคู่กริยา+นาม (Collocation): allocate funding, curb emissions, narrow disparities, alleviate congestion' },
      { en: 'Master 6 versatile Band 8 structures: concessive (While...), non-defining relative (..., which...), participle clauses, 2nd conditionals, nominalization, and clean passive voice.', th: 'ใช้ 6 โครงสร้างประโยคซับซ้อนที่คุ้มที่สุด: While..., ..., which..., Participle, Conditional, Nominalization และ Passive' },
      { en: 'Eliminate the 6 Thai L1 leaks: missing a/an/the, uncountable -s (informations/equipments), SVA after "of", "Although... but", comma splices (", however"), and word-form swaps.', th: 'อุด 6 รอยรั่วคนไทย: ลืม a/an/the, เติม -s ให้คำนามนับไม่ได้, SVA หลัง of, ใช้ Although คู่ but, Comma Splice และสลับ Word Form' }
    ],
    makeovers: [
      {
        label: { en: 'Thai L1 Leaks + Forced Word vs. Clean Band 8.5', th: 'จุดผิดคนไทย + ศัพท์ฝืน vs ประโยค Band 8.5 สะอาดตา' },
        band6: {
          en: 'Although online course is convenient, but poor family do not have enough equipments, therefore the gap become wider.',
          th: '"Although online course is convenient, but poor family do not have enough equipments, therefore the gap become wider." (คำเชื่อมซ้อน + ลืม article + equipments + comma splice + SVA)'
        },
        band8: {
          en: 'While online courses offer remarkable flexibility, low-income households often lack reliable devices; as a result, unequal digital access risks widening the achievement gap.',
          th: '"While online courses offer remarkable flexibility, low-income households often lack reliable devices; as a result, unequal digital access risks widening the achievement gap." (ประโยคสะอาด 100% + Collocation ธรรมชาติ)'
        },
        why: { en: 'Zero grammatical errors + precise natural collocations ("reliable devices", "widening the achievement gap").', th: 'ถูกต้อง 100% ทุกอนุประโยคพร้อมคู่คำธรรมชาติระดับ Band 8.5' }
      }
    ],
    thaiL1Traps: [
      { en: 'Never join two independent clauses with ", however," or ", therefore," — use "; however," or start a new sentence.', th: 'ห้ามเชื่อมประโยคเต็มสองประโยคด้วย ", however," เด็ดขาด ให้ใช้ "; however," หรือขึ้นประโยคใหม่' },
      { en: 'IELTS uncountables NEVER take -s: information, advice, research, equipment, evidence, transport, traffic, pollution.', th: 'คำนามนับไม่ได้ห้ามเติม -s: information, advice, research, equipment, evidence, transport, traffic, pollution' }
    ],
    workedExamples: [
      {
        id: 'ielts-ex-w8',
        tag: 'Grammar Audit · Fixing 5 Thai L1 Leaks',
        trackScope: 'SHARED',
        prompt: {
          en: 'Debug all 5 errors in this Band 6 sentence: "Because traffic congestion in big city are severe, so many commuter waste valuable times every day."',
          th: 'แก้ให้ครบทั้ง 5 จุดผิดในประโยคนี้: "Because traffic congestion in big city are severe, so many commuter waste valuable times every day."'
        },
        steps: [
          { title: { en: 'Remove double connector', th: 'ลบคำเชื่อมซ้อน' }, detail: { en: 'Drop "so" when using "Because".', th: 'มี Because แล้วต้องตัด so ออก' }, cue: 'Because X, Y' },
          { title: { en: 'Fix SVA & plural nouns', th: 'แก้ SVA และเอกพจน์/พหูพจน์' }, detail: { en: 'Head noun "congestion" is singular → "is"; "big cities" & "many commuters" are plural.', th: 'ประธานหลักคือ congestion (เอกพจน์ → is); big cities และ many commuters เป็นพหูพจน์' }, cue: 'is / cities / commuters' },
          { title: { en: 'Fix uncountable noun', th: 'แก้คำนามนับไม่ได้' }, detail: { en: '"time" (duration) is uncountable → "valuable time".', th: 'time ในความหมายระยะเวลานับไม่ได้ ไม่มี -s' }, cue: 'valuable time' }
        ],
        answer: {
          en: 'Because traffic congestion in major cities is severe, many commuters waste valuable time every day.',
          th: 'ประโยคที่แก้ครบทั้ง 5 จุด: "Because traffic congestion in major cities is severe, many commuters waste valuable time every day." (ตัด so, แก้ cities/commuters เป็นพหูพจน์, ผัน is ตาม congestion และตัด -s หลัง time)'
        },
        commonTrap: { en: 'Matching the verb ("are") to the nearest noun ("cities") instead of the head noun ("congestion").', th: 'ผันกริยาตามคำนามที่อยู่ใกล้ที่สุดแทนที่จะผันตามคำนามหลักหน้าบุพบท' }
      }
    ],
    quickCheck: [
      {
        id: 'ielts-qc-w8',
        prompt: {
          en: 'Which sentence is 100% grammatically accurate for Band 8+ GRA?',
          th: 'ประโยคใดถูกต้องตามหลักไวยากรณ์ระดับ Band 8+ ครบทุกจุด?'
        },
        options: [
          'Although electric cars cut emissions, but they remain costly.',
          'Electric cars cut emissions, however they remain costly.',
          'Electric cars cut tailpipe emissions; however, their upfront cost remains high.',
          'Electric cars cut many pollutions and equipments cost.'
        ],
        correctIndex: 2,
        explanation: {
          en: 'Option C uses a semicolon before the conjunctive adverb "however" and clean uncountable/singular agreement.',
          th: 'ข้อ C ใช้เครื่องหมาย semicolon หน้า however ได้ถูกต้องและไม่มีคำเชื่อมซ้อนหรือคำนามนับไม่ได้ผิดรูป'
        },
        trapNote: { en: 'Options A and B are the two most frequent Thai L1 sentence-boundary errors.', th: 'ข้อ A (Although...but) และข้อ B (comma splice) คือ 2 จุดผิดที่พบบ่อยที่สุดในกระดาษคำตอบคนไทย' }
      }
    ],
    examDayChecklist: [
      { en: 'Run a 4-pass scan in the final 5 minutes: (1) Articles/Plurals → (2) SVA/Tenses → (3) Semicolons/Connectors → (4) Repetition.', th: 'สแกน 4 รอบใน 5 นาทีสุดท้าย: (1) Articles/พหูพจน์ → (2) SVA/Tense → (3) เครื่องหมายวรรคตอน/คำเชื่อม → (4) คำซ้ำ' }
    ]
  },
  {
    id: 'ielts-speaking-p1-p2',
    epNumber: 'EP 09',
    skill: 'SPEAKING',
    trackScope: 'SHARED',
    estMinutes: 22,
    title: {
      en: 'Speaking Parts 1 & 2: Natural Fluency & The 2-Minute Cue Card Engine',
      th: 'Speaking พาร์ท 1–2: พูดคล่องเป็นธรรมชาติและสูตรเล่า Cue Card 2 นาทีแบบไม่ตัน'
    },
    summary: {
      en: 'Replace memorized scripts with 3-beat natural Part 1 answers, a 60-second 4-box keyword grid, and a Past-to-Future Part 2 story arc that fills 2 full minutes effortlessly.',
      th: 'เลิกท่องสคริปต์แล้วใช้จังหวะตอบ Part 1 แบบ 3 ท่อน ตารางคีย์เวิร์ด 4 ช่องใน 60 วินาที และโครงเล่าเรื่อง 2 นาทีเต็มแบบไม่ตัน'
    },
    mentalModel: {
      en: 'IELTS Speaking is a live human conversation, NOT a memorized speech contest. Examiners detect rehearsed templates within seconds. Natural pace, vivid real details, and effortless tense shifts beat fast robotic speech every time.',
      th: 'IELTS Speaking คือบทสนทนากับคนจริง ไม่ใช่การประกวดท่องสุนทรพจน์ กรรมการจับคำตอบท่องจำได้ในไม่กี่วินาที จังหวะพูดสบาย ๆ มีรายละเอียดจริง และเปลี่ยน Tense คล่อง ชนะการพูดเร็วแบบหุ่นยนต์เสมอ'
    },
    rubricFocus: [
      { en: 'Shared by Academic & GT — 11–14 minute face-to-face or video-call interview, 4 equal criteria (25% each).', th: 'สอบเหมือนกันทั้ง Academic และ GT (11–14 นาที) ประเมิน 4 เกณฑ์เท่ากันเกณฑ์ละ 25%' },
      { en: 'Getting gently stopped by the examiner at 2:00 in Part 2 is a POSITIVE signal of sustained fluency.', th: 'หากกรรมการพูด "Thank you" เพื่อตัดจบตอนครบ 2 นาทีใน Part 2 ถือเป็นสัญญาณดีมาก แปลว่าคุณพูดได้ต่อเนื่องเต็มเวลา' }
    ],
    coreRules: [
      { en: 'Part 1 (2–4 sentences / ~20 sec): Direct answer → Specific reason or past/present contrast → Concrete micro-detail.', th: 'Part 1 (2–4 ประโยค / ~20 วินาที): ตอบตรงประเด็น → เหตุผลหรือเทียบอดีต/ปัจจุบัน → รายละเอียดเล็ก ๆ ที่เห็นภาพ' },
      { en: 'Part 2 1-Minute Prep: Draw a 4-box cross with KEYWORDS ONLY (never full sentences): Setup (Past) → Core Moment → Impact (Present) → Future/Hypothetical.', th: 'เตรียม Part 2 ใน 1 นาที: วาดกากบาท 4 ช่องจดเฉพาะคีย์เวิร์ด (ห้ามเขียนประโยคเต็ม): ปูเรื่อง → เหตุการณ์หลัก → ผลกระทบปัจจุบัน → อนาคต/สมมติ' },
      { en: 'Use natural spoken discourse markers ("Honestly,", "That said,", "Looking back,") — NEVER stiff essay linkers ("Moreover,", "In conclusion,").', th: 'ใช้คำเชื่อมภาษาพูดธรรมชาติ (Honestly, That said, Looking back) เลี่ยงคำเชื่อมเรียงความแข็งทื่อ (Moreover, In conclusion)' }
    ],
    makeovers: [
      {
        label: { en: 'Part 1 Short Answer vs. Natural 3-Beat Band 8.5', th: 'คำตอบสั้นห้วน vs คำตอบ 3 จังหวะระดับ Band 8.5' },
        band6: { en: 'Yes, I like coffee. I drink it every morning because I am sleepy.', th: '"Yes, I like coffee. I drink it every morning because I am sleepy." (สั้นห้วนและซ้ำคำพื้นฐาน)' },
        band8: { en: 'I’m definitely a coffee person. I usually brew a quick pour-over before opening my laptop—mostly because the routine helps me wake up properly, though I try to cut myself off after 2 p.m. so I can sleep well.', th: '"I’m definitely a coffee person. I usually brew a quick pour-over before opening my laptop—mostly because the routine helps me wake up properly, though I try to cut myself off after 2 p.m. so I can sleep well." (ธรรมชาติพร้อมรายละเอียดและ contrast ใน ~18 วิ)' },
        why: { en: 'Shows natural phrasing ("coffee person", "cut myself off"), compound clause flow, and authentic conversational rhythm.', th: 'ได้ทั้งสำนวนธรรมชาติ โครงสร้างประโยคเชื่อม และจังหวะสนทนาที่เหมือนคุยกับคนจริง' }
      }
    ],
    thaiL1Traps: [
      { en: 'Freezing in silence for 5 seconds when given an unfamiliar Cue Card instead of using an honest pivot ("I’m not a huge expert on X, yet one example that stands out is...").', th: 'เงียบนิ่งเมื่อได้หัวข้อที่ไม่ถนัด แทนที่จะออกตัวแบบเป็นธรรมชาติแล้วโยงเข้าประสบการณ์ที่ใกล้เคียง' }
    ],
    workedExamples: [
      {
        id: 'ielts-ex-s1',
        tag: 'Part 2 · 60-Second 4-Box Keyword Grid',
        trackScope: 'SHARED',
        prompt: {
          en: 'Cue Card: "Describe a skill that took you a long time to learn." Build a 60-second keyword grid that naturally uses Past, Present, and Conditional tenses.',
          th: 'Cue Card: "เล่าถึงทักษะที่ใช้เวลานานกว่าจะฝึกสำเร็จ" วางคีย์เวิร์ด 4 ช่องใน 60 วินาทีให้ครอบคลุมอดีต-ปัจจุบัน-อนาคต'
        },
        steps: [
          { title: { en: 'Box 1: Setup (20s · Past)', th: 'ช่อง 1: ปูเรื่อง (20 วิ · อดีต)' }, detail: { en: 'V60 pour-over coffee / WFH / barista friend in Chiang Mai.', th: 'ชงกาแฟดริป V60 / ช่วง WFH / เพื่อนบาริสต้าเชียงใหม่' }, cue: 'Past simple + used to' },
          { title: { en: 'Box 2: Core Struggle (45s · Past)', th: 'ช่อง 2: จุดยากและการแก้ (45 วิ · อดีต)' }, detail: { en: 'Grind size & pour speed / sour vs bitter / kept phone logbook.', th: 'เบอร์บดและสปีดน้ำ / เปรี้ยว-ขม / จดสูตรในมือถือทีละตัวแปร' }, cue: 'Vivid narrative' },
          { title: { en: 'Box 3 & 4: Impact + Future (55s)', th: 'ช่อง 3–4: ผลวันนี้ + อนาคต (55 วิ)' }, detail: { en: 'Morning focus ritual (Present Perfect) + want to try small-batch roasting workshop (Conditional).', th: 'กลายเป็นกิจวัตรสร้างสมาธิตอนเช้า + อยากลองเวิร์กชอปคั่วกาแฟ' }, cue: 'Full 2-minute sweep' }
        ],
        answer: {
          en: 'Moving across Setup → Struggle → Present Impact → Future Hypothetical fills 1:55–2:00 seamlessly and triggers Band 8 tense range automatically.',
          th: 'การไล่ครบ 4 ช่อง (ปูเรื่อง → จุดยาก → ปัจจุบัน → อนาคต) ทำให้พูดเต็ม 2 นาทีโดยไม่วนซ้ำและได้ความหลากหลายของ Tense อัตโนมัติ'
        },
        commonTrap: { en: 'Writing full sentences during the 1-minute prep and running out of time on Bullet 2.', th: 'เขียนประโยคเต็มตอนเตรียม 1 นาที จนจดไม่ทันและต้องก้มอ่านกระดาษ' }
      }
    ],
    quickCheck: [
      {
        id: 'ielts-qc-s1',
        prompt: {
          en: 'In Speaking Part 2, what does it mean if the examiner says "Thank you" and stops you at the 2-minute mark?',
          th: 'ใน Speaking Part 2 หากกรรมการพูด "Thank you" เพื่อหยุดคุณตอนครบ 2 นาที แปลว่าอะไร?'
        },
        options: [
          'You failed to finish the story and lose a full band',
          'You spoke too slowly',
          'Normal timing protocol — sustaining fluent speech for the full 2 minutes is a strong positive sign',
          'You missed a cue card bullet'
        ],
        correctIndex: 2,
        explanation: {
          en: 'Examiners must move to Part 3 at 2:00. Reaching 2 minutes smoothly shows strong Fluency & Coherence.',
          th: 'กรรมการมีหน้าที่คุมเวลาให้จบที่ 2 นาที การพูดไหลลื่นจนครบเวลาเป็นสัญญาณบวกด้านความคล่องแคล่ว'
        },
        trapNote: { en: 'Stopping at 45 seconds is what hurts Fluency, not getting stopped at 2:00.', th: 'สิ่งที่ทำให้เสียคะแนนคือพูดตันแล้วหยุดตั้งแต่ 45 วินาที ไม่ใช่การพูดครบ 2 นาที' }
      }
    ],
    examDayChecklist: [
      { en: 'Treat Part 1 like a warm coffee chat — make eye contact, smile, and answer in 2–4 natural sentences.', th: 'มอง Part 1 เหมือนคุยสบาย ๆ สบตา ยิ้ม และตอบ 2–4 ประโยคอย่างเป็นธรรมชาติ' }
    ]
  },
  {
    id: 'ielts-speaking-p3-pronunciation',
    epNumber: 'EP 10',
    skill: 'SPEAKING',
    trackScope: 'SHARED',
    estMinutes: 24,
    title: {
      en: 'Speaking Part 3 & Pronunciation: Abstract Arguments, Stress & Thai L1 Fixes',
      th: 'Speaking พาร์ท 3 & การออกเสียง: ตอบคำถามเชิงลึกและแก้จุดอ่อนเสียงคนไทย'
    },
    summary: {
      en: 'Handle abstract Part 3 debates with the 4-step analytical engine and boost your 25% Pronunciation score by mastering final consonants, word stress, and sentence rhythm.',
      th: 'ตอบคำถามสังคมเชิงลึกใน Part 3 ด้วยสูตร 4 ขั้น และอัปเกรดคะแนนการออกเสียง 25% ด้วยเสียงท้ายคำ การเน้นพยางค์ และจังหวะประโยค'
    },
    mentalModel: {
      en: 'Part 3 zooms out from "you" to "society / generations / policy". And a Thai accent is NEVER penalized at Band 8—what determines Pronunciation is intelligibility: crisp final consonants, accurate word stress, chunking, and lively intonation.',
      th: 'Part 3 เปลี่ยนมุมมองจาก "ตัวคุณ" เป็น "สังคม/คนต่างวัย/นโยบาย" และสำเนียงไทยไม่เคยถูกหักคะแนนใน Band 8 สิ่งที่กรรมการวัดคือความชัดเจน: ไม่กลืนเสียงท้ายคำ เน้นพยางค์ถูก และมีสูง-ต่ำเป็นธรรมชาติ'
    },
    rubricFocus: [
      { en: 'Pronunciation is 25% of Speaking — L1 accent is explicitly permitted at Band 8 when intelligibility stays effortless.', th: 'Pronunciation คิดเป็น 25% ของ Speaking โดยเกณฑ์ Band 8 อนุญาตให้มีสำเนียงภาษาแม่ได้ตราบใดที่ฟังเข้าใจง่ายทุกคำ' },
      { en: 'When examiners push back ("Why do you say that?" / "Don’t some disagree?"), they are actively testing your Band 8–9 ceiling.', th: 'เวลาถูกกรรมการถามจี้หรือแย้งใน Part 3 อย่าตกใจ นั่นคือขั้นตอนมาตรฐานเพื่อดึงศักยภาพระดับ Band 8–9 ของคุณ' }
    ],
    coreRules: [
      { en: 'Use the 4-Step Part 3 Engine (35–50 sec): Nuanced Stance → Underlying Cause → Societal Example → Concession or Future Implication.', th: 'ใช้สูตร Part 3 แบบ 4 ขั้น (35–50 วิ): จุดยืนแบบชั่งน้ำหนัก → เหตุผลเบื้องหลัง → ตัวอย่างระดับสังคม → ข้อยกเว้นหรือแนวโน้มอนาคต' },
      { en: 'Release final consonants & clusters cleanly (-s, -ed, -t, -l, -ks) without adding a heavy Thai vowel ("work-kuh").', th: 'ปล่อยเสียงท้ายคำและควบกล้ำท้ายคำให้ชัด (-s, -ed, -t, -l) โดยไม่เติมสระเกินท้ายคำ' },
      { en: 'Nail high-frequency IELTS word stress: de-VEL-op-ment, en-VI-ron-ment, e-CON-o-my vs. ec-o-NOM-ic, CUMF-ter-bul.', th: 'เน้นพยางค์ให้ถูกในคำฮิต IELTS: de-VEL-op-ment, en-VI-ron-ment, e-CON-o-my / ec-o-NOM-ic, CUMF-ter-bul' },
      { en: 'Use contrastive sentence stress & thought-group chunking instead of flat syllable-by-syllable Thai rhythm.', th: 'เน้นเสียงคำสำคัญในประโยคและเว้นวรรคตามกลุ่มความหมาย แทนการพูดน้ำหนักเท่ากันทุกพยางค์แบบโทนเรียบ' }
    ],
    makeovers: [
      {
        label: { en: 'Personal Part 3 Reply vs. Societal Band 8.5 Analysis', th: 'ตอบ Part 3 แบบเรื่องส่วนตัว vs การวิเคราะห์ระดับสังคม Band 8.5' },
        band6: { en: 'I like working from home because I don’t sit in traffic, though sometimes my boss texts me at night.', th: '"I like working from home because I don’t sit in traffic, though sometimes my boss texts me at night." (ติดกรอบเรื่องส่วนตัว)' },
        band8: { en: 'Remote work has been a double-edged sword depending on company culture. Eliminating long commutes lowers day-to-day burnout for employees, yet working from the living room can blur boundaries unless firms protect a clear right to disconnect.', th: '"Remote work has been a double-edged sword depending on company culture. Eliminating long commutes lowers day-to-day burnout for employees, yet working from the living room can blur boundaries unless firms protect a clear right to disconnect." (ยกระดับสู่มุมมองสังคมและชั่งน้ำหนัก 2 ด้าน)' },
        why: { en: 'Zooms out to society, uses precise hedging ("depending on", "can blur"), and balances both sides smoothly.', th: 'มองภาพสังคม ใช้ภาษาชั่งน้ำหนักอย่างมีชั้นเชิง และเชื่อมเหตุผลครบสองด้าน' }
      }
    ],
    thaiL1Traps: [
      { en: 'Swapping /v/ for /w/ ("wery" instead of "very" — touch top teeth lightly to bottom lip for /v/) and dropping final -s/-ed.', th: 'ออกเสียง /v/ เป็น /w/ (เช่น พูด very เป็น wery) และกลืนเสียงท้าย -s/-ed จนฟังเหมือนผิดไวยากรณ์' }
    ],
    workedExamples: [
      {
        id: 'ielts-ex-s3',
        tag: 'Part 3 · 4-Step Policy Debate',
        trackScope: 'SHARED',
        prompt: {
          en: 'Examiner: "Will traditional bookstores disappear completely in the next twenty years?"',
          th: 'กรรมการ: "ร้านหนังสือแบบดั้งเดิมจะหายไปทั้งหมดในอีก 20 ปีข้างหน้าหรือไม่?"'
        },
        steps: [
          { title: { en: '1. Nuanced Stance', th: '1. จุดยืนแบบชั่งน้ำหนัก' }, detail: { en: '"I suspect they’ll shrink in number rather than vanish altogether."', th: 'คาดว่าจะลดจำนวนลง แต่ไม่หายไปทั้งหมด' }, cue: 'Hedging' },
          { title: { en: '2. Cause', th: '2. เหตุผลเบื้องหลัง' }, detail: { en: 'Online platforms win on price and instant delivery, squeezing high-rent chains.', th: 'อีคอมเมิร์ซได้เปรียบเรื่องราคาและความเร็ว ทำให้ร้านใหญ่แบกค่าเช่าไม่ไหว' }, cue: 'Economic driver' },
          { title: { en: '3. Societal Example & 4. Future', th: '3. ตัวอย่างสังคม & 4. อนาคต' }, detail: { en: 'Independent café-bookstores thrive as curated community spaces for slow browsing and author talks.', th: 'ร้านหนังสืออิสระควบคาเฟ่และพื้นที่จัดกิจกรรมยังคงอยู่รอดในฐานะพื้นที่ชุมชน' }, cue: 'Nuanced close' }
        ],
        answer: {
          en: 'A crisp 40-second analytical response balancing digital convenience against physical community value.',
          th: 'คำตอบเชิงวิเคราะห์ความยาว ~40 วินาทีที่ชั่งน้ำหนักความสะดวกของออนไลน์กับคุณค่าพื้นที่ชุมชนของร้านหนังสือ'
        },
        commonTrap: { en: 'Giving a one-word "Yes" or talking only about your own favorite bookstore.', th: 'ตอบห้วน ๆ หรือเล่าแค่ร้านหนังสือโปรดของตัวเองเหมือน Part 1' }
      }
    ],
    quickCheck: [
      {
        id: 'ielts-qc-s3',
        prompt: {
          en: 'Which pronunciation habit delivers the fastest Band boost for most Thai IELTS candidates?',
          th: 'การฝึกออกเสียงข้อใดช่วยดันคะแนน Pronunciation ของคนไทยขึ้นเร็วที่สุด?'
        },
        options: [
          'Forcing a fake British accent at high speed',
          'Releasing final consonants (-s/-ed/-t/-l), accurate word stress, and natural thought-group chunking',
          'Pronouncing every single syllable with equal loudness',
          'Speaking as quietly as possible'
        ],
        correctIndex: 1,
        explanation: {
          en: 'Clear final consonants preserve grammatical clarity, and accurate word/sentence stress unlocks effortless intelligibility for Band 8+.',
          th: 'การออกเสียงท้ายคำชัดช่วยรักษาความถูกไวยากรณ์ และการเน้นพยางค์/จังหวะประโยคทำให้กรรมการฟังเข้าใจง่ายระดับ Band 8+'
        },
        trapNote: { en: 'Imitating an unfamiliar accent often increases tension and hurts natural fluency.', th: 'การฝืนดัดสำเนียงที่ไม่ถนัดมักทำให้เกร็งและพูดสะดุดกว่าเดิม' }
      }
    ],
    examDayChecklist: [
      { en: 'Warm up your voice for 5 minutes before entering the test room using final-consonant & word-stress sentences.', th: 'วอร์มเสียงภาษาอังกฤษ 5 นาทีก่อนเข้าห้องสอบด้วยประโยคฝึกเสียงท้ายคำและการเน้นพยางค์' }
    ]
  }
];
