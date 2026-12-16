import type { DifficultyBand, Question, SectionId } from '../types/gmat';
import { DS_STANDARD_CHOICES } from './questions';

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffleChoices(correctVal: string, distractors: string[]): { choices: string[]; correctIndex: number } {
  const unique = Array.from(new Set([correctVal, ...distractors])).slice(0, 5);
  while (unique.length < 5) {
    unique.push(`${Number(correctVal.replace(/[^0-9.-]/g, '') || 10) + unique.length * 3}`);
  }
  for (let i = unique.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [unique[i], unique[j]] = [unique[j], unique[i]];
  }
  return { choices: unique, correctIndex: unique.indexOf(correctVal) };
}

function makeSuccessivePercentQ(seed: number): Question {
  const up = [10, 20, 25, 40, 50][seed % 5];
  const down = [10, 20, 25, 30, 20][(seed + 2) % 5];
  const netFactor = (1 + up / 100) * (1 - down / 100);
  const netPct = Math.round((netFactor - 1) * 1000) / 10;
  const label = netPct === 0 ? '0% (No change)' : netPct > 0 ? `+${netPct}% increase` : `${Math.abs(netPct)}% decrease`;
  const naive = up - down;
  const { choices, correctIndex } = shuffleChoices(label, [
    naive === 0 ? '2% increase' : `${Math.abs(naive)}% ${naive > 0 ? 'increase' : 'decrease'}`,
    `${Math.abs(Math.round((netPct + 4) * 10) / 10)}% increase`,
    `${Math.abs(Math.round((netPct - 5) * 10) / 10)}% decrease`,
    `${up + down}% increase`
  ]);
  return {
    id: `param-qr-pct-${Date.now()}-${seed}`,
    section: 'QR',
    format: 'PS',
    subtopicId: 'qr-ratios-percents',
    subtopicName: 'Ratios & Percents',
    difficultyBand: '555-605',
    difficultyRating: 595,
    isParametric: true,
    stem: `An investment portfolio rises by ${up}% in Quarter 1 and then declines by ${down}% in Quarter 2. What is the net percentage change in the portfolio’s value over the two quarters?`,
    stemThHint: `พอร์ตลงทุนขึ้น ${up}% ในไตรมาส 1 แล้วลง ${down}% ในไตรมาส 2 การเปลี่ยนแปลงสุทธิเป็นกี่เปอร์เซ็นต์?`,
    choices,
    correctIndex,
    explanationFormal: {
      en: `Start with 100. After +${up}%: ${100 + up}. After -${down}%: ${(100 + up)} × ${(1 - down / 100).toFixed(2)} = ${(netFactor * 100).toFixed(1)}. Net change = ${label}.`,
      th: `สมมติเริ่มต้น 100 ขึ้น ${up}% เป็น ${100 + up} แล้วลง ${down}% ได้ ${(netFactor * 100).toFixed(1)} เปลี่ยนแปลงสุทธิ ${label}`
    },
    explanationShortcut: {
      en: `Multiplier: ${(1 + up / 100).toFixed(2)} × ${(1 - down / 100).toFixed(2)} = ${netFactor.toFixed(3)} → ${label}.`,
      th: `ทางลัดตัวคูณ: ${(1 + up / 100).toFixed(2)} × ${(1 - down / 100).toFixed(2)} = ${netFactor.toFixed(3)} → ${label}`
    },
    steps: [
      { title: { en: 'Convert to multipliers', th: 'แปลงเป็นตัวคูณ' }, body: { en: `+${up}% → ${(1 + up / 100).toFixed(2)}; -${down}% → ${(1 - down / 100).toFixed(2)}.`, th: `ขึ้น ${up}% คูณ ${(1 + up / 100).toFixed(2)} และลง ${down}% คูณ ${(1 - down / 100).toFixed(2)}` } },
      { title: { en: 'Multiply & compare to 1.00', th: 'คูณกันแล้วเทียบกับ 1.00' }, body: { en: `Product = ${netFactor.toFixed(3)} → ${label}.`, th: `ผลคูณ = ${netFactor.toFixed(3)} → ${label}` } }
    ],
    trapNote: {
      en: 'Never simply add/subtract percentages (+up - down). Successive changes compound on the new base.',
      th: 'กับดัก: ห้ามเอาเปอร์เซ็นต์มาบวกลบกันตรง ๆ เพราะรอบสองคิดจากฐานใหม่!'
    },
    targetTimeSec: 95
  };
}

