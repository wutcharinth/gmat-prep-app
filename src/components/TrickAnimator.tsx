import React, { useEffect, useState } from 'react';
import { Pause, Play, RotateCcw, ChevronLeft, ChevronRight, Zap } from 'lucide-react';

interface TrickFrame {
  stepTitleEn: string;
  stepTitleTh: string;
  captionEn: string;
  captionTh: string;
  badge: string;
  visualBlocks: { label: string; value: string; highlight?: 'teal' | 'coral' | 'navy' | 'muted' | 'strike' }[];
  formulaStrip: string;
}

interface TrickDemoSpec {
  titleEn: string;
  titleTh: string;
  problemEn: string;
  problemTh: string;
  frames: TrickFrame[];
}

const TRICK_DEMOS: Record<string, TrickDemoSpec> = {
  'qr-number-properties': {
    titleEn: 'Watch the Prime-Exponent Rounding Trick Live',
    titleTh: 'ดูแอนิเมชันทางลัด: ปัดเลขชี้กำลังคู่ใน 15 วินาที',
    problemEn: 'n² is divisible by 72. What is the largest integer that MUST divide n?',
    problemTh: 'n² หารด้วย 72 ลงตัว จำนวนเต็มที่มากที่สุดซึ่งต้องหาร n ลงตัวเสมอคือ?',
    frames: [
      {
        stepTitleEn: 'Step 1: X-Ray 72 into Prime Factors',
        stepTitleTh: 'ขั้นที่ 1: แยก 72 เป็นตัวประกอบเฉพาะ (แว่นเอกซเรย์)',
        captionEn: 'Break 72 into primes so we can see its exact exponent structure.',
        captionTh: 'แตก 72 = 8 × 9 เพื่อให้เห็นเลขชี้กำลังของทุกตัวประกอบเฉพาะ',
        badge: 'Factorize',
        visualBlocks: [
          { label: 'Original', value: '72', highlight: 'navy' },
          { label: 'Split', value: '8 × 9', highlight: 'muted' },
          { label: 'Prime DNA', value: '2³ × 3²', highlight: 'teal' }
        ],
        formulaStrip: '72 = 2³ × 3²  (notice exponent 3 is ODD!)'
      },
      {
        stepTitleEn: 'Step 2: Force Every Exponent to be EVEN for n²',
        stepTitleTh: 'ขั้นที่ 2: ปัดเลขชี้กำลังคี่ขึ้นเป็น "เลขคู่" เพื่อเป็น n²',
        captionEn: 'Because n² is a perfect square, every prime exponent must be even! Bump 2³ up to 2⁴.',
        captionTh: 'เพราะ n² เป็นกำลังสองสมบูรณ์ เลขชี้กำลังทุกตัวต้องเป็นคู่! ปัด 2³ → 2⁴ ทันที',
        badge: 'Square Rule',
        visualBlocks: [
          { label: '2³ (Odd!)', value: '2³ → 2⁴', highlight: 'coral' },
          { label: '3² (Even ✓)', value: '3²', highlight: 'teal' },
          { label: 'Min n²', value: '2⁴ × 3²', highlight: 'navy' }
        ],
        formulaStrip: 'Min n² = 2⁴ × 3² = 144'
      },
      {
        stepTitleEn: 'Step 3: Halve Exponents to Take √(n²)',
        stepTitleTh: 'ขั้นที่ 3: หารเลขชี้กำลังด้วย 2 เพื่อถอดรากหาค่า n',
        captionEn: 'Halving the exponents gives the exact minimum divisor of n without computing big squares!',
        captionTh: 'แค่หารเลขชี้กำลังด้วย 2 ก็ได้ตัวหารของ n ทันทีโดยไม่ต้องคิดเลขใหญ่!',
        badge: '15s Win',
        visualBlocks: [
          { label: '2⁴ ÷ 2 exp', value: '2² = 4', highlight: 'teal' },
          { label: '3² ÷ 2 exp', value: '3¹ = 3', highlight: 'teal' },
          { label: 'Answer', value: '4 × 3 = 12 ✓', highlight: 'navy' }
        ],
        formulaStrip: '√(2⁴ × 3²) = 2² × 3¹ = 12  →  Done in 15 seconds!'
      }
    ]
  },
  'qr-ratios-percents': {
    titleEn: 'Watch the Teeter-Totter Mixture Trick Live',
    titleTh: 'ดูแอนิเมชันทางลัด: คานงัดสารผสม (Alligation) ไม่ต้องตั้งสมการ',
    problemEn: 'Mix 20% acid with 50% acid to make 30L of 30% acid. How much 20% acid?',
    problemTh: 'ผสมกรด 20% กับ 50% ให้ได้กรด 30% รวม 30 ลิตร ต้องใช้กรด 20% กี่ลิตร?',
    frames: [
      {
        stepTitleEn: 'Step 1: Place Endpoints & Target on a Line',
        stepTitleTh: 'ขั้นที่ 1: วางค่าปลายทั้งสองและค่าเป้าหมายบนเส้นตรง',
        captionEn: 'Put the weaker (20%) on the left, stronger (50%) on the right, and target mix (30%) in between.',
        captionTh: 'วางฝั่งน้อย (20%) ซ้าย ฝั่งมาก (50%) ขวา และค่าผสมที่ต้องการ (30%) ตรงกลาง',
        badge: 'Draw Line',
        visualBlocks: [
          { label: 'Weak A', value: '20%', highlight: 'teal' },
          { label: 'Target Mix', value: '30%', highlight: 'navy' },
          { label: 'Strong B', value: '50%', highlight: 'coral' }
        ],
        formulaStrip: '20%  ————  30%  ————————  50%'
      },
      {
        stepTitleEn: 'Step 2: Measure Distances & FLIP the Ratio!',
        stepTitleTh: 'ขั้นที่ 2: วัดระยะห่าง แล้ว "สลับฝั่ง" เป็นอัตราส่วนปริมาณ',
        captionEn: 'Distances are 10 and 20. Flip them! Because 30% is closer to 20%, you need MORE of the 20% solution.',
        captionTh: 'ระยะห่างคือ 10 กับ 20 → สลับฝั่งได้อัตราส่วน 20 : 10 = 2 : 1 (เพราะ 30% ใกล้ 20% มากกว่า!)',
        badge: 'Flip Ratio',
        visualBlocks: [
          { label: 'Dist Left', value: '30 − 20 = 10', highlight: 'muted' },
          { label: 'Dist Right', value: '50 − 30 = 20', highlight: 'muted' },
          { label: 'Flipped A : B', value: '20 : 10 = 2 : 1', highlight: 'coral' }
        ],
        formulaStrip: 'Weight(20%) : Weight(50%) = 2 : 1  (Total = 3 parts)'
      },
      {
        stepTitleEn: 'Step 3: Scale to Total 30 Liters',
        stepTitleTh: 'ขั้นที่ 3: เทียบสัดส่วนกับยอดรวม 30 ลิตร',
        captionEn: '3 parts = 30L → 1 part = 10L → 2 parts of 20% acid = 20 Liters!',
        captionTh: '3 ส่วน = 30 ลิตร → 1 ส่วน = 10 ลิตร → กรด 20% (2 ส่วน) = 20 ลิตร ตอบได้ทันที!',
        badge: '20s Win',
        visualBlocks: [
          { label: '3 Parts', value: '30 L', highlight: 'muted' },
          { label: '20% Acid (2 pts)', value: '20 L ✓', highlight: 'teal' },
          { label: '50% Acid (1 pt)', value: '10 L', highlight: 'navy' }
        ],
        formulaStrip: 'Answer = (2 / 3) × 30L = 20 Liters — Zero algebra needed!'
      }
    ]
  },
  'qr-rates-work': {
    titleEn: 'Watch the Smart-Distance & Rate-Addition Trick',
    titleTh: 'ดูแอนิเมชันทางลัด: สมมติระยะทาง ค.ร.น. & ตัดค่าเฉลี่ยหลอก',
    problemEn: 'Drive out at 60 km/h and return same route at 90 km/h. Average speed?',
    problemTh: 'ขับขาไป 60 กม./ชม. ขากลับเส้นเดิม 90 กม./ชม. ความเร็วเฉลี่ยคือเท่าไร?',
    frames: [
      {
        stepTitleEn: 'Step 1: Instantly Eliminate the Simple Average Trap',
        stepTitleTh: 'ขั้นที่ 1: ตัดช้อยส์หลอก (ค่าเฉลี่ยธรรมดา 75) ทิ้งทันที!',
        captionEn: 'You spend MORE time driving slowly (60) than fast (90), so true average MUST be < 75!',
        captionTh: 'ขาช้าใช้เวลาอยู่บนถนนนานกว่าขาเร็ว ความเร็วเฉลี่ยจริงต้อง "น้อยกว่า 75" เสมอ!',
        badge: 'Trap Filter',
        visualBlocks: [
          { label: 'Trap Choice', value: '75 km/h', highlight: 'strike' },
          { label: 'Too High', value: '76, 78', highlight: 'strike' },
          { label: 'Valid Zone', value: '< 75 km/h', highlight: 'teal' }
        ],
        formulaStrip: 'Rule: Round-trip Avg Speed < (v₁ + v₂) / 2 ALWAYS!'
      },
      {
        stepTitleEn: 'Step 2: Pick Smart Distance = LCM(60, 90) = 180 km',
        stepTitleTh: 'ขั้นที่ 2: สมมติระยะทางขาเดียว = ค.ร.น.(60, 90) = 180 กม.',
        captionEn: 'Out: 180 ÷ 60 = 3 hrs. Back: 180 ÷ 90 = 2 hrs. Clean whole numbers!',
        captionTh: 'ขาไป 180 ÷ 60 = 3 ชม. | ขากลับ 180 ÷ 90 = 2 ชม. ได้เลขลงตัวสวย ๆ!',
        badge: 'Smart Number',
        visualBlocks: [
          { label: 'Out (60 km/h)', value: '3 hrs', highlight: 'coral' },
          { label: 'Back (90 km/h)', value: '2 hrs', highlight: 'teal' },
          { label: 'Total Dist / Time', value: '360 km / 5 h', highlight: 'navy' }
        ],
        formulaStrip: 'Total Distance = 180 + 180 = 360 km  |  Total Time = 3 + 2 = 5 hrs'
      },
      {
        stepTitleEn: 'Step 3: Divide Total Distance by Total Time',
        stepTitleTh: 'ขั้นที่ 3: ระยะทางรวม ÷ เวลารวม (หรือใช้สูตร 2v₁v₂/(v₁+v₂))',
        captionEn: '360 ÷ 5 = 72 km/h! Double-check with harmonic shortcut: (2×60×90)/150 = 72.',
        captionTh: '360 ÷ 5 = 72 กม./ชม.! เช็กซ้ำด้วยสูตรลัด (2×60×90)/150 = 72 เป๊ะ!',
        badge: '18s Win',
        visualBlocks: [
          { label: 'Formula', value: '2·60·90 / 150', highlight: 'muted' },
          { label: 'Exact Result', value: '72 km/h ✓', highlight: 'teal' }
        ],
        formulaStrip: 'Avg Speed = 360 / 5 = 72 km/h'
      }
    ]
  },
  'qr-algebra-inequalities': {
    titleEn: 'Watch the Center-Radius Absolute Value Trick',
    titleTh: 'ดูแอนิเมชันทางลัด: แปลงค่าสัมบูรณ์เป็นจุดกลาง + รัศมี',
    problemEn: 'If |2x − 6| < 10, how many integers satisfy the inequality?',
    problemTh: 'ถ้า |2x − 6| < 10 มีจำนวนเต็ม x กี่ตัวที่สอดคล้อง?',
    frames: [
      {
        stepTitleEn: 'Step 1: Divide Out Coefficient 2 First',
        stepTitleTh: 'ขั้นที่ 1: หาร 2 ตลอดก่อนเพื่อให้หน้า x เป็น 1',
        captionEn: 'Because 2 is positive, dividing does NOT flip the inequality sign: |x − 3| < 5.',
        captionTh: 'เพราะ 2 เป็นบวก หารแล้วเครื่องหมายไม่กลับ ได้รูปมาตรฐาน |x − 3| < 5',
        badge: 'Simplify',
        visualBlocks: [
          { label: 'Given', value: '|2x − 6| < 10', highlight: 'muted' },
          { label: '÷ 2', value: '|x − 3| < 5', highlight: 'teal' }
        ],
        formulaStrip: '|x − Center| < Radius  ⇒  Center = 3, Radius = 5'
      },
      {
        stepTitleEn: 'Step 2: Expand Left & Right by Radius 5',
        stepTitleTh: 'ขั้นที่ 2: กางแขนจากจุดกลาง 3 ออกไปซ้าย-ขวาข้างละ 5 หน่วย',
        captionEn: 'Left bound: 3 − 5 = −2. Right bound: 3 + 5 = 8. Strict "<" means exclude −2 and 8!',
        captionTh: 'ซ้าย: 3 − 5 = −2 | ขวา: 3 + 5 = 8 (เครื่องหมาย < ไม่รวมปลาย −2 และ 8)',
        badge: 'Number Line',
        visualBlocks: [
          { label: 'Left (Open)', value: '−2 ○', highlight: 'coral' },
          { label: 'Center', value: '3 ●', highlight: 'navy' },
          { label: 'Right (Open)', value: '○ 8', highlight: 'coral' }
        ],
        formulaStrip: '−2 < x < 8  ⇒  Valid integers start at −1 and end at 7'
      },
      {
        stepTitleEn: 'Step 3: Inclusive Count Formula (High − Low + 1)',
        stepTitleTh: 'ขั้นที่ 3: นับจำนวนเต็มแบบรวมหัว-ท้าย (ปลาย − ต้น + 1)',
        captionEn: 'From −1 to 7 inclusive: 7 − (−1) + 1 = 9 integers! Never forget the "+1"!',
        captionTh: 'จาก −1 ถึง 7: 7 − (−1) + 1 = 9 ตัว! อย่าลืม "+1" (ที่คนส่วนใหญ่พลาดตอบ 8!)',
        badge: '20s Win',
        visualBlocks: [
          { label: 'Low → High', value: '−1 to 7', highlight: 'muted' },
          { label: 'Formula', value: '7 − (−1) + 1', highlight: 'navy' },
          { label: 'Count', value: '9 Integers ✓', highlight: 'teal' }
        ],
        formulaStrip: 'Inclusive count = High − Low + 1 = 7 − (−1) + 1 = 9'
      }
    ]
  },
  'qr-combinatorics-prob': {
    titleEn: 'Watch the "1 − P(None)" Complement Trick',
    titleTh: 'ดูแอนิเมชันทางลัด: เจอ "อย่างน้อย 1" พลิกเป็น 1 − P(ไม่เกิดเลย)',
    problemEn: 'Pick 3 people from 4 Engineers & 5 PMs. P(at least 1 Engineer)?',
    problemTh: 'เลือก 3 คนจากวิศวกร 4 คน และ PM 5 คน โอกาสได้วิศวกรอย่างน้อย 1 คน?',
    frames: [
      {
        stepTitleEn: 'Step 1: Spot the Trigger Phrase "AT LEAST ONE"',
        stepTitleTh: 'ขั้นที่ 1: จับคำสัญญาณ "AT LEAST ONE" → อย่าคำนวณตรง!',
        captionEn: 'Direct method needs 3 separate cases (1 Eng, 2 Eng, 3 Eng). Complement needs ONLY 1 case (0 Eng)!',
        captionTh: 'คิดตรงต้องแยก 3 กรณี (1, 2, 3 วิศวกร) เสียเวลา 2 นาที! พลิกใช้ 1 − P(ได้ PM ล้วน) เหลือกรณีเดียว!',
        badge: 'Flip Trigger',
        visualBlocks: [
          { label: 'Slow Way', value: '1E + 2E + 3E', highlight: 'strike' },
          { label: '705+ Way', value: '1 − P(0 Eng)', highlight: 'teal' }
        ],
        formulaStrip: 'P(At least 1 Engineer) = 1 − P(All 3 are PMs)'
      },
      {
        stepTitleEn: 'Step 2: Multiply Sequential Fractions (No nCr Needed!)',
        stepTitleTh: 'ขั้นที่ 2: คูณเศษส่วนทีละคน (ไม่ต้องตั้ง nCr ยาว ๆ)',
        captionEn: '1st PM: 5/9. 2nd PM: 4/8. 3rd PM: 3/7. Cancel 4/8 = 1/2 and 3/9 = 1/3 immediately!',
        captionTh: 'คนที่ 1: 5/9 | คนที่ 2: 4/8 | คนที่ 3: 3/7 ตัดทอนเลขทันทีได้ 5/42!',
        badge: 'Cancel Fast',
        visualBlocks: [
          { label: 'Pick 1', value: '5 / 9', highlight: 'coral' },
          { label: 'Pick 2', value: '4 / 8', highlight: 'coral' },
          { label: 'Pick 3', value: '3 / 7', highlight: 'coral' },
          { label: 'P(None)', value: '5 / 42', highlight: 'navy' }
        ],
        formulaStrip: '(5/9) × (4/8) × (3/7) = (5/3) × (1/2) × (1/7) = 5/42'
      },
      {
        stepTitleEn: 'Step 3: Subtract From 1 (Beat the Trap Choice A!)',
        stepTitleTh: 'ขั้นที่ 3: เอา 1 ลบออก (ห้ามเผลอตอบ 5/42 ที่เป็นตัวลวง!)',
        captionEn: '1 − 5/42 = 37/42. Notice GMAT ALWAYS puts 5/42 as Choice A to trap rushed students!',
        captionTh: '1 − 5/42 = 37/42! GMAT ชอบเอา 5/42 ไปวางเป็นข้อ A ดักคนที่ลืมลบจาก 1!',
        badge: '20s Win',
        visualBlocks: [
          { label: 'Trap A', value: '5 / 42', highlight: 'strike' },
          { label: 'Final Answer', value: '37 / 42 ✓', highlight: 'teal' }
        ],
        formulaStrip: '1 − 5/42 = 37/42  →  Saved 90 seconds!'
      }
    ]
  },
  'vr-cr-core': {
    titleEn: 'Watch the Negation Test Snap a Weak Argument',
    titleTh: 'ดูแอนิเมชันทางลัด: Negation Test พิสูจน์ข้อ Assumption แม่น 100%',
    problemEn: 'City doubles parking fees → concludes fewer cars will enter downtown.',
    problemTh: 'เมืองขึ้นค่าจอดรถ 2 เท่า → สรุปว่ารถส่วนตัวจะเข้าเมืองน้อยลง',
    frames: [
      {
        stepTitleEn: 'Step 1: Isolate the Hidden Leap (Gap)',
        stepTitleTh: 'ขั้นที่ 1: ชี้จุดกระโดดข้ามตรรกะ (Premise ≠ Conclusion)',
        captionEn: 'Premise talks about PARKING fees. Conclusion talks about CARS ENTERING downtown. Notice the shift!',
        captionTh: 'เหตุพูดถึง "การจอดรถ" แต่ข้อสรุปพูดถึง "รถที่วิ่งเข้าเมือง" — สังเกตคำที่เปลี่ยนไป!',
        badge: 'Spot Shift',
        visualBlocks: [
          { label: 'Premise', value: 'Avoid Parking Fee', highlight: 'navy' },
          { label: 'Hidden Gap', value: 'Parking ≠ Entering!', highlight: 'coral' },
          { label: 'Conclusion', value: 'Fewer Cars Enter', highlight: 'teal' }
        ],
        formulaStrip: 'Gap: What if people avoid PARKING but still ENTER by car (drop-off / Uber)?'
      },
      {
        stepTitleEn: 'Step 2: Negate the Candidate Choice',
        stepTitleTh: 'ขั้นที่ 2: ใส่คำว่า "ไม่" (ปฏิเสธ) หน้าตัวเลือกที่สงสัย',
        captionEn: 'Choice B: "Commuters will NOT switch to drop-offs/ride-hailing." Negated: "Commuters WILL switch to ride-hailing!"',
        captionTh: 'ข้อ B: "คนจะไม่เปลี่ยนไปเรียกรถรับส่ง" → ลองปฏิเสธเป็น "คนจะเปลี่ยนไปเรียกรถรับส่งแทน!"',
        badge: 'Negate It',
        visualBlocks: [
          { label: 'Original B', value: 'Won’t use Uber', highlight: 'muted' },
          { label: 'Negated B', value: 'WILL use Uber!', highlight: 'coral' }
        ],
        formulaStrip: 'Negation Test: Flip "will not" → "WILL"'
      },
      {
        stepTitleEn: 'Step 3: Does the Conclusion Collapse? YES → Lock B!',
        stepTitleTh: 'ขั้นที่ 3: ข้อสรุปพังทลายทันทีไหม? พัง! → ฟันธงข้อ B!',
        captionEn: 'If commuters take ride-hailing cars, cars STILL enter downtown → Conclusion DESTROYED → B is 100% necessary!',
        captionTh: 'ถ้าคนเรียกรถรับส่ง รถก็ยังวิ่งเข้าเมืองเหมือนเดิม → ข้อสรุปพังทันที → B คือ Assumption ที่ถูกต้อง 100%!',
        badge: '100% Locked ✓',
        visualBlocks: [
          { label: 'Cars Enter?', value: 'STILL HIGH', highlight: 'coral' },
          { label: 'Conclusion', value: 'COLLAPSED', highlight: 'strike' },
          { label: 'Verdict', value: 'Choice B ✓', highlight: 'teal' }
        ],
        formulaStrip: 'Negated choice kills conclusion ⇒ Necessary Assumption CONFIRMED!'
      }
    ]
  },
  'vr-cr-weaken-strengthen': {
    titleEn: 'Watch the Reverse-Causation Weaken Attack',
    titleTh: 'ดูแอนิเมชันทางลัด: หักล้างโจทย์เหตุ-ผลด้วย Reverse Causation (Y → X)',
    problemEn: 'Green tea drinkers have 35% lower stress → Brand claims green tea reduces stress.',
    problemTh: 'คนดื่มชาเขียววันละ 3 แก้วเครียดน้อยกว่า 35% → แบรนด์สรุปว่าชาเขียวลดความเครียด',
    frames: [
      {
        stepTitleEn: 'Step 1: Draw the Author’s Causal Arrow X → Y',
        stepTitleTh: 'ขั้นที่ 1: เขียนลูกศรเหตุ-ผลของผู้เขียน X → Y',
        captionEn: 'Survey only shows X (tea) and Y (low stress) happen TOGETHER—not which caused which!',
        captionTh: 'ผลสำรวจบอกแค่ว่า X (ดื่มชา) กับ Y (เครียดน้อย) เกิดพร้อมกัน ไม่ได้พิสูจน์ว่าอะไรทำให้เกิดอะไร!',
        badge: 'Map Arrow',
        visualBlocks: [
          { label: 'Author X', value: '3 Cups Green Tea', highlight: 'navy' },
          { label: 'Assumed', value: '───▶ Causes', highlight: 'coral' },
          { label: 'Author Y', value: 'Lower Stress', highlight: 'teal' }
        ],
        formulaStrip: 'Evidence: Correlation(X, Y)   |   Claim: X causes Y'
      },
      {
        stepTitleEn: 'Step 2: Flip the Arrow (Y → X) to Destroy the Claim',
        stepTitleTh: 'ขั้นที่ 2: กลับหัวลูกศรเป็น Y → X เพื่อหักล้างทันที!',
        captionEn: 'Choice B: People in low-stress jobs (Y) have more uninterrupted break time to brew 3 cups of tea (X)!',
        captionTh: 'ข้อ B: คนทำงานที่เครียดน้อย (Y) ต่างหากที่มีเวลาพักชงชาดื่มวันละ 3 แก้ว (X)!',
        badge: 'Reverse Attack',
        visualBlocks: [
          { label: 'Low-Stress Job (Y)', value: 'More Break Time', highlight: 'teal' },
          { label: 'True Direction', value: '───▶ Enables', highlight: 'coral' },
          { label: 'Result (X)', value: 'Drinks 3 Cups', highlight: 'navy' }
        ],
        formulaStrip: 'Top 2 Causal Weakeners: (1) Reverse Causation Y→X  (2) Alternate Cause Z→Y'
      }
    ]
  },
  'vr-rc-mechanics': {
    titleEn: 'Watch Active Passage Mapping in 30 Seconds',
    titleTh: 'ดูแอนิเมชันทางลัด: สแกนโครงสร้าง 3 ย่อหน้าโดยไม่ต้องแปลทีละคำ',
    problemEn: 'How to read a dense 350-word academic passage and nail Main Idea in 45s.',
    problemTh: 'วิธีจับโครงสร้างบทความยาว 350 คำและตอบ Main Idea ให้ถูกใน 45 วินาที',
    frames: [
      {
        stepTitleEn: 'Step 1: Tag P1 in 5 Words (Don’t Memorize Details!)',
        stepTitleTh: 'ขั้นที่ 1: สรุปย่อหน้า 1 แค่ 5 คำ (ห้ามท่องรายละเอียด)',
        captionEn: 'Read the opening sentence: "For decades, economists assumed..." → Instant tag: Old Theory.',
        captionTh: 'เห็นคำว่า "For decades, economists assumed..." → แปะป้ายทันทีว่า P1 = ความเชื่อเดิม',
        badge: 'P1 Tag',
        visualBlocks: [
          { label: 'Trigger', value: '"For decades, assumed..."', highlight: 'muted' },
          { label: 'Mental Tag', value: 'P1: Old Theory', highlight: 'navy' }
        ],
        formulaStrip: 'Rule: Whenever P1 says "Traditional view...", expect a pivot in P2!'
      },
      {
        stepTitleEn: 'Step 2: Spot the Pivot Word ("HOWEVER") in P2',
        stepTitleTh: 'ขั้นที่ 2: จับคำเปลี่ยนทิศทาง "HOWEVER" ในย่อหน้า 2',
        captionEn: '"However, 20-year data reveals the straw effect..." → 80% of GMAT RC questions test right after this pivot!',
        captionTh: 'เจอคำว่า "However, longitudinal data reveals..." → 80% ของคำถาม RC ออกตรงหลังคำนี้!',
        badge: 'Pivot Flash',
        visualBlocks: [
          { label: 'P1 Old', value: 'Decentralizes', highlight: 'muted' },
          { label: 'PIVOT!', value: 'HOWEVER', highlight: 'coral' },
          { label: 'P2 New', value: 'Data Contradicts!', highlight: 'teal' }
        ],
        formulaStrip: 'Main Purpose Verb = "Challenge / Qualify" (NOT "Defend" or "Prove")'
      },
      {
        stepTitleEn: 'Step 3: Eliminate Extreme & Narrow Choices',
        stepTitleTh: 'ขั้นที่ 3: ตัดช้อยส์ที่ "สุดโต่งเกิน" หรือ "แคบแค่ย่อหน้าเดียว"',
        captionEn: 'Kill "halt all rail" (extreme) and "defend old models" (opposite) → Measured choice B wins cleanly!',
        captionTh: 'ตัด "หยุดสร้างรถไฟ" (สุดโต่ง) และ "ปกป้องทฤษฎีเดิม" (ตรงข้าม) → เหลือข้อ B ชัดเจน!',
        badge: 'V85+ Lock ✓',
        visualBlocks: [
          { label: 'Extreme', value: '"Halt all HSR"', highlight: 'strike' },
          { label: 'Opposite', value: '"Defend old"', highlight: 'strike' },
          { label: 'Measured ✓', value: '"Challenge w/ data"', highlight: 'teal' }
        ],
        formulaStrip: 'GMAT Author Tone is 95% Measured & Analytical — rarely extreme!'
      }
    ]
  },
  'di-data-sufficiency': {
    titleEn: 'Watch the AD / BCE Elimination Grid Beat the C-Trap',
    titleTh: 'ดูแอนิเมชันทางลัด: ตาราง AD / BCE & กฎ "Always NO = เพียงพอ!"',
    problemEn: 'If x, y are nonzero integers, is xy > 0? (1) x²y < 0  (2) x + y = 0',
    problemTh: 'ถ้า x, y เป็นจำนวนเต็มที่ไม่ใช่ 0 ถามว่า xy > 0 หรือไม่? (1) x²y < 0  (2) x + y = 0',
    frames: [
      {
        stepTitleEn: 'Step 1: Evaluate Statement (1) ALONE',
        stepTitleTh: 'ขั้นที่ 1: เช็กเงื่อนไข (1) แยกเดี่ยว — ตัด A, D ทิ้งทันที!',
        captionEn: 'x² > 0 always, so (1) only tells us y < 0. x could be +1 (xy < 0: NO) or −1 (xy > 0: YES) → Insufficient!',
        captionTh: 'x² เป็นบวกเสมอ ดังนั้น (1) บอกแค่ y < 0 ไม่รู้เครื่องหมาย x → เป็นได้ทั้ง Yes และ No → ตัด A, D!',
        badge: 'AD ✗ → BCE',
        visualBlocks: [
          { label: 'A, D', value: 'ELIMINATED', highlight: 'strike' },
          { label: 'Remaining', value: 'B  •  C  •  E', highlight: 'teal' }
        ],
        formulaStrip: 'Statement (1) = Sometimes Yes, Sometimes No → Cross out A and D!'
      },
      {
        stepTitleEn: 'Step 2: ERASE Statement (1) & Test (2) ALONE',
        stepTitleTh: 'ขั้นที่ 2: ล้าง (1) ออกจากหัว แล้วเช็ก (2) แยกเดี่ยว!',
        captionEn: 'x + y = 0 ⇒ y = −x. Plug into xy: x(−x) = −x². Since x ≠ 0, −x² is ALWAYS negative!',
        captionTh: 'x + y = 0 ⇒ y = −x แทนใน xy ได้ −x² ซึ่งติดลบเสมอ 100% (ตอบ NO ตลอดกาล!)',
        badge: 'Always NO!',
        visualBlocks: [
          { label: 'From (2)', value: 'y = −x', highlight: 'navy' },
          { label: 'Product xy', value: '−x² < 0 ALWAYS', highlight: 'coral' },
          { label: 'Answer to Stem', value: 'DEFINITE NO ✓', highlight: 'teal' }
        ],
        formulaStrip: 'Definite ALWAYS NO answers "Is xy > 0?" uniquely → SUFFICIENT!'
      },
      {
        stepTitleEn: 'Step 3: Lock Choice B (Don’t Fall for C or E!)',
        stepTitleTh: 'ขั้นที่ 3: ฟันธงข้อ B! (หลบกับดักคนที่นึกว่า NO แปลว่าไม่พอ)',
        captionEn: 'Statement (2) alone settles the question with 100% certainty → Answer is B!',
        captionTh: 'เงื่อนไข (2) ตัวเดียวฟันธงได้แน่นอนแล้วว่า "ไม่มากกว่า 0" → ตอบ B ได้อย่างมั่นใจ!',
        badge: 'DI85+ Win ✓',
        visualBlocks: [
          { label: 'Trap C / E', value: 'Avoided!', highlight: 'strike' },
          { label: 'Locked Answer', value: 'Choice B ✓', highlight: 'teal' }
        ],
        formulaStrip: 'Golden DS Rule: Always YES = Sufficient  |  Always NO = Sufficient!'
      }
    ]
  },
  'di-msr-ta-gi-tpa': {
    titleEn: 'Watch the Table Sort + MSR Cap-Trap Check Live',
    titleTh: 'ดูแอนิเมชันทางลัด: กด Sort หามัธยฐานใน 5 วิ & เช็กเพดาน MSR',
    problemEn: 'How to crush Table Analysis & Multi-Source Reasoning under 2 minutes.',
    problemTh: 'วิธีจัดการตาราง Table Analysis และเอกสารหลายแท็บ MSR ให้เสร็จใน 2 นาที',
    frames: [
      {
        stepTitleEn: 'Step 1: Table Analysis — Sort Column & Grab Row (N+1)/2',
        stepTitleTh: 'ขั้นที่ 1: Table Analysis — กด Sort แล้วจิ้มแถวที่ (N+1)/2',
        captionEn: 'For 5 rows, Median is ALWAYS Row 3 after sorting ascending. Never add & divide!',
        captionTh: 'ตาราง 5 แถว มัธยฐานคือแถวที่ 3 หลังกด Sort เสมอ ไม่ต้องบวกหารหาค่าเฉลี่ย!',
        badge: 'Sort First',
        visualBlocks: [
          { label: 'Row 1–2', value: '9.2, 15.6', highlight: 'muted' },
          { label: 'Row 3 (Median!)', value: 'Pattaya 17.5 ✓', highlight: 'teal' },
          { label: 'Row 4–5', value: '19.5, 42.0', highlight: 'muted' }
        ],
        formulaStrip: 'Median Position = (N + 1) / 2  after clicking column sort!'
      },
      {
        stepTitleEn: 'Step 2: MSR — Map Tabs in 45s & Flag Boundary Clauses',
        stepTitleTh: 'ขั้นที่ 2: MSR — จดสารบัญแท็บใน 45 วิ & วงกลมเงื่อนไขเพดาน (Cap)',
        captionEn: '40% × $800,000 = $320,000… WAIT! Tab 1’s last line says "capped at $300,000" → Catch the 705+ trap!',
        captionTh: '40% × $800k = $320k… เดี๋ยวก่อน! บรรทัดสุดท้ายของ Tab 1 เขียน "capped at $300,000" → รอดกับดัก!',
        badge: 'Cap Alert',
        visualBlocks: [
          { label: 'Raw Calc', value: '$320,000', highlight: 'strike' },
          { label: 'Tab 1 Cap', value: 'Max $300,000', highlight: 'coral' },
          { label: 'Final Answer', value: '$300,000 ✓', highlight: 'teal' }
        ],
        formulaStrip: 'DI Golden Rule: Check Units (K vs M), % Change vs Value, and Caps!'
      }
    ]
  }
};

