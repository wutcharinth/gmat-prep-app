import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CURRICULUM_LESSONS } from '../src/data/curriculum.ts';
import { LESSON_ENRICHMENT } from '../src/data/lessonDeepContent.ts';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.resolve(__dirname, '..', 'notebooklm-sources');
fs.mkdirSync(outDir, { recursive: true });

function renderLessonMd(lesson, index) {
  const num = String(index + 1).padStart(2, '0');
  const enrich = LESSON_ENRICHMENT[lesson.id];
  const lines = [
    `# ${num}. ${lesson.title.en}`,
    `**Thai Title:** ${lesson.title.th}  |  **Section:** ${lesson.section}  |  **Estimated Study Time:** ${lesson.estMinutes} minutes`,
    '',
    '## Core Overview & 705+ Mental Model',
    lesson.summary.en,
    '',
    `**Thai Summary:** ${lesson.summary.th}`,
    ''
  ];

  if (enrich?.intuition) {
    lines.push(`**705+ Intuitive Mental Model (EN):** ${enrich.intuition.en}`);
    lines.push('');
    lines.push(`**แก่นวิธีคิดระดับ 705+ (TH):** ${enrich.intuition.th}`);
    lines.push('');
  }

  lines.push('## Core Rules & Frameworks');
  lesson.keyRules.forEach((r, i) => {
    lines.push(`${i + 1}. **${r.en}** — ${r.th}`);
  });
  lines.push('');

  if (lesson.formulas?.length) {
    lines.push('## Formula Vault');
    lesson.formulas.forEach((f) => lines.push(`- \`${f}\``));
    lines.push('');
  }

  lines.push('## High-Frequency 700+ Trap Warning');
  lines.push(`**EN:** ${lesson.thaiTrapCallout.en}`);
  lines.push('');
  lines.push(`**TH:** ${lesson.thaiTrapCallout.th}`);
  lines.push('');

  if (enrich?.deepDiveSections?.length) {
    lines.push('## Deep-Dive Concept Breakdowns');
    enrich.deepDiveSections.forEach((sec) => {
      lines.push(`### ${sec.heading.en} (${sec.heading.th})`);
      lines.push(sec.body.en);
      lines.push('');
      lines.push(`**คำอธิบายภาษาไทย:** ${sec.body.th}`);
      lines.push('');
      lines.push(`- **Key Takeaway:** ${sec.keyTakeaway.en} (${sec.keyTakeaway.th})`);
      if (sec.miniExample) {
        lines.push(`- **Quick Proof:** \`${sec.miniExample}\``);
      }
      lines.push('');
    });
  }

  if (enrich?.comparisonTable) {
    lines.push('## Pattern & Trap Comparison Table');
    const hdr = enrich.comparisonTable.headers;
    lines.push(`| ${hdr.join(' | ')} |`);
    lines.push(`| ${hdr.map(() => '---').join(' | ')} |`);
    enrich.comparisonTable.rows.forEach((row) => {
      lines.push(`| ${row.map((c) => String(c).replace(/\|/g, '/')).join(' | ')} |`);
    });
    lines.push('');
  }

  lines.push('## Worked Examples: Formal Method vs. 705+ Fast Shortcut');
  lines.push(`### Core 605 Example`);
  lines.push(`**Problem:** ${lesson.workedExample.problem}`);
  lines.push(`- **Formal Method:** ${lesson.workedExample.formal.en} (${lesson.workedExample.formal.th})`);
  lines.push(`- **705+ Shortcut:** ${lesson.workedExample.shortcut.en} (${lesson.workedExample.shortcut.th})`);
  lines.push('');

  if (enrich?.extraWorkedExamples?.length) {
    enrich.extraWorkedExamples.forEach((ex, i) => {
      lines.push(`### Example ${i + 2}: ${ex.level} — ${ex.trickTag} (Time Saved: ${ex.formalTimeSec}s → ${ex.shortcutTimeSec}s)`);
      lines.push(`**Problem (EN):** ${ex.problem}`);
      lines.push('');
      lines.push(`**โจทย์ (TH):** ${ex.problemTh}`);
      lines.push('');
      lines.push('**Step-by-Step Trick Walkthrough:**');
      ex.trickSteps.forEach((st, sIdx) => {
        lines.push(`${sIdx + 1}. **${st.label.en} (${st.label.th})** — \`${st.visual}\` — ${st.detail.en}`);
      });
      lines.push(`- **Formal (${ex.formalTimeSec}s):** ${ex.formal.en}`);
      lines.push(`- **705+ Shortcut (${ex.shortcutTimeSec}s):** ${ex.shortcut.en} (${ex.shortcut.th})`);
      lines.push(`- **Trap Alert:** ${ex.trapWarning.en} (${ex.trapWarning.th})`);
      lines.push('');
    });
  }

  if (enrich?.quickCheck?.length) {
    lines.push('## Mastery Quick Check');
    enrich.quickCheck.forEach((qc, i) => {
      lines.push(`${i + 1}. **${qc.prompt}** (${qc.promptTh})`);
      lines.push(`   - Options: ${qc.options.map((o, idx) => `${String.fromCharCode(65 + idx)}) ${o}`).join(' | ')}`);
      lines.push(`   - **Answer:** ${String.fromCharCode(65 + qc.correctIndex)} (${qc.options[qc.correctIndex]}) — ${qc.explanation.en}`);
    });
    lines.push('');
  }

  lines.push('## Audio Overview Briefing Script');
  lines.push(`**Thai Script:** ${lesson.audioScript.th}`);
  lines.push('');
  lines.push(`**English Script:** ${lesson.audioScript.en}`);
  lines.push('');

  return lines.join('\n');
}

const masterParts = [
  '# GMAT Focus Edition 675–705+ Master Study Pack',
  'Bilingual (Thai + English) Curriculum, Visual Logic Frameworks, 705+ Fast Shortcuts, Worked Examples & Trap Warnings — curated for Google NotebookLM Audio Overviews.',
  '',
  'Live Interactive App: [GMAT Focus 705+ Prep App](https://gmat-prep-app-6af.pages.dev)',
  '',
  '---',
  ''
];

CURRICULUM_LESSONS.forEach((lesson, idx) => {
  const num = String(idx + 1).padStart(2, '0');
  const md = renderLessonMd(lesson, idx);
  const filePath = path.join(outDir, `${num}-${lesson.id}.md`);
  fs.writeFileSync(filePath, md, 'utf8');
  masterParts.push(md);
  masterParts.push('\n---\n');
});

const masterPath = path.join(outDir, '00-gmat-focus-705-master-guide.md');
fs.writeFileSync(masterPath, masterParts.join('\n'), 'utf8');

console.log(`Exported ${CURRICULUM_LESSONS.length} individual lesson files + master guide to ${outDir}`);