function makeCombinedWorkQ(seed: number): Question {
  const pairs: [number, number][] = [[4, 12], [6, 12], [3, 6], [6, 18], [5, 20], [10, 15], [12, 24]];
  const [a, b] = pairs[seed % pairs.length];
  const combined = (a * b) / (a + b);
  const ansStr = `${combined} hours`;
  const { choices, correctIndex } = shuffleChoices(ansStr, [
    `${(a + b) / 2} hours`,
    `${a + b} hours`,
    `${Math.max(1, combined - 1)} hours`,
    `${combined + 1.5} hours`
  ]);
  return {
    id: `param-qr-work-${Date.now()}-${seed}`,
    section: 'QR',
    format: 'PS',
    subtopicId: 'qr-rates-work',
    subtopicName: 'Rates & Work',
    difficultyBand: '605-655',
    difficultyRating: 625,
    isParametric: true,
    stem: `Working alone at a constant rate, Server A processes a data batch in ${a} hours, while Server B processes the same batch in ${b} hours. Working simultaneously at their respective constant rates, how many hours will both servers take to process one batch together?`,
    stemThHint: `เครื่อง A ทำงานเสร็จใน ${a} ชม. เครื่อง B เสร็จใน ${b} ชม. ถ้าช่วยกันทำพร้อมกันจะเสร็จในกี่ชั่วโมง?`,
    choices,
    correctIndex,
    explanationFormal: {
      en: `Rate A = 1/${a}, Rate B = 1/${b}. Combined rate = (${a}+${b})/(${a}×${b}) = ${a + b}/${a * b}. Time = ${a * b}/${a + b} = ${combined} hours.`,
      th: `อัตรา A = 1/${a}, อัตรา B = 1/${b} รวมกัน = ${a + b}/${a * b} งานต่อชม. ดังนั้นใช้เวลา ${a * b}/${a + b} = ${combined} ชั่วโมง`
    },
    explanationShortcut: {
      en: `Shortcut (A×B)/(A+B) = (${a}×${b})/(${a}+${b}) = ${combined} hours.`,
      th: `สูตรลัด (A×B)/(A+B) = (${a}×${b})/(${a}+${b}) = ${combined} ชั่วโมง`
    },
    steps: [
      { title: { en: 'Use (A×B)/(A+B)', th: 'ใช้สูตรลัด (A×B)/(A+B)' }, body: { en: `(${a} × ${b}) / (${a} + ${b}) = ${a * b} / ${a + b} = ${combined}.`, th: `(${a} × ${b}) / (${a} + ${b}) = ${combined} ชม.` } }
    ],
    trapNote: {
      en: 'Combined time must ALWAYS be strictly less than the faster worker’s solo time!',
      th: 'เช็กความสมเหตุสมผล: เวลารวมต้องน้อยกว่าเวลาของเครื่องที่เร็วกว่าเสมอ!'
    },
    targetTimeSec: 100
  };
}

function makeRemainderQ(seed: number): Question {
  const k = [5, 6, 7, 8, 9][seed % 5];
  const r = randInt(2, k - 1);
  const mult = randInt(2, 4);
  const add = randInt(1, 5);
  const ans = (mult * r + add) % k;
  const { choices, correctIndex } = shuffleChoices(`${ans}`, [
    `${(ans + 1) % k}`,
    `${(ans + 2) % k}`,
    `${(ans + 3) % k}`,
    `${(ans + 4) % k}`
  ]);
  return {
    id: `param-qr-rem-${Date.now()}-${seed}`,
    section: 'QR',
    format: 'PS',
    subtopicId: 'qr-number-properties',
    subtopicName: 'Number Properties',
    difficultyBand: '655-705+',
    difficultyRating: 675,
    isParametric: true,
    stem: `When positive integer n is divided by ${k}, the remainder is ${r}. What is the remainder when (${mult}n + ${add}) is divided by ${k}?`,
    stemThHint: `จำนวนเต็มบวก n หารด้วย ${k} เหลือเศษ ${r} ถามว่า (${mult}n + ${add}) หารด้วย ${k} เหลือเศษเท่าไร?`,
    choices,
    correctIndex,
    explanationFormal: {
      en: `Write n = ${k}q + ${r}. Then ${mult}n + ${add} = ${mult}(${k}q + ${r}) + ${add} = ${k}(${mult}q) + ${mult * r + add}. Dividing ${mult * r + add} by ${k} gives remainder ${ans}.`,
      th: `เขียน n = ${k}q + ${r} แทนใน ${mult}n + ${add} จะได้เศษเท่ากับเศษของ ${mult}(${r}) + ${add} = ${mult * r + add} หารด้วย ${k} ซึ่งเหลือเศษ ${ans}`
    },
    explanationShortcut: {
      en: `Plug in n = ${r} directly! ${mult}(${r}) + ${add} = ${mult * r + add}. Divide by ${k} → remainder ${ans}.`,
      th: `ทางลัดแทน n = ${r} ไปเลย! ได้ ${mult}(${r}) + ${add} = ${mult * r + add} หารด้วย ${k} เหลือเศษ ${ans} ทันที!`
    },
    steps: [
      { title: { en: 'Pick smallest valid n = r', th: 'แทนค่า n = เศษ ได้เลย' }, body: { en: `Let n = ${r}. Compute ${mult}(${r}) + ${add} = ${mult * r + add}.`, th: `ให้ n = ${r} จะได้ ${mult * r + add}` } },
      { title: { en: 'Divide by k', th: 'หารด้วยตัวหารเพื่อหาเศษ' }, body: { en: `${mult * r + add} mod ${k} = ${ans}.`, th: `${mult * r + add} หารด้วย ${k} เหลือเศษ ${ans}` } }
    ],
    trapNote: {
      en: 'Picking n = r (since 0·k + r leaves remainder r) works on 100% of linear remainder problems!',
      th: 'ทางลัดระดับ 700+: แทน n เท่ากับเศษได้เลย ประหยัดเวลาได้กว่า 1 นาที!'
    },
    targetTimeSec: 110
  };
}

