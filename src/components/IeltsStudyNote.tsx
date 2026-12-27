type Note = readonly [start: number, end: number, text: string];

// Seconds on the original audio. Keep the language and the episode together.
// Reading guidance: https://ielts.org/take-a-test/test-types/ielts-academic-test/ielts-academic-format-reading
// Assessment: https://ielts.org/take-a-test/your-results/ielts-scoring-in-detail
const notes: Record<string, readonly Note[]> = {
  'ielts-master-overview-en': [
    [848, 874, 'A rehearsed phrase has no fixed band penalty. Answer the question directly and use language that fits the context.']
  ],
  'ielts-master-overview-th': [
    [930, 955, 'การใช้วลีที่ท่องจำมาไม่ได้จำกัดคะแนนไว้ที่แบนด์ 5 หรือ 6 โดยอัตโนมัติ ควรตอบให้ตรงคำถามและเลือกใช้ภาษาให้เหมาะกับบริบท']
  ],
  'ielts-reading-tfng-ynng-en': [
    [1057, 1067, '“Some” tells us about one group. Does the passage say what the others did?'],
    [1067, 1084, '“Some” alone leaves “all” open → Not Given. “Others did not” contradicts “all” → False.'],
    [1266, 1292, '“May” means possible. To mark “must” False, find evidence ruling it out. If the text settles neither way, choose Not Given.'],
    [2035, 2058, '“Few” and “a few” can both describe the same small number. A difference in emphasis alone does not prove a contradiction.']
  ],
  'ielts-writing-t1-academic-en': [
    [680, 702, 'Focus the overview on main trends. Saving figures for the body is a useful strategy. IELTS has no blanket ban on numbers in an overview.'],
    [744, 770, 'Band 6 Task Achievement requires an attempt at a relevant overview. Placement alone sets no score. The other three criteria are assessed separately.'],
    [1883, 1905, 'Summarise the overall pattern first. A list of figures alone does not show the trend.']
  ],
  'ielts-writing-t1-gt-en': [
    [955, 981, 'Contractions are optional. “I’m” can sound friendly, but using “I am” in a letter to a friend carries no automatic penalty.']
  ],
  'ielts-writing-t2-blueprint-en': [
    [708, 732, 'These five essay types are a study framework. Follow the instructions in the actual question.'],
    [864, 889, 'If asked to discuss both views, cover both and give your opinion. Missing one affects Task Response. IELTS has no automatic pass or fail for this.'],
    [1147, 1173, 'Band 6 Task Response requires addressing the main parts of the prompt. Leaving a question unanswered fits Band 5 for this criterion. Other criteria are separate.']
  ],
  'ielts-writing-lexis-grammar-en': [
    [2318, 2341, 'The edits improve accuracy. IELTS assesses the whole response. A single sentence has no band score.']
  ],
  'ielts-speaking-p1-p2-en': [
    [2124, 2150, 'Being stopped at two minutes is normal. Fluency also depends on continuity, pace and how clearly you connect your ideas.']
  ],
  'ielts-speaking-p3-pronunciation-en': [
    [2658, 2684, 'This is a practice example. No single answer guarantees Band 8.5 or 9. Examiners assess performance across the speaking test.']
  ]
};

export function IeltsStudyNote({ mediaKey, seconds }: { mediaKey: string; seconds: number }) {
  const note = notes[mediaKey]?.find(([start, end]) => seconds >= start && seconds < end);
  if (!note) return null;
  const thai = mediaKey.endsWith('-th');
  return (
    <aside role="status" className="ielts-study-note" lang={thai ? 'th' : 'en'}>
      <strong>{thai ? 'ข้อควรรู้' : 'IELTS clarification'}</strong>{' · '}{note[2]}
    </aside>
  );
}
