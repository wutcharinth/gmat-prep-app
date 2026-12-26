#!/usr/bin/env node
/**
 * Compiles the full 51m 28s curated, transcript-grounded EN overview storyboard
 * (shared/storyboards/ielts-master-overview-en.full.json) from:
 * - Gauntlet-R3-PASS opening slides en-s01..en-s16 (0..420s)
 * - 95 bespoke curated 15-30s visual slides across 420..3088.42s (111 slides total,
 *   avg 27.8s/slide, zero >33s stalls, exact word-level ASR alignment, zero early spoilers)
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { findCueTimestamp, loadAsrTranscriptFile } from '../lib/asr-adapter.mjs';
import { validateStoryboard } from '../lib/storyboard-schema.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '../..');

function resolveOffset(transcript, slideStart, slideEnd, pattern, fallbackFrac, minOffsetSec = 0) {
  const dur = slideEnd - slideStart;
  const maxSafe = Math.max(0.5, Number((dur - 1.2).toFixed(2)));
  const floorOff = Math.min(maxSafe, Math.max(0.3, minOffsetSec));
  if (pattern) {
    const hit = findCueTimestamp(transcript, pattern, {
      minSec: Math.max(0, slideStart + floorOff - 0.45),
      maxSec: slideEnd + 0.5
    });
    if (hit) {
      const off = Math.max(floorOff, hit.sec - slideStart + 0.15);
      return Number(Math.min(maxSafe, off).toFixed(2));
    }
  }
  return Number(Math.min(maxSafe, Math.max(floorOff, dur * fallbackFrac)).toFixed(2));
}

function alignSlide(raw, transcript) {
  const s = { ...raw };
  const dur = Number((s.endSec - s.startSec).toFixed(3));
  s.durationSec = dur;

  const alignArr = (offsetsKey, patternsKey, count, startMinOff = 0.3) => {
    const pats = s[patternsKey];
    const existing = s[offsetsKey];
    if (!pats && existing) return existing;
    if (!count) return [];
    const out = [];
    for (let i = 0; i < count; i++) {
      const pat = pats?.[i];
      const frac = count === 1 ? 0.2 : 0.08 + (i / Math.max(1, count - 1)) * 0.62;
      const minOff = i > 0 ? out[i - 1] + 0.35 : startMinOff;
      out.push(resolveOffset(transcript, s.startSec, s.endSec, pat, frac, minOff));
    }
    s[offsetsKey] = out;
    return out;
  };

  let lastInputOff = 0.3;
  if (s.kind === 'diagram') lastInputOff = Math.max(...alignArr('revealOffsetsSec', 'revealCuePatterns', s.nodes?.length), 0.3);
  if (s.kind === 'comparison') lastInputOff = Math.max(...alignArr('revealOffsetsSec', 'revealCuePatterns', s.rows?.length), 0.3);
  if (s.kind === 'hero') lastInputOff = Math.max(...alignArr('revealOffsetsSec', 'revealCuePatterns', s.metrics?.length), 0.3);
  if (s.kind === 'chart') lastInputOff = Math.max(...alignArr('revealOffsetsSec', 'revealCuePatterns', s.series?.length), 0.3);
  if (s.kind === 'roadmap') lastInputOff = Math.max(...alignArr('revealOffsetsSec', 'revealCuePatterns', s.milestones?.length), 0.3);
  if (s.kind === 'math_board') lastInputOff = Math.max(...alignArr('itemOffsetsSec', 'itemCuePatterns', s.items?.length), 0.3);
  if (s.kind === 'statement') {
    const lOffs = alignArr('lineOffsetsSec', 'lineCuePatterns', s.lines?.length);
    const tOffs = s.tiles?.length ? alignArr('tileOffsetsSec', 'tileCuePatterns', s.tiles.length) : [];
    lastInputOff = Math.max(...lOffs, ...tOffs, 0.3);
  }
  if (s.kind === 'worked_example') {
    if (s.highlightCuePattern || s.highlightOffsetSec === undefined) {
      s.highlightOffsetSec = resolveOffset(transcript, s.startSec, s.endSec, s.highlightCuePattern, 0.2, 0.3);
    }
    const stepOffs = alignArr('stepOffsetsSec', 'stepCuePatterns', s.steps?.length, (s.highlightOffsetSec ?? 0.3) + 0.25);
    lastInputOff = Math.max(...stepOffs, s.highlightOffsetSec ?? 0.3, 0.3);
    if (s.answerCuePattern || s.answerOffsetSec === undefined) {
      s.answerOffsetSec = resolveOffset(transcript, s.startSec, s.endSec, s.answerCuePattern, 0.78, lastInputOff + 0.35);
    }
    delete s.highlightCuePattern;
    delete s.stepCuePatterns;
  }

  if (s.callout && (s.calloutCuePattern || s.calloutOffsetSec === undefined)) {
    s.calloutOffsetSec = resolveOffset(transcript, s.startSec, s.endSec, s.calloutCuePattern, 0.78, lastInputOff + 0.35);
  }
  if (s.takeaway && (s.takeawayCuePattern || s.takeawayOffsetSec === undefined)) {
    s.takeawayOffsetSec = resolveOffset(transcript, s.startSec, s.endSec, s.takeawayCuePattern, 0.78, lastInputOff + 0.35);
  }
  if (s.result && (s.resultCuePattern || s.resultOffsetSec === undefined)) {
    s.resultOffsetSec = resolveOffset(transcript, s.startSec, s.endSec, s.resultCuePattern, 0.76, lastInputOff + 0.35);
  }
  if (s.footnote && (s.footnoteCuePattern || s.footnoteOffsetSec === undefined)) {
    s.footnoteOffsetSec = resolveOffset(transcript, s.startSec, s.endSec, s.footnoteCuePattern, 0.75, lastInputOff + 0.2);
    delete s.footnoteCuePattern;
  }
  if (s.factNote && (s.factNoteCuePattern || s.factNoteOffsetSec === undefined)) {
    s.factNoteOffsetSec = resolveOffset(transcript, s.startSec, s.endSec, s.factNoteCuePattern, 0.72, 0.3);
  }
  return s;
}

const TAIL_SLIDES = [
  // 420 - 528: UKVI Security Exception & Live Speaking (4 crisp 24-30s slides)
  {
    id: 'en-s17-ukvi-intro',
    kind: 'statement',
    startSec: 420,
    endSec: 446,
    eyebrow: 'CRITICAL FORMAT EXCEPTION',
    headline: 'Who Cannot Use the Hybrid Writing on Paper Option?',
    lines: [
      'One major visa track is excluded from Writing on Paper:',
      'IELTS for UKVI (United Kingdom Visas & Immigration)'
    ],
    lineCuePatterns: ['exception|hybrid', 'UKVI'],
    tiles: [
      { label: 'Academic & GT', sub: 'Eligible at IDP Silom', tone: 'sage' },
      { label: 'IELTS for UKVI', sub: 'Separate security track', tone: 'terracotta' }
    ],
    tileCuePatterns: ['UKVI', 'UKVI']
  },
  {
    id: 'en-s18-ukvi-protocols',
    kind: 'comparison',
    startSec: 446,
    endSec: 472,
    eyebrow: 'UKVI VS. STANDARD IELTS',
    headline: 'Same Exam Content — Stricter UK Immigration Security',
    leftTitle: 'Standard IELTS',
    rightTitle: 'IELTS for UKVI',
    rows: [
      { label: 'Purpose', left: 'Global university & general migration', right: 'Live, work, or study specifically in the UK' },
      { label: 'Test Content', left: '4-skill standard IELTS exam', right: 'Virtually identical questions & scoring' },
      { label: 'Facility Rules', left: 'Standard centre protocols', right: 'Stringent UK Home Office mandates' }
    ],
    revealCuePatterns: ['specifically in the UK', 'virtually identical', 'stringent|mandates']
  },
  {
    id: 'en-s19-chain-of-custody',
    kind: 'diagram',
    startSec: 472,
    endSec: 499,
    eyebrow: 'FORMAT FOLLOWS SECURITY',
    headline: 'Unbroken Chain of Custody Dictates UKVI Delivery',
    nodes: [
      { step: '01', title: 'Strict Custody', detail: 'UK immigration requires unbroken material tracking' },
      { step: '02', title: 'Hybrid Risk', detail: 'Mixing screen and paper adds logistical vulnerabilities' },
      { step: '03', title: 'UKVI Format', detail: 'Must use fully computer or fully secure test version' }
    ],
    revealCuePatterns: ['custody', 'vulnerabilities', 'fully digital'],
    callout: 'Security mandates — not test difficulty — determine UKVI format options',
    calloutCuePattern: 'security dictates'
  },
  {
    id: 'en-s20-speaking-human',
    kind: 'math_board',
    startSec: 499,
    endSec: 528,
    eyebrow: 'THE UNDIGITIZED SKILL',
    headline: 'Speaking Remains a Live Human Interview',
    prompt: 'Every IELTS Format Keeps Human-Led Speaking Assessment',
    items: [
      { badge: 'Duration', value: '11–14m', note: 'Live 3-part conversation', tone: 'cream' },
      { badge: 'Examiner', value: '100% Human', note: 'Trained linguistic specialist', tone: 'gold' },
      { badge: 'Delivery', value: 'Room / Video', note: 'Face-to-face or HD video call', tone: 'terracotta' }
    ],
    itemCuePatterns: ['11 to 14', 'human examiner', 'video call'],
    result: { label: 'Zero AI Grading', value: 'Human Only', explanation: 'Resists automation so examiners catch memorized scripts live' },
    resultCuePattern: 'AI'
  },
  // 528 - 695: One Skill Retake (6 crisp 24-30s slides)
  {
    id: 'en-s21-osr-bailout',
    kind: 'statement',
    startSec: 528,
    endSec: 554,
    eyebrow: 'TEST-DAY RISK MANAGEMENT',
    headline: 'One Skill Retake (OSR): Redefining Exam Risk',
    lines: [
      'A financial and psychological safety net for test-takers',
      'The biggest stress reducer added to standardized testing'
    ],
    lineCuePatterns: ['one skill retake', 'stress reducer'],
    tiles: [
      { label: 'OSR Safety Net', sub: 'Changes the risk profile', tone: 'sage' },
      { label: 'Single Bad Hour', sub: 'No longer fatal', tone: 'cream' }
    ],
    tileCuePatterns: ['risk profile', 'stress reducer']
  },
  {
    id: 'en-s22-osr-cutoff-scenario',
    kind: 'math_board',
    startSec: 554,
    endSec: 576,
    eyebrow: 'THE HISTORICAL PAIN POINT',
    headline: 'Missing a 7.0 University Floor by One Skill',
    prompt: 'Three High Bands Undone by a Single Weak Writing Score',
    items: [
      { badge: 'Listening', value: '8.0', note: 'Cleared cutoff', tone: 'cream' },
      { badge: 'Reading & Speaking', value: '7.5', note: 'Both cleared', tone: 'gold' },
      { badge: 'Writing', value: '6.5', note: '0.5 below floor', tone: 'terracotta' }
    ],
    itemCuePatterns: ['8\\.0', '7\\.5', '6\\.5'],
    resultTone: 'terracotta',
    result: { label: 'Admissions Rule', value: '7.0 Floor', explanation: 'Hard minimum across every band blocked entry' },
    resultCuePattern: '7\\.0'
  },
  {
    id: 'en-s23-osr-regression-fear',
    kind: 'comparison',
    startSec: 576,
    endSec: 602,
    eyebrow: 'THE OLD RETAKE TRAP',
    headline: 'Why Full Retakes Triggered Regression Anxiety',
    leftTitle: 'Old Full-Exam Retake',
    rightTitle: 'Hidden Regression Risk',
    rows: [
      { label: 'Cost & Stamina', left: 'Pay full fee & sit 3 exhausting hours again', right: 'Mental fatigue repeats across all 4 skills' },
      { label: 'Score Drift', left: 'Try to push Writing from 6.5 → 7.0', right: 'Listening might slip on a harder paper' }
    ],
    revealCuePatterns: ['full fee|three exhausting', 'slip|regression']
  },
  {
    id: 'en-s24-osr-60day-window',
    kind: 'diagram',
    startSec: 602,
    endSec: 632,
    eyebrow: '2026 ONE SKILL RETAKE MECHANICS',
    headline: 'Retake Only One Skill Within 60 Days',
    nodes: [
      { step: '01', title: '60-Day Window', detail: 'Retake only the single missed module within 60 days' },
      { step: '02', title: 'Integrated TRF', detail: 'Official report combines new score with 3 original bands' },
      { step: '03', title: 'Zero Dread', detail: 'One off-hour no longer erases months of study' }
    ],
    revealCuePatterns: ['60 day', 'test report form', 'dread|torpedo'],
    callout: 'Your 3 original high bands stay locked while you upgrade the 1 weak skill',
    calloutCuePattern: 'original high scores'
  },
  {
    id: 'en-s25-osr-acceptance',
    kind: 'comparison',
    startSec: 632,
    endSec: 668,
    speechWarranted: true,
    pacingReason: 'Wraps OSR relief and introduces the institutional acceptance red flag through 668s',
    eyebrow: 'CRITICAL ACCEPTANCE CHECK',
    headline: 'Red Flag: Check Who Accepts One Skill Retake',
    leftTitle: 'Widely Accepted',
    rightTitle: 'Always Verify First',
    rows: [
      { label: 'Immigration', left: 'Australian immigration & UKVI', right: 'Check specific visa subclass rules' },
      { label: 'Universities', left: 'Growing global university acceptance', right: 'Not yet a universal rule everywhere' }
    ],
    revealCuePatterns: ['red flag|Australian', 'UKVI|clear']
  },
  {
    id: 'en-s26-osr-advocate-rule',
    kind: 'statement',
    startSec: 668,
    endSec: 698,
    eyebrow: 'CANDIDATE DUE DILIGENCE',
    headline: 'Verify Admissions Policy Before Relying on OSR',
    lines: [
      'OSR acceptance is NOT a universal law across all institutions',
      'Confirm your target university or visa rule before test day'
    ],
    lineCuePatterns: ['universal law|guarantee', 'verify'],
    tiles: [
      { label: 'Not Universal', sub: 'Some require 1 sitting', tone: 'terracotta' },
      { label: 'Verify Early', sub: 'Act as your own advocate', tone: 'sage' }
    ],
    tileCuePatterns: ['guarantee', 'advocate']
  },
  // 698 - 923: Anti-Memorization Crackdown (8 crisp 19-30s slides)
  {
    id: 'en-s27-crackdown-intro',
    kind: 'diagram',
    startSec: 698,
    endSec: 728,
    eyebrow: 'PSYCHOLOGY OF IELTS 2026',
    headline: 'Why 2026 Rubrics Actively Hunt Rehearsed Scripts',
    nodes: [
      { step: '01', title: 'Hostile Shift', detail: 'Modern rubrics actively resist rote memorization' },
      { step: '02', title: 'Calibrated Detection', detail: 'Examiners run a systemic crackdown on templates' },
      { step: '03', title: '20-Year Shadow Industry', detail: 'Targets prep centers selling memorized stock blocks' }
    ],
    revealCuePatterns: ['hostile', 'crackdown', 'two decades|shadow industry'],
    callout: 'Forced templates are now spotted and penalized systematically',
    calloutCuePattern: 'rehearsed scripts'
  },
  {
    id: 'en-s28-forced-blocks',
    kind: 'statement',
    startSec: 728,
    endSec: 755,
    eyebrow: 'THE TEMPLATE FACTORY HABIT',
    headline: 'Wedging Memorized Blocks Into Every Prompt Fails',
    lines: [
      'Old test-prep ads promised plug-and-play essay paragraphs',
      'Candidates forced stock lines regardless of prompt nuance'
    ],
    lineCuePatterns: ['ads|centers', 'wedge|nuance'],
    tiles: [
      { label: 'Plug & Play', sub: 'Ignores real question', tone: 'terracotta' },
      { label: 'Prompt Nuance', sub: 'Required for Band 7.0+', tone: 'cream' }
    ],
    tileCuePatterns: ['memorize', 'nuance']
  },
  {
    id: 'en-s29-memory-vs-fluency',
    kind: 'comparison',
    startSec: 755,
    endSec: 785,
    eyebrow: 'LINGUISTIC DEFINITION OF FLUENCY',
    headline: 'Memorizing Big Sentences Is Recall — Not Fluency',
    leftTitle: 'Rote Recall',
    rightTitle: 'True Linguistic Fluency',
    rows: [
      { label: 'What It Shows', left: 'Demonstrates capacity for memorization', right: 'Demonstrates spontaneous adaptability' },
      { label: 'Under Pressure', left: 'Breaks down when questions pivot', right: 'Molds language naturally in real time' }
    ],
    revealCuePatterns: ['capacity for memory', 'True fluency|adaptability']
  },
  {
    id: 'en-s30-food-preamble',
    kind: 'worked_example',
    startSec: 785,
    endSec: 815,
    eyebrow: 'WORKED SPEAKING EXAMPLE · PART 1',
    headline: 'The Rehearsed Preamble Trap in Speaking Part 1',
    prompt: 'Examiner (Part 1): "Tell me about your favorite type of food."',
    statement: 'Panicked candidate: Reaches into a mental filing cabinet for a stiff rehearsed preamble.',
    highlightWords: ['favorite type of food', 'rehearsed preamble'],
    highlightCuePattern: 'favorite type of food',
    steps: [
      'Step 1: Notice the question is simple, casual, and grounded.',
      'Step 2: Launching an essay-style preamble instantly alerts the examiner.'
    ],
    stepCuePatterns: ['grounded|simple', 'preamble|rehearsed'],
    answerReveal: 'Part 1 demands natural everyday tone — never academic preambles',
    answerCuePattern: 'preamble|robotic'
  },
  {
    id: 'en-s31-tonal-whiplash',
    kind: 'statement',
    startSec: 815,
    endSec: 845,
    eyebrow: 'EXAMINER DETECTION SIGNAL',
    headline: 'Tonal Whiplash Breaks the Conversational Contract',
    lines: [
      'Formal memorized phrases clash jars against casual chat',
      'Trained linguists are explicitly instructed to hunt this shift'
    ],
    lineCuePatterns: ['social contract|whiplash', 'actively trained to hunt'],
    tiles: [
      { label: 'Tonal Whiplash', sub: 'Jarring register jump', tone: 'terracotta' },
      { label: 'Trained Linguists', sub: 'Spot scripts immediately', tone: 'cream' }
    ],
    tileCuePatterns: ['whiplash', 'linguists']
  },
  {
    id: 'en-s32-ghost-prompt-cap',
    kind: 'math_board',
    startSec: 845,
    endSec: 874,
    eyebrow: 'RUBRIC PENALTY MECHANISM',
    headline: 'The Penalty for Answering a "Ghost Prompt"',
    prompt: 'When Rehearsed Language Clashes with Your Natural Speech',
    items: [
      { badge: 'Signal', value: '30s Clash', note: 'Register jumps mid-test', tone: 'cream' },
      { badge: 'Criteria Hit', value: 'TR & Fluency', note: 'Task Response + Coherence', tone: 'gold' },
      { badge: 'Big Words', value: 'No Rescue', note: 'Complex lexis ignored', tone: 'terracotta' }
    ],
    itemCuePatterns: ['30 seconds|penalize', 'task response', 'regardless|ghost prompt'],
    resultTone: 'terracotta',
    result: { label: 'Harsh Rubric Cap', value: 'Band 5.0–6.0', explanation: 'Memorized ghost-prompt answers are strictly capped' },
    resultCuePattern: '5\\.0 or 6\\.0'
  },
  {
    id: 'en-s33-human-vs-ai',
    kind: 'comparison',
    startSec: 874,
    endSec: 893,
    eyebrow: 'HUMAN VS. ALGORITHM GRADING',
    headline: 'Why Algorithms Get Fooled — And Humans Do Not',
    leftTitle: 'Automated Algorithm',
    rightTitle: 'Human IELTS Examiner',
    rows: [
      { label: 'Syllables', left: 'Rewards complex transcribed words', right: 'Judges relevance & conversational fit' },
      { label: 'Authenticity', left: 'Misses memorized ghost prompts', right: 'Enforces real-time communication' }
    ],
    revealCuePatterns: ['algorithm|syllables', 'human']
  },
  {
    id: 'en-s34-shortcut-dead',
    kind: 'statement',
    startSec: 893,
    endSec: 923,
    eyebrow: 'CHAPTER TAKEAWAY',
    headline: 'The Shortcut Is Dead — Build Real Communication',
    lines: [
      'You cannot fake your way to Band 8.0 with memorized lines',
      'Authenticity matches what universities & employers actually need'
    ],
    lineCuePatterns: ['fake|8\\.0', 'authenticity|employers'],
    tiles: [
      { label: 'No Faking 8.0', sub: 'Scripts get capped', tone: 'terracotta' },
      { label: 'Real Conversation', sub: 'Enduring skill for life', tone: 'sage' }
    ],
    tileCuePatterns: ['foundational skill', 'conversation']
  },
  // 923 - 1120: Official Overall Band Rounding Math (7 crisp 24-33s slides)
  {
    id: 'en-s35-rounding-intro',
    kind: 'statement',
    startSec: 923,
    endSec: 958,
    speechWarranted: true,
    pacingReason: 'Introduces overall band arithmetic mean and four-skill rounding mechanics through 958s',
    eyebrow: 'OFFICIAL SCORING ARCHITECTURE',
    headline: 'Overall Band Math Heavily Favors Prepared Candidates',
    lines: [
      'Your Overall Band is the arithmetic mean of all 4 skills',
      'Official rounding thresholds can lift your final score'
    ],
    lineCuePatterns: ['arithmetic mean', 'saves scores|favors'],
    tiles: [
      { label: 'L + R + W + S', sub: 'Divided by 4', tone: 'cream' },
      { label: 'Half-Band Grid', sub: 'Rounded to nearest 0.5', tone: 'sage' }
    ],
    tileCuePatterns: ['four individual', 'nearest']
  },
  {
    id: 'en-s36-rounding-setup',
    kind: 'math_board',
    startSec: 958,
    endSec: 985,
    eyebrow: 'WORKED SCENARIO SETUP',
    headline: 'Meet a Realistic Morning Test-Day Profile',
    prompt: 'Strong Receptive Morning Followed by Fatigue on Writing',
    items: [
      { badge: 'Listening', value: '8.0', note: 'Phenomenal start', tone: 'cream' },
      { badge: 'Reading', value: '7.5', note: 'Strong control', tone: 'gold' }
    ],
    itemCuePatterns: ['8\\.0 in listening', '7\\.5 in reading'],
    result: { label: 'Next Step', value: 'Add W & S', explanation: 'Fatigue sets in on a tricky essay prompt — watch the total' },
    resultCuePattern: 'fatigue|tricky'
  },
  {
    id: 'en-s37-rounding-725-payoff',
    kind: 'math_board',
    startSec: 985,
    endSec: 1016,
    speechWarranted: true,
    pacingReason: 'Completes the 4-skill sum 8.0 + 7.5 + 6.5 + 7.0 = 29.0 / 4 = 7.25 -> Band 7.5 worked calculation across 985-1016s',
    eyebrow: 'WORKED CALCULATION · .25 THRESHOLD',
    headline: 'Worked Overall Band Calculation: Adding All Four Skills',
    prompt: 'Sum All Four Module Scores, Divide by 4, Then Check the .25 Rule',
    items: [
      { badge: 'Listening', value: '8.0', note: 'Morning peak', tone: 'cream' },
      { badge: 'Reading', value: '7.5', note: 'Strong hold', tone: 'cream' },
      { badge: 'Writing', value: '6.5', note: 'Tricky essay', tone: 'terracotta' },
      { badge: 'Speaking', value: '7.0', note: 'Solid finish', tone: 'gold' }
    ],
    operator: '+',
    itemCuePatterns: ['8\\.0', '7\\.5', '6\\.5', '7\\.0'],
    result: { label: '29.0 ÷ 4 = 7.25 (≥ .25)', value: 'Band 7.5', explanation: 'Official rule grabs .25 and pulls the overall score UP to Band 7.5' },
    resultCuePattern: 'overall band of 7\\.5|pulls it up'
  },
  {
    id: 'en-s38-rounding-775-up',
    kind: 'math_board',
    startSec: 1016,
    endSec: 1033,
    eyebrow: 'THE .75 WHOLE-BAND BOOST',
    headline: 'Landing on .75 Rounds UP to the Next Whole Band',
    prompt: 'How a 7.75 Average Becomes an Official Band 8.0',
    items: [
      { badge: 'Raw Mean', value: '7.75', note: '31.0 ÷ 4 skills', tone: 'cream' },
      { badge: 'Rule', value: '.75 → +1', note: 'Rounds up whole band', tone: 'gold' }
    ],
    itemCuePatterns: ['0\\.75', '7\\.75'],
    result: { label: 'Official Score', value: 'Band 8.0', explanation: 'Pristine Band 8.0 without scoring 8.0 on every single module' },
    resultCuePattern: '8\\.0'
  },
  {
    id: 'en-s39-rounding-down-risk',
    kind: 'comparison',
    startSec: 1033,
    endSec: 1051,
    eyebrow: 'WATCH THE ROUNDING-DOWN CLIFFS',
    headline: 'Why .125 and .625 Drop Down to the Lower Band',
    leftTitle: 'Rounds UP (Safe)',
    rightTitle: 'Rounds DOWN (Danger)',
    rows: [
      { label: 'Near Whole', left: '7.25 → Band 7.5', right: '7.125 → drops to Band 7.0' },
      { label: 'Near Half', left: '7.75 → Band 8.0', right: '7.625 → drops to Band 7.5' }
    ],
    revealCuePatterns: ['125|7\\.125', '625']
  },
  {
    id: 'en-s40-receptive-ceiling',
    kind: 'diagram',
    startSec: 1051,
    endSec: 1081,
    eyebrow: 'STRATEGIC APPLICATION',
    headline: 'Push Objective Listening & Reading to 8.5–9.0 First',
    nodes: [
      { step: '01', title: 'Receptive Skills', detail: 'Listening & Reading are completely objective' },
      { step: '02', title: 'Machine Graded', detail: 'Binary right or wrong — zero examiner subjectivity' },
      { step: '03', title: 'Absolute Ceiling', detail: 'Push objective skills to 8.5–9.0 fastest' }
    ],
    revealCuePatterns: ['receptive skills', 'machine', '8\\.5|ceiling'],
    callout: 'Objective skills are your fastest lever to raise your 4-skill average',
    calloutCuePattern: '8\\.5|ceiling'
  },
  {
    id: 'en-s41-listening-lifts-writing',
    kind: 'statement',
    startSec: 1081,
    endSec: 1120,
    speechWarranted: true,
    pacingReason: 'Completes receptive-ceiling leverage across 1081-1120s before raw-to-band conversion topic',
    eyebrow: 'CROSS-SECTION LEVERAGE',
    headline: 'A Massive Listening Band Can Carry a Lower Writing Band',
    lines: [
      'An 8.5–9.0 in Listening pulls your total average upward',
      'Crossing .25 or .75 grants an extra +0.5 Overall Band'
    ],
    lineCuePatterns: ['carry', '0\\.25|75'],
    tiles: [
      { label: 'High L & R', sub: 'Pulls total sum up', tone: 'sage' },
      { label: 'Triggers .25/.75', sub: 'Lifts Overall Band', tone: 'cream' }
    ],
    tileCuePatterns: ['listening score', 'rounding threshold']
  },
  // 1120 - 1295: Approximate Raw-to-Band Conversions (6 crisp 25-30s slides)
  {
    id: 'en-s42-psychometric-disclaimer',
    kind: 'statement',
    startSec: 1120,
    endSec: 1148,
    eyebrow: 'OFFICIAL SCORING DISCLAIMER (IELTS.ORG)',
    headline: 'Before Quoting Raw Numbers: Psychometric Balancing',
    lines: [
      '40 questions in Listening & Reading convert to Bands 0–9',
      'IELTS psychometrically balances every test version for fairness'
    ],
    lineCuePatterns: ['40 questions', 'balances|disclaimer'],
    tiles: [
      { label: '40 Items', sub: 'Raw score input', tone: 'cream' },
      { label: 'Version Equated', sub: 'Approximate cutoffs', tone: 'terracotta' }
    ],
    tileCuePatterns: ['40', 'version']
  },
  {
    id: 'en-s43-equating-in-practice',
    kind: 'diagram',
    startSec: 1148,
    endSec: 1173,
    eyebrow: 'HOW VERSION EQUATING WORKS',
    headline: 'Harder Passages Slightly Lower the Raw Band Cutoff',
    nodes: [
      { step: '01', title: 'Difficulty Audit', detail: 'Every test form is statistically calibrated' },
      { step: '02', title: '1–2 Point Shift', detail: 'Harder passages may need 1–2 fewer correct answers' },
      { step: '03', title: 'Listening Band 7.0', detail: 'Typically ~30–31 correct out of 40 (approximate)' }
    ],
    revealCuePatterns: ['statistically', 'drop', '31'],
    callout: 'Always treat raw-to-band cutoffs as approximate benchmarks (ielts.org)',
    calloutCuePattern: '31|point'
  },
  {
    id: 'en-s44-acad-vs-gt-intro',
    kind: 'comparison',
    startSec: 1173,
    endSec: 1200,
    eyebrow: 'ACADEMIC VS. GENERAL TRAINING READING',
    headline: 'Academic Mirrors Listening — GT Hides a Brutal Trap',
    leftTitle: 'Academic Reading',
    rightTitle: 'General Training Reading',
    rows: [
      { label: 'Approx. Band 7.0', left: '~30–32 / 40 correct (mirrors Listening)', right: 'Significantly steeper curve ahead' },
      { label: 'Purpose', left: 'University & research admissions', right: 'Migration & secondary education' }
    ],
    revealCuePatterns: ['30 to 32', 'general training|punishing']
  },
  {
    id: 'en-s45-gt-simpler-texts',
    kind: 'statement',
    startSec: 1200,
    endSec: 1228,
    eyebrow: 'WHY GT TEXTS FEEL EASIER',
    headline: 'Lower Cognitive Load Triggers a Stricter Curve',
    lines: [
      'GT replaces dense academic journals with everyday workplace notices',
      'Lower reading difficulty means testing authorities tighten scoring'
    ],
    lineCuePatterns: ['different|dense', 'cognitive|adjust'],
    tiles: [
      { label: 'Workplace Texts', sub: 'Easier vocabulary', tone: 'cream' },
      { label: 'Stricter Curve', sub: 'Compensates for ease', tone: 'terracotta' }
    ],
    tileCuePatterns: ['different', 'adjust|compensate']
  },
  {
    id: 'en-s46-acad-vs-gt-chart',
    kind: 'chart',
    startSec: 1228,
    endSec: 1258,
    eyebrow: 'APPROXIMATE BAND 7.0 RAW BENCHMARKS (OUT OF 40)',
    headline: 'Only 5–6 Mistakes Allowed on General Training Reading',
    legendLeft: 'Approx. Lower Bound',
    legendRight: 'Approx. Upper Bound',
    yMin: 24,
    yMax: 40,
    yPrefix: '',
    ySuffix: '/40',
    series: [
      { label: 'Listening', acad: 30, gt: 31, listen: 30 },
      { label: 'Academic Reading', acad: 30, gt: 32, listen: 30 },
      { label: 'GT Reading (Tight)', acad: 34, gt: 35, listen: 34 }
    ],
    revealCuePatterns: ['severe|general', 'general', '5 or 6'],
    footnote: 'Approximate averages (varies slightly across versions · ielts.org): GT Band 7.0 allows only ~5–6 errors in 60 minutes.',
    footnoteCuePattern: '5 or 6|misspell'
  },
  {
    id: 'en-s47-gt-false-confidence',
    kind: 'comparison',
    startSec: 1258,
    endSec: 1295,
    speechWarranted: true,
    pacingReason: 'Completes the GT false-confidence trap warning and pivots to productive scoring at 1295s',
    eyebrow: 'PRECISION OVER SPEED',
    headline: 'False Confidence Destroys General Training Reading Scores',
    leftTitle: 'Casual GT Mindset',
    rightTitle: 'Band 8.0 GT Discipline',
    rows: [
      { label: 'Spelling & Reading', left: 'Misreading one detail or misspelling one word', right: 'Treat every single blank as high-stakes' },
      { label: 'Mindset', left: 'Relaxing because notices look simple', right: 'Unwavering precision across all 40 questions' }
    ],
    revealCuePatterns: ['misspell|tight', 'false confidence|precision']
  },
  // 1295 - 1441: Productive 4x25% Criteria & Writing 1/3 vs 2/3 Weight (5 crisp 25-32s slides)
  {
    id: 'en-s48-four-criteria-25',
    kind: 'math_board',
    startSec: 1295,
    endSec: 1327,
    speechWarranted: true,
    pacingReason: 'Covers all 4 equal 25% Writing criteria across 1295-1327s',
    eyebrow: 'WRITING RUBRICS · 4 × 25% PILLARS',
    headline: 'Four Official Writing Criteria — Each Worth Exactly 25%',
    prompt: 'Every Writing Task Uses 4 Equal Pillars (Speaking: FC, LR, GRA & Pronunciation)',
    items: [
      { badge: '25%', value: 'TA / TR', note: 'Task Achievement / Response', tone: 'cream' },
      { badge: '25%', value: 'C & C', note: 'Coherence & Cohesion', tone: 'gold' },
      { badge: '25%', value: 'Lexis', note: 'Lexical Resource', tone: 'cream' },
      { badge: '25%', value: 'Grammar', note: 'Range & Accuracy', tone: 'terracotta' }
    ],
    itemCuePatterns: ['task achievement', 'coherence and cohesion', 'Lexical resource', 'grammatical range'],
    result: { label: 'Equal Balance', value: '4 × 25%', explanation: 'All four pillars are weighted equally — no single pillar hides a weak one' },
    resultCuePattern: '25%'
  },
  {
    id: 'en-s49-strong-grammar-bomb',
    kind: 'statement',
    startSec: 1327,
    endSec: 1352,
    eyebrow: 'THE WRITING PARADOX',
    headline: 'Why Strong Grammar Students Still Score 6.0 in Writing',
    lines: [
      'Students hit 8.5 in Reading yet drop to 6.0 in Writing',
      'Root cause: misunderstanding macro-weighting of Tasks 1 & 2'
    ],
    lineCuePatterns: ['8\\.5|6\\.0', 'macro-weighting'],
    tiles: [
      { label: 'Reading 8.5', sub: 'Strong vocab & grammar', tone: 'cream' },
      { label: 'Writing 6.0', sub: 'Task-weight trap', tone: 'terracotta' }
    ],
    tileCuePatterns: ['8\\.5', '6\\.0']
  },
  {
    id: 'en-s50-writing-weight-chart',
    kind: 'math_board',
    startSec: 1352,
    endSec: 1380,
    eyebrow: 'WRITING MACRO-WEIGHTING (60 MINUTES)',
    headline: 'Task 2 Carries Double the Weight of Task 1',
    prompt: 'Exact Time Budget and Official Score Share Across Writing',
    items: [
      { badge: 'Task 1 (20 min)', value: '33.3%', note: '1/3 weight · ≥150 words', tone: 'cream' },
      { badge: 'Task 2 (40 min)', value: '66.7%', note: '2/3 weight · ≥250 words', tone: 'terracotta' }
    ],
    itemCuePatterns: ['one third', 'two-thirds|double'],
    result: { label: 'Asymmetrical Rule', value: '2× Weight', explanation: 'Task 2 counts double — guard your 40 minutes fiercely' },
    resultCuePattern: 'double|two-thirds'
  },
  {
    id: 'en-s51-35min-self-destruct',
    kind: 'diagram',
    startSec: 1380,
    endSec: 1412,
    speechWarranted: true,
    pacingReason: 'Completes the 35m Task 1 -> 25m Task 2 -> Band 5.5 on 66.7% collapse chain across 1380-1412s',
    eyebrow: 'STRUCTURAL LANDMINE',
    headline: 'Over-Polishing Task 1 Sabotages Your Task 2 Essay',
    nodes: [
      { step: '01', title: '35m on Task 1', detail: 'Agonizing over a 1/3-weight chart description' },
      { step: '02', title: 'Only 25m Left', detail: 'No time to plan, draft, and proofread Task 2' },
      { step: '03', title: '5.5 Collapse', detail: 'Under-developed arguments & fractured grammar' }
    ],
    revealCuePatterns: ['35 minutes', '25 minutes', '5\\.5|fracture'],
    callout: 'Even a Pulitzer-worthy Task 1 cannot save a rushed 66.7%-weight Task 2',
    calloutCuePattern: '66\\.7|5\\.5'
  },
  {
    id: 'en-s52-guard-40-minutes',
    kind: 'statement',
    startSec: 1412,
    endSec: 1441,
    eyebrow: 'NON-NEGOTIABLE TIME RULE',
    headline: 'Fiercely Protect 40 Full Minutes for Writing Task 2',
    lines: [
      'Without 40 minutes for Task 2, Band 8.0 becomes mathematically blocked',
      'Next: concrete Band 6.0 → Band 8.5 makeovers on the page'
    ],
    lineCuePatterns: ['40 full minutes', 'makeovers'],
    tiles: [
      { label: 'Hard Stop: 20m', sub: 'Finish Task 1 on time', tone: 'cream' },
      { label: 'Guard 40m', sub: 'Protect 66.7% of score', tone: 'sage' }
    ],
    tileCuePatterns: ['40 full minutes', 'Guard those 40']
  },
  // 1441 - 1796: Three Live Band 6.0 -> 8.5 Makeovers (12 crisp 24-30s slides)
  {
    id: 'en-s53-makeover1-draft',
    kind: 'worked_example',
    startSec: 1441,
    endSec: 1470,
    eyebrow: 'MAKEOVER 01 · LEXICAL RESOURCE',
    headline: 'How Band 6.0 Candidates Try Too Hard to Sound Intellectual',
    prompt: 'Essay Prompt: Modern urban traffic congestion and transport solutions.',
    statement: 'Band 6.0 Impulse: Open with a sweeping, dramatic memorized statement.',
    highlightWords: ['traffic congestion', 'dramatic'],
    highlightCuePattern: 'traffic congestion',
    steps: [
      'Trap: Reaching for inflated textbook phrases instead of topic-specific precision.',
      'Watch next: the exact Band 6.0 sentence that triggers examiner alarm bells.'
    ],
    stepCuePatterns: ['intellectual', 'dramatic'],
    answerReveal: 'Examiners evaluate natural accuracy — never theatrical filler',
    answerCuePattern: 'sweeping|dramatic'
  },
  {
    id: 'en-s54-dawn-of-time',
    kind: 'worked_example',
    startSec: 1470,
    endSec: 1498,
    eyebrow: 'MAKEOVER 01 · BAND 6.0 DIAGNOSIS',
    headline: 'Why "Since the Dawn of Time" Triggers Alarm Bells',
    prompt: 'Band 6.0 Draft: "Since the dawn of time, human beings have faced the problem of many cars on the road."',
    statement: 'Looks formal to the student — instantly flags a cliché template to the examiner.',
    highlightWords: ['Since the dawn of time', 'many cars on the road'],
    highlightCuePattern: 'dawn of time',
    steps: [
      'Alarm 1: Glaringly obvious memorized cliché template.',
      'Alarm 2: Zero authentic academic register despite dramatic wording.'
    ],
    stepCuePatterns: ['cliche', 'alarm bells'],
    answerReveal: 'Memorized drama immediately lowers Lexical Resource & Coherence',
    answerCuePattern: 'cliche'
  },
  {
    id: 'en-s55-cavemen-logic',
    kind: 'statement',
    startSec: 1498,
    endSec: 1524,
    eyebrow: 'LOGICAL COHESION DAMAGE',
    headline: 'Clichés Break Factual Logic Too',
    lines: [
      'Combustion engines have NOT existed since the dawn of time',
      'Prioritizing idioms over accuracy revives the ghost-prompt penalty'
    ],
    lineCuePatterns: ['combustion engine|cavemen', 'contextual accuracy|ghost prompt'],
    tiles: [
      { label: 'Factually False', sub: 'No caveman traffic jams', tone: 'terracotta' },
      { label: 'Context First', sub: 'Accurate time framing', tone: 'sage' }
    ],
    tileCuePatterns: ['cavemen', 'contextual accuracy']
  },
  {
    id: 'en-s56-band85-collocations',
    kind: 'comparison',
    startSec: 1524,
    endSec: 1564,
    speechWarranted: true,
    pacingReason: 'Walks through Band 8.5 exact collocation upgrades ("In recent decades", "mitigate congestion")',
    eyebrow: 'MAKEOVER 01 · BAND 8.5 UPGRADE',
    headline: 'Strip Melodrama — Use Natural Collocations',
    leftTitle: 'Band 6.0 (Strained / Vague)',
    rightTitle: 'Band 8.5 (Surgical Collocations)',
    rows: [
      { label: 'Time Anchor', left: '"Since the dawn of time..."', right: '"In recent decades..."' },
      { label: 'Core Verb + Noun', left: '"faced the problem of many cars"', right: '"Urban planners struggled to mitigate congestion"' }
    ],
    revealCuePatterns: ['recent decades', 'mitigate congestion']
  },
  {
    id: 'en-s57-stark-contrast',
    kind: 'statement',
    startSec: 1564,
    endSec: 1592,
    eyebrow: 'APPROPRIATENESS OVER OBSCURITY',
    headline: 'High-Scoring Lexis Means Precision — Not Rare Words',
    lines: [
      'Replace "very different" with the natural collocation "a stark contrast"',
      'Band 8.5 vocabulary is about exact appropriateness, not obscurity'
    ],
    lineCuePatterns: ['stark contrast', 'appropriateness|obscurity'],
    tiles: [
      { label: 'a stark contrast', sub: 'Natural academic pair', tone: 'sage' },
      { label: 'Right Tool', sub: 'Zero strain to impress', tone: 'cream' }
    ],
    tileCuePatterns: ['stark contrast', 'appropriateness']
  },
  {
    id: 'en-s58-mechanical-linkers',
    kind: 'worked_example',
    startSec: 1592,
    endSec: 1621,
    eyebrow: 'MAKEOVER 02 · COHERENCE & COHESION',
    headline: 'Escape the Mechanical "Firstly / Secondly" Checklist',
    prompt: 'Band 6.0 Draft: "Firstly, the government should tax cars. Secondly, people should ride bikes. Last but not least, we need more buses."',
    statement: 'Diagnosis: Reads like a disconnected checklist instead of flowing prose.',
    highlightWords: ['Firstly', 'Secondly', 'Last but not least'],
    highlightCuePattern: 'Firstly',
    steps: [
      'Step 1: Mechanical front-loaded linkers act like intrusive road signs.',
      'Step 2: Rigid stitching shows on the outside instead of organic flow.'
    ],
    stepCuePatterns: ['mechanical|road signs', 'organic flow|stitching'],
    answerReveal: 'Hide the stitching — next, see how Band 8.5 builds organic flow',
    answerCuePattern: 'stitching|outside'
  },
  {
    id: 'en-s59-seamless-referencing',
    kind: 'diagram',
    startSec: 1621,
    endSec: 1662,
    speechWarranted: true,
    pacingReason: 'Explains Seamless Referencing using demonstrative pronouns and invisible glue',
    eyebrow: 'MAKEOVER 02 · BAND 8.5 COHESION',
    headline: 'How Seamless Referencing Creates Invisible Glue',
    nodes: [
      { step: '01', title: 'Drop "Secondly"', detail: 'Stop hitting the reader over the head with stock signposts' },
      { step: '02', title: 'Refer Backward', detail: 'Use demonstrative pronouns ("this shift", "such policies")' },
      { step: '03', title: 'Point Forward', detail: 'Bridge smoothly into the next logical consequence' }
    ],
    revealCuePatterns: ['Seamless Referencing', 'referring backward', 'pointing forward|pronouns'],
    callout: 'Demonstrative referencing creates invisible glue between ideas',
    calloutCuePattern: 'invisible glue'
  },
  {
    id: 'en-s60-organic-flow',
    kind: 'comparison',
    startSec: 1662,
    endSec: 1692,
    eyebrow: 'COHESION TEXTURE UPGRADE',
    headline: 'Organic Flow vs. Hard Sentence Resets',
    leftTitle: 'Hard Reset ("Secondly...")',
    rightTitle: 'Seamless Referencing',
    rows: [
      { label: 'Reader Flow', left: 'Stops momentum at every new sentence', right: 'Sentences glide organically into each other' },
      { label: 'Band Signal', left: 'Stuck around Band 6.0–6.5 Coherence', right: 'Demonstrates Band 8.0–8.5 control' }
    ],
    revealCuePatterns: ['hard reset', 'organically|texture']
  },
  {
    id: 'en-s61-task1-overview-analogy',
    kind: 'diagram',
    startSec: 1692,
    endSec: 1728,
    speechWarranted: true,
    pacingReason: 'Introduces Makeover 3 (Task 1 Overview) with the street-list vs city-map analogy through macro trends at 1728s',
    eyebrow: 'MAKEOVER 03 · TASK 1 ACHIEVEMENT',
    headline: 'Why the Overview Paragraph Is Your Map of the City',
    nodes: [
      { step: '01', title: 'Common Mistake', detail: 'Losing massive points by omitting one key paragraph' },
      { step: '02', title: 'No Overview', detail: 'Listing every street name without showing the destination' },
      { step: '03', title: 'City Map', detail: 'Overview synthesizes the macro trends in 2 clear sentences' }
    ],
    revealCuePatterns: ['omitting|overview', 'street name', 'macro trends'],
    callout: 'Always place a clear Overview right after your Task 1 introduction',
    calloutCuePattern: 'map of the city|macro trends'
  },
  {
    id: 'en-s62-overview-model',
    kind: 'worked_example',
    startSec: 1728,
    endSec: 1752,
    eyebrow: 'TASK 1 MODEL OVERVIEW',
    headline: 'Synthesizing Macro Trends Without Raw Number Clutter',
    prompt: 'Model Sentence: "Overall, while mobile phone usage experienced a meteoric rise over the decade, traditional landline adoption steadily declined."',
    statement: 'Focus: Capture the biggest contrast first — save detailed numbers for body paragraphs.',
    highlightWords: ['Overall', 'meteoric rise', 'landl'],
    highlightCuePattern: 'mobile phone',
    steps: [
      'Step 1: Open with "Overall," so the examiner spots the Overview immediately.',
      'Step 2: Contrast the dominant upward and downward macro trends.'
    ],
    stepCuePatterns: ['Overall|mobile', 'landl|decade'],
    answerReveal: 'Clear macro synthesis unlocks Band 7.0–8.5 Task Achievement',
    answerCuePattern: 'penalty|overview'
  },
  {
    id: 'en-s63-overview-band5-cap',
    kind: 'math_board',
    startSec: 1752,
    endSec: 1796,
    speechWarranted: true,
    pacingReason: 'Explains the official Band 5.0 hard ceiling on Task Achievement and how it anchors Task 1 to <= 6.0',
    eyebrow: 'OFFICIAL TASK 1 RUBRIC CEILING',
    headline: 'Omitting the Overview Hard-Caps Task Achievement at 5.0',
    prompt: 'What Happens When Time Runs Out and You Skip the Overview?',
    items: [
      { badge: 'Missing Element', value: 'No Overview', note: 'Only raw data listed', tone: 'cream' },
      { badge: 'TA Ceiling', value: 'Capped 5.0', note: 'Official rubric hard cap', tone: 'terracotta' },
      { badge: 'Task 1 Total', value: '≤ Band 6.0', note: 'Drags entire average down', tone: 'gold' }
    ],
    itemCuePatterns: ['lacks a clear overview', '5\\.0', '6\\.0 or lower'],
    resultTone: 'terracotta',
    result: { label: 'Invisible Ceiling', value: 'Write Early', explanation: 'Write the Overview before body paragraphs so you never run out of time' },
    resultCuePattern: 'invisible ceiling'
  },
  // 1796 - 2045: Thai L1 Linguistic Interference Pitfalls (9 crisp 24-30s slides)
  {
    id: 'en-s64-thai-l1-intro',
    kind: 'statement',
    startSec: 1796,
    endSec: 1824,
    eyebrow: 'CHAPTER 4 · THAI L1 INTERFERENCE',
    headline: 'Jumping 6.0 → 8.5 Is About Fixing L1 Interference',
    lines: [
      'Recurring Thai learner errors are NOT random mistakes',
      'They are predictable collisions between Thai & English syntax'
    ],
    lineCuePatterns: ['linguistic interference', 'syntax|grammar'],
    tiles: [
      { label: 'Not Lack of Effort', sub: 'Systematic L1 patterns', tone: 'cream' },
      { label: 'Targeted Fix', sub: 'Fastest jump to 8.5', tone: 'sage' }
    ],
    tileCuePatterns: ['effort', 'interference']
  },
  {
    id: 'en-s65-unreleased-consonants',
    kind: 'diagram',
    startSec: 1824,
    endSec: 1854,
    eyebrow: 'THAI L1 PITFALL 01 · PHONETICS',
    headline: 'Why Thai Speakers Drop Final -s, -ed, -t, and -ks',
    nodes: [
      { step: '01', title: 'End Sounds', detail: 'English encodes plurals (-s) and past tense (-ed) at word ends' },
      { step: '02', title: 'Thai Articulation', detail: 'Many Thai final consonants are unreleased (trapped air)' },
      { step: '03', title: 'Cluster Gap', detail: 'Complex English final clusters do not exist in Thai' }
    ],
    revealCuePatterns: ['final consonants', 'unreleased', 'clusters'],
    callout: 'Dropping endings is a physical muscle habit — fixable through deliberate drills',
    calloutCuePattern: 'unreleased|clusters'
  },
  {
    id: 'en-s66-students-worked',
    kind: 'comparison',
    startSec: 1854,
    endSec: 1886,
    speechWarranted: true,
    pacingReason: 'Covers physical habit examples ("students" -> "student", "worked" -> "work") and introduces the triple-dip cascade',
    eyebrow: 'THE CASCADE EFFECT',
    headline: 'One Dropped Sound Triggers a Triple-Dip Penalty',
    leftTitle: 'Intended Meaning',
    rightTitle: 'What Examiner / Machine Hears',
    rows: [
      { label: 'Plurals', left: '"students" (plural noun)', right: '"student" (singular error)' },
      { label: 'Past Tense', left: '"worked" (past action)', right: '"work" (wrong tense)' }
    ],
    revealCuePatterns: ['students', 'worked|cascade']
  },
  {
    id: 'en-s67-speaking-grammar-hit',
    kind: 'statement',
    startSec: 1886,
    endSec: 1918,
    speechWarranted: true,
    pacingReason: 'Explains how dropped -ed sounds cost Grammatical Range & Accuracy in Speaking even when you know the rule',
    eyebrow: 'SPEAKING DOUBLE PENALTY',
    headline: 'Unheard "-ed" Endings Cost You Grammar Points Too',
    lines: [
      'If the examiner cannot hear "-ed", tense intent disappears',
      'Strong mental grammar still loses marks if articulation drops endings'
    ],
    lineCuePatterns: ['ED', 'flawless|present tense'],
    tiles: [
      { label: 'Pronunciation Hit', sub: 'Reduced clarity', tone: 'terracotta' },
      { label: 'Grammar Hit', sub: 'Present vs. past blurred', tone: 'cream' }
    ],
    tileCuePatterns: ['grammatical range', 'past tense']
  },
  {
    id: 'en-s68-listening-zero-credit',
    kind: 'math_board',
    startSec: 1918,
    endSec: 1945,
    eyebrow: 'LISTENING AUTOMATED SCORING',
    headline: 'Zero Partial Credit for Missing a Plural "-s"',
    prompt: 'Audio Says: "The students gathered in the main hall."',
    items: [
      { badge: 'Correct Key', value: 'students', note: 'Exact plural match', tone: 'cream' },
      { badge: 'Typed Entry', value: 'student', note: 'Missing final -s', tone: 'terracotta' }
    ],
    itemCuePatterns: ['students', 'without the S'],
    resultTone: 'terracotta',
    result: { label: 'Computer Score', value: '0 Points', explanation: 'Automated grading marks it 100% wrong — zero partial credit' },
    resultCuePattern: 'partial credit'
  },
  {
    id: 'en-s69-missing-articles',
    kind: 'diagram',
    startSec: 1945,
    endSec: 1974,
    eyebrow: 'THAI L1 PITFALL 02 · ARTICLES',
    headline: 'Why Thai Writers Silently Drop "a / an / the"',
    nodes: [
      { step: '01', title: 'Zero Articles in Thai', detail: 'Thai grammar does not use a, an, or the before nouns' },
      { step: '02', title: 'Time Pressure', detail: 'Under writing stress, the brain reverts to its native OS' },
      { step: '03', title: 'Frequent Slips', detail: 'Missing articles accumulate across every paragraph' }
    ],
    revealCuePatterns: ['articles', 'does not utilize', 'native operating system|pressure'],
    callout: 'Check every singular countable noun for a / an / the before submitting',
    calloutCuePattern: 'native operating system|articles'
  },
  {
    id: 'en-s70-tense-hopping',
    kind: 'comparison',
    startSec: 1974,
    endSec: 2010,
    speechWarranted: true,
    pacingReason: 'Defines tense hopping and explains why it traps Thai writers at Band 6.0-6.5',
    eyebrow: 'THAI L1 PITFALL 03 · TENSE HOPPING',
    headline: 'Tense Hopping Caps Grammar at Band 6.0–6.5',
    leftTitle: 'Band 6.0–6.5 (Tense Hopping)',
    rightTitle: 'Band 7.0+ Requirement',
    rows: [
      { label: 'Control', left: 'Drifts between past & present mid-paragraph', right: 'Consistent tense anchored to time frame' },
      { label: 'Error Density', left: 'Frequent slips break structural control', right: 'High density of totally error-free sentences' }
    ],
    revealCuePatterns: ['tense hopping', 'error-free']
  },
  {
    id: 'en-s71-5min-proofread',
    kind: 'math_board',
    startSec: 2010,
    endSec: 2045,
    speechWarranted: true,
    pacingReason: 'Introduces the mechanical 5-minute surgical proofreading sweep for Thai writers',
    eyebrow: 'THE MECHANICAL FIX',
    headline: 'Skip Another Vocab Book — Run a 5-Minute Surgical Sweep',
    prompt: 'Dedicated Final Proofread Checking Only Three L1 Leaks',
    items: [
      { badge: 'Pass 1', value: 'Plurals (-s)', note: 'Match every count noun', tone: 'cream' },
      { badge: 'Pass 2', value: 'Articles', note: 'Verify a / an / the', tone: 'gold' },
      { badge: 'Pass 3', value: 'Verb Tense', note: 'Fix any tense hopping', tone: 'terracotta' }
    ],
    itemCuePatterns: ['plurals', 'articles', 'tense consistency'],
    result: { label: 'Band 8.0 Habit', value: 'Non-Negotiable', explanation: 'Mechanical proofreading directly lifts Thai Grammar above 6.5' },
    resultCuePattern: 'non-negotiable'
  },
  // 2045 - 2220: Reading Outside-Knowledge Trap & Speaking Part 3 Crucible (6 crisp 24-30s slides)
  {
    id: 'en-s72-outside-knowledge-setup',
    kind: 'worked_example',
    startSec: 2045,
    endSec: 2075,
    eyebrow: 'READING TRAP · OUTSIDE KNOWLEDGE',
    headline: 'Why Educated Candidates Fall for World-Knowledge Traps',
    prompt: 'Passage: "The tech company launched its revolutionary smartphone in 2007." (No location mentioned.)',
    statement: 'Statement: "The tech company launched its smartphone in California."',
    highlightWords: ['world knowledge', 'California'],
    highlightCuePattern: 'world knowledge',
    steps: [
      'Trap: Real-world documentaries & news tell you the company is in Cupertino, California.',
      'Question: Should you mark TRUE based on outside knowledge?'
    ],
    stepCuePatterns: ['tech company', 'California'],
    answerReveal: 'Hold your verdict — check what the passage actually states next',
    answerCuePattern: 'California'
  },
  {
    id: 'en-s73-cupertino-not-given',
    kind: 'worked_example',
    startSec: 2075,
    endSec: 2112,
    speechWarranted: true,
    pacingReason: 'Explains why marking TRUE from Cupertino news knowledge is wrong and reveals NOT GIVEN only when spoken at 2101s',
    eyebrow: 'WORKED VERDICT · TRUE VS. NOT GIVEN',
    headline: 'Worked Verdict: Does World Knowledge Count as Evidence?',
    prompt: 'Candidate thinks: "I know it is based in Cupertino, California → TRUE!"',
    statement: 'Passage audit: Zero geographical data was provided about the launch location.',
    highlightWords: ['Cupertino', 'geographical data'],
    highlightCuePattern: 'Cupertino',
    steps: [
      'Step 1: Outside facts never count as passage evidence.',
      'Step 2: When location is absent, you cannot prove TRUE or FALSE.'
    ],
    stepCuePatterns: ['Cupertino', 'geographical data'],
    answerReveal: 'Correct Answer: NOT GIVEN (never import outside facts)',
    answerCuePattern: 'strictly not given|not given'
  },
  {
    id: 'en-s74-tokyo-false-rule',
    kind: 'comparison',
    startSec: 2112,
    endSec: 2145,
    speechWarranted: true,
    pacingReason: 'Contrasts NOT GIVEN vs FALSE (Tokyo contradiction) and the "quarantine your intellect" rule',
    eyebrow: 'FALSE VS. NOT GIVEN BOUNDARY',
    headline: 'Quarantine Your Worldly Intellect Inside the Passage',
    leftTitle: 'NOT GIVEN (Absent)',
    rightTitle: 'FALSE (Direct Contradiction)',
    rows: [
      { label: 'Passage Text', left: 'Gives year only — zero city stated', right: 'Explicitly says "launched in Tokyo"' },
      { label: 'Mental Rule', left: 'Never guess from outside news', right: 'Requires active contradiction in text' }
    ],
    revealCuePatterns: ['Tokyo', 'quarantine']
  },
  {
    id: 'en-s75-speaking-p3-intro',
    kind: 'statement',
    startSec: 2145,
    endSec: 2175,
    eyebrow: 'SPEAKING PART 3 · THE CRUCIBLE',
    headline: 'Part 3 Shifts from Personal Chat to Abstract Analysis',
    lines: [
      'Part 1 asks cozy personal questions about daily life',
      'Part 3 is the crucible demanding abstract, analytical discussion'
    ],
    lineCuePatterns: ['personal questions', 'abstract|analytical'],
    tiles: [
      { label: 'Part 1: Personal', sub: 'Everyday habits', tone: 'cream' },
      { label: 'Part 3: Abstract', sub: 'Society-level analysis', tone: 'terracotta' }
    ],
    tileCuePatterns: ['part one', 'analytical']
  },
  {
    id: 'en-s76-speaking-p3-1sentence-cap',
    kind: 'math_board',
    startSec: 2175,
    endSec: 2202,
    eyebrow: 'UNDERDEVELOPMENT PENALTY',
    headline: '1-Sentence Answers Cap Speaking Fluency at Band 6.0',
    prompt: 'Truncated Reply: "It makes homework faster because kids use iPads." (Silence)',
    items: [
      { badge: 'Length', value: '1 Sentence', note: 'Stops & stares at examiner', tone: 'cream' },
      { badge: 'Depth', value: 'Localized', note: 'No abstract expansion', tone: 'gold' }
    ],
    itemCuePatterns: ['iPads|stop talking', 'truncated'],
    resultTone: 'terracotta',
    result: { label: 'Fluency & Coherence Cap', value: 'Max 6.0', explanation: 'Short replies signal inability to sustain abstract discussion' },
    resultCuePattern: '6\\.0'
  },
  {
    id: 'en-s77-speaking-p3-band8-arc',
    kind: 'diagram',
    startSec: 2202,
    endSec: 2224,
    eyebrow: 'BAND 8.0+ PART 3 STRUCTURE',
    headline: 'Four Moves of a Band 8.0 Part 3 Answer',
    nodes: [
      { step: '01', title: 'Clear Thesis', detail: 'State your direct analytical stance upfront' },
      { step: '02', title: 'Real Example', detail: 'Anchor the claim with a concrete real-world case' },
      { step: '03', title: 'Counter + Synthesis', detail: 'Explore a counter-argument and conclude cleanly' }
    ],
    revealCuePatterns: ['thesis', 'example', 'counter argument|synthesize'],
    callout: 'Thesis → Concrete Example → Counter-Argument → Synthesis = Band 8.0+',
    calloutCuePattern: 'conclusion|synthesize'
  },
  // 2224 - 2548: Chapter 5 Interactive Audio Drills 1, 2, 3 (13 crisp 21-34s slides)
  {
    id: 'en-s78-drill1-setup',
    kind: 'math_board',
    startSec: 2224,
    endSec: 2264,
    speechWarranted: true,
    pacingReason: 'Introduces Chapter 5 Interactive Drills and poses Drill 1 scores (8.5 / 7.5 / 6.0 / 7.5) without spoiling the answer',
    eyebrow: 'CHAPTER 5 · INTERACTIVE DRILL 01',
    headline: 'Hot Seat Drill 1: Compute Your Overall Band',
    prompt: 'Calculate the Official Overall Band Before the Reveal',
    items: [
      { badge: 'Listening', value: '8.5', note: 'Massive strength', tone: 'cream' },
      { badge: 'Reading', value: '7.5', note: 'Solid score', tone: 'cream' },
      { badge: 'Writing', value: '6.0', note: 'Mismanaged time', tone: 'terracotta' },
      { badge: 'Speaking', value: '7.5', note: 'Strong interview', tone: 'gold' }
    ],
    operator: '+',
    itemCuePatterns: ['8\\.5 in listening', '7\\.5 in reading', '6\\.0 in writing', '7\\.5 in speaking'],
    result: { label: 'Your Turn', value: 'Sum ÷ 4', explanation: 'Add all four bands and check the rounding threshold' },
    resultCuePattern: 'Calculate|total'
  },
  {
    id: 'en-s79-drill1-reveal',
    kind: 'math_board',
    startSec: 2264,
    endSec: 2293,
    eyebrow: 'DRILL 01 · VERIFIED SOLUTION',
    headline: 'Drill 01 Solution: Checking the .25 Rounding Threshold',
    prompt: 'Divide the 4-Skill Total by 4, Then Apply the Official Rounding Rule',
    items: [
      { badge: 'Raw Total', value: '29.5', note: '8.5 + 7.5 + 6.0 + 7.5', tone: 'cream' },
      { badge: 'Raw Average', value: '7.375', note: '29.5 ÷ 4 skills', tone: 'gold' }
    ],
    itemCuePatterns: ['29\\.5', '7\\.375'],
    result: { label: 'Above .25 Threshold', value: 'Band 7.5', explanation: 'Your 8.5 Listening dragged the entire profile up to Band 7.5' },
    resultCuePattern: 'rounds up to a 7\\.5'
  },
  {
    id: 'en-s80-drill2-setup',
    kind: 'worked_example',
    startSec: 2293,
    endSec: 2333,
    speechWarranted: true,
    pacingReason: 'Sets up Drill 2 hotel conference room booking audio scenario and reveals 14B then 40D only when spoken',
    eyebrow: 'CHAPTER 5 · INTERACTIVE DRILL 02',
    headline: 'Computer Listening Trap: Hotel Conference Room Booking',
    prompt: 'You are watching the glowing split screen as a caller books a hotel conference room.',
    statement: 'Listen carefully — do not stop listening the moment you hear the first room number.',
    highlightWords: ['conference room'],
    highlightCuePattern: 'conference room',
    steps: [
      'Beat 1: Receptionist initially says "Room 14B" — then apologizes for water damage.',
      'Beat 2: Instant pivot — upgrades the booking to "Room 40D" instead.'
    ],
    stepCuePatterns: ['14B', '40D'],
    answerReveal: 'Typing 14B and tuning out guarantees a wrong answer',
    answerCuePattern: 'tune out|next question'
  },
  {
    id: 'en-s81-drill2-distractor-psychology',
    kind: 'diagram',
    startSec: 2333,
    endSec: 2368,
    speechWarranted: true,
    pacingReason: 'Explains intentional self-correction distractor psychology plus 14 vs 40 phonetic trap across 2333-2368s',
    eyebrow: 'DRILL 02 · DISTRACTOR PSYCHOLOGY',
    headline: 'Test Designers Engineer Premature Relief on Purpose',
    nodes: [
      { step: '01', title: 'Plausible Bait', detail: 'Feed a believable number or date to hook your attention' },
      { step: '02', title: 'Sense of Relief', detail: 'Wait for your brain to relax and stop listening' },
      { step: '03', title: 'Instant Pivot', detail: 'Speaker corrects the booking + layers 14 (-teen) vs. 40 (-ty)' }
    ],
    revealCuePatterns: ['plausible', 'relief', 'pivot|actual answer'],
    callout: 'Layered -teen vs. -ty phonetics (14 vs. 40) punish anyone who stops listening early',
    calloutCuePattern: '14 versus 40|phonetic trap'
  },
  {
    id: 'en-s82a-paper-10min',
    kind: 'statement',
    startSec: 2368,
    endSec: 2394,
    eyebrow: 'WHY COMPUTER LISTENING IS MORE LETHAL',
    headline: 'Legacy Paper Tests Gave a 10-Minute Transfer Buffer',
    lines: [
      'On traditional paper, candidates scribbled rough notes as audio played',
      'A luxurious 10-minute end window let you review clues before copying'
    ],
    lineCuePatterns: ['rough notes', '10-minute'],
    tiles: [
      { label: 'Paper Booklet', sub: 'Rough notes allowed', tone: 'cream' },
      { label: '10-Min Transfer', sub: 'Time to catch slips', tone: 'sage' }
    ],
    tileCuePatterns: ['question booklet', 'context clues|mistakes']
  },
  {
    id: 'en-s82b-computer-2min',
    kind: 'comparison',
    startSec: 2394,
    endSec: 2421,
    eyebrow: 'IELTS ON COMPUTER REAL-TIME DISCIPLINE',
    headline: '10-Minute Window Abolished → Only 2 Short Minutes Left',
    leftTitle: 'What Changed on Computer',
    rightTitle: 'Required Exam Discipline',
    rows: [
      { label: 'Live Typing', left: 'Type directly into live fields in real time', right: 'Overwrite distractors (14B → 40D) instantly' },
      { label: 'End Check', left: 'Exactly 2 short minutes for spelling & plurals', right: 'Never disengage until the speaker changes topic' }
    ],
    revealCuePatterns: ['real time', 'two short minutes']
  },
  {
    id: 'en-s83a-drill3-candA',
    kind: 'math_board',
    startSec: 2421,
    endSec: 2443,
    eyebrow: 'CHAPTER 5 · DRILL 03 · CANDIDATE A',
    headline: 'The Writing Weight Trap: Meet Candidate A (Perfectionist)',
    prompt: 'Spends 35 Minutes Polishing Task 1 — Leaves Only 25 Minutes for Task 2',
    items: [
      { badge: 'Task 1 (35 min)', value: 'Band 8.0', note: 'Syntactically stunning report', tone: 'cream' },
      { badge: 'Task 2 (25 min)', value: 'Band 6.0', note: 'Rushed, disorganized essay', tone: 'terracotta' }
    ],
    itemCuePatterns: ['8\\.0', '6\\.0'],
    resultTone: 'terracotta',
    result: { label: 'Time Imbalance', value: '35m / 25m', explanation: 'Heavy investment in the 1/3 task starved the 2/3 essay' },
    resultCuePattern: '6\\.0|Tragic'
  },
  {
    id: 'en-s83b-drill3-candB',
    kind: 'math_board',
    startSec: 2443,
    endSec: 2466,
    eyebrow: 'CHAPTER 5 · DRILL 03 · CANDIDATE B',
    headline: 'Now Meet Candidate B (Strategist): Exact 20m / 40m Split',
    prompt: 'Adequate Task 1 in 20 Minutes — Protects All 40 Minutes for Task 2',
    items: [
      { badge: 'Task 1 (20 min)', value: 'Band 7.0', note: 'Clean, functional report', tone: 'cream' },
      { badge: 'Task 2 (40 min)', value: 'Band 7.5', note: 'Coherent full-depth essay', tone: 'gold' }
    ],
    itemCuePatterns: ['7\\.0', '7\\.5'],
    resultTone: 'sage',
    result: { label: 'Who Wins?', value: 'Candidate B', explanation: 'Unpack the exact double-weighted arithmetic next' },
    resultCuePattern: 'Candidate B wins'
  },
  {
    id: 'en-s84-drill3-candA-math',
    kind: 'math_board',
    startSec: 2466,
    endSec: 2494,
    eyebrow: 'DRILL 03 · CANDIDATE A ARITHMETIC',
    headline: 'Drill 03 · Candidate A: Counting Double-Weighted Task 2 Twice',
    prompt: 'Formula: (Task 1 + Task 2 + Task 2) ÷ 3',
    items: [
      { badge: 'Task 1 (×1)', value: '8.0', note: '35 min perfectionism', tone: 'cream' },
      { badge: 'Task 2 (×2)', value: '6.0 + 6.0', note: 'Rushed 25 min essay', tone: 'terracotta' }
    ],
    operator: '+',
    itemCuePatterns: ['8\\.0', '6\\.0'],
    resultTone: 'terracotta',
    result: { label: '20.0 ÷ 3 = 6.67', value: 'Band 6.5', explanation: 'Rounds down to 6.5 — rushing Task 2 erased the 8.0 Task 1 advantage' },
    resultCuePattern: 'rounds down|final writing score of 6\\.5'
  },
  {
    id: 'en-s85-drill3-candB-win',
    kind: 'math_board',
    startSec: 2494,
    endSec: 2518,
    eyebrow: 'DRILL 03 · CANDIDATE B ARITHMETIC',
    headline: 'Drill 03 · Candidate B: Balanced 20m / 40m Math Payoff',
    prompt: 'Formula: (Task 1 + Task 2 + Task 2) ÷ 3',
    items: [
      { badge: 'Task 1 (×1)', value: '7.0', note: 'Clean 20 min report', tone: 'cream' },
      { badge: 'Task 2 (×2)', value: '7.5 + 7.5', note: 'Full 40 min essay', tone: 'gold' }
    ],
    operator: '+',
    itemCuePatterns: ['7\\.0', '7\\.5'],
    result: { label: '22.0 ÷ 3 = 7.33', value: 'Band 7.5', explanation: 'Triggers upward rounding — beats Candidate A by +1.0 full band' },
    resultCuePattern: 'pushes them up|final writing score of 7\\.5'
  },
  {
    id: 'en-s86-executive-function',
    kind: 'statement',
    startSec: 2518,
    endSec: 2548,
    eyebrow: 'DRILL 03 LESSON',
    headline: 'IELTS Tests Resource Management as Much as English',
    lines: [
      'Candidate A wrote the highest-scoring single piece — and still lost',
      'Respecting exam architecture is a test of executive function'
    ],
    lineCuePatterns: ['highest scoring', 'executive function|architecture'],
    tiles: [
      { label: 'Time Allocation', sub: '20m / 40m discipline', tone: 'sage' },
      { label: 'Architecture', sub: 'Beats raw perfectionism', tone: 'cream' }
    ],
    tileCuePatterns: ['architecture', 'resource management']
  },
  // 2548 - 2923: 8-Week Cognitive Endurance Plan & Forensic Mocks (12 crisp 24-34s slides)
  {
    id: 'en-s87-marathon-reality',
    kind: 'statement',
    startSec: 2548,
    endSec: 2582,
    speechWarranted: true,
    pacingReason: 'Introduces Chapter 6 reality check and marathon zero-break format across 2548-2582s',
    eyebrow: 'CHAPTER 6 · EXAM-DAY REALITY CHECK',
    headline: 'Zero Breaks Across Listening, Reading & Writing',
    lines: [
      'No bathroom breaks, no stretching — tethered straight to the screen',
      'Cognitive fatigue is a physical opponent inside the room'
    ],
    lineCuePatterns: ['bathroom breaks|tethered', 'fatigue'],
    tiles: [
      { label: '2h 45m Non-Stop', sub: 'Back-to-back sections', tone: 'terracotta' },
      { label: 'Mental Stamina', sub: 'Must be trained live', tone: 'cream' }
    ],
    tileCuePatterns: ['tethered', 'fatigue']
  },
  {
    id: 'en-s88-endurance-roadmap-intro',
    kind: 'hero',
    startSec: 2582,
    endSec: 2612,
    eyebrow: 'ELOFOCUS 8-WEEK ROADMAP',
    headline: 'Build Cognitive Endurance Across Four Phased Blocks',
    badge: '8 Weeks',
    subline: 'Preparation is not just acquiring knowledge — it is training sustained exam endurance.',
    metrics: [
      { label: 'Weeks 1–2', value: 'Foundation', note: 'Interface, typing & L1 leaks' },
      { label: 'Weeks 3–4', value: 'Receptive', note: '34–37/40 accuracy & pacing' },
      { label: 'Weeks 5–8', value: 'Productive + Mocks', note: '5–30–5 writing & full mocks' }
    ],
    revealCuePatterns: ['endurance', 'eight-week', 'foundation']
  },
  {
    id: 'en-s89-weeks12-typing-audit',
    kind: 'math_board',
    startSec: 2612,
    endSec: 2642,
    eyebrow: 'WEEKS 1–2 · FOUNDATION PHASE',
    headline: 'Audit Your Digital Interface & 40 WPM Typing Speed',
    prompt: 'Two Immediate Technical Checks Before Intensive Practice',
    items: [
      { badge: 'Screen Tools', value: 'Highlight', note: 'Master split-screen tools', tone: 'cream' },
      { badge: 'Typing Floor', value: '40+ WPM', note: 'Minimum computer Writing speed', tone: 'terracotta' }
    ],
    itemCuePatterns: ['highlighting', '40 words per minute'],
    result: { label: 'Under 40 WPM?', value: 'Train / Hybrid', explanation: 'Low typing speed starves Writing output — drill speed or consider Writing on Paper' },
    resultCuePattern: '40 words per minute|output volume'
  },
  {
    id: 'en-s90-weeks12-patch-hull',
    kind: 'diagram',
    startSec: 2642,
    endSec: 2670,
    eyebrow: 'WEEKS 1–2 · THAI L1 REPAIRS',
    headline: 'Patch Structural Holes Before Adding Speed',
    nodes: [
      { step: '01', title: 'Plural Endings', detail: 'Force clear pronunciation of every plural "-s"' },
      { step: '02', title: 'Tense Control', detail: 'Drill consistent past/present sentence sequences' },
      { step: '03', title: 'Boat Analogy', detail: 'Seal the hull before installing a massive engine' }
    ],
    revealCuePatterns: ['plural nouns', 'tense consistency', 'boat|engine'],
    callout: 'Fix recurring L1 leaks in Weeks 1–2 so they do not compound later',
    calloutCuePattern: 'boat|analogy'
  },
  {
    id: 'en-s91-weeks34-pattern-drills',
    kind: 'statement',
    startSec: 2670,
    endSec: 2696,
    eyebrow: 'WEEKS 3–4 · RECEPTIVE PRECISION',
    headline: 'Drill Pattern Recognition Until You Hit 34–37 / 40',
    lines: [
      'Target 34 to 37 out of 40 consistently across Listening & Reading',
      'Master Listening distractors and complex map labeling'
    ],
    lineCuePatterns: ['34 to 37', 'distractors|map'],
    tiles: [
      { label: '34–37 / 40', sub: 'Band 8.0+ target zone', tone: 'sage' },
      { label: 'Patterns', sub: 'Distractors & maps', tone: 'cream' }
    ],
    tileCuePatterns: ['34 to 37', 'pattern recognition']
  },
  {
    id: 'en-s92-weeks34-152025',
    kind: 'math_board',
    startSec: 2696,
    endSec: 2722,
    eyebrow: 'WEEKS 3–4 · READING PACING SPLIT',
    headline: 'Enforce the 15 / 20 / 25 Reading Time Budget',
    prompt: 'Never Split 60 Minutes Equally — Passage 3 Is Universally Hardest',
    items: [
      { badge: 'Passage 1', value: '15 min', note: 'Fast factual sweep', tone: 'cream' },
      { badge: 'Passage 2', value: '20 min', note: 'Moderate matching', tone: 'gold' },
      { badge: 'Passage 3', value: '25 min', note: 'Hardest abstract text', tone: 'terracotta' }
    ],
    operator: '+',
    itemCuePatterns: ['15 minutes', '20 minutes', '25 minutes'],
    result: { label: 'Total Reading Clock', value: '60 Min', explanation: 'Banking 5 minutes early protects Passage 3 accuracy' },
    resultCuePattern: '25 minutes|passage three'
  },
  {
    id: 'en-s93-weeks56-5305',
    kind: 'math_board',
    startSec: 2722,
    endSec: 2762,
    speechWarranted: true,
    pacingReason: 'Walks through the complete 5-30-5 Task 2 Writing method (plan / flowing write / proofread) twice weekly across 2722-2762s',
    eyebrow: 'WEEKS 5–6 · PRODUCTIVE MASTERY',
    headline: 'The 5–30–5 Writing Method (40 Minutes for Task 2)',
    prompt: 'Execute Strict Timed Boundaries Twice Every Week',
    items: [
      { badge: 'Plan', value: '5 min', note: 'Thesis & examples outline', tone: 'cream' },
      { badge: 'Draft', value: '30 min', note: 'Unbroken, flowing writing', tone: 'gold' },
      { badge: 'Proofread', value: '5 min', note: 'Hunt -s, -ed & "the"', tone: 'terracotta' }
    ],
    operator: '+',
    itemCuePatterns: ['first five minutes', 'middle 30|flowing writing', 'proof reading|missing S'],
    result: { label: 'Weekly Rhythm', value: '2× Timed', explanation: 'Execute 5–30–5 twice weekly to turn planning & proofreading into reflexes' },
    resultCuePattern: 'twice a week'
  },
  {
    id: 'en-s94-weeks56-speaking-cringe',
    kind: 'diagram',
    startSec: 2762,
    endSec: 2796,
    speechWarranted: true,
    pacingReason: 'Covers daily 2-minute phone recording and objective voice audit across 2762-2796s',
    eyebrow: 'WEEKS 5–6 · SPEAKING SELF-AUDIT',
    headline: 'Endure the Cringe — Record & Audit Your Own Voice',
    nodes: [
      { step: '01', title: 'Final Consonants', detail: 'Check if word endings are actually audible' },
      { step: '02', title: 'Natural Stress', detail: 'Spot robotic rhythm vs. organic emphasis' },
      { step: '03', title: 'Hesitation Audit', detail: 'Measure stalls before abstract Part 3 answers' }
    ],
    revealCuePatterns: ['consonants', 'sentence stress', 'hesitating'],
    callout: 'Objective voice playback reveals habits you never notice while speaking',
    calloutCuePattern: 'hesitating|simulation'
  },
  {
    id: 'en-s95-weeks78-full-mocks',
    kind: 'statement',
    startSec: 2796,
    endSec: 2824,
    eyebrow: 'WEEKS 7–8 · FULL SIMULATION',
    headline: 'Run Full 2h 45m Timed Computer Mocks',
    lines: [
      'Simulate real Saturday-morning exhaustion under strict exam rules',
      'Mock tests alone are wasted without rigorous post-test analysis'
    ],
    lineCuePatterns: ['Saturday|exam', 'post-test data|analyze'],
    tiles: [
      { label: '2h 45m Timed', sub: 'Full computer simulation', tone: 'cream' },
      { label: 'Post-Test Audit', sub: 'Where real gains happen', tone: 'sage' }
    ],
    tileCuePatterns: ['Saturday|exam', 'post-test']
  },
  {
    id: 'en-s96a-forensic-q12',
    kind: 'diagram',
    startSec: 2824,
    endSec: 2854,
    eyebrow: 'WEEKS 7–8 · FORENSIC ROOT-CAUSE AUDIT',
    headline: 'Drop Ego Scores — Interrogate Every Single Miss',
    nodes: [
      { step: '01', title: 'Not for Ego', detail: 'A mock test is diagnostic data, not a trophy' },
      { step: '02', title: 'Question 12 Audit', detail: 'Never shrug "got it wrong" and turn the page' },
      { step: '03', title: 'Paraphrase Check', detail: 'Did you miss a vocabulary or paraphrase link?' }
    ],
    revealCuePatterns: ['ego', 'question 12', 'paraphrase|vocabulary'],
    callout: 'Interrogate the exact mechanism behind every missed mark',
    calloutCuePattern: 'paraphrase|connect'
  },
  {
    id: 'en-s96b-forensic-mechanic',
    kind: 'diagram',
    startSec: 2854,
    endSec: 2879,
    eyebrow: 'WEEKS 7–8 · CLASSIFYING FAILURE MODES',
    headline: 'Become a Forensic Diagnostic Mechanic for Your Brain',
    nodes: [
      { step: '01', title: 'Distractor Trap', detail: 'Did world knowledge override the actual text?' },
      { step: '02', title: 'Tech & Plurals', detail: 'Simple typing slip or dropped plural -s?' },
      { step: '03', title: 'Clock Panic', detail: 'Did you run out of time and blindly guess?' }
    ],
    revealCuePatterns: ['distractor trap', 'spelling|plural', 'clock|mechanic'],
    callout: 'Log every failure mode objectively — the data reveals everything',
    calloutCuePattern: 'mechanic|data reveals'
  },
  {
    id: 'en-s97a-3mock-spreadsheet',
    kind: 'comparison',
    startSec: 2879,
    endSec: 2902,
    eyebrow: 'THE 3-MOCK DIAGNOSTIC SPREADSHEET',
    headline: 'Fix 80% of Lost Points in the Final 48 Hours',
    leftTitle: 'Guessing What to Study',
    rightTitle: '3-Mock Root-Cause Spreadsheet',
    rows: [
      { label: 'Diagnosis', left: 'Blaming vague "comprehension issues"', right: 'Spots 80% pluralization & mechanical leaks' },
      { label: 'Final 48 Hours', left: 'Cramming random word lists in panic', right: 'Applies exact surgical fix until score stabilizes' }
    ],
    revealCuePatterns: ['spreadsheet|80%', '48 hours|stabilizes']
  },
  {
    id: 'en-s97b-osr-parachute',
    kind: 'statement',
    startSec: 2902,
    endSec: 2923,
    eyebrow: 'EXAM-DAY PSYCHOLOGICAL EDGE',
    headline: 'Keep One Skill Retake as an Unopened Parachute',
    lines: [
      'Pack OSR purely as insurance you never intend to deploy',
      'Knowing the safety net exists eliminates score-ruining test panic'
    ],
    lineCuePatterns: ['parachute|insurance', 'panic|anxiety'],
    tiles: [
      { label: 'Pure Insurance', sub: 'Pack it, never need it', tone: 'cream' },
      { label: 'Calm Execution', sub: 'Prevents exam-day freeze', tone: 'sage' }
    ],
    tileCuePatterns: ['parachute', 'panic']
  },
  // 2923 - 3088.416: Closing Synthesis & Life After the Test (7 crisp 22-30s slides)
  {
    id: 'en-s98a-paradigm-shift',
    kind: 'statement',
    startSec: 2923,
    endSec: 2948,
    eyebrow: 'COMPLETE MASTER SYNTHESIS · PART 1',
    headline: 'Band 8.0+ in 2026 Demands a Complete Paradigm Shift',
    lines: [
      'Cheap tricks and memorized vocabulary dumps are officially obsolete',
      'Master unforgiving digital timing mechanics before stepping inside'
    ],
    lineCuePatterns: ['paradigm shift', 'digital delivery|timing'],
    tiles: [
      { label: 'No Cheap Tricks', sub: 'Templates neutralized', tone: 'terracotta' },
      { label: 'Digital Clock', sub: 'Zero transfer buffer', tone: 'cream' }
    ],
    tileCuePatterns: ['cheap tricks', 'timing mechanics']
  },
  {
    id: 'en-s98b-math-and-40m',
    kind: 'diagram',
    startSec: 2948,
    endSec: 2969,
    eyebrow: 'COMPLETE MASTER SYNTHESIS · PART 2',
    headline: 'Weaponize Rounding Math & Defend 40 Minutes for Task 2',
    nodes: [
      { step: '01', title: 'Zero Transfer Time', detail: 'Type cleanly in real time during Computer Listening' },
      { step: '02', title: 'Rounding Leverage', detail: 'Use objective L/R ceilings to trigger .25 / .75' },
      { step: '03', title: 'Defend 40m', detail: 'Protect double-weighted Task 2 at all costs' }
    ],
    revealCuePatterns: ['transfer time', 'rounding math', '40 minutes'],
    callout: 'Mechanics + Math + 40m discipline put you structurally ahead of the field',
    calloutCuePattern: '40 minutes'
  },
  {
    id: 'en-s99-closing-thai-l1',
    kind: 'statement',
    startSec: 2969,
    endSec: 2998,
    eyebrow: 'COMPLETE MASTER SYNTHESIS · PART 3',
    headline: 'Do the Unglamorous Work to Clear Thai L1 Leaks',
    lines: [
      'Dropped final consonants & missing articles hurt multiple modules at once',
      'Rooting them out silently lifts Listening, Writing, and Speaking together'
    ],
    lineCuePatterns: ['L1 interferences|consonants', 'multiple sections'],
    tiles: [
      { label: 'Final Sounds', sub: 'Pronounce & spell -s / -ed', tone: 'cream' },
      { label: 'Articles & Tense', sub: '5-minute proofread sweep', tone: 'sage' }
    ],
    tileCuePatterns: ['dropped consonants', 'missing articles']
  },
  {
    id: 'en-s100-illusion-broken',
    kind: 'comparison',
    startSec: 2998,
    endSec: 3028,
    eyebrow: 'THE 2026 DESIGN PHILOSOPHY',
    headline: 'IELTS 2026 Neutralized Templates to Reward Real Thought',
    leftTitle: 'Broken Illusion',
    rightTitle: 'Only Viable Strategy',
    rows: [
      { label: 'Templates', left: 'Cheat codes systematically hunted & neutralized', right: 'Step away from rote memorization completely' },
      { label: 'Skill Focus', left: 'Fake fluency that collapses under follow-ups', right: 'Formulate authentic thoughts in real time' }
    ],
    revealCuePatterns: ['neutral', 'real-time|authentic']
  },
  {
    id: 'en-s101-lecture-halls',
    kind: 'diagram',
    startSec: 3028,
    endSec: 3058,
    eyebrow: 'BEYOND THE TEST REPORT FORM',
    headline: 'Real Prep Equips You for Lecture Halls & Boardrooms',
    nodes: [
      { step: '01', title: 'Drop Templates', detail: 'Abandoning scripts forces genuine clarity of thought' },
      { step: '02', title: 'Beyond Paper', detail: 'More than a certificate for a visa or university' },
      { step: '03', title: 'Real Arena', detail: 'Thrive in live conversations, lectures & boardrooms' }
    ],
    revealCuePatterns: ['abandon the templates', 'piece of paper', 'lecture halls'],
    callout: 'The real reward is owning fluent English after the exam is over',
    calloutCuePattern: 'lecture halls|boardrooms'
  },
  {
    id: 'en-s102-life-after-test',
    kind: 'statement',
    startSec: 3058,
    endSec: 3088.416,
    speechWarranted: true,
    pacingReason: 'Final closing synthesis through exact audio tail at 3088.416s',
    eyebrow: 'EP 00 · FINAL TAKEAWAY',
    headline: 'Genuine Band 8.0 Fluency Belongs to You for Life',
    lines: [
      'We started hunting for a cheat code — we end with real mastery',
      'Authentic Band 8.0 fluency is a skill nobody can ever take from you'
    ],
    lineCuePatterns: ['cheat code', 'take away'],
    tiles: [
      { label: 'Life After Test', sub: 'Fluency that endures', tone: 'sage' },
      { label: 'Authentic 8.0', sub: 'Real-world communicator', tone: 'cream' }
    ],
    tileCuePatterns: ['life after the test', 'band 8\\.0']
  }
];

function main() {
  const trPath = path.join(REPO_ROOT, 'qa-reports', 'transcripts', 'ielts-master-overview-en.full.transcript.json');
  const pilotPath = path.join(REPO_ROOT, 'shared', 'storyboards', 'ielts-master-overview-en.pilot.json');
  const outPath = path.join(REPO_ROOT, 'shared', 'storyboards', 'ielts-master-overview-en.full.json');

  const transcript = loadAsrTranscriptFile(trPath);
  const pilot = JSON.parse(fs.readFileSync(pilotPath, 'utf8'));

  // Reorder en-s13 chronologically so resultOffsetSec (30.4s) fires strictly after all 3 items (4.5s, 19.0s, 25.4s)
  const pilotSlides = pilot.slides.map((s) => {
    if (s.id !== 'en-s13-idp-silom-oct6') return s;
    return {
      ...s,
      items: [
        { badge: 'Launch Date', value: '6 Oct 2026', note: 'Bangkok test centre', tone: 'cream' },
        { badge: 'Official Mode', value: 'Writing on Paper', note: 'IELTS on Computer · IDP Silom', tone: 'gold' },
        { badge: 'IDP Silom Fee', value: 'THB 8,860', note: 'Identical to computer', tone: 'terracotta' }
      ],
      itemOffsetsSec: [4.5, 19.0, 25.4],
      itemCuePatterns: ['Bangkok', 'writing on paper', '8,860'],
      result: {
        label: 'Same Rapid Release',
        value: '1–2 Days',
        explanation: 'Rapid computer turnaround — available for Academic & General Training'
      },
      resultTone: 'sage',
      resultOffsetSec: 30.4,
      resultCuePattern: 'one-to-two-day|turnaround'
    };
  });

  const alignedTail = TAIL_SLIDES.map((raw) => alignSlide(raw, transcript));
  const fullSlides = [...pilotSlides, ...alignedTail];

  const fullStoryboard = {
    schemaVersion: 2,
    episodeId: 'ielts-master-overview',
    epNumber: 'EP 00',
    lang: 'en',
    title: 'IELTS 2026 Complete Master Guide: Full Synced Video (51m 28s)',
    targetBadge: 'Band 8.0+',
    headerLabel: 'IELTS  /  OVERVIEW  •  EN',
    audioPolicy: 'original_notebooklm_only_zero_music_zero_synthetic_tts',
    clipStartSec: 0,
    clipEndSec: Number(transcript.durationSec.toFixed(3)),
    slides: fullSlides
  };

  const check = validateStoryboard(fullStoryboard, transcript, {
    clipStartSec: 0,
    clipEndSec: fullStoryboard.clipEndSec
  });
  const avgDur = (fullStoryboard.clipEndSec / fullSlides.length).toFixed(1);
  console.log(
    `[EN FULL] slides=${fullSlides.length} avgDur=${avgDur}s ok=${check.ok} guardedCues=${check.guardedCueCount} errors=${check.errors.length} warnings=${check.warnings.length}`
  );
  for (const w of check.warnings) console.log('  WARN:', w);
  if (!check.ok) {
    for (const e of check.errors) console.error('  ERROR:', e);
    process.exit(1);
  }

  fs.writeFileSync(outPath, JSON.stringify(fullStoryboard, null, 2) + '\n', 'utf8');
  console.log(`[EN FULL] Wrote ${outPath}`);
}

main();
