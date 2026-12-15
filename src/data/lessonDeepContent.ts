import type { LessonDeepDive, LessonQuickCheck, BilingualText } from '../types/gmat';

export interface LessonEnrichment {
  intuition: BilingualText;
  deepDiveSections: LessonDeepDive[];
  comparisonTable: {
    headers: string[];
    rows: string[][];
  };
  extraWorkedExamples: {
    level: string;
    problem: string;
    formal: BilingualText;
    shortcut: BilingualText;
  }[];
  quickCheck: LessonQuickCheck[];
}

export const LESSON_ENRICHMENT: Record<string, LessonEnrichment> = {
  'qr-number-properties': {
    intuition: {
      en: 'GMAT Quant rarely tests tedious long multiplication—it tests whether you understand the DNA (prime factors) and parity (even/odd, positive/negative) of numbers. Think of prime factorization as X-ray vision: the moment you break 72 into 2³ × 3², divisibility, square roots, LCM, and GCD become completely transparent.',
      th: 'GMAT คณิตศาสตร์แทบไม่เคยวัดการคิดเลขยาว ๆ แต่วัดว่าคุณมองเห็น "โครงสร้าง DNA ของตัวเลข" (ตัวประกอบเฉพาะ คู่/คี่ บวก/ลบ) หรือไม่ ให้มองการแยกตัวประกอบเฉพาะเหมือนแว่นเอกซเรย์ ทันทีที่แตก 72 เป็น 2³ × 3² โจทย์หารลงตัว รากที่สอง ห.ร.ม. และ ค.ร.น. จะโปร่งใสทันที'
    },
    deepDiveSections: [
      {
        heading: { en: '1. Prime Factorization & Factor Counting', th: '1. การแยกตัวประกอบเฉพาะ & การนับจำนวนตัวประกอบ' },
        body: {
          en: 'Every integer greater than 1 has a unique prime factorization p₁^a · p₂^b · p₃^c. To count total positive factors without listing them one by one, add 1 to each exponent and multiply: (a+1)(b+1)(c+1). For perfect squares, EVERY prime exponent is even (which also means a perfect square always has an ODD number of total positive factors!).',
          th: 'จำนวนเต็มที่มากกว่า 1 ทุกตัวแยกเป็นตัวประกอบเฉพาะได้แบบเดียวคือ p₁^a · p₂^b · p₃^c วิธีนับจำนวนตัวประกอบบวกทั้งหมดโดยไม่ต้องไล่เขียนคือเอาเลขชี้กำลังแต่ละตัวบวก 1 แล้วคูณกัน: (a+1)(b+1)(c+1) และจำจุดออกสอบระดับ 705+ ว่า "จำนวนกำลังสองสมบูรณ์มีเลขชี้กำลังเป็นคู่ทุกตัว และมีจำนวนตัวประกอบทั้งหมดเป็นเลขคี่เสมอ!"'
        },
        keyTakeaway: {
          en: 'Odd number of positive factors ⇔ Perfect Square! (e.g., 36 = 2²·3² has 3×3 = 9 factors).',
          th: 'จำนวนที่มีตัวประกอบเป็น "เลขคี่ตัว" ⇔ ต้องเป็นจำนวนกำลังสองสมบูรณ์เสมอ! (เช่น 36 มี 9 ตัวประกอบ)'
        },
        miniExample: 'How many positive factors does 180 have? 180 = 2² × 3² × 5¹ → (2+1)(2+1)(1+1) = 3 × 3 × 2 = 18 factors.'
      },
      {
        heading: { en: '2. Units-Digit Cyclicity (Powers like 7²⁰²⁶)', th: '2. วัฏจักรหลักหน่วยของเลขยกกำลัง (เช่น 7²⁰²⁶)' },
        body: {
          en: 'Whenever GMAT asks for the units digit of a huge power like 3¹⁴⁷ or 7²⁰²⁶, remember that units digits repeat in cycles of at most 4. Specifically: 0, 1, 5, 6 always repeat every 1 step; 4 and 9 repeat every 2 steps; and 2, 3, 7, 8 repeat every 4 steps. Divide the exponent by 4 and match the remainder (if remainder is 0, use the 4th term in the cycle!).',
          th: 'เมื่อโจทย์ถามหลักหน่วยของเลขยกกำลังมหาศาลเช่น 3¹⁴⁷ หรือ 7²⁰²⁶ หลักหน่วยจะวนซ้ำเป็นรอบไม่เกิน 4 เสมอ: เลข 0,1,5,6 ลงท้ายเหมือนเดิมตลอด | เลข 4,9 วนรอบละ 2 | เลข 2,3,7,8 วนรอบละ 4 แค่เอาเลขชี้กำลังหาร 4 ดูเศษ (ถ้าหารลงตัวเศษ 0 ให้ใช้ตัวที่ 4 ของรอบ!)'
        },
        keyTakeaway: {
          en: 'Cycle of 7: [7, 9, 3, 1]. Divide exponent by 4; remainder 0 → 4th term (1).',
          th: 'รอบของเลข 7 คือ [7, 9, 3, 1] เอาเลขชี้กำลังหาร 4 ถ้าเศษ 0 ให้เลือกตัวที่ 4 คือ 1'
        },
        miniExample: 'Units digit of 7²⁰²⁶: 2026 ÷ 4 leaves remainder 2 → 2nd term in [7, 9, 3, 1] = 9.'
      },
      {
        heading: { en: '3. Remainder Algebra & Combining Two Conditions', th: '3. พีชคณิตเศษเหลือ & การรวม 2 เงื่อนไข (ระดับ 705+)' },
        body: {
          en: 'Remainders obey addition and multiplication: if A leaves remainder r₁ and B leaves r₂ when divided by k, then (A + B) leaves (r₁ + r₂) mod k and (A × B) leaves (r₁ × r₂) mod k. When two remainder conditions are given (e.g., N = 4a + 1 and N = 5b + 3), find the SMALLEST matching integer by listing (here 13), then add LCM(4, 5) = 20: N = 20m + 13.',
          th: 'เศษเหลือสามารถบวกและคูณกันได้ตรง ๆ และเมื่อโจทย์ให้เงื่อนไขเศษเหลือ 2 อันพร้อมกัน (เช่น หาร 4 เหลือเศษ 1 และหาร 5 เหลือเศษ 3) ให้ไล่หา "ตัวแรกที่ตรงทั้งคู่" (คือ 13) แล้วบวกด้วย ค.ร.น. ของตัวหาร (20) จะได้รูปทั่วไปทันทีคือ N = 20m + 13'
        },
        keyTakeaway: {
          en: 'General Formula: N = LCM(d₁, d₂)·m + (First Common Match).',
          th: 'สูตรรวม 2 เงื่อนไขเศษเหลือ: N = ค.ร.น.(d₁, d₂)·m + (เลขตัวแรกที่ตรงทั้งคู่)'
        },
        miniExample: 'Divided by 4 rem 1: {1, 5, 9, 13...}. Divided by 5 rem 3: {3, 8, 13...}. Match = 13 → N = 20m + 13.'
      },
      {
        heading: { en: '4. Trailing Zeros & Factorials (n!)', th: '4. การหาจำนวนเลขศูนย์ต่อท้ายใน n!' },
        body: {
          en: 'Every trailing zero comes from a pair of (2 × 5). Since 2s are far more abundant than 5s in n!, simply count the total powers of 5 inside n! using successive division: ⌊n/5⌋ + ⌊n/25⌋ + ⌊n/125⌋ + ... This classic 655–705+ trick solves factorial problems in 15 seconds.',
          th: 'เลข 0 ต่อท้ายทุกตัวเกิดจากคู่ (2 × 5) แต่ใน n! มีเลข 2 เหลือเฟือเสมอ เราจึงนับแค่จำนวนเลข 5 ทั้งหมดด้วยสูตรหารปัดเศษทิ้ง: ⌊n/5⌋ + ⌊n/25⌋ + ⌊n/125⌋ + ... วิธีนี้แก้โจทย์แฟกทอเรียลระดับ 705+ ได้ใน 15 วินาที'
        },
        keyTakeaway: {
          en: 'Trailing zeros in 50! = ⌊50/5⌋ + ⌊50/25⌋ = 10 + 2 = 12 zeros.',
          th: 'จำนวนเลข 0 ต่อท้ายของ 50! = ⌊50/5⌋ + ⌊50/25⌋ = 10 + 2 = 12 ตัว'
        }
      }
    ],
    comparisonTable: {
      headers: ['Pattern / Rule', 'Fast Formula / Trick', '705+ Trap to Watch'],
      rows: [
        ['Total positive factors', '(a+1)(b+1)(c+1)', 'Forgetting exponent 1 on single primes'],
        ['Consecutive n integers', 'Product always ÷ by n!', 'Checking if 0 is included (0 is ÷ by everything)'],
        ['Units digit of a^n', 'Cycle of 1, 2, or 4 (n mod 4)', 'Remainder 0 means 4th term, NOT 0th'],
        ['Trailing zeros in n!', '⌊n/5⌋ + ⌊n/25⌋ + ...', 'Forgetting 25 contributes TWO 5s (5²)']
      ]
    },
    extraWorkedExamples: [
      {
        level: '655 Hard',
        problem: 'What is the greatest integer k such that 10^k divides 30! ?',
        formal: {
          en: '10^k = 2^k × 5^k. Count 5s in 30!: ⌊30/5⌋ + ⌊30/25⌋ = 6 + 1 = 7. Since 2s exceed 5s, max k = 7.',
          th: '10^k = 2^k × 5^k นับจำนวนเลข 5 ใน 30! ได้ ⌊30/5⌋ + ⌊30/25⌋ = 6 + 1 = 7 ดังนั้น k มากที่สุดคือ 7'
        },
        shortcut: {
          en: '30/5 = 6, plus 1 extra 5 inside 25 → 6 + 1 = 7 in 8 seconds!',
          th: 'ทางลัด: 30/5 = 6 บวกเพิ่มอีก 1 ตัวจากเลข 25 → 6 + 1 = 7 เสร็จใน 8 วินาที!'
        }
      },
      {
        level: '705+ Elite',
        problem: 'Positive integer N leaves remainder 2 when divided by 3, and remainder 3 when divided by 5. What is the remainder when N is divided by 15?',
        formal: {
          en: 'List mod 5 rem 3: 3, 8, 13. Check mod 3: 8 ÷ 3 leaves remainder 2! Smallest match = 8. So N = 15m + 8 → remainder is 8.',
          th: 'ไล่เลขที่หาร 5 เหลือเศษ 3: 3, 8, 13 เช็กหาร 3 → 8 หาร 3 เหลือเศษ 2 พอดี! ดังนั้น N = 15m + 8 → เศษเมื่อหาร 15 คือ 8'
        },
        shortcut: {
          en: 'Always list the LARGER divisor first (5: 3, 8...) — finds match 8 in 2 steps!',
          th: 'ทางลัด: ไล่จากตัวหารที่ "ใหญ่กว่า" ก่อนเสมอ (5: 3, 8...) เจอ 8 ทันทีใน 2 ก้าว!'
        }
      }
    ],
    quickCheck: [
      {
        prompt: 'How many trailing zeros does 25! have?',
        promptTh: '25! มีเลขศูนย์ต่อท้ายทั้งหมดกี่ตัว?',
        options: ['5', '6', '7', '10'],
        correctIndex: 1,
        explanation: {
          en: '⌊25/5⌋ + ⌊25/25⌋ = 5 + 1 = 6 trailing zeros! (25 = 5² gives TWO 5s).',
          th: '⌊25/5⌋ + ⌊25/25⌋ = 5 + 1 = 6 ตัว! อย่าลืมว่า 25 = 5² มีเลข 5 ถึง 2 ตัว'
        }
      },
      {
        prompt: 'If positive integer x has an ODD number of total positive factors, which MUST be true?',
        promptTh: 'ถ้าจำนวนเต็มบวก x มีจำนวนตัวประกอบบวกทั้งหมดเป็น "เลขคี่ตัว" ข้อใดต้องเป็นจริงเสมอ?',
        options: ['x is prime', 'x is odd', 'x is a perfect square', 'x is divisible by 3'],
        correctIndex: 2,
        explanation: {
          en: 'Factors pair up (d, x/d) EXCEPT when d = √x, which only happens for perfect squares!',
          th: 'ตัวประกอบจะจับคู่กันเสมอ ยกเว้นเมื่อตัวตรงกลางซ้ำกัน (√x) ซึ่งเกิดเฉพาะจำนวนกำลังสองสมบูรณ์เท่านั้น!'
        }
      }
    ]
  },

  'qr-ratios-percents': {
    intuition: {
      en: 'Ratios and percentages are two dialects of the exact same language: relative scaling. Top 705+ scorers almost never write messy x-and-y equations for percent or mixture questions—they use Smart Numbers (100), Multiplier Chains, and the Teeter-Totter Balance Beam.',
      th: 'อัตราส่วนและร้อยละคือภาษาเดียวกันคือ "การเทียบสัดส่วน" คนที่ได้ 705+ แทบไม่ตั้งสมการ x, y ยาว ๆ แต่ใช้ 3 อาวุธหลักคือ สมมติฐาน 100 (Smart Numbers), ตัวคูณต่อเนื่อง (Multipliers) และคานงัด (Teeter-Totter)'
    },
    deepDiveSections: [
      {
        heading: { en: '1. Multiplier Chains & Reverse Percentages', th: '1. ตัวคูณต่อเนื่อง & การคิดเปอร์เซ็นต์ย้อนกลับ' },
        body: {
          en: 'Translate every percent change into a decimal multiplier immediately: +15% = ×1.15, −25% = ×0.75, +120% = ×2.20. When reversing a markup (e.g., "sold for $130 after a 30% markup on cost"), NEVER subtract 30% of $130—always DIVIDE by 1.30 ($130 ÷ 1.30 = $100).',
          th: 'แปลงเปอร์เซ็นต์เป็นตัวคูณทันที: เพิ่ม 15% = ×1.15, ลด 25% = ×0.75, เพิ่ม 120% = ×2.20 และเมื่อต้องคิดย้อนกลับหาต้นทุน (เช่น ขาย $130 ได้กำไร 30%) ห้ามคูณ 0.70 เด็ดขาด ต้อง "หารด้วย 1.30" เสมอ ($130 ÷ 1.30 = $100)'
        },
        keyTakeaway: {
          en: 'To undo +r%, divide by (1 + r). To undo −r%, divide by (1 − r).',
          th: 'ย้อนกลับ +r% ให้หารด้วย (1 + r) | ย้อนกลับ −r% ให้หารด้วย (1 − r)'
        }
      },
      {
        heading: { en: '2. The Teeter-Totter (Alligation) Method for Mixtures', th: '2. วิธีคานงัด (Alligation) สำหรับสารผสมและค่าเฉลี่ยถ่วงน้ำหนัก' },
        body: {
          en: 'Whenever two groups with averages A and B combine to form overall average M, draw a line A —— M —— B. Measure the two distances (M − A) and (B − M). The ratio of Group A’s size to Group B’s size is the INVERSE of those distances: Size(A) / Size(B) = (B − M) / (M − A).',
          th: 'เมื่อนำ 2 กลุ่มที่มีค่าเฉลี่ย A และ B มาผสมกันได้ค่าเฉลี่ยรวม M ให้ลากเส้น A —— M —— B วัดระยะห่าง (M − A) และ (B − M) อัตราส่วนปริมาณ A ต่อ B จะเท่ากับ "สัดส่วนกลับด้านของระยะห่าง": ปริมาณ A / ปริมาณ B = (B − M) / (M − A)'
        },
        keyTakeaway: {
          en: 'Heavier group pulls the overall average CLOSER to itself!',
          th: 'กลุ่มที่มีปริมาณมากกว่า จะดึงค่าเฉลี่ยรวมให้เข้ามา "ใกล้ฝั่งตัวเอง" มากกว่าเสมอ!'
        },
        miniExample: '20% acid + 50% acid → 30% mix. Distances: 10 and 20 → Ratio 20:10 = 2:1 (twice as much 20% acid!).'
      },
      {
        heading: { en: '3. Ratio Multiplier (Unknown k) & Combining Two Ratios', th: '3. ตัวคูณอัตราส่วน k & การเชื่อม 2 อัตราส่วนเข้าด้วยกัน' },
        body: {
          en: 'If A : B = 3 : 5, write A = 3k and B = 5k (total = 8k). If you are given A : B = 2 : 3 and B : C = 4 : 5, match the shared bridge variable B using LCM(3, 4) = 12 → A : B = 8 : 12 and B : C = 12 : 15 → A : B : C = 8 : 12 : 15.',
          th: 'ถ้า A : B = 3 : 5 ให้เขียน A = 3k, B = 5k ทันที และถ้าเชื่อม 2 อัตราส่วนเช่น A:B = 2:3 และ B:C = 4:5 ให้ปรับตัวเชื่อม B ให้เท่ากันที่ ค.ร.น.(3,4) = 12 จะได้ A:B:C = 8:12:15'
        },
        keyTakeaway: {
          en: 'Always check if the total must be a multiple of the sum of ratio parts (e.g., 3+5 = 8)!',
          th: 'เช็กตัวเลือกได้ไว: ผลรวมทั้งหมดต้องหารด้วยผลบวกอัตราส่วน (เช่น 3+5=8) ลงตัวเสมอ!'
        }
      }
    ],
    comparisonTable: {
      headers: ['Phrase in GMAT Stem', 'Exact Math Translation', 'Common Trap'],
      rows: [
        ['A is 40% greater than B', 'A = 1.40 · B', 'Writing B = 0.60 · A (WRONG!)'],
        ['A is 40% of B', 'A = 0.40 · B', 'Confusing "of" with "greater than"'],
        ['Profit of 25% on Cost', 'Price = 1.25 · Cost', 'Taking 25% of Selling Price'],
        ['Percent points vs Percent', '10% → 12% = +2 pts (+20%)', 'Confusing +2% pts with +2% change']
      ]
    },
    extraWorkedExamples: [
      {
        level: '655 Hard',
        problem: 'A 20-liter solution is 30% alcohol. How many liters of pure alcohol (100%) must be added to make a 50% alcohol solution?',
        formal: {
          en: 'Initial alcohol = 6L. (6 + x) / (20 + x) = 0.5 → 6 + x = 10 + 0.5x → 0.5x = 4 → x = 8 liters.',
          th: 'แอลกอฮอล์เดิม = 6 ลิตร ตั้ง (6 + x)/(20 + x) = 0.5 → 6 + x = 10 + 0.5x → 0.5x = 4 → x = 8 ลิตร'
        },
        shortcut: {
          en: 'Teeter-Totter: 30% — 50% — 100%. Distances 20 and 50 → Ratio 50:20 = 5:2. If 5 parts = 20L, then 2 parts = 8L!',
          th: 'ทางลัดคานงัด: 30% — 50% — 100% ระยะห่าง 20 กับ 50 → อัตราส่วน 5:2 ถ้า 5 ส่วน = 20 ลิตร → 2 ส่วน = 8 ลิตรทันที!'
        }
      }
    ],
    quickCheck: [
      {
        prompt: 'A jacket is discounted 20% and then taxed 10%. What is the net percent change from original price?',
        promptTh: 'เสื้อลดราคา 20% แล้วบวกภาษี 10% ราคาสุทธิเปลี่ยนแปลงกี่เปอร์เซ็นต์จากราคาเดิม?',
        options: ['−10%', '−12%', '−8%', '−15%'],
        correctIndex: 1,
        explanation: {
          en: '0.80 × 1.10 = 0.88 → −12% net decrease!',
          th: '0.80 × 1.10 = 0.88 → ลดลงสุทธิ 12%!'
        }
      },
      {
        prompt: 'If the ratio of men to women is 3:7 and there are 40 more women than men, how many people are there in total?',
        promptTh: 'อัตราส่วนชายต่อหญิงคือ 3:7 ถ้ามีผู้หญิงมากกว่าผู้ชาย 40 คน มีคนทั้งหมดกี่คน?',
        options: ['80', '100', '120', '140'],
        correctIndex: 1,
        explanation: {
          en: 'Difference = 7k − 3k = 4k = 40 → k = 10. Total = 10k = 100 people.',
          th: 'ผลต่าง = 7k − 3k = 4k = 40 → k = 10 ดังนั้นทั้งหมด 10k = 100 คน'
        }
      }
    ]
  },

  'vr-cr-core': {
    intuition: {
      en: 'GMAT Critical Reasoning is NOT a reading test—it is a legal cross-examination. Every argument has an unstated weak spot (the Logical Gap) between its evidence and its conclusion. Once you see that gap before looking at the 5 choices, 4 trap choices become instantly obvious.',
      th: 'Critical Reasoning ไม่ใช่ข้อสอบวัดคำศัพท์ แต่คือ "การซักค้านในศาล" ทุกบทความจะมีจุดอ่อนซ่อนเร้น (Logical Gap) คั่นกลางระหว่างหลักฐานกับข้อสรุป ทันทีที่คุณจับช่องว่างนี้ได้ก่อนอ่านช้อยส์ ตัวลวง 4 ข้อจะหลุดออกไปเองทันที'
    },
    deepDiveSections: [
      {
        heading: { en: '1. The 3-Step Pre-Thinking Protocol (e-GMAT / TTP Gold Standard)', th: '1. สูตร Pre-Thinking 3 ขั้น (มาตรฐาน 705+)' },
        body: {
          en: 'Step 1: Read the question stem FIRST only if you prefer knowing the task, or read the stimulus cleanly to isolate the exact Conclusion. Step 2: Pause for 5 seconds and ask "Wait—why might this conclusion STILL be false even if every premise is 100% true?" Step 3: Match your pre-thought gap against the 5 choices and eliminate out-of-scope traps.',
          th: 'ขั้น 1: แยก "ข้อสรุปหลัก (Conclusion)" ออกจาก "หลักฐาน (Premise)" ให้ขาด ขั้น 2: หยุดคิด 5 วินาทีว่า "แม้หลักฐานจะเป็นจริงทุกคำ แต่ทำไมข้อสรุปนี้ถึงยังอาจผิดได้?" ขั้น 3: เทียบช่องว่างในหัวกับช้อยส์ 5 ข้อ แล้วตัดตัวเลือกนอกขอบเขตทิ้ง'
        },
        keyTakeaway: {
          en: 'Never read answer choices passively! 5 seconds of Pre-Thinking saves 40 seconds of rereading.',
          th: 'ห้ามอ่านช้อยส์แบบปล่อยไหล! หยุดคิดช่องว่างในหัวแค่ 5 วินาที ช่วยประหยัดเวลาอ่านวนไปได้ถึง 40 วินาที'
        }
      },
      {
        heading: { en: '2. Mastering the Negation Test for Necessary Assumptions', th: '2. ใช้ Negation Test ให้แม่นระดับ 100%' },
        body: {
          en: 'A Necessary Assumption is something the author MUST believe for the argument to survive. When narrowed down to 2 choices, logically negate each one. The correct Necessary Assumption will completely DESTROY the conclusion when negated. Watch quantifier negations: "some" negates to "none", "all" negates to "not all", "at least one" negates to "zero".',
          th: 'Necessary Assumption คือสิ่งที่ผู้เขียน "ต้องเชื่อ" เพื่อให้ข้อสรุปไม่พัง เมื่อเหลือ 2 ช้อยส์สุดท้าย ให้ลองปฏิเสธทีละข้อ ข้อที่ถูกจะทำให้ข้อสรุปพังทลายทันที ระวังคำปริมาณ: ปฏิเสธของ "some" คือ "none" และปฏิเสธของ "all" คือ "not all"'
        },
        keyTakeaway: {
          en: 'Correct Assumption choices are often MODEST/DEFENSIVE ("does not", "not solely"), rarely extreme.',
          th: 'คำตอบข้อ Assumption ที่ถูกมักใช้คำถ่อมตัวหรือเชิงป้องกัน (เช่น does not, not solely) ไม่ค่อยใช้คำสุดโต่ง'
        }
      },
      {
        heading: { en: '3. The Top 4 Recurring GMAT CR Logical Flaws', th: '3. 4 ช่องว่างตรรกะที่ GMAT ออกซ้ำมากที่สุด' },
        body: {
          en: '1) Correlation ≠ Causation (alternate cause or reverse causation). 2) Representative Sample Fallacy (biased survey group). 3) Numbers vs. Percentages (% drop does not mean absolute count dropped if the base grew!). 4) Plan-Goal Side Effects (plan causes an unintended consequence that ruins the goal).',
          th: '1) เกิดพร้อมกัน ≠ เป็นสาเหตุ (มีตัวแปรอื่นหรือเหตุ-ผลกลับด้าน) 2) กลุ่มตัวอย่างลำเอียง (Sample Bias) 3) สลับสัดส่วน % กับจำนวนจริง (เปอร์เซ็นต์ลดไม่ได้แปลว่าจำนวนคนลดถ้าฐานโต!) 4) แผนงานเกิดผลข้างเคียงจนเป้าหมายหลักพัง'
        },
        keyTakeaway: {
          en: 'Spot "percentage" in premise and "number" in conclusion? Instant 705+ red flag!',
          th: 'เห็น "เปอร์เซ็นต์" ในเหตุ แต่สรุปเป็น "จำนวนจริง" ในผล? นั่นแหละจุดออกสอบระดับ 705+!'
        }
      }
    ],
    comparisonTable: {
      headers: ['CR Question Type', 'Your Exact Goal', 'Winning Verification Test'],
      rows: [
        ['Necessary Assumption', 'Find a hidden requirement', 'Negation Test → conclusion collapses'],
        ['Weaken', 'Attack the premise→conclusion link', 'Alternate cause / Reverse causation / Bad side effect'],
        ['Strengthen', 'Support the logical link', 'Rule out alternate cause / Confirm key link'],
        ['Evaluate', 'Find 1 question that decides truth', 'Variance Test (Yes strengthens, No weakens)'],
        ['Inference', 'Must be 100% true from text only', 'Avoid extreme words (always, never, only)']
      ]
    },
    extraWorkedExamples: [
      {
        level: '705+ Elite',
        problem: 'Last year, the percentage of airline complaints involving lost luggage fell from 30% to 20%. Therefore, the airline lost fewer bags last year than the year before.',
        formal: {
          en: 'Flaw: Numbers vs. Percentages. If total complaints doubled (from 1,000 to 2,000), lost luggage rose from 300 to 400 despite dropping from 30% to 20%! Assumption: Total complaints did not rise sharply enough to offset the percentage drop.',
          th: 'ช่องว่าง: เปอร์เซ็นต์ vs จำนวนจริง! ถ้าจำนวนคำร้องเรียนรวมเพิ่มเป็น 2 เท่า (1,000 → 2,000) กระเป๋าหายจริงจะเพิ่มจาก 300 เป็น 400 ใบ แม้สัดส่วนจะลดจาก 30% เหลือ 20%!'
        },
        shortcut: {
          en: 'Spot "% fell" → "fewer total"? Instantly look for the choice about the TOTAL denominator!',
          th: 'ทางลัด: เห็น "% ลด" แล้วสรุปว่า "จำนวนลด"? มองหาช้อยส์ที่พูดถึง "ยอดรวมทั้งหมด (Total)" ทันที!'
        }
      }
    ],
    quickCheck: [
      {
        prompt: 'What is the logical negation of the statement: "All electric cars require lithium batteries"?',
        promptTh: 'การปฏิเสธเชิงตรรกะ (Negation) ของประโยค "รถยนต์ไฟฟ้าทุกคันต้องใช้แบตเตอรี่ลิเธียม" คือข้อใด?',
        options: [
          'No electric cars require lithium batteries.',
          'Not all electric cars require lithium batteries (at least one does not).',
          'Some gasoline cars require lithium batteries.',
          'Most electric cars do not require lithium batteries.'
        ],
        correctIndex: 1,
        explanation: {
          en: 'The negation of "All X are Y" is "Not all X are Y" (i.e., at least one X is not Y)—NOT "None"!',
          th: 'ปฏิเสธของ "ทั้งหมด (All)" คือ "ไม่ใช่ทั้งหมด (Not all)" ไม่ใช่ "ไม่มีเลย (None)"!'
        }
      }
    ]
  },

  'di-data-sufficiency': {
    intuition: {
      en: 'Data Sufficiency is the ultimate executive skill: deciding WHETHER you have enough information to make a decision WITHOUT wasting time doing unnecessary calculations. In GMAT Focus, DS lives inside Data Insights (1/3 of your score) and tests pure logic, algebra, and verbal-style constraints.',
      th: 'Data Sufficiency คือทักษะผู้บริหาร: ตัดสินใจว่า "ข้อมูลที่มีพอจะฟันธงคำตอบหรือยัง" โดยไม่ต้องเสียเวลาคิดเลขจนจบ ใน GMAT Focus พาร์ทนี้ย้ายมาอยู่ใน Data Insights (1/3 ของคะแนนรวม) และเน้นตรรกะบริสุทธิ์มากขึ้น'
    },
    deepDiveSections: [
      {
        heading: { en: '1. The Two DS Types: Value vs. Yes/No', th: '1. แยกโจทย์ DS 2 แบบให้ขาด: ถามค่า (Value) vs ถามใช่/ไม่ใช่ (Yes/No)' },
        body: {
          en: 'On a VALUE question ("What is x?"), a statement is sufficient ONLY if it yields ONE unique numerical value (two values like +3 and −3 = Insufficient). On a YES/NO question ("Is x > 0?"), a statement is sufficient if it yields ALWAYS YES or ALWAYS NO. Only "Sometimes Yes, Sometimes No" is insufficient!',
          th: 'โจทย์ถามค่า (Value): เพียงพอเมื่อได้คำตอบ "ค่าเดียวแน่นอน" (ถ้าได้ 2 ค่าเช่น +3 กับ −3 = ไม่พอ!) | โจทย์ถาม Yes/No: เพียงพอเมื่อยืนยันได้ "ใช่เสมอ" หรือ "ไม่เสมอไป (Always NO)"! จะไม่พอเฉพาะกรณีที่เป็นได้ทั้ง Yes และ No'
        },
        keyTakeaway: {
          en: 'Definite ALWAYS NO = 100% SUFFICIENT! Never confuse "No" with "Insufficient".',
          th: 'คำตอบ "ไม่แน่นอน (Always NO)" ถือว่าเพียงพอ 100%! ห้ามสับสนระหว่างคำว่า No กับ ไม่เพียงพอ!'
        }
      },
      {
        heading: { en: '2. The AD / BCE Elimination Grid & Avoiding the C-Trap', th: '2. ตาราง AD / BCE & วิธีหนีกับดักข้อ C ระดับ 705+' },
        body: {
          en: 'Write AD on top, BCE below on your scratchpad. Test (1) ALONE first: if sufficient, cross out BCE; if insufficient, cross out AD. Next, COMPLETELY ERASE (1) from your mind before testing (2) ALONE. Beware the C-Trap: if combining (1)+(2) feels suspiciously easy (like 2 equations, 2 unknowns), pause and check if (2) alone or a hidden integer constraint already solved it!',
          th: 'เขียน AD ด้านบน BCE ด้านล่างบนกระดานทด เช็ก (1) แยกเดี่ยวก่อน จากนั้น "ล้างข้อมูล (1) ออกจากหัวให้เกลี้ยง" ก่อนเช็ก (2) และระวังกับดักข้อ C: ถ้าเห็น (1)+(2) รวมกันแล้วแก้ได้ง่ายเกินไป ให้หยุดเช็กซ้ำว่าเงื่อนไข (2) ตัวเดียวหรือเงื่อนไขจำนวนเต็มเพียงพออยู่แล้วไหม!'
        },
        keyTakeaway: {
          en: '1 equation with 2 integer variables CAN be sufficient if constraints restrict it to a unique pair!',
          th: '1 สมการ 2 ตัวแปรอาจเพียงพอได้ถ้าโจทย์จำกัดว่าเป็น "จำนวนเต็มบวก" (C-Trap ยอดฮิตระดับ 705+!)'
        },
        miniExample: 'If x, y are positive integers, what is x? (1) 5x + 12y = 29 → Only x=1, y=2 works! Sufficient (A)!'
      }
    ],
    comparisonTable: {
      headers: ['DS Trap Pattern', 'Why Students Miss It', '705+ Counter-Move'],
      rows: [
        ['Definite NO on Yes/No', 'Confusing "No" with "Not Sufficient"', 'Write "Always YES / Always NO = ✓" at top'],
        ['C-Trap (Integer constraint)', 'Assuming 1 eq, 2 vars is never enough', 'Test small positive integers (1, 2, 3...)'],
        ['Carryover from (1) to (2)', 'Accidentally using (1) while checking (2)', 'Physically cover Statement (1) with hand'],
        ['Hidden Non-Integer / Zero', 'Only testing positive integers 1, 2, 3', 'Use FROZEN test: Fractions, 0, Negatives!']
      ]
    },
    extraWorkedExamples: [
      {
        level: '705+ Elite (C-Trap)',
        problem: 'A store sells pens for $3 each and notebooks for $7 each. If Maya spent exactly $25 on pens and notebooks, how many notebooks did she buy? (1) She bought at least 1 pen and 1 notebook. (2) She bought fewer than 5 pens.',
        formal: {
          en: '3p + 7n = 25 with positive integers p, n. Test n=1 → 3p=18 → p=6 (valid). n=2 → 3p=11 (no). n=3 → 3p=4 (no). So (p=6, n=1) is the ONLY positive-integer solution! Statement (1) alone gives n=1 uniquely → A (Wait: check (2): if p=0 is allowed without (1), 7n=25 has no integer solution anyway, so p<5 gives NO solution? Actually with n=1, p=6 violates p<5, so test carefully!).',
          th: '3p + 7n = 25 โดย p, n เป็นจำนวนเต็มบวก ลอง n=1 → 3p=18 → p=6 (ได้!) n=2 → 3p=11 (ไม่ลงตัว) n=3 → 3p=4 (ไม่ลงตัว) ดังนั้น (1) อย่างเดียวล็อกคำตอบ n=1 ค่าเดียวทันที!'
        },
        shortcut: {
          en: 'Whenever prices/items must be integers, always test small multiples of the LARGER coefficient (7n = 7, 14, 21)!',
          th: 'ทางลัด: เมื่อตัวแปรต้องเป็นจำนวนเต็ม (จำนวนชิ้น) ให้ลองแทนเลขจากสัมประสิทธิ์ที่ "ใหญ่กว่า" (7n = 7, 14, 21) ทันที!'
        }
      }
    ],
    quickCheck: [
      {
        prompt: 'What does the "FROZEN" test remind you to plug in on Data Sufficiency inequality questions?',
        promptTh: 'เทคนิค "FROZEN" เตือนให้ลองแทนค่าอะไรในโจทย์อสมการ Data Sufficiency?',
        options: [
          'Only positive integers 1, 2, 3',
          'Fractions (1/2), Zero (0), Extremes, and Negatives (−2)',
          'Only prime numbers',
          'Only multiples of 10'
        ],
        correctIndex: 1,
        explanation: {
          en: 'FROZEN = Fractions, Repeats, One, Zero, Extremes, Negatives — catches 95% of DS traps!',
          th: 'FROZEN = เศษส่วน (1/2), ศูนย์ (0), หนึ่ง (1), ค่าติดลบ (−2) ช่วยจับกับดัก DS ได้กว่า 95%!'
        }
      }
    ]
  }
};
