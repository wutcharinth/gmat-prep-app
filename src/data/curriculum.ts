import type { Lesson } from '../types/gmat';

export const CURRICULUM_LESSONS: Lesson[] = [
  // ================= QUANTITATIVE REASONING (QR) =================
  {
    id: 'qr-number-properties',
    section: 'QR',
    title: {
      en: 'Number Properties, Divisibility & Remainders',
      th: 'สมบัติของจำนวน การหารลงตัว และเศษเหลือ'
    },
    track: 'BOTH',
    estMinutes: 35,
    summary: {
      en: 'Master prime factorization, LCM/GCD relationships, units-digit cycles, and remainder algebra — the #1 most tested 655–705+ Quant domain.',
      th: 'เจาะลึกการแยกตัวประกอบเฉพาะ ความสัมพันธ์ ห.ร.ม./ค.ร.น. วัฏจักรหลักหน่วย และสมการเศษเหลือ ซึ่งเป็นบทที่ออกบ่อยที่สุดในระดับ 655–705+'
    },
    keyRules: [
      {
        en: 'For any positive integers a and b: a × b = GCD(a, b) × LCM(a, b).',
        th: 'สำหรับจำนวนเต็มบวก a และ b ใด ๆ: a × b = ห.ร.ม.(a, b) × ค.ร.น.(a, b) เสมอ'
      },
      {
        en: 'Remainder equation: N = kq + r, where 0 ≤ r < k. Always test r = 0 if divisibility is possible.',
        th: 'สมการเศษเหลือ: N = kq + r โดย 0 ≤ r < k อย่าลืมเช็กกรณีเศษเป็น 0 ด้วย'
      },
      {
        en: 'Product of n consecutive integers is ALWAYS divisible by n! (e.g., 3 consecutive integers are always divisible by 6).',
        th: 'ผลคูณของจำนวนเต็มเรียงติดกัน n ตัว จะหารด้วย n! ลงตัวเสมอ (เช่น เรียงติดกัน 3 ตัว หารด้วย 6 ลงตัวเสมอ)'
      }
    ],
    formulas: [
      'a × b = GCD(a,b) × LCM(a,b)',
      'Number of factors of p^a · q^b = (a+1)(b+1)',
      'Remainder: N = d·q + r  (0 ≤ r < d)'
    ],
    thaiTrapCallout: {
      en: '700+ Trap: Never assume a variable x is an integer or positive unless explicitly stated! 0 is an even integer, and 1 is NOT prime.',
      th: 'กับดักที่คนไทยมักพลาด: ห้ามเหมารวมว่า x เป็นจำนวนเต็มบวกถ้าโจทย์ไม่ได้บอก! จำไว้ว่า 0 เป็นจำนวนคู่ (even integer) และ 1 ไม่ใช่จำนวนเฉพาะ'
    },
    workedExample: {
      problem: 'If n is a positive integer, what is the remainder when (n³ - n) is divided by 6?',
      formal: {
        en: 'Factor n³ - n = n(n² - 1) = (n - 1)n(n + 1). This is the product of 3 consecutive integers, so at least one is even (divisible by 2) and one is a multiple of 3. Thus it is divisible by 6, giving remainder 0.',
        th: 'แยกตัวประกอบได้ n³ - n = (n - 1)n(n + 1) ซึ่งเป็นจำนวนเต็มเรียงติดกัน 3 ตัว จึงมีอย่างน้อย 1 ตัวหารด้วย 2 ลงตัว และ 1 ตัวหารด้วย 3 ลงตัว ผลคูณจึงหารด้วย 6 ลงตัว เศษ = 0'
      },
      shortcut: {
        en: 'Plug in n = 2: 8 - 2 = 6, remainder 0. Plug in n = 3: 27 - 3 = 24, remainder 0. Done in 15 seconds!',
        th: 'ทางลัดแทนค่า: ลอง n = 2 ได้ 8 - 2 = 6 (เศษ 0), ลอง n = 3 ได้ 27 - 3 = 24 (เศษ 0) ตอบ 0 ได้ใน 15 วินาที!'
      }
    },
    audioScript: {
      en: 'Number Properties briefing for GMAT 705 plus. Remember three golden rules: first, zero is even and one is not prime. Second, the product of n consecutive integers is always divisible by n factorial. Third, always check whether the question restricts variables to integers before picking numbers.',
      th: 'สรุปบทสมบัติของจำนวนสำหรับเป้า 705 บวก จำกฎทอง 3 ข้อครับ ข้อหนึ่ง ศูนย์เป็นจำนวนคู่ และหนึ่งไม่ใช่จำนวนเฉพาะ ข้อสอง ผลคูณจำนวนเต็มเรียงติดกัน n ตัว หารด้วย n แฟกทอเรียลลงตัวเสมอ และข้อสาม เช็กทุกครั้งว่าโจทย์กำหนดให้ตัวแปรเป็นจำนวนเต็มหรือไม่ก่อนแทนค่าครับ'
    }
  },
  {
    id: 'qr-ratios-percents',
    section: 'QR',
    title: {
      en: 'Ratios, Percentages & Weighted Averages',
      th: 'อัตราส่วน ร้อยละ และค่าเฉลี่ยถ่วงน้ำหนัก'
    },
    track: 'BOTH',
    estMinutes: 30,
    summary: {
      en: 'Solve successive percent changes, mixture problems, and weighted averages in under 60 seconds using multipliers and the Alligation (Teeter-Totter) method.',
      th: 'แก้โจทย์เพิ่ม-ลดเปอร์เซ็นต์ซ้อนกัน โจทย์สารผสม และค่าเฉลี่ยถ่วงน้ำหนักให้เสร็จใน 60 วินาทีด้วยตัวคูณและวิธีคานงัด (Alligation)'
    },
    keyRules: [
      {
        en: 'Never add successive percents! +20% then -20% = 1.2 × 0.8 = 0.96 (-4% net).',
        th: 'ห้ามนำเปอร์เซ็นต์มาบวกลบกันตรง ๆ! เพิ่ม 20% แล้วลด 20% = 1.2 × 0.8 = 0.96 (ลดลงสุทธิ 4%)'
      },
      {
        en: 'Weighted Average Teeter-Totter: The ratio of quantities is inversely proportional to their distances from the overall average.',
        th: 'หลักคานงัดค่าเฉลี่ยถ่วงน้ำหนัก: อัตราส่วนปริมาณจะแปรผกผันกับระยะห่างจากค่าเฉลี่ยรวมเสมอ'
      }
    ],
    formulas: [
      'Percent Change = (New - Old) / Old × 100%',
      'Successive: Final = Initial × (1 + r1)(1 + r2)',
      'Weighted Avg Ratio: W1 / W2 = (Avg - x2) / (x1 - Avg)'
    ],
    thaiTrapCallout: {
      en: '"A is 40% greater than B" means A = 1.4B, NOT B = 0.6A. Always identify the base word right after "than" or "of".',
      th: 'กับดักที่คนไทยมักพลาด: "A มากกว่า B อยู่ 40%" คือ A = 1.4B ไม่ใช่ B = 0.6A ให้ดูคำหลัง "than" หรือ "of" เป็นตัวหาร (ฐาน) เสมอ'
    },
    workedExample: {
      problem: 'A stock rises 25% in Month 1 and drops 20% in Month 2. What is the net percent change?',
      formal: {
        en: 'Let initial price = P. After Month 1: 1.25P. After Month 2: 1.25P × 0.80 = 1.00P. Net change = 0%.',
        th: 'ให้ราคาเริ่มต้น = P เดือนแรกขึ้น 25% เป็น 1.25P เดือนสองลง 20% เป็น 1.25P × 0.80 = 1.00P เปลี่ยนแปลงสุทธิ 0%'
      },
      shortcut: {
        en: 'Use smart number 100: 100 → 125 → 125 - 25 = 100. Instant 0%!',
        th: 'ทางลัดตั้งต้น 100: 100 → 125 → ลด 20% ของ 125 คือลด 25 กลับมาที่ 100 พอดี ตอบ 0%'
      }
    },
    audioScript: {
      en: 'Ratios and Percents briefing. Whenever you see successive percent changes, convert immediately to multipliers. And for any mixture or weighted average problem, draw a quick number line and invert the distance ratio to skip algebra completely.',
      th: 'สรุปบทอัตราส่วนและร้อยละครับ เจอเปอร์เซ็นต์เพิ่มลดหลายรอบให้แปลงเป็นตัวคูณทันที และถ้าเจอโจทย์สารผสมหรือค่าเฉลี่ยถ่วงน้ำหนัก ให้ใช้ระยะห่างจากค่าเฉลี่ยแล้วสลับสัดส่วน จะได้คำตอบโดยไม่ต้องตั้งสมการยาวเลยครับ'
    }
  },
  {
    id: 'qr-rates-work',
    section: 'QR',
    title: {
      en: 'Rates, Work & Relative Speed',
      th: 'อัตราเร็ว งาน และความเร็วสัมพัทธ์'
    },
    track: 'BOTH',
    estMinutes: 30,
    summary: {
      en: 'Structure RTW (Rate × Time = Work/Distance) tables cleanly and master combined work rates and round-trip average speed.',
      th: 'จัดตาราง อัตรา × เวลา = งาน/ระยะทาง ให้เป็นระบบ พร้อมสูตรลัดงานร่วมกันและความเร็วเฉลี่ยไป-กลับ'
    },
    keyRules: [
      {
        en: 'Always add RATES, never add times! Combined rate = 1/A + 1/B = (A + B) / (AB).',
        th: 'ต้องบวกที่ "อัตราการทำงาน" เสมอ ห้ามเอาเวลามาบวกหรือเฉลี่ยกัน! เวลาร่วม = (A × B) / (A + B)'
      },
      {
        en: 'Average Speed = Total Distance / Total Time (never the simple average of two speeds unless times are equal).',
        th: 'ความเร็วเฉลี่ย = ระยะทางรวม / เวลารวม (สำหรับไป-กลับระยะเท่ากันใช้สูตรลัด 2v1v2 / (v1 + v2))'
      }
    ],
    formulas: [
      'Distance = Rate × Time',
      'Combined Work Time (2 machines) = (A × B) / (A + B)',
      'Round-trip Avg Speed = 2·v1·v2 / (v1 + v2)'
    ],
    thaiTrapCallout: {
      en: 'Watch unit conversions! Minutes vs. hours and meters/sec vs. km/hr are the #1 careless mistake on timed GMAT Quant.',
      th: 'กับดักที่คนไทยมักพลาด: เช็กหน่วยเวลาทุกครั้ง! โจทย์ชอบให้เป็นนาทีแต่ถามเป็นชั่วโมง หรือให้กม./ชม. แต่ถามเป็นเมตร/วินาที'
    },
    workedExample: {
      problem: 'Machine A fills a tank in 6 hours; Machine B fills it in 3 hours. Working together, how long do they take?',
      formal: {
        en: 'Rate A = 1/6, Rate B = 1/3. Combined rate = 1/6 + 2/6 = 3/6 = 1/2 tank/hr → Time = 2 hours.',
        th: 'อัตรา A = 1/6, อัตรา B = 1/3 รวมกัน = 3/6 = 1/2 ถังต่อชม. ดังนั้นใช้เวลา 2 ชั่วโมง'
      },
      shortcut: {
        en: 'Formula (A×B)/(A+B) = (6×3)/(6+3) = 18/9 = 2 hours.',
        th: 'ทางลัด (A×B)/(A+B) = (6×3)/(6+3) = 18/9 = 2 ชั่วโมงทันที'
      }
    },
    audioScript: {
      en: 'Rates and Work briefing. Two rules save minutes: never average speeds directly—always divide total distance by total time. And for two workers together, multiply their times and divide by the sum of their times.',
      th: 'สรุปบทอัตราเร็วและงานครับ จำสองข้อสั้น ๆ คือ ห้ามเอาความเร็วมาบวกหารสองตรง ๆ ให้ใช้ระยะทางรวมหารเวลารวมเสมอ และถ้าทำงานร่วมกันสองคน ใช้สูตรผลคูณเวลาหารด้วยผลบวกเวลาครับ'
    }
  },
  {
    id: 'qr-algebra-inequalities',
    section: 'QR',
    title: {
      en: 'Algebra, Inequalities & Absolute Value',
      th: 'พีชคณิต อสมการ และค่าสัมบูรณ์'
    },
    track: 'BOTH',
    estMinutes: 35,
    summary: {
      en: 'Handle quadratic identities, sign-flip inequality traps, and geometric interpretation of absolute value |x - c| < r.',
      th: 'เชี่ยวชาญสูตรกำลังสอง อสมการที่ต้องกลับเครื่องหมาย และมองค่าสัมบูรณ์เป็นระยะทางบนเส้นจำนวน'
    },
    keyRules: [
      {
        en: 'Never multiply or divide an inequality by a variable unless you KNOW its sign (+ or -).',
        th: 'ห้ามคูณหรือหารอสมการด้วยตัวแปรเด็ดขาด ถ้ายังไม่รู้แน่ชัดว่าตัวแปรนั้นเป็นบวกหรือลบ'
      },
      {
        en: 'Memorize the 3 GMAT identities: (x+y)², (x-y)², and x² - y² = (x-y)(x+y).',
        th: 'จำสูตรกำลังสอง 3 สูตรให้ขึ้นใจ โดยเฉพาะผลต่างกำลังสอง x² - y² = (x-y)(x+y) ที่ออกบ่อยมาก'
      }
    ],
    formulas: [
      'x² - y² = (x - y)(x + y)',
      '|x - a| < b  ⇔  a - b < x < a + b',
      '√(x²) = |x|  (NOT just x!)'
    ],
    thaiTrapCallout: {
      en: '√(x²) = |x|, NOT x! And x² < x means 0 < x < 1 (a positive proper fraction).',
      th: 'กับดักที่คนไทยมักพลาด: √(x²) เท่ากับ |x| ไม่ใช่ x เฉย ๆ! และถ้าเห็น x² < x แปลว่า x อยู่ระหว่าง 0 ถึง 1 เสมอ'
    },
    workedExample: {
      problem: 'If |2x - 6| < 10, how many integer values of x satisfy the inequality?',
      formal: {
        en: '-10 < 2x - 6 < 10 → -4 < 2x < 16 → -2 < x < 8. Integers from -1 to 7 inclusive: 7 - (-1) + 1 = 9 integers.',
        th: '-10 < 2x - 6 < 10 → บวก 6 ตลอดได้ -4 < 2x < 16 → หาร 2 ได้ -2 < x < 8 จำนวนเต็มคือ -1 ถึง 7 มีทั้งหมด 7 - (-1) + 1 = 9 ตัว'
      },
      shortcut: {
        en: 'Divide by 2 first: |x - 3| < 5 → center at 3, radius 5 → (-2, 8) → 9 integers.',
        th: 'หาร 2 ก่อนได้ |x - 3| < 5 แปลว่าห่างจากจุดกึ่งกลาง 3 ไม่เกิน 5 คือช่วง (-2, 8) นับได้ 9 ตัวทันที'
      }
    },
    audioScript: {
      en: 'Algebra and Inequalities briefing. Remember that the square root of x squared equals the absolute value of x, and never cancel a variable across an inequality without knowing its sign.',
      th: 'สรุปบทพีชคณิตและอสมการครับ จำไว้ว่า รูทของ x กำลังสองเท่ากับค่าสัมบูรณ์ของ x เสมอ และห้ามเอาตัวแปรมาคูณหารตัดทอนในอสมการถ้ายังไม่รู้เครื่องหมายบวกหรือลบครับ'
    }
  },
  {
    id: 'qr-combinatorics-prob',
    section: 'QR',
    title: {
      en: 'Combinatorics, Probability & Overlapping Sets',
      th: 'การนับ ความน่าจะเป็น และเซตซ้อนทับ'
    },
    track: 'DEEP_ONLY',
    estMinutes: 40,
    summary: {
      en: 'Conquer 705+ counting & probability problems using slot method, complement rule (1 - P(none)), and 2×2 Double-Set Matrices.',
      th: 'พิชิตโจทย์ระดับ 705+ ด้วยวิธีช่องว่าง กฎส่วนเติมเต็ม (1 - โอกาสที่ไม่เกิดเลย) และตาราง 2×2 สำหรับโจทย์เซต'
    },
    keyRules: [
      {
        en: 'Whenever you see "at least one", immediately compute 1 - P(none).',
        th: 'เมื่อไหร่ที่เจอคำว่า "อย่างน้อย 1" (at least one) ให้ใช้สูตร 1 - P(ไม่เกิดเลย) ทันที เร็วกว่ามาก'
      },
      {
        en: 'For 2 overlapping sets, always draw a 2×2 Matrix instead of a Venn diagram — it handles percents and ratios effortlessly.',
        th: 'โจทย์เซต 2 กลุ่มให้วาดตาราง 2×2 แทนแผนภาพเวนน์ จะใส่อัตราส่วนและเปอร์เซ็นต์ได้ง่ายและไม่พลาด'
      }
    ],
    formulas: [
      'nCr = n! / [r!(n - r)!]',
      'P(at least one) = 1 - P(none)',
      'Total = A + B - Both + Neither'
    ],
    thaiTrapCallout: {
      en: 'Order matters = Permutation (nPr); Order does NOT matter = Combination (nCr). Watch for "with replacement" vs "without replacement".',
      th: 'กับดักที่คนไทยมักพลาด: เช็กให้ดีว่า "ลำดับสำคัญไหม" (เลือกตำแหน่ง = nPr, เลือกเป็นทีม = nCr) และหยิบแล้วใส่คืนหรือไม่ใส่คืน'
    },
    workedExample: {
      problem: 'A fair coin is flipped 4 times. What is the probability of getting at least one Heads?',
      formal: {
        en: 'Total outcomes = 2⁴ = 16. Only 1 outcome has zero Heads (TTTT). So P(at least one H) = 1 - 1/16 = 15/16.',
        th: 'ผลลัพธ์ทั้งหมด = 2⁴ = 16 แบบ มีเพียง 1 แบบที่ไม่ออกหัวเลย (ก้อยล้วน) ดังนั้น P(อย่างน้อย 1 หัว) = 1 - 1/16 = 15/16'
      },
      shortcut: {
        en: '1 - (1/2)⁴ = 1 - 1/16 = 15/16 in 5 seconds.',
        th: 'ใช้ 1 - (1/2)⁴ = 15/16 เสร็จใน 5 วินาที'
      }
    },
    audioScript: {
      en: 'Combinatorics and Probability briefing. The two highest-ROI tools for 700-level questions are the complement rule for at-least-one questions and the two-by-two matrix for overlapping sets.',
      th: 'สรุปบทการนับและความน่าจะเป็นครับ เครื่องมือทำแต้มไวระดับ 700 คือสูตร 1 ลบกรณีไม่เกิดเลยสำหรับคำว่าอย่างน้อยหนึ่ง และตาราง 2 คูณ 2 สำหรับโจทย์เซตครับ'
    }
  },

  // ================= VERBAL REASONING (VR) =================
  {
    id: 'vr-cr-core',
    section: 'VR',
    title: {
      en: 'Critical Reasoning: Argument Structure & Assumptions',
      th: 'Critical Reasoning: โครงสร้างเหตุผลและสมมติฐานซ่อนเร้น'
    },
    track: 'BOTH',
    estMinutes: 35,
    summary: {
      en: 'Deconstruct any CR stimulus into Premise → Logical Gap → Conclusion, and master the Negation Test for Necessary Assumption questions.',
      th: 'แยกโครงสร้างโจทย์ CR ให้ขาด (เหตุ → ช่องว่างตรรกะ → ข้อสรุป) และใช้เทคนิคปฏิเสธตัวเลือก (Negation Test) เพื่อหาข้อสมมติฐานที่แม่น 100%'
    },
    keyRules: [
      {
        en: 'Always identify the Conclusion FIRST (look for therefore, thus, consequently, should, predicts).',
        th: 'หา "ข้อสรุปหลัก" (Conclusion) ให้เจอก่อนเสมอ โดยสังเกตคำเชื่อมเช่น therefore, thus, suggests that, should'
      },
      {
        en: 'Negation Test: Negate your candidate assumption. If the argument falls apart completely, it is the correct Necessary Assumption!',
        th: 'เทคนิค Negation Test: ลองใส่คำว่า "ไม่" หน้าตัวเลือกที่สงสัย ถ้าข้อสรุปพังทลายทันที แสดงว่าข้อนั้นคือ Assumption ที่ถูกต้อง!'
      }
    ],
    thaiTrapCallout: {
      en: 'Never pick an "out-of-scope" answer just because it sounds true in real life! GMAT CR only cares about the exact gap between the stated premise and conclusion.',
      th: 'กับดักที่คนไทยมักพลาด: ห้ามเลือกข้อที่ "ฟังดูจริงในชีวิตประจำวัน" แต่นอกขอบเขตของข้อสรุป! GMAT วัดเฉพาะช่องว่างระหว่างเหตุกับผลในโจทย์เท่านั้น'
    },
    workedExample: {
      problem: 'City X installed 50 speed cameras last year and traffic accidents fell 18%. Therefore, speed cameras reduce accidents.',
      formal: {
        en: 'Gap: Correlation ≠ Causation. Another factor (e.g., road resurfacing or lower traffic volume) could have caused the 18% drop.',
        th: 'ช่องว่างตรรกะ: เกิดพร้อมกันไม่ได้แปลว่าเป็นสาเหตุ (Correlation ≠ Causation) อาจมีปัจจัยอื่นเช่นปริมาณรถลดลงหรือซ่อมถนนใหม่'
      },
      shortcut: {
        en: 'To WEAKEN: find an alternate cause or show accidents fell equally where no cameras were installed. To ASSUME: rule out alternate causes.',
        th: 'ทางลัด: ถ้าถาม Weaken ให้หาสาเหตุอื่นมาแย้ง ถ้าถาม Assumption ให้ตัดสาเหตุอื่นทิ้ง'
      }
    },
    audioScript: {
      en: 'Critical Reasoning briefing. Before reading a single answer choice, pre-think the exact logical gap between premise and conclusion. On assumption questions, apply the negation test—if negating the choice destroys the conclusion, lock it in.',
      th: 'สรุปบท Critical Reasoning ครับ ก่อนอ่านตัวเลือก ให้จับข้อสรุปและช่องว่างตรรกะในหัวก่อนเสมอ และสำหรับข้อถาม Assumption ให้ใช้ Negation Test คือลองปฏิเสธตัวเลือก ถ้าข้อสรุปพังทันที ข้อนั้นคือคำตอบครับ'
    }
  },
  {
    id: 'vr-cr-weaken-strengthen',
    section: 'VR',
    title: {
      en: 'CR Mastery: Weaken, Strengthen, Evaluate & Boldface',
      th: 'CR ระดับสูง: หักล้าง สนับสนุน ประเมิน และข้อความตัวหนา'
    },
    track: 'DEEP_ONLY',
    estMinutes: 40,
    summary: {
      en: 'Attack 675–705+ CR questions: causal reasoning, plan-goal arguments, variance test for Evaluate, and structural role mapping for Boldface.',
      th: 'พิชิตโจทย์ CR ระดับ 675–705+ ทั้งแนวเหตุ-ผล แนวแผนงาน-เป้าหมาย การประเมินด้วยคำถามปลายเปิด และวิเคราะห์บทบาทประโยคตัวหนา (Boldface)'
    },
    keyRules: [
      {
        en: 'For Evaluate questions, use the Variance Test: answering "Yes" should strengthen the conclusion and answering "No" should weaken it.',
        th: 'สำหรับข้อ Evaluate ให้ลองตอบคำถามนั้นด้วย "ใช่" กับ "ไม่ใช่" ถ้าคำตอบหนึ่งช่วยหนุนและอีกคำตอบหนึ่งหักล้างข้อสรุป แสดงว่าถูก!'
      },
      {
        en: 'For Boldface, classify each bold sentence as: Background, Evidence/Premise, Counter-premise, Intermediate Conclusion, or Main Conclusion.',
        th: 'สำหรับข้อ Boldface ให้แยกบทบาทประโยคตัวหนาก่อนดูช้อยส์ว่าเป็น ข้อมูลพื้นฐาน หลักฐาน ข้อโต้แย้ง หรือข้อสรุปหลัก'
      }
    ],
    thaiTrapCallout: {
      en: 'Watch extreme words in Inference questions (always, only, must, never), whereas in Strengthen/Weaken, strong impact is actually helpful!',
      th: 'กับดักที่คนไทยมักพลาด: คำสุดโต่งเช่น always, never, only มักเป็นตัวลวงในข้อ Inference แต่ในข้อ Weaken/Strengthen คำที่หนักแน่นกลับมักเป็นตัวช่วยที่ดี'
    },
    workedExample: {
      problem: 'A café plans to cut costs by switching to cheaper coffee beans without losing customers.',
      formal: {
        en: 'Evaluate: "Will regular customers notice the taste difference and switch to competing cafés?" Yes → plan fails; No → plan succeeds.',
        th: 'ข้อ Evaluate ที่ดีคือ "ลูกค้าประจำจะสังเกตเห็นรสชาติที่เปลี่ยนไปและย้ายร้านไหม?" ถ้าใช่แผนพัง ถ้าไม่ใช่แผนสำเร็จ'
      },
      shortcut: {
        en: 'Plan-Goal arguments almost always fail due to an unintended side effect or a missing prerequisite.',
        th: 'ทางลัดโจทย์แผนงาน (Plan-Goal): มักโดนหักล้างด้วย "ผลข้างเคียงที่ทำให้เป้าหมายหลักพัง"'
      }
    },
    audioScript: {
      en: 'Advanced Critical Reasoning briefing. On Evaluate questions, apply the variance test so one answer strengthens and the opposite weakens. On plan-goal arguments, look for hidden side effects that undermine the goal.',
      th: 'สรุป CR ระดับสูงครับ ข้อ Evaluate ให้ใช้การทดสอบสองฝั่งคือตอบใช่แล้วหนุน ตอบไม่แล้วหักล้าง ส่วนโจทย์แนวแผนงานให้มองหาผลข้างเคียงที่จะทำให้เป้าหมายหลักไม่สำเร็จครับ'
    }
  },
  {
    id: 'vr-rc-mechanics',
    section: 'VR',
    title: {
      en: 'Reading Comprehension: Active Passage Mapping',
      th: 'Reading Comprehension: กลไกการอ่านจับโครงสร้างไว'
    },
    track: 'BOTH',
    estMinutes: 35,
    summary: {
      en: 'Read dense academic passages in 2–2.5 minutes by tracking paragraph purpose, author tone, and contrast pivots (however, yet, although).',
      th: 'อ่านบทความวิชาการยาว ๆ ให้จบใน 2–2.5 นาทีโดยจับโครงสร้างย่อหน้า น้ำเสียงผู้เขียน และคำเปลี่ยนทิศทาง (however, yet, although)'
    },
    keyRules: [
      {
        en: 'Read for STRUCTURE, not memorized details. Write a 5-word mental tag for each paragraph (e.g., P1: Old theory; P2: New evidence; P3: Author critique).',
        th: 'อ่านเพื่อจับ "โครงสร้าง" ไม่ต้องท่องรายละเอียด! สรุปสั้น ๆ ในใจย่อหน้าละ 5 คำว่าย่อหน้านี้ทำหน้าที่อะไร'
      },
      {
        en: 'Author tone on GMAT RC is almost always measured/qualified (e.g., "cautiously optimistic", "qualified support")—rarely extreme.',
        th: 'น้ำเสียงผู้เขียนใน GMAT มักเป็นเชิงวิชาการและมีเงื่อนไข (เช่น เห็นด้วยอย่างระมัดระวัง) แทบไม่เคยด่าหรือชมแบบสุดโต่ง'
      }
    ],
    thaiTrapCallout: {
      en: 'Do NOT translate word-for-word into Thai! Focus on subject-verb core and pivot words (but, however, nonetheless) where 80% of questions come from.',
      th: 'กับดักที่คนไทยมักพลาด: ห้ามแปลทีละคำเป็นไทยเพราะจะอ่านไม่ทัน! ให้โฟกัสที่ประธาน-กริยาหลัก และคำเปลี่ยนทิศทางเช่น however, yet เพราะข้อสอบออกตรงนั้นถึง 80%'
    },
    workedExample: {
      problem: 'P1 introduces a traditional economic model. P2 presents two empirical studies contradicting it and proposes a hybrid framework.',
      formal: {
        en: 'Primary Purpose: "To challenge a traditional economic model using recent empirical findings and propose an alternative framework."',
        th: 'จุดประสงค์หลักของบทความคือ โต้แย้งโมเดลเศรษฐกิจดั้งเดิมด้วยหลักฐานใหม่และเสนอกรอบแนวคิดทางเลือก'
      },
      shortcut: {
        en: 'Eliminate Primary Purpose choices that only describe P1 (too narrow) or use wrong action verbs (e.g., "defend" instead of "challenge").',
        th: 'ทางลัดข้อ Main Idea: ตัดช้อยส์ที่พูดถึงแค่ย่อหน้าเดียว และเช็กกริยาตัวแรก (เช่น challenge vs defend) ก่อนเลย'
      }
    },
    audioScript: {
      en: 'Reading Comprehension briefing. Treat the passage like a roadmap, not a memory test. Track the main point of each paragraph, pay special attention to contrast transitions like however and yet, and eliminate overly extreme tone choices.',
      th: 'สรุปบท Reading Comprehension ครับ ให้อ่านแบบทำแผนที่โครงสร้างไม่ใช่ท่องจำ จับใจความแต่ละย่อหน้า โฟกัสคำเปลี่ยนทิศทางอย่าง however และ yet แล้วตัดตัวเลือกที่น้ำเสียงสุดโต่งทิ้งครับ'
    }
  },

  // ================= DATA INSIGHTS (DI) =================
  {
    id: 'di-data-sufficiency',
    section: 'DI',
    title: {
      en: 'Data Sufficiency (DS): AD / BCE Grid & Value vs. Yes/No',
      th: 'Data Sufficiency: ตารางตัดช้อยส์ AD/BCE และโจทย์ Yes/No'
    },
    track: 'BOTH',
    estMinutes: 35,
    summary: {
      en: 'Master the iconic GMAT Data Sufficiency logic (moved to Data Insights in GMAT Focus) without wasting time over-calculating.',
      th: 'เชี่ยวชาญตรรกะ Data Sufficiency (อยู่ในพาร์ท Data Insights ของ GMAT Focus) ตัดสินความเพียงพอให้แม่นโดยไม่ต้องเสียเวลาคิดเลขจนจบ'
    },
    keyRules: [
      {
        en: 'Always evaluate Statement (1) ALONE first. If sufficient → only A or D remain. If insufficient → only B, C, or E remain.',
        th: 'เช็กเงื่อนไข (1) แยกเดี่ยวก่อนเสมอ ถ้าพอ → เหลือแค่ A หรือ D ถ้าไม่พอ → เหลือแค่ B, C หรือ E'
      },
      {
        en: 'On Yes/No DS questions: A definite "ALWAYS NO" is SUFFICIENT! Only "Sometimes Yes, Sometimes No" is insufficient.',
        th: 'โจทย์แบบ Yes/No: คำตอบที่ยืนยันว่า "ไม่เสมอไป (Always No)" ถือว่าเพียงพอ (Sufficient) นะครับ! จะไม่พอเฉพาะกรณีที่เป็นได้ทั้ง Yes และ No'
      }
    ],
    thaiTrapCallout: {
      en: 'C-Trap Warning: When combining (1)+(2) feels super easy, pause and check if (2) ALONE was already enough! And NEVER carry info from (1) into (2).',
      th: 'กับดักที่คนไทยมักพลาด: ระวังกับดักข้อ C! ห้ามเผลอเอาข้อมูลจาก (1) ติดหัวไปใช้ตอนเช็ก (2) และถ้าเห็น (1)+(2) ง่ายเกินไป ให้เช็กซ้ำว่า (2) ตัวเดียวพออยู่แล้วไหม'
    },
    workedExample: {
      problem: 'Is x > 0?  (1) x² > 4   (2) x³ < -8',
      formal: {
        en: '(1) x² > 4 → x > 2 (Yes) or x < -2 (No) → Insufficient. (2) x³ < -8 → x < -2 → Always No (x is definitely NOT > 0) → Sufficient! Answer: B.',
        th: '(1) x² > 4 ได้ทั้ง x > 2 (Yes) และ x < -2 (No) → ไม่พอ (2) x³ < -8 ได้ x < -2 แปลว่า x ไม่มากกว่า 0 แน่นอน (Always No) → เพียงพอ! ตอบ B'
      },
      shortcut: {
        en: 'Odd powers preserve sign! (2) locks x as negative immediately → Definite No → B.',
        th: 'ทางลัด: เลขชี้กำลังคี่รักษาเครื่องหมายเดิม! เงื่อนไข (2) ล็อกว่า x ติดลบแน่นอน ตอบ B ทันที'
      }
    },
    audioScript: {
      en: 'Data Sufficiency briefing. Remember the golden Yes-No rule: a definite always-no is just as sufficient as an always-yes. Erase statement one from your brain before testing statement two to avoid the classic C trap.',
      th: 'สรุปบท Data Sufficiency ครับ จำกฎทองข้อ Yes-No ไว้ว่า คำตอบที่ยืนยันว่าไม่แน่นอนถือว่าเพียงพอเหมือนคำตอบว่าใช่ และให้ล้างข้อมูลจากข้อ 1 ออกจากหัวก่อนเช็กข้อ 2 ทุกครั้งเพื่อหนีกับดักข้อ C ครับ'
    }
  },
  {
    id: 'di-msr-ta-gi-tpa',
    section: 'DI',
    title: {
      en: 'MSR, Table Analysis, Graphics & Two-Part Analysis',
      th: 'เจาะลึก MSR, ตาราง, กราฟ และ Two-Part Analysis'
    },
    track: 'BOTH',
    estMinutes: 40,
    summary: {
      en: 'Maximize your DI score (83–86+) by using table sorting, visual estimation on charts, tab-indexing on MSR, and strategic calculator use.',
      th: 'ดันคะแนน Data Insights สู่ 83–86+ ด้วยเทคนิคกดเรียงตาราง การประมาณค่ากราฟ การทำดัชนีแท็บ MSR และการใช้เครื่องคิดเลขเฉพาะจุดที่คุ้มเวลา'
    },
    keyRules: [
      {
        en: 'Table Analysis: Immediately sort by the column mentioned in each Yes/No statement to find medians, top-3, or correlations in seconds.',
        th: 'Table Analysis: กดปุ่ม Sort เรียงลำดับตามคอลัมน์ที่โจทย์ถามทันที จะหามัธยฐานหรือค่าสูงสุด-ต่ำสุดได้ในไม่กี่วินาที'
      },
      {
        en: 'MSR (Multi-Source Reasoning): Spend 45 seconds mapping WHAT is in each tab (e.g., Tab 1: Policy, Tab 2: Email, Tab 3: Cost Table) before diving into numbers.',
        th: 'MSR: ใช้เวลา 45 วินาทีดูหัวข้อแต่ละแท็บว่าข้อมูลอะไรอยู่ที่ไหน ก่อนลงมือคำนวณ จะช่วยประหยัดเวลาตอนทำ 3 ข้อติดกัน'
      },
      {
        en: 'Calculator discipline: Estimate first! Only open the on-screen calculator for ugly decimals or exact multi-step ratios.',
        th: 'วินัยการใช้เครื่องคิดเลข: ประมาณค่าในใจก่อนเสมอ เปิดเครื่องคิดเลขเฉพาะตอนเลขทศนิยมละเอียดเพื่อไม่ให้เสียเวลา'
      }
    ],
    thaiTrapCallout: {
      en: 'Always check chart axes, units (thousands vs. millions), and whether a chart shows percentage CHANGE vs. absolute VALUE!',
      th: 'กับดักที่คนไทยมักพลาด: เช็กแกนกราฟและหน่วยทุกครั้ง (พัน vs ล้าน) และดูให้ดีว่ากราฟแสดง "เปอร์เซ็นต์การเปลี่ยนแปลง" หรือ "มูลค่าจริง"'
    },
    workedExample: {
      problem: 'A sortable table lists 7 stores with Revenue and Profit Margin %. You are asked if the median revenue store also has the highest margin.',
      formal: {
        en: 'Click "Revenue" header to sort ascending → pick the 4th row (median of 7). Check its Margin % against the max after sorting by Margin %.',
        th: 'กดเรียงคอลัมน์ Revenue จากน้อยไปมาก → ดูแถวที่ 4 (มัธยฐานของ 7 แถว) แล้วเทียบ Margin % กับค่าสูงสุดจากการเรียงคอลัมน์ Margin %'
      },
      shortcut: {
        en: 'Sort the values. With an odd count, use the middle value, here row 4 of 7. With an even count, average the two middle values; the median need not be in the table.',
        th: 'เรียงข้อมูลก่อน ถ้าจำนวนข้อมูลเป็นเลขคี่ ให้ใช้ค่าตรงกลาง กรณีนี้คือแถวที่ 4 จาก 7 แถว ถ้าเป็นเลขคู่ ให้เฉลี่ยสองค่าตรงกลาง มัธยฐานอาจไม่ตรงกับค่าในตาราง'
      }
    },
    audioScript: {
      en: 'Data Insights interactive formats briefing. On Table Analysis, let the sort button do the heavy lifting. On Graphics Interpretation, read the axis units before anything else. And on Multi-Source Reasoning, map your tabs in forty-five seconds before solving.',
      th: 'สรุปบท Data Insights ครับ ในตารางให้ใช้ปุ่ม Sort ช่วยเรียงเสมอ ในกราฟให้เช็กหน่วยบนแกนก่อนเป็นอันดับแรก และในเอกสารหลายแท็บ MSR ให้สแกนตำแหน่งข้อมูลแต่ละแท็บใน 45 วินาทีก่อนเริ่มคำนวณครับ'
    }
  }
];
