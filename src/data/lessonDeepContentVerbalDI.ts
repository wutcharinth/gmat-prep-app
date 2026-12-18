import type { LessonEnrichment } from './lessonDeepContent';

export const VERBAL_DI_ENRICHMENT: Record<string, LessonEnrichment> = {
  'vr-cr-core': {
    intuition: {
      en: 'GMAT Critical Reasoning is NOT a vocabulary quiz—it is a legal cross-examination. Every argument has a hidden Logical Gap between its evidence and its conclusion. Spot that gap in 5 seconds before reading choices, and 4 traps collapse instantly.',
      th: 'Critical Reasoning ไม่ใช่วัดคำศัพท์ แต่คือ "การซักค้านในศาล" ทุกบทความมีช่องว่างตรรกะซ่อนอยู่ระหว่างเหตุกับข้อสรุป จับช่องว่างให้ได้ใน 5 วิก่อนดูช้อยส์ ตัวลวง 4 ข้อจะหลุดเองทันที'
    },
    deepDiveSections: [
      {
        heading: { en: '1. The 3-Step Pre-Thinking Protocol', th: '1. สูตร Pre-Thinking 3 ขั้น (มาตรฐาน 705+)' },
        body: {
          en: 'Isolate the Conclusion → pause 5 seconds to ask "Even if every premise is 100% true, why could this conclusion STILL fail?" → match your gap against the 5 choices.',
          th: 'แยกข้อสรุปหลัก → หยุดคิด 5 วิว่า "แม้หลักฐานจริงทุกคำ ทำไมข้อสรุปนี้ยังอาจผิดได้?" → เทียบช่องว่างในหัวกับช้อยส์ 5 ข้อ'
        },
        keyTakeaway: { en: '5 seconds of Pre-Thinking saves 40 seconds of re-reading choices.', th: 'หยุดคิดช่องว่างในหัว 5 วิ ประหยัดเวลาอ่านวนช้อยส์ได้ถึง 40 วิ!' }
      },
      {
        heading: { en: '2. Negation Test for Necessary Assumptions', th: '2. Negation Test ยืนยันข้อ Assumption แม่น 100%' },
        body: {
          en: 'Logically negate your top 2 contenders. The correct Necessary Assumption completely DESTROYS the conclusion when negated. Negate "some" → "none"; negate "all" → "not all".',
          th: 'ลองปฏิเสธ 2 ช้อยส์สุดท้าย ข้อที่ถูกจะทำให้ข้อสรุปพังทลายทันที! จำคู่ปฏิเสธ: "some" ↔ "none", "all" ↔ "not all"'
        },
        keyTakeaway: { en: 'Correct Assumptions are often modest/defensive ("does not", "not solely").', th: 'ข้อ Assumption ที่ถูกมักใช้คำเชิงป้องกัน (เช่น does not, not solely)' }
      }
    ],
    comparisonTable: {
      headers: ['CR Type', 'Exact Mission', '705+ Verification Trick'],
      rows: [
        ['Assumption', 'Find required hidden link', 'Negation Test → Conclusion collapses!'],
        ['Weaken', 'Break Premise → Conclusion', 'Reverse causation / Alternate cause / Side effect'],
        ['Strengthen', 'Reinforce the logical gap', 'Eliminate alternate cause / Confirm key link'],
        ['Evaluate', 'Pick 1 deciding question', 'Variance Test (Yes strengthens, No weakens)']
      ]
    },
    extraWorkedExamples: [
      {
        level: '655 Hard',
        trickTag: 'Numbers vs. Percents Trap',
        formalTimeSec: 120,
        shortcutTimeSec: 25,
        problem: 'Last year, the percentage of airline complaints involving lost luggage fell from 30% to 20%. Therefore, the airline lost fewer bags last year than the year before. Find the Necessary Assumption.',
        problemTh: 'ปีก่อนสัดส่วนคำร้องเรียนเรื่องกระเป๋าหายลดจาก 30% เหลือ 20% จึงสรุปว่าสายการบินทำกระเป๋าหายน้อยลง หา Necessary Assumption?',
        trickSteps: [
          {
            label: { en: 'Spot the Unit Shift: "%" → "Fewer Bags"', th: 'จับการสลับหน่วย: "%" → "จำนวนใบ"' },
            visual: 'Premise: % fell (30% → 20%)  ≠  Conclusion: Count fell!',
            detail: { en: 'Count = (% ) × (Total Complaints). What if Total Complaints DOUBLED?', th: 'จำนวนใบ = (%) × (คำร้องเรียนรวม) ถ้าคำร้องเรียนรวมพุ่งเป็น 2 เท่า กระเป๋าหายจะเพิ่มขึ้น!' }
          },
          {
            label: { en: 'Pre-Think & Negate', th: 'Pre-Think และยืนยันด้วย Negation Test' },
            visual: 'Assumption: Total complaints did NOT rise sharply enough to offset the % drop ✓',
            detail: { en: 'Negated: "Total complaints tripled" → lost bags went UP → kills conclusion!', th: 'ลองปฏิเสธว่า "คำร้องเรียนรวมพุ่ง 3 เท่า" → กระเป๋าหายเพิ่มขึ้น → ข้อสรุปพังทันที!' }
          }
        ],
        formal: { en: 'To deduce a lower numerator from a lower ratio, the denominator (total complaints) cannot have risen disproportionately.', th: 'การสรุปตัวเศษลดลงจากอัตราส่วนที่ลดลง ต้องสมมติว่าตัวส่วน (ยอดร้องเรียนรวม) ไม่ได้พุ่งสูงขึ้นมาก' },
        shortcut: { en: 'Spot "% fell" → "fewer total"? Instantly hunt for the choice about the TOTAL base!', th: 'ทางลัด: เห็น "% ลด" แล้วสรุป "จำนวนลด"? มองหาช้อยส์ที่พูดถึง "ยอดรวมทั้งหมด (Total)" ทันที!' },
        trapWarning: { en: 'Never assume a smaller slice of a pie means less pie—the pie itself may have grown!', th: 'ชิ้นพายเปอร์เซ็นต์เล็กลง ไม่ได้แปลว่าเนื้อพายน้อยลง ถ้าถาดพายใหญ่ขึ้น!' }
      },
      {
        level: '705+ Elite',
        trickTag: 'Plan-Goal Side Effect',
        formalTimeSec: 130,
        shortcutTimeSec: 28,
        problem: 'To boost profit, a gym will raise monthly membership fees by 20% while keeping staffing costs fixed. What MUST the gym assume?',
        problemTh: 'ฟิตเนสจะขึ้นค่าสมาชิกรายเดือน 20% โดยคงต้นทุนพนักงานเท่าเดิมเพื่อเพิ่มกำไร ฟิตเนสต้องสมมติเรื่องใด?',
        trickSteps: [
          {
            label: { en: 'Map Plan → Goal', th: 'เขียนสูตร แผนงาน → เป้าหมาย' },
            visual: 'Revenue = Price (+20%) × Members (?)',
            detail: { en: 'Higher price only increases revenue if member cancellations don’t wipe out the +20% gain.', th: 'ขึ้นราคาจะได้กำไรเพิ่มก็ต่อเมื่อลูกค้าไม่แห่ยกเลิกสมาชิกจนรายได้รวมลดลง!' }
          },
          {
            label: { en: 'Confirm via Negation Test', th: 'เช็กด้วย Negation Test' },
            visual: 'Assumption: Fee hike won’t drive away enough members to reduce total revenue ✓',
            detail: { en: 'Negate: "Half the members quit" → Revenue drops 40% → Goal destroyed!', th: 'ปฏิเสธ: "ลูกค้าครึ่งหนึ่งยกเลิก" → รายได้ดิ่ง → เป้าหมายพังทันที!' }
          }
        ],
        formal: { en: 'Demand elasticity must be low enough that Revenue = P × Q rises after +20% price increase.', th: 'จำนวนสมาชิกที่หายไปต้องไม่มากพอจะทำให้ P × Q ลดลง' },
        shortcut: { en: 'Plan = "Raise Price" → Goal = "Higher Profit" ⇒ ALWAYS check customer drop-off!', th: 'ทางลัดโจทย์ขึ้นราคาเพิ่มกำไร: เช็กเรื่อง "ลูกค้าหนี/ยอดขายตก" ก่อนเสมอ!' },
        trapWarning: { en: 'Ignore choices about competitor gyms’ profit margins unless tied to THIS gym’s members!', th: 'ตัดช้อยส์เรื่องกำไรของคู่แข่งทิ้งถ้าไม่ได้เชื่อมมาที่สมาชิกของร้านนี้!' }
      }
    ],
    quickCheck: [
      {
        prompt: 'What is the logical negation of: "All electric cars require lithium batteries"?',
        promptTh: 'การปฏิเสธเชิงตรรกะ (Negation) ของ "รถ EV ทุกคันต้องใช้แบตเตอรี่ลิเธียม" คือข้อใด?',
        options: ['No electric cars require lithium.', 'Not all electric cars require lithium (at least one does not).', 'Some gas cars require lithium.', 'Most EVs do not require lithium.'],
        correctIndex: 1,
        explanation: { en: 'Negation of "All" is "Not all" (at least one does not)—NOT "None"!', th: 'ปฏิเสธของ "All" คือ "Not all" (มีอย่างน้อย 1 คันที่ไม่ใช่) ไม่ใช่ "None"!' }
      }
    ]
  },

  'vr-cr-weaken-strengthen': {
    intuition: {
      en: 'At V85+, Weaken/Strengthen/Evaluate/Boldface test precision thinking. For Causal arguments, think Reverse Causation or Third Factor. For Evaluate, use the Variance Test (Yes helps, No hurts). For Boldface, label roles BEFORE reading choices.',
      th: 'ระดับ V85+ โจทย์ Weaken/Strengthen/Evaluate/Boldface วัดความเฉียบคม: โจทย์เหตุ-ผลให้คิดเรื่อง "เหตุย้อนกลับ/ปัจจัยที่ 3" โจทย์ Evaluate ใช้ Variance Test และ Boldface ให้ติดป้ายบทบาทก่อนดูช้อยส์!'
    },
    deepDiveSections: [
      {
        heading: { en: '1. The Variance Test for Evaluate Questions', th: '1. เทคนิค Variance Test พิชิตโจทย์ Evaluate' },
        body: {
          en: 'Test two opposite answers ("Yes" vs. "No" or "High" vs. "Low") to the answer choice. If one answer clearly STRENGTHENS and the opposite clearly WEAKENS, you found the winner!',
          th: 'ลองตอบคำถามในตัวเลือก 2 ขั้ว ("ใช่" vs "ไม่ใช่") ถ้าฝั่งหนึ่งหนุนข้อสรุปชัดเจนและอีกฝั่งหักล้างชัดเจน แสดงว่าตัวเลือกนั้นถูกต้อง 100%!'
        },
        keyTakeaway: { en: 'If both "Yes" and "No" leave the conclusion unchanged → eliminate!', th: 'ถ้าตอบทั้ง "ใช่" และ "ไม่ใช่" แล้วข้อสรุปไม่สะเทือน → ตัดทิ้งทันที!' }
      },
      {
        heading: { en: '2. Boldface 5-Role Tagging System', th: '2. ระบบติดป้าย 5 บทบาทสำหรับโจทย์ Boldface' },
        body: {
          en: 'Before reading the dense A–E descriptions, tag each bold sentence as: [Fact/Evidence], [Background], [Counter-claim], [Intermediate Conclusion], or [Main Conclusion]. Then check if the author AGREES or DISAGREES with each.',
          th: 'ก่อนอ่านช้อยส์ยาว ๆ ให้ติดป้าย 2 ประโยคตัวหนาก่อนว่าเป็น: หลักฐาน / พื้นหลัง / ข้อโต้แย้ง / ข้อสรุปรอง / ข้อสรุปหลัก และดูว่าผู้เขียน "เห็นด้วย" หรือ "ค้าน" กับประโยคนั้น!'
        },
        keyTakeaway: { en: 'Check ONLY Boldface #1 across A–E first to kill 3 choices in 10 seconds!', th: 'เช็กบทบาทของ "ประโยคตัวหนาที่ 1" ก่อนเพื่อตัด 3 ช้อยส์ทิ้งใน 10 วินาที!' }
      }
    ],
    comparisonTable: {
      headers: ['Question Type', 'Power Trick', 'Trap to Dodge'],
      rows: [
        ['Causal Weaken', 'Reverse Causation (Y→X) / 3rd Factor', 'Attacking the speaker’s motive (Ad Hominem)'],
        ['Evaluate', 'Variance Test (Yes=Up, No=Down)', 'Questions with one-sided or irrelevant answers'],
        ['Boldface', 'Tag Role + Author Agreement FIRST', 'Reading wordy A–E choices without pre-tagging'],
        ['Paradox / Explain', 'Reconcile BOTH surprising facts', 'Explaining only 1 of the 2 facts']
      ]
    },
    extraWorkedExamples: [
      {
        level: '655 Hard',
        trickTag: 'Variance Test (Evaluate)',
        formalTimeSec: 120,
        shortcutTimeSec: 25,
        problem: 'A café plans to switch to cheaper coffee beans to cut costs by 15% without losing profit. Which question is most useful to EVALUATE the plan?',
        problemTh: 'ร้านกาแฟจะเปลี่ยนไปใช้เมล็ดกาแฟถูกลงเพื่อลดต้นทุน 15% โดยหวังไม่เสียกำไร คำถามใดช่วยประเมินแผนนี้ได้ดีที่สุด?',
        trickSteps: [
          {
            label: { en: 'Spot the Plan-Goal Risk', th: 'จับความเสี่ยงของแผนลดต้นทุน' },
            visual: 'Risk: Will cheaper beans make loyal customers leave?',
            detail: { en: 'Savings fail if taste drops and sales fall more than 15%.', th: 'ประหยัดต้นทุน 15% จะพังทันทีถ้ารสชาติเปลี่ยนจนลูกค้าหนีเกิน 15%' }
          },
          {
            label: { en: 'Run the Variance Test (Yes vs. No)', th: 'ทดสอบ Variance Test (ใช่ vs ไม่ใช่)' },
            visual: 'Q: "Will customers notice taste drop & switch?" → YES (Fails!) | NO (Succeeds!) ✓',
            detail: { en: 'Two opposite answers swing the conclusion in opposite directions → Winner!', th: 'ตอบ "ใช่" แผนพัง | ตอบ "ไม่ใช่" แผนสำเร็จ → ตรงสูตร Variance Test เป๊ะ!' }
          }
        ],
        formal: { en: 'Evaluating customer retention after the bean switch directly tests the unstated assumption that revenue stays steady.', th: 'การเช็กว่าลูกค้าจะสังเกตและย้ายร้านไหมเป็นการทดสอบสมมติฐานรายได้คงที่โดยตรง' },
        shortcut: { en: 'Variance Test: Yes = Weakens, No = Strengthens → Lock it in!', th: 'ทางลัด Variance Test: ตอบใช่หักล้าง ตอบไม่สนับสนุน → ฟันธง!' },
        trapWarning: { en: 'Avoid questions about past bean prices—they don’t predict whether THIS switch succeeds!', th: 'ตัดคำถามเรื่องราคาเมล็ดกาแฟในอดีตทิ้ง เพราะไม่ช่วยตัดสินแผนในอนาคต!' }
      },
      {
        level: '705+ Elite',
        trickTag: 'Paradox Two-Fact Bridge',
        formalTimeSec: 130,
        shortcutTimeSec: 26,
        problem: 'Fact 1: Average car fuel efficiency improved 30% over the decade. Fact 2: Total annual gasoline consumed by drivers INCREASED by 12%. Resolve the paradox.',
        problemTh: 'ข้อเท็จจริง 1: รถยนต์ประหยัดน้ำมันขึ้น 30% ในรอบ 10 ปี | ข้อเท็จจริง 2: ยอดใช้น้ำมันรวมของคนขับกลับ "เพิ่มขึ้น" 12% อธิบายความย้อนแย้งนี้?',
        trickSteps: [
          {
            label: { en: 'Write the Hidden Equation', th: 'เขียนสมการที่ซ่อนอยู่' },
            visual: 'Total Fuel = (Fuel / km ↓30%) × (Total km Driven ↑↑ ?)',
            detail: { en: 'For Total Fuel to rise while fuel-per-km fell, Total km driven must have jumped sharply!', th: 'น้ำมันต่อกม. ลดลง 30% แต่น้ำมันรวมเพิ่ม → ระยะทางขับขี่รวม (หรือจำนวนรถ) ต้องพุ่งแรงมาก!' }
          },
          {
            label: { en: 'Match the Bridging Fact', th: 'หาช้อยส์ที่เชื่อมทั้ง 2 ข้อเท็จจริง' },
            visual: 'Bridge: Lower fuel cost per km led drivers to commute & road-trip 60% more km ✓',
            detail: { en: 'Both Fact 1 AND Fact 2 can now be simultaneously true!', th: 'อธิบายได้ครบทั้งสองฝั่งโดยไม่ขัดแย้งกัน!' }
          }
        ],
        formal: { en: 'A sharp rise in total miles driven (or fleet size) more than offsets the 30% efficiency gain.', th: 'จำนวนกิโลเมตรที่ขับรวม (หรือจำนวนรถบนถนน) เพิ่มขึ้นมากจนกลบความประหยัด 30%' },
        shortcut: { en: 'Paradox with Rate ↓ & Total ↑ ⇒ Look for Volume/Count ↑↑!', th: 'ทางลัด Paradox: อัตราต่อหน่วยลด แต่ยอดรวมเพิ่ม → มองหา "ปริมาณรวมที่พุ่งสูง"!' },
        trapWarning: { en: 'Never pick a choice that contradicts Fact 1 or Fact 2—a Paradox answer MUST accept BOTH facts as true!', th: 'ห้ามเลือกช้อยส์ที่แย้งข้อเท็จจริง 1 หรือ 2! คำตอบ Paradox ต้องทำให้ทั้งคู่จริงพร้อมกัน!' }
      }
    ],
    quickCheck: [
      {
        prompt: 'In a CR Paradox question, what MUST the correct answer do?',
        promptTh: 'ในโจทย์ CR แบบ Paradox (Resolve the Discrepancy) คำตอบที่ถูกต้องทำหน้าที่อะไร?',
        options: ['Prove Fact 1 is false', 'Allow BOTH surprising facts to be true simultaneously', 'Predict future trends', 'Attack the author’s bias'],
        correctIndex: 1,
        explanation: { en: 'A Paradox answer never contradicts either fact—it bridges how BOTH can happen together!', th: 'คำตอบ Paradox ต้องเชื่อมให้ข้อเท็จจริงทั้ง 2 ฝั่งเกิดขึ้นพร้อมกันได้อย่างสมเหตุสมผล!' }
      }
    ]
  },

  'vr-rc-mechanics': {
    intuition: {
      en: 'GMAT RC is an open-book map test, NOT a memory test. Read for Paragraph Purpose + Contrast Pivots ("however", "yet", "although") in 2 minutes, then jump back to exact lines for Detail questions.',
      th: 'GMAT RC คือข้อสอบ "เปิดหนังสือดูแผนที่" ไม่ใช่ข้อสอบท่องจำ อ่านจับบทบาทย่อหน้า + คำเปลี่ยนทิศทาง (however, yet) ใน 2 นาที แล้วค่อยเจาะบรรทัดเฉพาะข้อ Detail'
    },
    deepDiveSections: [
      {
        heading: { en: '1. The 5-Word Paragraph Map Technique', th: '1. เทคนิคจดแผนที่ย่อหน้าละ 5 คำ' },
        body: {
          en: 'Summarize each paragraph mentally in 5 words: P1 = Old Theory; P2 = New Evidence Contradicts; P3 = Author’s Qualified Verdict. This gives instant 95% accuracy on Primary Purpose and Structure questions.',
          th: 'สรุปบทบาทแต่ละย่อหน้าสั้น ๆ ในใจ (P1: ความเชื่อเดิม | P2: หลักฐานใหม่แย้ง | P3: ข้อสรุปมีเงื่อนไข) ช่วยทำข้อ Primary Purpose และ Structure ได้แม่นถึง 95%'
        },
        keyTakeaway: { en: 'Skip dense technical jargon on pass 1—just note WHERE it lives in case a question asks!', th: 'เจอศัพท์เทคนิควิทยาศาสตร์ยาว ๆ ไม่ต้องแปลในรอบแรก แค่จำว่าอยู่ย่อหน้าไหน!' }
      },
      {
        heading: { en: '2. Eliminating the 4 Classic RC Trap Types', th: '2. ตัด 4 ตัวลวงสุดคลาสสิกใน GMAT RC' },
        body: {
          en: 'Watch for: (1) Extreme Tone ("proves", "completely refutes", "always"), (2) Too Narrow (only covers P1), (3) Word Salad (reuses passage words in a twisted relationship), and (4) Outside Knowledge.',
          th: 'ระวัง 4 ตัวลวง: (1) น้ำเสียงสุดโต่ง (always, completely refutes) (2) แคบเกิน (พูดแค่ย่อหน้า 1) (3) ยำคำ (เอาคำในเรื่องมาสลับความหมาย) และ (4) ความรู้ภายนอก'
        },
        keyTakeaway: { en: 'Verify the FIRST action verb in Primary Purpose choices (e.g., "challenge" vs "defend")!', th: 'เช็ก "กริยาตัวแรก" ของช้อยส์ Main Idea ก่อนเสมอ (เช่น challenge vs defend)!' }
      }
    ],
    comparisonTable: {
      headers: ['RC Question Type', 'Where to Look', '705+ Speed Trick'],
      rows: [
        ['Primary Purpose', 'Your 3-paragraph map', 'Check opening verb + scope of ALL paragraphs'],
        ['Detail ("According to...")', 'Exact keyword line', 'Match meaning, not just identical words'],
        ['Inference', '1–2 sentences around cue', 'Must be 100% proved; avoid extreme words'],
        ['Author Tone', 'Adjectives & pivot words', 'Almost always measured / cautiously analytical']
      ]
    },
    extraWorkedExamples: [
      {
        level: '655 Hard',
        trickTag: 'Opening-Verb Elimination',
        formalTimeSec: 110,
        shortcutTimeSec: 20,
        problem: 'P1 describes a widely accepted marine-biology model. P2 presents sonar data from 3 expeditions showing exceptions to the model. P3 suggests modifying—not discarding—the model. What is the Primary Purpose?',
        problemTh: 'P1 เล่าทฤษฎีชีววิทยาทางทะเลเดิม | P2 แสดงข้อมูลโซนาร์ที่พบข้อยกเว้น | P3 เสนอให้ปรับปรุงทฤษฎีเดิม (ไม่ใช่โยนทิ้ง) จุดประสงค์หลักคือ?',
        trickSteps: [
          {
            label: { en: 'Read ONLY the opening verbs of A–E', th: 'สแกน "กริยาตัวแรก" ของทุกช้อยส์ก่อน' },
            visual: 'A: Refute completely ✗  |  B: Defend ✗  |  C: Qualify & refine ✓',
            detail: { en: '"Refute completely" contradicts P3 ("not discarding"); "Defend" misses P2 exceptions.', th: 'ตัด "หักล้างทั้งหมด" (ขัดกับ P3) และตัด "ปกป้อง" (ขัดกับ P2)' }
          },
          {
            label: { en: 'Verify full-passage scope', th: 'เช็กว่าครอบคลุมทั้ง 3 ย่อหน้า' },
            visual: '"Present evidence that qualifies an accepted model and propose a refinement" ✓',
            detail: { en: 'Captures P1 (accepted model), P2 (evidence), and P3 (refinement) cleanly!', th: 'ครอบคลุม P1 + P2 + P3 ครบถ้วนด้วยน้ำเสียงเป็นกลาง!' }
          }
        ],
        formal: { en: 'Synthesizing P1→P2→P3 shows the author qualifies rather than discards the original model.', th: 'โครงสร้าง P1→P2→P3 ชี้ว่าผู้เขียนต้องการปรับปรุงทฤษฎีเดิมให้สมบูรณ์ขึ้น' },
        shortcut: { en: 'Match P3’s nuance ("modify, not discard") → look for "qualify / refine"!', th: 'ทางลัด: จับน้ำเสียง P3 ("ปรับปรุง ไม่ใช่ทิ้ง") → มองหาคำว่า qualify / refine!' },
        trapWarning: { en: 'Don’t pick "refute" when the author only modifies or qualifies a theory!', th: 'อย่าเลือก "refute (หักล้างสิ้นเชิง)" ถ้าผู้เขียนแค่เสนอปรับเงื่อนไข!' }
      }
    ],
    quickCheck: [
      {
        prompt: 'Which tone is MOST likely to be the correct author attitude on a GMAT Focus RC passage?',
        promptTh: 'น้ำเสียงผู้เขียนแบบใดที่มีโอกาสเป็นคำตอบที่ถูกมากที่สุดใน GMAT Focus RC?',
        options: ['Outraged condemnation', 'Qualified skepticism', 'Unconditional praise', 'Bitter sarcasm'],
        correctIndex: 1,
        explanation: { en: 'GMAT academic passages almost always use measured, analytical tones like "qualified skepticism"!', th: 'บทความวิชาการ GMAT มักใช้น้ำเสียงที่เป็นกลางและมีเงื่อนไข เช่น "qualified skepticism"!' }
      }
    ]
  },

  'di-data-sufficiency': {
    intuition: {
      en: 'Data Sufficiency tests executive decision-making: know WHEN you have enough information to lock a unique answer without wasting time computing the final number.',
      th: 'Data Sufficiency วัดการตัดสินใจแบบผู้บริหาร: รู้ทันทีว่า "ข้อมูลพอจะฟันธงคำตอบหรือยัง" โดยไม่ต้องเสียเวลาคิดเลขจนถึงบรรทัดสุดท้าย'
    },
    deepDiveSections: [
      {
        heading: { en: '1. Value vs. Yes/No Sufficiency Rules', th: '1. กฎความเพียงพอ: ถามค่า (Value) vs ถาม Yes/No' },
        body: {
          en: 'Value DS: Sufficient = EXACTLY ONE value. Yes/No DS: Sufficient = ALWAYS YES or ALWAYS NO. Only "Sometimes Yes, Sometimes No" is insufficient!',
          th: 'ถามค่า (Value): พอเมื่อได้ค่าเดียวเป๊ะ | ถาม Yes/No: พอเมื่อได้ "ใช่เสมอ" หรือ "ไม่เสมอไป (Always NO)"! จะไม่พอเฉพาะตอนเป็นได้ทั้ง Yes และ No'
        },
        keyTakeaway: { en: 'Definite ALWAYS NO = 100% SUFFICIENT!', th: 'คำตอบ "ไม่แน่นอน (Always NO)" ถือว่าเพียงพอ 100%!' }
      },
      {
        heading: { en: '2. AD / BCE Grid, FROZEN Testing & C-Trap Defense', th: '2. ตาราง AD/BCE, ทดสอบ FROZEN & การหลบกับดักข้อ C' },
        body: {
          en: 'Test (1) alone → cross out AD or BCE. Wipe (1) clean before testing (2) alone. Plug FROZEN values (Fractions, Repeats, One, Zero, Extremes, Negatives) when constraints aren’t restricted to positive integers. And beware the C-Trap when integer constraints solve 1 equation with 2 variables!',
          th: 'เช็ก (1) แยกเดี่ยวก่อน แล้วล้าง (1) ออกจากหัวก่อนเช็ก (2) ใช้สูตร FROZEN (เศษส่วน 1/2, เลข 0, เลข 1, ค่าลบ −2) ทดสอบเสมอ และระวังกับดักข้อ C ในโจทย์จำนวนเต็มบวก!'
        },
        keyTakeaway: { en: '1 equation + 2 positive-integer unknowns CAN be sufficient (classic 705+ C-Trap)!', th: '1 สมการ 2 ตัวแปรที่เป็นจำนวนเต็มบวก อาจเพียงพอได้โดยไม่ต้องรวมสองข้อ!' }
      }
    ],
    comparisonTable: {
      headers: ['DS Trap', 'Why People Miss It', '705+ Counter-Trick'],
      rows: [
        ['Definite NO on Yes/No', 'Equating "No" with "Insufficient"', 'Write "Always YES / Always NO = ✓"'],
        ['C-Trap (Integer eq)', 'Assuming 1 eq, 2 vars never suffices', 'Test small integers for the larger coeff!'],
        ['Carryover (1) → (2)', 'Forgetting to erase (1)', 'Physically cover (1) while checking (2)'],
        ['Hidden Non-Integer / 0', 'Only testing 1, 2, 3', 'Run FROZEN: 1/2, 0, 1, −2']
      ]
    },
    extraWorkedExamples: [
      {
        level: '655 Hard',
        trickTag: 'FROZEN Test',
        formalTimeSec: 120,
        shortcutTimeSec: 22,
        problem: 'Is x² > x ?  (1) x < 1   (2) x < 0',
        problemTh: 'ถามว่า x² > x หรือไม่?  (1) x < 1   (2) x < 0',
        trickSteps: [
          {
            label: { en: 'Test (1) with FROZEN values (1/2 and −2)', th: 'ทดสอบ (1) ด้วยค่า FROZEN (1/2 และ −2)' },
            visual: 'x = 1/2 ⇒ 1/4 > 1/2 (NO)   |   x = −2 ⇒ 4 > −2 (YES)  ⇒  Insufficient!',
            detail: { en: 'Both YES and NO occur → cross out A and D (BCE remains).', th: 'ได้ทั้ง NO และ YES → ไม่พอ! ตัด A, D เหลือ BCE' }
          },
          {
            label: { en: 'Test (2) ALONE (x < 0)', th: 'ทดสอบ (2) แยกเดี่ยว (x < 0)' },
            visual: 'x < 0 ⇒ x² > 0 > x ALWAYS  ⇒  ALWAYS YES ✓!',
            detail: { en: 'Every negative number has positive square > negative x → Sufficient! Answer: B.', th: 'จำนวนลบยกกำลังสองได้บวก ซึ่งมากกว่าจำนวนลบเสมอ (Always YES!) → ตอบ B!' }
          }
        ],
        formal: { en: 'x² > x ⇔ x < 0 or x > 1. (1) overlaps (0,1) and (−∞,0) → Insuff. (2) x < 0 lies fully inside solution set → B.', th: 'x² > x เมื่อ x<0 หรือ x>1 ดังนั้น (1) ไม่พอ แต่ (2) x<0 พอแน่นอน ตอบ B' },
        shortcut: { en: 'Plug 1/2 & −2 into (1) → fails! (2) negative² > negative always → B in 20s!', th: 'ทางลัด FROZEN: แทน 1/2 กับ −2 ใน (1) พัง! ส่วน (2) บวก > ลบเสมอ → ตอบ B!' },
        trapWarning: { en: 'Students who only test integers for (1) (0, −1, −2) miss x = 1/2 and wrongly pick D!', th: 'ถ้าลองแทนแค่จำนวนเต็มจะพลาดกรณี x = 1/2 แล้วเผลอตอบ D!' }
      },
      {
        level: '705+ Elite',
        trickTag: 'C-Trap Integer Lock',
        formalTimeSec: 145,
        shortcutTimeSec: 25,
        problem: 'Maya buys notebooks ($7 each) and pens ($3 each) for $25 total. How many notebooks did she buy?  (1) She bought at least 1 of each.  (2) She bought fewer than 10 items total.',
        problemTh: 'Maya ซื้อสมุด ($7/เล่ม) และปากกา ($3/ด้าม) รวม $25 ซื้อสมุดกี่เล่ม? (1) ซื้ออย่างน้อยอย่างละ 1 ชิ้น (2) ซื้อรวมน้อยกว่า 10 ชิ้น',
        trickSteps: [
          {
            label: { en: 'Solve 7n + 3p = 25 for nonnegative integers FIRST!', th: 'แก้ 7n + 3p = 25 สำหรับจำนวนเต็มก่อนอ่าน (1),(2)!' },
            visual: 'n=0 → 25 (no) | n=1 → 18 (p=6 ✓!) | n=2 → 11 (no) | n=3 → 4 (no)',
            detail: { en: 'There is ONLY ONE integer pair in the entire universe: n = 1, p = 6!', th: 'มีคำตอบจำนวนเต็มแค่คู่เดียวในโลกคือ n = 1, p = 6!' }
          },
          {
            label: { en: 'Check (1) alone and (2) alone', th: 'เช็ก (1) และ (2) แยกกัน' },
            visual: '(1) n=1, p=6 ✓   |   (2) 1+6 = 7 < 10 ✓   ⇒   Choice D ✓!',
            detail: { en: 'Because the stem ALREADY locked n=1 uniquely, EACH statement alone is sufficient → D!', th: 'เพราะตัวโจทย์ล็อกคำตอบ n=1 ไว้แล้ว ทั้ง (1) และ (2) จึงเพียงพอทั้งคู่ → ตอบ D!' }
          }
        ],
        formal: { en: '7n + 3p = 25 over nonnegative integers has the unique solution (n=1, p=6), so both (1) and (2) confirm n = 1 → D.', th: '7n+3p=25 มีคำตอบจำนวนเต็มเดียวคือ (1,6) ดังนั้นทั้ง (1) และ (2) เพียงพอ → D' },
        shortcut: { en: 'Test larger coeff multiples (7n = 7, 14, 21) → only 25−7=18 ÷ 3 → n=1 locked → D!', th: 'ทางลัดเช็กแม่ 7: 25−7=18 หาร 3 ลงตัวตัวเดียว → n=1 ชัวร์ → ตอบ D!' },
        trapWarning: { en: 'Classic 705+ C-Trap: Most students think 1 equation with 2 variables needs (1)+(2) and pick C!', th: 'กับดักข้อ C ระดับ 705+: หลายคนเห็น 1 สมการ 2 ตัวแปรแล้วรีบตอบ C โดยไม่ได้ลองแทนจำนวนเต็ม!' }
      }
    ],
    quickCheck: [
      {
        prompt: 'What does the FROZEN test remind you to plug into DS inequalities?',
        promptTh: 'เทคนิค FROZEN เตือนให้ลองแทนค่าอะไรในโจทย์อสมการ Data Sufficiency?',
        options: ['Only 1, 2, 3', 'Fractions (1/2), Zero (0), One (1), Extremes, Negatives (−2)', 'Only prime numbers', 'Only multiples of 10'],
        correctIndex: 1,
        explanation: { en: 'FROZEN catches 95% of DS inequality traps!', th: 'FROZEN จับกับดักอสมการ DS ได้กว่า 95%!' }
      }
    ]
  },

  'di-msr-ta-gi-tpa': {
    intuition: {
      en: 'Data Insights rewards strategic tool execution—not brute-force math. Let column-sorting do the work on Tables, read units first on Graphics, map tabs in 45 seconds on MSR, and estimate before opening the calculator.',
      th: 'Data Insights วัด "การใช้เครื่องมืออย่างฉลาด" ไม่ใช่คิดเลขถึก กด Sort ตารางทันทีใน TA, อ่านหน่วยแกนกราฟก่อนใน GI, สแกนสารบัญแท็บใน 45 วิสำหรับ MSR และประมาณค่าก่อนเปิดเครื่องคิดเลข!'
    },
    deepDiveSections: [
      {
        heading: { en: '1. Table Analysis (TA) & Graphics Interpretation (GI)', th: '1. เทคนิคไว Table Analysis & Graphics Interpretation' },
        body: {
          en: 'For a median in TA, filter to the requested rows, then sort the relevant values. If the count is odd, take the middle value. If it is even, average the two middle values. On GI, read the title, both axes, units (thousands vs. millions), and whether the graph plots % CHANGE vs. ABSOLUTE VALUE before looking at dropdowns.',
          th: 'ใน TA ให้เลือกเฉพาะแถวที่โจทย์กำหนดแล้วเรียงค่าคอลัมน์ที่เกี่ยวข้อง ถ้าจำนวนค่าเป็นเลขคี่ ให้ใช้ค่าตรงกลาง ถ้าเป็นเลขคู่ ให้เฉลี่ยสองค่าตรงกลาง ส่วนใน GI ให้อ่านชื่อกราฟ แกน หน่วย (พัน vs ล้าน) และเช็กว่าเป็น "% เปลี่ยนแปลง" หรือ "ค่าจริง" ก่อนเลือก dropdown!'
        },
        keyTakeaway: { en: 'No partial credit on DI! Every sub-part (both GI dropdowns / both TPA columns) must be right.', th: 'พาร์ท DI ไม่มีคะแนนครึ่งข้อ ต้องถูกครบทุกช่องในข้อนั้นจึงได้คะแนน!' }
      },
      {
        heading: { en: '2. Multi-Source Reasoning (MSR) & Two-Part Analysis (TPA)', th: '2. กลยุทธ์ MSR หลายแท็บ & Two-Part Analysis' },
        body: {
          en: 'On MSR, spend 45 seconds indexing WHAT is in Tab 1, Tab 2, Tab 3 (note any "except", "minimum", or "capped at" clauses!). On TPA, remember both columns CAN select the exact same row value—and check algebraic dependencies between Col 1 and Col 2.',
          th: 'ใน MSR ใช้ 45 วิทำสารบัญว่าข้อมูลอยู่แท็บไหนและวงกลมคำจำกัด (เช่น capped at, except) ส่วนใน TPA จำไว้ว่าทั้ง 2 คอลัมน์เลือกค่าซ้ำกันได้!'
        },
        keyTakeaway: { en: 'Map MSR tabs once → breeze through all 3 linked questions!', th: 'ทำสารบัญแท็บ MSR ครั้งเดียว ใช้ตอบรวดเดียวได้ 3 ข้อติดกัน!' }
      }
    ],
    comparisonTable: {
      headers: ['DI Format', 'First 15-Second Move', '705+ Trap'],
      rows: [
        ['Table Analysis', 'Sort by target column immediately', 'Computing mean instead of median'],
        ['Graphics Interp.', 'Read axes, units & legend first', 'Confusing % change with actual value'],
        ['MSR (Multi-Tab)', 'Index all tabs + note caps/exceptions', 'Missing a cap clause in Tab 1'],
        ['Two-Part Analysis', 'Link Col 1 & Col 2 equation / constraint', 'Assuming Col 1 and Col 2 must differ']
      ]
    },
    extraWorkedExamples: [
      {
        level: '655 Hard',
        trickTag: 'GI Visual Ratio Shortcut',
        formalTimeSec: 115,
        shortcutTimeSec: 20,
        problem: 'A bar chart shows EV output: Q1=12, Q2=15, Q3=18, Q4=27 GWh. Which quarter-over-quarter % jump was greatest, and what is the annual total?',
        problemTh: 'กราฟแท่งยอดผลิต EV: Q1=12, Q2=15, Q3=18, Q4=27 GWh ช่วงใดโตเป็น % สูงสุด และยอดรวมทั้งปีเท่าไร?',
        trickSteps: [
          {
            label: { en: 'Compare fractional jumps mentally (skip calculator!)', th: 'เทียบสัดส่วนการเพิ่มในใจ (ไม่ต้องเปิดเครื่องคิดเลข!)' },
            visual: 'Q1→Q2: +3/12 (25%)  |  Q2→Q3: +3/15 (20%)  |  Q3→Q4: +9/18 (50% ✓!)',
            detail: { en: 'Q3→Q4 jumped by half of 18 (+50%), crushing 25% and 20%!', th: 'Q3→Q4 เพิ่มตั้ง +9 จากฐาน 18 = +50% ชนะขาด!' }
          },
          {
            label: { en: 'Pair friendly tens to sum cleanly', th: 'จับคู่บวกเลขลงท้าย 10 เพื่อความไว' },
            visual: '(12 + 18) + (15 + 27) = 30 + 42 = 72 GWh ✓',
            detail: { en: 'Friendly pairing prevents silly calculator mistypes!', th: 'จับคู่บวก 30 + 42 = 72 เร็วและไม่กดเลขผิด!' }
          }
        ],
        formal: { en: 'Growth rates: 25%, 20%, 50% → Q3 to Q4. Sum = 12+15+18+27 = 72 GWh.', th: 'อัตราโต 25%, 20%, 50% → Q3→Q4 และผลรวม = 72 GWh' },
        shortcut: { en: '9/18 = 50% jump + (12+18)+(15+27) = 72 without touching calculator!', th: 'ทางลัด: 9/18 = 50% + จับคู่บวก 30+42 = 72 ไม่ต้องเปิดเครื่องคิดเลข!' },
        trapWarning: { en: 'Don’t confuse absolute increase (+9) with percentage increase—here Q3→Q4 wins both, but always check the BASE!', th: 'เช็กฐานตัวหารเสมอเมื่อถาม "เปอร์เซ็นต์การเพิ่ม"!' }
      },
      {
        level: '705+ Elite',
        trickTag: 'TPA Balance Trick',
        formalTimeSec: 130,
        shortcutTimeSec: 20,
        problem: 'Standard containers hold 12 pallets; Express hold 8 pallets. Ship exactly 100 pallets using 10 containers total. Pick Standard & Express counts.',
        problemTh: 'ตู้ Standard จุ 12 พาเลท ตู้ Express จุ 8 พาเลท ส่งของ 100 พาเลทด้วยตู้รวม 10 ตู้ เลือกจำนวนตู้ทั้ง 2 ช่อง?',
        trickSteps: [
          {
            label: { en: 'Find average pallets per container', th: 'หาค่าเฉลี่ยพาเลทต่อตู้' },
            visual: '100 pallets ÷ 10 containers = 10 pallets/container',
            detail: { en: 'Notice 10 is the EXACT midpoint between 8 and 12!', th: 'สังเกตว่า 10 อยู่กึ่งกลางเป๊ะระหว่าง 8 กับ 12!' }
          },
          {
            label: { en: 'Split 10 containers 50/50!', th: 'แบ่ง 10 ตู้อย่างละครึ่งทันที!' },
            visual: 'Standard = 5   |   Express = 5 ✓  (Same value is 100% allowed!)',
            detail: { en: '5×12 + 5×8 = 60 + 40 = 100 pallets!', th: '5×12 + 5×8 = 60 + 40 = 100 เป๊ะ! (เลือกเลขซ้ำสองคอลัมน์ได้!)' }
          }
        ],
        formal: { en: 'S + E = 10 and 12S + 8E = 100 ⇒ 4S = 20 ⇒ S = 5, E = 5.', th: 'แก้ 2 สมการได้ S = 5, E = 5' },
        shortcut: { en: 'Avg = 10 = midpoint(8, 12) ⇒ 5 and 5 in 10 seconds!', th: 'ทางลัดจุดกึ่งกลาง: เฉลี่ย 10 อยู่กลาง 8 กับ 12 พอดี → ตอบ 5 กับ 5 ใน 10 วิ!' },
        trapWarning: { en: 'Never assume TPA Column 1 and Column 2 must be different rows—identical selections are common on 705+ DI!', th: 'ห้ามคิดเองว่าสองคอลัมน์ใน TPA ต้องห้ามซ้ำกัน!' }
      }
    ],
    quickCheck: [
      {
        prompt: 'A sorted GMAT Table Analysis has 9 rows. Which row holds the MEDIAN?',
        promptTh: 'ตาราง Table Analysis ที่กด Sort แล้วมี 9 แถว แถวใดคือค่ามัธยฐาน (Median)?',
        options: ['Row 4', 'Row 5', 'Average of Row 4 & 5', 'Row 6'],
        correctIndex: 1,
        explanation: { en: 'Median of N odd rows = (N+1)/2 = (9+1)/2 = Row 5!', th: 'มัธยฐานของจำนวนแถวคี่ N แถว = (N+1)/2 = แถวที่ 5!' }
      }
    ]
  }
};
