#!/usr/bin/env node
/**
 * Curated, narration-aligned full storyboard compiler for EP 04 EN:
 * IELTS Reading Matching, Speed & 15-20-25 Pacing Strategy (59m 35s).
 *
 * 134 bespoke curated slides (every slide strictly 15–30s, avg ~26.7s, zero stalls,
 * exact word-level ASR alignment, strict post-pause Drill A/B/C & Worked Example reveals,
 * zero static headline spoilers, clean Unicode → arrows, concise non-clipping copy).
 */

import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { compileEpisodeStoryboard } from './storyboard-compiler-lib.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '../..');

const RAW_SLIDES = [
  // ── 0..252s: Dickens Trap, Information Retrieval Sprint & City Map Analogy ────
  {
    id: 'ep04-en-s01-native-reader-shock',
    startSec: 0,
    kind: 'hero',
    eyebrow: 'EP 04 · READING MATCHING & SPEED',
    headline: 'Why Native Readers Walk Out of IELTS Reading Shell-Shocked',
    badge: '60-Min Sprint',
    subline: 'Devouring Dickens on Sundays does not protect against a 60-minute retrieval trap.',
    metrics: [
      { label: 'PROFILE', value: 'Fluent Reader', note: 'Reads dense novels & biographies effortlessly' },
      { label: 'DECADE', value: 'London / NY', note: 'Long-term living in native English cities' },
      { label: 'OUTCOME', value: 'Shell-Shocked', note: 'Still collapses under IELTS Reading clock' }
    ],
    revealCuePatterns: ['Charles Dickens', 'London', 'completely fail']
  },
  {
    id: 'ep04-en-s02-trap-disguised-as-exam',
    startSec: 28,
    kind: 'statement',
    eyebrow: 'THE CORE REALIZATION',
    headline: 'IELTS Reading Is a Trap Disguised as a Language Exam',
    lines: [
      'Masterful English readers still get defeated by exam design',
      'Treat it like normal reading → walk straight into the trap',
      'The psychology of linear reading undermines exam speed'
    ],
    lineCuePatterns: ['actually a trap', 'normal reading', 'psychology']
  },
  {
    id: 'ep04-en-s03-top-left-sabotage',
    startSec: 56,
    kind: 'comparison',
    eyebrow: 'WHY LINEAR READING FAILS',
    headline: 'Savoring Every Word Actively Sabotages Your Score',
    leftTitle: 'Book-Reading Habit',
    rightTitle: '60-Minute Exam Reality',
    rows: [
      { label: 'Path', left: 'Top-left to bottom-right word by word', right: '3 massive, dense academic passages' },
      { label: 'Result', left: 'Savor prose & let the author build worlds', right: 'Staring down a brutal 60-minute clock' }
    ],
    revealCuePatterns: ['every single word', 'three massive']
  },
  {
    id: 'ep04-en-s04-2500-word-panic',
    startSec: 84,
    kind: 'math_board',
    eyebrow: 'COGNITIVE PANIC THRESHOLD',
    headline: '2,500+ Dense Words in 60 Minutes Triggers Physical Panic',
    prompt: 'Why Linear Reading Collapses Working Memory Mid-Exam',
    items: [
      { badge: 'Volume', value: '2,500+ Words', note: 'Complex academic prose across 3 passages', tone: 'gold' },
      { badge: 'Stress Effect', value: 'RAM Narrows', note: 'Heart rate spikes → comprehension plummets', tone: 'terracotta' }
    ],
    itemCuePatterns: ['2,500 words', 'working memory'],
    result: {
      label: 'Elite Requirement',
      value: 'Paradigm Shift',
      explanation: 'Stop treating IELTS like a cozy reading session'
    },
    resultTone: 'cream',
    resultCuePattern: 'paradigm shift'
  },
  {
    id: 'ep04-en-s05-forensic-sprint',
    startSec: 112,
    kind: 'diagram',
    eyebrow: 'IDENTITY SHIFT',
    headline: 'Timed Information Retrieval Sprint — Not Literary Appreciation',
    nodes: [
      { title: 'Forensic Mode', subtitle: 'Drop into a crime scene with a mission', tone: 'gold' },
      { title: '3 Fingerprints', subtitle: 'Extract exact evidence before collapse', tone: 'cream' },
      { title: 'Day-1 Trap', subtitle: 'Most candidates break pacing immediately', tone: 'terracotta' }
    ],
    revealCuePatterns: ['information retrieval', 'fingerprints', 'building collapses']
  },
  {
    id: 'ep04-en-s06-13-types-not-equal',
    startSec: 140,
    kind: 'statement',
    eyebrow: 'THE DAY-ONE FATAL FLAW',
    headline: 'Treating All 13 Question Types Equally Breaks Time Management',
    lines: [
      'Candidates assume "a question is a question" across all 13 types',
      'That single assumption breaks your exam-day pacing',
      'Analogy: running errands across a massive, unfamiliar new city'
    ],
    lineCuePatterns: ['13 different', 'manage time', 'new city']
  },
  {
    id: 'ep04-en-s07-wandering-streets',
    startSec: 168,
    kind: 'diagram',
    eyebrow: 'THE AMATEUR APPROACH',
    headline: 'Top-to-Bottom Reading = Wandering Every Street by Chance',
    nodes: [
      { title: '3 Errands', subtitle: 'Vintage cafe, tiny bookstore, monument', tone: 'gold' },
      { title: 'Blind Walk', subtitle: 'Start north edge & weave every single block', tone: 'terracotta' },
      { title: 'Weeks Lost', subtitle: 'Linear reading hopes to bump into answers', tone: 'cream' }
    ],
    revealCuePatterns: ['vintage cafe', 'walking south', 'wander around']
  },
  {
    id: 'ep04-en-s08-express-train-map',
    startSec: 196,
    kind: 'comparison',
    eyebrow: 'THE BAND 8.5 MINDSET',
    headline: 'Consult the City Map First → Take the Express Train Direct',
    leftTitle: 'Band 6.0 Wanderer',
    rightTitle: 'Band 8.5 Navigator',
    rows: [
      { label: 'Method', left: 'Hopes for luck walking street by street', right: 'Checks city map & exact coordinates first' },
      { label: 'Speed', left: 'Burns minutes rereading empty blocks', right: 'Express train straight to target neighborhood' }
    ],
    revealCuePatterns: ['hoping for luck', 'express train']
  },
  {
    id: 'ep04-en-s09-two-question-families',
    startSec: 224,
    kind: 'diagram',
    eyebrow: 'EXAM ARCHITECTURE',
    headline: 'Memorize Two Distinct Families Before Entering the Room',
    nodes: [
      { title: 'Mental Map', subtitle: 'Architecture of all 13 question types', tone: 'gold' },
      { title: 'Ordered Family', subtitle: 'Answers appear in passage sequence', tone: 'sage' },
      { title: 'Unordered Family', subtitle: 'Answers can sit anywhere across passage', tone: 'terracotta' }
    ],
    revealCuePatterns: ['architecture', 'two completely distinct', 'ordered questions']
  },

  // ── 252..644s: Ordered vs Unordered Questions & Strategic Sequencing ──────────
  {
    id: 'ep04-en-s10-gravity-of-passage',
    startSec: 252,
    kind: 'statement',
    eyebrow: 'ORDERED QUESTIONS · RULE 1',
    headline: 'Ordered Answers Flow Downward With Passage Gravity',
    lines: [
      'Q1 found in Paragraph A → Q2 sits lower in A or in B',
      'Never jumps backward to sentence one of the text',
      'Express train stops in sequence — never reverses tracks'
    ],
    lineCuePatterns: ['gravity', 'paragraph B', 'never under']
  },
  {
    id: 'ep04-en-s11-ordered-types-list',
    startSec: 280,
    kind: 'diagram',
    eyebrow: 'ORDERED QUESTION TYPES',
    headline: 'Five Strictly Ordered Types + One Important Caveat',
    nodes: [
      { title: 'TFNG & YNNG', subtitle: 'Always follow strict passage order', tone: 'sage' },
      { title: 'Completion & MCQ', subtitle: 'Sentence, short-answer, MCQ, endings', tone: 'gold' },
      { title: 'Summary Caveat', subtitle: 'Summary / table / flowchart needs care', tone: 'terracotta' }
    ],
    revealCuePatterns: ['true false', 'multiple choice', 'slight caveat']
  },
  {
    id: 'ep04-en-s12-summary-local-order',
    startSec: 308,
    kind: 'comparison',
    eyebrow: 'SUMMARY COMPLETION CAVEAT',
    headline: 'Compressed Slices May Slightly Reorder Within 2–3 Paragraphs',
    leftTitle: 'Broad Direction',
    rightTitle: 'Local Micro-Catch',
    rows: [
      { label: 'Scope', left: 'Still tracks downward across passage', right: 'Compresses 2–3 paragraphs into one box' },
      { label: 'Strategy', left: 'Scan downward with pure speed', right: 'Check nearby lines inside that local slice' }
    ],
    revealCuePatterns: ['compressing', 'slightly reordered']
  },
  {
    id: 'ep04-en-s13-unordered-danger-zone',
    startSec: 336,
    kind: 'statement',
    eyebrow: 'UNORDERED QUESTIONS',
    headline: 'Where Top-to-Bottom Readers Get Completely Destroyed',
    lines: [
      'Ordered blocks reward fast systematic downward scanning',
      'Unordered items hide north, south, east, or west — zero clues',
      'Forces global scans across long passages unless mapped first'
    ],
    lineCuePatterns: ['other category', 'north, south', 'directional clues']
  },
  {
    id: 'ep04-en-s14-three-unordered-types',
    startSec: 364,
    kind: 'diagram',
    eyebrow: 'THE BIG THREE UNORDERED TYPES',
    headline: 'Recognize Which Three Tasks Demand Strategic Sequencing',
    nodes: [
      { title: 'Matching Headings', subtitle: 'Assign main-idea title to each paragraph', tone: 'gold' },
      { title: 'Matching Info', subtitle: 'Which paragraph contains specific detail?', tone: 'terracotta' },
      { title: 'Matching Features', subtitle: 'Connect researchers to claims / theories', tone: 'cream' }
    ],
    revealCuePatterns: ['matching headings', 'matching information', 'matching features']
  },
  {
    id: 'ep04-en-s15-sequencing-is-survival',
    startSec: 392,
    kind: 'comparison',
    eyebrow: 'COUNTERINTUITIVE LEVER',
    headline: 'Sequencing Dictates Band 6.0 vs. Band 8.5 — Headings FIRST',
    leftTitle: 'Printed Page Order',
    rightTitle: 'Band 8.5 Execution Rule',
    rows: [
      { label: 'Task', left: '10 Roman-numeral titles for ¶A–G', right: 'Do Matching Headings FIRST always' },
      { label: 'Impact', left: 'Random order drains 60-minute clock', right: 'Sequencing is survival for 8.5' }
    ],
    revealCuePatterns: ['strategic sequencing', 'Roman numerals']
  },
  {
    id: 'ep04-en-s16-skip-earlier-blocks',
    startSec: 420,
    kind: 'statement',
    eyebrow: 'SKIP TO MAP FIRST',
    headline: 'Skip Printed Q1–13 If Matching Headings Sit at Q14–19',
    lines: [
      'Yes — intentionally bypass earlier True/False blocks on paper',
      'Headings force you to extract each paragraph’s main idea',
      'Reading opening & closing lines builds a full map upfront'
    ],
    lineCuePatterns: ['skip them', 'main idea', 'introduction and the conclusion']
  },
  {
    id: 'ep04-en-s17-drone-flyover-map',
    startSec: 448,
    kind: 'roadmap',
    eyebrow: '5-MINUTE DRONE FLYOVER',
    headline: 'Map All Neighborhoods Before Zooming Into Street Details',
    milestones: [
      { step: '¶B', title: 'Historical Background', note: 'Early origin & context logged on map' },
      { step: '¶D', title: 'Experiment Method', note: 'Lab protocol & variables pinpointed' },
      { step: '¶F', title: 'Environmental Impact', note: 'Consequences anchored for later Qs' }
    ],
    revealCuePatterns: ['drone flyover', 'paragraph D', 'paragraph F']
  },
  {
    id: 'ep04-en-s18-matching-info-last',
    startSec: 476,
    kind: 'comparison',
    eyebrow: 'THE EXACT INVERSE RULE',
    headline: 'Headings Build Scaffolding First — Matching Info Goes LAST',
    leftTitle: 'After Headings Map',
    rightTitle: 'Matching Information',
    rows: [
      { label: 'Focus', left: 'Broad paragraph scaffolding already set', right: 'Hyper-specific detail (Atlantic temp drop)' },
      { label: 'Timing', left: 'Jump straight to ¶F for TFNG / MCQ', right: 'Execute LAST for that passage' }
    ],
    revealCuePatterns: ['scaffolding', 'do these last']
  },
  {
    id: 'ep04-en-s19-anxiety-pushback',
    startSec: 504,
    kind: 'statement',
    eyebrow: 'OVERCOMING SKIP ANXIETY',
    headline: 'Why Skipping Printed Order Actually Reduces Confusion',
    lines: [
      'Common fear: "Won’t skipping around break the narrative thread?"',
      'Unfamiliar dense academic prose overwhelms linear reading',
      'Sequential reading impairs recall on dense essays'
    ],
    lineCuePatterns: ['narrative thread', 'most common fear', 'unfamiliar']
  },
  {
    id: 'ep04-en-s20-filter-less-ram-overload',
    startSec: 532,
    kind: 'diagram',
    eyebrow: 'WORKING MEMORY MECHANICS',
    headline: 'Reading Without a Filter Overloads RAM by Paragraph H',
    nodes: [
      { title: 'No Active Filter', subtitle: '8-paragraph marine biology read linearly', tone: 'terracotta' },
      { title: 'RAM Saturated', subtitle: 'By the end, ¶A is already forgotten', tone: 'gold' },
      { title: 'Zero Structure', subtitle: 'Words decoded, big picture missed', tone: 'cream' }
    ],
    revealCuePatterns: ['specific filter', 'forgotten what paragraph A', 'didn\'t retain']
  },
  {
    id: 'ep04-en-s21-goal-driven-extraction',
    startSec: 560,
    kind: 'diagram',
    eyebrow: 'FILTERED EFFICIENCY',
    headline: 'One Singular Goal per Paragraph Locks Structure In',
    nodes: [
      { title: 'Step 1 · Target ¶A', subtitle: 'Extract main idea & discard fluff', tone: 'gold' },
      { title: 'Step 2 · Lock Map', subtitle: 'Repeat briskly down through passage', tone: 'sage' },
      { title: 'Step 3 · Needle Qs', subtitle: 'Consult map — never full-rescan', tone: 'cream' }
    ],
    revealCuePatterns: ['heading for paragraph A', 'discards the fluff', 'scanning the whole']
  },
  {
    id: 'ep04-en-s22-80-percent-organic-map',
    startSec: 588,
    kind: 'math_board',
    eyebrow: 'ORGANIC EXPOSURE DIVIDEND',
    headline: 'By the Final Block, You Already Know Where 80% Lives',
    prompt: 'Why Matching Information Becomes Fast Verification When Saved for Last',
    items: [
      { badge: 'Prompt Cue', value: 'Temp Drop', note: 'Brain pings ¶F (environmental impact)', tone: 'gold' },
      { badge: 'Prior Work', value: 'Headings + TFNG', note: 'Already scanned passage with purpose', tone: 'sage' }
    ],
    itemCuePatterns: ['paragraph F', 'true false'],
    result: {
      label: 'Mapped Coverage',
      value: '~80% Located',
      explanation: 'Verify directly instead of blind full-text hunting'
    },
    resultTone: 'cream',
    resultCuePattern: '80%'
  },
  {
    id: 'ep04-en-s23-five-rereads-trap',
    startSec: 616,
    kind: 'comparison',
    eyebrow: 'THE AMATEUR INVERSION',
    headline: 'Doing Matching Info First Forces 5–6 Full Rereads',
    leftTitle: 'Band 6.0 Amateur',
    rightTitle: 'Band 8.5 Inversion',
    rows: [
      { label: 'First Move', left: 'Starts Matching Info because it is on top', right: 'Maps via Headings → Ordered → Info last' },
      { label: 'Time Cost', left: 'Rereads same passage 5–6 times', right: 'Single structured pass + fast verify' }
    ],
    revealCuePatterns: ['huge mistake', 'five or six times']
  },

  // ── 644..1148s: Academic 15-20-25 Pacing & General Training Curve ───────────
  {
    id: 'ep04-en-s24-macro-pacing-oxygen',
    startSec: 644,
    kind: 'statement',
    eyebrow: 'MACRO TIME ARCHITECTURE',
    headline: 'A Brilliant Map Fails If You Run Out of Oxygen Before P3',
    lines: [
      'Order of operations fails if clock hits 0 before Passage 3',
      'Never approach 60 minutes fluidly or by intuition',
      'Lock in a rigid, non-negotiable time architecture'
    ],
    lineCuePatterns: ['oxygen', 'passage three', 'non-negotiable']
  },
  {
    id: 'ep04-en-s25-15-20-25-vs-20-20-20',
    startSec: 672,
    kind: 'comparison',
    eyebrow: 'THE 15-20-25 FORMULA',
    headline: 'Why the "Fair" 20-20-20 Split Is Statistically Fatal',
    leftTitle: 'Default 20-20-20 Split',
    rightTitle: 'Band 8.5 15-20-25 Block',
    rows: [
      { label: 'P1 / P2 / P3', left: '20m / 20m / 20m (feels balanced)', right: '15m / 20m / 25m (matches difficulty)' },
      { label: 'Outcome', left: 'Fatal collapse on Passage 3', right: 'Banks 5 extra minutes for final boss' }
    ],
    revealCuePatterns: ['15 minutes', 'balanced']
  },
  {
    id: 'ep04-en-s26-escalating-difficulty',
    startSec: 700,
    kind: 'chart',
    eyebrow: 'ACADEMIC DIFFICULTY CURVE',
    headline: 'Passages Escalate in Length, Density & Cognitive Load',
    legendLeft: 'Band 8.5 (15-20-25 Block)',
    legendRight: 'Fatal Default (20-20-20 Split)',
    yMin: 0,
    yMax: 30,
    yPrefix: '',
    ySuffix: 'm',
    series: [
      { label: 'Passage 1 (Concrete)', acad: 15, gt: 20 },
      { label: 'Passage 2 (Semi-Acad)', acad: 20, gt: 20 },
      { label: 'Passage 3 (Abstract)', acad: 25, gt: 20 }
    ],
    revealCuePatterns: ['escalating difficulty', 'longer', 'Passage 1']
  },
  {
    id: 'ep04-en-s27-passage-1-sprint',
    startSec: 728,
    kind: 'hero',
    eyebrow: 'PASSAGE 1 · 15-MINUTE BLOCK',
    headline: 'Shallow End of the Pool: Concrete, Factual, Blazing Speed',
    badge: '15 Min Hard Cap',
    subline: 'Descriptive history (bicycles) or biology (penguins) — low hidden nuance.',
    metrics: [
      { label: 'STYLE', value: 'Descriptive', note: 'Direct sentences & verifiable facts' },
      { label: 'PACE', value: 'Direct', note: 'Shallow end — clean warm-up sprint' },
      { label: 'LIMIT', value: '15 Minutes', note: 'Do not linger past minute 15' }
    ],
    revealCuePatterns: ['concrete', 'bicycle', 'shallow end']
  },
  {
    id: 'ep04-en-s28-passage-1-cutoff',
    startSec: 756,
    kind: 'math_board',
    eyebrow: 'PASSAGE 1 · TARGET & CUTOFF',
    headline: 'Target 12–13 / 13 — Never Borrow Time From Passage 3',
    prompt: 'The Exorbitant Interest Rate of Overstaying Passage 1',
    items: [
      { badge: 'Accuracy Goal', value: '12–13 / 13', note: 'Harvest high-certainty marks early', tone: 'sage' },
      { badge: 'Minute 15', value: 'Flag & Move', note: 'Even if 10 seconds from Q13', tone: 'terracotta' }
    ],
    itemCuePatterns: ['12 or 13', 'flag it'],
    result: {
      label: 'Overstay Penalty',
      value: '18m = -3m on P3',
      explanation: 'Stolen directly from Passage 3 critical thinking'
    },
    resultTone: 'gold',
    resultCuePattern: 'stolen 3 minutes'
  },
  {
    id: 'ep04-en-s29-passage-2-step-up',
    startSec: 784,
    kind: 'diagram',
    eyebrow: 'PASSAGE 2 · 20-MINUTE BLOCK',
    headline: 'Semi-Academic Prose + Unordered Question Complexity',
    nodes: [
      { title: 'Time Block', subtitle: '20 minutes (Min 15 → Min 35)', tone: 'gold' },
      { title: 'Prose Shift', subtitle: 'Compound & complex semi-academic clauses', tone: 'cream' },
      { title: 'Task Shift', subtitle: 'Matching Headings & Researcher attribution', tone: 'terracotta' }
    ],
    revealCuePatterns: ['20 minute block', 'compound and complex', 'unordered question']
  },
  {
    id: 'ep04-en-s30-passage-2-target',
    startSec: 812,
    kind: 'math_board',
    eyebrow: 'PASSAGE 2 → PASSAGE 3 HANDOFF',
    headline: 'Synthesize Structure for 10–12 / 13, Preserve 25m for P3',
    prompt: 'Escalating From Fact Retrieval to Structural Synthesis',
    items: [
      { badge: 'P2 Skill', value: 'Structure + Map', note: 'Analyzing attribution & paragraph jobs', tone: 'gold' },
      { badge: 'P2 Target', value: '10–12 / 13', note: 'Full 20m used strategically', tone: 'sage' }
    ],
    itemCuePatterns: ['analyzing structure', '10 to 12'],
    result: {
      label: 'Final Boss Budget',
      value: '25 Full Minutes',
      explanation: 'Every single second preserved for Passage 3'
    },
    resultTone: 'terracotta',
    resultCuePattern: '25 full minutes'
  },
  {
    id: 'ep04-en-s31-passage-3-abstract',
    startSec: 840,
    kind: 'statement',
    eyebrow: 'PASSAGE 3 · THE FINAL BOSS',
    headline: 'Abstract Theory, Argument-Heavy Prose & Tricky YNNG',
    lines: [
      'Dense debates: AI ethics or sociological urban decay studies',
      'Packed with Yes / No / Not Given — harder than TFNG',
      'Tests inference & subtle nuance even without a timer'
    ],
    lineCuePatterns: ['abstract', 'artificial intelligence', 'yes, no not given']
  },
  {
    id: 'ep04-en-s32-tfng-vs-ynng-load',
    startSec: 868,
    kind: 'comparison',
    eyebrow: 'MAXIMUM COGNITIVE LOAD',
    headline: 'TFNG Checks Facts — YNNG Demands Writer Claims & Tone',
    leftTitle: 'TFNG (Verifiable Facts)',
    rightTitle: 'YNNG (Claims & Opinions)',
    rows: [
      { label: 'Focus', left: 'Objective dates, numbers & records', right: 'Writer’s underlying claims & stance' },
      { label: 'Load', left: 'Direct evidence check', right: 'Inference, tone & peak RAM demand' }
    ],
    revealCuePatterns: ['verifiable facts', 'underlying claims']
  },
  {
    id: 'ep04-en-s33-20-20-20-collapse',
    startSec: 896,
    kind: 'diagram',
    eyebrow: 'WHY 20-20-20 COLLAPSES ON P3',
    headline: 'Fatigue + Only 20m Left → Keyword Panic & Blind Guessing',
    nodes: [
      { title: 'Min 40 Fatigue', subtitle: '40m spent, hardest text ahead', tone: 'gold' },
      { title: 'Panic Mode', subtitle: 'Executive function collapses into keyword scan', tone: 'terracotta' },
      { title: 'Blind Guesses', subtitle: 'Walks straight into P3 keyword traps', tone: 'terracotta' }
    ],
    revealCuePatterns: ['fatigued', 'keyword traps', 'guess']
  },
  {
    id: 'ep04-en-s34-attention-investment',
    startSec: 924,
    kind: 'math_board',
    eyebrow: 'ATTENTION CAPITAL STRATEGY',
    headline: 'Bank Time Early on P1 → Spend Deep Analysis on P3',
    prompt: '15-20-25 Protects Executive Function Against Panic',
    items: [
      { badge: 'Defense', value: 'Anti-Panic Buffer', note: 'Banked time buys calm analytical reading', tone: 'gold' },
      { badge: 'P3 Target', value: '10–13 / 14', note: 'High-band finish without blind guesses', tone: 'sage' }
    ],
    itemCuePatterns: ['banking time', '10 to 13'],
    result: {
      label: 'Combined Aim',
      value: '32–38 / 40',
      explanation: 'Consistent Band 7.5–8.5 Academic trajectory'
    },
    resultTone: 'cream',
    resultCuePattern: '1520-25'
  },
  {
    id: 'ep04-en-s35-gt-track-shift',
    startSec: 952,
    kind: 'comparison',
    eyebrow: 'GENERAL TRAINING (GT) NUANCES',
    headline: 'GT Reading Uses a Completely Different Landscape & Pacing',
    leftTitle: 'Academic Reading',
    rightTitle: 'General Training (GT)',
    rows: [
      { label: 'Purpose', left: 'University & professional licensing', right: 'Immigration & workplace pathways' },
      { label: 'S1 & S2', left: 'Full-length escalating academic texts', right: 'Short everyday notices & HR guides' }
    ],
    revealCuePatterns: ['general training', 'landscape']
  },
  {
    id: 'ep04-en-s36-gt-s1-s2-speed',
    startSec: 980,
    kind: 'math_board',
    eyebrow: 'GT SECTIONS 1 & 2 · ZERO-ERROR SPRINT',
    headline: 'Easier Everyday Texts, Far More Brutal Scoring Rubric',
    prompt: 'HR Rules, Gym Ads & Train Schedules Demand Near-Zero Errors',
    items: [
      { badge: 'GT S1 + S2', value: '25–30 Min Total', note: 'Complete both sections in under half time', tone: 'gold' },
      { badge: 'Accuracy', value: 'Near-Zero Error', note: 'Cannot drop marks on easy survival texts', tone: 'terracotta' }
    ],
    itemCuePatterns: ['more brutal', '25 to 30'],
    result: {
      label: 'Why Sprint S1–S2?',
      value: 'Buy S3 Capital',
      explanation: 'Every saved minute funds long Section 3 survival'
    },
    resultTone: 'sage',
    resultCuePattern: 'less than half'
  },
  {
    id: 'ep04-en-s37-gt-section-3-equalizer',
    startSec: 1008,
    kind: 'diagram',
    eyebrow: 'GT SECTION 3 · THE EQUALIZER',
    headline: 'GT Section 3 Mirrors an Academic Passage — Preserve 30–35m',
    nodes: [
      { title: 'S1 + S2 Flawless', subtitle: 'Cannot drop marks on cooking-class ads', tone: 'sage' },
      { title: 'S3 Complexity', subtitle: 'Long academic-style prose & nuance', tone: 'terracotta' },
      { title: 'S3 Time Block', subtitle: 'Reserve 30–35 minutes to survive S3', tone: 'gold' }
    ],
    revealCuePatterns: ['cooking class', 'section 3', 'eat up']
  },
  {
    id: 'ep04-en-s38-gt-s3-block-and-fluid-scores',
    startSec: 1036,
    kind: 'statement',
    eyebrow: 'GT TIME & SCORING FLUIDITY',
    headline: '30–35m Saved for S3 — Plus Why Online Score Charts Fluctuate',
    lines: [
      'Preserve a massive 30–35 minute block strictly for GT Section 3',
      'Online conversion charts are NOT fixed laws set in stone',
      'Standardized IELTS raw-to-band thresholds are fluid averages'
    ],
    lineCuePatterns: ['30 to 35', 'conversion charts', 'fluid']
  },
  {
    id: 'ep04-en-s39-statistical-equating',
    startSec: 1064,
    kind: 'comparison',
    eyebrow: 'OFFICIAL SCORING · STATISTICAL EQUATING',
    headline: 'Raw-to-Band Cutoffs Shift Across Forms for Fairness',
    leftTitle: 'Harder Test Form',
    rightTitle: 'Easier Test Form',
    rows: [
      { label: 'Equating', left: 'Data shows slightly tougher items', right: 'Data shows slightly gentler items' },
      { label: 'Cutoff', left: 'Slightly lower raw score hits target', right: 'Higher raw score needed for same band' }
    ],
    revealCuePatterns: ['statistical equating', 'fairness']
  },
  {
    id: 'ep04-en-s40-gt-harsh-benchmarks',
    startSec: 1092,
    kind: 'math_board',
    eyebrow: 'GT APPROXIMATE BENCHMARKS',
    headline: 'GT Band 7.0 ≈ 34–35/40 · Band 8.0 ≈ 37–38/40 (Approx.)',
    prompt: 'Approximate Typical Raw Scores Out of 40 (Varies Slightly via Equating)',
    items: [
      { badge: 'GT Band 7.0', value: '~34–35 / 40', note: 'Only 5–6 misses allowed across the full hour', tone: 'gold' },
      { badge: 'GT Band 8.0', value: '~37–38 / 40', note: 'Razor-thin 2–3 mistake ceiling', tone: 'terracotta' }
    ],
    itemCuePatterns: ['34-35', '37-38'],
    result: {
      label: 'GT Reality',
      value: 'Near-Perfection',
      explanation: 'Equating shifts cutoffs slightly, yet margin stays brutal'
    },
    resultTone: 'cream',
    resultCuePattern: 'margin for error'
  },
  {
    id: 'ep04-en-s41-gt-unforgiving-margin',
    startSec: 1120,
    kind: 'statement',
    eyebrow: 'RAZOR-THIN GT MARGIN',
    headline: 'Miss Only 2–3 Qs for Band 8.0 — Bank S1–S2 Points Early',
    lines: [
      'GT Band 8.0 requires near-perfection across the full hour',
      'Flawless S1–S2 banks guaranteed marks before S3 gauntlet',
      'Easier texts upfront mask a harsh GT scoring curve'
    ],
    lineCuePatterns: ['perfect', 'guaranteed points', 'gauntlet']
  },

  // ── 1148..1680s: Matching Headings 4-Step Method & Worked Example 1 ─────────
  {
    id: 'ep04-en-s42-macro-to-micro',
    startSec: 1148,
    kind: 'statement',
    eyebrow: 'SHIFT TO MICRO MECHANICS',
    headline: 'Macro Gets You to the Start Line — Now Dissect Micro Traps',
    lines: [
      'Drone view + 15-20-25 blocks only bring you to the start line',
      'Now zoom into the specific question types that drain minutes',
      'Dissect the traps that cause peak exam-day anxiety'
    ],
    lineCuePatterns: ['starting line', 'micro level', 'drain']
  },
  {
    id: 'ep04-en-s43-elite-makeover-preview',
    startSec: 1176,
    kind: 'comparison',
    eyebrow: 'BAND 6.0 VS. BAND 8.5 BRAINS',
    headline: 'Live Cognitive Makeovers on IELTS Reading’s Hardest Tasks',
    leftTitle: 'Band 6.0 Reaction',
    rightTitle: 'Band 8.5 Workflow',
    rows: [
      { label: 'Approach', left: 'Keyword hunting under clock stress', right: 'Step-by-step forensic execution' },
      { label: 'Target #1', left: 'Chopping block: Matching Headings', right: '4-step method beats extra distractors' }
    ],
    revealCuePatterns: ['makeovers', 'heavyweight']
  },
  {
    id: 'ep04-en-s44-headings-heavyweight',
    startSec: 1204,
    kind: 'hero',
    eyebrow: 'HEAVYWEIGHT #1 · MATCHING HEADINGS',
    headline: 'Assign Main Titles to ¶A–G While Dodging 2–3 Trap Distractors',
    badge: '4-Step Method',
    subline: 'Usually 10 Roman-numeral options (i–x) for ~7 paragraphs — built to bait keyword hunters.',
    metrics: [
      { label: 'OPTIONS', value: 'i – x (~10)', note: 'More headings than paragraphs' },
      { label: 'TRAPS', value: '2–3 Extras', note: 'Deceptive detail distractors' },
      { label: 'SYSTEM', value: '4 Steps', note: 'Strict Band 8.5 execution workflow' }
    ],
    revealCuePatterns: ['i to x', 'extra', 'four-step']
  },
  {
    id: 'ep04-en-s45-step1-paragraph-first',
    startSec: 1232,
    kind: 'comparison',
    eyebrow: 'HEADINGS · STEP 1',
    headline: 'Read the Paragraph FIRST — Never Pre-Read the 10 Headings',
    leftTitle: 'Instinctive Mistake',
    rightTitle: 'Band 8.5 Step 1',
    rows: [
      { label: 'Order', left: 'Reads all 10 headings first', right: 'Ignores list → reads ¶A first' },
      { label: 'Effect', left: 'Triggers confirmation & keyword bias', right: 'Objective analysis of true main idea' }
    ],
    revealCuePatterns: ['paragraph first', 'cognitive bias']
  },
  {
    id: 'ep04-en-s46-stray-keywords-ram',
    startSec: 1260,
    kind: 'diagram',
    eyebrow: 'HOW WORKING MEMORY BIAS STRIKES',
    headline: 'Stray Heading Keywords Hijack Your Brain Before You Read',
    nodes: [
      { title: 'Pre-Read List', subtitle: '"Chicago tourism" or "costs" stick in RAM', tone: 'terracotta' },
      { title: 'RAM Primed', subtitle: 'Stray nouns float inside working memory', tone: 'gold' },
      { title: 'Loss of Objectivity', subtitle: 'Brain stops analyzing true paragraph job', tone: 'cream' }
    ],
    revealCuePatterns: ['working memory', 'tourism in Chicago', 'objectively']
  },
  {
    id: 'ep04-en-s47-tinted-glasses-to-step2',
    startSec: 1288,
    kind: 'statement',
    eyebrow: 'REMOVE THE TINTED GLASSES',
    headline: 'Let the Paragraph Dictate Its Purpose — Summarize in 5–8 Words',
    lines: [
      'Pre-reading puts tinted glasses on — you force matches to traps',
      'Step 1: Ignore the heading list & go straight to the paragraph',
      'Step 2: Summarize the paragraph’s job in 5–8 words of your own'
    ],
    lineCuePatterns: ['tinted glasses', 'ignore the headings', 'five to eight']
  },
  {
    id: 'ep04-en-s48-three-point-paragraph-scan',
    startSec: 1316,
    kind: 'roadmap',
    eyebrow: 'HEADINGS · STEP 2 STRUCTURE',
    headline: 'Opening Lines → Middle Contrast Pivot → Final Sentence',
    milestones: [
      { step: '1', title: 'First 1–2 Lines', note: 'Read opening setup & topic frame' },
      { step: '2', title: 'Contrast Pivot', note: 'Scan middle for transition turn words' },
      { step: '3', title: 'Final Sentence', note: 'Verify closing conclusion & takeaway' }
    ],
    revealCuePatterns: ['first one or two', 'contrast pivot', 'final sentence']
  },
  {
    id: 'ep04-en-s49-academic-rhetoric-setup',
    startSec: 1344,
    kind: 'statement',
    eyebrow: 'WHY CONTRAST PIVOTS ARE MAGIC',
    headline: 'Academic Writers Set Up an Old Belief Before Pivoting',
    lines: [
      'Academic prose rarely blurts its core claim in sentence 1',
      'Opening lines present an old belief, theory, or misconception',
      'Pivot words mark the exact moment the real argument begins'
    ],
    lineCuePatterns: ['academic rhetoric', 'first sentence', 'old belief']
  },
  {
    id: 'ep04-en-s50-setup-vs-punchline',
    startSec: 1372,
    kind: 'comparison',
    eyebrow: 'SETUP VS. PUNCHLINE',
    headline: 'Sentences Before the Pivot Are Bait — The Real Claim Follows It',
    leftTitle: 'Before Contrast Pivot',
    rightTitle: 'After Contrast Pivot',
    rows: [
      { label: 'Role', left: 'Setup context & distractor bait', right: 'Counter-argument & actual claim' },
      { label: 'Rule', left: 'Do not pick a heading from pre-pivot', right: 'Core main idea almost always sits here' }
    ],
    revealCuePatterns: ['pivot word', 'punchline']
  },
  {
    id: 'ep04-en-s51-step3-kill-detail-traps',
    startSec: 1400,
    kind: 'diagram',
    eyebrow: 'HEADINGS · STEP 3',
    headline: 'Name the Structural Job — Kill Single-Sentence Detail Traps',
    nodes: [
      { title: 'Ask the Job', subtitle: 'Cause? Comparison? Why a bridge failed?', tone: 'gold' },
      { title: 'Insidious Trap', subtitle: 'Distractor repeats 1 eye-catching sentence', tone: 'terracotta' },
      { title: 'Broad Scope', subtitle: 'Real heading covers the entire paragraph', tone: 'sage' }
    ],
    revealCuePatterns: ['bridge collapsed', 'single sentence detail', 'insidious']
  },
  {
    id: 'ep04-en-s52-step4-paraphrase-and-pairs',
    startSec: 1428,
    kind: 'comparison',
    eyebrow: 'HEADINGS · STEP 3 & STEP 4',
    headline: 'Overarching Paraphrase Wins — Cross Off & Defer Stuck Pairs',
    leftTitle: 'Trap vs. Correct',
    rightTitle: 'Step 4 · Pair Resolution',
    rows: [
      { label: 'Wording', left: 'Trap = exact words · Real = paraphrase', right: 'Cross off confirmed headings immediately' },
      { label: 'Stuck?', left: 'Never agonize 5 min on tough pairs', right: 'Note both, flag & resolve as pool shrinks' }
    ],
    revealCuePatterns: ['overarching paraphrase', 'cross off']
  },
  {
    id: 'ep04-en-s53-ex1-sprint-and-intro',
    startSec: 1456,
    kind: 'statement',
    eyebrow: 'WORKED EXAMPLE 1 · GLASS SKYSCRAPERS',
    headline: 'Flag Hard Pairs, Keep Sprinting — Now Dissect Paragraph B',
    lines: [
      'No bonus points for agonizing over one hard item — keep moving',
      'Worked Example 1: Paragraph B on Glass Skyscrapers',
      'S1: "Early planners celebrated glass skyscrapers as transparent modernity"'
    ],
    lineCuePatterns: ['flag the question', 'worked example', 'Glass skyscrapers']
  },
  {
    id: 'ep04-en-s54-ex1-pivot-and-hvac',
    startSec: 1486,
    kind: 'statement',
    eyebrow: 'WORKED EXAMPLE 1 · PARAGRAPH B BODY',
    headline: 'Read Past Sentence 1 — Watch the Turn Into Thermal Reality',
    lines: [
      'S1 ends: "...iconic towers in Chicago & Frankfurt drew millions of tourists."',
      'S2: "YET, thermal imaging over the past decade tells a far grimmer story."',
      'S3: "Unshaded curtain walls trap summer heat & leak warmth all winter."'
    ],
    lineCuePatterns: ['Chicago', 'thermal imaging', 'curtain wall']
  },
  {
    id: 'ep04-en-s55-ex1-three-choices',
    startSec: 1515,
    kind: 'diagram',
    eyebrow: 'WORKED EXAMPLE 1 · CANDIDATE HEADINGS',
    headline: 'Cooling & Heating Up 40% — Compare Three Heading Choices',
    nodes: [
      { title: 'Heading 1', subtitle: 'Booming architectural tourism in Chicago & Frankfurt', tone: 'cream' },
      { title: 'Heading 2', subtitle: 'Why glass facades create severe energy efficiency drawbacks', tone: 'cream' },
      { title: 'Heading 3', subtitle: 'Comparison of steel & concrete manufacturing costs', tone: 'cream' }
    ],
    revealCuePatterns: ['Chicago and Frankfurt', 'energy efficiency', 'manufacturing costs']
  },
  {
    id: 'ep04-en-s56-ex1-band65-dopamine',
    startSec: 1545,
    kind: 'worked_example',
    eyebrow: 'WORKED EXAMPLE 1 · BAND 6.5 TRAP',
    headline: 'How Concrete Nouns Trigger a False Word-for-Word Dopamine Hit',
    prompt: 'Band 6.5 scans Sentence 1 and locks onto familiar proper nouns.',
    statement: 'Spots "Chicago, Frankfurt, tourists" in S1 → matches exact words in Heading 1.',
    highlightWords: ['Chicago, Frankfurt, tourists'],
    highlightCuePattern: 'Chicago',
    steps: [
      'Brain gets a dopamine rush: "Aha! Word-for-word match!"',
      'Picks Heading 1 confidently — and walks straight into a trap.'
    ],
    stepCuePatterns: ['dopamine', 'Pick Heading One'],
    answerReveal: 'Heading 1 Fails: Classic Exact-Word S1 Bait',
    answerCuePattern: 'confident'
  },
  {
    id: 'ep04-en-s57-ex1-detail-trap-to-pivot',
    startSec: 1574,
    kind: 'comparison',
    eyebrow: 'WORKED EXAMPLE 1 · BAND 8.5 PIVOT',
    headline: 'Reject Tourism Bait → Keep Scanning Until You Hit "YET"',
    leftTitle: 'Single-Sentence Trap',
    rightTitle: 'Band 8.5 Pivot Scan',
    rows: [
      { label: 'Scope Check', left: 'Completely wrong — tourism is 1 line only', right: 'Reads S1 setup, keeps scanning structure' },
      { label: 'Trigger', left: 'Stops at sentence 1 nouns', right: 'Executes Step 2: hunts contrast pivot' }
    ],
    revealCuePatterns: ['entirely wrong', 'contrast pivot']
  },
  {
    id: 'ep04-en-s58-ex1-stop-sign-real-estate',
    startSec: 1604,
    kind: 'worked_example',
    eyebrow: 'WORKED EXAMPLE 1 · POST-PIVOT REAL ESTATE',
    headline: '"Yet, Thermal Imaging" Acts Like a Giant Structural Stop Sign',
    prompt: 'Discard S1 praise — weigh what dominates paragraph real estate.',
    statement: 'Post-pivot lines detail trapped heat, winter warmth leaks & +40% HVAC loads.',
    highlightWords: ['trapped heat', '+40% HVAC loads'],
    highlightCuePattern: 'Yet, thermal',
    steps: [
      '"Yet" signals: ignore S1 tourism setup; real argument starts now.',
      'Trapped heat & winter warmth leak dominate paragraph real estate.'
    ],
    stepCuePatterns: ['stop sign', 'trapped summer'],
    answerReveal: 'Post-Pivot Dominates: Severe Heating & Cooling Waste',
    answerCuePattern: 'cooling'
  },
  {
    id: 'ep04-en-s59a-ex1-heading2-verdict',
    startSec: 1634,
    kind: 'worked_example',
    eyebrow: 'WORKED EXAMPLE 1 · FINAL VERDICT',
    headline: 'Post-Pivot Energy Waste Locks In Heading 2 Confidently',
    prompt: 'Compare paragraph real estate directly against the heading pool.',
    statement: 'Core message proves glass facades waste a massive amount of energy.',
    highlightWords: ['massive amount of energy'],
    highlightCuePattern: 'waste a massive',
    steps: [
      'Post-pivot information dominates the paragraph’s real estate.',
      'Ignores shiny Heading 1 tourist bait completely.'
    ],
    stepCuePatterns: ['real estate', 'shiny tourist'],
    answerReveal: 'Answer: Heading 2 — Severe Energy Efficiency Drawbacks',
    answerCuePattern: 'heading 2'
  },
  {
    id: 'ep04-en-s59b-ex1-paraphrase-lesson',
    startSec: 1656,
    kind: 'statement',
    eyebrow: 'WORKED EXAMPLE 1 · PARAPHRASE SHIFT',
    headline: 'Forensic Reading Dissects the Skeleton — Not Exact Words',
    lines: [
      'Correct heading avoids exact passage words entirely',
      '"Energy efficiency drawbacks" encapsulates heat trap + winter leak',
      'Forensic reading dissects the skeleton of the author’s argument'
    ],
    lineCuePatterns: ['vocabulary shift', 'high-level paraphrase', 'forensic reading']
  },

  // ── 1680..2060s: Summary Completion A vs B & Worked Example 2 ───────────────
  {
    id: 'ep04-en-s60a-summary-two-versions',
    startSec: 1680,
    kind: 'comparison',
    eyebrow: 'HEAVYWEIGHT #2 · SUMMARY COMPLETION',
    headline: 'Two Distinct Summary Formats — Never Mix Their Strategies',
    leftTitle: 'Version A (Passage Words)',
    rightTitle: 'Version B (Word Bank A–H)',
    rows: [
      { label: 'Format', left: 'Synthesized summary filled from passage', right: 'Summary + lettered word box (A–H)' },
      { label: 'Rule', left: 'Instructions yell: ONE WORD ONLY', right: 'Heavy synonym paraphrase required' }
    ],
    revealCuePatterns: ['Summary Completion', 'two distinct versions']
  },
  {
    id: 'ep04-en-s60b-version-a-exact-form',
    startSec: 1708,
    kind: 'statement',
    eyebrow: 'VERSION A · UNFORGIVING FORM RULE',
    headline: 'Copy Exact Spelling & Plural Form — "Bus" Fails If Text Says "Buses"',
    lines: [
      'Respect word caps strictly (ONE WORD ONLY / NO MORE THAN TWO)',
      'Exact word form required: plural "buses" cannot become singular "bus"',
      'Computer test: verify letter-for-letter as you type'
    ],
    lineCuePatterns: ['one word only', 'buses', 'computer delivered']
  },
  {
    id: 'ep04-en-s61-version-a-spelling-b-bank',
    startSec: 1736,
    kind: 'comparison',
    eyebrow: 'TYPO RISK VS. WORD BANK PARAPHRASE',
    headline: 'Zero Tolerance for Typos in A — Heavy Paraphrasing in B',
    leftTitle: 'Version A (Typing Check)',
    rightTitle: 'Version B (Word Bank A–H)',
    rows: [
      { label: 'Risk', left: '1 spelling typo = 0 marks', right: 'Box word is rarely the exact text word' },
      { label: 'Next', left: 'Proofread every typed letter', right: 'Use the 3-step fast completion workflow' }
    ],
    revealCuePatterns: ['typo means zero', 'heavily paraphrased']
  },
  {
    id: 'ep04-en-s62-summary-step1-beacon',
    startSec: 1764,
    kind: 'roadmap',
    eyebrow: 'SUMMARY WORKFLOW · STEP 1',
    headline: 'Find the Exact 2-Paragraph Slice via Title or Beacon Noun',
    milestones: [
      { step: '1', title: 'Check Title', note: 'Read summary box title or first major noun' },
      { step: '2', title: 'Beacon Scan', note: 'Scan passage for "discovery of penicillin"' },
      { step: '3', title: 'Narrow Slice', note: 'Lock onto ¶C–D & ignore remaining text' }
    ],
    revealCuePatterns: ['title of the summary', 'penicillin', 'discovery']
  },
  {
    id: 'ep04-en-s63-summary-step2-predict-pos',
    startSec: 1794,
    kind: 'statement',
    eyebrow: 'SUMMARY WORKFLOW · STEP 2',
    headline: 'Predict Part of Speech BEFORE Looking Back at the Passage',
    lines: [
      'All summary blanks live inside that narrow 2-paragraph slice',
      'Game-changing time saver: predict grammar before reading text',
      'Ask: which part of speech MUST logically fit this blank?'
    ],
    lineCuePatterns: ['narrow slice', 'Predict grammar', 'part of speech']
  },
  {
    id: 'ep04-en-s64a-grammar-noun-slot',
    startSec: 1822,
    kind: 'worked_example',
    eyebrow: 'GRAMMAR PREDICTION · NOUN SLOT',
    headline: '"A Dramatic Reduction in ___" Strictly Requires a Noun',
    prompt: 'Test grammatical slots before scanning a single line of the text.',
    statement: 'Summary frame: "a dramatic reduction in ___" → after preposition "in".',
    highlightWords: ['reduction in ___'],
    highlightCuePattern: 'reduction in',
    steps: [
      'Preposition "in" grammatically requires a noun object.',
      'Context of reduction signals uncountable or plural noun.'
    ],
    stepCuePatterns: ['preposition in', 'uncountable'],
    answerReveal: 'Predicted Slot: Noun (emissions / cost)',
    answerCuePattern: 'emissions'
  },
  {
    id: 'ep04-en-s64b-grammar-adj-verb-slots',
    startSec: 1846,
    kind: 'comparison',
    eyebrow: 'GRAMMAR PREDICTION · ADJECTIVE & VERB',
    headline: 'Comparatives Demand Adjectives — "to ___" Demands Base Verbs',
    leftTitle: '"proved far more ___ than"',
    rightTitle: '"attempted to ___"',
    rows: [
      { label: 'Cue', left: 'Modifier "more" + state of being', right: 'Infinitive marker "to"' },
      { label: 'Slot', left: 'ADJECTIVE (efficient / durable)', right: 'BASE VERB (accelerate / replicate)' }
    ],
    revealCuePatterns: ['far more', 'attempted to']
  },
  {
    id: 'ep04-en-s65-dual-filter-power',
    startSec: 1874,
    kind: 'diagram',
    eyebrow: 'WHY GRAMMAR PREDICTION WINS',
    headline: 'Grammar + Meaning Dual Filter Kills Half the Word Bank Instantly',
    nodes: [
      { title: 'Instant 50% Cut', subtitle: 'Eliminates wrong parts of speech upfront', tone: 'gold' },
      { title: 'Dual Filter', subtitle: 'Must pass BOTH grammar & meaning gates', tone: 'sage' },
      { title: 'Worked Ex 2', subtitle: 'See it live on Deep-Sea Vent Bacteria', tone: 'cream' }
    ],
    revealCuePatterns: ['eliminate half', 'dual filter', 'word bank']
  },
  {
    id: 'ep04-en-s66a-ex2-vent-passage',
    startSec: 1900,
    kind: 'statement',
    eyebrow: 'WORKED EXAMPLE 2 · DEEP-SEA VENTS',
    headline: 'Read the Source Fact, Summary Blank & 5-Option Word Bank',
    lines: [
      'Passage: "Deep-sea vent bacteria rely on hydrogen sulfide... to manufacture organic nutrients."',
      'Summary: "...depend on chemical compounds to [29] ___ essential nutrients."',
      'Word Bank: A consume · B synthesize · C eliminate · D transport · E synthesis'
    ],
    lineCuePatterns: ['deep sea vents', 'blank 29', 'synthesis']
  },
  {
    id: 'ep04-en-s67a-ex2-infinitive-gate',
    startSec: 1930,
    kind: 'comparison',
    eyebrow: 'WORKED EXAMPLE 2 · GRAMMAR GATE',
    headline: 'Infinitive Marker "to" Locks Slot [29] Strictly to a Base Verb',
    leftTitle: 'Summary Frame',
    rightTitle: 'Step 2 Execution',
    rows: [
      { label: 'Anchor', left: '"...chemical compounds TO [29] ___"', right: 'Must be a BASE VERB — zero nouns' },
      { label: 'Filter', left: 'Context narrows verbs down further', right: 'Engage grammar filter on A–E first' }
    ],
    revealCuePatterns: ['infinitive marker', 'predict the grammar']
  },
  {
    id: 'ep04-en-s68-ex2-morphology-kill-e',
    startSec: 1960,
    kind: 'worked_example',
    eyebrow: 'WORKED EXAMPLE 2 · MORPHOLOGY FILTER',
    headline: 'Option E ("synthesis") Dies Instantly on "-sis" Noun Morphology',
    prompt: 'Audit Bank A–E through the base-verb filter before checking meaning.',
    statement: 'A consume (v) · B synthesize (v) · C eliminate (v) · D transport (v) · E synthesis (n).',
    highlightWords: ['E synthesis (n)'],
    highlightCuePattern: 'ending with an SIS',
    steps: [
      'A, B, C, D pass the base-verb grammar gate.',
      'E "synthesis" ends in -sis → NOUN → killed on grammar alone.'
    ],
    stepCuePatterns: ['base verb', 'option E is instantly'],
    answerReveal: 'Grammar Wall: Option E Killed Without Re-Reading Text',
    answerCuePattern: 'synthesizing'
  },
  {
    id: 'ep04-en-s69a-ex2-meaning-filter',
    startSec: 1990,
    kind: 'worked_example',
    eyebrow: 'WORKED EXAMPLE 2 · MEANING FILTER',
    headline: 'Match Passage Verb "Manufacture" Against Remaining Verbs A–D',
    prompt: 'Passage slice: "...use hydrogen sulfide to MANUFACTURE organic nutrients."',
    statement: 'Test A consume · C eliminate · D transport · B synthesize.',
    highlightWords: ['MANUFACTURE'],
    highlightCuePattern: 'manufacture',
    steps: [
      'Lookalike trap cleared — now apply the meaning filter.',
      'Passage verb is "manufacture" → need its exact verb synonym.'
    ],
    stepCuePatterns: ['meaning filter', 'manufacture'],
    answerReveal: 'Compare Remaining Verbs Against "Manufacture"',
    answerCuePattern: 'organic nutrients'
  },
  {
    id: 'ep04-en-s69b-ex2-verdict-b',
    startSec: 2019,
    kind: 'worked_example',
    eyebrow: 'WORKED EXAMPLE 2 · VERDICT',
    headline: 'Synthesize = Chemically Manufacture — Clean Dual-Filter Win',
    prompt: 'Eliminate opposite & unrelated verbs systematically.',
    statement: 'A consume (opposite) · C eliminate (no) · D transport (no) · B synthesize (yes).',
    highlightWords: ['B synthesize'],
    highlightCuePattern: 'Synthesize',
    steps: [
      'Consume = opposite · Eliminate & transport do not fit.',
      'Synthesize means to chemically make or manufacture nutrients.'
    ],
    stepCuePatterns: ['opposite', 'chemically make'],
    answerReveal: 'Answer: B — synthesize (Unbreachable Dual Filter)',
    answerCuePattern: 'answer is B'
  },
  {
    id: 'ep04-en-s70-analysis-beats-intuition',
    startSec: 2042,
    kind: 'statement',
    eyebrow: 'WHY DUAL FILTERING WINS',
    headline: 'Analysis Is Reliable — Intuition Fails Standardized Tests',
    lines: [
      'Dual filtering forces systematic analysis over risky intuition',
      'Worked Example 3: Matching Information sequencing proof',
      'Watch the mathematical time swing on the ultimate time vampire'
    ],
    lineCuePatterns: ['analytical', 'Worked example three', 'following information']
  },

  // ── 2070..2238s: Worked Example 3 — Matching Information 12-Minute Swing ────
  {
    id: 'ep04-en-s71-ex3-time-vampire',
    startSec: 2070,
    kind: 'hero',
    eyebrow: 'WORKED EXAMPLE 3 · PASSAGE 2 LAYOUT',
    headline: '7-Paragraph Passage With Q14–18 Matching Info Printed on Top',
    badge: '7 Paragraphs',
    subline: 'Q14–18 Matching Info · Q19–23 TFNG · Q24–26 Summary Completion.',
    metrics: [
      { label: 'Q14–18', value: 'Match Info', note: 'Unordered — printed first as bait' },
      { label: 'Q19–23', value: 'TFNG', note: 'Ordered downward express train' },
      { label: 'Q24–26', value: 'Summary', note: 'Ordered compressed slice' }
    ],
    revealCuePatterns: ['14 through 18', '19 through 23', '24 through 26']
  },
  {
    id: 'ep04-en-s72-ex3-band65-start-q14',
    startSec: 2092,
    kind: 'diagram',
    eyebrow: 'WORKED EXAMPLE 3 · BAND 6.5 TRAP',
    headline: 'Starting at Printed Q14 Forces Repeated 7-Paragraph Sweeps',
    nodes: [
      { title: 'Printed First', subtitle: 'Band 6.5 blindly starts at Q14', tone: 'terracotta' },
      { title: 'Full Scans ×5', subtitle: 'Reads entire 7-paragraph text per item', tone: 'terracotta' },
      { title: '16 Min Burned', subtitle: 'Time vampire drains clock before Q19', tone: 'gold' }
    ],
    revealCuePatterns: ['starts with question 14', 'specific detail']
  },
  {
    id: 'ep04-en-s73-ex3-band85-skip-down',
    startSec: 2122,
    kind: 'roadmap',
    eyebrow: 'WORKED EXAMPLE 3 · BAND 8.5 PIVOT',
    headline: 'Ignore Q14–18 Initially → Jump Down to Ordered Q19–26',
    milestones: [
      { step: '1', title: 'Spot Unordered', note: 'Recognize Q14–18 as Matching Info' },
      { step: '2', title: 'Bypass Q14–18', note: 'Skip straight down to Q19–26 first' },
      { step: '3', title: 'TFNG + Summary', note: 'Tackle the ordered express-train block' }
    ],
    revealCuePatterns: ['order of operations', 'completely ignores', 'true false']
  },
  {
    id: 'ep04-en-s74-ex3-11min-ordered-sweep',
    startSec: 2152,
    kind: 'math_board',
    eyebrow: 'WORKED EXAMPLE 3 · EXPRESS TRAIN DIVIDEND',
    headline: '11-Min Ordered Sweep Organically Absorbs 80% of the Text',
    prompt: 'Moving Downward With Purpose Builds a Free Mental Geography',
    items: [
      { badge: 'Q19–26 Time', value: '~11 Minutes', note: 'Systematic top-to-bottom ordered pass', tone: 'gold' },
      { badge: 'Hidden Bonus', value: '~80% Mapped', note: 'Absorbed passage layout without cramming', tone: 'sage' }
    ],
    itemCuePatterns: ['11 minutes', '80%'],
    result: {
      label: 'Geography Ready',
      value: 'Map Locked In',
      explanation: 'No memorization needed — built organically'
    },
    resultTone: 'cream',
    resultCuePattern: 'geography'
  },
  {
    id: 'ep04-en-s75-ex3-lightbulb-ping',
    startSec: 2182,
    kind: 'worked_example',
    eyebrow: 'WORKED EXAMPLE 3 · THE LIGHTBULB PING',
    headline: 'Return to Q14–18 Last — Brain Immediately Pings Paragraph E',
    prompt: 'Prompt asks for "financial cost of the new filtration system".',
    statement: 'Brain pings: "I read filtration costs during TFNG Q21 in Paragraph E!"',
    highlightWords: ['Paragraph E'],
    highlightCuePattern: 'paragraph E',
    steps: [
      '4 out of 5 specific details are already located in memory.',
      'Only quick verification needed instead of blind full-text scans.'
    ],
    stepCuePatterns: ['financial cost', 'light bulb'],
    answerReveal: '4 of 5 Details Already Mapped — Fast Verification Only',
    answerCuePattern: 'question 21'
  },
  {
    id: 'ep04-en-s76-ex3-12-minute-swing',
    startSec: 2212,
    kind: 'math_board',
    eyebrow: 'WORKED EXAMPLE 3 · MATH PROOF',
    headline: '16 Min vs. 4 Min = A 12-Minute Swing on One Passage',
    prompt: 'Same Reading Speed — Pure Sequencing Advantage on Q14–18',
    items: [
      { badge: 'Band 6.5 Order', value: '16 Minutes', note: 'Starts Matching Info first → 5 full rescans', tone: 'terracotta' },
      { badge: 'Band 8.5 Order', value: '4 Minutes', note: 'Solves ordered Q19–26 first → fast verify', tone: 'sage' }
    ],
    itemCuePatterns: ['four minutes', '16 minutes'],
    result: {
      label: 'Net Time Reclaimed',
      value: '12-Min Swing',
      explanation: 'Not reading faster — sequencing smarter'
    },
    resultTone: 'gold',
    resultCuePattern: '12 minute swing'
  },

  // ── 2240..2512s: Thai L1 Translation Trap, Cognitive Load & Pointillism ─────
  {
    id: 'ep04-en-s77-ghost-in-machine',
    startSec: 2238,
    kind: 'statement',
    eyebrow: 'PSYCHOLOGICAL PITFALL · GHOST IN THE MACHINE',
    headline: 'The Translation Trap — Biggest Time Drain for Thai L1 Readers',
    lines: [
      'Even perfect pacing fails if your brain quietly drains RAM',
      'Highest-frequency time loss noted for Thai L1 & L2 readers',
      'Strikes most aggressively during Matching Headings'
    ],
    lineCuePatterns: ['ghost in the machine', 'translation trap', 'tie test takers']
  },
  {
    id: 'ep04-en-s78-word-for-word-habit',
    startSec: 2268,
    kind: 'comparison',
    eyebrow: 'WHY TRANSLATORS FREEZE',
    headline: 'Mental Word-for-Word Translation Misses the Forest for Trees',
    leftTitle: 'Translator Reflex',
    rightTitle: 'Purpose-First Reading',
    rows: [
      { label: 'Habit', left: 'Translates every English word to L1', right: 'Catches overarching paragraph purpose' },
      { label: 'Freeze', left: 'Gets bogged down in micro-details', right: 'Skips micro-modifiers, keeps flow' }
    ],
    revealCuePatterns: ['translation', 'every single English']
  },
  {
    id: 'ep04-en-s79a-hyphenated-forest-trap',
    startSec: 2296,
    kind: 'statement',
    eyebrow: 'COGNITIVE LOAD THEORY (JOHN SWELLER)',
    headline: 'Freezing on One Adjective Exhausts Working Memory RAM',
    lines: [
      'Translators freeze on complex hyphenated academic adjectives',
      'Classic symptom of missing the forest for the trees',
      'Sweller’s theory: working memory holds strictly limited load'
    ],
    lineCuePatterns: ['hyphenated', 'forest for the trees', 'Sweller']
  },
  {
    id: 'ep04-en-s79b-90-percent-ram-burn',
    startSec: 2324,
    kind: 'math_board',
    eyebrow: 'WORKING MEMORY COLLAPSE',
    headline: 'Spending 90% of Mental RAM Translating Erases the Subject',
    prompt: 'Navigating English-to-L1 Syntax Drains RAM Before the Period',
    items: [
      { badge: 'RAM Burn', value: '90% Translating', note: 'Converting 20-word syntax word-for-word', tone: 'terracotta' },
      { badge: 'At Period', value: 'Subject Gone', note: 'Words decoded — meaning completely lost', tone: 'gold' }
    ],
    itemCuePatterns: ['90%', 'completely forgotten'],
    result: {
      label: 'RAM Crash',
      value: 'Meaning Lost',
      explanation: 'Decoded individual words yet dropped the meaning'
    },
    resultTone: 'cream',
    resultCuePattern: 'individual words'
  },
  {
    id: 'ep04-en-s80a-drop-puzzle-10min-cost',
    startSec: 2352,
    kind: 'math_board',
    eyebrow: 'THE 10-MINUTE DIVIDEND',
    headline: 'Stop Translating Word-for-Word → Reclaim Nearly 10 Minutes',
    prompt: 'Holding a Translation Weight Drops the Comprehension Puzzle',
    items: [
      { badge: 'Time Saved', value: '~10 Minutes', note: 'Half of Passage 2’s entire clock', tone: 'sage' },
      { badge: 'Exact Words', value: 'Not Needed', note: 'Headings care about structural purpose', tone: 'gold' }
    ],
    itemCuePatterns: ['drop the puzzle', '10 minutes'],
    result: {
      label: 'Massive Swing',
      value: 'Half of P2 Clock',
      explanation: 'Reclaims enough time to finish with calm precision'
    },
    resultTone: 'cream',
    resultCuePattern: 'nearly 10'
  },
  {
    id: 'ep04-en-s81-translator-to-investigator',
    startSec: 2380,
    kind: 'diagram',
    eyebrow: 'PERMANENT FIX · IDENTITY SHIFT',
    headline: 'Stop Being a Translator → Become a Structural Investigator',
    nodes: [
      { title: 'Finish Strong', subtitle: 'Stop blindly bubbling C on final 10 Qs', tone: 'terracotta' },
      { title: 'Investigator', subtitle: 'Hunt structural pivots (However / Yet)', tone: 'gold' },
      { title: 'Purpose First', subtitle: 'Summarize paragraph job, not literal words', tone: 'sage' }
    ],
    revealCuePatterns: ['last 10 questions', 'investigator', 'structural pivot']
  },
  {
    id: 'ep04-en-s81b-function-over-jargon',
    startSec: 2408,
    kind: 'statement',
    eyebrow: 'FUNCTION OVER DEFINITION',
    headline: 'Track What the Block Is DOING — Ignore Obscure Jargon',
    lines: [
      'Summarize job: "comparing two methods" or "why plan failed"',
      'Zero need to translate specific chemical compound names',
      'Analogy: stepping back from a massive pointillism painting'
    ],
    lineCuePatterns: ['comparing two', 'failure', 'pointillism']
  },
  {
    id: 'ep04-en-s82-pointillism-step-back',
    startSec: 2436,
    kind: 'comparison',
    eyebrow: 'THE POINTILLISM PAINTING ANALOGY',
    headline: 'Nose on One Red Dot = Translation · Step Back = Main Idea',
    leftTitle: 'Staring at One Dot',
    rightTitle: 'Stepping Back From Canvas',
    rows: [
      { label: 'Focus', left: 'Analyzes one red dot’s shade & makeup', right: 'Uses contrast pivot as horizon line' },
      { label: 'Clarity', left: 'Completely misses the landscape', right: 'Dots blur together → sees main idea' }
    ],
    revealCuePatterns: ['canvas', 'horizon line']
  },
  {
    id: 'ep04-en-s83-ambiguity-tolerance',
    startSec: 2464,
    kind: 'statement',
    eyebrow: 'HALLMARK OF BAND 8+ READERS',
    headline: 'Tolerate 3 Unknown Nouns While Tracking Functional Purpose',
    lines: [
      'Step back — dots blur together and the main idea appears',
      'Resist translating when 3 specific nouns are unfamiliar',
      'Tolerance for ambiguity marks Band 8+ reading mastery'
    ],
    lineCuePatterns: ['whole picture', 'three specific nouns', 'tolerance for ambiguity']
  },

  // ── 2492..2932s: Interactive Audio Drills A, B & C (STRICT POST-PAUSE REVEALS)
  {
    id: 'ep04-en-s84a-theory-to-execution',
    startSec: 2492,
    kind: 'statement',
    eyebrow: 'FROM THEORY TO EXECUTION',
    headline: 'Put Your Mental Map in the Hot Seat — Application Locks Memory',
    lines: [
      'Macro pacing, micro tactics & psychology are now mapped',
      'Theory is useless without pressure-tested execution',
      'Interactive Audio Drills: pause, lock in, then verify'
    ],
    lineCuePatterns: ['macro', 'hot seat', 'interactive audio']
  },
  {
    id: 'ep04-en-s84b-drills-format',
    startSec: 2520,
    kind: 'hero',
    eyebrow: 'PAUSE & SOLVE · 3 LIVE DRILLS',
    headline: 'Treat Every Pause Like a Real Diagnostic Exam Checkpoint',
    badge: '3 Live Drills',
    subline: 'Lock in your choice during each pause before the Band 8+ debrief unlocks.',
    metrics: [
      { label: 'DRILL A', value: 'Sequencing', note: 'Pick the first Passage 2 question block' },
      { label: 'DRILL B', value: 'Main Idea', note: 'Defeat the 1-sentence concrete-noun bait' },
      { label: 'DRILL C', value: 'GT Curve', note: 'Test General Training Band 7.0 math' }
    ],
    revealCuePatterns: ['brief mental pause', 'diagnostic', 'Drill A']
  },
  {
    id: 'ep04-en-s85-drill-a-scenario',
    startSec: 2548,
    kind: 'diagram',
    eyebrow: 'DRILL A · QUESTION ORDER SCENARIO',
    headline: 'Passage 2 Lists Three Blocks — Which Set Goes FIRST?',
    nodes: [
      { title: 'Q14–18', subtitle: '5 Matching Headings', tone: 'gold' },
      { title: 'Q19–22', subtitle: '4 Matching Researchers', tone: 'cream' },
      { title: 'Q23–26', subtitle: '4 Sentence Completions', tone: 'cream' }
    ],
    revealCuePatterns: ['14 through 18', '19 through 22', 'sentence completions']
  },
  {
    id: 'ep04-en-s86-drill-a-pause',
    startSec: 2572,
    kind: 'statement',
    eyebrow: 'DRILL A · PAUSE & LOCK IN',
    headline: 'Pause & Decide: Which of the Three Sets Do You Tackle FIRST?',
    lines: [
      'A: Q14–18 Matching Headings · B: Q19–22 Researchers · C: Q23–26 Completions',
      'Take a second — lock in your choice & think express train',
      'Instinct says Sentence Completions first — test that instinct!'
    ],
    lineCuePatterns: ['tackle first', 'Take a second', 'sentence completions first']
  },
  {
    id: 'ep04-en-s87-drill-a-verdict',
    startSec: 2594,
    kind: 'worked_example',
    eyebrow: 'DRILL A · VERDICT & SCAFFOLDING',
    headline: 'Sentence Completions First Is Wrong — Build the Map First',
    prompt: 'Why override the instinct to start with ordered Sentence Completions?',
    statement: 'Headings scan opening & closing lines of every ¶ → full passage map in 5 min.',
    highlightWords: ['5 min', 'every ¶'],
    highlightCuePattern: 'five minutes',
    steps: [
      'Drone map strategy overrides starting with Sentence Completions.',
      'First 5 minutes construct complete high-level scaffolding.'
    ],
    stepCuePatterns: ['entirely wrong', 'scaffolding'],
    answerReveal: 'Answer: Tackle Q14–18 Matching Headings FIRST',
    answerCuePattern: '14 through 18 first'
  },
  {
    id: 'ep04-en-s88a-drill-a-researchers',
    startSec: 2622,
    kind: 'comparison',
    eyebrow: 'DRILL A · DOWNSTREAM PAYOFF',
    headline: 'How Your 5-Minute Map Supercharges the Final 8 Questions',
    leftTitle: 'Q19–22 Researchers',
    rightTitle: 'Q23–26 Completions',
    rows: [
      { label: 'Type', left: 'Unordered name matching', right: 'Ordered downward fill-ins' },
      { label: 'Map Boost', left: 'Capitalized name clusters already noted', right: 'Jump straight to exact slice → lightning fast' }
    ],
    revealCuePatterns: ['capitalized names', 'sentence completions']
  },
  {
    id: 'ep04-en-s88b-drill-b-intro',
    startSec: 2652,
    kind: 'statement',
    eyebrow: 'DRILL B · MAIN IDEA VS. DETAIL',
    headline: 'Next Diagnostic: Avoiding the Single-Sentence Detail Trap',
    lines: [
      'Without a map you wander blind — with a map Q23–26 fly by',
      'Drill B tests Main Idea vs. single-sentence detail trap',
      'Scenario: Paragraph opens with 1 line on a 1998 Norway study'
    ],
    lineCuePatterns: ['wandering blindly', 'drill B', '1998 study']
  },
  {
    id: 'ep04-en-s89-drill-b-setup',
    startSec: 2678,
    kind: 'comparison',
    eyebrow: 'DRILL B · SENTENCE PROPORTIONS',
    headline: '1 Sentence on Norway vs. 5 Sentences on Global Satellites',
    leftTitle: 'Sentence 1 (Opening)',
    rightTitle: 'Sentences 2–6 (After Pivot)',
    rows: [
      { label: 'Volume', left: '1 sentence: 1998 Norway researchers', right: '5 long sentences after immediate pivot' },
      { label: 'Choice', left: 'Option A: Norwegian researchers', right: 'Option B: Global satellite glacier monitoring' }
    ],
    revealCuePatterns: ['five long sentences', 'Norwegian researchers']
  },
  {
    id: 'ep04-en-s90-drill-b-pause-1',
    startSec: 2702,
    kind: 'statement',
    eyebrow: 'DRILL B · PAUSE & CHECK',
    headline: 'Pause: Count Paragraph Real Estate — Resist Concrete-Noun Bait',
    lines: [
      'Think about the real estate of the paragraph — ignore shiny nouns',
      'Panicked instinct jumps on "Norway" in sentence one',
      'Wait — check whether that concrete noun is pure bait'
    ],
    lineCuePatterns: ['real estate', 'jump on Norway', 'concrete noun']
  },
  {
    id: 'ep04-en-s91a-drill-b-deep-check',
    startSec: 2728,
    kind: 'diagram',
    eyebrow: 'DRILL B · STRUCTURAL REAL ESTATE AUDIT',
    headline: 'Weigh Paragraph Proportions Before Locking Your Heading',
    nodes: [
      { title: '1 / 6 Lines (17%)', subtitle: '1998 Norway study — opening hook', tone: 'terracotta' },
      { title: 'Immediate Pivot', subtitle: 'Shifts from 1998 to modern remote sensing', tone: 'gold' },
      { title: '5 / 6 Lines (83%)', subtitle: 'Antarctica, Greenland & Himalayas tracking', tone: 'sage' }
    ],
    revealCuePatterns: ['1998 study', 'pivots', 'Himalayas']
  },
  {
    id: 'ep04-en-s92-drill-b-final-pause',
    startSec: 2758,
    kind: 'statement',
    eyebrow: 'DRILL B · FINAL LOCK-IN PAUSE',
    headline: 'Ignore the Shiny Concrete Noun — Lock Your Verdict Now',
    lines: [
      'Choice A: Norwegian Researchers (S1 concrete noun)',
      'Choice B: Global Satellite Glacier Monitoring (S2–S6 body)',
      'Panicked instinct grabs "Norway" — check if it is bait'
    ],
    lineCuePatterns: ['focus on Norwegian', 'Take a second', 'jump on Norway']
  },
  {
    id: 'ep04-en-s93-drill-b-answer',
    startSec: 2780,
    kind: 'worked_example',
    eyebrow: 'DRILL B · VERDICT & TRAP ANATOMY',
    headline: 'Classic Single-Sentence Example Trap Defused',
    prompt: 'Why did the writers place "1998" and "Norway" right at sentence one?',
    statement: 'Distinct proper nouns in S1 bait anxious candidates hunting quick wins.',
    highlightWords: ['1998', 'Norway'],
    highlightCuePattern: '1998',
    steps: [
      '1998 Norway is purely a historical starting hook (1 sentence).',
      'Writers intentionally bait anxious readers at sentence one.'
    ],
    stepCuePatterns: ['single sentence example', 'quick win'],
    answerReveal: 'Answer: Global Satellite Glacier Monitoring',
    answerCuePattern: 'global satellite glacier monitoring'
  },
  {
    id: 'ep04-en-s94-drill-b-real-estate',
    startSec: 2808,
    kind: 'math_board',
    eyebrow: 'DRILL B · REAL ESTATE PROOF',
    headline: '5 Sentences of Global Monitoring Outweigh 1 Historical Hook',
    prompt: 'Sentence Share Inside the 6-Sentence Paragraph (Pointillism View)',
    items: [
      { badge: 'Sentence 1', value: '1 / 6 (17%)', note: '1998 Norway — historical opening hook only', tone: 'terracotta' },
      { badge: 'Sentences 2–6', value: '5 / 6 (83%)', note: 'Modern global satellite glacier monitoring', tone: 'sage' }
    ],
    itemCuePatterns: ['One sentence', 'Five sentences'],
    result: {
      label: 'Structural Main Idea',
      value: 'Global Monitoring',
      explanation: 'Ignore the single-sentence example trap'
    },
    resultTone: 'gold',
    resultCuePattern: 'global monitoring'
  },
  {
    id: 'ep04-en-s95-drill-c-prompt',
    startSec: 2834,
    kind: 'math_board',
    eyebrow: 'DRILL C · PAUSE & SOLVE',
    headline: '33 / 40 (82.5%) on GT Reading — Did You Hit Band 7.0?',
    prompt: 'Check Your Answer Key Against General Training Scoring Reality',
    items: [
      { badge: 'Raw Score', value: '33 / 40', note: 'General Training practice test result', tone: 'gold' },
      { badge: 'Percent', value: '82.5%', note: 'Feels like a solid university B grade', tone: 'cream' }
    ],
    itemCuePatterns: ['33 out of 40', '82.5'],
    result: {
      label: 'Pause & Decide',
      value: 'Yes or No?',
      explanation: 'Think about the steep GT grading curve'
    },
    resultTone: 'terracotta',
    resultCuePattern: 'Yes or no'
  },
  {
    id: 'ep04-en-s96-drill-c-verdict',
    startSec: 2864,
    kind: 'worked_example',
    eyebrow: 'DRILL C · HARSH TRUTH VERDICT',
    headline: '82.5% Feels Like Band 7.0 — Steep GT Curve Says Otherwise',
    prompt: 'GT Sections 1 & 2 test basic survival English → harsher band cutoffs.',
    statement: '32–33 / 40 on GT Reading lands at approximately Band 6.5.',
    highlightWords: ['Band 6.5'],
    highlightCuePattern: 'band 6.5',
    steps: [
      'University 82% = B, but GT Reading curve is notoriously steep.',
      'Survival English in S1–S2 raises the raw-score threshold.'
    ],
    stepCuePatterns: ['steep grading curve', 'survival English'],
    answerReveal: 'Answer: Usually NO — 33/40 ≈ Band 6.5',
    answerCuePattern: 'usually no'
  },
  {
    id: 'ep04-en-s97a-drill-c-equating',
    startSec: 2894,
    kind: 'statement',
    eyebrow: 'DRILL C · BENCHMARK & EQUATING',
    headline: '~34–35 Needed for GT Band 7.0 (Approx.) — Zero S1 Slips',
    lines: [
      'Typical GT Band 7.0 threshold ≈ 34–35 / 40 (varies by equating)',
      'Exact cutoffs shift slightly across different test versions',
      'Zero careless errors in easy GT S1–S2 — protect S3 capital'
    ],
    lineCuePatterns: ['34-35', 'statistical equating', 'brutally clear']
  },

  // ── 2924..3242s: Exam-Day Digital Interface, Hybrid 2026 & Zero-Blank Rule ──
  {
    id: 'ep04-en-s98a-exam-room-transition',
    startSec: 2924,
    kind: 'statement',
    eyebrow: 'EXAM-DAY REALITY CHECK',
    headline: 'From At-Home Practice to Live Exam-Room Digital Execution',
    lines: [
      'Every Section 1 mark is capital needed to survive Section 3',
      'Executing cleanly under a sterile test-room clock is another beast',
      'Next: Exam-Day Pacing Checklist & daily interval routines'
    ],
    lineCuePatterns: ['survive section three', 'tested', 'sterile room']
  },
  {
    id: 'ep04-en-s98b-computer-interface-intro',
    startSec: 2954,
    kind: 'hero',
    eyebrow: 'DIGITAL INTERFACE MASTERY',
    headline: 'Fixed Split Screen With Independent Left & Right Scrollbars',
    badge: 'Computer UI',
    subline: 'Passage stays fixed on the left; questions stay on the right with independent scroll.',
    metrics: [
      { label: 'LEFT PANE', value: 'Passage', note: 'Scrolls without shifting question view' },
      { label: 'RIGHT PANE', value: 'Questions', note: 'Independent scrollbar keeps target pinned' },
      { label: 'BENEFIT', value: 'Less Strain', note: 'Cuts eye fatigue & cognitive overload' }
    ],
    revealCuePatterns: ['computer deliver', 'split screen', 'left side']
  },
  {
    id: 'ep04-en-s100-horizontal-tennis-scan',
    startSec: 2984,
    kind: 'comparison',
    eyebrow: 'DIGITAL TACTIC #1 · EYE MECHANICS',
    headline: 'Horizontal "Slow Tennis" Scan Keeps Keywords in Peripheral View',
    leftTitle: 'Head-Bobbing Trap',
    rightTitle: 'Slow-Tennis Eye Scan',
    rows: [
      { label: 'Habit', left: 'Turns whole head right after full ¶', right: 'Keeps target keywords in peripheral view' },
      { label: 'Cost', left: 'Loses place repeatedly returning left', right: 'Smooth horizontal scan without place-loss' }
    ],
    revealCuePatterns: ['losing your place', 'slow tennis']
  },
  {
    id: 'ep04-en-s101-yellow-pivot-highlight',
    startSec: 3014,
    kind: 'diagram',
    eyebrow: 'DIGITAL TACTIC #2 · ACTIVE HIGHLIGHTING',
    headline: 'Highlight Contrast Pivots in Bright Yellow During Your 5m Map',
    nodes: [
      { title: 'No Paper Scribble', subtitle: 'Digital highlight is your #1 anchor tool', tone: 'cream' },
      { title: 'Mark Pivots', subtitle: 'Highlight However / Despite / Yet yellow', tone: 'gold' },
      { title: 'Visual Signposts', subtitle: 'Guides return scans for Matching Info', tone: 'sage' }
    ],
    revealCuePatterns: ['digital highlight', 'bright yellow', 'turns in the argument']
  },
  {
    id: 'ep04-en-s101b-signposts-to-hybrid',
    startSec: 3044,
    kind: 'statement',
    eyebrow: 'SIGNPOSTS & 2026 EXAM DELIVERY',
    headline: 'Yellow Highlights Guide Return Scans — Plus 2026 Hybrid Update',
    lines: [
      'Yellow highlights act as visual signposts when returning for details',
      'Hyper-current delivery update from IDP Thailand',
      'Computer-delivered Reading with handwritten paper Writing'
    ],
    lineCuePatterns: ['visual signposts', 'hypercurrent', 'IDP Thailand']
  },
  {
    id: 'ep04-en-s102-idp-thailand-hybrid-2026',
    startSec: 3070,
    kind: 'comparison',
    eyebrow: 'IDP THAILAND · EFFECTIVE 6 OCT 2026',
    headline: 'Hybrid Option: Listening & Reading on Screen, Paper Writing',
    leftTitle: 'On Computer Screen',
    rightTitle: 'Traditional Paper & Pencil',
    rows: [
      { label: 'Sections', left: 'Listening & Reading (split-screen UI)', right: 'Writing Task 1 & Task 2 handwritten' },
      { label: 'Benefit', left: 'Keep digital highlighting & clean scroll', right: 'Ideal for slow typists & visual planners' }
    ],
    revealCuePatterns: ['reading and listening', 'type slowly']
  },
  {
    id: 'ep04-en-s103-reading-always-on-screen',
    startSec: 3098,
    kind: 'statement',
    eyebrow: 'OPERATIONAL WARNING · READING ON SCREEN',
    headline: 'Full Computer OR Hybrid — Your Reading Test Is On Screen',
    lines: [
      'Both computer & Oct 2026 hybrid keep Reading 100% on-screen',
      'Triggers a massive operational hazard: No Transfer Time',
      'Old paper Listening gave 10m transfer — Reading NEVER does'
    ],
    lineCuePatterns: ['on the screen', 'No Transfer Time', '10 extra minutes']
  },
  {
    id: 'ep04-en-s104-no-transfer-myth',
    startSec: 3126,
    kind: 'comparison',
    eyebrow: 'ZERO TRANSFER TIME REALITY',
    headline: 'Paper OR Computer — Clock Hits 60:00 & Screen Locks Instantly',
    leftTitle: 'False Assumption',
    rightTitle: 'Official Reading Rule',
    rows: [
      { label: 'Myth', left: 'Assumes 10m transfer or 2m grace period', right: 'ZERO extra transfer time at minute 60' },
      { label: 'Scratch Notes', left: 'Plans to copy answers from desk paper', right: 'Screen locks → uncopied notes score 0' }
    ],
    revealCuePatterns: ['no extra transfer', 'screen locks']
  },
  {
    id: 'ep04-en-s105-enter-answers-live',
    startSec: 3154,
    kind: 'math_board',
    eyebrow: 'LIVE INPUT DISCIPLINE',
    headline: 'Scratch Paper Notes Score 0 — Type Every Answer Immediately',
    prompt: 'Lock Every Solved Answer Into the Final Input Field on the Spot',
    items: [
      { badge: 'Desk Notes', value: 'Score = 0', note: 'Uncopied scratchpad answers earn nothing', tone: 'terracotta' },
      { badge: 'Live Input', value: 'Type Now', note: 'Enter summary words the second you solve', tone: 'sage' }
    ],
    itemCuePatterns: ['zero for those', 'exact second'],
    result: {
      label: 'Next Tool',
      value: 'Flag Uncertain Qs',
      explanation: 'Keep pace moving with bottom-bar flags'
    },
    resultTone: 'gold',
    resultCuePattern: 'flag function'
  },
  {
    id: 'ep04-en-s106-flag-and-two-min-trigger',
    startSec: 3178,
    kind: 'roadmap',
    eyebrow: 'DIGITAL TACTIC #3 · FLAG & MINUTE 58',
    headline: 'Guess, Flag & Move On — Then Trigger the 2-Minute Fail-Safe',
    milestones: [
      { step: '1', title: 'Best Guess + Flag', note: 'Enter best guess & flag bottom bar' },
      { step: '2', title: 'Revisit Only If Free', note: 'Return ONLY if 15-20-25 leaves surplus' },
      { step: '58m', title: 'Final 2-Min Rule', note: 'Stop deep reading at minute 58' }
    ],
    revealCuePatterns: ['flag the question', 'three minutes left', '58 minutes']
  },
  {
    id: 'ep04-en-s107-zero-blanks-no-penalty',
    startSec: 3208,
    kind: 'math_board',
    eyebrow: 'MINUTE 58 FAIL-SAFE · ZERO BLANKS',
    headline: 'No Negative Marking — 25% Guess Beats 0% Blank Every Time',
    prompt: 'Scan the Bottom Navigation Bar & Fill Every Single Empty Box',
    items: [
      { badge: 'Blank Box', value: '0% Chance', note: 'Guaranteed zero — never pays off', tone: 'terracotta' },
      { badge: 'MCQ Guess', value: '25% Chance', note: 'Zero penalty for wrong answers', tone: 'sage' }
    ],
    itemCuePatterns: ['no negative marking', '25%'],
    result: {
      label: 'Minute 58 Order',
      value: 'Fill Every Box',
      explanation: 'Educated guess beats empty box infinitely'
    },
    resultTone: 'gold',
    resultCuePattern: 'Fill every box'
  },

  // ── 3238..3575s: Segmented Interval Routine, Recap & Executive Function ─────
  {
    id: 'ep04-en-s108-train-nervous-system',
    startSec: 3238,
    kind: 'statement',
    eyebrow: 'ACTIONABLE DAILY ROUTINE',
    headline: 'Knowing 15-20-25 Isn’t Enough — Train Your Biological Clock',
    lines: [
      'Intellectual knowledge collapses without nervous-system reps',
      'Calibrate your brain to feel 15 minutes of sharp sprint focus',
      'Stop leisurely 60-minute home practice sessions'
    ],
    lineCuePatterns: ['actionable', 'biological clock', 'concentration']
  },
  {
    id: 'ep04-en-s109-segmented-interval-drill',
    startSec: 3268,
    kind: 'roadmap',
    eyebrow: 'BRAIN INTERVAL TRAINING',
    headline: 'Hard 15m → 20m → 25m Alarms Force the Retrieval Mindset',
    milestones: [
      { step: '1', title: 'Ditch Passive Prep', note: 'No coffee + leisurely 60-min timer' },
      { step: '15m', title: 'Hard Alarm P1', note: 'Physically stop & move to Passage 2' },
      { step: '20m', title: 'Simulate Stress', note: 'Move even with 3 questions unfinished' }
    ],
    revealCuePatterns: ['passive', 'interval training', '15 minute mark']
  },
  {
    id: 'ep04-en-s110a-discomfort-rewires-brain',
    startSec: 3298,
    kind: 'statement',
    eyebrow: 'BREAKING CHILDHOOD HABITS',
    headline: 'Early Discomfort & Blanks Break Leisurely Linear Reading',
    lines: [
      'Set the next alarm for 20 minutes — expect frustration early',
      'Running out of time on early reps triggers real cognitive growth',
      'Violently breaks the childhood habit of linear reading'
    ],
    lineCuePatterns: ['uncomfortable', 'cognitive growth', 'childhood habit']
  },
  {
    id: 'ep04-en-s110b-one-week-speed-surge',
    startSec: 3323,
    kind: 'math_board',
    eyebrow: 'ONE-WEEK INTERVAL RESULT',
    headline: 'After 7 Days of Hard Intervals, Scanning Speed Surges',
    prompt: 'Your Brain Realizes It No Longer Has the Luxury of Dawdling',
    items: [
      { badge: 'Timeline', value: '1 Week', note: 'Strict segmented interval practice', tone: 'gold' },
      { badge: 'Payoff', value: 'Speed + Stamina', note: 'Scanning speed & focus surge together', tone: 'sage' }
    ],
    itemCuePatterns: ['After a week', 'cognitive stamina'],
    result: {
      label: 'Exam Reality',
      value: 'Clock Mastered',
      explanation: 'Ready for the real 60-minute pressure'
    },
    resultTone: 'cream',
    resultCuePattern: '60 minute clock'
  },
  {
    id: 'ep04-en-s111a-recap-mental-map',
    startSec: 3345,
    kind: 'comparison',
    eyebrow: 'MASTERCLASS RECAP · PART 1',
    headline: 'Dismantle Linear Reading → Map Ordered vs. Unordered First',
    leftTitle: 'Myth Dismantled',
    rightTitle: 'Survival Sequencing',
    rows: [
      { label: 'Model', left: 'Linear top-to-bottom reading fails', right: 'Build a drone map via Headings FIRST' },
      { label: 'Finish', left: 'Blind rescans burn 16 minutes', right: 'Matching Info LAST via mental map' }
    ],
    revealCuePatterns: ['linear process', 'drone map']
  },
  {
    id: 'ep04-en-s111b-recap-pacing-curves',
    startSec: 3374,
    kind: 'diagram',
    eyebrow: 'MASTERCLASS RECAP · PART 2',
    headline: 'Lock 15-20-25 Pacing & Respect Harsh GT Margins',
    nodes: [
      { title: 'Acad 15-20-25', subtitle: 'Matches factual → abstract escalation', tone: 'gold' },
      { title: 'GT Precision', subtitle: 'Unforgiving margins demand zero S1 slips', tone: 'terracotta' },
      { title: '4-Step Headings', subtitle: 'Hunt Yet/However; kill 1-line detail traps', tone: 'sage' }
    ],
    revealCuePatterns: ['1520-25', 'general training', 'contrast pivots']
  },
  {
    id: 'ep04-en-s112-recap-micro-tactics',
    startSec: 3401,
    kind: 'diagram',
    eyebrow: 'MASTERCLASS RECAP · PART 3',
    headline: 'Grammar Wall, Pointillism & Zero Transfer Complete Blueprint',
    nodes: [
      { title: 'Predict Grammar', subtitle: 'Dual filter bypasses summary traps', tone: 'gold' },
      { title: 'Step Back', subtitle: 'Drop L1 translation → preserve RAM', tone: 'sage' },
      { title: 'Digital Ready', subtitle: '0m transfer & Oct 2026 hybrid check', tone: 'cream' }
    ],
    revealCuePatterns: ['predict grammar', 'pointillism', 'no transfer time']
  },
  {
    id: 'ep04-en-s113-blueprint-to-bigger-idea',
    startSec: 3428,
    kind: 'statement',
    eyebrow: 'A BROADER REALIZATION',
    headline: 'This Blueprint Conquers Something Bigger Than English Prose',
    lines: [
      '2026 hybrid + timed intervals complete your Reading blueprint',
      'Conquers both dense academic passages and the 60-min clock',
      'Look deeper: IELTS Reading tests something far bigger than English'
    ],
    lineCuePatterns: ['interval practice', 'blueprint', 'bigger than']
  },
  {
    id: 'ep04-en-s114-executive-function',
    startSec: 3454,
    kind: 'hero',
    eyebrow: 'THE BIGGER REALIZATION',
    headline: 'IELTS Reading Actually Tests Executive Function Under Stress',
    badge: 'Beyond English',
    subline: 'Not literary appreciation — ruthless attention control amid high-noise data.',
    metrics: [
      { label: 'FILTER', value: 'Cut Noise', note: 'Strip away massive distractor data fast' },
      { label: 'PRIORITIZE', value: 'Rank Signal', note: 'Weigh conflicting details accurately' },
      { label: 'STAMINA', value: 'Own Focus', note: 'Command attention under extreme stress' }
    ],
    revealCuePatterns: ['executive function', 'prioritize', 'extreme stress']
  },
  {
    id: 'ep04-en-s115-real-world-briefs',
    startSec: 3482,
    kind: 'comparison',
    eyebrow: 'LIFE BEYOND THE EXAM ROOM',
    headline: 'Map 50-Page Corporate Briefs Like an Information Landscape',
    leftTitle: 'Cover-to-Cover Drag',
    rightTitle: 'Mapped Information Processor',
    rows: [
      { label: 'Documents', left: 'Reads 50-page reports like a novel', right: 'Treats dense briefs as a landscape to map' },
      { label: 'Scope', left: 'Overloaded by quarterly & degree research', right: 'Finds pivots & predicts needed data first' }
    ],
    revealCuePatterns: ['outside the exam', '50 page']
  },
  {
    id: 'ep04-en-s116-mastering-how-to-learn',
    startSec: 3510,
    kind: 'statement',
    eyebrow: 'REAL-WORLD SUPERPOWER',
    headline: 'More Than Band 8.5 — You Become a Faster Information Processor',
    lines: [
      'Spot structural pivots & summarize section jobs automatically',
      'Predict exact data needed before diving into dense documents',
      'You are mastering how to learn in real-world careers & study'
    ],
    lineCuePatterns: ['structural pivots', 'more powerful processor', 'how to learn']
  },
  {
    id: 'ep04-en-s117a-no-straight-line',
    startSec: 3534,
    kind: 'statement',
    eyebrow: 'TRUST THE MENTAL MAP',
    headline: 'IELTS Never Gives a Straight Line — Your Coordinates Beat It',
    lines: [
      'Forget expecting a clean straight line from word 1 to answer',
      'The exam is a murky, confusing landscape by intentional design',
      'With coordinates, pivots & RAM discipline, you navigate cleanly'
    ],
    lineCuePatterns: ['straight line', 'confusing landscape', 'coordinates']
  },
  {
    id: 'ep04-en-s117b-closing-compass',
    startSec: 3558,
    kind: 'hero',
    eyebrow: 'EP 04 COMPLETE · TRUST THE STRATEGY',
    headline: 'Practice Your Intervals & Trust the Map When Panic Hits',
    badge: 'Next: Writing T1',
    subline: 'You own the tools to beat the clock — see you on the next EloFocus Deep Dive.',
    metrics: [
      { label: 'SEQUENCE', value: 'Map First', note: 'Headings → Ordered → Matching Info' },
      { label: 'CLOCK', value: '15 · 20 · 25', note: 'Zero blanks by minute 58' },
      { label: 'MINDSET', value: 'Trust Map', note: 'Stay analytical when panic rises' }
    ],
    revealCuePatterns: ['beat the clock', 'master', 'intervals']
  }
];

compileEpisodeStoryboard({
  episodeId: 'ielts-reading-matching-speed',
  epNumber: 4,
  lang: 'en',
  title: 'IELTS Reading Matching, Speed & 15-20-25 Pacing Strategy',
  targetBadge: 'Band 8.0+',
  headerLabel: 'EP 04 · READING SPEED',
  transcriptPath: path.join(REPO_ROOT, 'qa-reports/transcripts/ielts-reading-matching-speed-en.full.transcript.json'),
  outPath: path.join(REPO_ROOT, 'shared/storyboards/ielts-reading-matching-speed-en.full.json'),
  rawSlides: RAW_SLIDES
});
