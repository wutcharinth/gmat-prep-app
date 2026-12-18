import type { LessonDeepDive, LessonQuickCheck, BilingualText, StepWorkedExample } from '../types/gmat';
import { VERBAL_DI_ENRICHMENT } from './lessonDeepContentVerbalDI';

export interface LessonEnrichment {
  intuition: BilingualText;
  deepDiveSections: LessonDeepDive[];
  comparisonTable: {
    headers: string[];
    rows: string[][];
  };
  extraWorkedExamples: StepWorkedExample[];
  quickCheck: LessonQuickCheck[];
}

const QUANT_ENRICHMENT: Record<string, LessonEnrichment> = {
  'qr-number-properties': {
    intuition: {
      en: 'GMAT Quant rarely tests tedious multiplication—it tests whether you can see the DNA (prime factors) and parity of numbers. Prime factorization is X-ray vision: breaking 72 into 2³ × 3² instantly exposes divisibility, square roots, LCM, and GCD.',
      th: 'GMAT คณิตศาสตร์ไม่ได้วัดการคูณเลขยาว ๆ แต่วัดว่าคุณมองเห็น "DNA ของตัวเลข" (ตัวประกอบเฉพาะ คู่/คี่) หรือไม่ การแยกตัวประกอบเฉพาะเหมือนแว่นเอกซเรย์ แตก 72 เป็น 2³ × 3² ปุ๊บ โจทย์หารลงตัว รากที่สอง ห.ร.ม. ค.ร.น. จะชัดเจนทันที'
    },
    deepDiveSections: [
      {
        heading: { en: '1. Prime Factorization & Factor Counting (Why "+1" Works)', th: '1. การแยกตัวประกอบเฉพาะ & นับตัวประกอบ (ทำไมต้อง "+1"?)' },
        body: {
          en: 'To build any factor of a number, you decide how many copies of each prime to include—from 0 copies (skip it) up to its full exponent. For 180 = 2² × 3² × 5¹, you have 3 choices for 2 (2⁰, 2¹, 2²), 3 choices for 3 (3⁰, 3¹, 3²), and 2 choices for 5 (5⁰, 5¹) → 3 × 3 × 2 = 18 factors! For any perfect square (like 36 = 6²), every factor pairs up except √n which pairs with itself—guaranteeing an ODD total number of factors.',
          th: 'หัวใจของการนับตัวประกอบคือ "การเลือกหยิบตัวประกอบเฉพาะมาประกอบร่าง" เช่น 180 = 2² × 3² × 5¹ เลข 2 เลือกหยิบได้ 0, 1 หรือ 2 ตัว (รวม 2+1 = 3 แบบ เพราะนับกรณี "ไม่หยิบเลย = 2⁰" ด้วย!) เลข 3 เลือกได้ 3 แบบ และเลข 5 เลือกได้ 2 แบบ นำจำนวนวิธีมาคูณกันได้ 3 × 3 × 2 = 18 ตัวพอดี! ส่วนกำลังสองสมบูรณ์อย่าง 36 (6²) ตัวประกอบทุกตัวจะจับคู่กันหมด (1×36, 2×18, 3×12, 4×9) ยกเว้น 6 ที่จับคู่ตัวเอง (6×6) ทำให้มีจำนวนตัวประกอบรวมเป็น "เลขคี่ตัว" เสมอ!'
        },
        keyTakeaway: { en: 'Add +1 to every prime exponent to include power 0 • Odd # of factors ⇔ Perfect Square (36 has 9).', th: 'บวก 1 ที่เลขชี้กำลังทุกตัวเพื่อนับกรณีกำลัง 0 • ตัวประกอบเป็นเลขคี่ตัว ⇔ กำลังสองสมบูรณ์เสมอ (36 มี 9 ตัว)' },
        miniExample: '180 = 2² × 3² × 5¹  ⇒  Choices: (2+1) × (2+1) × (1+1) = 3 × 3 × 2 = 18 positive factors.'
      },
      {
        heading: { en: '2. Units-Digit Cyclicity (Powers like 7²⁰²⁶)', th: '2. วัฏจักรหลักหน่วยของเลขยกกำลัง (เช่น 7²⁰²⁶)' },
        body: {
          en: 'Units digits cycle in lengths of 1, 2, or 4: [0,1,5,6] never change; [4,9] alternate every 2; [2,3,7,8] repeat every 4. Divide the exponent by 4 and match the remainder (remainder 0 = 4th term!).',
          th: 'หลักหน่วยวนซ้ำไม่เกินรอบละ 4 เสมอ: 0,1,5,6 ลงท้ายเดิมตลอด | 4,9 วนรอบ 2 | 2,3,7,8 วนรอบ 4 แค่เอาเลขชี้กำลังหาร 4 ดูเศษ (เศษ 0 = ตัวที่ 4 ของรอบ!)'
        },
        keyTakeaway: { en: 'Cycle of 7: [7, 9, 3, 1]. Divide exponent by 4; rem 0 → 4th term (1).', th: 'รอบของ 7 คือ [7, 9, 3, 1] หาร 4 เศษ 0 ให้หยิบตัวที่ 4 คือ 1' },
        miniExample: '7²⁰²⁶: 2026 ÷ 4 leaves rem 2 → 2nd term in [7, 9, 3, 1] = 9.'
      },
      {
        heading: { en: '3. Trailing Zeros & Combining Remainder Conditions', th: '3. ศูนย์ต่อท้ายใน n! & การรวมเงื่อนไขเศษเหลือ 2 ตัว' },
        body: {
          en: 'Trailing zeros in n! = count of 5s: ⌊n/5⌋ + ⌊n/25⌋ + ⌊n/125⌋. For two remainder equations (N = 4a+1 and N = 5b+3), list the LARGER divisor first to spot the first common match (13), then write N = LCM(4,5)·m + 13 = 20m + 13.',
          th: 'ศูนย์ต่อท้ายใน n! ให้นับเลข 5 ด้วย ⌊n/5⌋ + ⌊n/25⌋ + ... ส่วนโจทย์เศษเหลือ 2 เงื่อนไข ให้ไล่จากตัวหารที่ "ใหญ่กว่า" เพื่อหาเลขตัวแรกที่ตรงทั้งคู่ แล้วบวก ค.ร.น.×m'
        },
        keyTakeaway: { en: 'General Match Formula: N = LCM(d₁, d₂)·m + First Match.', th: 'สูตรรวม 2 เงื่อนไข: N = ค.ร.น.(d₁, d₂)·m + เลขตัวแรกที่ตรงทั้งคู่' }
      }
    ],
    comparisonTable: {
      headers: ['Pattern', '705+ Fast Trick', 'Classic Trap'],
      rows: [
        ['Total positive factors', '(a+1)(b+1)(c+1)', 'Forgetting exponent 1 on single primes'],
        ['Consecutive n integers', 'Always divisible by n!', 'Forgetting 0 is divisible by every integer'],
        ['Units digit of a^n', 'Cycle of 1, 2, or 4 (n mod 4)', 'Treating remainder 0 as 0th instead of 4th'],
        ['Trailing zeros in n!', '⌊n/5⌋ + ⌊n/25⌋ + ...', 'Forgetting 25 adds TWO 5s (5²)']
      ]
    },
    extraWorkedExamples: [
      {
        level: '605 Medium',
        trickTag: 'Units-Digit Cycle',
        formalTimeSec: 110,
        shortcutTimeSec: 15,
        problem: 'What is the units digit of (3⁴³ × 7²⁸)?',
        problemTh: 'หลักหน่วยของ (3⁴³ × 7²⁸) คือเลขอะไร?',
        trickSteps: [
          {
            label: { en: 'Find units digit of 3⁴³', th: 'หาหลักหน่วยของ 3⁴³' },
            visual: 'Cycle of 3: [3, 9, 7, 1]  |  43 ÷ 4 → rem 3  ⇒  7',
            detail: { en: '43 = 4(10) + 3, so pick the 3rd term in [3, 9, 7, 1] which is 7.', th: '43 หาร 4 เหลือเศษ 3 → หยิบตัวที่ 3 ในรอบ [3, 9, 7, 1] คือ 7' }
          },
          {
            label: { en: 'Find units digit of 7²⁸', th: 'หาหลักหน่วยของ 7²⁸' },
            visual: 'Cycle of 7: [7, 9, 3, 1]  |  28 ÷ 4 → rem 0 (4th!)  ⇒  1',
            detail: { en: '28 is a multiple of 4 (rem 0), so pick the 4th term in [7, 9, 3, 1] which is 1.', th: '28 หาร 4 ลงตัว (เศษ 0) → หยิบตัวที่ 4 ในรอบ [7, 9, 3, 1] คือ 1' }
          },
          {
            label: { en: 'Multiply ONLY the units digits', th: 'คูณเฉพาะหลักหน่วยเข้าด้วยกัน' },
            visual: '7 × 1 = 7 ✓',
            detail: { en: '7 × 1 = 7. Done in 15 seconds!', th: '7 × 1 = 7 เสร็จใน 15 วินาที!' }
          }
        ],
        formal: { en: 'Compute modular residues mod 10 separately: 3⁴ ≡ 1 (mod 10) ⇒ 3⁴³ ≡ 3³ ≡ 7; 7⁴ ≡ 1 ⇒ 7²⁸ ≡ 1. Product ≡ 7.', th: 'ใช้คอนกรูเอนซ์ mod 10: 3⁴³ ≡ 3³ ≡ 7 และ 7²⁸ ≡ 1 คูณกันได้หลักหน่วย 7' },
        shortcut: { en: '43 mod 4 = 3 → 3³ ends in 7; 28 mod 4 = 0 → 7⁴ ends in 1 → 7 × 1 = 7!', th: 'ทางลัด: 43 mod 4 = 3 (ลงท้าย 7) | 28 mod 4 = 0 (ลงท้าย 1) → 7 × 1 = 7!' },
        trapWarning: { en: 'Divide the positive exponent by the actual cycle length. A remainder of 0 selects the last item, which is the 4th item in these two cycles.', th: 'หารเลขชี้กำลังที่เป็นบวกด้วยความยาวรอบจริง ถ้าเหลือเศษ 0 ให้เลือกตัวสุดท้าย ซึ่งในสองรอบนี้คือตัวที่ 4' }
      },
      {
        level: '655 Hard',
        trickTag: 'Factorial 5-Counter',
        formalTimeSec: 130,
        shortcutTimeSec: 12,
        problem: 'What is the greatest integer k such that 10^k divides 30! ?',
        problemTh: 'จำนวนเต็ม k ที่มากที่สุดซึ่งทำให้ 10^k หาร 30! ลงตัวคือเท่าไร?',
        trickSteps: [
          {
            label: { en: 'Split 10^k into primes', th: 'แยก 10^k เป็นตัวประกอบเฉพาะ' },
            visual: '10^k = 2^k × 5^k  (5 is the limiting factor!)',
            detail: { en: 'In 30!, there are far more 2s than 5s, so just count all 5s.', th: 'ใน 30! มีเลข 2 เยอะกว่า 5 มาก เราจึงนับแค่จำนวนเลข 5 ทั้งหมด' }
          },
          {
            label: { en: 'Divide 30 repeatedly by 5', th: 'หาร 30 ด้วย 5 ซ้ำ (ปัดเศษทิ้ง)' },
            visual: '⌊30 / 5⌋ = 6   |   ⌊6 / 5⌋ = 1',
            detail: { en: 'Multiples of 5 give 6 fives; 25 contributes 1 bonus five.', th: 'พหุคูณของ 5 ให้ 6 ตัว และเลข 25 ให้โบนัสเพิ่มอีก 1 ตัว' }
          },
          {
            label: { en: 'Sum the counts', th: 'บวกจำนวนทั้งหมด' },
            visual: 'k = 6 + 1 = 7 ✓',
            detail: { en: 'Maximum k = 7.', th: 'ดังนั้น k มากสุดคือ 7!' }
          }
        ],
        formal: { en: 'Count multiples of 5 (5,10,15,20,25,30 → 6) plus multiples of 25 (25 → 1) = 7 powers of 5.', th: 'นับพหุคูณของ 5 ได้ 6 ตัว บวกตัวแถมจาก 25 อีก 1 ตัว รวม 7' },
        shortcut: { en: '30 ÷ 5 = 6; 6 ÷ 5 = 1 → 6 + 1 = 7 in 10 seconds!', th: 'ทางลัดหาร 5 ต่อเนื่อง: 30÷5 = 6 → 6÷5 = 1 → รวม 6+1 = 7 ใน 10 วิ!' },
        trapWarning: { en: 'Most students answer 6 because they forget 25 = 5² has TWO fives!', th: 'คนส่วนใหญ่มักตอบ 6 เพราะลืมว่า 25 = 5² มีเลข 5 ถึง 2 ตัว!' }
      },
      {
        level: '705+ Elite',
        trickTag: 'Dual-Remainder Bridge',
        formalTimeSec: 150,
        shortcutTimeSec: 22,
        problem: 'Positive integer N leaves remainder 2 when divided by 3, and remainder 3 when divided by 5. What is the remainder when N is divided by 15?',
        problemTh: 'จำนวนเต็มบวก N หาร 3 เหลือเศษ 2 และหาร 5 เหลือเศษ 3 ถามว่า N หาร 15 เหลือเศษเท่าไร?',
        trickSteps: [
          {
            label: { en: 'List the LARGER divisor first (÷ 5 rem 3)', th: 'ไล่ตัวหารที่ "ใหญ่กว่า" ก่อน (หาร 5 เศษ 3)' },
            visual: 'N ∈ { 3,  8,  13,  18, ... }',
            detail: { en: 'Listing the bigger divisor (5) means far fewer candidates to test!', th: 'ไล่จากตัวหารใหญ่ (5) ทำให้เช็กน้อยตัวกว่ามาก!' }
          },
          {
            label: { en: 'Check each against ÷ 3 rem 2', th: 'เช็กทีละตัวว่าตัวไหนหาร 3 เหลือเศษ 2' },
            visual: '3 ÷ 3 → rem 0 ✗   |   8 ÷ 3 → rem 2 ✓!',
            detail: { en: '8 hits the exact match on the very 2nd try!', th: 'เจอเลข 8 ตรงเป๊ะตั้งแต่ตัวที่สอง!' }
          },
          {
            label: { en: 'Write general form with LCM(3,5) = 15', th: 'เขียนรูปทั่วไปด้วย ค.ร.น.(3,5) = 15' },
            visual: 'N = 15m + 8  ⇒  Remainder ÷ 15 is ALWAYS 8 ✓',
            detail: { en: 'Every valid N has remainder 8 when divided by 15.', th: 'N ทุกตัวจึงหาร 15 เหลือเศษ 8 เสมอ!' }
          }
        ],
        formal: { en: 'Solve 5b + 3 ≡ 2 (mod 3) ⇒ 2b ≡ 2 (mod 3) ⇒ b = 3k + 1 ⇒ N = 5(3k+1) + 3 = 15k + 8.', th: 'แก้สมการคอนกรูเอนซ์ได้ N = 15k + 8 เหลือเศษ 8' },
        shortcut: { en: 'Larger divisor list: 3 (no), 8 (8÷3 rem 2 ✓!) → Answer = 8 in 20 seconds!', th: 'ทางลัดไล่แม่ 5: 3 (ไม่), 8 (หาร 3 เศษ 2 เป๊ะ!) → ตอบ 8 ใน 20 วินาที!' },
        trapWarning: { en: 'Don’t waste time trying to solve two linear Diophantine equations—listing the bigger divisor is 4× faster!', th: 'อย่าเสียเวลาแก้สมการ 2 ตัวแปร การไล่จากตัวหารใหญ่เร็วกว่า 4 เท่า!' }
      }
    ],
    quickCheck: [
      {
        prompt: 'How many trailing zeros does 25! have?',
        promptTh: '25! มีเลขศูนย์ต่อท้ายทั้งหมดกี่ตัว?',
        options: ['5', '6', '7', '10'],
        correctIndex: 1,
        explanation: { en: '⌊25/5⌋ + ⌊25/25⌋ = 5 + 1 = 6 trailing zeros!', th: '⌊25/5⌋ + ⌊25/25⌋ = 5 + 1 = 6 ตัว! (25 = 5² เพิ่มให้อีก 1 ตัว)' }
      },
      {
        prompt: 'If positive integer x has an ODD number of total positive factors, which MUST be true?',
        promptTh: 'ถ้าจำนวนเต็มบวก x มีจำนวนตัวประกอบบวกทั้งหมดเป็น "เลขคี่ตัว" ข้อใดต้องเป็นจริงเสมอ?',
        options: ['x is prime', 'x is odd', 'x is a perfect square', 'x is divisible by 3'],
        correctIndex: 2,
        explanation: { en: 'Factors pair up except √x, so odd factor count ⇔ perfect square!', th: 'ตัวประกอบจับคู่กันเสมอ ยกเว้นรากที่สอง √x → จึงต้องเป็นกำลังสองสมบูรณ์!' }
      }
    ]
  },

  'qr-ratios-percents': {
    intuition: {
      en: 'Top 705+ scorers almost never build x-and-y algebra for ratios or mixtures. They convert every percent into a Multiplier, pick Smart Number 100, and flip distances on the Teeter-Totter balance beam.',
      th: 'คนทำ 705+ แทบไม่ตั้งสมการ x, y ยาว ๆ ในบทนี้ แต่ใช้ 3 อาวุธไว: แปลงเป็นตัวคูณ (Multiplier), ตั้งฐาน 100 (Smart Number) และคานงัด (Teeter-Totter)'
    },
    deepDiveSections: [
      {
        heading: { en: '1. Multiplier Chains & Reverse Markups', th: '1. ตัวคูณต่อเนื่อง & การคิดราคาทุนย้อนกลับ' },
        body: {
          en: 'Convert +r% to ×(1+r) and −r% to ×(1−r). To reverse a 30% markup on cost, DIVIDE by 1.30—never multiply by 0.70.',
          th: 'แปลงเพิ่ม r% เป็น ×(1+r) และลด r% เป็น ×(1−r) เมื่อต้องย้อนกลับหากำไร/ต้นทุนจากราคาขาย ให้ "หารด้วย 1.30" เสมอ ห้ามคูณ 0.70 เด็ดขาด!'
        },
        keyTakeaway: { en: 'Undo +r% → divide by (1+r). Undo −r% → divide by (1−r).', th: 'ย้อน +r% ให้หาร (1+r) | ย้อน −r% ให้หาร (1−r)' }
      },
      {
        heading: { en: '2. Teeter-Totter (Alligation) for Mixtures & Weighted Averages', th: '2. คานงัด (Alligation) พิชิตโจทย์สารผสม & ค่าเฉลี่ยถ่วงน้ำหนัก' },
        body: {
          en: 'Draw A —— Avg —— B. Measure distances (Avg−A) and (B−Avg), then FLIP them to get the exact weight ratio Weight(A) : Weight(B).',
          th: 'วาดเส้น A —— Avg —— B วัดระยะห่างสองฝั่งแล้ว "สลับฝั่ง" จะได้อัตราส่วนปริมาณ A : B ทันทีโดยไม่ต้องตั้งสมการ!'
        },
        keyTakeaway: { en: 'Heavier group pulls the overall average CLOSER to its side.', th: 'ฝั่งที่มีปริมาณมากกว่า จะดึงค่าเฉลี่ยรวมให้เข้ามาใกล้ฝั่งตัวเองมากกว่าเสมอ!' }
      },
      {
        heading: { en: '3. Bridging Two Ratios with LCM & Divisibility Screening', th: '3. เชื่อม 2 อัตราส่วนด้วย ค.ร.น. & ตัดช้อยส์ด้วยผลบวกสัดส่วน' },
        body: {
          en: 'Given A:B = 2:3 and B:C = 4:5, scale B to LCM(3,4) = 12 ⇒ A:B:C = 8:12:15. Total integer items MUST be a multiple of 8+12+15 = 35!',
          th: 'ถ้า A:B = 2:3 และ B:C = 4:5 ปรับตัวเชื่อม B ให้เท่ากันที่ ค.ร.น.(3,4) = 12 ได้ A:B:C = 8:12:15 และยอดรวมที่เป็นจำนวนเต็มต้องหารด้วย 8+12+15 = 35 ลงตัวเสมอ!'
        },
        keyTakeaway: { en: 'Integer total MUST be divisible by the sum of reduced ratio parts!', th: 'ยอดรวมจำนวนเต็มต้องหารด้วยผลบวกอัตราส่วนลงตัวเสมอ (ใช้ตัดช้อยส์ได้ทันที!)' }
      }
    ],
    comparisonTable: {
      headers: ['GMAT Phrase', 'Exact Translation', 'Common Trap'],
      rows: [
        ['A is 40% greater than B', 'A = 1.40 · B', 'Writing B = 0.60 · A (WRONG!)'],
        ['Sold at 25% profit on cost', 'Price = 1.25 · Cost', 'Taking 25% of selling price'],
        ['Up 20%, then down 20%', '1.20 × 0.80 = 0.96 (−4%)', 'Assuming +20% and −20% cancel to 0%'],
        ['10% → 12% growth', '+2 pct points (+20% rel)', 'Confusing percentage points with percent']
      ]
    },
    extraWorkedExamples: [
      {
        level: '605 Medium',
        trickTag: 'Smart Number 100',
        formalTimeSec: 115,
        shortcutTimeSec: 18,
        problem: 'The price of a laptop is increased by 20% and then discounted by 25% during a sale. What is the net percentage change from the original price?',
        problemTh: 'ราคาโน้ตบุ๊กปรับขึ้น 20% แล้วลดราคา 25% ในช่วงเซลล์ ราคาสุทธิเปลี่ยนแปลงกี่เปอร์เซ็นต์จากราคาเดิม?',
        trickSteps: [
          {
            label: { en: 'Start with Smart Number 100', th: 'ตั้งราคาเริ่มต้น = 100' },
            visual: 'Start = 100',
            detail: { en: 'No variables needed when the question only asks for a percent!', th: 'โจทย์ถามเป็นเปอร์เซ็นต์ล้วน ตั้งต้น 100 ง่ายและไม่พลาด!' }
          },
          {
            label: { en: 'Apply +20% then −25%', th: 'เพิ่ม 20% แล้วลด 25% (1 ใน 4)' },
            visual: '100 → 120 → 120 − (1/4 of 120) = 120 − 30 = 90',
            detail: { en: '25% of 120 is cleanly 30, bringing price down to 90.', th: 'ลด 25% คือลด 1 ใน 4 ของ 120 = ลด 30 เหลือ 90 พอดี!' }
          },
          {
            label: { en: 'Read net change directly from 100', th: 'เทียบกับ 100 ได้คำตอบทันที' },
            visual: '90 − 100 = −10% (10% decrease) ✓',
            detail: { en: 'Net change is a 10% decrease!', th: 'ลดลงสุทธิ 10%!' }
          }
        ],
        formal: { en: 'P × 1.20 × 0.75 = 0.90P → 10% decrease.', th: 'P × 1.20 × 0.75 = 0.90P → ลดลง 10%' },
        shortcut: { en: 'Convert percents to fractions: (6/5) × (3/4) = 18/20 = 9/10 = −10%!', th: 'ทางลัดเศษส่วน: (6/5) × (3/4) = 9/10 → ลดลง 10% ใน 10 วิ!' },
        trapWarning: { en: 'Trap choice: −5% (from naively doing +20 − 25 = −5). NEVER add/subtract successive percents!', th: 'กับดักยอดฮิต: −5% (เผลอเอา +20 − 25) ห้ามบวกลบเปอร์เซ็นต์ซ้อนตรง ๆ เด็ดขาด!' }
      },
      {
        level: '655 Hard',
        trickTag: 'Teeter-Totter Mix',
        formalTimeSec: 135,
        shortcutTimeSec: 20,
        problem: 'A 20-liter tank holds a 30% alcohol solution. How many liters of pure (100%) alcohol must be added to raise the concentration to 50%?',
        problemTh: 'ถัง 20 ลิตรมีสารละลายแอลกอฮอล์ 30% ต้องเติมแอลกอฮอล์บริสุทธิ์ (100%) กี่ลิตรเพื่อให้ความเข้มข้นเป็น 50%?',
        trickSteps: [
          {
            label: { en: 'Draw Teeter-Totter: 30% — 50% — 100%', th: 'วาดคานงัด: 30% — 50% — 100%' },
            visual: '30%  ←(20)→  50%  ←(50)→  100%',
            detail: { en: 'Left distance = 20; Right distance = 50.', th: 'ระยะฝั่งซ้าย = 20 | ระยะฝั่งขวา = 50' }
          },
          {
            label: { en: 'Flip distances into Volume Ratio', th: 'สลับระยะห่างเป็นอัตราส่วนปริมาณ' },
            visual: 'Vol(30%) : Vol(100%) = 50 : 20 = 5 : 2',
            detail: { en: '50% is closer to 30%, so you have MORE of the 30% solution (5 parts vs 2 parts).', th: '50% ใกล้ 30% มากกว่า ดังนั้นอัตราส่วนสาร 30% ต่อ 100% คือ 5 : 2' }
          },
          {
            label: { en: 'Scale 5 parts = 20L to find 2 parts', th: 'เทียบ 5 ส่วน = 20 ลิตร → หา 2 ส่วน' },
            visual: '5 parts = 20L ⇒ 1 part = 4L ⇒ 2 parts = 8L ✓',
            detail: { en: 'Add exactly 8 liters of pure alcohol!', th: 'เติมแอลกอฮอล์บริสุทธิ์ 8 ลิตรพอดี!' }
          }
        ],
        formal: { en: '(6 + x)/(20 + x) = 0.5 ⇒ 6 + x = 10 + 0.5x ⇒ 0.5x = 4 ⇒ x = 8L.', th: '(6 + x)/(20 + x) = 0.5 → แก้ได้ x = 8 ลิตร' },
        shortcut: { en: 'Distances 20 & 50 → flip to 5:2 → (2/5) × 20L = 8L!', th: 'ทางลัดคานงัด: ระยะ 20 กับ 50 สลับเป็น 5:2 → (2/5) × 20 = 8 ลิตร!' },
        trapWarning: { en: 'Remember: pure alcohol is 100%, pure water is 0%! Always verify which endpoint gets the bigger ratio.', th: 'จำไว้: แอลกอฮอล์บริสุทธิ์ = 100%, น้ำเปล่า = 0%!' }
      },
      {
        level: '705+ Elite',
        trickTag: 'Ratio Divisibility Filter',
        formalTimeSec: 145,
        shortcutTimeSec: 25,
        problem: 'In a firm, the ratio of analysts to associates is 3:4, and associates to managers is 6:5. If total headcount is between 90 and 120, how many managers work at the firm?',
        problemTh: 'อัตราส่วน Analyst : Associate = 3:4 และ Associate : Manager = 6:5 ถ้าพนักงานรวมอยู่ระหว่าง 90 ถึง 120 คน มี Manager กี่คน?',
        trickSteps: [
          {
            label: { en: 'Bridge shared variable (Associates) via LCM(4,6)=12', th: 'เชื่อมตัวร่วม Associate ด้วย ค.ร.น.(4,6) = 12' },
            visual: '3:4 (×3) = 9:12   |   6:5 (×2) = 12:10   ⇒   9 : 12 : 10',
            detail: { en: 'Unified ratio A : As : M = 9 : 12 : 10.', th: 'ได้อัตราส่วนรวม 9 : 12 : 10' }
          },
          {
            label: { en: 'Sum ratio parts to lock Total multiple', th: 'รวมสัดส่วนเพื่อหาพหุคูณของยอดรวม' },
            visual: 'Total = (9 + 12 + 10)k = 31k  ∈ (90, 120)',
            detail: { en: 'Only multiple of 31 between 90 and 120 is 31 × 3 = 93 (so k = 3)!', th: 'พหุคูณของ 31 ที่อยู่ระหว่าง 90–120 มีตัวเดียวคือ 31 × 3 = 93 (ได้ k = 3!)' }
          },
          {
            label: { en: 'Compute Managers = 10k', th: 'คำนวณจำนวน Manager = 10k' },
            visual: 'Managers = 10 × 3 = 30 ✓',
            detail: { en: '30 managers!', th: 'ตอบ 30 คน!' }
          }
        ],
        formal: { en: 'Combine ratios to 9:12:10, sum = 31k. 90 < 31k < 120 ⇒ k = 3 ⇒ Managers = 10(3) = 30.', th: 'รวมสัดส่วนได้ 9:12:10 ผลรวม 31k อยู่ช่วง (90,120) ได้ k=3 → Manager = 30 คน' },
        shortcut: { en: 'Total = 31k → k=3 uniquely → Managers = 10×3 = 30!', th: 'ทางลัด: รวมได้ 31k → k=3 ตัวเดียว → 10×3 = 30 คนทันที!' },
        trapWarning: { en: 'Always check whether you scaled BOTH ratios before adding—don’t add 3+4+5!', th: 'ต้องปรับตัวเชื่อมให้เท่ากันก่อนบวกเสมอ ห้ามเอา 3+4+5 มารวมตรง ๆ!' }
      }
    ],
    quickCheck: [
      {
        prompt: 'A jacket is discounted 20% and then taxed 10%. Net percent change?',
        promptTh: 'เสื้อลดราคา 20% แล้วบวกภาษี 10% ราคาสุทธิเปลี่ยนกี่เปอร์เซ็นต์?',
        options: ['−10%', '−12%', '−8%', '−15%'],
        correctIndex: 1,
        explanation: { en: '0.80 × 1.10 = 0.88 → −12% net decrease!', th: '0.80 × 1.10 = 0.88 → ลดลงสุทธิ 12%!' }
      },
      {
        prompt: 'Men:Women = 3:7 and there are 40 more women than men. Total people?',
        promptTh: 'ชาย:หญิง = 3:7 และมีหญิงมากกว่าชาย 40 คน มีคนทั้งหมดกี่คน?',
        options: ['80', '100', '120', '140'],
        correctIndex: 1,
        explanation: { en: '7k − 3k = 4k = 40 ⇒ k = 10 ⇒ Total = 10k = 100.', th: '7k − 3k = 4k = 40 → k = 10 → รวม 10k = 100 คน' }
      }
    ]
  },

  'qr-rates-work': {
    intuition: {
      en: 'Every Rate/Work/Distance question obeys one law: Rate × Time = Output. When objects move toward each other (or machines work together), ADD their rates. When one chases another, SUBTRACT their rates!',
      th: 'โจทย์อัตราเร็วและงานทั้งหมดใช้กฎเดียวคือ อัตรา × เวลา = ผลลัพธ์ ถ้าวิ่งสวนกันหรือช่วยกันทำงานให้ "บวกอัตรา" แต่ถ้าวิ่งไล่ตามกันให้ "ลบอัตรา"!'
    },
    deepDiveSections: [
      {
        heading: { en: '1. Combined Work & Draining Pipes', th: '1. การช่วยกันทำงาน & ท่อน้ำเข้า-ออก' },
        body: {
          en: 'Convert times into hourly fractions (1/A and 1/B). Helping adds (+1/B); draining/leaking subtracts (−1/B). For 2 helpers: Combined Time = (A×B)/(A+B).',
          th: 'แปลงเวลาเป็นเศษส่วนต่องาน (1/A และ 1/B) ช่วยกันให้บวก ท่อรั่ว/ระบายออกให้ลบ สำหรับ 2 เครื่องช่วยกันใช้สูตรลัด (A×B)/(A+B)'
        },
        keyTakeaway: { en: 'Combined work time is ALWAYS less than the fastest single machine!', th: 'เวลารวมต้อง "น้อยกว่า" เวลาของเครื่องที่เร็วที่สุดเสมอ (ใช้ตัดช้อยส์ได้ทันที!)' }
      },
      {
        heading: { en: '2. Relative Speed (Converging vs. Catch-Up)', th: '2. ความเร็วสัมพัทธ์ (วิ่งสวนกัน vs วิ่งไล่ตาม)' },
        body: {
          en: 'Moving toward each other: Relative Speed = v₁ + v₂, Time to meet = Gap / (v₁ + v₂). Chasing in the same direction: Relative Speed = v_fast − v_slow, Catch-up Time = Head-start Gap / (v_fast − v_slow).',
          th: 'วิ่งเข้าหากัน: ความเร็วสัมพัทธ์ = v₁ + v₂ | วิ่งไล่ตามทิศเดียวกัน: ความเร็วสัมพัทธ์ = vเร็ว − vช้า แล้วเอา "ระยะห่างตั้งต้น ÷ ความเร็วสัมพัทธ์" ได้เวลาทันกันทันที!'
        },
        keyTakeaway: { en: 'Catch-Up Time = Initial Head-Start Distance ÷ (v_fast − v_slow).', th: 'เวลาไล่ทัน = ระยะนำหน้าตั้งต้น ÷ (vเร็ว − vช้า)' }
      }
    ],
    comparisonTable: {
      headers: ['Scenario', '705+ Fast Formula', 'Sanity Check'],
      rows: [
        ['2 machines together', 'T = (A × B) / (A + B)', 'Must be < min(A, B)'],
        ['Fill pipe A, Drain pipe B', 'T = (A × B) / (B − A)', 'Needs B > A to fill'],
        ['Round-trip Avg Speed', '2·v₁·v₂ / (v₁ + v₂)', 'Always < (v₁+v₂)/2'],
        ['Catch-Up / Chase', 'Gap / (v_fast − v_slow)', 'Compute Gap BEFORE fast starts!']
      ]
    },
    extraWorkedExamples: [
      {
        level: '605 Medium',
        trickTag: 'Catch-Up Gap Formula',
        formalTimeSec: 120,
        shortcutTimeSec: 18,
        problem: 'Train A leaves at 8:00 AM at 60 km/h. Train B leaves the same station at 10:00 AM on a parallel track at 90 km/h. At what time does Train B overtake Train A?',
        problemTh: 'รถไฟ A ออก 8:00 น. ความเร็ว 60 กม./ชม. รถไฟ B ออกสถานีเดียวกัน 10:00 น. ความเร็ว 90 กม./ชม. รถไฟ B จะแซง A ตอนกี่โมง?',
        trickSteps: [
          {
            label: { en: 'Find Train A’s head-start gap at 10:00 AM', th: 'หาระยะนำหน้าของ A ตอน 10:00 น.' },
            visual: 'Gap = 2 hrs × 60 km/h = 120 km',
            detail: { en: 'When B starts at 10:00 AM, A is already 120 km ahead.', th: 'ตอน 10:00 น. ที่ B เริ่มออก รถไฟ A นำไปแล้ว 120 กม.' }
          },
          {
            label: { en: 'Compute closing (relative) speed', th: 'หาความเร็วที่ไล่กวด (vเร็ว − vช้า)' },
            visual: 'Closing Speed = 90 − 60 = 30 km/h',
            detail: { en: 'Every hour, B shrinks the gap by 30 km.', th: 'ทุก 1 ชม. รถไฟ B จะลดช่องว่างได้ 30 กม.' }
          },
          {
            label: { en: 'Divide Gap by Closing Speed & add to 10:00 AM', th: 'ระยะห่าง ÷ ความเร็วไล่กวด แล้วบวกจาก 10:00 น.' },
            visual: '120 / 30 = 4 hrs  ⇒  10:00 AM + 4h = 2:00 PM ✓',
            detail: { en: 'Train B catches Train A at 2:00 PM!', th: 'แซงทันเวลา 14:00 น. (2:00 PM)!' }
          }
        ],
        formal: { en: '60(t+2) = 90t ⇒ 120 = 30t ⇒ t = 4 hrs after 10:00 AM = 2:00 PM.', th: '60(t+2) = 90t → t = 4 ชม. หลัง 10:00 น. = 14:00 น.' },
        shortcut: { en: 'Gap = 120 km; Closing = 30 km/h → 4 hrs after B leaves = 2:00 PM!', th: 'ทางลัด: ช่องว่าง 120 ÷ กวดได้ชม.ละ 30 = 4 ชม. → 10:00 + 4 = 14:00 น.!' },
        trapWarning: { en: 'Always add catch-up hours to the SECOND train’s departure time (10:00 AM), NOT 8:00 AM!', th: 'บวกเวลาไล่ทันจากเวลาออกของ "ขบวนหลัง (10:00 น.)" อย่าเผลอบวกจาก 8:00 น.!' }
      },
      {
        level: '705+ Elite',
        trickTag: 'Smart Work Unit (LCM)',
        formalTimeSec: 150,
        shortcutTimeSec: 25,
        problem: 'Pipe A fills a pool in 6 hours, Pipe B fills it in 4 hours, and Drain C empties it in 12 hours. If all three are open together, how many hours to fill the pool?',
        problemTh: 'ท่อ A เติมเต็มใน 6 ชม. ท่อ B เติมเต็มใน 4 ชม. และท่อระบาย C ปล่อยน้ำหมดใน 12 ชม. ถ้าเปิดพร้อมกัน 3 ท่อ จะเต็มในกี่ชม.?',
        trickSteps: [
          {
            label: { en: 'Pick Pool Capacity = LCM(6, 4, 12) = 12 units', th: 'สมมติความจุสระ = ค.ร.น.(6, 4, 12) = 12 หน่วย' },
            visual: 'Capacity = 12 units (Zero fractions!)',
            detail: { en: 'Picking LCM eliminates messy fraction addition completely.', th: 'สมมติความจุ 12 หน่วยทำให้ไม่ต้องบวกลบเศษส่วนเลย!' }
          },
          {
            label: { en: 'Convert each pipe into units/hr', th: 'แปลงแต่ละท่อเป็นหน่วยต่อชม.' },
            visual: 'A = +2/h  |  B = +3/h  |  C = −1/h  ⇒  Net = +4 units/h',
            detail: { en: 'Net fill rate = 2 + 3 − 1 = 4 units per hour.', th: 'อัตราเติมสุทธิ = 2 + 3 − 1 = 4 หน่วย/ชม.' }
          },
          {
            label: { en: 'Divide Capacity by Net Rate', th: 'ความจุ ÷ อัตราสุทธิ' },
            visual: '12 units ÷ 4 units/h = 3 hours ✓',
            detail: { en: 'Pool fills in exactly 3 hours!', th: 'เต็มสระใน 3 ชั่วโมงเป๊ะ!' }
          }
        ],
        formal: { en: 'Net rate = 1/6 + 1/4 − 1/12 = (2+3−1)/12 = 4/12 = 1/3 pool/hr ⇒ 3 hours.', th: 'อัตรารวม 1/6 + 1/4 − 1/12 = 4/12 = 1/3 → 3 ชม.' },
        shortcut: { en: 'LCM=12 units: (+2 +3 −1) = +4/hr → 12/4 = 3 hours in 15s!', th: 'ทางลัดตั้งความจุ 12: (+2 +3 −1) = +4/ชม. → 12÷4 = 3 ชม.!' },
        trapWarning: { en: 'Remember to SUBTRACT draining/emptying pipes!', th: 'อย่าลืมใส่เครื่องหมายลบให้ท่อระบายน้ำออก!' }
      }
    ],
    quickCheck: [
      {
        prompt: 'Machine X takes 4h and Machine Y takes 12h. Together, how many hours?',
        promptTh: 'เครื่อง X ทำเสร็จใน 4 ชม. เครื่อง Y ทำเสร็จใน 12 ชม. ช่วยกันทำเสร็จในกี่ชม.?',
        options: ['3 hours', '4 hours', '6 hours', '8 hours'],
        correctIndex: 0,
        explanation: { en: '(4 × 12) / (4 + 12) = 48 / 16 = 3 hours!', th: '(4 × 12) / (4 + 12) = 48 / 16 = 3 ชั่วโมง!' }
      }
    ]
  },

  'qr-algebra-inequalities': {
    intuition: {
      en: 'Algebra on GMAT Focus is about recognizing hidden symmetry—Difference of Squares x² − y², the sign-flip rule for inequalities, and reading |x − c| < r visually as a circle/segment centered at c.',
      th: 'พีชคณิตใน GMAT วัดการมองเห็นความสมมาตร: ผลต่างกำลังสอง x² − y², กฎกลับเครื่องหมายอสมการ และมองค่าสัมบูรณ์ |x − c| < r เป็นระยะห่างจากจุดกึ่งกลาง c'
    },
    deepDiveSections: [
      {
        heading: { en: '1. The 3 Sacred GMAT Quadratic Identities', th: '1. 3 สูตรกำลังสองศักดิ์สิทธิ์ที่ GMAT ออกซ้ำตลอดกาล' },
        body: {
          en: 'Know (x+y)² = x²+2xy+y², (x−y)² = x²−2xy+y², and especially x² − y² = (x−y)(x+y) BOTH forwards and backwards! They hide inside fractions, roots, and huge numbers like 101² − 99².',
          th: 'จำทั้ง 3 สูตรให้คล่องทั้งเดินหน้าและถอยหลัง โดยเฉพาะ x² − y² = (x−y)(x+y) ที่ซ่อนอยู่ในเศษส่วน ราก และเลขใหญ่เช่น 101² − 99² = (2)(200) = 400!'
        },
        keyTakeaway: { en: 'See a² − b² with big numbers? Factor into (a−b)(a+b) instantly!', th: 'เห็นเลขใหญ่กำลังสองลบกัน แยกเป็น (a−b)(a+b) ทันที!' }
      },
      {
        heading: { en: '2. Inequality Sign Zones (0 < x < 1 vs. Negative)', th: '2. โซนค่าของตัวแปรบนเส้นจำนวน (เศษส่วนแท้ vs ลบ)' },
        body: {
          en: 'x² < x happens ONLY for 0 < x < 1. x³ < x happens for BOTH 0 < x < 1 AND x < −1. Always test 4 zones: −2, −1/2, +1/2, +2.',
          th: 'x² < x เป็นจริงเฉพาะ 0 < x < 1 เท่านั้น! แต่ x³ < x เป็นจริงทั้ง 0 < x < 1 และ x < −1 ให้ทดสอบ 4 โซนเสมอคือ −2, −1/2, +1/2, +2'
        },
        keyTakeaway: { en: 'Never multiply an inequality by a variable whose sign you don’t know!', th: 'ห้ามคูณหรือหารอสมการด้วยตัวแปรที่ไม่รู้เครื่องหมายบวก/ลบ!' }
      }
    ],
    comparisonTable: {
      headers: ['Expression', 'Exact Meaning', '705+ Trap'],
      rows: [
        ['√(x²)', '|x| (always ≥ 0)', 'Writing just x (fails when x < 0!)'],
        ['x² < x', '0 < x < 1', 'Forgetting proper fractions shrink when squared'],
        ['|x − a| < b', 'a − b < x < a + b', 'Forgetting the negative branch'],
        ['a² − b²', '(a − b)(a + b)', 'Expanding big squares by hand']
      ]
    },
    extraWorkedExamples: [
      {
        level: '605 Medium',
        trickTag: 'Difference of Squares',
        formalTimeSec: 110,
        shortcutTimeSec: 10,
        problem: 'What is the value of (1002² − 998²) / 4000 ?',
        problemTh: 'ค่าของ (1002² − 998²) / 4000 เท่ากับเท่าไร?',
        trickSteps: [
          {
            label: { en: 'Spot a² − b² immediately (never square 1002!)', th: 'จับสูตร a² − b² ทันที (ห้ามยกกำลังสองตรง ๆ!)' },
            visual: '1002² − 998² = (1002 − 998)(1002 + 998)',
            detail: { en: 'Factor into difference × sum.', th: 'แยกเป็น (ลบกัน)(บวกกัน)' }
          },
          {
            label: { en: 'Multiply & cancel cleanly', th: 'คูณและตัดทอนทันที' },
            visual: '(4 × 2000) / 4000 = 8000 / 4000 = 2 ✓',
            detail: { en: 'Answer is 2 in 10 seconds!', th: 'ตอบ 2 ใน 10 วินาที!' }
          }
        ],
        formal: { en: '(1002−998)(1002+998)/4000 = (4)(2000)/4000 = 2.', th: '(4)(2000)/4000 = 2' },
        shortcut: { en: '4 × 2000 ÷ 4000 = 2 mentally!', th: 'ทางลัดคิดในใจ: 4 × 2000 ÷ 4000 = 2!' },
        trapWarning: { en: 'Never waste 90 seconds multiplying 1002 × 1002 by hand on GMAT!', th: 'ห้ามเสียเวลาตั้งคูณ 1002×1002 บนกระดาษทดเด็ดขาด!' }
      },
      {
        level: '705+ Elite',
        trickTag: '4-Zone Sign Check',
        formalTimeSec: 140,
        shortcutTimeSec: 25,
        problem: 'If x² + x − 12 < 0, what is the range of x?',
        problemTh: 'ถ้า x² + x − 12 < 0 ค่า x อยู่ในช่วงใด?',
        trickSteps: [
          {
            label: { en: 'Factor the quadratic to find boundary roots', th: 'แยกตัวประกอบหาจุดแบ่งช่วง' },
            visual: '(x + 4)(x − 3) < 0   ⇒   Roots: −4 and +3',
            detail: { en: 'Roots −4 and 3 divide the number line into 3 zones.', th: 'ราก −4 และ 3 แบ่งเส้นจำนวนเป็น 3 ช่วง' }
          },
          {
            label: { en: 'Apply the "< 0 means BETWEEN roots" rule', th: 'ใช้กฎลัด "< 0 แปลว่าอยู่ระหว่างสองราก"' },
            visual: '−4 < x < 3 ✓   (Quick check x=0: −12 < 0 ✓)',
            detail: { en: 'For upward parabola (positive x²): < 0 is inside (−4, 3); > 0 is outside!', th: 'สำหรับพาราโบลาหงาย (< 0 อยู่ "ระหว่าง" ราก, > 0 อยู่ "นอก" ราก) ตอบ −4 < x < 3!' }
          }
        ],
        formal: { en: '(x+4)(x−3) < 0 requires opposite signs ⇒ −4 < x < 3.', th: '(x+4)(x−3) < 0 ต้องมีเครื่องหมายต่างกัน → −4 < x < 3' },
        shortcut: { en: 'Roots −4 & 3 + "< 0" ⇒ strictly BETWEEN roots: −4 < x < 3!', th: 'ทางลัด: ราก −4 กับ 3 และเครื่องหมาย < 0 → อยู่ระหว่างรากทันที: −4 < x < 3!' },
        trapWarning: { en: 'Always verify the x² coefficient is POSITIVE before applying the Between/Outside rule!', th: 'เช็กก่อนเสมอว่าหน้า x² เป็นบวกก่อนใช้กฎอยู่ระหว่างราก!' }
      }
    ],
    quickCheck: [
      {
        prompt: 'If x = −5, what is the value of √(x²) ?',
        promptTh: 'ถ้า x = −5 ค่าของ √(x²) เท่ากับเท่าไร?',
        options: ['−5', '5', '±5', '25'],
        correctIndex: 1,
        explanation: { en: '√((−5)²) = √25 = +5 = |x|! Square root symbol always yields the nonnegative root.', th: '√((−5)²) = √25 = +5 = |x| เสมอ!' }
      }
    ]
  },

  'qr-combinatorics-prob': {
    intuition: {
      en: 'Counting & Probability at 705+ comes down to two decision switches: (1) Does order matter? (Slot Method / nPr vs. nCr) and (2) Is the complement "1 − P(none)" faster than counting every case?',
      th: 'การนับและความน่าจะเป็นระดับ 705+ อยู่ที่ 2 ปุ่มตัดสินใจ: (1) ลำดับสำคัญไหม (จัดตำแหน่ง vs เลือกทีม) และ (2) ใช้ "1 − P(ไม่เกิดเลย)" เร็วกว่านับตรงไหม?'
    },
    deepDiveSections: [
      {
        heading: { en: '1. Slot Method vs. Combination (nCr)', th: '1. วิธีช่องว่าง (Slot Method) vs การเลือกหมู่ (nCr)' },
        body: {
          en: 'Always fill the MOST RESTRICTED slot first (e.g., "must start with a vowel" or "A and B must sit together" → glue A+B into 1 super-block!). Divide by r! ONLY when order among chosen items does not matter.',
          th: 'ใส่เงื่อนไขที่ "จำกัดที่สุด" ก่อนเสมอ (เช่น ถ้า A กับ B ต้องนั่งติดกัน ให้มัดรวมเป็น 1 ก้อนใหญ่ แล้วอย่าลืมคูณ 2! สำหรับการสลับที่ภายในก้อน!)'
        },
        keyTakeaway: { en: 'Glue-Block Trick: N items with 2 glued together = (N−1)! × 2! arrangements.', th: 'สูตรมัดติดกัน: N คน มัด 2 คนติดกัน = (N−1)! × 2! วิธี' }
      },
      {
        heading: { en: '2. 2×2 Double-Set Matrix for Overlapping Sets', th: '2. ตาราง 2×2 สำหรับโจทย์เซตซ้อนทับ (เร็วกว่าแผนภาพเวนน์ 3 เท่า)' },
        body: {
          en: 'Rows = A / Not A; Columns = B / Not B; Right & Bottom = Totals. Every row and column adds up cleanly—even when the problem mixes percents, fractions, and ratios.',
          th: 'สร้างตาราง 2×2 (แถว = A / ไม่ใช่ A, คอลัมน์ = B / ไม่ใช่ B) ทุกแถวและคอลัมน์บวกกันลงตัว แม้โจทย์จะปนทั้งร้อยละและอัตราส่วน!'
        },
        keyTakeaway: { en: 'Total = A + B − Both + Neither.', th: 'ทั้งหมด = A + B − ทั้งคู่ + ไม่ใช่ทั้งคู่' }
      }
    ],
    comparisonTable: {
      headers: ['Trigger Phrase', '705+ Method', 'Formula'],
      rows: [
        ['"At least one..."', 'Complement Rule', '1 − P(none)'],
        ['"A & B sit together"', 'Glue-Block Trick', '(n−1)! × 2!'],
        ['"Choose a committee"', 'Order does NOT matter', 'nCr = n! / (r!(n−r)!)'],
        ['"2 overlapping groups"', '2×2 Matrix', 'Total = A + B − Both + Neither']
      ]
    },
    extraWorkedExamples: [
      {
        level: '655 Hard',
        trickTag: 'Glue-Block Trick',
        formalTimeSec: 120,
        shortcutTimeSec: 18,
        problem: 'In how many ways can 5 executives sit in a row of 5 chairs if Alice and Bob MUST sit next to each other?',
        problemTh: 'จัดผู้บริหาร 5 คนนั่งเรียงแถว 5 เก้าอี้ โดย Alice และ Bob ต้องนั่งติดกันเสมอ ได้กี่วิธี?',
        trickSteps: [
          {
            label: { en: 'Glue Alice + Bob into 1 Super-Block', th: 'มัด Alice + Bob รวมเป็น 1 ก้อน' },
            visual: '[AB]  +  C  +  D  +  E   =  4 objects',
            detail: { en: 'Now we are just arranging 4 objects in a row: 4! = 24 ways.', th: 'ตอนนี้เหลือแค่จัดเรียง 4 ก้อน ได้ 4! = 24 วิธี' }
          },
          {
            label: { en: 'Un-glue: swap Alice & Bob inside the block (× 2!)', th: 'สลับที่ Alice กับ Bob ภายในก้อน (× 2!)' },
            visual: '24 × 2! = 24 × 2 = 48 ways ✓',
            detail: { en: '[AB] and [BA] are both valid → 48 total arrangements!', th: 'ได้ทั้ง AB และ BA → 24 × 2 = 48 วิธี!' }
          }
        ],
        formal: { en: '4! × 2! = 24 × 2 = 48 arrangements.', th: '4! × 2! = 48 วิธี' },
        shortcut: { en: 'Glue = (5−1)! × 2! = 48 in 10 seconds!', th: 'ทางลัดสูตรมัดก้อน: (5−1)! × 2! = 48 วิธีใน 10 วินาที!' },
        trapWarning: { en: 'Classic trap: Picking 24 (forgetting to multiply by 2! for [AB] vs [BA])!', th: 'กับดักคลาสสิก: ตอบ 24 เพราะลืมคูณ 2! สำหรับการสลับ AB กับ BA!' }
      },
      {
        level: '705+ Elite',
        trickTag: '2×2 Overlapping Matrix',
        formalTimeSec: 135,
        shortcutTimeSec: 22,
        problem: 'In a class of 60 MBA students, 38 speak Spanish, 30 speak French, and 10 speak NEITHER. How many students speak BOTH?',
        problemTh: 'นักเรียน MBA 60 คน พูดสเปน 38 คน พูดฝรั่งเศส 30 คน และพูดไม่ได้เลยทั้งคู่ 10 คน มีกี่คนที่พูดได้ทั้งสองภาษา?',
        trickSteps: [
          {
            label: { en: 'Plug directly into Total = A + B − Both + Neither', th: 'แทนตรงเข้าสูตร Total = A + B − Both + Neither' },
            visual: '60 = 38 + 30 − Both + 10',
            detail: { en: 'Combine known numbers: 38 + 30 + 10 = 78.', th: 'รวมตัวเลขที่รู้: 38 + 30 + 10 = 78' }
          },
          {
            label: { en: 'Solve for Both in 1 step', th: 'หาค่า Both ในขั้นเดียว' },
            visual: 'Both = 78 − 60 = 18 students ✓',
            detail: { en: '18 students speak both Spanish and French!', th: 'ตอบ 18 คน!' }
          }
        ],
        formal: { en: '60 − 10 = 50 speak at least one. 38 + 30 − 50 = 18 speak both.', th: 'พูดได้อย่างน้อย 1 ภาษา = 60−10 = 50 → ทั้งคู่ = 38+30−50 = 18 คน' },
        shortcut: { en: '(38 + 30 + 10) − 60 = 18 in 8 seconds!', th: 'ทางลัด: (38 + 30 + 10) − 60 = 18 ใน 8 วินาที!' },
        trapWarning: { en: 'Never forget the "+ Neither" term—omitting it gives 8 instead of 18!', th: 'ห้ามลืมบวกกลุ่ม Neither (10 คน) เด็ดขาด!' }
      }
    ],
    quickCheck: [
      {
        prompt: 'A fair coin is flipped 3 times. Probability of getting AT LEAST ONE Heads?',
        promptTh: 'โยนเหรียญเที่ยงตรง 3 ครั้ง โอกาสออกหัวอย่างน้อย 1 ครั้งคือเท่าไร?',
        options: ['3/8', '1/2', '7/8', '5/8'],
        correctIndex: 2,
        explanation: { en: '1 − P(TTT) = 1 − (1/2)³ = 1 − 1/8 = 7/8!', th: '1 − P(ก้อยล้วน) = 1 − (1/2)³ = 7/8!' }
      }
    ]
  }
};

export const LESSON_ENRICHMENT: Record<string, LessonEnrichment> = {
  ...QUANT_ENRICHMENT,
  ...VERBAL_DI_ENRICHMENT
};
