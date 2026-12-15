import type { Flashcard } from '../types/gmat';

export const FLASHCARDS: Flashcard[] = [
  {
    id: 'fc-1',
    section: 'QR',
    tag: 'Number Properties',
    front: {
      en: 'What is the relationship between GCD(a,b), LCM(a,b), and the product a × b?',
      th: 'ความสัมพันธ์ระหว่าง ห.ร.ม.(a,b), ค.ร.น.(a,b) และผลคูณ a × b คืออะไร?'
    },
    back: {
      en: 'For any two positive integers a and b: a × b = GCD(a,b) × LCM(a,b).',
      th: 'สำหรับจำนวนเต็มบวก a และ b ใด ๆ: a × b = ห.ร.ม.(a,b) × ค.ร.น.(a,b) เสมอ'
    },
    shortcut: {
      en: 'Also remember: the product of n consecutive integers is ALWAYS divisible by n!',
      th: 'จำคู่กัน: ผลคูณจำนวนเต็มเรียงติดกัน n ตัว หารด้วย n! ลงตัวเสมอ'
    }
  },
  {
    id: 'fc-2',
    section: 'QR',
    tag: 'Algebra Trap',
    front: {
      en: 'What does √(x²) equal? And what does x² < x imply about x?',
      th: '√(x²) มีค่าเท่ากับเท่าไร? และถ้า x² < x แปลว่า x อยู่ช่วงไหน?'
    },
    back: {
      en: '√(x²) = |x| (NOT x). And x² < x implies 0 < x < 1 (a positive proper fraction).',
      th: '√(x²) = |x| (ไม่ใช่ x เฉย ๆ) และ x² < x แปลว่า 0 < x < 1 (เศษส่วนแท้ที่เป็นบวก)'
    },
    shortcut: {
      en: 'Always test x = -2 and x = 1/2 on inequality & DS problems.',
      th: 'ลองแทนค่า x = -2 และ x = 1/2 เสมอเวลาเจอโจทย์อสมการหรือ DS'
    }
  },
  {
    id: 'fc-3',
    section: 'QR',
    tag: 'Rates & Work',
    front: {
      en: 'What is the fast formula for Round-Trip Average Speed at speeds v1 and v2?',
      th: 'สูตรลัดหาความเร็วเฉลี่ยไป-กลับ (ระยะทางเท่ากัน) ด้วยความเร็ว v1 และ v2 คืออะไร?'
    },
    back: {
      en: 'Average Speed = (2 · v1 · v2) / (v1 + v2). It is ALWAYS strictly less than (v1 + v2)/2 when v1 ≠ v2.',
      th: 'ความเร็วเฉลี่ย = (2 · v1 · v2) / (v1 + v2) ซึ่งจะน้อยกว่าค่าเฉลี่ยธรรมดา (v1 + v2)/2 เสมอ'
    },
    shortcut: {
      en: 'Eliminate the simple average and anything larger immediately!',
      th: 'ตัดช้อยส์ที่เท่ากับ (v1+v2)/2 หรือมากกว่านั้นทิ้งได้ทันที!'
    }
  },
  {
    id: 'fc-4',
    section: 'QR',
    tag: 'Probability',
    front: {
      en: 'When a GMAT problem asks for the probability of "at least one", what is the fastest method?',
      th: 'เมื่อโจทย์ถามความน่าจะเป็นของ "อย่างน้อย 1" (at least one) วิธีไหนเร็วที่สุด?'
    },
    back: {
      en: 'Use the Complement Rule: P(at least one) = 1 − P(none).',
      th: 'ใช้กฎส่วนเติมเต็ม: P(อย่างน้อย 1) = 1 − P(ไม่เกิดเลย)'
    },
    shortcut: {
      en: 'Saves 60–90 seconds on 700+ multi-trial probability questions.',
      th: 'ประหยัดเวลาได้ 1 นาทีเต็มในโจทย์ความน่าจะเป็นระดับ 700+'
    }
  },
  {
    id: 'fc-5',
    section: 'VR',
    tag: 'CR Assumption',
    front: {
      en: 'How do you verify a Necessary Assumption with 100% certainty?',
      th: 'จะตรวจสอบคำตอบข้อ Necessary Assumption ให้มั่นใจ 100% ได้อย่างไร?'
    },
    back: {
      en: 'Apply the Negation Test: negate the choice. If the conclusion completely collapses, it is a Necessary Assumption.',
      th: 'ใช้ Negation Test: ใส่คำว่า "ไม่" หน้าตัวเลือก ถ้าข้อสรุปพังทลายทันที ข้อนั้นคือคำตอบที่ถูกต้อง'
    },
    shortcut: {
      en: 'Be careful: negate "some" as "none", and negate "all" as "not all".',
      th: 'ระวังการปฏิเสธ: ปฏิเสธของ "some" คือ "none" และปฏิเสธของ "all" คือ "not all"'
    }
  },
  {
    id: 'fc-6',
    section: 'VR',
    tag: 'CR Evaluate',
    front: {
      en: 'What is the Variance Test for CR Evaluate questions?',
      th: 'เทคนิค Variance Test สำหรับข้อถาม Evaluate ใน Critical Reasoning คืออะไร?'
    },
    back: {
      en: 'Test two opposite answers (e.g., Yes vs. No) to the choice. One answer must clearly strengthen the argument while the other weakens it.',
      th: 'ลองตอบคำถามในตัวเลือก 2 ฝั่งตรงข้าม (เช่น ใช่ vs ไม่ใช่) คำตอบหนึ่งต้องหนุนข้อสรุป และอีกคำตอบต้องหักล้างข้อสรุป'
    },
    shortcut: {
      en: 'If both answers leave the conclusion unchanged, eliminate immediately.',
      th: 'ถ้าตอบแบบไหนข้อสรุปก็เหมือนเดิม ตัดทิ้งได้ทันที'
    }
  },
  {
    id: 'fc-7',
    section: 'DI',
    tag: 'Data Sufficiency',
    front: {
      en: 'On a Yes/No Data Sufficiency question, is "Definitely NO" sufficient or insufficient?',
      th: 'ในโจทย์ Data Sufficiency แบบ Yes/No คำตอบที่ยืนยันว่า "ไม่แน่นอน (Definitely NO)" ถือว่าเพียงพอหรือไม่?'
    },
    back: {
      en: 'SUFFICIENT! Both "Always YES" and "Always NO" uniquely answer the question. Only "Maybe Yes / Maybe No" is insufficient.',
      th: 'เพียงพอ (SUFFICIENT)! ทั้ง "ใช่เสมอ" และ "ไม่ใช่เสมอ" ถือว่าให้คำตอบชัดเจน จะไม่พอเฉพาะกรณีที่เป็นได้ทั้งสองอย่าง'
    },
    shortcut: {
      en: 'Never confuse "No" with "Insufficient" — this is a top 655+ DI trap.',
      th: 'ห้ามสับสนระหว่างคำว่า "No" กับ "ไม่เพียงพอ" เด็ดขาด!'
    }
  },
  {
    id: 'fc-8',
    section: 'DI',
    tag: 'Table & Graphics',
    front: {
      en: 'How do you find the Median of N rows in a GMAT Table Analysis question in 5 seconds?',
      th: 'จะหามัธยฐาน (Median) ของข้อมูล N แถวในโจทย์ Table Analysis ให้เสร็จใน 5 วินาทีได้อย่างไร?'
    },
    back: {
      en: 'Click the column header to sort ascending, then read row (N+1)/2 (or average of N/2 and N/2 + 1 if N is even).',
      th: 'กดหัวคอลัมน์เพื่อเรียงลำดับจากน้อยไปมาก แล้วดูแถวที่ (N+1)/2 (ถ้า N เป็นเลขคู่ให้เฉลี่ยสองแถวกลาง)'
    },
    shortcut: {
      en: 'Always verify units (thousands, millions, %) before answering Graphics Interpretation!',
      th: 'เช็กหน่วยบนแกนกราฟ (พัน/ล้าน/%) ทุกครั้งก่อนตอบ Graphics Interpretation!'
    }
  }
];
