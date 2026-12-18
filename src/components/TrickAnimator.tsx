import React, { useEffect, useState } from 'react';
import { Pause, Play, RotateCcw, ChevronLeft, ChevronRight, Zap } from 'lucide-react';

interface TrickFrame {
  stepTitleEn: string;
  stepTitleTh: string;
  captionEn: string;
  captionTh: string;
  badge: string;
  formulaStripTh: string;
  formulaStripEn: string;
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
        stepTitleEn: 'Step 1: Split 72 into Its Prime Building Blocks',
        stepTitleTh: 'ขั้นที่ 1: แยก 72 ออกเป็นบล็อกตัวประกอบเฉพาะ (2×2×2 และ 3×3)',
        captionEn: 'Watch 72 open into three 2s and two 3s. Notice the 3rd "2" has no partner (odd exponent)!',
        captionTh: 'สังเกตว่า 72 แตกเป็นเลข 2 สามตัว และเลข 3 สองตัว — เลข 2 ตัวที่สามยังไม่มีคู่ (กำลังคี่)!',
        badge: 'Factorize',
        formulaStripTh: '72 = 2³ × 3²  (เลข 2 มี 3 ตัว ยังไม่ครบคู่!)',
        formulaStripEn: '72 = 2³ × 3² (the third factor of 2 is unpaired)'
      },
      {
        stepTitleEn: 'Step 2: Snap In One Extra "2" So Every Prime Pairs Up',
        stepTitleTh: 'ขั้นที่ 2: เติมเลข 2 อีกตัวให้ครบคู่ เพื่อสร้างกำลังสองสมบูรณ์ n²',
        captionEn: 'Because n² is a perfect square, every prime must pair up. Adding one "2" turns 2³ into 2⁴!',
        captionTh: 'เพราะ n² คือจำนวนสองก้อนเหมือนกันคูณกัน ตัวประกอบทุกตัวต้องมีคู่ — เติมเลข 2 อีกตัวได้ 2⁴ × 3²!',
        badge: 'Pair Up',
        formulaStripTh: 'Min n² = 2⁴ × 3² = 144  (ทุกตัวมีคู่ครบแล้ว)',
        formulaStripEn: 'Min n² = 2⁴ × 3² = 144 (all factors pair up)'
      },
      {
        stepTitleEn: 'Step 3: Split the Paired Blocks Evenly Into n × n',
        stepTitleTh: 'ขั้นที่ 3: แบ่งครึ่งบล็อกที่จับคู่แล้วออกเป็น n ซ้าย-ขวาเท่ากัน',
        captionEn: 'Each half receives two 2s and one 3 → 2² × 3 = 12! That is why halving exponents finds n instantly.',
        captionTh: 'แบ่งครึ่งซ้าย-ขวาได้ก้อนละ (2 × 2 × 3) = 12 เท่ากันเป๊ะ! นี่คือเหตุผลว่าทำไมหารเลขชี้กำลังด้วย 2 แล้วจบเลย',
        badge: '15s Win',
        formulaStripTh: 'n × n = (2² × 3) × (2² × 3) = 12 × 12  →  ตอบ 12!',
        formulaStripEn: 'n × n = (2² × 3) × (2² × 3) = 12 × 12 → n = 12'
      }
    ]
  },
  'qr-ratios-percents': {
    titleEn: 'Watch the Teeter-Totter Mixture Trick Morph Live',
    titleTh: 'ดูแอนิเมชันทางลัด: คานงัดสารผสม (Alligation) ไม่ต้องตั้งสมการ',
    problemEn: 'Mix 20% acid with 50% acid to make 30L of 30% acid. How much 20% acid?',
    problemTh: 'ผสมกรด 20% กับ 50% ให้ได้กรด 30% รวม 30 ลิตร ต้องใช้กรด 20% กี่ลิตร?',
    frames: [
      {
        stepTitleEn: 'Step 1: Place 20%, Target 30%, and 50% on the Balance Beam',
        stepTitleTh: 'ขั้นที่ 1: วางกรด 20% กับ 50% บนคานที่มีจุดหมุนอยู่ที่เป้าหมาย 30%',
        captionEn: 'Notice the fulcrum (30%) sits closer to 20% (distance 10) than to 50% (distance 20).',
        captionTh: 'จุดเป้าหมาย 30% อยู่ใกล้ฝั่ง 20% (ห่าง 10) มากกว่าฝั่ง 50% (ห่าง 20) ถึง 2 เท่า',
        badge: 'Balance Beam',
        formulaStripTh: 'ระยะซ้าย = 10   |   จุดหมุน = 30%   |   ระยะขวา = 20',
        formulaStripEn: 'Left distance = 10 | Target = 30% | Right distance = 20'
      },
      {
        stepTitleEn: 'Step 2: Distances Cross Over & Flip Into Volume Weights',
        stepTitleTh: 'ขั้นที่ 2: ระยะห่างสลับฝั่งกันกลายเป็นอัตราส่วนปริมาณ (2 : 1)',
        captionEn: 'Watch the distance numbers swap across the fulcrum! The closer 20% tank grows 2× heavier to balance the beam.',
        captionTh: 'ดูตัวเลขระยะห่างสลับฝั่งข้ามจุดหมุน — ฝั่ง 20% ที่อยู่ใกล้กว่าต้องเติมปริมาณมากเป็น 2 เท่าคานถึงจะสมดุล!',
        badge: 'Flip Ratio',
        formulaStripTh: 'อัตราส่วน กรด 20% : กรด 50% = 20 : 10 = 2 : 1 (รวม 3 ส่วน)',
        formulaStripEn: '20% solution : 50% solution = 20 : 10 = 2 : 1 (3 parts total)'
      },
      {
        stepTitleEn: 'Step 3: Scale the 2 : 1 Tanks to 30 Liters Total',
        stepTitleTh: 'ขั้นที่ 3: เทียบ 3 ส่วนเป็น 30 ลิตร → ได้ฝั่ง 20% = 20 ลิตรทันที',
        captionEn: '3 parts = 30L → 1 part = 10L → The 2-part tank holds 20L of 20% acid, zero algebra required!',
        captionTh: '3 ส่วน = 30 ลิตร (ส่วนละ 10 ลิตร) → ถังซ้าย 2 ส่วน = 20 ลิตร ถังขวา 1 ส่วน = 10 ลิตร ตอบได้ทันที!',
        badge: '20s Win',
        formulaStripTh: 'กรด 20% = (2 / 3) × 30 ลิตร = 20 ลิตร',
        formulaStripEn: '20% solution = (2 / 3) × 30 L = 20 L'
      }
    ]
  },
  'qr-rates-work': {
    titleEn: 'Watch Why Round-Trip Average Speed Is Below the Midpoint',
    titleTh: 'ดูแอนิเมชันทางลัด: ทำไมความเร็วเฉลี่ยไป-กลับถึงน้อยกว่าค่าเฉลี่ยธรรมดา',
    problemEn: 'Drive out at 60 km/h and return same route at 90 km/h. Average speed?',
    problemTh: 'ขับขาไป 60 กม./ชม. ขากลับเส้นเดิม 90 กม./ชม. ความเร็วเฉลี่ยคือเท่าไร?',
    frames: [
      {
        stepTitleEn: 'Step 1: Eliminate the Simple Average Trap (75 km/h)',
        stepTitleTh: 'ขั้นที่ 1: ตัดกับดักค่าเฉลี่ยธรรมดา (75) ทิ้งทันที',
        captionEn: 'Because both trips cover the same distance, you spend MORE time moving slowly (60) → average shifts LEFT of 75!',
        captionTh: 'ระยะทางเท่ากันแต่ขาช้าอยู่บนถนนนานกว่า ค่าเฉลี่ยจริงจึงถูกดึงเอนมาทางซ้าย (< 75) เสมอ!',
        badge: 'Trap Filter',
        formulaStripTh: 'ความเร็วเฉลี่ยไป-กลับ < (60 + 90) / 2 = 75 เสมอ',
        formulaStripEn: 'Round-trip average speed < (60 + 90) / 2 = 75 km/h'
      },
      {
        stepTitleEn: 'Step 2: Pick Smart Distance = LCM(60, 90) = 180 km Each Way',
        stepTitleTh: 'ขั้นที่ 2: สมมติระยะทางขาละ 180 กม. เห็นเวลาขาไป 3 ชม. ขากลับ 2 ชม.',
        captionEn: 'Watch the two 180 km legs stretch into their real time durations: 3 hrs slow + 2 hrs fast = 5 hrs total.',
        captionTh: 'ขาไป 180 ÷ 60 = 3 ชม. | ขากลับ 180 ÷ 90 = 2 ชม. — เห็นชัดเลยว่าเวลาขาช้ายาวกว่าขาเร็ว!',
        badge: 'Smart LCM',
        formulaStripTh: 'ระยะทางรวม = 180 + 180 = 360 กม.  |  เวลารวม = 3 + 2 = 5 ชม.',
        formulaStripEn: 'Total distance = 180 + 180 = 360 km | Total time = 3 + 2 = 5 h'
      },
      {
        stepTitleEn: 'Step 3: Merge Total Distance ÷ Total Time = 72 km/h',
        stepTitleTh: 'ขั้นที่ 3: รวมระยะทางทั้งหมดหารเวลารวม = 72 กม./ชม.',
        captionEn: 'The two legs slide together cleanly: 360 km ÷ 5 hrs = 72 km/h (matches 2·60·90 / 150 = 72).',
        captionTh: 'รวมสองขาเข้าด้วยกัน: 360 ÷ 5 = 72 กม./ชม. ตรงกับสูตรลัด (2 × 60 × 90) ÷ 150 = 72 เป๊ะ!',
        badge: '18s Win',
        formulaStripTh: 'ความเร็วเฉลี่ย = 360 / 5 = 72 กม./ชม.',
        formulaStripEn: 'Average speed = 360 / 5 = 72 km/h'
      }
    ]
  },
  'qr-algebra-inequalities': {
    titleEn: 'Watch Absolute Value Expand Like a Compass on a Number Line',
    titleTh: 'ดูแอนิเมชันทางลัด: แปลงค่าสัมบูรณ์เป็นจุดกลาง + กางรัศมีบนเส้นจำนวน',
    problemEn: 'If |2x − 6| < 10, how many integers satisfy the inequality?',
    problemTh: 'ถ้า |2x − 6| < 10 มีจำนวนเต็ม x กี่ตัวที่สอดคล้อง?',
    frames: [
      {
        stepTitleEn: 'Step 1: Divide by 2 to Pin the Exact Center (3)',
        stepTitleTh: 'ขั้นที่ 1: หาร 2 ตลอด เพื่อปักหมุดจุดศูนย์กลางที่เลข 3',
        captionEn: '|2x − 6| < 10 shrinks cleanly to |x − 3| < 5, meaning "distance from 3 is less than 5".',
        captionTh: 'หาร 2 ได้ |x − 3| < 5 แปลตรงตัวว่า "ระยะห่างจากจุด 3 น้อยกว่า 5 หน่วย"',
        badge: 'Pin Center',
        formulaStripTh: '|x − Center| < Radius  ⇒  Center = 3, Radius = 5',
        formulaStripEn: '|x − center| < radius ⇒ center = 3, radius = 5'
      },
      {
        stepTitleEn: 'Step 2: Expand Left & Right Arms by Radius 5',
        stepTitleTh: 'ขั้นที่ 2: กางแขนจากจุด 3 ออกไปซ้าย-ขวาข้างละ 5 หน่วย',
        captionEn: 'Watch the interval stretch smoothly from 3 out to open circles at −2 (left) and +8 (right).',
        captionTh: 'แขนกางออกซ้ายไปหยุดที่ −2 และขวาไปหยุดที่ 8 (วงโปร่งเพราะเป็น < ไม่รวมปลายทั้งสอง)',
        badge: 'Stretch ±5',
        formulaStripTh: '−2 < x < 8  ⇒  จำนวนเต็มที่อยู่ในช่วงคือ −1 ถึง 7',
        formulaStripEn: '−2 < x < 8 ⇒ integers −1 through 7'
      },
      {
        stepTitleEn: 'Step 3: Pop Every Valid Integer & Count (High − Low + 1)',
        stepTitleTh: 'ขั้นที่ 3: นับจุดจำนวนเต็มทั้งหมดในช่วง (ปลาย − ต้น + 1)',
        captionEn: 'All 9 integer dots from −1 to 7 light up: 7 − (−1) + 1 = 9 integers!',
        captionTh: 'นับจุดจำนวนเต็ม −1 ถึง 7 ได้ทั้งหมด 7 − (−1) + 1 = 9 ตัวพอดี (ไม่พลาดลืมบวก 1!)',
        badge: '20s Win',
        formulaStripTh: 'จำนวนเต็มทั้งหมด = 7 − (−1) + 1 = 9 ตัว',
        formulaStripEn: 'Number of integers = 7 − (−1) + 1 = 9'
      }
    ]
  },
  'qr-combinatorics-prob': {
    titleEn: 'Watch the Probability Bar Flip to "1 − P(None)"',
    titleTh: 'ดูแอนิเมชันทางลัด: เจอ "อย่างน้อย 1" พลิกแท่งความน่าจำเป็น 1 − P(ไม่เกิดเลย)',
    problemEn: 'Pick 3 people from 4 Engineers & 5 PMs. P(at least 1 Engineer)?',
    problemTh: 'เลือก 3 คนจากวิศวกร 4 คน และ PM 5 คน โอกาสได้วิศวกรอย่างน้อย 1 คน?',
    frames: [
      {
        stepTitleEn: 'Step 1: Flip From 3 Hard Cases to 1 Easy Complement Case',
        stepTitleTh: 'ขั้นที่ 1: แทนที่จะคิด 3 กรณี ให้พลิกไปคำนวณชิ้นเล็ก "PM ล้วน (0 วิศวกร)"',
        captionEn: 'The full probability bar (100%) splits into 3 Engineer cases vs. just ONE tiny "All 3 PMs" slice.',
        captionTh: 'แท่งความน่าจะเป็นเต็ม 100% แบ่งเป็นฝั่ง "มีวิศวกรอย่างน้อย 1" กับชิ้นเล็กนิดเดียวคือ "ได้ PM ล้วน"',
        badge: 'Flip Trigger',
        formulaStripTh: 'P(อย่างน้อย 1 วิศวกร) = 1 − P(ได้ PM ทั้ง 3 คน)',
        formulaStripEn: 'P(at least one engineer) = 1 − P(all three are project managers)'
      },
      {
        stepTitleEn: 'Step 2: Draw 3 PMs One-by-One & Watch the Slice Shrink',
        stepTitleTh: 'ขั้นที่ 2: ดึง PM ทีละคน (5/9 × 4/8 × 3/7) แล้วดูชิ้นส่วนหดเหลือ 5/42',
        captionEn: 'Watch 3 PM dots slide out of the 9-person pool: (5/9) × (4/8) × (3/7) cancels straight to 5/42!',
        captionTh: 'ดึง PM ออกมาทีละคนจาก 9 คน: 5/9 × 4/8 × 3/7 ตัดทอนกันทันทีได้ชิ้นสีส้มแค่ 5/42',
        badge: 'Cancel Fast',
        formulaStripTh: '(5/9) × (4/8) × (3/7) = 5/42',
        formulaStripEn: '(5/9) × (4/8) × (3/7) = 5/42'
      },
      {
        stepTitleEn: 'Step 3: Keep the Large Remaining Teal Bar (1 − 5/42 = 37/42)',
        stepTitleTh: 'ขั้นที่ 3: ตัดชิ้น 5/42 ออก เหลือแท่งสีเขียว 37/42 เป็นคำตอบ!',
        captionEn: 'Slide the 5/42 trap slice away — the remaining 37/42 bar is your exact answer!',
        captionTh: 'หักชิ้น 5/42 (ที่โจทย์ชอบเอามาหลอกในข้อ A) ทิ้งไป เหลือพื้นที่คำตอบจริงคือ 37/42!',
        badge: '20s Win',
        formulaStripTh: '1 − 5/42 = 37/42',
        formulaStripEn: '1 − 5/42 = 37/42'
      }
    ]
  },
  'vr-cr-core': {
    titleEn: 'Watch the Negation Test Snap an Assumption Bridge',
    titleTh: 'ดูแอนิเมชันทางลัด: Negation Test ทดสอบคานสะพานข้อ Assumption',
    problemEn: 'City doubles parking fees → concludes fewer cars will enter downtown.',
    problemTh: 'เมืองขึ้นค่าจอดรถ 2 เท่า → สรุปว่ารถจะวิ่งเข้าเมืองน้อยลง',
    frames: [
      {
        stepTitleEn: 'Step 1: Spot the Missing Bridge Between Premise & Conclusion',
        stepTitleTh: 'ขั้นที่ 1: มองหาช่องว่างระหว่างเหตุ (ค่าจอดรถ) กับผล (รถเข้าเมือง)',
        captionEn: 'Premise only discourages PARKING, yet Conclusion claims fewer cars ENTER downtown — a bridge is missing!',
        captionTh: 'เหตุพูดถึง "การจอดรถ" แต่ข้อสรุปกระโดดไปที่ "จำนวนรถที่เข้าเมือง" — มีช่องว่างตรงกลางอยู่!',
        badge: 'Spot Gap',
        formulaStripTh: 'Premise (ค่าจอดแพง)  — [ ??? ] —▶  Conclusion (รถเข้าเมืองลด)',
        formulaStripEn: 'Higher parking fees → [missing link] → fewer cars enter downtown'
      },
      {
        stepTitleEn: 'Step 2: Lower Choice B & Flip It to Its Negative',
        stepTitleTh: 'ขั้นที่ 2: วางช้อยส์ B ลงช่องว่าง แล้วพลิกเป็นประโยคปฏิเสธ',
        captionEn: 'Choice B ("Won’t switch to ride-hailing") flips into RED: "Commuters WILL switch to ride-hailing / drop-offs!"',
        captionTh: 'ช้อยส์ B ("คนจะไม่เปลี่ยนไปเรียกรถรับส่ง") พอพลิกเป็นปฏิเสธ: "คนเปลี่ยนไปเรียกรถรับส่งแทน!"',
        badge: 'Flip Negation',
        formulaStripTh: 'Negate B: คนยังนั่งรถเข้าเมืองเหมือนเดิม (แค่ไม่จอด!)',
        formulaStripEn: 'Negate B: people enter downtown by car but do not park'
      },
      {
        stepTitleEn: 'Step 3: Watch the Conclusion Collapse → B Is 100% Necessary',
        stepTitleTh: 'ขั้นที่ 3: สะพานหัก ข้อสรุปพังทลาย → ยืนยันว่าข้อ B ถูก 100%',
        captionEn: 'When negating B makes the Conclusion pillar collapse, that is evidence B is necessary to the argument as presented.',
        captionTh: 'เมื่อปฏิเสธแล้วข้อสรุปพังทันที แปลว่าช้อยส์ B คือคานรับน้ำหนักที่ขาดไม่ได้ ตอบ B ได้เลย!',
        badge: '100% Locked',
        formulaStripTh: 'ปฏิเสธแล้วข้อสรุปพัง ⇒ Necessary Assumption ถูกต้อง 100%',
        formulaStripEn: 'Negating the assumption breaks the link from evidence to conclusion'
      }
    ]
  },
  'vr-cr-weaken-strengthen': {
    titleEn: 'Watch the Causal Arrow Flip 180° (Reverse Causation)',
    titleTh: 'ดูแอนิเมชันทางลัด: กลับหัวลูกศรเหตุ-ผล 180 องศา (Reverse Causation)',
    problemEn: 'Green tea drinkers have 35% lower stress → Brand claims green tea reduces stress.',
    problemTh: 'คนดื่มชาเขียววันละ 3 แก้วเครียดน้อยกว่า 35% → แบรนด์สรุปว่าชาเขียวลดความเครียด',
    frames: [
      {
        stepTitleEn: 'Step 1: Author Assumes Forward Arrow (X → Y)',
        stepTitleTh: 'ขั้นที่ 1: ผู้เขียนเดาว่าลูกศรชี้ไปข้างหน้า (ดื่มชา → เครียดน้อย)',
        captionEn: 'The study only sees X and Y happening together, yet the author draws a one-way causal arrow from Tea to Low Stress.',
        captionTh: 'ข้อมูลมีแค่ความสัมพันธ์ร่วมกัน แต่ผู้เขียนลากลูกศรฟันธงว่า "ดื่มชาเขียวทำให้เครียดน้อยลง"',
        badge: 'Claim X → Y',
        formulaStripTh: 'Author Claim: ชาเขียว (X) ───▶ เครียดน้อยลง (Y)',
        formulaStripEn: 'Claim: green tea (X) → lower stress (Y)'
      },
      {
        stepTitleEn: 'Step 2: Rotate the Same Arrow 180° (Y → X) to Weaken!',
        stepTitleTh: 'ขั้นที่ 2: หมุนลูกศรตัวเดิมกลับหลัง 180° (งานไม่เครียด → มีเวลาชงชา!)',
        captionEn: 'Watch the arrow flip: People with low-stress jobs (Y) have more free breaks to brew 3 cups of tea (X)!',
        captionTh: 'ดูลูกศรหมุนกลับทิศ: คนที่งานเครียดน้อย (Y) ต่างหากที่มีเวลาว่างพักชงชาดื่มวันละ 3 แก้ว (X)!',
        badge: 'Flip Y → X',
        formulaStripTh: 'Weaken: งานไม่เครียด (Y) ───▶ มีเวลาชงชา (X)',
        formulaStripEn: 'Alternative: low-stress work (Y) → more time to make tea (X)'
      }
    ]
  },
  'vr-rc-mechanics': {
    titleEn: 'Watch a 3-Paragraph Passage Morph Into a 10-Second Map',
    titleTh: 'ดูแอนิเมชันทางลัด: ย่อบทความ 3 ย่อหน้าให้เห็นจุดเปลี่ยนทิศทางทันที',
    problemEn: 'How to read a dense 350-word academic passage and nail Main Idea in 45s.',
    problemTh: 'วิธีจับโครงสร้างบทความยาว 350 คำและตอบ Main Idea ให้ถูกใน 45 วินาที',
    frames: [
      {
        stepTitleEn: 'Step 1: Tag P1 in 5 Words (Old Theory)',
        stepTitleTh: 'ขั้นที่ 1: แปะป้ายย่อหน้า 1 สั้นๆ ว่า "ความเชื่อเดิม"',
        captionEn: '"For decades, economists assumed..." signals P1 is just the setup — do not memorize its details.',
        captionTh: 'เห็นคำว่า "For decades, assumed..." แปลว่าย่อหน้า 1 แค่ปูเรื่องความเชื่อเดิม ไม่ต้องจำรายละเอียด',
        badge: 'Tag P1',
        formulaStripTh: 'P1 = Old Theory (ปูพื้นก่อนหักมุม)',
        formulaStripEn: 'Paragraph 1 = the old theory (background)'
      },
      {
        stepTitleEn: 'Step 2: Watch the "HOWEVER" Hinge Pivot P2 Into the Main Point',
        stepTitleTh: 'ขั้นที่ 2: จุดหมุน "HOWEVER" พลิกเข้าแก่นเรื่องในย่อหน้า 2',
        captionEn: 'The coral pivot hinge swings open P2 ("20-year data contradicts P1"). This contrast helps you locate the author’s main point.',
        captionTh: 'คำว่า "HOWEVER" คือจุดหักมุมเข้าข้อมูลใหม่ที่โต้แย้ง P1 จุดเปลี่ยนนี้ช่วยบอกว่าใจความหลักอยู่ตรงไหน',
        badge: 'Pivot Hinge',
        formulaStripTh: 'P1 (ความเชื่อเดิม)  ⟶  HOWEVER  ⟶  P2 (ข้อมูลใหม่โต้แย้ง)',
        formulaStripEn: 'Paragraph 1 (old view) → however → paragraph 2 (new evidence)'
      },
      {
        stepTitleEn: 'Step 3: Drop Extreme & Opposite Choices → Measured Answer Wins',
        stepTitleTh: 'ขั้นที่ 3: ตัดช้อยส์สุดโต่งกับตรงข้ามทิ้ง เหลือคำตอบโทนวิชาการที่พอดี',
        captionEn: 'Extreme ("halt all rail") and Opposite ("defend old view") shrink away, leaving "Challenge with data"!',
        captionTh: 'ช้อยส์สุดโต่งและตรงข้ามถูกตัดออก เหลือช้อยส์โทนกลางๆ ("โต้แย้งด้วยข้อมูล") ชัดเจน!',
        badge: 'V85+ Lock',
        formulaStripTh: 'โทนผู้เขียน GMAT = วิชาการและพอดี (Challenge / Qualify)',
        formulaStripEn: 'Look for a measured challenge or qualification, not a sweeping claim'
      }
    ]
  },
  'di-data-sufficiency': {
    titleEn: 'Watch the AD / BCE Letter Grid Eliminate Choices Live',
    titleTh: 'ดูแอนิเมชันทางลัด: ตารางตัวเลือก A B C D E ตัดช้อยส์อัตโนมัติ',
    problemEn: 'If x, y are nonzero integers, is xy > 0? (1) x²y < 0  (2) x + y = 0',
    problemTh: 'ถ้า x, y เป็นจำนวนเต็มที่ไม่ใช่ 0 ถามว่า xy > 0 หรือไม่? (1) x²y < 0  (2) x + y = 0',
    frames: [
      {
        stepTitleEn: 'Step 1: Statement (1) Alone Fails → A & D Drop Out',
        stepTitleTh: 'ขั้นที่ 1: เช็ก (1) แยกเดี่ยวแล้วไม่พอ → ตัวเลือก A และ D หลุดออกทันที',
        captionEn: '(1) only gives y < 0; x can be +1 (NO) or −1 (YES). Watch A and D fall away, leaving only B, C, E!',
        captionTh: '(1) บอกแค่ y < 0 แต่ไม่รู้เครื่องหมาย x ตอบได้ทั้งใช่และไม่ใช่ → ตัด A, D ทิ้งทันที เหลือแค่ B, C, E',
        badge: 'AD Out',
        formulaStripTh: '(1) ไม่พอ ⇒ ตัด A, D เหลือเฉพาะ [ B • C • E ]',
        formulaStripEn: '(1) is insufficient ⇒ eliminate A and D; keep B, C, E'
      },
      {
        stepTitleEn: 'Step 2: Erase (1) & Test (2) Alone → Definite ALWAYS NO!',
        stepTitleTh: 'ขั้นที่ 2: ลืม (1) ไปก่อน แล้วเช็ก (2) แยกเดี่ยว → ได้ "ไม่ใช่แน่นอน 100%"',
        captionEn: 'From (2), y = −x ⇒ xy = −x² < 0 ALWAYS. A definite NO answers the Yes/No question with 100% certainty!',
        captionTh: 'จาก (2) ได้ y = −x ดังนั้น xy = −x² ซึ่งติดลบเสมอ ฟันธงคำตอบ "ไม่ใช่" ได้แน่นอน = เพียงพอแล้ว!',
        badge: 'Always NO',
        formulaStripTh: 'y = −x ⇒ xy = −x² < 0 เสมอ ⇒ ตอบ "ไม่" แน่นอน (เพียงพอ!)',
        formulaStripEn: 'y = −x ⇒ xy = −x² < 0 ⇒ a definite NO is sufficient'
      },
      {
        stepTitleEn: 'Step 3: C & E Drop Away → B Glides to Center & Locks!',
        stepTitleTh: 'ขั้นที่ 3: ตัด C และ E ทิ้ง ตัวเลือก B เลื่อนมากลางจอเป็นคำตอบสุดท้าย',
        captionEn: 'Because (2) alone is sufficient, never combine with (1) — Choice B locks in cleanly!',
        captionTh: 'เงื่อนไข (2) ตัวเดียวเพียงพอแล้ว ไม่ต้องเอาไปรวมกับ (1) ตอบข้อ B ได้อย่างมั่นใจ!',
        badge: 'DI85+ Win',
        formulaStripTh: 'Always YES = เพียงพอ  |  Always NO = เพียงพอ  ⇒  ตอบ B!',
        formulaStripEn: 'Always YES or always NO is sufficient ⇒ choice B'
      }
    ]
  },
  'di-msr-ta-gi-tpa': {
    titleEn: 'Watch Table Rows Physically Sort & MSR Cap Clamp the Answer',
    titleTh: 'ดูแอนิเมชันทางลัด: แถวตารางเรียงลำดับหามัธยฐาน & เพดานงบ MSR',
    problemEn: 'How to crush Table Analysis & Multi-Source Reasoning under 2 minutes.',
    problemTh: 'วิธีจัดการตาราง Table Analysis และเอกสารหลายแท็บ MSR ให้เสร็จใน 2 นาที',
    frames: [
      {
        stepTitleEn: 'Step 1: Click Sort → Rows Slide Into Order & Spotlight Row 3',
        stepTitleTh: 'ขั้นที่ 1: กด Sort → แถวตารางเลื่อนเรียงจากน้อยไปมาก แถวกลางคือมัธยฐานทันที',
        captionEn: 'Watch the 5 unsorted rows glide into ascending order — Row (5+1)/2 = Row 3 (17.5) glows as the exact median!',
        captionTh: 'ดูแถวข้อมูลเลื่อนเรียงอัตโนมัติ แถวที่ 3 (17.5) คือมัธยฐานทันทีโดยไม่ต้องบวกเลขสักตัว!',
        badge: 'Auto Sort',
        formulaStripTh: 'แถวมัธยฐาน = (N + 1) / 2 = แถวที่ 3 (17.5)',
        formulaStripEn: 'Median position = (5 + 1) / 2 = row 3 (17.5)'
      },
      {
        stepTitleEn: 'Step 2: MSR Budget Bar Hits the Hidden $300k Cap Ceiling',
        stepTitleTh: 'ขั้นที่ 2: แท่งคำนวณ $320k ชนคานเพดาน "Cap $300k" จาก Tab 1',
        captionEn: '40% × $800k reaches $320k, but the coral Cap bar from Tab 1 clamps it down to $300,000!',
        captionTh: 'คำนวณดิบได้ $320k แต่เงื่อนไขท้ายหน้าของ Tab 1 จำกัดเพดานไว้ที่ $300k → ต้องตอบ $300,000!',
        badge: 'Cap Clamp',
        formulaStripTh: '40% × $800k = $320k  →  ติดเพดาน Cap ⇒ ตอบ $300,000',
        formulaStripEn: '40% × $800,000 = $320,000; the $300,000 cap applies'
      }
    ]
  }
};

