import type { SectionId } from '../types/gmat';

export const skills = {
  QR: {
    id: 'qr-ratios-percents', name: ['Successive percentages', 'เปอร์เซ็นต์ต่อเนื่อง'],
    title: ['Beat the percentage trap', 'พิชิตโจทย์เปอร์เซ็นต์'],
    example: ['Up 10%, then down 10%. Back where you started?', 'เพิ่ม 10% แล้วลด 10% จะกลับมาเท่าเดิมไหม?'],
    steps: ['$100', '+10%', '$110', '−10%', '$99'],
    rule: ['The first change adds $10. The second removes $11 because the base changed to $110. Multiply the factors in order.', 'ครั้งแรกเพิ่ม 10 ดอลลาร์ ครั้งที่สองลด 11 ดอลลาร์ เพราะฐานเปลี่ยนเป็น 110 ให้คูณตัวคูณตามลำดับ'],
    reflect: [['Add the signed percentages.', 'บวกเปอร์เซ็นต์ตามเครื่องหมาย'], ['Multiply the change factors.', 'คูณตัวคูณของแต่ละขั้น'], ['Use the starting amount twice.', 'ใช้จำนวนเริ่มต้นเป็นฐานทั้งสองครั้ง']],
    answer: 1,
  },
  VR: {
    id: 'vr-cr-core', name: ['Logical negation', 'การปฏิเสธเชิงตรรกะ'],
    title: ['Challenge a claim', 'ทดสอบข้ออ้าง'],
    example: ['“Every bus runs on time.” What would disprove this?', '“รถเมล์ทุกคันตรงเวลา” หักล้างได้อย่างไร?'],
    steps: ['All', '↔', 'Not all'],
    rule: ['One late bus is enough. To negate “all”, find at least one exception. To negate “some”, rule out every case.', 'มีรถเมล์สายเพียงคันเดียวก็พอ ปฏิเสธ “ทุก” ด้วยข้อยกเว้นอย่างน้อยหนึ่งกรณี และปฏิเสธ “บาง” ด้วย “ไม่มีเลย”'],
    reflect: [['Find one exception to “all”.', 'หาอย่างน้อยหนึ่งข้อยกเว้นของ “ทุก”'], ['Negate “all” with “none”.', 'ปฏิเสธ “ทุก” ด้วย “ไม่มีเลย”'], ['Reverse the subject and object.', 'สลับประธานกับกรรม']],
    answer: 0,
  },
  DI: {
    id: 'di-data-sufficiency', name: ['Data sufficiency', 'ความเพียงพอของข้อมูล'],
    title: ['Is there enough data?', 'ข้อมูลเพียงพอไหม?'],
    example: ['If x² = 9, can you tell whether x is positive?', 'ถ้า x² = 9 บอกได้ไหมว่า x เป็นบวก?'],
    steps: ['−3', 'or', '+3'],
    rule: ['Both values fit, so the answer could be yes or no. Test each statement alone first. A definite “no” is also sufficient.', 'ทั้งสองค่าเป็นไปได้ จึงยังตอบไม่ได้ ลองแต่ละข้อความแยกกันก่อน ถ้าตอบได้แน่นอนว่า “ไม่” ก็ถือว่าเพียงพอ'],
    reflect: [['Start with both statements together.', 'รวมข้อมูลทั้งสองตั้งแต่แรก'], ['Require a positive answer.', 'ต้องตอบว่าใช่เท่านั้น'], ['Test each statement alone for a definite answer.', 'ทดสอบทีละข้อความว่าตอบได้แน่นอนหรือไม่']],
    answer: 2,
  },
};

export type Exercise = {
  prompt: string;
  choices: string[];
  answer: number;
  formula?: string;
  explanation: string[];
  hint: string;
};

