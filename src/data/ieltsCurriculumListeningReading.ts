import type { IeltsLesson } from '../types/ielts';

export const IELTS_LR_LESSONS: IeltsLesson[] = [
  {
    id: 'ielts-listening-mechanics',
    epNumber: 'EP 01',
    skill: 'LISTENING',
    trackScope: 'SHARED',
    estMinutes: 20,
    title: {
      en: 'Listening Parts 1–2: Prediction, Maps, Spelling & Distractor Immunity',
      th: 'Listening พาร์ท 1–2: เดาคำก่อนฟัง แผนที่ ตัวสะกด และหนีกับดักเปลี่ยนคำตอบ'
    },
    summary: {
      en: 'Lock in 18–20/20 on Parts 1–2 by predicting word types in the 30-second preview, tracking self-corrections, and navigating maps from the entrance anchor.',
      th: 'เก็บคะแนน 18–20/20 ในพาร์ท 1–2 ด้วยการเดาชนิดคำใน 30 วินาที จับกับดักเปลี่ยนใจ และไล่ทิศทางแผนที่จากจุดเริ่มต้น'
    },
    mentalModel: {
      en: 'In IELTS Listening you hear the recording ONCE only, and the test actively baits passive listeners with first-mention distractors. On the 2026 computer test you get 2 minutes at the end (not 10), so type answers cleanly in real time.',
      th: 'ข้อสอบ Listening เปิดเสียงเพียงรอบเดียวและจงใจวางคำตอบหลอกไว้ก่อนเปลี่ยนใจ การสอบคอมพิวเตอร์ปี 2026 มีเวลาทวนตอนท้ายเพียง 2 นาที จึงต้องพิมพ์คำตอบให้แม่นตั้งแต่ระหว่างฟัง'
    },
    rubricFocus: [
      { en: 'Shared across Academic & General Training — identical 40-question paper and Band curve.', th: 'ใช้ข้อสอบและเกณฑ์คะแนนชุดเดียวกันทั้ง Academic และ General Training (40 ข้อ)' },
      { en: 'Approx. 35+/40 typically reaches Band 8.0 (exact cutoffs vary slightly by test version per ielts.org); dropping 3–4 careless spelling or plural marks in Part 1 costs half a band.', th: 'คะแนนราว 35+/40 มักเทียบเท่า Band 8.0 (เกณฑ์จริงอาจต่างกันเล็กน้อยตามชุดข้อสอบ) หากพลาดตัวสะกดหรือพหูพจน์ใน Part 1 แค่ 3–4 ข้อ คะแนนรวมอาจหล่นทันที 0.5 แบนด์' }
    ],
    coreRules: [
      { en: 'Use the 30-second preview to predict grammar & category: singular noun, plural noun, number, date, or postcode.', th: 'ใช้เวลาอ่านโจทย์ 30 วินาทีเพื่อเดาชนิดคำ: คำนามเอกพจน์/พหูพจน์ ตัวเลข วันที่ หรือรหัสไปรษณีย์' },
      { en: 'Never commit to the first number or day spoken — wait past pivot words (actually, wait, sorry, we moved it to).', th: 'อย่ารีบปักใจเชื่อตัวเลขหรือวันแรกที่ได้ยิน ให้รอผ่านคำเปลี่ยนใจ เช่น actually, wait, sorry, moved to' },
      { en: 'For Map Labeling, anchor your eyes on "You are here / Main Entrance" and check the compass rose before audio starts.', th: 'โจทย์แผนที่ให้ปักสายตาที่จุดเริ่มต้น (Main Entrance / You are here) และเช็กเข็มทิศก่อนเสียงเริ่ม' },
      { en: 'Respect exact word limits (e.g., ONE WORD AND/OR A NUMBER): adding an extra word makes a correct noun wrong.', th: 'คุมจำนวนคำเป๊ะตามสั่ง (เช่น ONE WORD AND/OR A NUMBER) เติมเกินแม้แต่คำเดียวถือว่าผิดทันที' }
    ],
    makeovers: [
      {
        label: { en: 'Self-Correction Trap', th: 'กับดักเปลี่ยนคำตอบกลางประโยค' },
        band6: { en: 'Hears "Tuesday the 14th", types 14th and stops listening.', th: 'ได้ยิน "Tuesday the 14th" แล้วรีบพิมพ์ 14th โดยเลิกฟังต่อ' },
        band8: { en: 'Holds focus through "Oh wait, the hall is booked — let’s make it Thursday the 16th", writes Thursday 16th.', th: 'ฟังจนจบประโยคผ่านคำว่า "Oh wait... make it Thursday the 16th" แล้วค่อยยืนยันคำตอบว่า Thursday 16th' },
        why: { en: 'Part 1 routinely introduces an initial detail solely to revise it two seconds later.', th: 'Part 1 มักเปิดด้วยข้อมูลแรกเพื่อแก้ไขใหม่ใน 2 วินาทีถัดมาเกือบทุกชุด' }
      },
      {
        label: { en: 'Final -s Plural Precision', th: 'ความแม่นยำของเสียงพหูพจน์ -s' },
        band6: { en: 'Prompt: "Bring waterproof ___" → types "boot" (misses soft final -s).', th: 'โจทย์ "Bring waterproof ___" → พิมพ์ "boot" เพราะไม่ได้ยินเสียง -s ท้ายคำ' },
        band8: { en: 'Checks grammar clue (no "a/an" before blank) + listens for /s/ → writes "boots".', th: 'เช็กเบาะแสไวยากรณ์ (ไม่มี a/an นำหน้าช่องว่าง) + จับเสียงท้ายคำ → พิมพ์ "boots"' },
        why: { en: 'Grammar prediction catches plural nouns even when rapid connected speech softens the -s.', th: 'การเช็กไวยากรณ์รอบช่องว่างช่วยจับพหูพจน์ได้แม้เจ้าของภาษาพูดเชื่อมเสียงเร็ว' }
      }
    ],
    thaiL1Traps: [
      { en: 'Letter & number confusions: A/E/I, G/J, 15 (fif-TEEN) vs 50 (FIF-ty), and double-digit groupings like "double seven".', th: 'สับสนเสียงตัวอักษรและตัวเลข: A/E/I, G/J, 15 (fif-TEEN) กับ 50 (FIF-ty) และคำว่า double/triple' },
      { en: 'Thai speakers often omit silent final -s/-ed when typing under time pressure — always verify grammar in the 2-minute check.', th: 'คนไทยมักลืมเติม -s หรือ -ed ตอนพิมพ์เร็ว ต้องใช้ 2 นาทีสุดท้ายไล่ตรวจไวยากรณ์ทุกช่อง' }
    ],
    workedExamples: [
      {
        id: 'ielts-ex-l1',
        tag: 'Part 1 · Self-Correction & Word Limit',
        trackScope: 'SHARED',
        prompt: {
          en: 'Write NO MORE THAN ONE WORD AND/OR A NUMBER: "Cycling club departure time: _____"',
          th: 'เติมไม่เกิน 1 คำและ/หรือตัวเลข: "เวลาออกเดินทางชมรมจักรยาน: _____"'
        },
        context: 'Guide: "We used to meet at 7:15 outside the station, though because of the winter sunrise we shifted departure to 7:45 — wait, sorry, that was last month’s schedule; starting this Saturday we leave promptly at 7:30."',
        steps: [
          { title: { en: 'Predict slot', th: 'เดาชนิดคำ' }, detail: { en: 'Blank requires a clock time (a number expression).', th: 'ช่องว่างต้องเป็นเวลา' }, cue: 'Target: Time' },
          { title: { en: 'Discard distractor 1', th: 'ตัดคำหลอกที่ 1' }, detail: { en: '"used to meet at 7:15" is past habit, not current schedule.', th: '7:15 เป็นอดีต (used to)' }, cue: '7:15 eliminated' },
          { title: { en: 'Discard distractor 2', th: 'ตัดคำหลอกที่ 2' }, detail: { en: '"wait, sorry, that was last month’s schedule" cancels 7:45.', th: '7:45 ถูกยกเลิกเพราะเป็นตารางเดือนก่อน' }, cue: '7:45 eliminated' },
          { title: { en: 'Lock final confirmed value', th: 'ยืนยันคำตอบสุดท้าย' }, detail: { en: '"starting this Saturday we leave promptly at 7:30" matches current departure.', th: '7:30 คือเวลาออกเดินทางจริงเริ่มเสาร์นี้' }, cue: 'Answer: 7:30' }
        ],
        answer: { en: '7:30 (or 7.30)', th: '7:30 (หรือ 7.30)' },
        commonTrap: { en: 'Stopping after the first correction (7:45) without waiting for the second pivot ("wait, sorry").', th: 'หยุดฟังตั้งแต่การแก้ครั้งแรก (7:45) โดยไม่รอคำแก้รอบสอง' }
      }
    ],
    quickCheck: [
      {
        id: 'ielts-qc-l1',
        prompt: {
          en: 'On the 2026 computer-delivered IELTS Listening test, how much time do you receive at the end to review typed answers?',
          th: 'ในการสอบ IELTS Listening บนคอมพิวเตอร์ปี 2026 มีเวลาทบทวนคำตอบตอนท้ายกี่นาที?'
        },
        options: ['10 minutes', '5 minutes', '2 minutes', 'No review time'],
        correctIndex: 2,
        explanation: {
          en: 'Computer-delivered IELTS gives 2 minutes at the end to check spelling, plurals, and word limits because you type directly on screen.',
          th: 'การสอบคอมพิวเตอร์ให้เวลาตรวจทาน 2 นาทีตอนท้าย (ต่างจากสอบกระดาษเดิมที่ให้ 10 นาทีสำหรับลอกคำตอบ)'
        },
        trapNote: {
          en: 'Do not rely on legacy 10-minute transfer advice from pre-2026 paper guides.',
          th: 'อย่าจำเวลา 10 นาทีจากตำราสอบกระดาษรุ่นเก่ามาวางแผนสอบคอมพิวเตอร์'
        }
      }
    ],
    examDayChecklist: [
      { en: 'Test headset volume during the audio check before Part 1 starts.', th: 'ทดสอบระดับเสียงหูฟังตั้งแต่ช่วงเช็กเสียงก่อนเริ่ม Part 1' },
      { en: 'Never leave a blank empty — there is zero negative marking.', th: 'ห้ามปล่อยช่องว่างเด็ดขาด เพราะตอบผิดไม่หักคะแนน' }
    ]
  },
  {
    id: 'ielts-listening-academic',
    epNumber: 'EP 02',
    skill: 'LISTENING',
    trackScope: 'SHARED',
    estMinutes: 22,
    title: {
      en: 'Listening Parts 3–4: Academic Discussions, Lectures & Paraphrase Tracking',
      th: 'Listening พาร์ท 3–4: บทสนทนามหาวิทยาลัย เลคเชอร์ยาว และจับคำพ้องความหมาย'
    },
    summary: {
      en: 'Decode multi-speaker agreement/disagreement in Part 3 MCQs and track Part 4’s continuous 10-question lecture using signposting and synonym mapping.',
      th: 'แยกข้อตกลงของคู่สนทนาใน Part 3 และไหลตามเลคเชอร์ยาว 10 ข้อรวดใน Part 4 ด้วยคำบอกทาง (Signposting) และคำพ้องความหมาย'
    },
    mentalModel: {
      en: 'Parts 3 and 4 rarely repeat exact words from the question stem. Instead, examiners test whether you recognize paraphrased ideas AND who actually agrees with the final decision.',
      th: 'พาร์ท 3–4 แทบไม่พูดคำเดิมเป๊ะกับในโจทย์ แต่ทดสอบว่าคุณจับความหมายที่พูดใหม่ (Paraphrase) และแยกออกไหมว่าคู่สนทนาเห็นตรงกันเรื่องใดจริง ๆ'
    },
    rubricFocus: [
      { en: 'Part 3 features 2–4 academic speakers negotiating an assignment or research method.', th: 'Part 3 เป็นนักศึกษา/อาจารย์ 2–4 คนถกเรื่องงานวิจัยหรือรายงาน' },
      { en: 'Part 4 is a single uninterrupted monologue (Questions 31–40) with NO mid-section pause.', th: 'Part 4 เป็นเลคเชอร์เดี่ยว 10 ข้อรวด (ข้อ 31–40) ไม่มีช่วงพักกลางพาร์ท' }
    ],
    coreRules: [
      { en: 'In Part 3 MCQs, eliminate options mentioned by only ONE speaker if the other speaker rejects or qualifies it.', th: 'ใน MCQ พาร์ท 3 ตัดตัวเลือกที่พูดขึ้นแต่คู่สนทนาอีกฝ่ายคัดค้านหรือเบรกไว้' },
      { en: 'Always keep your eyes ONE question ahead in Part 4 so if you miss Q34, you catch Q35 instantly instead of losing Q35–Q40.', th: 'ใน Part 4 ให้มองล่วงหน้า 1 ข้อเสมอ หากหลุดข้อ 34 จะจับหัวข้อข้อ 35 ทัน ไม่พังเป็นโดมิโน' },
      { en: 'Listen for structural signposts: "Turning now to...", "A second limitation was...", "In contrast to earlier theories...".', th: 'จับคำบอกทางเปลี่ยนหัวข้อ เช่น Turning now to..., A second limitation..., In contrast...' }
    ],
    makeovers: [
      {
        label: { en: 'Word-Match Trap vs. Paraphrase Match', th: 'กับดักคำเหมือน vs การจับความหมายพ้อง' },
        band6: { en: 'Hears the exact word "expensive" and picks option A ("Too expensive"), missing "actually within budget".', th: 'ได้ยินคำว่า expensive แล้วรีบเลือกข้อ A โดยไม่ได้ยินว่า "actually within budget"' },
        band8: { en: 'Tracks full meaning: "took far longer to recruit volunteers than planned" → selects option C ("Unexpected recruitment delays").', th: 'จับใจความรวมว่าใช้เวลาหาอาสาสมัครนานกว่าแผน → เลือกข้อ C ("Unexpected recruitment delays")' },
        why: { en: 'Exact keywords from the audio are frequently planted in wrong MCQ distractors.', th: 'คำตรงตัวจากเสียงมักถูกนำไปใส่ในตัวเลือกหลอกของ MCQ' }
      }
    ],
    thaiL1Traps: [
      { en: 'Polite academic disagreement ("That’s an interesting angle, though I wonder if...") sounds like agreement to Thai ears — it actually means NO.', th: 'การปฏิเสธแบบสุภาพสไตล์วิชาการ เช่น "That’s interesting, though I wonder if..." แปลว่าไม่เห็นด้วย ไม่ใช่ตกลง' }
    ],
    workedExamples: [
      {
        id: 'ielts-ex-l2',
        tag: 'Part 3 · Agreement vs. Polite Rejection',
        trackScope: 'SHARED',
        prompt: {
          en: 'What do Liam and Priya agree to change in their urban heat study?',
          th: 'Liam และ Priya ตกลงจะปรับแก้ส่วนใดในงานวิจัยเกาะความร้อนในเมือง?'
        },
        context: 'Liam: "Should we add five more suburbs?" Priya: "That sounds thorough, though we’d run out of sensors. What about comparing shaded streets against open plazas at noon?" Liam: "Good call — that gives much clearer contrast without extra gear."',
        steps: [
          { title: { en: 'Check Option 1 (More suburbs)', th: 'ตรวจตัวเลือกเพิ่มชานเมือง' }, detail: { en: 'Priya politely rejects it due to sensor shortage.', th: 'Priya ปฏิเสธแบบสุภาพเพราะเซ็นเซอร์ไม่พอ' }, cue: 'Rejected' },
          { title: { en: 'Check Option 2 (Shaded vs open plazas)', th: 'ตรวจตัวเลือกเทียบถนนร่มกับลานโล่ง' }, detail: { en: 'Liam confirms explicitly with "Good call".', th: 'Liam ยืนยันตรง ๆ ว่า Good call' }, cue: 'Mutual agreement' }
        ],
        answer: { en: 'Compare shaded streets with open plazas at midday.', th: 'เปรียบเทียบถนนที่มีร่มเงากับลานเปิดโล่งตอนเที่ยง' },
        commonTrap: { en: 'Hearing "That sounds thorough" and mistakenly thinking Priya agreed to add five suburbs.', th: 'ได้ยินคำชม "That sounds thorough" แล้วเผลอคิดว่าเป็นคำตอบตกลง' }
      }
    ],
    quickCheck: [
      {
        id: 'ielts-qc-l2',
        prompt: {
          en: 'In Listening Part 4, why should you underline anchor nouns in BOTH the current question and the next question?',
          th: 'ใน Listening Part 4 ทำไมควรเล็งคำสำคัญทั้งของข้อปัจจุบันและข้อถัดไปพร้อมกัน?'
        },
        options: [
          'Because answers appear in random order',
          'Because Part 4 has no pause and anchoring the next noun prevents cascade losses if you miss one item',
          'Because every answer uses two nouns',
          'Because Part 4 repeats twice'
        ],
        correctIndex: 1,
        explanation: {
          en: 'Part 4 questions follow audio order without pauses. Knowing the next anchor noun lets you re-lock immediately if one blank slips past.',
          th: 'Part 4 เรียงตามลำดับเสียงโดยไม่มีพัก การรู้คำยึดของข้อถัดไปช่วยให้กลับมาจับจังหวะได้ทันทีถ้าพลาด 1 ข้อ'
        },
        trapNote: {
          en: 'Staring back at a missed blank for 10 seconds often causes you to miss the next 2–3 answers.',
          th: 'มัวแต่เสียดายข้อที่เพิ่งหลุดไป 10 วินาที มักทำให้หลุดตามไปอีก 2–3 ข้อติดกัน'
        }
      }
    ],
    examDayChecklist: [
      { en: 'Use the 45-second preview before Part 4 to scan ALL 10 bullet headings (Q31–Q40).', th: 'ใช้เวลา 45 วินาทีก่อนเริ่ม Part 4 อ่านหัวข้อย่อยทั้ง 10 ข้อให้ครบ' }
    ]
  },
  {
    id: 'ielts-reading-tfng-ynng',
    epNumber: 'EP 03',
    skill: 'READING',
    trackScope: 'SHARED',
    estMinutes: 22,
    title: {
      en: 'Reading Core: True/False/Not Given, Yes/No/Not Given & Paraphrase Logic',
      th: 'Reading แก่นหลัก: พิชิต True/False/Not Given และ Yes/No/Not Given แบบไม่เดา'
    },
    summary: {
      en: 'Eliminate over-inference with the 2-step Contradiction Test separating FALSE/NO from NOT GIVEN, and spot extreme qualifier traps instantly.',
      th: 'เลิกคิดไปเองด้วยกฎทดสอบความขัดแย้ง 2 ขั้นเพื่อแยก FALSE/NO ออกจาก NOT GIVEN และจับกับดักคำสุดโต่งให้แม่น'
    },
    mentalModel: {
      en: 'IELTS Reading is an evidence-matching audit, NOT a general-knowledge quiz. FALSE means the text actively proves the opposite; NOT GIVEN means the text stays silent on that exact claim or comparison.',
      th: 'IELTS Reading คือการตรวจหลักฐานจากบทความ ไม่ใช่วัดความรู้รอบตัว FALSE แปลว่าบทความเขียนแย้งตรง ๆ ส่วน NOT GIVEN แปลว่าบทความไม่ได้พูดถึงประเด็นหรือการเปรียบเทียบนั้น'
    },
    rubricFocus: [
      { en: 'TFNG tests factual statements; YNNG tests the writer’s opinions or claims — both follow the exact same logic.', th: 'TFNG วัดข้อเท็จจริง ส่วน YNNG วัดความเห็นผู้เขียน ใช้ตรรกะตัดสินแบบเดียวกันเป๊ะ' },
      { en: 'Academic vs. GT difference (approx., varies slightly by test version): ~35/40 typically earns Band 8.0 in Academic Reading, while GT Reading usually requires ~37/40 for Band 8.0.', th: 'ความต่าง Academic กับ GT (โดยประมาณ อาจต่างกันเล็กน้อยตามชุดข้อสอบ): Academic ~35/40 มักได้ Band 8.0 แต่ GT มักต้องทำราว ~37/40 จึงจะได้ Band 8.0' }
    ],
    coreRules: [
      { en: 'TFNG and YNNG questions ALWAYS appear in passage order — locate Q1 and Q3 to bracket Q2.', th: 'ข้อ TFNG และ YNNG เรียงตามลำดับเนื้อเรื่องเสมอ หาข้อ 1 กับข้อ 3 เจอ ข้อ 2 จะอยู่ระหว่างกลางแน่นอน' },
      { en: 'Turn the statement into a "negation check": if the passage matches the OPPOSITE statement, choose FALSE/NO; if it matches neither, choose NOT GIVEN.', th: 'ลองกลับประโยคโจทย์เป็นความหมายตรงข้าม ถ้าบทความตรงกับฝั่งตรงข้าม = FALSE/NO ถ้าไม่ตรงทั้งคู่ = NOT GIVEN' },
      { en: 'Circle controlling qualifiers immediately: only, all, never, primarily, more than, first, exclusively.', th: 'จับตาคำกำหนดขอบเขตทันที เช่น only, all, never, primarily, more than, first' }
    ],
    makeovers: [
      {
        label: { en: 'Unstated Comparison Trap', th: 'กับดักการเปรียบเทียบที่บทความไม่ได้เทียบ' },
        band6: { en: 'Text: "Solar output rose in 2024." Statement: "Solar rose faster than wind in 2024." → guesses FALSE.', th: 'บทความบอกแค่โซลาร์โตขึ้นในปี 2024 โจทย์บอกว่าโตเร็วกว่าลม → เดาว่า FALSE' },
        band8: { en: 'Checks whether wind is compared anywhere → silent on wind speed → selects NOT GIVEN.', th: 'ตรวจแล้วไม่พบการเทียบความเร็วกับพลังงานลม → ตอบ NOT GIVEN ทันที' },
        why: { en: 'An absent comparison is classic NOT GIVEN unless the text states wind grew equally or faster.', th: 'การเปรียบเทียบที่บทความไม่ได้กล่าวถึงคือกับดัก NOT GIVEN ยอดฮิตอันดับ 1' }
      }
    ],
    thaiL1Traps: [
      { en: 'Using real-world logic ("obviously electric buses cost more") instead of checking ONLY what the passage says.', th: 'ใช้ความรู้รอบตัวคิดต่อเองแทนที่จะยึดเฉพาะตัวอักษรในบทความ' }
    ],
    workedExamples: [
      {
        id: 'ielts-ex-r1',
        tag: 'TFNG · Qualifier Scope Trap',
        trackScope: 'SHARED',
        prompt: {
          en: 'Passage: "Most coastal salt marshes in the region lost area between 1980 and 2010, although two protected estuaries actually expanded." Statement: "Every coastal salt marsh in the region shrank between 1980 and 2010."',
          th: 'บทความ: "พื้นที่ชุ่มน้ำชายฝั่งส่วนใหญ่หดตัวลงระหว่างปี 1980–2010 แม้สองปากแม่น้ำอนุรักษ์จะขยายตัว" ข้อความโจทย์: "พื้นที่ชุ่มน้ำชายฝั่งทุกแห่งหดตัวลง"'
        },
        steps: [
          { title: { en: 'Spot qualifier', th: 'จับคำกำหนดขอบเขต' }, detail: { en: 'Statement uses the absolute word "Every".', th: 'โจทย์ใช้คำสุดโต่งว่า "Every" (ทุกแห่ง)' }, cue: 'Every' },
          { title: { en: 'Verify against text', th: 'เทียบหลักฐานในบทความ' }, detail: { en: 'Text says "Most" and explicitly names two estuaries that expanded.', th: 'บทความระบุว่า "ส่วนใหญ่" และมี 2 แห่งที่ขยายตัว' }, cue: 'Direct contradiction' }
        ],
        answer: { en: 'FALSE', th: 'FALSE (ขัดแย้งโดยตรง)' },
        commonTrap: { en: 'Answering TRUE because the general trend ("most lost area") sounds mostly right.', th: 'ตอบ TRUE เพราะเห็นแนวโน้มส่วนใหญ่คล้ายกันโดยมองข้ามคำว่า Every' }
      }
    ],
    quickCheck: [
      {
        id: 'ielts-qc-r1',
        prompt: {
          en: 'Passage: "The museum opened a night-time tour in May to attract working adults." Statement: "The night-time tour became the museum’s most profitable program."',
          th: 'บทความ: "พิพิธภัณฑ์เปิดทัวร์กลางคืนในเดือนพฤษภาคมเพื่อดึงดูดคนวัยทำงาน" ข้อความ: "ทัวร์กลางคืนกลายเป็นโปรแกรมที่ทำกำไรสูงสุดของพิพิธภัณฑ์"'
        },
        options: ['TRUE', 'FALSE', 'NOT GIVEN'],
        correctIndex: 2,
        explanation: {
          en: 'The passage explains the goal of launching the tour, not its financial profitability relative to other programs → NOT GIVEN.',
          th: 'บทความบอกแค่เป้าหมายในการเปิดทัวร์ ไม่ได้กล่าวถึงผลกำไรเมื่อเทียบกับโปรแกรมอื่น → NOT GIVEN'
        },
        trapNote: {
          en: 'Never assume FALSE just because a positive outcome isn’t mentioned.',
          th: 'อย่าเผลอตอบ FALSE เพียงเพราะบทความไม่ได้พูดถึงผลลัพธ์นั้น'
        }
      }
    ],
    examDayChecklist: [
      { en: 'Never read the whole passage slowly first; scan question keywords, locate the evidence sentence, and read 1 sentence before & after.', th: 'อย่าเสียเวลาอ่านทั้งบทความช้า ๆ ก่อน ให้อ่านโจทย์ หาจุดหลักฐาน แล้วอ่านละเอียดเฉพาะรอบประโยคนั้น' }
    ]
  },
  {
    id: 'ielts-reading-matching-speed',
    epNumber: 'EP 04',
    skill: 'READING',
    trackScope: 'SHARED',
    estMinutes: 22,
    title: {
      en: 'Reading Mastery: Matching Headings, Summary Completion & 60-Min Pacing',
      th: 'Reading ระดับสูง: จับคู่หัวข้อ เติมสรุปความ และบริหารเวลา 60 นาทีครบ 3 บท'
    },
    summary: {
      en: 'Separate paragraph main ideas from one-sentence detail traps, sequence ordered vs. unordered question types, and master the 15 / 20 / 25-minute clock.',
      th: 'แยกใจความหลักออกจากรายละเอียดหลอก จัดลำดับทำข้อสอบที่เรียงและไม่เรียง พร้อมสูตรแบ่งเวลา 15 / 20 / 25 นาที'
    },
    mentalModel: {
      en: 'Reading gives 60 minutes for 40 questions with NO extra transfer time. Passage 1 is the easiest, Passage 3 is the densest — spending 25 minutes on Passage 1 guarantees a panic collapse on Passage 3.',
      th: 'Reading มีเวลา 60 นาทีสำหรับ 40 ข้อโดยไม่มีเวลาทดเพิ่ม บทที่ 1 ง่ายสุดและบทที่ 3 ยากสุด หากแช่บทที่ 1 นาน 25 นาที บทที่ 3 จะทำไม่ทันแน่นอน'
    },
    rubricFocus: [
      { en: 'Academic Reading: 3 long academic texts (2,150–2,750 words total).', th: 'Academic Reading: บทความวิชาการยาว 3 บท (รวมราว 2,150–2,750 คำ)' },
      { en: 'General Training Reading: Section 1–2 practical workplace/everyday notices + Section 3 one long general text; steeper top-end curve (approx. ~37/40 for Band 8.0; exact cutoffs vary slightly by version).', th: 'General Training Reading: ส่วน 1–2 เป็นประกาศ/เอกสารงานจริง + ส่วน 3 บทความยาว 1 บท เกณฑ์ช่วงบนสูงกว่า (โดยประมาณ ~37/40 สำหรับ Band 8.0 ทั้งนี้ต่างกันเล็กน้อยตามชุดข้อสอบ)' }
    ],
    coreRules: [
      { en: 'Use the 15 / 20 / 25-minute pacing split (Academic) or 12 / 18 / 30-minute split (GT, protecting long Section 3).', th: 'แบ่งเวลา 15 / 20 / 25 นาที (Academic) หรือ 12 / 18 / 30 นาที (GT เพื่อเผื่อเวลาให้บทความยาวส่วนที่ 3)' },
      { en: 'For Matching Headings, read the paragraph FIRST and summarize its main purpose in 5 words BEFORE looking at the heading list.', th: 'โจทย์ Matching Headings ให้อ่านย่อหน้าแล้วสรุปแก่นในใจ 5 คำก่อนค่อยไปดูตัวเลือกหัวข้อ เพื่อกันกับดักคำซ้ำ' },
      { en: 'In Summary Completion, identify whether the blank needs a noun, verb, or adjective before scanning the target paragraph.', th: 'ใน Summary Completion ให้ระบุชนิดคำที่หายไปก่อนสแกนหาคำตอบในย่อหน้าเป้าหมาย' }
    ],
    makeovers: [
      {
        label: { en: 'Matching Headings Detail Trap', th: 'กับดักรายละเอียดปลีกย่อยใน Matching Headings' },
        band6: { en: 'Sees the word "cost" in one sentence of Paragraph C and picks "Financial barriers to adoption".', th: 'เห็นคำว่า cost โผล่มาประโยคเดียวในย่อหน้า C แล้วรีบเลือกหัวข้อ "Financial barriers"' },
        band8: { en: 'Notices 4 of 5 sentences describe how teachers redesigned lessons → picks "Shifts in classroom methodology".', th: 'ดูภาพรวมทั้งย่อหน้าเห็น 4 ใน 5 ประโยคเล่าการปรับวิธีสอน → เลือก "Shifts in classroom methodology"' },
        why: { en: 'A true heading covers the whole paragraph’s governing idea, not a passing example.', th: 'หัวข้อที่ถูกต้องครอบคลุมแก่นของทั้งย่อหน้า ไม่ใช่แค่ประโยคตัวอย่างเดียว' }
      }
    ],
    thaiL1Traps: [
      { en: 'Translating every unknown academic word mentally instead of using sentence context and moving on.', th: 'หยุดแปลศัพท์วิชาการทุกคำในใจจนเวลาหมด แทนที่จะเดาบริบทแล้วเดินหน้าต่อ' }
    ],
    workedExamples: [
      {
        id: 'ielts-ex-r2',
        tag: 'Matching Headings · Main Idea vs. Detail',
        trackScope: 'SHARED',
        prompt: {
          en: 'Paragraph: "Early timber bridges collapsed whenever spring floods loosened their stone piers. Engineers later introduced arched iron spans, which distributed weight sideways rather than straight down. Although iron initially cost twice as much as oak, the bridges survived decades of high water without major repair." Best heading?',
          th: 'อ่านย่อหน้าภาษาอังกฤษแล้วเลือกหัวข้อที่ตรงใจความหลักที่สุด: "Early timber bridges collapsed whenever spring floods loosened their stone piers. Engineers later introduced arched iron spans, which distributed weight sideways rather than straight down. Although iron initially cost twice as much as oak, the bridges survived decades of high water without major repair."'
        },
        steps: [
          { title: { en: 'Draft 5-word summary', th: 'สรุปใจความหลัก 5 คำ' }, detail: { en: 'How arched iron solved bridge collapse.', th: 'โครงเหล็กโค้งแก้ปัญหาสะพานพังจากน้ำท่วม' }, cue: 'Structural durability' },
          { title: { en: 'Reject detail distractor', th: 'ตัดตัวเลือกหลอก' }, detail: { en: '"Why iron prices fluctuated" only touches a subordinate clause.', th: 'ตัวเลือกเรื่องราคาเหล็กพูดถึงแค่อนุประโยคเดียว' }, cue: 'Detail trap' }
        ],
        answer: { en: 'A structural design that improved flood durability', th: 'การออกแบบโครงสร้างที่เพิ่มความทนทานต่อน้ำท่วม' },
        commonTrap: { en: 'Picking a heading about material costs just because "cost twice as much" stands out.', th: 'เลือกหัวข้อเรื่องต้นทุนเพียงเพราะเห็นคำว่า cost เด่นขึ้นมา' }
      }
    ],
    quickCheck: [
      {
        id: 'ielts-qc-r2',
        prompt: {
          en: 'Which approximate Reading raw score is typically needed for Band 8.0 in General Training vs. Academic Reading?',
          th: 'คะแนนดิบ Reading โดยประมาณเท่าไรที่มักเทียบเท่า Band 8.0 ใน General Training เทียบกับ Academic?'
        },
        options: [
          'GT ~37/40 vs. Academic ~35/40',
          'GT ~30/40 vs. Academic ~35/40',
          'Both require 30/40',
          'GT ~33/40 vs. Academic ~38/40'
        ],
        correctIndex: 0,
        explanation: {
          en: 'Because GT Reading passages are less complex in style, GT typically requires more correct answers (~37/40 for Band 8.0 vs. ~35/40 in Academic; exact raw cutoffs vary slightly across test versions per ielts.org).',
          th: 'เนื่องจากบทความ GT อ่านง่ายกว่า เกณฑ์แปลงคะแนนช่วงบนจึงมักสูงกว่า (GT ราว ~37/40 เทียบกับ Academic ราว ~35/40 สำหรับ Band 8.0 ทั้งนี้เกณฑ์จริงอาจต่างกันเล็กน้อยตามชุดข้อสอบ)'
        },
        trapNote: {
          en: 'GT candidates aiming for Band 8.0 cannot afford careless mistakes in Sections 1 and 2.',
          th: 'ผู้สอบ GT ที่หวัง Band 8.0 ห้ามเสียคะแนนง่าย ๆ ใน Section 1–2 เพราะช่องว่างผิดพลาดน้อยกว่า Academic'
        }
      }
    ],
    examDayChecklist: [
      { en: 'On computer IELTS, use the built-in Highlight tool to mark paragraph anchor dates/names as you scan.', th: 'ใช้เครื่องมือ Highlight บนหน้าจอคอมพิวเตอร์ป้ายชื่อคนและปีสำคัญขณะสแกน' }
    ]
  }
];