const MORPH_STYLE: React.CSSProperties = {
  transition: 'transform 0.72s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.45s ease, fill 0.45s ease, stroke 0.45s ease'
};

/**
 * Continuous GPU-animated SVG morph stage where persistent objects smoothly split,
 * slide, flip, grow, and regroup across steps rather than swapping disconnected scenes.
 */
const MorphVisualStage: React.FC<{ lessonId: string; step: number; isThai: boolean }> = ({
  lessonId,
  step,
  isThai
}) => {
  // 1. NUMBER PROPERTIES: 72 -> 2,2,2,3,3 -> +2 snaps in -> splits into two equal n = 12 boxes!
  if (lessonId === 'qr-number-properties') {
    const beadPos = [
      // 0: 2_a, 1: 2_b, 2: 2_c (odd initially), 3: 3_a, 4: 3_b, 5: extra 2_d
      step === 0
        ? [
            { x: 165, y: 122 },
            { x: 235, y: 122 },
            { x: 305, y: 122 },
            { x: 415, y: 122 },
            { x: 485, y: 122 },
            { x: 340, y: -35 }
          ]
        : step === 1
          ? [
              { x: 135, y: 118 },
              { x: 205, y: 118 },
              { x: 275, y: 118 },
              { x: 445, y: 118 },
              { x: 515, y: 118 },
              { x: 345, y: 118 }
            ]
          : [
              // Split evenly into Left n (x: 110, 175, 240) and Right n (x: 400, 465, 530)
              { x: 110, y: 118 },
              { x: 400, y: 118 },
              { x: 175, y: 118 },
              { x: 240, y: 118 },
              { x: 530, y: 118 },
              { x: 465, y: 118 }
            ]
    ][0];

    const labels = ['2', '2', '2', '3', '3', '2'];

    return (
      <svg viewBox="0 0 640 210" className="morph-svg" role="img" aria-label="Prime factor morphing animation">
        {/* Top origin badge 72 -> 144 -> 12 × 12 */}
        <g style={{ ...MORPH_STYLE, transform: `translate(320px, ${step === 2 ? '26px' : '34px'})` }}>
          <rect x="-112" y="-18" width="224" height="36" rx="18" fill="#36201c" stroke="#efaf77" strokeWidth="1.5" />
          <text x="0" y="5" textAnchor="middle" fill="#efaf77" fontSize="13.5" fontWeight="800" fontFamily="monospace">
            {step === 0 ? '72  =  2³ × 3²' : step === 1 ? 'Min n² = 2⁴ × 3² = 144' : '√(144)  =  12 × 12'}
          </text>
        </g>

        {/* Left & Right n containers (fade & scale smoothly into place on step 2) */}
        <g
          style={{
            ...MORPH_STYLE,
            opacity: step === 2 ? 1 : 0,
            transform: `translate(0px, ${step === 2 ? '0px' : '16px'})`
          }}
        >
          <rect x="64" y="72" width="222" height="112" rx="18" fill="rgba(133, 62, 48,0.10)" stroke="#9c4b36" strokeWidth="2" />
          <text x="175" y="168" textAnchor="middle" fill="#853e30" fontSize="13.5" fontWeight="800">
            n = 2² × 3 = 12
          </text>

          <text x="320" y="126" textAnchor="middle" fill="#36201c" fontSize="22" fontWeight="900">
            ×
          </text>

          <rect x="354" y="72" width="222" height="112" rx="18" fill="rgba(133, 62, 48,0.10)" stroke="#9c4b36" strokeWidth="2" />
          <text x="465" y="168" textAnchor="middle" fill="#853e30" fontSize="13.5" fontWeight="800">
            n = 2² × 3 = 12
          </text>
        </g>

        {/* Pair brackets shown on step 0 & 1 */}
        <g style={{ ...MORPH_STYLE, opacity: step < 2 ? 1 : 0 }}>
          <rect
            x={step === 0 ? 128 : 98}
            y="80"
            width={step === 0 ? 214 : 284}
            height="78"
            rx="16"
            fill="rgba(37,99,235,0.06)"
            stroke={step === 0 ? '#EA580C' : '#9c4b36'}
            strokeWidth="1.6"
            strokeDasharray={step === 0 ? '6 4' : 'none'}
            style={MORPH_STYLE}
          />
          <text x={step === 0 ? 235 : 240} y="176" textAnchor="middle" fill={step === 0 ? '#C2410C' : '#853e30'} fontSize="12.5" fontWeight="800">
            {step === 0 ? (isThai ? '2³ (คี่ — ขาดคู่ 1 ตัว!)' : '2³ (ODD — missing partner!)') : '2⁴ (Even ✓)'}
          </text>

          <rect
            x={step === 0 ? 378 : 408}
            y="80"
            width="144"
            height="78"
            rx="16"
            fill="rgba(133, 62, 48,0.08)"
            stroke="#9c4b36"
            strokeWidth="1.6"
            style={MORPH_STYLE}
          />
          <text x={step === 0 ? 450 : 480} y="176" textAnchor="middle" fill="#853e30" fontSize="12.5" fontWeight="800">
            3² (Even ✓)
          </text>
        </g>

        {/* Persistent Prime Beads that physically glide & regroup! */}
        {beadPos.map((p, i) => {
          const isExtra = i === 5;
          const isOddTwo = i === 2 && step === 0;
          const isThree = i === 3 || i === 4;
          const bg = isExtra
            ? '#EA580C'
            : isOddTwo
              ? '#EA580C'
              : isThree
                ? '#9c4b36'
                : '#1D4ED8';
          return (
            <g
              key={i}
              style={{
                ...MORPH_STYLE,
                opacity: isExtra && step === 0 ? 0 : 1,
                transform: `translate(${p.x}px, ${p.y}px) scale(${isExtra && step === 0 ? 0.4 : 1})`
              }}
            >
              <circle r="24" fill={bg} stroke="#FFFFFF" strokeWidth="3" />
              <text y="6" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="900" fontFamily="monospace">
                {labels[i]}
              </text>
              {isExtra && step === 1 && (
                <text y="-30" textAnchor="middle" fill="#EA580C" fontSize="11.5" fontWeight="800">
                  +2!
                </text>
              )}
            </g>
          );
        })}
      </svg>
    );
  }

  // 2. RATIOS & PERCENTS: Living Teeter-Totter Balance Beam + Liquid Tanks!
  if (lessonId === 'qr-ratios-percents') {
    const leftHeight = step === 0 ? 46 : 86;
    const rightHeight = step === 0 ? 46 : 44;
    return (
      <svg viewBox="0 0 640 210" className="morph-svg" role="img" aria-label="Alligation teeter-totter morph">
        {/* Fulcrum Triangle at Target 30% (x = 240) */}
        <polygon points="240,148 220,186 260,186" fill="#36201c" />
        <text x="240" y="203" textAnchor="middle" fill="#36201c" fontSize="12.5" fontWeight="800">
          {isThai ? 'เป้าหมาย 30%' : 'Target 30%'}
        </text>

        {/* Balance Beam */}
        <rect x="92" y="138" width="456" height="10" rx="5" fill="#853e30" />

        {/* Left Tank (20% Acid — grows 2x taller on step 1 & 2!) */}
        <g style={MORPH_STYLE}>
          <rect x="78" y="42" width="104" height="94" rx="12" fill="#F8FAFC" stroke="#9c4b36" strokeWidth="2" />
          <rect
            x="82"
            y={134 - leftHeight}
            width="96"
            height={leftHeight}
            rx="9"
            fill="rgba(133, 62, 48,0.28)"
            style={MORPH_STYLE}
          />
          <text x="130" y="64" textAnchor="middle" fill="#853e30" fontSize="15" fontWeight="900">
            20%
          </text>
          <text x="130" y="122" textAnchor="middle" fill="#36201c" fontSize="13.5" fontWeight="800">
            {step === 0 ? '?' : step === 1 ? '2 parts' : '20 L ✓'}
          </text>
        </g>

        {/* Right Tank (50% Acid) */}
        <g style={MORPH_STYLE}>
          <rect x="458" y="42" width="104" height="94" rx="12" fill="#F8FAFC" stroke="#EA580C" strokeWidth="2" />
          <rect
            x="462"
            y={134 - rightHeight}
            width="96"
            height={rightHeight}
            rx="9"
            fill="rgba(234,88,12,0.24)"
            style={MORPH_STYLE}
          />
          <text x="510" y="64" textAnchor="middle" fill="#C2410C" fontSize="15" fontWeight="900">
            50%
          </text>
          <text x="510" y="122" textAnchor="middle" fill="#36201c" fontSize="13.5" fontWeight="800">
            {step === 0 ? '?' : step === 1 ? '1 part' : '10 L'}
          </text>
        </g>

        {/* Distance badges that PHYSICALLY CROSS OVER the fulcrum from step 0 -> step 1! */}
        {/* "10" badge: starts between 20% and 30% (x=192), glides over to right tank (x=510) */}
        <g
          style={{
            ...MORPH_STYLE,
            transform: step === 0 ? 'translate(192px, 162px)' : 'translate(510px, 24px)'
          }}
        >
          <rect x="-36" y="-14" width="72" height="28" rx="14" fill="#EA580C" />
          <text y="4" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="800" fontFamily="monospace">
            {step === 0 ? 'dist 10' : '10 → 1pt'}
          </text>
        </g>

        {/* "20" badge: starts between 30% and 50% (x=365), glides over to left tank (x=130) */}
        <g
          style={{
            ...MORPH_STYLE,
            transform: step === 0 ? 'translate(365px, 162px)' : 'translate(130px, 24px)'
          }}
        >
          <rect x="-38" y="-14" width="76" height="28" rx="14" fill="#9c4b36" />
          <text y="4" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="800" fontFamily="monospace">
            {step === 0 ? 'dist 20' : '20 → 2pts'}
          </text>
        </g>

        {/* Center total badge on step 2 */}
        <g
          style={{
            ...MORPH_STYLE,
            opacity: step === 2 ? 1 : 0,
            transform: `translate(320px, ${step === 2 ? '84px' : '64px'})`
          }}
        >
          <rect x="-78" y="-20" width="156" height="40" rx="12" fill="#36201c" stroke="#efaf77" strokeWidth="1.5" />
          <text y="5" textAnchor="middle" fill="#efaf77" fontSize="13.5" fontWeight="800">
            20L + 10L = 30L
          </text>
        </g>
      </svg>
    );
  }

  // 3. RATES & WORK: Speedometer Bar Morph -> Time-Weighted Journey Legs -> Merged 360/5 = 72
  if (lessonId === 'qr-rates-work') {
    return (
      <svg viewBox="0 0 640 200" className="morph-svg" role="img" aria-label="Round trip average speed morph">
        {/* Step 0: Number line showing 75 trap crossed out & shift left */}
        <g style={{ ...MORPH_STYLE, opacity: step === 0 ? 1 : 0.16, transform: `translate(0px, ${step === 0 ? '0px' : '-56px'})` }}>
          <line x1="90" y1="108" x2="550" y2="108" stroke="#CBD5E1" strokeWidth="6" strokeLinecap="round" />
          <line x1="90" y1="108" x2="310" y2="108" stroke="#9c4b36" strokeWidth="8" strokeLinecap="round" />
          <circle cx="90" cy="108" r="9" fill="#EA580C" />
          <text x="90" y="138" textAnchor="middle" fill="#C2410C" fontSize="13" fontWeight="800">60 km/h</text>
          <circle cx="550" cy="108" r="9" fill="#9c4b36" />
          <text x="550" y="138" textAnchor="middle" fill="#853e30" fontSize="13" fontWeight="800">90 km/h</text>
          <circle cx="320" cy="108" r="14" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2.5" />
          <text x="320" y="113" textAnchor="middle" fill="#DC2626" fontSize="13" fontWeight="900">✕</text>
          <text x="320" y="84" textAnchor="middle" fill="#DC2626" fontSize="12.5" fontWeight="800">Trap: 75</text>
          <text x="220" y="84" textAnchor="middle" fill="#853e30" fontSize="12.5" fontWeight="800">
            {isThai ? 'ค่าเฉลี่ยจริง < 75' : 'True Avg < 75'}
          </text>
        </g>

        {/* Persistent Outbound (3h) & Return (2h) bars that appear on step 1 and merge on step 2! */}
        <g
          style={{
            ...MORPH_STYLE,
            opacity: step >= 1 ? 1 : 0,
            transform: `translate(${step === 2 ? '40px' : '0px'}, ${step >= 1 ? '0px' : '30px'})`
          }}
        >
          {/* Out leg: width 260 (3h) */}
          <rect
            x="70"
            y="78"
            width={step === 2 ? 220 : 285}
            height="58"
            rx="14"
            fill="#EA580C"
            style={MORPH_STYLE}
          />
          <text x={step === 2 ? 180 : 212} y="103" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="800" style={MORPH_STYLE}>
            180 km @ 60
          </text>
          <text x={step === 2 ? 180 : 212} y="123" textAnchor="middle" fill="#FFEDD5" fontSize="12" fontWeight="700" style={MORPH_STYLE}>
            3 hrs (60% time)
          </text>

          {/* Back leg: width 190 (2h) slides flush against Out leg on step 2 */}
          <g style={{ ...MORPH_STYLE, transform: `translate(${step === 2 ? '-76px' : '0px'}, 0px)` }}>
            <rect x="372" y="78" width="190" height="58" rx="14" fill="#9c4b36" />
            <text x="467" y="103" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="800">
              180 km @ 90
            </text>
            <text x="467" y="123" textAnchor="middle" fill="#f5e5dd" fontSize="12" fontWeight="700">
              2 hrs (40% time)
            </text>
          </g>
        </g>

        {/* Final Merged Result Banner slides up cleanly on step 2 */}
        <g
          style={{
            ...MORPH_STYLE,
            opacity: step === 2 ? 1 : 0,
            transform: `translate(320px, ${step === 2 ? '166px' : '195px'})`
          }}
        >
          <rect x="-150" y="-20" width="300" height="40" rx="14" fill="#36201c" stroke="#efaf77" strokeWidth="2" />
          <text y="5" textAnchor="middle" fill="#efaf77" fontSize="15" fontWeight="900" fontFamily="monospace">
            360 km ÷ 5 hrs  =  72 km/h ✓
          </text>
        </g>
      </svg>
    );
  }

  // 4. ALGEBRA & INEQUALITIES: Live Compass Expansion on Number Line (-2 to 8)!
  if (lessonId === 'qr-algebra-inequalities') {
    const xFor = (n: number) => 60 + (n + 4) * 37; // -4..10 -> 60..578
    const centerX = xFor(3); // 319
    const leftX = step === 0 ? centerX : xFor(-2);
    const rightX = step === 0 ? centerX : xFor(8);
    const validInts = [-1, 0, 1, 2, 3, 4, 5, 6, 7];

    return (
      <svg viewBox="0 0 640 205" className="morph-svg" role="img" aria-label="Absolute value number line morph">
        {/* Top expression morph */}
        <g style={{ ...MORPH_STYLE, transform: 'translate(320px, 32px)' }}>
          <rect x="-132" y="-18" width="264" height="36" rx="18" fill="#36201c" stroke="#efaf77" strokeWidth="1.5" />
          <text y="5" textAnchor="middle" fill="#efaf77" fontSize="14" fontWeight="800" fontFamily="monospace">
            {step === 0 ? '|2x − 6| < 10  →  |x − 3| < 5' : step === 1 ? '3 − 5 = −2  <  x  <  3 + 5 = 8' : '7 − (−1) + 1  =  9 Integers ✓'}
          </text>
        </g>

        {/* Base number line */}
        <line x1="48" y1="122" x2="592" y2="122" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round" />

        {/* Expanding glowing interval bar */}
        <line
          x1={leftX}
          y1="122"
          x2={rightX}
          y2="122"
          stroke="#9c4b36"
          strokeWidth="9"
          strokeLinecap="round"
          style={MORPH_STYLE}
        />

        {/* Radius labels (-5 / +5) */}
        <g style={{ ...MORPH_STYLE, opacity: step >= 1 ? 1 : 0 }}>
          <text x={(leftX + centerX) / 2} y="92" textAnchor="middle" fill="#853e30" fontSize="12.5" fontWeight="800">
            ← −5
          </text>
          <text x={(rightX + centerX) / 2} y="92" textAnchor="middle" fill="#853e30" fontSize="12.5" fontWeight="800">
            +5 →
          </text>
        </g>

        {/* Tick labels */}
        {[-3, -2, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => (
          <g key={n} transform={`translate(${xFor(n)}, 122)`}>
            <line y1="-5" y2="5" stroke="#94A3B8" strokeWidth="1.5" />
            <text y="24" textAnchor="middle" fill={n === 3 ? '#36201c' : '#64748B'} fontSize="11.5" fontWeight={n === 3 ? '900' : '600'} fontFamily="monospace">
              {n}
            </text>
          </g>
        ))}

        {/* Open endpoint circles glide outward from center 3 -> -2 and 8 */}
        <circle
          cx={leftX}
          cy="122"
          r={step === 0 ? 0 : 9}
          fill="#FFFFFF"
          stroke="#EA580C"
          strokeWidth="3"
          style={MORPH_STYLE}
        />
        <circle
          cx={rightX}
          cy="122"
          r={step === 0 ? 0 : 9}
          fill="#FFFFFF"
          stroke="#EA580C"
          strokeWidth="3"
          style={MORPH_STYLE}
        />

        {/* Center pin at 3 */}
        <circle cx={centerX} cy="122" r="10" fill="#36201c" stroke="#efaf77" strokeWidth="2.5" />
        <text x={centerX} y="168" textAnchor="middle" fill="#36201c" fontSize="12" fontWeight="800">
          Center = 3
        </text>

        {/* 9 valid integer beads pop smoothly on step 2 */}
        {validInts.map((n, idx) => (
          <g
            key={n}
            style={{
              ...MORPH_STYLE,
              transitionDelay: `${idx * 35}ms`,
              opacity: step === 2 ? 1 : 0,
              transform: `translate(${xFor(n)}px, ${step === 2 ? '122px' : '102px'}) scale(${step === 2 ? 1 : 0.2})`
            }}
          >
            <circle r="7.5" fill="#9c4b36" stroke="#FFFFFF" strokeWidth="2" />
          </g>
        ))}
      </svg>
    );
  }

  // 5. COMBINATORICS & PROBABILITY: 9 People Pool + Complement Bar Morph!
  if (lessonId === 'qr-combinatorics-prob') {
    const pmSliceWidth = step === 0 ? 110 : 62; // shrinks to exact 5/42 proportion (~12% of 520px)
    const engSliceWidth = 520 - pmSliceWidth;
    return (
      <svg viewBox="0 0 640 210" className="morph-svg" role="img" aria-label="Complement probability morph">
        {/* Top Pool: 4 Teal Engineers + 5 Coral PMs (3 PMs glide down on step 1!) */}
        {[0, 1, 2, 3].map((i) => (
          <g key={`e-${i}`} transform={`translate(${95 + i * 50}, 44)`}>
            <circle r="17" fill="#9c4b36" />
            <text y="5" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="800">E</text>
          </g>
        ))}
        {[0, 1, 2, 3, 4].map((i) => {
          const picked = step >= 1 && i < 3;
          const x = picked ? 175 + i * 145 : 335 + i * 50;
          const y = picked ? 104 : 44;
          return (
            <g
              key={`p-${i}`}
              style={{
                ...MORPH_STYLE,
                transform: `translate(${x}px, ${y}px)`
              }}
            >
              <circle r="17" fill="#EA580C" stroke={picked ? '#36201c' : 'none'} strokeWidth="2.5" />
              <text y="5" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800">PM</text>
              {picked && (
                <text y="-23" textAnchor="middle" fill="#C2410C" fontSize="11.5" fontWeight="800" fontFamily="monospace">
                  {i === 0 ? '5/9' : i === 1 ? '× 4/8' : '× 3/7'}
                </text>
              )}
            </g>
          );
        })}

        {/* Bottom Continuous 100% Probability Bar */}
        <g transform="translate(60, 140)">
          {/* Teal At-Least-One Bar */}
          <rect
            x="0"
            y="0"
            width={engSliceWidth}
            height="48"
            rx="12"
            fill={step === 2 ? '#9c4b36' : 'rgba(133, 62, 48,0.22)'}
            stroke="#9c4b36"
            strokeWidth="2"
            style={MORPH_STYLE}
          />
          <text
            x={engSliceWidth / 2}
            y="29"
            textAnchor="middle"
            fill={step === 2 ? '#FFFFFF' : '#853e30'}
            fontSize="14"
            fontWeight="800"
            style={MORPH_STYLE}
          >
            {step === 2 ? 'P(≥ 1 Engineer) = 37 / 42 ✓' : 'At least 1 Engineer (1E + 2E + 3E)'}
          </text>

          {/* Coral None (All PMs) Bar — slides slightly right & fades on step 2 */}
          <g
            style={{
              ...MORPH_STYLE,
              transform: `translate(${engSliceWidth + (step === 2 ? 14 : 4)}px, 0px)`,
              opacity: step === 2 ? 0.45 : 1
            }}
          >
            <rect
              x="0"
              y="0"
              width={pmSliceWidth - 4}
              height="48"
              rx="10"
              fill="#EA580C"
              stroke={step === 2 ? '#DC2626' : 'none'}
              strokeDasharray={step === 2 ? '4 3' : 'none'}
              style={MORPH_STYLE}
            />
            <text x={(pmSliceWidth - 4) / 2} y="29" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="800">
              {step === 0 ? '0 Eng' : '5/42'}
            </text>
          </g>
        </g>
      </svg>
    );
  }

  // 6. CR CORE: Premise Pillar + Assumption Bridge Beam + Conclusion Pillar Collapse!
  if (lessonId === 'vr-cr-core') {
    return (
      <svg viewBox="0 0 640 205" className="morph-svg" role="img" aria-label="Negation test bridge collapse morph">
        {/* Left Premise Pillar (Solid Navy) */}
        <g transform="translate(44, 64)">
          <rect width="166" height="96" rx="14" fill="#36201c" />
          <text x="83" y="34" textAnchor="middle" fill="#94A3B8" fontSize="11" fontWeight="700">PREMISE</text>
          <text x="83" y="60" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="800">2× Parking Fee</text>
          <text x="83" y="80" textAnchor="middle" fill="#efaf77" fontSize="11.5" fontWeight="600">Fewer parked cars</text>
        </g>

        {/* Center Assumption Bridge Beam: floats -> locks & flips RED -> drops/breaks! */}
        <g
          style={{
            ...MORPH_STYLE,
            transform:
              step === 0
                ? 'translate(226px, 28px)'
                : step === 1
                  ? 'translate(226px, 78px)'
                  : 'translate(226px, 134px) rotate(10deg)',
            transformOrigin: '320px 105px'
          }}
        >
          <rect
            width="188"
            height="62"
            rx="12"
            fill={step === 0 ? '#FEF3C7' : '#FEE2E2'}
            stroke={step === 0 ? '#D97706' : '#DC2626'}
            strokeWidth="2.2"
            strokeDasharray={step === 0 ? '6 4' : 'none'}
            style={MORPH_STYLE}
          />
          <text x="94" y="25" textAnchor="middle" fill={step === 0 ? '#B45309' : '#B91C1C'} fontSize="11" fontWeight="800">
            {step === 0 ? 'HIDDEN GAP' : step === 1 ? 'NEGATED CHOICE B' : 'BRIDGE BROKEN!'}
          </text>
          <text x="94" y="46" textAnchor="middle" fill="#36201c" fontSize="12.5" fontWeight="800">
            {step === 0 ? 'Parking ≠ Entering' : 'WILL use Uber / Drop-off'}
          </text>
        </g>

        {/* Right Conclusion Pillar — tilts & collapses on step 2! */}
        <g
          style={{
            ...MORPH_STYLE,
            transform: step === 2 ? 'translate(430px, 78px) rotate(12deg)' : 'translate(430px, 64px)',
            opacity: step === 2 ? 0.55 : 1
          }}
        >
          <rect
            width="166"
            height="96"
            rx="14"
            fill={step === 2 ? '#FEE2E2' : '#9c4b36'}
            stroke={step === 2 ? '#DC2626' : 'none'}
            strokeWidth="2"
            style={MORPH_STYLE}
          />
          <text x="83" y="34" textAnchor="middle" fill={step === 2 ? '#B91C1C' : '#f5e5dd'} fontSize="11" fontWeight="700">
            CONCLUSION
          </text>
          <text x="83" y="60" textAnchor="middle" fill={step === 2 ? '#991B1B' : '#FFFFFF'} fontSize="13.5" fontWeight="800">
            {step === 2 ? 'COLLAPSED ✕' : 'Fewer Cars Enter'}
          </text>
          <text x="83" y="80" textAnchor="middle" fill={step === 2 ? '#B91C1C' : '#E0F2FE'} fontSize="11.5" fontWeight="700">
            {step === 2 ? 'Choice B = Locked ✓' : 'Needs Bridge B'}
          </text>
        </g>
      </svg>
    );
  }

  // 7. CR WEAKEN: Physical 180-degree Causal Arrow Rotation!
  if (lessonId === 'vr-cr-weaken-strengthen') {
    return (
      <svg viewBox="0 0 640 195" className="morph-svg" role="img" aria-label="Reverse causation arrow flip morph">
        {/* Left Card X */}
        <g transform="translate(46, 52)">
          <rect width="176" height="92" rx="16" fill="#36201c" />
          <text x="88" y="34" textAnchor="middle" fill="#94A3B8" fontSize="11.5" fontWeight="700">FACTOR X</text>
          <text x="88" y="62" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="800">3 Cups Green Tea</text>
        </g>

        {/* Persistent Rotating Arrow in Center! */}
        <g
          style={{
            ...MORPH_STYLE,
            transform: `translate(320px, 98px) rotate(${step === 1 ? '180deg' : '0deg'})`
          }}
        >
          <line x1="-68" y1="0" x2="54" y2="0" stroke={step === 1 ? '#9c4b36' : '#EA580C'} strokeWidth="8" strokeLinecap="round" style={MORPH_STYLE} />
          <polygon points="72,0 44,-17 44,17" fill={step === 1 ? '#9c4b36' : '#EA580C'} style={MORPH_STYLE} />
        </g>
        <text x="320" y="54" textAnchor="middle" fill={step === 1 ? '#853e30' : '#C2410C'} fontSize="13" fontWeight="800">
          {step === 0 ? 'Author Claim: X causes Y' : 'Reverse Attack: Y enables X!'}
        </text>
        <text x="320" y="156" textAnchor="middle" fill="#64748B" fontSize="12" fontWeight="700">
          {step === 0 ? '(Correlation ≠ Causation)' : 'Low-stress job → more break time to brew tea'}
        </text>

        {/* Right Card Y */}
        <g transform="translate(418, 52)">
          <rect width="176" height="92" rx="16" fill="#9c4b36" />
          <text x="88" y="34" textAnchor="middle" fill="#f5e5dd" fontSize="11.5" fontWeight="700">FACTOR Y</text>
          <text x="88" y="62" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="800">35% Lower Stress</text>
        </g>
      </svg>
    );
  }

  // 8. RC MECHANICS: 3-Paragraph Map + Pivot Hinge + Choice Filter
  if (lessonId === 'vr-rc-mechanics') {
    return (
      <svg viewBox="0 0 640 205" className="morph-svg" role="img" aria-label="Reading comprehension passage map morph">
        {/* P1 Card */}
        <g style={{ ...MORPH_STYLE, transform: `translate(46px, ${step === 0 ? '42px' : '24px'}) scale(${step === 0 ? 1.04 : 0.94})` }}>
          <rect width="166" height="82" rx="14" fill="#36201c" stroke={step === 0 ? '#efaf77' : 'none'} strokeWidth="2.5" />
          <text x="83" y="32" textAnchor="middle" fill="#94A3B8" fontSize="11" fontWeight="800">PARAGRAPH 1</text>
          <text x="83" y="58" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="800">Old Theory</text>
        </g>

        {/* Pivot Hinge */}
        <g style={{ ...MORPH_STYLE, opacity: step >= 1 ? 1 : 0.25, transform: `translate(274px, ${step === 1 ? '64px' : '58px'}) scale(${step === 1 ? 1.12 : 0.95})` }}>
          <rect x="-46" y="-18" width="92" height="36" rx="18" fill="#EA580C" />
          <text y="5" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="900">HOWEVER</text>
        </g>

        {/* P2 Card (Main Point!) */}
        <g style={{ ...MORPH_STYLE, transform: `translate(338px, ${step === 1 ? '32px' : '24px'}) scale(${step === 1 ? 1.05 : 0.96})`, opacity: step >= 1 ? 1 : 0.4 }}>
          <rect width="250" height="82" rx="14" fill="#9c4b36" stroke={step === 1 ? '#36201c' : 'none'} strokeWidth="2.5" />
          <text x="125" y="32" textAnchor="middle" fill="#f5e5dd" fontSize="11" fontWeight="800">PARAGRAPH 2 (MAIN POINT)</text>
          <text x="125" y="58" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="800">20-Yr Data Challenges P1</text>
        </g>

        {/* Choice Filter Strip (slides up cleanly on step 2) */}
        <g style={{ ...MORPH_STYLE, opacity: step === 2 ? 1 : 0, transform: `translate(0px, ${step === 2 ? '0px' : '22px'})` }}>
          <g transform="translate(46, 134)" opacity="0.45">
            <rect width="166" height="44" rx="11" fill="#FEE2E2" stroke="#DC2626" strokeDasharray="4 3" />
            <text x="83" y="27" textAnchor="middle" fill="#B91C1C" fontSize="12" fontWeight="800" textDecoration="line-through">Halt all rail (Extreme)</text>
          </g>
          <g transform="translate(226, 134)" opacity="0.45">
            <rect width="166" height="44" rx="11" fill="#FEE2E2" stroke="#DC2626" strokeDasharray="4 3" />
            <text x="83" y="27" textAnchor="middle" fill="#B91C1C" fontSize="12" fontWeight="800" textDecoration="line-through">Defend old (Opposite)</text>
          </g>
          <g transform="translate(406, 128)">
            <rect width="186" height="52" rx="12" fill="#36201c" stroke="#efaf77" strokeWidth="2.2" />
            <text x="93" y="31" textAnchor="middle" fill="#efaf77" fontSize="13" fontWeight="900">Challenge w/ data ✓</text>
          </g>
        </g>
      </svg>
    );
  }

  // 9. DATA SUFFICIENCY: Persistent A B C D E Letter Tiles Drop & Center-Lock B!
  if (lessonId === 'di-data-sufficiency') {
    const letters = ['A', 'B', 'C', 'D', 'E'];
    return (
      <svg viewBox="0 0 640 205" className="morph-svg" role="img" aria-label="AD BCE elimination grid morph">
        {/* Top Statement Status Pill */}
        <g transform="translate(320, 34)">
          <rect x="-175" y="-19" width="350" height="38" rx="19" fill={step === 0 ? '#FEF3C7' : '#36201c'} stroke={step === 0 ? '#D97706' : '#efaf77'} strokeWidth="1.8" style={MORPH_STYLE} />
          <text y="5" textAnchor="middle" fill={step === 0 ? '#92400E' : '#efaf77'} fontSize="13.5" fontWeight="800">
            {step === 0
              ? '(1) x²y < 0  →  Sometimes Yes / No (Insuff)'
              : step === 1
                ? '(2) x + y = 0 ⇒ xy = −x² < 0 ALWAYS NO ✓'
                : 'Statement (2) ALONE Is Sufficient → Lock B!'}
          </text>
        </g>

        {/* Persistent A, B, C, D, E Tiles */}
        {letters.map((L, idx) => {
          const baseX = 112 + idx * 104;
          const eliminated =
            (step >= 0 && (L === 'A' || L === 'D')) || (step === 2 && (L === 'C' || L === 'E'));
          const isWinner = L === 'B' && step === 2;
          const tx = isWinner ? 320 : baseX;
          const ty = isWinner ? 126 : eliminated ? 148 : 122;
          const sc = isWinner ? 1.24 : eliminated ? 0.8 : 1;

          return (
            <g
              key={L}
              style={{
                ...MORPH_STYLE,
                opacity: eliminated ? 0.25 : 1,
                transform: `translate(${tx}px, ${ty}px) scale(${sc})`
              }}
            >
              <rect
                x="-34"
                y="-34"
                width="68"
                height="68"
                rx="16"
                fill={isWinner ? '#9c4b36' : eliminated ? '#F1F5F9' : '#36201c'}
                stroke={isWinner ? '#efaf77' : eliminated ? '#CBD5E1' : '#efaf77'}
                strokeWidth={isWinner ? 3 : 1.8}
                style={MORPH_STYLE}
              />
              <text
                y="8"
                textAnchor="middle"
                fill={eliminated ? '#94A3B8' : '#FFFFFF'}
                fontSize="26"
                fontWeight="900"
                fontFamily="monospace"
              >
                {L}
              </text>
              {eliminated && (
                <line x1="-22" y1="-22" x2="22" y2="22" stroke="#DC2626" strokeWidth="3.5" strokeLinecap="round" />
              )}
            </g>
          );
        })}
      </svg>
    );
  }

  // 10. DI MSR & TABLE ANALYSIS: Rows Physically Sort -> Budget Bar Hits $300k Cap!
  const rows = [
    { name: 'Bangkok', val: 42.0, sortPos: 4 },
    { name: 'Pattaya', val: 17.5, sortPos: 2 },
    { name: 'Chiang Mai', val: 9.2, sortPos: 0 },
    { name: 'Phuket', val: 19.5, sortPos: 3 },
    { name: 'Hat Yai', val: 15.6, sortPos: 1 }
  ];

  return (
    <svg viewBox="0 0 640 205" className="morph-svg" role="img" aria-label="Table sort and MSR cap morph">
      {/* Table Sort Scene (Step 0) */}
      <g style={{ ...MORPH_STYLE, opacity: step === 0 ? 1 : 0, transform: `translate(${step === 0 ? '0px' : '-40px'}, 0px)` }}>
        {rows.map((r) => {
          const y = 22 + r.sortPos * 35;
          const isMedian = r.sortPos === 2;
          return (
            <g key={r.name} style={{ ...MORPH_STYLE, transform: `translate(64px, ${y}px)` }}>
              <rect
                width="512"
                height="29"
                rx="8"
                fill={isMedian ? '#9c4b36' : '#F8FAFC'}
                stroke={isMedian ? '#36201c' : '#E2E8F0'}
                strokeWidth={isMedian ? 2 : 1}
              />
              <text x="16" y="19" fill={isMedian ? '#FFFFFF' : '#334155'} fontSize="12.5" fontWeight="800">
                Row {r.sortPos + 1}: {r.name}
              </text>
              <text x="496" y="19" textAnchor="end" fill={isMedian ? '#f5e5dd' : '#36201c'} fontSize="12.5" fontWeight="800" fontFamily="monospace">
                {r.val.toFixed(1)} {isMedian ? '← MEDIAN ✓' : ''}
              </text>
            </g>
          );
        })}
      </g>

      {/* MSR Cap Clamp Scene (Step 1) */}
      <g style={{ ...MORPH_STYLE, opacity: step === 1 ? 1 : 0, transform: `translate(0px, ${step === 1 ? '0px' : '24px'})` }}>
        {/* Ghost Raw Bar $320k */}
        <rect x="240" y="28" width="160" height="150" rx="12" fill="rgba(220,38,38,0.12)" stroke="#DC2626" strokeWidth="2" strokeDasharray="6 4" />
        <text x="320" y="48" textAnchor="middle" fill="#DC2626" fontSize="12.5" fontWeight="800" textDecoration="line-through">
          Raw: $320,000
        </text>

        {/* Clamped Actual Bar $300k */}
        <rect x="240" y="64" width="160" height="114" rx="12" fill="#9c4b36" />
        <text x="320" y="128" textAnchor="middle" fill="#FFFFFF" fontSize="17" fontWeight="900" fontFamily="monospace">
          $300,000 ✓
        </text>

        {/* Coral CAP Ceiling Beam */}
        <line x1="110" y1="64" x2="530" y2="64" stroke="#EA580C" strokeWidth="5" strokeLinecap="round" />
        <rect x="424" y="42" width="140" height="26" rx="13" fill="#EA580C" />
        <text x="494" y="59" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="800">
          TAB 1 CAP: $300k
        </text>
      </g>
    </svg>
  );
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
    }, 2800);
    return () => window.clearInterval(t);
  }, [playing, spec.frames.length]);

  const frame = spec.frames[frameIdx] ?? spec.frames[0];

  return (
    <div className="trick-anim-box shadow-plush">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
        <div>
          <span className="eyebrow" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            <Zap size={12} /> {isThai ? 'แอนิเมชันสาธิตทางลัดแบบต่อเนื่อง' : 'Continuous Visual Morph Walkthrough'}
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
            <span>{playing ? (isThai ? 'หยุดชั่วคราว' : 'Pause') : (isThai ? 'เล่นแอนิเมชัน' : 'Play Morph')}</span>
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

      {/* Persistent Continuous Morph Stage (NEVER unmounts between steps!) */}
      <div className="trick-frame-stage" style={{ animation: 'none' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <strong style={{ fontSize: 15, color: 'var(--ink)' }}>
            {isThai ? frame.stepTitleTh : frame.stepTitleEn}
          </strong>
          <span className="badge badge-teal" style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            <Zap size={11} /> {frame.badge}
          </span>
        </div>

        {/* Continuous Object-Morphing Canvas */}
        <div
          style={{
            borderRadius: 14,
            background: 'linear-gradient(180deg, var(--surface-2) 0%, var(--surface) 100%)',
            border: '1px solid var(--border)',
            padding: '10px 8px',
            overflow: 'hidden'
          }}
        >
          <MorphVisualStage lessonId={lessonId} step={frameIdx} isThai={isThai} />
        </div>

        <p style={{ fontSize: 14, color: 'var(--ink-2)', lineHeight: 1.6 }}>
          {isThai ? frame.captionTh : frame.captionEn}
        </p>

        <div className="mono" style={{ padding: '9px 13px', borderRadius: 10, background: 'var(--navy)', color: '#efaf77', fontSize: 13, fontWeight: 700 }}>
          {isThai ? frame.formulaStripTh : frame.formulaStripEn}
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