interface TrickAnimatorProps {
  lessonId: string;
  isThai: boolean;
}

export const TrickAnimator: React.FC<TrickAnimatorProps> = ({ lessonId, isThai }) => {
  const spec = TRICK_DEMOS[lessonId] ?? TRICK_DEMOS['qr-number-properties'];
  const [frameIdx, setFrameIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    setFrameIdx(0);
    setPlaying(false);
  }, [lessonId]);

  useEffect(() => {
    if (!playing) return;
    const t = window.setInterval(() => {
      setFrameIdx((prev) => {
        if (prev + 1 >= spec.frames.length) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 2600);
    return () => window.clearInterval(t);
  }, [playing, spec.frames.length]);

  const frame = spec.frames[frameIdx] ?? spec.frames[0];

  const blockStyle = (h?: string): React.CSSProperties => {
    switch (h) {
      case 'teal':
        return { background: 'var(--teal-soft)', border: '1.5px solid var(--teal)', color: 'var(--teal-ink)' };
      case 'coral':
        return { background: 'var(--coral-soft)', border: '1.5px solid var(--coral)', color: 'var(--coral-ink)' };
      case 'navy':
        return { background: 'var(--navy)', border: '1.5px solid var(--navy-2)', color: '#2DD4BF' };
      case 'strike':
        return { background: 'var(--danger-soft)', border: '1.5px dashed var(--danger)', color: 'var(--danger)', textDecoration: 'line-through', opacity: 0.78 };
      default:
        return { background: 'var(--surface)', border: '1.5px solid var(--border)', color: 'var(--ink)' };
    }
  };

  return (
    <div className="trick-anim-box shadow-plush">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
        <div>
          <span className="eyebrow" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            <Zap size={12} /> {isThai ? 'แอนิเมชันสาธิตทางลัดทีละขั้น' : 'Interactive Animated Trick Walkthrough'}
          </span>
          <strong style={{ display: 'block', fontSize: 15.5, marginTop: 2 }}>
            {isThai ? spec.titleTh : spec.titleEn}
          </strong>
        </div>

        <div style={{ display: 'flex', gap: 6 }}>
          <button
            type="button"
            className="btn btn-primary btn-sm btn-sheen"
            onClick={() => {
              if (!playing && frameIdx === spec.frames.length - 1) setFrameIdx(0);
              setPlaying((p) => !p);
            }}
          >
            {playing ? <Pause size={14} /> : <Play size={14} />}
            <span>{playing ? (isThai ? 'หยุดชั่วคราว' : 'Pause') : (isThai ? 'เล่นแอนิเมชัน' : 'Play Trick')}</span>
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => {
              setPlaying(false);
              setFrameIdx(0);
            }}
            title="Restart animation"
          >
            <RotateCcw size={14} />
          </button>
        </div>
      </div>

      <div style={{ fontSize: 13.5, color: 'var(--muted)', padding: '8px 12px', borderRadius: 10, background: 'var(--surface)', border: '1px solid var(--border)' }}>
        <strong>{isThai ? 'โจทย์ตัวอย่าง:' : 'Demo Problem:'}</strong> {isThai ? spec.problemTh : spec.problemEn}
      </div>

      {/* Animated Frame Stage */}
      <div key={`${lessonId}-${frameIdx}`} className="trick-frame-stage">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <strong style={{ fontSize: 15, color: 'var(--ink)' }}>
            {isThai ? frame.stepTitleTh : frame.stepTitleEn}
          </strong>
          <span className="badge badge-teal" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            <Zap size={11} /> {frame.badge}
          </span>
        </div>

        <div className="trick-blocks-row">
          {frame.visualBlocks.map((b, i) => (
            <div
              key={b.label + i}
              className="trick-block"
              style={{
                ...blockStyle(b.highlight),
                animationDelay: `${i * 90}ms`
              }}
            >
              <span className="trick-block-lbl">{b.label}</span>
              <strong className="mono trick-block-val">{b.value}</strong>
            </div>
          ))}
        </div>

        <p style={{ fontSize: 14, color: 'var(--ink-2)', lineHeight: 1.58 }}>
          {isThai ? frame.captionTh : frame.captionEn}
        </p>

        <div className="mono" style={{ padding: '9px 13px', borderRadius: 10, background: 'var(--navy)', color: '#2DD4BF', fontSize: 13, fontWeight: 700 }}>
          {frame.formulaStrip}
        </div>
      </div>

      {/* Frame Stepper Controls */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
        <button
          type="button"
          className="btn btn-secondary btn-sm"
          disabled={frameIdx === 0}
          onClick={() => {
            setPlaying(false);
            setFrameIdx((i) => Math.max(0, i - 1));
          }}
        >
          <ChevronLeft size={15} /> {isThai ? 'ขั้นก่อนหน้า' : 'Prev'}
        </button>

        <div style={{ display: 'flex', gap: 6 }}>
          {spec.frames.map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Trick frame ${i + 1}`}
              className={`onboard-dot ${i === frameIdx ? 'active' : i < frameIdx ? 'done' : ''}`}
              onClick={() => {
                setPlaying(false);
                setFrameIdx(i);
              }}
            />
          ))}
        </div>

        <button
          type="button"
          className="btn btn-secondary btn-sm"
          disabled={frameIdx === spec.frames.length - 1}
          onClick={() => {
            setPlaying(false);
            setFrameIdx((i) => Math.min(spec.frames.length - 1, i + 1));
          }}
        >
          {isThai ? 'ขั้นถัดไป' : 'Next'} <ChevronRight size={15} />
        </button>
      </div>
    </div>
  );
};