function makeParametricDS(seed: number): Question {
  const c = [4, 9, 16, 25][seed % 4];
  const root = Math.sqrt(c);
  return {
    id: `param-di-ds-${Date.now()}-${seed}`,
    section: 'DI',
    format: 'DS',
    subtopicId: 'di-data-sufficiency',
    subtopicName: 'Data Sufficiency',
    difficultyBand: '655-705+',
    difficultyRating: 685,
    isParametric: true,
    stem: `What is the value of integer k?`,
    stemThHint: 'หาค่าจำนวนเต็ม k ที่แน่นอนได้จากเงื่อนไขใด?',
    statements: [
      `k² = ${c}`,
      `k < 0`
    ],
    choices: DS_STANDARD_CHOICES,
    correctIndex: 2,
    explanationFormal: {
      en: `(1) k² = ${c} gives k = ${root} or k = -${root} (two values → Insufficient). (2) k < 0 allows infinitely many negative integers (Insufficient). Together: k = -${root} uniquely → Sufficient! Answer: C.`,
      th: `(1) k² = ${c} ได้ k = ${root} หรือ -${root} (2 ค่า → ไม่พอ) (2) k < 0 มีหลายค่า → ไม่พอ รวม (1)+(2) ได้ k = -${root} ค่าเดียวแน่นอน → เพียงพอ ตอบ C`
    },
    explanationShortcut: {
      en: '(1) gives ±root (2 values) → BCE. (2) fixes the sign → C!',
      th: 'ทางลัด: (1) ได้ค่าบวกและลบ ตัด A, D → รวม (2) ล็อกเครื่องหมายลบได้ค่าเดียว ตอบ C!'
    },
    steps: [
      { title: { en: 'Check (1) alone', th: 'เช็ก (1)' }, body: { en: `k = +${root} or -${root} → Insufficient.`, th: `ได้ทั้ง +${root} และ -${root} → ไม่พอ` } },
      { title: { en: 'Combine (1) + (2)', th: 'รวม (1) + (2)' }, body: { en: `k < 0 selects k = -${root} uniquely → C.`, th: `ได้ k = -${root} ค่าเดียวแน่นอน → ตอบ C` } }
    ],
    trapNote: {
      en: 'Classic trap: Forgetting the negative square root in Statement (1) and picking A!',
      th: 'กับดักคลาสสิก: ลืมรากที่สองที่เป็นค่าลบแล้วเผลอตอบ A!'
    },
    targetTimeSec: 95
  };
}

export function generateParametricQuestions(count = 6, sectionFilter?: SectionId | 'ALL'): Question[] {
  const result: Question[] = [];
  for (let i = 0; i < count; i++) {
    const seed = randInt(0, 999) + i;
    if (sectionFilter === 'DI') {
      result.push(makeParametricDS(seed));
    } else if (sectionFilter === 'QR') {
      const pick = i % 3;
      result.push(pick === 0 ? makeSuccessivePercentQ(seed) : pick === 1 ? makeCombinedWorkQ(seed) : makeRemainderQ(seed));
    } else if (sectionFilter === 'VR') {
      // Parametric bank focuses on Quant & DI; return empty for VR-only
      break;
    } else {
      const pick = i % 4;
      result.push(
        pick === 0 ? makeSuccessivePercentQ(seed)
          : pick === 1 ? makeCombinedWorkQ(seed)
          : pick === 2 ? makeRemainderQ(seed)
          : makeParametricDS(seed)
      );
    }
  }
  return result;
}

export function getDifficultyBandFromRating(rating: number): DifficultyBand {
  if (rating < 555) return '505-555';
  if (rating < 605) return '555-605';
  if (rating < 655) return '605-655';
  return '655-705+';
}

// Older records have a seed but no saved option order. Remainder questions
// also used unsaved random operands and cannot be reconstructed from the ID.
export function legacyPrompt(id: string) {
  const match = /^param-(qr-pct|qr-work|di-ds)-\d+-(\d{1,6})$/.exec(id);
  if (!match) return;
  const generate = match[1] === 'qr-pct' ? makeSuccessivePercentQ :
    match[1] === 'qr-work' ? makeCombinedWorkQ : makeParametricDS;
  const q = generate(Number(match[2]));
  return { name: q.subtopicName, stem: [q.stem,...q.statements ?? []].join('\n'),
    correct: q.choices?.[q.correctIndex!], explanation: q.explanationFormal };
}