type Example = [string, string[], number, string, string, string, string];
const percentages: Example[] = [
 ['A jacket costs $80. Its price rises by 25% and then falls by 20%. What is the final price?', ['$76','$80','$84','$88','$100'],1,'80 × 1.25 × 0.80 = 80','The $20 increase is exactly offset by 20% of the new $100 price. Adding the rates would give $84.','ราคาเพิ่มจาก 80 เป็น 100 แล้วลด 20% ของ 100 จึงเหลือ 80 ฐานที่ใช้คำนวณเปลี่ยนไป','ลองหาค่าหลังเพิ่ม 25% แล้วใช้ค่านั้นเป็นฐานตอนลด 20%'],
 ['A fund gains 20% in one year and loses 20% in the next. What is the overall change?',['4% decrease','2% decrease','No change','2% increase','4% increase'],0,'100 × 1.20 × 0.80 = 96','The fund gained 20, then lost 24. Equal percentages apply to different amounts.','สมมติเริ่มที่ 100 เพิ่ม 20 เป็น 120 จากนั้นลด 24 เหลือ 96 จึงลดลง 4%','เริ่มที่ 100 แล้วเทียบเงินที่เพิ่มขึ้นกับเงินที่ลดลง'],
 ['A store discounts an item by 30%. What percentage increase from the sale price would restore the original price?',['21%','30%','39%','42 6/7%','70%'],3,'(100 − 70) ÷ 70 = 3/7','The increase is measured against 70. The missing 30 is 42 6/7% of that base.','เริ่มต้น 100 ลดเหลือ 70 ต้องเพิ่ม 30 จากฐาน 70 จึงต้องเพิ่ม 42 6/7%','ใช้ราคาที่ลดแล้วเป็นตัวหาร'],
 ['Monthly sales increased by 15% in March and by 20% in April. By what percent did April sales exceed February sales?',['3%','17.5%','32%','35%','38%'],4,'1.15 × 1.20 = 1.38','Multiply the factors. April adds 20% of a base that already grew in March.','คูณ 1.15 กับ 1.20 ได้ 1.38 จึงเพิ่มขึ้น 38%','แปลงอัตราเพิ่มทั้งสองครั้งเป็นตัวคูณ'],
 ['The number of subscribers fell by 10%, then rose by 20% to 540. How many subscribers were there originally?',['450','480','500','510','530'],2,'540 ÷ (0.90 × 1.20) = 500','Divide the final count by the combined multiplier to work backwards.','หาตัวคูณรวมแล้วนำ 540 หารด้วย 1.08 ได้ 500 คน','โจทย์ให้จำนวนสุดท้าย ให้ย้อนกลับด้วยการหาร'],
 ['A rectangle’s length increases by 50% and its width decreases by 40%. How does its area change?',['20% decrease','10% decrease','No change','10% increase','20% increase'],1,'1.50 × 0.60 = 0.90','Area is length times width. The new area is 90% of the original.','พื้นที่คือความยาวคูณความกว้าง พื้นที่ใหม่เหลือ 90% จึงลดลง 10%','พิจารณาตัวคูณของทั้งความยาวและความกว้าง'],
 ['A factory reduces the time per unit by 20%. It then reduces the new time by 25%. If a unit now takes 36 minutes, how long did it originally take?',['45 min','48 min','54 min','60 min','65 min'],3,'36 ÷ (0.80 × 0.75) = 60','The new time is 60% of the original. Work backward by dividing 36 by 0.60.','เวลาที่เหลือเท่ากับ 60% ของเวลาเดิม นำ 36 หารด้วย 0.60 ได้ 60 นาที','หาว่าเวลาที่เหลือเป็นกี่เปอร์เซ็นต์ของเวลาเดิมก่อน']
];

function quant(index: number): Exercise {
  if (index < percentages.length) {
    const [prompt, choices, answer, formula, en, th, hint] = percentages[index];
    return { prompt, choices, answer, formula, explanation: [en, th], hint };
  }
  const start = 200 * (index - 5);
  const up = [10, 20, 25, 50][index % 4];
  const down = [20, 10, 40][index % 3];
  const end = start * (100 + up) * (100 - down) / 10000;
  const reverse = index % 5 < 2;
  const correct = reverse ? start : end;
  const naive = reverse ? Math.round(end / (1 + (up - down) / 100)) : start * (100 + up - down) / 100;
  const alternatives = new Set([correct, naive, reverse ? end : start, correct + 10, correct - 20, correct + 30, correct - 40]);
  const choices = [...alternatives].slice(0, 5).sort((a,b) => a - b).map(String);
  const answer = choices.indexOf(String(correct));
  return {
    prompt: reverse
      ? `A membership count rose by ${up}%, then fell by ${down}% to ${end}. How many members were there initially?`
      : `A store raised a price of $${start} by ${up}%, then reduced the new price by ${down}%. What was the final price in dollars?`,
    choices, answer, formula: `${start} × ${1 + up/100} × ${(100-down)/100} = ${end}`,
    explanation: reverse ? ['Divide the final count by both factors.', 'หารจำนวนสุดท้ายด้วยตัวคูณทั้งสอง'] : ['Use the increased price as the new base.', 'ใช้ราคาที่เพิ่มแล้วเป็นฐานใหม่'],
    hint: reverse ? 'ย้อนกลับด้วยการหาร' : 'ราคาหลังปรับขึ้นเป็นฐานใหม่',
  };
}

