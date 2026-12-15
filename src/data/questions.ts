import type { Question } from '../types/gmat';

export const DS_STANDARD_CHOICES = [
  'Statement (1) ALONE is sufficient, but statement (2) alone is not sufficient.',
  'Statement (2) ALONE is sufficient, but statement (1) alone is not sufficient.',
  'BOTH statements TOGETHER are sufficient, but NEITHER statement ALONE is sufficient.',
  'EACH statement ALONE is sufficient.',
  'Statements (1) and (2) TOGETHER are NOT sufficient.'
];

export const CURATED_QUESTIONS: Question[] = [
  // ===================== QUANTITATIVE REASONING (PS) =====================
  {
    id: 'qr-ps-01',
    section: 'QR',
    format: 'PS',
    subtopicId: 'qr-number-properties',
    subtopicName: 'Number Properties',
    difficultyBand: '605-655',
    difficultyRating: 635,
    stem: 'If n is a positive integer such that n² is divisible by 72, what is the largest positive integer that MUST divide n?',
    stemThHint: 'ถ้า n เป็นจำนวนเต็มบวกที่ n² หารด้วย 72 ลงตัว จำนวนเต็มบวกที่มากที่สุดซึ่งต้องหาร n ลงตัวเสมอคือเท่าไร?',
    choices: ['6', '12', '18', '24', '36'],
    correctIndex: 1,
    explanationFormal: {
      en: 'Prime factorize 72 = 2³ × 3². Since n² is a perfect square and divisible by 2³ × 3², all prime exponents in n² must be even, so n² is at least divisible by 2⁴ × 3². Taking the square root, n must be divisible by 2² × 3¹ = 12.',
      th: 'แยกตัวประกอบเฉพาะ 72 = 2³ × 3² เนื่องจาก n² เป็นกำลังสองสมบูรณ์ เลขชี้กำลังของทุกตัวประกอบเฉพาะใน n² ต้องเป็นเลขคู่ ดังนั้น n² ต้องหารด้วย 2⁴ × 3² ลงตัว ถอดรากที่สองได้ว่า n ต้องหารด้วย 2² × 3¹ = 12 ลงตัวเสมอ'
    },
    explanationShortcut: {
      en: 'Round odd exponents in 72 = 2³·3² up to even → 2⁴·3² → halve exponents → 2²·3¹ = 12.',
      th: 'ทางลัด: ปัดเลขชี้กำลังคี่ของ 72 = 2³·3² ขึ้นเป็นคู่ได้ 2⁴·3² แล้วหารเลขชี้กำลังด้วย 2 ได้ 2²·3¹ = 12 ทันที'
    },
    steps: [
      { title: { en: 'Prime factorize 72', th: 'แยกตัวประกอบเฉพาะของ 72' }, body: { en: '72 = 8 × 9 = 2³ × 3².', th: '72 = 8 × 9 = 2³ × 3²' } },
      { title: { en: 'Force even exponents for n²', th: 'ปรับเลขชี้กำลังให้เป็นคู่สำหรับ n²' }, body: { en: 'n² needs at least 2⁴ × 3².', th: 'n² ต้องมีอย่างน้อย 2⁴ × 3²' } },
      { title: { en: 'Take the square root', th: 'ถอดรากที่สองเพื่อหา n' }, body: { en: '√(2⁴ × 3²) = 2² × 3 = 12.', th: '√(2⁴ × 3²) = 2² × 3 = 12 ตอบ B' } }
    ],
    trapNote: {
      en: 'Trap: Picking 36 (half of 72) or 6 (forgetting 2²). Test n = 12: 12² = 144 = 2 × 72 works, eliminating 18, 24, and 36 immediately!',
      th: 'กับดัก: หลายคนเผลอตอบ 36 หรือ 6 ลองเช็ก n = 12 จะได้ 144 ซึ่งหาร 72 ลงตัว จึงตัด 18, 24, 36 ทิ้งได้ทันที!'
    },
    targetTimeSec: 120
  },
  {
    id: 'qr-ps-02',
    section: 'QR',
    format: 'PS',
    subtopicId: 'qr-ratios-percents',
    subtopicName: 'Ratios & Percents',
    difficultyBand: '655-705+',
    difficultyRating: 695,
    stem: 'A boutique roastery blends Arabica beans costing $18/kg with Robusta beans costing $10/kg. If the final 40 kg blend is sold at $18.20/kg for a 30% profit on cost, how many kilograms of Arabica beans are in the blend?',
    stemThHint: 'ผสมเมล็ด Arabica ($18/กก.) กับ Robusta ($10/กก.) รวม 40 กก. ขาย $18.20/กก. ได้กำไร 30% จากต้นทุน ถามว่าใช้ Arabica กี่กก.?',
    choices: ['15', '18', '20', '24', '25'],
    correctIndex: 2,
    explanationFormal: {
      en: 'First find cost per kg: 1.30 × Cost = 18.20 → Cost = 18.20 / 1.30 = $14/kg. Since $14 is the exact midpoint between $10 and $18, the blend must be 50% Arabica and 50% Robusta → 20 kg of Arabica.',
      th: 'หาต้นทุนต่อ กก. ก่อน: 1.30 × ต้นทุน = 18.20 → ต้นทุน = 18.20 / 1.30 = $14/กก. ซึ่ง $14 อยู่กึ่งกลางพอดีระหว่าง $10 กับ $18 ดังนั้นต้องผสมอย่างละครึ่ง = 20 กก.'
    },
    explanationShortcut: {
      en: '18.2 / 1.3 = 14. Since 14 is halfway between 10 and 18, ratio is 1:1 → half of 40 = 20 kg!',
      th: 'ทางลัดคานงัด: ต้นทุน = 18.2 / 1.3 = 14 อยู่ตรงกลางระหว่าง 10 กับ 18 พอดี อัตราส่วน 1:1 → ครึ่งของ 40 คือ 20 กก.!'
    },
    steps: [
      { title: { en: 'Remove the 30% markup', th: 'หักกำไร 30% เพื่อหาต้นทุนจริง' }, body: { en: 'Cost = 18.20 ÷ 1.3 = $14/kg.', th: 'ต้นทุนเฉลี่ย = 18.20 ÷ 1.3 = $14/กก.' } },
      { title: { en: 'Apply Teeter-Totter distances', th: 'เทียบระยะห่างจากค่าเฉลี่ย $14' }, body: { en: '18 - 14 = 4 and 14 - 10 = 4 → equal 1:1 ratio.', th: '18 - 14 = 4 และ 14 - 10 = 4 → อัตราส่วน 1:1 เท่ากัน' } },
      { title: { en: 'Compute Arabica weight', th: 'คำนวณน้ำหนัก Arabica' }, body: { en: '50% of 40 kg = 20 kg.', th: 'ครึ่งหนึ่งของ 40 กก. = 20 กก. ตอบ C' } }
    ],
    trapNote: {
      en: 'Trap: Never compute 30% of $18.20! Profit is 30% of COST, so divide by 1.30, do not multiply by 0.70.',
      th: 'กับดักที่พบบ่อย: ห้ามเอา $18.20 × 0.70 เด็ดขาด! กำไร 30% คิดจากต้นทุน ต้องหารด้วย 1.30'
    },
    targetTimeSec: 125
  },
  {
    id: 'qr-ps-03',
    section: 'QR',
    format: 'PS',
    subtopicId: 'qr-rates-work',
    subtopicName: 'Rates & Work',
    difficultyBand: '555-605',
    difficultyRating: 585,
    stem: 'A courier drives from Bangkok to Chonburi at a constant speed of 60 km/hr and returns along the exact same route at a constant speed of 90 km/hr. What is the courier’s average speed for the entire round trip, in km/hr?',
    stemThHint: 'ขับไปที่ 60 กม./ชม. และขับกลับเส้นทางเดิมที่ 90 กม./ชม. ความเร็วเฉลี่ยตลอดการเดินทางไป-กลับคือเท่าไร?',
    choices: ['70', '72', '75', '76', '78'],
    correctIndex: 1,
    explanationFormal: {
      en: 'Pick a smart one-way distance divisible by 60 and 90, say 180 km. Time out = 180/60 = 3 hrs. Time back = 180/90 = 2 hrs. Total distance = 360 km; Total time = 5 hrs. Average speed = 360 / 5 = 72 km/hr.',
      th: 'สมมติระยะทางขาเดียว 180 กม. (ค.ร.น. ของ 60 และ 90) ขาไปใช้ 180/60 = 3 ชม. ขากลับใช้ 180/90 = 2 ชม. ระยะทางรวม 360 กม. / เวลารวม 5 ชม. = 72 กม./ชม.'
    },
    explanationShortcut: {
      en: 'Harmonic mean: (2 × 60 × 90) / (60 + 90) = 10,800 / 150 = 72 km/hr.',
      th: 'สูตรลัดไป-กลับ: (2 × 60 × 90) / (60 + 90) = 10,800 / 150 = 72 กม./ชม.'
    },
    steps: [
      { title: { en: 'Eliminate the simple average', th: 'ตัดค่าเฉลี่ยธรรมดาทิ้งก่อน' }, body: { en: '(60+90)/2 = 75 is ALWAYS too high for equal-distance round trips.', th: '75 สูงเกินจริงเสมอเพราะใช้เวลานานกว่าในขาที่ขับช้า' } },
      { title: { en: 'Apply 2·v1·v2 / (v1+v2)', th: 'แทนสูตรลัด 2·v1·v2 / (v1+v2)' }, body: { en: '(2 × 60 × 90) / 150 = 72 km/hr.', th: '(2 × 60 × 90) / 150 = 72 กม./ชม. ตอบ B' } }
    ],
    trapNote: {
      en: 'Classic trap: Choice C (75) is the arithmetic average. Because more time is spent at the slower speed, the true average is always pulled toward the slower speed.',
      th: 'กับดักคลาสสิก: ข้อ C (75) คือค่าเฉลี่ยธรรมดาซึ่งผิดเสมอ เพราะรถใช้เวลาอยู่บนถนนนานกว่าในขาที่วิ่งช้า'
    },
    targetTimeSec: 105
  },
  {
    id: 'qr-ps-04',
    section: 'QR',
    format: 'PS',
    subtopicId: 'qr-combinatorics-prob',
    subtopicName: 'Combinatorics & Probability',
    difficultyBand: '655-705+',
    difficultyRating: 715,
    stem: 'A startup interview panel selects 3 finalists from a pool of 4 engineers and 5 product managers. What is the probability that the selected group of 3 includes AT LEAST ONE engineer?',
    stemThHint: 'เลือกผู้เข้ารอบ 3 คนจากวิศวกร 4 คน และ PM 5 คน โอกาสที่จะได้วิศวกรอย่างน้อย 1 คนคือเท่าไร?',
    choices: ['5/42', '10/21', '37/42', '11/12', '83/84'],
    correctIndex: 2,
    explanationFormal: {
      en: 'Total ways to choose 3 from 9 people = 9C3 = (9×8×7)/(3×2×1) = 84. Ways to choose ZERO engineers (all 3 PMs) = 5C3 = 10. P(no engineers) = 10/84 = 5/42. Therefore P(at least 1 engineer) = 1 - 5/42 = 37/42.',
      th: 'วิธีเลือก 3 จาก 9 คนทั้งหมด = 9C3 = 84 วิธี เลือกไม่ได้วิศวกรเลย (ได้ PM ล้วน 3 คน) = 5C3 = 10 วิธี ดังนั้น P(อย่างน้อย 1 วิศวกร) = 1 - 10/84 = 1 - 5/42 = 37/42'
    },
    explanationShortcut: {
      en: '1 - (5/9 × 4/8 × 3/7) = 1 - 5/42 = 37/42 in 20 seconds!',
      th: 'ทางลัด: 1 - (5/9 × 4/8 × 3/7) = 1 - 5/42 = 37/42 เสร็จใน 20 วินาที!'
    },
    steps: [
      { title: { en: 'Flip to Complement', th: 'ใช้กฎส่วนเติมเต็ม (1 - ไม่เกิดเลย)' }, body: { en: 'P(at least 1 Eng) = 1 - P(all 3 PMs).', th: 'P(อย่างน้อย 1 วิศวกร) = 1 - P(ได้ PM ทั้ง 3 คน)' } },
      { title: { en: 'Compute P(all 3 PMs)', th: 'หาโอกาสได้ PM ล้วน 3 คน' }, body: { en: '(5/9) × (4/8) × (3/7) = 60/504 = 5/42.', th: '(5/9) × (4/8) × (3/7) = 5/42' } },
      { title: { en: 'Subtract from 1', th: 'นำ 1 มาลบออก' }, body: { en: '1 - 5/42 = 37/42.', th: '1 - 5/42 = 37/42 ตอบ C' } }
    ],
    trapNote: {
      en: 'Trap: Choice A (5/42) is the complement probability P(no engineers) — never forget the final "1 - ..." step!',
      th: 'กับดัก: ข้อ A (5/42) คือโอกาสที่ไม่ได้วิศวกรเลย อย่าลืมขั้นตอนสุดท้ายคือเอา 1 ลบออก!'
    },
    targetTimeSec: 130
  },

  // ===================== VERBAL REASONING (CR & RC) =====================
  {
    id: 'vr-cr-01',
    section: 'VR',
    format: 'CR',
    subtopicId: 'vr-cr-core',
    subtopicName: 'CR: Necessary Assumption',
    difficultyBand: '655-705+',
    difficultyRating: 685,
    stem: 'To curb urban traffic congestion, Metro City plans to double downtown parking fees next month. City planners argue that because commuters strongly prefer avoiding higher daily expenses, this fee hike will significantly reduce the number of private cars entering downtown during peak hours.\n\nWhich of the following is an assumption on which the planners’ argument depends?',
    stemThHint: 'เมืองจะขึ้นค่าจอดรถในเมือง 2 เท่า โดยคาดว่าจะช่วยลดจำนวนรถส่วนตัวเข้าเมืองช่วงเร่งด่วน ข้อใดคือสมมติฐานที่จำเป็นของข้อสรุปนี้?',
    choices: [
      'Public transit ridership in Metro City has grown over the past five years.',
      'Most downtown commuters will not simply switch to ride-hailing cars or drop-off services that still enter downtown during peak hours.',
      'Doubling parking fees will generate sufficient revenue to fund new subway lines.',
      'Parking garage operators support the city’s congestion reduction plan.',
      'Commuters outside Metro City spend less on fuel than downtown commuters do.'
    ],
    correctIndex: 1,
    explanationFormal: {
      en: 'The planners assume that avoiding downtown parking fees equates to fewer private cars entering downtown. If commuters avoid parking fees by taking ride-hailing cars or being dropped off, cars still enter downtown and congestion does not fall. Negating B destroys the conclusion.',
      th: 'นักวางแผนสมมติว่าการหนีค่าจอดรถจะทำให้จำนวนรถเข้าเมืองลดลง แต่ถ้าคนเปลี่ยนไปเรียกรถรับส่ง (ride-hailing) หรือให้คนมาส่งแทน จำนวนรถที่วิ่งเข้าเมืองก็ยังไม่ลดลง เมื่อใช้ Negation Test ปฏิเสธข้อ B ข้อสรุปจะพังทลายทันที'
    },
    explanationShortcut: {
      en: 'Negation Test on B: "Most commuters WILL switch to ride-hailing/drop-offs entering downtown" → kills the conclusion! B is locked.',
      th: 'ทางลัด Negation Test: ลองปฏิเสธข้อ B ว่า "คนส่วนใหญ่จะเปลี่ยนไปเรียกรถรับส่งเข้าเมืองแทน" → ข้อสรุปพังทันที ตอบ B!'
    },
    steps: [
      { title: { en: 'Identify Conclusion', th: 'จับข้อสรุปหลัก' }, body: { en: 'Doubling parking fees → significantly fewer cars entering downtown.', th: 'ขึ้นค่าจอดรถ 2 เท่า → รถเข้าเมืองช่วงเร่งด่วนจะลดลงมาก' } },
      { title: { en: 'Spot the Logical Gap', th: 'หาช่องว่างตรรกะ' }, body: { en: 'Avoiding PARKING does not automatically mean avoiding ENTERING downtown by car.', th: 'การไม่จอดรถ ไม่ได้แปลว่าไม่มีรถวิ่งเข้าเมือง (เช่น เรียกรถมารับส่ง)' } },
      { title: { en: 'Verify with Negation Test', th: 'เช็กด้วย Negation Test' }, body: { en: 'Negating B ruins the plan’s goal; A, C, D, E are out of scope.', th: 'ปฏิเสธข้อ B แล้วแผนพังทันที ส่วน A, C, D, E นอกขอบเขต' } }
    ],
    trapNote: {
      en: 'Trap: Choice C sounds plausible in real life, but subway funding is irrelevant to whether next month’s fee hike reduces cars.',
      th: 'กับดัก: ข้อ C ฟังดูสมเหตุสมผลในชีวิตจริง แต่ไม่เกี่ยวกับข้อสรุปที่ว่ารถเข้าเมืองเดือนหน้าจะลดลงหรือไม่'
    },
    targetTimeSec: 115
  },
  {
    id: 'vr-cr-02',
    section: 'VR',
    format: 'CR',
    subtopicId: 'vr-cr-weaken-strengthen',
    subtopicName: 'CR: Weaken',
    difficultyBand: '655-705+',
    difficultyRating: 705,
    stem: 'A clinical survey found that professionals who drink at least three cups of green tea daily report 35% lower stress scores than peers who drink none. Based on this finding, a wellness brand claims that consuming three cups of green tea per day directly reduces workplace stress.\n\nWhich of the following, if true, most seriously WEAKENS the wellness brand’s claim?',
    stemThHint: 'ผลสำรวจพบว่าคนดื่มชาเขียววันละ 3 แก้วมีความเครียดต่ำกว่า 35% แบรนด์จึงสรุปว่าชาเขียวช่วยลดความเครียดโดยตรง ข้อใดหักล้างได้ดีที่สุด?',
    choices: [
      'Green tea contains slightly less caffeine per cup than brewed black coffee.',
      'Professionals in lower-stress roles have significantly more uninterrupted break time during the workday to brew and drink tea.',
      'Some participants in the survey drank herbal tea in addition to green tea.',
      'The wellness brand sells both green tea and dietary supplements.',
      'Workplace stress scores tend to fluctuate seasonally across industries.'
    ],
    correctIndex: 1,
    explanationFormal: {
      en: 'The brand argues X (green tea) causes Y (lower stress). Choice B introduces Reverse Causation: Y (lower-stress jobs with more break time) causes X (drinking 3 cups of tea). This directly attacks the causal claim.',
      th: 'แบรนด์สรุปว่า X (ดื่มชาเขียว) ทำให้เกิด Y (เครียดน้อยลง) แต่ข้อ B แสดง "เหตุผลย้อนกลับ" (Reverse Causation) ว่าคนทำงานที่เครียดน้อยอยู่แล้วต่างหากที่มีเวลาพักชงชาดื่มได้วันละ 3 แก้ว จึงหักล้างข้อสรุปได้ตรงจุดที่สุด'
    },
    explanationShortcut: {
      en: 'Causal claim X → Y is best weakened by Reverse Causation (Y → X) or a Third-Factor Confounder. Choice B is classic Reverse Causation.',
      th: 'ทางลัดโจทย์เหตุ-ผล (X → Y): วิธีหักล้างที่แรงที่สุดคือ Reverse Causation (Y → X) ซึ่งตรงกับข้อ B พอดี!'
    },
    steps: [
      { title: { en: 'Map Causal Claim', th: 'จับความสัมพันธ์เหตุ-ผล' }, body: { en: 'Claim: Drinking 3 cups green tea (X) → Lower stress (Y).', th: 'ข้อสรุป: ดื่มชาเขียว 3 แก้ว (X) → ลดความเครียด (Y)' } },
      { title: { en: 'Attack with Reverse Causation', th: 'หักล้างด้วยเหตุผลย้อนกลับ' }, body: { en: 'Choice B shows lower-stress jobs allow more time to drink tea (Y → X).', th: 'ข้อ B ชี้ว่างานที่เครียดน้อยมีเวลาพักดื่มชามากกว่า (Y → X) ตอบ B' } }
    ],
    trapNote: {
      en: 'Trap: Choice D attacks the brand’s motive (ad hominem), which NEVER weakens the logical validity of a claim on the GMAT.',
      th: 'กับดัก: ข้อ D โจมตีแรงจูงใจของแบรนด์ (ขายของเอง) ซึ่งใน GMAT ถือว่าไม่ช่วยหักล้างตรรกะของหลักฐานครับ'
    },
    targetTimeSec: 115
  },
  {
    id: 'vr-rc-01',
    section: 'VR',
    format: 'RC',
    subtopicId: 'vr-rc-mechanics',
    subtopicName: 'RC: Primary Purpose & Inference',
    difficultyBand: '605-655',
    difficultyRating: 645,
    passage: 'For decades, urban economists assumed that high-speed rail (HSR) networks uniformly decentralized economic activity, allowing secondary cities to capture corporate headquarters from congested megacities. Early regional models predicted that lower travel times would reduce the penalty of locating outside a capital city.\n\nHowever, longitudinal firm-level data from Europe and East Asia over the past twenty years reveals a striking asymmetry known as the "straw effect." While secondary cities within 90 minutes of a megacity gained residential commuters and service-sector tourism, high-value knowledge industries—such as investment banking and specialized legal services—actually concentrated even further inside the core megacity. Because executives could now visit regional clients and return the same evening, firms no longer needed full satellite branches in secondary towns.\n\nConsequently, policy analysts now caution that HSR alone cannot rebalance regional GDP without complementary local investments in specialized universities, digital infrastructure, and tax incentives tailored to anchor high-productivity employers.',
    stem: 'Which of the following best describes the primary purpose of the passage?',
    stemThHint: 'จุดประสงค์หลักของบทความนี้คือข้อใด? (สังเกตโครงสร้าง: P1 สมมติฐานเดิม → P2 However หลักฐานใหม่ → P3 Consequently ข้อเสนอแนะ)',
    choices: [
      'To argue that governments should halt construction of high-speed rail networks in favor of digital infrastructure.',
      'To challenge a traditional assumption about the economic impact of high-speed rail using empirical evidence and note its policy implications.',
      'To prove that East Asian high-speed rail systems outperform European networks in promoting regional tourism.',
      'To explain why investment banks prefer locating near specialized universities rather than capital cities.',
      'To defend early urban economic models against recent criticisms from regional policy analysts.'
    ],
    correctIndex: 1,
    explanationFormal: {
      en: 'Paragraph 1 states the traditional assumption (uniform decentralization). Paragraph 2 pivots with "However" to present 20-year empirical data contradicting it (the straw effect). Paragraph 3 ("Consequently") draws policy implications. Choice B captures all three paragraphs accurately with a measured tone.',
      th: 'ย่อหน้า 1 กล่าวถึงสมมติฐานเดิม ย่อหน้า 2 พลิกด้วยคำว่า "However" เพื่อแสดงหลักฐานจริง 20 ปีที่แย้งสมมติฐานเดิม และย่อหน้า 3 สรุปนัยเชิงนโยบาย ข้อ B ครอบคลุมครบทั้ง 3 ย่อหน้าด้วยน้ำเสียงที่เป็นกลางถูกต้อง'
    },
    explanationShortcut: {
      en: 'Eliminate extreme verbs ("halt" in A, "prove" in C) and opposite verbs ("defend" in E). Only B matches P1→P2→P3.',
      th: 'ทางลัด: ตัดคำสุดโต่ง/ผิดทิศทาง (A: halt, C: prove, E: defend) เหลือข้อ B ที่ตรงโครงสร้างทั้ง 3 ย่อหน้าเป๊ะ!'
    },
    steps: [
      { title: { en: 'Map Paragraph Roles', th: 'สรุปโครงสร้าง 3 ย่อหน้า' }, body: { en: 'P1: Old assumption; P2: Empirical contradiction (straw effect); P3: Policy caution.', th: 'P1: ความเชื่อเดิม | P2: หลักฐานใหม่ที่แย้ง | P3: ข้อควรระวังเชิงนโยบาย' } },
      { title: { en: 'Match Action Verb & Scope', th: 'เช็กกริยาและขอบเขต' }, body: { en: '"Challenge... using empirical evidence and note policy implications" matches 100%.', th: 'ข้อ B ตรงทั้งกริยา "challenge" และครอบคลุมครบทุกย่อหน้า' } }
    ],
    trapNote: {
      en: 'Trap: Choice A is too extreme—the author says HSR "alone" is insufficient, NOT that HSR construction should be halted.',
      th: 'กับดัก: ข้อ A สุดโต่งเกินไป ผู้เขียนบอกว่า HSR "อย่างเดียว" ไม่พอ ไม่ได้บอกว่าให้หยุดสร้าง!'
    },
    targetTimeSec: 135
  },

  // ===================== DATA INSIGHTS (DS, TA, GI, MSR, TPA) =====================
  {
    id: 'di-ds-01',
    section: 'DI',
    format: 'DS',
    subtopicId: 'di-data-sufficiency',
    subtopicName: 'Data Sufficiency',
    difficultyBand: '655-705+',
    difficultyRating: 685,
    stem: 'If x and y are nonzero integers, is x · y > 0?',
    stemThHint: 'ถ้า x และ y เป็นจำนวนเต็มที่ไม่ใช่ศูนย์ ถามว่า x · y > 0 หรือไม่? (อย่าลืม: "ไม่เสมอไป" ถือว่าเพียงพอ!)',
    statements: [
      'x² · y < 0',
      'x + y = 0'
    ],
    choices: DS_STANDARD_CHOICES,
    correctIndex: 1,
    explanationFormal: {
      en: '(1) Since x² > 0 always, x²y < 0 implies y < 0, but gives NO information about the sign of x. So xy could be positive (x<0) or negative (x>0) → Insufficient. (2) x + y = 0 means y = -x. Since x ≠ 0, x and y have opposite signs, so xy = -x² < 0 ALWAYS (Definite NO) → Sufficient! Answer: B.',
      th: '(1) เนื่องจาก x² > 0 เสมอ จึงรู้แค่ว่า y < 0 แต่ไม่รู้เครื่องหมายของ x ดังนั้น xy เป็นได้ทั้งบวกและลบ → ไม่พอ (2) x + y = 0 แปลว่า y = -x (เครื่องหมายตรงข้ามกันแน่นอน) ดังนั้น xy = -x² < 0 เสมอ (ตอบ "ไม่" แน่นอน) → เพียงพอ! ตอบ B'
    },
    explanationShortcut: {
      en: '(1) tells only y < 0 (no info on x) → BCE. (2) x = -y → opposite signs → xy is ALWAYS negative (Definite NO) → B!',
      th: 'ทางลัด AD/BCE: (1) รู้แค่ y<0 ตัด A, D ทิ้ง เหลือ BCE → (2) x = -y เครื่องหมายต่างกันเสมอ → xy ติดลบแน่นอน (Always No = พอ!) ตอบ B'
    },
    steps: [
      { title: { en: 'Test Statement (1) alone', th: 'เช็กเงื่อนไข (1) แยกเดี่ยว' }, body: { en: 'x² > 0 → y < 0. Sign of x unknown → Insufficient (eliminate A, D).', th: 'รู้แค่ y < 0 ไม่รู้เครื่องหมาย x → ไม่พอ (ตัด A, D)' } },
      { title: { en: 'Test Statement (2) alone', th: 'เช็กเงื่อนไข (2) แยกเดี่ยว' }, body: { en: 'y = -x with x ≠ 0 → xy = -x² < 0 ALWAYS → Definite NO = Sufficient!', th: 'y = -x ดังนั้น xy = -x² < 0 เสมอ → ตอบ "ไม่" แน่นอน = เพียงพอ! ตอบ B' } }
    ],
    trapNote: {
      en: '700+ Trap: Do NOT pick E or C just because Statement (2) answers "NO"! A definite NO is 100% sufficient on GMAT Data Sufficiency.',
      th: 'กับดักระดับ 700+: ห้ามเผลอตอบ E เพราะเห็นว่าคำตอบคือ "NO"! ใน GMAT คำตอบที่ยืนยันว่า NO แน่นอนถือว่าเพียงพอ (Sufficient) เสมอ'
    },
    targetTimeSec: 120
  },
  {
    id: 'di-ta-01',
    section: 'DI',
    format: 'TA',
    subtopicId: 'di-msr-ta-gi-tpa',
    subtopicName: 'Table Analysis',
    difficultyBand: '605-655',
    difficultyRating: 645,
    tableData: {
      headers: ['Region', 'Stores', 'Revenue ($M)', 'Profit Margin (%)', 'YoY Growth (%)'],
      rows: [
        ['Bangkok', 14, 42.0, 18.5, 12.4],
        ['Chiang Mai', 6, 15.6, 21.0, 16.8],
        ['Phuket', 5, 19.5, 24.2, 22.1],
        ['Pattaya', 7, 17.5, 16.4, 9.5],
        ['Khon Kaen', 4, 9.2, 19.8, 14.2]
      ]
    },
    stem: 'Click any column header to sort the table. Based on the data, is the region with the MEDIAN Revenue ($M) also the region with the LOWEST Profit Margin (%)?',
    stemThHint: 'กดหัวคอลัมน์เพื่อเรียงลำดับตาราง! ภูมิภาคที่มี Revenue เป็นค่ามัธยฐาน (ตรงกลางของ 5 แถว) คือภูมิภาคเดียวกับที่มี Profit Margin ต่ำสุดหรือไม่?',
    choices: ['Yes — The statement is supported by the table.', 'No — The statement is NOT supported by the table.'],
    correctIndex: 0,
    explanationFormal: {
      en: 'Sort by Revenue ($M): Khon Kaen (9.2), Chiang Mai (15.6), Pattaya (17.5), Phuket (19.5), Bangkok (42.0). The median (3rd of 5) is Pattaya ($17.5M). Sort by Profit Margin (%): Pattaya is lowest at 16.4%. Therefore, YES!',
      th: 'กดเรียง Revenue ($M): Khon Kaen (9.2), Chiang Mai (15.6), Pattaya (17.5), Phuket (19.5), Bangkok (42.0) → มัธยฐาน (แถวที่ 3) คือ Pattaya จากนั้นกดเรียง Profit Margin (%) → Pattaya ต่ำสุดที่ 16.4% พอดี ดังนั้นตอบ Yes!'
    },
    explanationShortcut: {
      en: 'Sort Revenue → row 3 = Pattaya. Sort Margin → row 1 = Pattaya (16.4%). Match → Yes in 15 seconds!',
      th: 'ทางลัด: กด Sort คอลัมน์ Revenue ดูแถวกลาง (แถว 3) = Pattaya → กด Sort Profit Margin ดูแถวแรก = Pattaya ตรงกันเป๊ะ ตอบ Yes!'
    },
    steps: [
      { title: { en: 'Find Median Revenue', th: 'หามัธยฐานของ Revenue' }, body: { en: 'Sort Revenue ascending; the 3rd of 5 rows is Pattaya ($17.5M).', th: 'เรียง Revenue จากน้อยไปมาก แถวที่ 3 คือ Pattaya ($17.5M)' } },
      { title: { en: 'Find Lowest Profit Margin', th: 'หา Profit Margin ต่ำสุด' }, body: { en: 'Sort Profit Margin ascending; row 1 is Pattaya (16.4%) → Yes!', th: 'เรียง Profit Margin จากน้อยไปมาก แถวแรกคือ Pattaya (16.4%) → ตอบ Yes' } }
    ],
    trapNote: {
      en: 'Always sort by the exact column asked—never eyeball median on an unsorted table under time pressure.',
      th: 'ข้อควรระวัง: ใช้ปุ่มกดเรียงคอลัมน์ทุกครั้ง อย่ากะด้วยสายตาตอนรีบเพราะพลาดง่ายมาก'
    },
    targetTimeSec: 110
  },
  {
    id: 'di-gi-01',
    section: 'DI',
    format: 'GI',
    subtopicId: 'di-msr-ta-gi-tpa',
    subtopicName: 'Graphics Interpretation',
    difficultyBand: '605-655',
    difficultyRating: 655,
    chartSummary: {
      title: 'Quarterly EV Battery Output (GWh) — Plant Alpha',
      bars: [
        { label: 'Q1', value: 12, unit: 'GWh' },
        { label: 'Q2', value: 15, unit: 'GWh' },
        { label: 'Q3', value: 18, unit: 'GWh' },
        { label: 'Q4', value: 27, unit: 'GWh' }
      ],
      note: 'Each GWh powers approximately 14,000 compact EVs.'
    },
    stem: 'Use the chart above to complete BOTH dropdown statements accurately.',
    stemThHint: 'ดูกราฟแท่งด้านบนแล้วเลือกคำตอบที่ถูกต้องให้ครบทั้ง 2 ช่อง (ใน GMAT Focus ข้อ GI ต้องตอบถูกทั้งสองช่องจึงได้คะแนน)',
    giDropdowns: [
      {
        id: 'gi-1',
        promptBefore: 'The quarter-over-quarter percentage increase in output was GREATEST from',
        options: ['Q1 to Q2', 'Q2 to Q3', 'Q3 to Q4'],
        correctIndex: 2,
        promptAfter: '.'
      },
      {
        id: 'gi-2',
        promptBefore: 'Total full-year output (Q1–Q4) was',
        options: ['60 GWh', '72 GWh', '84 GWh'],
        correctIndex: 1,
        promptAfter: '.'
      }
    ],
    explanationFormal: {
      en: 'Dropdown 1: Q1→Q2 is +3/12 = +25%; Q2→Q3 is +3/15 = +20%; Q3→Q4 is +9/18 = +50% (greatest). Dropdown 2: Total = 12 + 15 + 18 + 27 = 72 GWh.',
      th: 'ช่องที่ 1: Q1→Q2 เพิ่ม +3/12 = +25%, Q2→Q3 เพิ่ม +3/15 = +20%, Q3→Q4 เพิ่ม +9/18 = +50% (มากสุด) ช่องที่ 2: ผลรวมทั้งปี = 12 + 15 + 18 + 27 = 72 GWh'
    },
    explanationShortcut: {
      en: 'Q3→Q4 jumps by half of Q3 (+50%), clearly beating +25% and +20%. Sum: (12+18) + (15+27) = 30 + 42 = 72.',
      th: 'ทางลัด: Q3→Q4 กระโดดจาก 18 เป็น 27 (+50%) ชนะขาด และบวกจับคู่ (12+18) + (15+27) = 30 + 42 = 72'
    },
    steps: [
      { title: { en: 'Compare % Increases', th: 'เทียบเปอร์เซ็นต์การเติบโตแต่ละไตรมาส' }, body: { en: '+25%, +20%, and +50% → Q3 to Q4 is highest.', th: '+25%, +20% และ +50% → Q3 to Q4 สูงสุด' } },
      { title: { en: 'Sum all 4 quarters', th: 'รวมยอดผลิตทั้ง 4 ไตรมาส' }, body: { en: '12 + 15 + 18 + 27 = 72 GWh.', th: '12 + 15 + 18 + 27 = 72 GWh' } }
    ],
    trapNote: {
      en: 'Remember: On GMAT Focus DI, there is NO partial credit—both dropdowns must be right!',
      th: 'สำคัญมาก: พาร์ท DI ของ GMAT Focus ไม่มีคะแนนบางส่วน ต้องตอบถูกครบทุกช่องในข้อนั้นถึงจะได้คะแนนครับ'
    },
    targetTimeSec: 110
  },
  {
    id: 'di-msr-01',
    section: 'DI',
    format: 'MSR',
    subtopicId: 'di-msr-ta-gi-tpa',
    subtopicName: 'Multi-Source Reasoning',
    difficultyBand: '655-705+',
    difficultyRating: 695,
    msrTabs: [
      {
        title: 'Tab 1: Grant Policy',
        content: 'GreenTech Accelerator awards matching grants to clean-energy startups that meet ALL three criteria:\n1. Annual revenue below $2.0M.\n2. At least 60% of R&D budget spent domestically.\n3. Proven CO₂ reduction of ≥ 500 metric tons/year.\n\nApproved startups receive a grant equal to 40% of their domestic R&D spend, capped at $300,000.'
      },
      {
        title: 'Tab 2: Applicant Email',
        content: 'From: CFO, SolarGrid Co.\nSubject: Grant Application Clarification\n\nOur audited FY2025 revenue was $1.85M, and independent verification confirmed 640 metric tons/year of CO₂ reduction. Our total R&D budget is $1,000,000, of which $800,000 is spent domestically and $200,000 abroad.'
      }
    ],
    stem: 'Based on both tabs, what is the MAXIMUM grant amount SolarGrid Co. is eligible to receive from GreenTech Accelerator?',
    stemThHint: 'เช็กเงื่อนไขครบทั้ง 3 ข้อใน Tab 1 เทียบกับตัวเลขใน Tab 2 แล้วอย่าลืมเช็กเพดานสูงสุด (Cap) ด้วย!',
    choices: ['$0 (Ineligible)', '$240,000', '$300,000', '$320,000', '$400,000'],
    correctIndex: 2,
    explanationFormal: {
      en: 'Check eligibility: (1) Revenue $1.85M < $2.0M ✓. (2) Domestic R&D = $800k / $1,000k = 80% ≥ 60% ✓. (3) CO₂ = 640 ≥ 500 ✓. Formula: 40% × $800,000 = $320,000. HOWEVER, Tab 1 specifies a cap of $300,000! Therefore max grant = $300,000.',
      th: 'เช็กเกณฑ์ 3 ข้อ: (1) รายได้ $1.85M < $2M ✓ (2) R&D ในประเทศ 80% ≥ 60% ✓ (3) ลด CO₂ 640 ≥ 500 ✓ คำนวณ 40% × $800,000 = $320,000 แต่ใน Tab 1 จำกัดเพดานสูงสุดที่ $300,000! ดังนั้นตอบ $300,000'
    },
    explanationShortcut: {
      en: '40% of $800k = $320k → hits the $300k cap from Tab 1 → $300,000!',
      th: 'ทางลัด: 40% ของ $800k = $320k เกินเพดาน $300k ใน Tab 1 → ตอบ $300,000 ทันที!'
    },
    steps: [
      { title: { en: 'Verify all 3 eligibility gates', th: 'ตรวจคุณสมบัติครบ 3 ข้อ' }, body: { en: '$1.85M < $2M, 80% ≥ 60%, 640 ≥ 500 → Eligible.', th: 'ผ่านเกณฑ์ครบทั้ง 3 ข้อ' } },
      { title: { en: 'Apply 40% rule & cap check', th: 'คำนวณ 40% และเช็กเพดาน' }, body: { en: '40% × $800,000 = $320,000, capped at $300,000.', th: 'ได้ $320,000 แต่ติดเพดาน $300,000 ตอบ C' } }
    ],
    trapNote: {
      en: 'Classic 700+ MSR Trap: Choice D ($320,000) catches test-takers who forget the "capped at $300,000" clause at the end of Tab 1!',
      th: 'กับดัก MSR ระดับ 700+: ข้อ D ($320,000) ดักคนที่ลืมอ่านประโยคสุดท้ายของ Tab 1 ที่เขียนว่า "capped at $300,000"!'
    },
    targetTimeSec: 140
  },
  {
    id: 'di-tpa-01',
    section: 'DI',
    format: 'TPA',
    subtopicId: 'di-msr-ta-gi-tpa',
    subtopicName: 'Two-Part Analysis',
    difficultyBand: '655-705+',
    difficultyRating: 705,
    stem: 'A logistics firm ships two types of containers: Standard containers hold 12 pallets each, and Express containers hold 8 pallets each. For an upcoming shipment of exactly 100 pallets using exactly 10 containers in total, select the number of Standard containers and Express containers required.',
    stemThHint: 'ตู้ Standard จุ 12 พาเลท ตู้ Express จุ 8 พาเลท รวม 10 ตู้ บรรจุได้พอดี 100 พาเลท เลือกจำนวนตู้ทั้ง 2 ช่องให้ถูกต้อง',
    tpaData: {
      col1Header: 'Standard (12 pallets)',
      col2Header: 'Express (8 pallets)',
      rows: ['3', '4', '5', '6', '7'],
      correctCol1Index: 2, // 5
      correctCol2Index: 2  // 5
    },
    explanationFormal: {
      en: 'Let S = Standard and E = Express. S + E = 10 and 12S + 8E = 100. Substitute E = 10 - S: 12S + 8(10 - S) = 100 → 4S + 80 = 100 → 4S = 20 → S = 5, so E = 5.',
      th: 'ตั้งสมการ S + E = 10 และ 12S + 8E = 100 แทนค่า E = 10 - S จะได้ 12S + 80 - 8S = 100 → 4S = 20 → S = 5 และ E = 5'
    },
    explanationShortcut: {
      en: 'Average pallets per container = 100 / 10 = 10, which is the exact midpoint between 8 and 12 → 50/50 split: 5 Standard & 5 Express!',
      th: 'ทางลัดคานงัด: ค่าเฉลี่ย = 100 / 10 = 10 พาเลท/ตู้ อยู่ตรงกลางระหว่าง 8 กับ 12 พอดี แปลว่าอย่างละครึ่ง = 5 ตู้ และ 5 ตู้!'
    },
    steps: [
      { title: { en: 'Find average per container', th: 'หาค่าเฉลี่ยต่อตู้' }, body: { en: '100 pallets ÷ 10 containers = 10 pallets/container.', th: '100 ÷ 10 = 10 พาเลทต่อตู้' } },
      { title: { en: 'Apply midpoint balance', th: 'ใช้หลักสมดุลจุดกึ่งกลาง' }, body: { en: '10 is midway between 8 and 12 → 5 Standard and 5 Express.', th: '10 อยู่ตรงกลางระหว่าง 8 กับ 12 พอดี → Standard 5, Express 5' } }
    ],
    trapNote: {
      en: 'Yes, both columns in a Two-Part Analysis question CAN have the exact same value (5 and 5)! Never assume they must differ.',
      th: 'ข้อควรรู้ใน Two-Part Analysis: ทั้งสองคอลัมน์สามารถเลือกค่าเดียวกันได้ (เช่น 5 กับ 5) อย่าคิดไปเองว่าต้องต่างกันนะครับ!'
    },
    targetTimeSec: 120
  }
];