const subjects = ['buses', 'invoices', 'orders', 'packages', 'shipments', 'trains', 'reports', 'bids', 'contracts', 'parcels', 'payments', 'applications'];
function verbal(index: number): Exercise {
  if (index === 6) return {
    prompt: 'A manager claims that every branch that extended its hours increased sales. Which finding would disprove the claim?',
    choices: [
      'A branch increased sales without extending its hours.',
      'Most branches extended their hours.',
      'One branch extended its hours and sales stayed flat.',
      'A branch kept its hours and sales fell.',
      'The chain’s total sales fell.',
    ],
    answer: 2,
    explanation: ['One branch meeting the condition without the predicted outcome disproves the claim. Chain-wide totals cannot establish this.', 'เพียงสาขาเดียวที่ขยายเวลาแต่ยอดขายไม่เพิ่มก็หักล้างข้ออ้างได้ ยอดขายรวมบอกผลของแต่ละสาขาไม่ได้'],
    hint: 'หาสาขาที่ตรงตามเงื่อนไขแต่ไม่เกิดผลที่อ้างไว้',
  };
  const noun = subjects[index % subjects.length] + (index < subjects.length ? '' : ' in batch ' + Math.floor(index / subjects.length));
  const claim = (index + Math.floor(index / subjects.length)) % 4;
  const options = ['All', 'Some', 'No', 'Some'].map((word, i) => `${word} ${noun} ${i === 3 ? 'did not arrive' : 'arrived'} on time.`);
  const answer = [3, 2, 1, 0][claim];
  const distractors = [...options.filter((_, i) => i !== claim && i !== answer), `Most ${noun} arrived on time.`, `All ${noun} arrived early.`];
  const position = (index * 3 + 1) % 5;
  distractors.splice(position, 0, options[answer]);
  return {
    prompt: `Which statement is the logical negation of “${options[claim]}”?`,
    choices: distractors, answer: position,
    explanation: claim === 0 || claim === 3 ?
      ['“All” and “at least one did not” contradict each other exactly.', '“ทุกชิ้นตรงเวลา” กับ “อย่างน้อยหนึ่งชิ้นไม่ตรงเวลา” ขัดแย้งกันพอดี'] :
      ['“Some” means at least one. Its opposite is zero.', '“บางส่วน” คืออย่างน้อยหนึ่ง ตรงข้ามกับ “ไม่มีเลย”'],
    hint: 'มองหาข้อที่เป็นจริงเมื่อประโยคเดิมเป็นเท็จทุกกรณี',
  };
}

function insights(index: number): Exercise {
  if (index === 6) return {
    prompt: 'A shop earned revenue of $900 on Monday. Did it make a profit that day?\n(1) Fixed costs were $300.\n(2) Variable costs were $650.\nTotal cost equals fixed plus variable costs.',
    choices: ['Only (1) is sufficient.', 'Only (2) is sufficient.', 'Both together, neither alone.', 'Each alone is sufficient.', 'Even together, insufficient.'],
    answer: 2,
    explanation: ['Each statement omits one cost. Together costs total $950, so the answer is a definite no.', 'แต่ละข้อให้ต้นทุนไม่ครบ รวมกันได้ 950 ดอลลาร์ สูงกว่ารายรับ จึงตอบได้แน่นอนว่าไม่มีกำไร'],
    hint: 'ต้องเปรียบเทียบรายรับกับต้นทุนรวม',
  };
  const n = index + 3;
  const variants: [string, string, string, string][] = [
    [`x = ${n}`, `x² = ${n*n}`, 'Only (1) fixes the sign.', 'ข้อ 1 เท่านั้นที่ระบุเครื่องหมายได้'],
    [`x² = ${n*n}`, `x < −${n-1}`, '(2) guarantees a negative value. A definite no is sufficient.', 'ข้อ 2 รับประกันว่าติดลบ จึงตอบได้แน่นอนว่าไม่'],
    [`x² = ${n*n}`, `x > −${n}`, `Together the statements exclude −${n}, leaving ${n}.`, `รวมกันแล้วตัด −${n} ออก เหลือ ${n}`],
    [`x > ${n}`, `x = ${n+1}`, 'Either statement guarantees a positive value.', 'แต่ละข้อบอกได้ว่าเป็นบวก'],
    [`x² = ${n*n}`, `x < ${n+1}`, `Both ${n} and −${n} still fit.`, `ยังเป็นได้ทั้ง ${n} และ −${n}`],
  ];
  const answer = (index * 3 + 2) % variants.length;
  const [first, second, en, th] = variants[answer];
  return {
    prompt: `For real x, is x positive?\n(1) ${first}\n(2) ${second}`,
    choices: ['Only (1) is sufficient.', 'Only (2) is sufficient.', 'Both together, neither alone.', 'Each alone is sufficient.', 'Even together, insufficient.'],
    answer, explanation: [en, th], hint: 'ลองแทนค่าบวก ลบ และศูนย์ที่สอดคล้องกับแต่ละข้อความ',
  };
}

// Reserve a separate series for delayed checks, including after a six-question mission.
export function exercise(section: SectionId, sequence: number, recall: boolean): Exercise & { id: string } {
  const index = sequence < 6 && !recall ? sequence : recall ? 6 + sequence * 2 : 7 + (sequence - 6) * 2;
  return missionQuestion(section, index);
}

export function missionQuestion(section: SectionId, index: number) {
  const question = { QR: quant, VR: verbal, DI: insights }[section](index);
  return { ...question, id: 'mission-' + section + '-' + index };
}
