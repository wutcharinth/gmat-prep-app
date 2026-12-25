#!/usr/bin/env node
/**
 * Curated, narration-aligned full storyboard compiler for EP 07 EN:
 * IELTS Writing Task 2: The 5-30-5 Blueprint, 5 Essay Types & PEEL Depth Engine (45m 00s).
 *
 * 98 bespoke curated slides (every slide strictly 15–30s, avg ~27.5s, zero stalls,
 * exact word-level ASR alignment, strict post-pause Drill A/B/C reveals,
 * zero static headline/statement spoilers, explicit {step, title, detail} diagrams
 * and {phase, title, detail} roadmaps, clean Unicode → arrows, zero emojis).
 */

import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { compileEpisodeStoryboard } from './storyboard-compiler-lib.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '../..');

const RAW_SLIDES = [
  // ── 0..168s: The Band 6.5 Plateau, 66.7% Weight & Persuasive Architecture ──
  {
    id: 'ep07-en-s01-band65-invisible-wall',
    startSec: 0,
    kind: 'hero',
    eyebrow: 'EP 07 · IELTS WRITING TASK 2 MASTERCLASS',
    headline: 'Studying Months After Work — Yet Hitting an Invisible Wall',
    badge: 'Task 2 Blueprint',
    subline: 'Practice tests and memorized vocab lists still leave capable writers stuck.',
    metrics: [
      { label: 'EFFORT', value: 'Months', note: 'Studying after work & drilling practice tests' },
      { label: 'HABIT', value: 'Vocab Lists', note: 'Memorizing every academic list available' },
      { label: 'FEELING', value: 'Confident', note: 'Walking out of the exam room optimistic' }
    ],
    revealOffsetsSec: [8.0, 17.0, 27.9]
  },
  {
    id: 'ep07-en-s02-demoralizing-plateau',
    startSec: 29,
    kind: 'statement',
    eyebrow: 'THE BAND 6.0 / 6.5 PLATEAU',
    headline: 'Two Weeks Later: Another Band 6.0 or 6.5 Staring Back at You',
    lines: [
      'Most demoralizing phase: you feel you are doing everything right',
      'Putting in the hours & drilling grammar — yet output never shifts',
      'Why does this exact plateau trap so many strong learners?'
    ],
    lineOffsetsSec: [5.0, 14.0, 28.4]
  },
  {
    id: 'ep07-en-s03-rules-of-the-board',
    startSec: 58,
    kind: 'comparison',
    eyebrow: 'THE REAL BOTTLENECK',
    headline: 'Stuck at 6.5 Is Rarely an English Problem — It Is a Rubric Problem',
    leftTitle: 'What Candidates Assume',
    rightTitle: 'Actual Root Cause',
    rows: [
      { label: 'Diagnosis', left: '"My English level just isn’t good enough"', right: 'Misunderstanding what examiners measure' },
      { label: 'Stakes', left: 'Playing blind without knowing the board', right: 'Task 2 carries DOUBLE Task 1 weight' }
    ],
    revealOffsetsSec: [4.0, 26.3]
  },
  {
    id: 'ep07-en-s04-task2-math-stakes',
    startSec: 86,
    kind: 'math_board',
    eyebrow: 'WRITING SCORE ARITHMETIC',
    headline: '66.7% of Your Writing Score Rides on One 40-Minute Essay',
    prompt: 'The Single Largest Gatekeeper to University Offers & Skilled Visas',
    items: [
      { badge: 'Score Weight', value: '66.7%', note: 'Two-thirds of total IELTS Writing score', tone: 'terracotta' },
      { badge: 'Constraints', value: '40m · 250+ w', note: 'Minimum 250 words in 40 minutes', tone: 'gold' }
    ],
    itemCuePatterns: ['66.7%', '250 words'],
    result: {
      label: 'Today’s Mission',
      value: 'Break the Wall',
      explanation: 'Internal examiner rubrics, blueprints & linguistic trap data'
    },
    resultTone: 'sage',
    resultCuePattern: 'pulling back'
  },
  {
    id: 'ep07-en-s05-persuasive-psychology',
    startSec: 113,
    kind: 'diagram',
    eyebrow: 'BEYOND A LANGUAGE TEST',
    headline: 'The Psychology of Clear Persuasive Communication',
    nodes: [
      { step: '1', title: 'Thai L1 Trends', detail: 'Specific data on high-frequency universal traps' },
      { step: '2', title: 'Persuasion Engine', detail: 'Clear, tight persuasive logic — not just grammar' },
      { step: '3', title: 'Undeniable Logic', detail: 'Build arguments so solid readers must respect them' }
    ],
    revealCuePatterns: ['Thai candidates', 'analytical deep dive', 'band 8.0']
  },
  {
    id: 'ep07-en-s06-fix-mental-model-first',
    startSec: 141,
    kind: 'statement',
    eyebrow: 'BAND 8.0 VS. BAND 6.0 THINKING',
    headline: 'To Fix the Score, First Dismantle the Biggest Myth in IELTS',
    lines: [
      'Construct logic so tightly the examiner has no choice but to agree',
      'First step: compare Band 8.0 thinking vs. Band 6.0 habits in 40m',
      'Examiner notes flag one pervasive trap immediately: The Vocab Myth'
    ],
    lineOffsetsSec: [4.0, 12.0, 28.0]
  },

  // ── 170..392s: Vocabulary Myth, Task Response & Depth Over Breadth ─────────
  {
    id: 'ep07-en-s07-vocabulary-myth',
    startSec: 170,
    kind: 'comparison',
    eyebrow: 'MYTH #1 · THE THESAURUS TRAP',
    headline: '90% Think Band 8.0 = Band 6.0 Stuffed With Exotic Big Words',
    leftTitle: 'Traditional Schooling Myth',
    rightTitle: 'Examiner Reality',
    rows: [
      { label: 'Habit', left: 'Bust out thesaurus for complex words', right: 'Big words ≠ clear persuasive intelligence' },
      { label: 'Example', left: 'Swap "a lot of" → "a plethora of"', right: 'Treating exotic vocab as driver is a trap' }
    ],
    revealCuePatterns: ['90 of them', 'thesaurus']
  },
  {
    id: 'ep07-en-s08-actual-dividing-line',
    startSec: 197,
    kind: 'worked_example',
    eyebrow: '6.5 → 8.0 DIVIDING LINE',
    headline: 'Swapping "A Lot Of" → "Plethora" Will NEVER Jump a Full Band',
    prompt: 'Candidate replaces plain accurate words with flashy thesaurus synonyms.',
    statement: 'Treating exotic vocabulary as the primary score driver is a total trap.',
    highlightWords: ['plethora', 'total trap'],
    highlightCuePattern: 'plethora',
    steps: [
      'Exotic synonyms never magically rescue weak reasoning.',
      'True divider: Crystal-clear Task Response + deep logical paragraphs.'
    ],
    stepCuePatterns: ['total trap', 'Task Response'],
    answerReveal: 'Depth & Clarity Beat Flashy Thesaurus Swaps',
    answerCuePattern: 'Paragraph Development'
  },
  {
    id: 'ep07-en-s09-clarity-beats-sat-words',
    startSec: 225,
    kind: 'comparison',
    eyebrow: 'LEXICAL PRECISION VS. SHOWING OFF',
    headline: 'Misused Exotic Words Disrupt Flow — Standard Accurate Words Win',
    leftTitle: 'Showing Off Lexicon',
    rightTitle: 'Band 8.0 Precision',
    rows: [
      { label: 'Risk', left: 'Words used slightly out of context', right: 'Precise argument with standard accurate words' },
      { label: 'Reader', left: 'Sounds unnatural & clouds core logic', right: 'Effortless clarity wins every time' }
    ],
    revealCuePatterns: ['compromises', 'standard']
  },
  {
    id: 'ep07-en-s10-task-response-consistency',
    startSec: 253,
    kind: 'roadmap',
    eyebrow: 'TASK RESPONSE CORE DEMANDS',
    headline: 'Answer Every Part + Hold One Unwavering Position End to End',
    milestones: [
      { phase: 'TR 1', title: 'Full Prompt', detail: 'Answer every single part of exact prompt' },
      { phase: 'TR 2', title: 'Fixed Stance', detail: 'Unwavering position from Sentence 1 to end' },
      { phase: 'TR 3', title: 'Deep ¶s', detail: '2–3 deep ideas — NEVER a 5-item shallow list' }
    ],
    revealOffsetsSec: [5.0, 14.0, 27.0]
  },
  {
    id: 'ep07-en-s11-more-is-better-trap',
    startSec: 282,
    kind: 'statement',
    eyebrow: 'THE "MORE IS BETTER" INSTINCT',
    headline: 'Five Shallow Reasons Overwhelm — Two Deep Ideas Persuade',
    lines: [
      'Examiners want 2–3 thoroughly explored ideas, not 5 bullet points',
      'Instinct whispers: cram all 5 public-transit reasons to look smart',
      'In real persuasion, listing rapid-fire superficial points backfires'
    ],
    lineCuePatterns: ['explored deeply', 'public transport', 'more is better']
  },
  {
    id: 'ep07-en-s12-how-persuasion-works',
    startSec: 309,
    kind: 'comparison',
    eyebrow: 'REAL-WORLD PERSUASION MECHANICS',
    headline: '5 Rapid-Fire Points Trigger Skepticism · 1 Deep Mechanism Convinces',
    leftTitle: '5 Superficial Claims',
    rightTitle: '1 Deep Core Idea',
    rows: [
      { label: 'Effect', left: 'Reader feels overwhelmed & unconvinced', right: 'Unpacks exact mechanics of how it works' },
      { label: 'Signal', left: 'Signals you cannot defend any point deeply', right: 'Grounded real-world example seals persuasion' }
    ],
    revealCuePatterns: ['overwhelmed', 'central idea']
  },
  {
    id: 'ep07-en-s13-thai-candidate-loop',
    startSec: 336,
    kind: 'diagram',
    eyebrow: 'LINGUISTIC DATA · CLASSIC LOOP',
    headline: 'Rushing at Min 0 + 4 Shallow Ideas + Rigid Mold = Band 6.0 Ceiling',
    nodes: [
      { step: '1', title: 'Instant Rush', detail: 'Starts writing immediately when clock starts' },
      { step: '2', title: 'Idea Stuffing', detail: 'Packs 3–4 shallow claims into every paragraph' },
      { step: '3', title: 'Rigid Templates', detail: 'Pours wet concrete into a mismatched mold' }
    ],
    revealCuePatterns: ['rush', 'three or four', 'wet concrete']
  },
  {
    id: 'ep07-en-s14-band8-clean-architecture',
    startSec: 364,
    kind: 'math_board',
    eyebrow: 'THE CORE MENTAL SHIFT',
    headline: 'Ask "How Deeply Can I Explain This One Idea?" — 4 Clean Paragraphs',
    prompt: 'What a Genuine Band 8.0 Task 2 Essay Actually Looks Like',
    items: [
      { badge: 'Structure', value: '4 Paragraphs', note: 'Intro · Body 1 · Body 2 · Conclusion', tone: 'gold' },
      { badge: 'Target Volume', value: '270–310 Words', note: 'Focused, deep & crisp — zero fluff', tone: 'sage' }
    ],
    itemCuePatterns: ['four paragraphs', '270 to 310'],
    result: {
      label: 'Next Step',
      value: '5–30–5 Clock',
      explanation: 'Operational 40-minute execution system'
    },
    resultTone: 'sage',
    resultCuePattern: 'time management'
  },

  // ── 392..672s: The 5-30-5 Operational Clock & Avoiding 450-Word Overload ───
  {
    id: 'ep07-en-s15-five-thirty-five-intro',
    startSec: 392,
    kind: 'roadmap',
    eyebrow: 'OPERATIONAL 40-MIN BLUEPRINT',
    headline: 'The Strict 5–30–5 Clock: Never Skip the First 5 Minutes',
    milestones: [
      { phase: '0–5m', title: 'Plan Blueprint', detail: 'Hands off — analyze, decide stance & outline' },
      { phase: '5–35m', title: 'Execute Cleanly', detail: '30 min steady drafting to 270–310 words' },
      { phase: '35–40m', title: 'Proofread Sweep', detail: '5 min surgical hunt for mechanical slips' }
    ],
    revealCuePatterns: ['5.35', 'planning phase', 'never skip']
  },
  {
    id: 'ep07-en-s16-blank-page-panic',
    startSec: 420,
    kind: 'statement',
    eyebrow: 'PSYCHOLOGICAL TRAP · MINUTE 1 PANIC',
    headline: 'Neighbors Type Furiously at Min 1 — Giving In Keeps You at 6.0',
    lines: [
      'Sitting still for 5 full minutes initially feels like self-sabotage',
      'Hearing neighbors typing triggers fierce "I’m behind!" panic',
      'Surrendering to Minute-1 panic is the exact trap locking Band 6.0'
    ],
    lineCuePatterns: ['self-sabotage', 'typing furiously', 'band 6.0']
  },
  {
    id: 'ep07-en-s17-mid-essay-drift',
    startSec: 448,
    kind: 'diagram',
    eyebrow: 'ANATOMY OF SKIPPING PLANNING',
    headline: 'Write at Min 0 → Contradict Your Thesis & Drift Off-Topic at Min 20',
    nodes: [
      { step: '1', title: 'Blind Start', detail: 'Drafts instantly without an essay map' },
      { step: '2', title: 'Min-20 Clash', detail: 'Body 2 contradicts Intro thesis or runs dry' },
      { step: '3', title: 'Mid-Essay Drift', detail: 'Strays off-topic → tanks Task Response' }
    ],
    revealOffsetsSec: [4.0, 16.0, 27.0]
  },
  {
    id: 'ep07-en-s18-measure-twice-cut-once',
    startSec: 477,
    kind: 'comparison',
    eyebrow: 'THE TRUE TIME MATH',
    headline: 'Rushing to Save 5 Min Upfront Wastes 10–15 Min of Agony Midway',
    leftTitle: 'Skip Planning (0 Min)',
    rightTitle: 'Measure Twice (5 Min)',
    rows: [
      { label: 'Mid-Exam', left: 'Stares blankly 10–15m untangling mess', right: 'Prevents catastrophic structural failure' },
      { label: 'Output', left: 'Fragmented, illogical argument chain', right: 'Coherent blueprint executed calmly' }
    ],
    revealOffsetsSec: [10.0, 26.0]
  },
  {
    id: 'ep07-en-s19-three-planning-decisions',
    startSec: 505,
    kind: 'roadmap',
    eyebrow: 'MINUTES 0–5 · THREE DECISIONS',
    headline: 'Make the 3 Most Important Decisions Before Writing Sentence One',
    milestones: [
      { phase: 'D1', title: 'Essay Type', detail: 'Diagnose which of the 5 official prompts' },
      { phase: 'D2', title: 'Explicit Thesis', detail: 'Lock in your unmistakable stance upfront' },
      { phase: 'D3', title: 'Body 1 & 2 Map', detail: 'Sketch core argument for each paragraph' }
    ],
    revealCuePatterns: ['exact essay type', 'thesis', 'body two']
  },
  {
    id: 'ep07-en-s20-skeleton-to-30m-execution',
    startSec: 533,
    kind: 'diagram',
    eyebrow: 'NO FULL SENTENCES IN OUTLINE',
    headline: '1 Core Argument + 1 Concrete Example Per ¶ → 30 Min Pure Execution',
    nodes: [
      { step: '1', title: 'Lean Skeleton', detail: '1 core claim + 1 real example per body ¶' },
      { step: '2', title: 'Strain Finished', detail: 'Intellectual heavy lifting done by Min 5' },
      { step: '3', title: 'Min 5–35 Flow', detail: '30 min pure execution following your map' }
    ],
    revealOffsetsSec: [4.0, 15.0, 27.3]
  },
  {
    id: 'ep07-en-s21-dont-aim-for-450',
    startSec: 562,
    kind: 'comparison',
    eyebrow: 'EXAMINER STERN WARNING',
    headline: 'Aim Strictly for 270–310 Words — NEVER Chase 450 Words',
    leftTitle: 'Band 8.0 Target (270–310)',
    rightTitle: '450-Word Overwrite Trap',
    rows: [
      { label: 'Mindset', left: 'Controlled depth & clean precision', right: 'Mistakes massive word volume for mastery' },
      { label: 'Minimum', left: 'Comfortably clears the 250-word floor', right: 'Violates pacing under strict 30-min write' }
    ],
    revealCuePatterns: ['270 to 310', '450 words']
  },
  {
    id: 'ep07-en-s22-cognitive-load-breakdown',
    startSec: 589,
    kind: 'diagram',
    eyebrow: 'WHY 450 WORDS BACKFIRES',
    headline: 'Frantic Typing Maxes Cognitive Load & Crashes Executive Function',
    nodes: [
      { step: '1', title: 'Breathless Pace', detail: '450 words in 30m maxes working memory' },
      { step: '2', title: 'Control Drops', detail: 'Executive function & grammar vigilance fall' },
      { step: '3', title: 'Basic Slips', detail: 'Triggers errors you normally never make' }
    ],
    revealCuePatterns: ['cognitive load', 'executive function', 'grammar mistakes']
  },
  {
    id: 'ep07-en-s23-larger-error-surface-area',
    startSec: 616,
    kind: 'statement',
    eyebrow: 'PROTECT MINUTES 35–40',
    headline: 'Longer Rushed Essays Multiply Errors & Kill Proofreading Time',
    lines: [
      'Writing 450 words widens the surface area for examiner deductions',
      'Burns every second of drafting time right up to Minute 40',
      'Obliterates Minutes 35–40 — your final high-ROI proofreading window'
    ],
    lineCuePatterns: ['surface area', '35 minutes', 'proofreading phase']
  },
  {
    id: 'ep07-en-s24-protect-proofread-to-types',
    startSec: 644,
    kind: 'statement',
    eyebrow: 'HIGH-ROI FINAL 5 MIN → PROMPT TYPES',
    headline: 'Final 5 Min Salvages 6.5 → 7.0+ · Next: Match Your Prompt Shape',
    lines: [
      'Last 5 minutes catch high-frequency mechanical slips systematically',
      'Protect Minutes 35–40 at all costs in every practice essay',
      'Your 5-min blueprint shape depends 100% on the exact prompt type'
    ],
    lineCuePatterns: ['6.5 and a 7.0', 'at all costs', 'trap hiding']
  },

  // ── 672..1204s: The 5 Official Essay Types (Zero Forced Templates!) ────────
  {
    id: 'ep07-en-s25-shopping-mall-template-trap',
    startSec: 672,
    kind: 'comparison',
    eyebrow: 'FATAL TRAP · ONE-SIZE-FITS-ALL TEMPLATES',
    headline: 'Forcing Any Prompt Into 1 Memorized Mold = Shopping Mall Blueprint for a House',
    leftTitle: 'Memorized Mold',
    rightTitle: 'Architectural Fit',
    rows: [
      { label: 'Habit', left: 'Memorizes 1 hook, linkers & ending online', right: 'Matches macro blueprint to exact prompt' },
      { label: 'Analogy', left: 'Shopping mall plans for a family home', right: 'Examiners spot forced templates in Line 1' }
    ],
    revealOffsetsSec: [8.0, 27.3]
  },
  {
    id: 'ep07-en-s26-five-official-types-intro',
    startSec: 701,
    kind: 'statement',
    eyebrow: 'THE BEDROCK OF BAND 8.0',
    headline: 'Five Official Essay Types Demand Five Distinct Logical Approaches',
    lines: [
      'Examiners spot forced templates from the very first sentence',
      'Mismatched macro structure causes Task Response to plummet',
      'Walk through all 5 official types to lock in the Band 8.0 model'
    ],
    lineOffsetsSec: [5.0, 14.0, 27.9]
  },
  {
    id: 'ep07-en-s27-type1-opinion-intro',
    startSec: 730,
    kind: 'diagram',
    eyebrow: 'TYPE 1 · OPINION PROMPT',
    headline: '"To What Extent Do You Agree or Disagree?" — Take an Unmistakable Stance',
    nodes: [
      { step: '1', title: 'Full Stance', detail: 'Strongly agree OR strongly disagree cleanly' },
      { step: '2', title: 'Qualified Stance', detail: 'Concede a small point yet firmly choose a side' },
      { step: '3', title: 'Never Fence-Sit', detail: 'Wishy-washy neutrality caps Task Response' }
    ],
    revealOffsetsSec: [1.0, 14.0, 27.3]
  },
  {
    id: 'ep07-en-s28-fence-sitting-fear',
    startSec: 758,
    kind: 'worked_example',
    eyebrow: 'WHY CANDIDATES SIT ON THE FENCE',
    headline: '"I Agree With Some Parts & Disagree With Others" = Wishy-Washy',
    prompt: 'Fear of being "wrong" pushes writers into vague, neutral non-positions.',
    statement: '"I agree with some parts of this policy, but I also disagree with other parts."',
    highlightWords: ['some parts', 'other parts'],
    highlightCuePattern: 'some parts',
    steps: [
      'Vaguely summarizes both sides without landing on a firm verdict.',
      'Playing it safe actually lacks conviction and hurts Task Response.'
    ],
    stepCuePatterns: ['summarize both sides', 'wishy-washy'],
    answerReveal: 'Examiners Grade Logic & Clarity — Never Personal Agreement',
    answerCuePattern: 'playing it safe'
  },
  {
    id: 'ep07-en-s29-qualified-position-model',
    startSec: 784,
    kind: 'worked_example',
    eyebrow: 'TYPE 1 · CLEARLY QUALIFIED THESIS',
    headline: 'Concede a Minor Point — Yet Plant Your Flag Firmly on One Side',
    prompt: 'Hear how a precise Band 8.0 qualified thesis sounds authoritative.',
    statement: '"While this policy offers minor short-term economic benefits, I largely disagree due to severe long-term environmental damage."',
    highlightWords: ['minor short-term', 'largely disagree'],
    highlightCuePattern: 'short-term',
    steps: [
      'Concedes a realistic counterpoint without turning neutral.',
      'Plants a firm, unmistakable flag on one side of the debate.'
    ],
    stepCuePatterns: ['conceding', 'planting your flag'],
    answerReveal: 'Nuanced Concession + Firm Verdict = Band 8.0 Authority',
    answerOffsetSec: 28.1
  },
  {
    id: 'ep07-en-s30-type1-four-para-map',
    startSec: 813,
    kind: 'roadmap',
    eyebrow: 'TYPE 1 · LINEAR 4-PARAGRAPH MAP',
    headline: 'Intro Thesis → Reason 1 → Reason 2 (or Concession/Rebuttal) → Close',
    milestones: [
      { phase: '¶1', title: 'Intro + Thesis', detail: 'Paraphrase prompt + clear unmistakable stance' },
      { phase: '¶2', title: 'Body 1', detail: 'First core reason backing your position' },
      { phase: '¶3', title: 'Body 2', detail: 'Second reason OR brief concession + strong rebuttal' },
      { phase: '¶4', title: 'Conclusion', detail: 'Crisply summarize your unshakable stance' }
    ],
    revealCuePatterns: ['four-paragraph map', 'first main reason', 'rebuttal', 'conclusion']
  },
  {
    id: 'ep07-en-s31-type2-discuss-both-intro',
    startSec: 842,
    kind: 'statement',
    eyebrow: 'TYPE 2 · DISCUSS BOTH VIEWS + OPINION',
    headline: 'Two Separate Commands: Explore Both Sides Fairly AND Give Your View',
    lines: [
      'Sounds like an invitation to fence-sit — massive trap for unwary writers',
      'Commands TWO actions: (1) Discuss both views (2) Give your opinion',
      'Discussing ONLY your own view fails Task Response immediately'
    ],
    lineCuePatterns: ['Type 2', 'two separate actions', 'fail the task response']
  },
  {
    id: 'ep07-en-s32-steelman-and-own-voice',
    startSec: 870,
    kind: 'comparison',
    eyebrow: 'TYPE 2 · STEELMANNING THE OPPOSITE VIEW',
    headline: 'Explain the Opposing View Fairly — Keep Your Own Opinion Clear Throughout',
    leftTitle: 'Opposing View (Steelman)',
    rightTitle: 'Your Position (Throughout)',
    rows: [
      { label: 'Duty', left: 'Present logic fairly as if you believed it', right: 'State clear alignment right in the Intro' },
      { label: 'Timing', left: 'Unpack fairly before dismantling it', right: 'Never hide your opinion until the last line' }
    ],
    revealCuePatterns: ['opposing view', 'throughout the entire']
  },
  {
    id: 'ep07-en-s33-type2-paragraph-map',
    startSec: 896,
    kind: 'roadmap',
    eyebrow: 'TYPE 2 · DISTANCING VS. ENDORSEMENT',
    headline: 'Body 1 Reports the Other Side · Body 2 Argues Your Superior View',
    milestones: [
      { phase: '¶2', title: 'Body 1 (Other)', detail: 'Distancing voice: "Advocates argue..." — report only' },
      { phase: '¶3', title: 'Body 2 (Yours)', detail: 'Own voice proving why your view is superior' },
      { phase: '¶4', title: 'Conclusion', detail: 'Reaffirm your chosen position decisively' }
    ],
    revealCuePatterns: ['advocates of this approach', 'own voice', 're-inferms']
  },
  {
    id: 'ep07-en-s34-debate-host-to-type3',
    startSec: 924,
    kind: 'diagram',
    eyebrow: 'DEBATE HOST ANALOGY → TYPE 3',
    headline: 'Type 2 = Fair Debate Host · Type 3 Hides One Lethal Word: "OUTWEIGH"',
    nodes: [
      { step: '1', title: 'Debate Host', detail: 'Let both speak fairly, endorse 1 clearly' },
      { step: '2', title: 'Objective → Judge', detail: 'Objective Body 1 + logical judgment Body 2' },
      { step: '3', title: 'Type 3 Trap', detail: 'Advantages & Disadvantages: watch "OUTWEIGH"' }
    ],
    revealOffsetsSec: [2.0, 14.0, 28.6]
  },
  {
    id: 'ep07-en-s35-type3-outweigh-scales',
    startSec: 954,
    kind: 'comparison',
    eyebrow: 'TYPE 3 · JOURNALIST VS. JUDGE',
    headline: '"What Are Pros & Cons?" = Balanced · "Do Pros OUTWEIGH?" = Declare Winner',
    leftTitle: 'Pure Pros & Cons',
    rightTitle: 'Outweigh Prompt (Verdict)',
    rows: [
      { label: 'Role', left: 'Purely journalistic — 1 ¶ good, 1 ¶ bad', right: 'Must explicitly declare which side wins' },
      { label: 'Visual', left: 'Balances both sides objectively', right: 'Literal scales: tell which side hits table' }
    ],
    revealCuePatterns: ['journalistic', 'declare a winner']
  },
  {
    id: 'ep07-en-s36-type3-bang-the-gavel',
    startSec: 982,
    kind: 'roadmap',
    eyebrow: 'TYPE 3 · OUTWEIGH BLUEPRINT',
    headline: 'Bang the Gavel: State Verdict in Intro → Weaker ¶1 → Stronger ¶2',
    milestones: [
      { phase: 'Rule', title: 'Be a Judge', detail: 'Never just describe weights — render a verdict' },
      { phase: '¶1', title: 'Intro Verdict', detail: 'Paraphrase situation + declare winning side' },
      { phase: '¶2–3', title: 'Weak → Strong', detail: 'Body 1 weaker side · Body 2 why winner dominates' }
    ],
    revealOffsetsSec: [6.0, 16.0, 27.4]
  },
  {
    id: 'ep07-en-s37-type4-direct-correlation',
    startSec: 1011,
    kind: 'statement',
    eyebrow: 'TYPE 4 · PROBLEM / CAUSE & SOLUTION',
    headline: 'Golden Rule: Every Solution in Body 2 Must Match Body 1’s Exact Cause',
    lines: [
      'Type 3 finish: Body 1 weaker side, Body 2 why stronger outweighs it',
      'Type 4 example: causes of urban traffic + measures to take',
      'Golden Rule: Direct correlation between Body 1 causes & Body 2 fixes'
    ],
    lineCuePatterns: ['weaker side', 'type 4', 'direct correlation']
  },
  {
    id: 'ep07-en-s38-obesity-disconnect-trap',
    startSec: 1038,
    kind: 'worked_example',
    eyebrow: 'TYPE 4 · DISCONNECTED BUZZWORD TRAP',
    headline: 'Cause = Expensive Healthy Food · Fix = "Build More Gyms" → Penalized!',
    prompt: 'Rising obesity prompt: Body 1 argues healthy food costs too much.',
    statement: 'Panicked candidate writes Body 2 buzzword: "Government should build more public gyms."',
    highlightWords: ['expensive', 'public gyms'],
    highlightCuePattern: 'public gyms',
    steps: [
      'Building gyms does NOTHING to lower healthy grocery prices.',
      'Examiner sees memorized buzzwords pasted with zero logical linkage.'
    ],
    stepCuePatterns: ['penalize', 'does absolutely nothing'],
    answerReveal: 'Disconnected Solutions Tank Task Response & Coherence',
    answerCuePattern: 'disconnected'
  },
  {
    id: 'ep07-en-s39-diagnosis-prescription-pair',
    startSec: 1068,
    kind: 'comparison',
    eyebrow: 'TYPE 4 · AIRTIGHT CAUSE-FIX MATCH',
    headline: 'High Cost of Produce → Farm Subsidies & Grocery Store Tax Breaks',
    leftTitle: 'Body 1 Cause',
    rightTitle: 'Body 2 Targeted Solution',
    rows: [
      { label: 'Logic', left: 'Healthy produce is too expensive', right: 'Subsidies for local farmers & tax breaks' },
      { label: 'Goal', left: 'Direct root-cause pricing barrier', right: 'Directly lowers retail price of produce' }
    ],
    revealCuePatterns: ['pasting memorized', 'subsidies']
  },
  {
    id: 'ep07-en-s39b-medical-diagnosis-rule',
    startSec: 1093,
    kind: 'diagram',
    eyebrow: 'TYPE 4 · BRAINSTORMING RULE',
    headline: 'Body 1 = Medical Diagnosis · Body 2 = Exact Prescription for That Cause',
    nodes: [
      { step: '1', title: 'Diagnosis', detail: 'Body 1 names exact underlying cause cleanly' },
      { step: '2', title: 'Prescription', detail: 'Body 2 prescribes exact targeted cure' },
      { step: '3', title: 'Paired Ideas', detail: 'Never brainstorm random generic solutions' }
    ],
    revealCuePatterns: ['medical diagnosis', 'prescription', 'paired logically']
  },
  {
    id: 'ep07-en-s40-type5-two-part-intro',
    startSec: 1118,
    kind: 'statement',
    eyebrow: 'TYPE 5 · TWO-PART / DIRECT QUESTION',
    headline: 'Two Distinct Questions — Answering Only Half Is the Most Punishing Trap',
    lines: [
      'Example: "Why move to cities? Is this a positive or negative trend?"',
      'Writers craft a sweeping essay on Q1 — then forget to answer Q2!',
      'Missing half the prompt triggers an instant, brutal score cap'
    ],
    lineCuePatterns: ['type 5', 'cognitive load', 'forget to explicitly']
  },
  {
    id: 'ep07-en-s41-type5-band5-cap-map',
    startSec: 1146,
    kind: 'roadmap',
    eyebrow: 'TYPE 5 · NON-NEGOTIABLE MAP',
    headline: 'Miss Question 2 → Task Response Hard-Capped at Band 5.0 Instantly',
    milestones: [
      { phase: 'CAP', title: 'Band 5.0 Max', detail: 'Even flawless grammar fails if half is skipped' },
      { phase: '¶1', title: 'Answer BOTH', detail: 'State clear answers to Q1 & Q2 in Intro' },
      { phase: '¶2–3', title: '1 ¶ Per Q', detail: 'Body 1 deep answer to Q1 · Body 2 deep Q2' },
      { phase: '¶4', title: 'Close Both', detail: 'Conclusion cleanly summarizes both answers' }
    ],
    revealCuePatterns: ['5.0', 'both questions', 'question 1', 'question 2']
  },

  // ── 1176..1486s: The PEEL Paragraph Depth Engine ───────────────────────────
  {
    id: 'ep07-en-s42-peel-engine-intro',
    startSec: 1176,
    kind: 'hero',
    eyebrow: 'FROM FLOOR PLAN TO LOAD-BEARING WALLS',
    headline: 'The PEEL Paragraph Depth Engine Separates Band 6.5 From Band 8.0',
    badge: 'P · E · E · L',
    subline: 'Once your macro structure matches the prompt, build every body paragraph with causal depth.',
    metrics: [
      { label: 'P + E', value: 'Point · Explain', note: 'One clear claim + unpacked causal chain' },
      { label: 'E', value: 'Example', note: 'Grounded observable real-world proof' },
      { label: 'L', value: 'Link', note: 'Tie macro impact straight back to thesis' }
    ],
    revealCuePatterns: ['floor plan', 'shallow list', 'Peel']
  },
  {
    id: 'ep07-en-s43-shallow-listing-epidemic',
    startSec: 1205,
    kind: 'worked_example',
    eyebrow: 'WHAT TO AVOID · SHALLOW LISTING',
    headline: 'Typical Band 6.5 Paragraph = PowerPoint Bullet Points in Sentences',
    prompt: '"First, public transport saves money. Second, it saves commuters time. Third, it helps environment & health."',
    statement: 'Lists 3 rapid claims in full sentences with zero causal development.',
    highlightWords: ['First', 'Second', 'Third'],
    highlightOffsetSec: 11.0,
    steps: [
      'Reads like a PowerPoint slide pasted directly into prose.',
      'Leaves zero room to prove HOW or WHY any claim holds.'
    ],
    stepOffsetsSec: [12.0, 22.0],
    answerReveal: 'Classic Band 6.5 Ceiling: Wide List, Zero Depth',
    answerOffsetSec: 25.0
  },
  {
    id: 'ep07-en-s43b-loose-pile-of-bricks',
    startSec: 1233,
    kind: 'comparison',
    eyebrow: 'MASONRY ANALOGY · PILE VS. WALL',
    headline: 'Band 6.5 = Loose Pile of Bricks · Band 8.0 = Load-Bearing Wall',
    leftTitle: 'Loose Pile of Bricks',
    rightTitle: 'Load-Bearing PEEL Wall',
    rows: [
      { label: 'Structure', left: 'Many bricks dumped with zero mortar', right: 'Tightly mortared single causal chain' },
      { label: 'Strength', left: 'Push once → entire argument collapses', right: '4–5 connected sentences hold full weight' }
    ],
    revealCuePatterns: ['loose pile', 'collapses']
  },
  {
    id: 'ep07-en-s44-peel-load-bearing-wall-and-p',
    startSec: 1260,
    kind: 'math_board',
    eyebrow: 'PEEL STEP 1 · POINT (FOUNDATION STONE)',
    headline: '4–5 Tightly Connected Sentences (~95–115 Words) Build a Load-Bearing Wall',
    prompt: 'High Logical Density Inside One Focused Body Paragraph',
    items: [
      { badge: 'Length', value: '4–5 Sentences', note: 'Roughly 95–115 words per body paragraph', tone: 'gold' },
      { badge: 'P · Point', value: '1 Core Claim', note: 'Specific topic sentence tied straight to thesis', tone: 'cream' }
    ],
    itemCuePatterns: ['95-115', 'foundation stone'],
    result: {
      label: 'Rule for P',
      value: 'Zero Vague Fluff',
      explanation: 'State one specific argument you will rigorously prove next'
    },
    resultTone: 'sage',
    resultOffsetSec: 29.5
  },
  {
    id: 'ep07-en-s45-peel-explain-mechanism',
    startSec: 1290,
    kind: 'diagram',
    eyebrow: 'PEEL STEP 2 · EXPLAIN (WHY / HOW CHAIN)',
    headline: 'Unpack the Exact Cause-and-Effect Chain — Ask Why & By What Mechanism',
    nodes: [
      { step: '1', title: 'Specific Claim', detail: 'Point states exact argument you will prove' },
      { step: '2', title: 'E · Explain', detail: 'Hardest step: genuine critical-thinking chain' },
      { step: '3', title: 'Why & How', detail: 'Explain exact mechanism driving the outcome' }
    ],
    revealOffsetsSec: [1.5, 11.0, 25.8]
  },
  {
    id: 'ep07-en-s45b-show-your-math-work',
    startSec: 1317,
    kind: 'comparison',
    eyebrow: 'TRANSPARENT CAUSAL LOGIC',
    headline: 'Never Assume the Examiner Connects the Dots — Show Your Math Step by Step',
    leftTitle: 'Hidden Logic (Fail)',
    rightTitle: 'Transparent Formula (Band 8+)',
    rows: [
      { label: 'Habit', left: 'Writes final answer without showing work', right: 'Holds examiner’s hand through every step' },
      { label: 'Next', left: 'Reader left guessing how A caused B', right: 'Causal chain leads straight into E · Example' }
    ],
    revealCuePatterns: ['connect the dots', 'math problem']
  },
  {
    id: 'ep07-en-s46-peel-example-fake-stats-warning',
    startSec: 1342,
    kind: 'worked_example',
    eyebrow: 'PEEL STEP 3 · EXAMPLE (THE FAKE STAT TRAP)',
    headline: '"According to a 2023 Harvard Study, 87.4% Prefer Buses" — Classic Panic!',
    prompt: 'Panicking candidates invent hyper-specific fake percentages under exam stress.',
    statement: '"According to a 2023 Harvard study, 87.4% of people prefer taking the bus."',
    highlightWords: ['2023 Harvard study', '87.4%'],
    highlightCuePattern: '87.4%',
    steps: [
      'Internal examiner notes flag fabricated academic studies immediately.',
      'Under blank-mind panic, writers invent fake percentages to sound smart.'
    ],
    stepCuePatterns: ['fabricated academic', '87.4%'],
    answerReveal: 'How Do Examiners React to Fake Stats? Watch Next',
    answerOffsetSec: 28.0
  },
  {
    id: 'ep07-en-s46b-examiners-spot-fakes-instantly',
    startSec: 1372,
    kind: 'statement',
    eyebrow: 'EXAMINER PSYCHOLOGY',
    headline: 'Examiners Spot Fabricated Stats Instantly — It Looks Desperate, Not Academic',
    lines: [
      'Examiners read hundreds of essays weekly — spot fakes every time',
      'Zero internet in the room — nobody memorizes random 87.4% studies',
      'Fabricated percentages destroy credibility instead of proving depth'
    ],
    lineOffsetsSec: [4.0, 16.0, 29.2]
  },
  {
    id: 'ep07-en-s47-grounded-observable-reality',
    startSec: 1402,
    kind: 'diagram',
    eyebrow: 'PEEL STEP 3 · BAND 8.0 ALTERNATIVE',
    headline: 'Use Real-World Grounded Examples — Observable Societal Phenomena',
    nodes: [
      { step: '1', title: 'Zero Fake %', detail: 'No made-up data needed for Band 8.0 proof' },
      { step: '2', title: 'Observable Life', detail: 'Bangkok & Singapore transit · working parents' },
      { step: '3', title: 'Undeniable Truth', detail: 'Concrete realities need zero fake stats' }
    ],
    revealCuePatterns: ['desperate', 'observable societal', 'reality']
  },
  {
    id: 'ep07-en-s47b-bts-skytrain-model',
    startSec: 1429,
    kind: 'worked_example',
    eyebrow: 'BAND 8.0 GROUNDED EXAMPLE MODEL',
    headline: 'Bangkok BTS Skytrain Example Proves Abstract Logic in Physical Reality',
    prompt: 'Grounded real-world sentence requiring zero fabricated numbers:',
    statement: '"The expansion of the BTS Skytrain in Bangkok has noticeably reduced commute times for suburban residents by bypassing arterial road traffic."',
    highlightWords: ['BTS Skytrain', 'bypass arterial road traffic'],
    highlightCuePattern: 'Skytrain',
    steps: [
      'Immediately believable — grounded in observable urban reality.',
      'Proves how your abstract argument operates in the physical world.'
    ],
    stepCuePatterns: ['arterial road', 'physical reality'],
    answerReveal: 'Authentic World Knowledge Beats Invented Numbers Every Time',
    answerOffsetSec: 25.0
  },
  {
    id: 'ep07-en-s48-peel-link-mortar',
    startSec: 1456,
    kind: 'diagram',
    eyebrow: 'PEEL STEP 4 · LINK / IMPACT (THE MORTAR)',
    headline: 'Finish Every Body ¶ With One Sentence Tying Macro Impact Back to Thesis',
    nodes: [
      { step: '1', title: 'Authentic Proof', detail: 'Grounded world knowledge beats lying with stats' },
      { step: '2', title: 'L · Link / Impact', detail: 'Final mortar sentence tying example to thesis' },
      { step: '3', title: 'Complete Loop', detail: 'Paragraph feels circular, airtight & persuasive' }
    ],
    revealOffsetsSec: [1.5, 12.0, 27.9]
  },

  // ── 1486..1916s: Live Band 6.0 → Band 8.5 Essay Makeover (Transit vs Roads) ─
  {
    id: 'ep07-en-s49-makeover-prompt-setup',
    startSec: 1486,
    kind: 'statement',
    eyebrow: 'LIVE MAKEOVER · TYPE 2 DISCUSS BOTH VIEWS',
    headline: 'Prompt: Invest Heavily in Public Transit vs. Expand Roads & Highways',
    lines: [
      'View A: Governments should invest heavily in public transportation',
      'View B: Expanding roads & highways reduces traffic congestion better',
      'Task: Discuss BOTH views & give your own opinion (Band 6.0 vs. 8.5)'
    ],
    lineCuePatterns: ['highways', 'Type 2', 'band 6.0']
  },
  {
    id: 'ep07-en-s50-band6-body-draft',
    startSec: 1515,
    kind: 'statement',
    eyebrow: 'BEFORE · BAND 6.0 BODY PARAGRAPH',
    headline: '"Every Coin Has Two Sides... Firstly... Secondly... Thirdly..."',
    lines: [
      '"On the one hand, nowadays every coin has two sides..."',
      '"Firstly, more roads mean more cars can drive easily."',
      '"Secondly, trucks deliver faster so economy grows. Thirdly, less stress."'
    ],
    lineCuePatterns: ['every coin', 'drive easily', 'deliver goods']
  },
  {
    id: 'ep07-en-s50b-band6-fake-stat-and-verdict',
    startSec: 1542,
    kind: 'worked_example',
    eyebrow: 'BEFORE · BAND 6.0 ENDING & AUDIT',
    headline: 'Capped With Fake "80% Survey" + Mechanical Linkers & Memorized Filler',
    prompt: 'Band 6.0 paragraph closes with: "According to a survey, 80% of drivers like wide highways. Therefore expanding roads is good."',
    statement: 'Relies entirely on non-falsifiable platitudes, mechanical linkers & filler.',
    highlightWords: ['80%', 'non-falsifiable platitude'],
    highlightCuePattern: '80%',
    steps: [
      '"Every coin has two sides" adds zero intellectual value to the essay.',
      'Meant solely to pad word count — examiners actively ignore clichés.'
    ],
    stepCuePatterns: ['mechanical linkers', 'platitude'],
    answerReveal: 'Zero Credit for Memorized Filler Phrases',
    answerOffsetSec: 24.0
  },
  {
    id: 'ep07-en-s51-band6-cliche-and-listing-audit',
    startSec: 1568,
    kind: 'comparison',
    eyebrow: 'FORENSIC AUDIT · BAND 6.0 FLAWS 1 & 2',
    headline: 'Examiners Ignore Empty Clichés & Penalize Unexplained Point A → Z Jumps',
    leftTitle: 'Flaw 1 · Ignored Filler',
    rightTitle: 'Flaw 2 · Zero Causal Chain',
    rows: [
      { label: 'Draft', left: 'Examiners trained to ignore clichés', right: '"Firstly / Secondly / Thirdly" rapid list' },
      { label: 'Penalty', left: 'Zero LR or TR points awarded', right: 'Never explains HOW roads speed deliveries' }
    ],
    revealCuePatterns: ['ignore it', 'superficial claims']
  },
  {
    id: 'ep07-en-s52-band6-fake-survey-hollow',
    startSec: 1598,
    kind: 'statement',
    eyebrow: 'FORENSIC AUDIT · BAND 6.0 FLAW 3',
    headline: 'Fake "80% Like Wide Highways" Survey Is Unbelievable AND Irrelevant',
    lines: [
      'Jumps from Point A straight to Point Z skipping every logical step',
      'Glaring fake stat: liking wide roads ≠ solving macro urban gridlock',
      'Verdict: a hollow shell — now inspect the 290-word Band 8.5 essay'
    ],
    lineCuePatterns: ['Point A', '80%', 'hollow shell']
  },
  {
    id: 'ep07-en-s53-band85-intro-read',
    startSec: 1628,
    kind: 'statement',
    eyebrow: 'AFTER · BAND 8.5 INTRODUCTION (~290w ESSAY)',
    headline: 'Crisp Paraphrase + Short-Term Highway Concession + Durable Transit Thesis',
    lines: [
      '"Traffic congestion has become a defining challenge for growing cities..."',
      '"While wider highways can relieve short-term bottlenecks..."',
      '"...prioritizing mass transit offers the only durable solution."'
    ],
    lineCuePatterns: ['290 words', 'short-term bottlenecks', 'durable solution']
  },
  {
    id: 'ep07-en-s53b-band85-intro-surgical-audit',
    startSec: 1654,
    kind: 'worked_example',
    eyebrow: 'BAND 8.5 INTRO AUDIT · SURGICAL PRECISION',
    headline: 'Zero Clichés · Clean Paraphrase · Unmistakable Qualified Position',
    prompt: 'Audit how 2 sentences lock in Band 8.5 Task Response from Word 1:',
    statement: 'Concedes short-term highway relief, yet plants an authoritative flag on mass transit.',
    highlightWords: ['short-term', 'authoritative flag'],
    highlightCuePattern: 'surgical precision',
    steps: [
      'Zero memorized platitudes — paraphrases prompt cleanly.',
      'Concession + decisive thesis prepares Type 2 Body 1 & Body 2.'
    ],
    stepCuePatterns: ['concession', 'authoritative stance'],
    answerReveal: 'Next: Body 1 Fairly Explains Road Expansion + Subtle Turn',
    answerCuePattern: 'discuss both views'
  },
  {
    id: 'ep07-en-s54-band85-body1-road-mechanics',
    startSec: 1682,
    kind: 'statement',
    eyebrow: 'AFTER · BAND 8.5 BODY 1 (OPPOSING VIEW)',
    headline: 'Steelman Road Expansion With Real Logistics + Bangkok Expressways',
    lines: [
      '"Advocates of road construction contend..." — fair distancing voice',
      'Mechanism: freight bypasses city centers via ring roads → costs decline',
      'Grounded example: Bangkok elevated expressways link factories & ports'
    ],
    lineOffsetsSec: [2.0, 14.0, 28.9]
  },
  {
    id: 'ep07-en-s55-band85-induced-demand-turn',
    startSec: 1712,
    kind: 'worked_example',
    eyebrow: 'BAND 8.5 BODY 1 · THE SUBTLE LIMITATION',
    headline: 'Close Body 1 With "Induced Demand" — Smoother Roads Attract More Cars',
    prompt: 'Band 8.5 Body 1 closing turn:',
    statement: '"Nevertheless, this relief often proves temporary, as smoother roads encourage even more private cars — induced demand."',
    highlightWords: ['Nevertheless', 'induced demand'],
    highlightCuePattern: 'induced demand',
    steps: [
      'Shows true PEEL depth inside the opposing view paragraph.',
      'Explicit causal chain: bypassing city centers via ring roads cuts cost.'
    ],
    stepCuePatterns: ['cause and effect', 'ring roads'],
    answerReveal: 'Grounded Bangkok Reality — Zero Fabricated Statistics',
    answerOffsetSec: 24.0
  },
  {
    id: 'ep07-en-s55b-bangkok-reality-to-pivot',
    startSec: 1738,
    kind: 'comparison',
    eyebrow: 'WHY BODY 1 SCORES BAND 8.5',
    headline: 'Concrete Bangkok Expressways + Clean Internal Turn Undermine Roads Fairly',
    leftTitle: 'Band 6.0 ("Trucks Go Faster")',
    rightTitle: 'Band 8.5 Logistical Proof',
    rows: [
      { label: 'Example', left: 'Fake 80% driver opinion survey', right: 'Bangkok expressways: factories ↔ ports' },
      { label: 'Strategy', left: 'No connection to overall stance', right: 'Crucial closing turn sets up Body 2' }
    ],
    revealCuePatterns: ['factories and ports', 'turn at the very end']
  },
  {
    id: 'ep07-en-s56-induced-demand-to-body2',
    startSec: 1765,
    kind: 'diagram',
    eyebrow: 'BODY 1 → BODY 2 ARCHITECTURAL BRIDGE',
    headline: 'Induced Demand Sets Up Body 2’s Deep PEEL Case for Public Transit',
    nodes: [
      { step: '1', title: 'Induced Demand', detail: 'More asphalt incentivizes more private cars' },
      { step: '2', title: 'Internal Pivot', detail: 'Undermines road view fairly from within' },
      { step: '3', title: 'Body 2 Core', detail: 'Mass transit moves far more per urban footprint' }
    ],
    revealOffsetsSec: [2.0, 14.0, 26.3]
  },
  {
    id: 'ep07-en-s57-band85-body2-full-read',
    startSec: 1793,
    kind: 'statement',
    eyebrow: 'AFTER · BAND 8.5 BODY 2 (AUTHOR’S VIEW)',
    headline: 'Urban Footprint → Metro Capacity → Singapore & Tokyo → Dual Macro Gains',
    lines: [
      '1 metro line carries thousands/hr, removing tens of thousands of cars',
      'Singapore & Tokyo show punctual rail draws even affluent car owners',
      'Link: cuts municipal air pollution & household fuel costs long-term'
    ],
    lineCuePatterns: ['thousands of passengers', 'Singapore and Tokyo', 'air pollution']
  },
  {
    id: 'ep07-en-s58-band85-body2-peel-p-e',
    startSec: 1823,
    kind: 'comparison',
    eyebrow: 'PEEL ENGINE AUDIT · POINT & EXPLAIN',
    headline: 'Body 2 Fires on Every Cylinder: Urban Footprint → Single-Occupancy Cars',
    leftTitle: 'P · Point',
    rightTitle: 'E · Explain',
    rows: [
      { label: 'Core', left: 'Moves far more people in same footprint', right: '1 metro line carries thousands per hour' },
      { label: 'Chain', left: 'Clear central claim tied to thesis', right: 'Directly strips single-occupancy cars off roads' }
    ],
    revealCuePatterns: ['same physical footprint', 'single occupancy']
  },
  {
    id: 'ep07-en-s58b-band85-body2-peel-e-l',
    startSec: 1846,
    kind: 'comparison',
    eyebrow: 'PEEL ENGINE AUDIT · EXAMPLE & LINK',
    headline: 'Singapore & Tokyo Affluent Commuters → Long-Term Economic & Air Gains',
    leftTitle: 'E · Example',
    rightTitle: 'L · Link / Impact',
    rows: [
      { label: 'Proof', left: 'Singapore & Tokyo punctual rail networks', right: 'Ties back to long-term economic & air gains' },
      { label: 'Impact', left: 'Attracts even affluent car-owning commuters', right: 'Dense with logic yet effortless to read' }
    ],
    revealCuePatterns: ['affluent', 'long-term economic']
  },
  {
    id: 'ep07-en-s59-band85-conclusion-read',
    startSec: 1870,
    kind: 'statement',
    eyebrow: 'AFTER · CONCISE BAND 8.5 CONCLUSION',
    headline: 'Two Crisp Sentences Reaffirm Mass Transit Budget Priority Cleanly',
    lines: [
      '"Although highways temporarily ease freight, they rarely solve gridlock."',
      '"Governments should direct majority budgets to high-capacity transit."',
      'Total length: exactly 290 words — focused, deep & executable in 30m'
    ],
    lineCuePatterns: ['In conclusion', 'infrastructure budgets', '290 words']
  },
  {
    id: 'ep07-en-s59b-depth-beats-breadth-proof',
    startSec: 1893,
    kind: 'math_board',
    eyebrow: 'ULTIMATE PROOF · DEPTH > BREADTH',
    headline: '1 Deep Footprint Argument Destroys 3 Shallow Claims Every Time',
    prompt: 'Planned 5 Minutes Upfront → Executed Calmly in 30 Minutes',
    items: [
      { badge: 'Band 6.0', value: '3 Shallow Claims', note: 'Frantically filling space with zero causal depth', tone: 'terracotta' },
      { badge: 'Band 8.5', value: '1 PEEL Argument', note: '290 calm words proving footprint & capacity', tone: 'sage' }
    ],
    itemCuePatterns: ['depth beats', 'logical argument'],
    result: {
      label: 'Next Phase',
      value: 'Pause & Solve',
      explanation: 'Test your examiner eye across 3 live interactive traps'
    },
    resultTone: 'sage',
    resultCuePattern: 'test this'
  },

  // ── 1916..2217s: 3 Interactive Pause-and-Solve Drills (STRICT POST-PAUSE!) ──
  {
    id: 'ep07-en-s60-drills-intro',
    startSec: 1916,
    kind: 'hero',
    eyebrow: 'INTERACTIVE PAUSE & SOLVE',
    headline: 'Test Your Examiner Eye Across 3 Real Writing Task 2 Traps',
    badge: '3 Live Drills',
    subline: 'Pause on each hypothetical Band 6.0 mistake — diagnose the flaw & fix before the reveal.',
    metrics: [
      { label: 'DRILL A', value: 'Prompt Trap', note: 'Diagnose a misread "outweigh" essay' },
      { label: 'DRILL B', value: 'Fake Stat', note: 'Replace an Oxford survey with reality' },
      { label: 'DRILL C', value: 'Hedging', note: 'Hone an extreme claim into a scalpel' }
    ],
    revealCuePatterns: ['Pause and Solve', 'pause for a second', 'unpack the examiner']
  },
  {
    id: 'ep07-en-s61-drill-a-prompt',
    startSec: 1941,
    kind: 'statement',
    eyebrow: 'DRILL A · PAUSE & SOLVE',
    headline: 'Job-Hopping Trend: "Do the Advantages OUTWEIGH the Disadvantages?"',
    lines: [
      'Prompt: Young people switch jobs frequently — do pros outweigh cons?',
      'Candidate writes 2 long body ¶s explaining WHY youth change jobs',
      'Cites higher salaries & boredom with corporate culture'
    ],
    lineCuePatterns: ['change jobs frequently', 'explaining why', 'corporate culture']
  },
  {
    id: 'ep07-en-s62-drill-a-pause-and-verdict',
    startSec: 1968,
    kind: 'worked_example',
    eyebrow: 'DRILL A · PAUSE & SOLVE',
    headline: 'Conclusion Says "Pros and Cons" — What Is the Task Response Score?',
    prompt: 'Candidate wrote 2 ¶s on CAUSES, then closed with 1 line: "Therefore changing jobs has pros and cons."',
    statement: 'Pause & diagnose: What Task Response cap hits this essay, and why?',
    highlightWords: ['CAUSES', 'pros and cons'],
    highlightOffsetSec: 11.5,
    steps: [
      'Prompt asked for an OUTWEIGH evaluation — NOT causes of job-hopping.',
      'Even flawless grammar cannot rescue an off-topic essay.'
    ],
    stepOffsetsSec: [12.0, 19.5],
    answerReveal: 'Answer: Hard-Capped at Band 5.0 (Off-Topic + No Verdict)',
    answerOffsetSec: 21.0
  },
  {
    id: 'ep07-en-s63-drill-a-architecture-debrief',
    startSec: 1995,
    kind: 'comparison',
    eyebrow: 'DRILL A · STRUCTURAL DEBRIEF',
    headline: 'Two Fatal Misses: Answered Causes (Off-Topic) + Zero Outweigh Verdict',
    leftTitle: 'Candidate Mistake',
    rightTitle: 'Required Outweigh Fix',
    rows: [
      { label: 'Body ¶s', left: 'Analyzed WHY youth switch (off-topic)', right: 'Evaluate outcomes (pros vs. cons)' },
      { label: 'Verdict', left: '"Has pros and cons" (fence-sitting)', right: 'Declare decisively which side outweighs' }
    ],
    revealCuePatterns: ['off topic', 'fence sitting']
  },
  {
    id: 'ep07-en-s64-drill-b-prompt',
    startSec: 2023,
    kind: 'statement',
    eyebrow: 'DRILL B · PAUSE & SOLVE',
    headline: 'Band 6.0 Draft: "Oxford Survey Showed 76% of Remote Workers Are Happier"',
    lines: [
      'Draft: "For instance, an Oxford survey showed 76% are happier..."',
      'Spot the classic fake-stat credibility killer instantly',
      'Pause & rewrite into a grounded Band 8.0 real-world example!'
    ],
    lineCuePatterns: ['drill B', '76%', 'Pause and think']
  },
  {
    id: 'ep07-en-s65-drill-b-grounded-rewrite',
    startSec: 2048,
    kind: 'worked_example',
    eyebrow: 'DRILL B · BAND 8.0 GROUNDED REWRITE',
    headline: 'Swap Fake Academic Authority for Undeniable Observable Daily Life',
    prompt: 'Goal: Make the examiner nod in instant real-world recognition.',
    statement: '"Working parents in major cities frequently report that cutting a 2-hour daily commute gives more family time without hurting output."',
    highlightWords: ['Working parents', '2-hour daily commute', 'without hurting output'],
    highlightCuePattern: 'two-hour',
    steps: [
      'Replaces fake Oxford percentages with observable daily reality.',
      'Specific picture: 2-hour commute reallocated to children + steady output.'
    ],
    stepCuePatterns: ['working parents', 'overall work output'],
    answerReveal: 'Zero Fake Percentages — 100% Persuasive Real-World Proof',
    answerOffsetSec: 29.0
  },
  {
    id: 'ep07-en-s66-drill-b-living-reality',
    startSec: 2078,
    kind: 'diagram',
    eyebrow: 'DRILL B · WHY IT PERSUADES',
    headline: 'Show a Living Reality Instead of Telling a Sterile Fabricated Fact',
    nodes: [
      { step: '1', title: 'Specific Picture', detail: '2-hr commute · working parents · steady output' },
      { step: '2', title: 'No % Needed', detail: 'Relies on shared understanding of modern life' },
      { step: '3', title: 'Living Reality', detail: 'Shows concrete outcome vs. sterile fake stats' }
    ],
    revealOffsetsSec: [4.5, 16.0, 25.4]
  },
  {
    id: 'ep07-en-s67-drill-c-prompt',
    startSec: 2105,
    kind: 'statement',
    eyebrow: 'DRILL C · PAUSE & SOLVE',
    headline: 'Extreme Claim: "Social Media Destroys ALL Teenagers’ Mental Health"',
    lines: [
      'Band 6.0 absolute claim: "Social media destroys all teens’ health."',
      'Pause & soften this blunt extreme into a defensible Band 8.0 claim',
      'Remember: academic writing demands precision above all else'
    ],
    lineOffsetsSec: [1.5, 12.0, 21.0]
  },
  {
    id: 'ep07-en-s68-drill-c-hedging-explained',
    startSec: 2130,
    kind: 'comparison',
    eyebrow: 'DRILL C · ABSOLUTE FALLACY VS. HEDGING',
    headline: 'Words Like "Destroys" & "All" Are Scientifically Impossible to Defend',
    leftTitle: 'Blunt Absolute (Band 6.0)',
    rightTitle: 'Art of Hedging (Band 8.0)',
    rows: [
      { label: 'Flaw', left: 'Literally EVERY teen ruined by 1 app?', right: 'Qualifying language shows nuance & control' },
      { label: 'Rubric', left: 'Penalized as poor reasoning & weak LR', right: 'Calibrates claim to be logically bulletproof' }
    ],
    revealCuePatterns: ['impossible to defend', 'art of hedging']
  },
  {
    id: 'ep07-en-s69-drill-c-hedged-model',
    startSec: 2157,
    kind: 'worked_example',
    eyebrow: 'DRILL C · BAND 8.0 HEDGED UPGRADE',
    headline: 'Hone a Blunt Instrument Into a Surgical Academic Scalpel',
    prompt: 'Notice all 3 surgical upgrades in the Band 8.0 hedged rewrite:',
    statement: '"EXCESSIVE, UNREGULATED social media use CAN SIGNIFICANTLY UNDERMINE adolescent SLEEP QUALITY AND SELF-ESTEEM."',
    highlightWords: ['EXCESSIVE, UNREGULATED', 'CAN SIGNIFICANTLY UNDERMINE', 'SLEEP QUALITY'],
    highlightCuePattern: 'unregulated',
    steps: [
      'Specifies exact condition ("excessive, unregulated") instead of ALL.',
      'Replaces "destroys" with hedged verb ("can significantly undermine").'
    ],
    stepCuePatterns: ['specifies the condition', 'qualified'],
    answerReveal: 'Precise Scope + Hedged Verb + Specific Outcome = Bulletproof',
    answerOffsetSec: 28.5
  },
  {
    id: 'ep07-en-s70-drill-c-scalpel-calibration',
    startSec: 2187,
    kind: 'diagram',
    eyebrow: 'DRILL C · INTELLECTUALLY BULLETPROOF',
    headline: 'Specific Outcomes (Sleep & Self-Esteem) Lock In Band 8.0 Calibration',
    nodes: [
      { step: '1', title: 'Exact Impact', detail: 'Sleep quality & self-esteem — not vague "health"' },
      { step: '2', title: 'Scalpel Tone', detail: 'Carefully calibrated, realistic & defensible' },
      { step: '3', title: 'Band 8.0 Bar', detail: 'Precision examiners reward across TR & LR' }
    ],
    revealCuePatterns: ['sleep quality', 'scalpel', 'precise calibration']
  },

  // ── 2217..2548s: Minutes 35–40 — The 5-Point Proofreading Routine ──────────
  {
    id: 'ep07-en-s71-proofread-roi-intro',
    startSec: 2217,
    kind: 'statement',
    eyebrow: 'MINUTES 35–40 · HIGHEST ROI PHASE',
    headline: 'At Minute 35 (~280 Words), Stop Drafting & Enter the 5-Min Sweep',
    lines: [
      'Clean 4-paragraph PEEL essay sitting at ~280 words by Min 35',
      'Exact 35-minute mark triggers the 5-minute proofreading routine',
      'Highest return on investment in the entire 40-minute exam'
    ],
    lineOffsetsSec: [6.0, 15.0, 25.0]
  },
  {
    id: 'ep07-en-s71b-dont-add-5th-para',
    startSec: 2243,
    kind: 'comparison',
    eyebrow: 'MINUTES 35–40 · WHAT NOT TO DO',
    headline: 'NEVER Write a 5th ¶ or Fancy Rewrites — Hunt Mechanical Slips Only',
    leftTitle: 'Panic Instinct (Wrong)',
    rightTitle: '5-Point Sweep (Band 8+)',
    rows: [
      { label: 'Action', left: 'Frantically adds 5th ¶ or fancy words', right: 'Strictly hunts high-frequency error traps' },
      { label: 'Payoff', left: 'Introduces fresh typos under zero time', right: 'Can salvage an entire full band score' }
    ],
    revealCuePatterns: ['fifth paragraph', 'five point checklist']
  },
  {
    id: 'ep07-en-s72-check1-prompt-and-plurals',
    startSec: 2269,
    kind: 'roadmap',
    eyebrow: 'PROOFREAD #1 · PROMPT & PLURALS',
    headline: 'Dispassionate Sanity Check: Every Part Answered + Plural Nouns Met',
    milestones: [
      { phase: '1A', title: 'All Parts', detail: 'Covered both views & stated clear opinion?' },
      { phase: '1B', title: 'Plural Scan', detail: '"Causes & solutions" → delivered 2+ aspects?' },
      { phase: '1C', title: 'Zero Misses', detail: '1 cause on a plural prompt breaks Task Response' }
    ],
    revealCuePatterns: ['Item 1', 'plural nouns', 'subtle devastating']
  },
  {
    id: 'ep07-en-s73-check2-word-count',
    startSec: 2299,
    kind: 'math_board',
    eyebrow: 'PROOFREAD #2 · SAFE WORD COUNT',
    headline: 'Confirm 260+ Safe Buffer Above the 250-Word Floor (Stopped ~300)',
    prompt: 'Instant On-Screen Word Counter Check in Computer-Delivered IELTS',
    items: [
      { badge: 'Safe Floor', value: '260+ Words', note: 'Clears 250-word minimum with zero risk', tone: 'sage' },
      { badge: 'Cap Discipline', value: '~300 Words', note: 'Stopped early — zero 450-word overload', tone: 'gold' }
    ],
    itemOffsetsSec: [8.0, 20.0],
    result: {
      label: 'Next Sweep',
      value: 'Kill Linker Spam',
      explanation: 'Eliminate robotic "Moreover / Furthermore" chains'
    },
    resultTone: 'terracotta',
    resultOffsetSec: 28.5
  },
  {
    id: 'ep07-en-s74-check3-linker-overload',
    startSec: 2329,
    kind: 'comparison',
    eyebrow: 'PROOFREAD #3 · LINKER OVERLOAD',
    headline: 'Delete Walls of "Moreover / Furthermore" — Use Natural Referencing',
    leftTitle: 'Robotic Mechanical Linkers',
    rightTitle: 'Band 8.0 Natural Referencing',
    rows: [
      { label: 'Openers', left: '"Moreover... Furthermore... In addition..."', right: 'Delete mechanical walls at sentence start' },
      { label: 'Texture', left: 'Feels stiff & formulaic to examiners', right: 'Replace with natural grammatical referencing' }
    ],
    revealOffsetsSec: [12.0, 26.0]
  },
  {
    id: 'ep07-en-s75-natural-referencing-examples',
    startSec: 2359,
    kind: 'worked_example',
    eyebrow: 'COHESION UPGRADE · DEMONSTRATIVE REFERENCING',
    headline: 'Swap "Furthermore, the Government..." → "This Policy / Such Incentives"',
    prompt: 'Refer directly back to the exact noun introduced in the prior sentence.',
    statement: 'Use demonstrative phrases: "This policy...", "Such incentives...", "Despite these economic gains..."',
    highlightWords: ['This policy', 'Such incentives', 'these economic gains'],
    highlightOffsetSec: 11.0,
    steps: [
      'Demonstrative pronouns weave ideas directly back to previous nouns.',
      'Eliminates generic transition stickers stuck onto sentence fronts.'
    ],
    stepOffsetsSec: [12.0, 19.0],
    answerReveal: 'Tighter Interwoven Academic Texture → Band 8.0 CC',
    answerOffsetSec: 21.5
  },
  {
    id: 'ep07-en-s75b-referencing-to-l1-sweep',
    startSec: 2382,
    kind: 'statement',
    eyebrow: 'INTERWOVEN COHESION → PROOFREAD #4',
    headline: 'Direct Noun Referencing Elevates Flow — Next: Thai L1 Grammar Sweep',
    lines: [
      'Referencing the prior noun beats slapping a linker on every sentence',
      'Creates a sophisticated, interwoven texture across paragraphs',
      'Item #4 targets high-frequency Thai L1 (and universal L2) traps'
    ],
    lineOffsetsSec: [2.0, 11.0, 23.2]
  },
  {
    id: 'ep07-en-s76-check4-l1-interference',
    startSec: 2406,
    kind: 'diagram',
    eyebrow: 'PROOFREAD #4 · L1 INTERFERENCE MECHANICS',
    headline: 'Under Stress, Executive Function Drops & Brain Reverts to Mother Tongue OS',
    nodes: [
      { step: '1', title: 'High Pressure', detail: 'Timed stress lowers grammatical vigilance' },
      { step: '2', title: 'L1 Bleed-Over', detail: 'Mother-tongue rules unconsciously leak in' },
      { step: '3', title: 'Default OS', detail: 'Thai lacks articles, plural -s & verb tense' }
    ],
    revealOffsetsSec: [2.0, 12.0, 20.5]
  },
  {
    id: 'ep07-en-s76b-thai-os-grammar-gaps',
    startSec: 2428,
    kind: 'comparison',
    eyebrow: 'THAI L1 VS. ENGLISH MECHANICS',
    headline: 'Three Specific Structures Thai Default OS Omits Automatically',
    leftTitle: 'Thai Default OS (L1)',
    rightTitle: 'Exam-Pressure Slip',
    rows: [
      { label: 'Nouns', left: 'No "a/an/the" · no plural "-s" suffix', right: 'Unconsciously drops articles & "-s" endings' },
      { label: 'Verbs', left: 'No past/present verb conjugation', right: 'Mixes past & present tenses mid-essay' }
    ],
    revealOffsetsSec: [6.0, 22.8]
  },
  {
    id: 'ep07-en-s77-check4-search-and-destroy',
    startSec: 2452,
    kind: 'roadmap',
    eyebrow: 'PROOFREAD #4 · SEARCH & DESTROY MISSION',
    headline: 'Stop Reading for Ideas — Run a Pure Mechanical Hunt',
    milestones: [
      { phase: '1', title: 'Articles Scan', detail: 'Every singular countable noun: a / an / the?' },
      { phase: '2', title: 'S-V Check', detail: '"The government invests" — check third-person -s' },
      { phase: '3', title: 'Pure Hunt', detail: 'Ruthless sweep — zero idea rewriting here' }
    ],
    revealOffsetsSec: [6.0, 15.0, 21.0]
  },
  {
    id: 'ep07-en-s77b-tense-lock-to-check5',
    startSec: 2475,
    kind: 'statement',
    eyebrow: 'L1 SWEEP COMPLETE → PROOFREAD #5',
    headline: 'Lock Past/Present Consistency — Then Run the Final Conclusion Check',
    lines: [
      'Confirm past & present tenses stay logically aligned across sentences',
      'Targeted hunt catches the exact slips stress predisposes you to make',
      'Item #5: verify your conclusion restates your exact position cleanly'
    ],
    lineOffsetsSec: [6.0, 15.0, 24.1]
  },
  {
    id: 'ep07-en-s78-check5-sudden-inspiration-trap',
    startSec: 2500,
    kind: 'worked_example',
    eyebrow: 'PROOFREAD #5 · THE SUDDEN INSPIRATION TRAP',
    headline: 'NEVER Shove a Brand-New Argument Into Your Conclusion at Minute 38',
    prompt: 'With 2 minutes left, a brilliant new idea flashes in your head.',
    statement: 'Adding an unsupported argument in the conclusion is a structural disaster.',
    highlightWords: ['Sudden Inspiration Trap', 'structural disaster'],
    highlightCuePattern: 'sudden inspiration',
    steps: [
      'Conclusion must restate your exact position — never introduce new points.',
      'A last-second idea has zero body development behind it.'
    ],
    stepOffsetsSec: [9.0, 19.5],
    answerReveal: 'Summary Only — Protect Essay Balance!',
    answerOffsetSec: 21.5
  },
  {
    id: 'ep07-en-s78b-wrap-up-proven-package',
    startSec: 2523,
    kind: 'statement',
    eyebrow: 'THE CONCLUSION’S ONLY JOB',
    headline: 'Wrap Up ONLY What You Have Rigorously Proven in Body 1 & Body 2',
    lines: [
      'A new argument at Min 38 has zero PEEL support & throws balance off',
      'Confirm your conclusion strictly reflects proven body arguments',
      'Now recap the complete Band 8.0 Task 2 system end to end'
    ],
    lineOffsetsSec: [6.0, 15.0, 24.2]
  },

  // ── 2548..2700s: Full Blueprint Recap & The Architecture of Persuasion ─────
  {
    id: 'ep07-en-s79-recap-part1-clock-types',
    startSec: 2548,
    kind: 'diagram',
    eyebrow: 'MASTERCLASS RECAP · PART 1',
    headline: 'Vocab Myth Busted · 5–30–5 Clock · 5 Distinct Essay Blueprints',
    nodes: [
      { step: '1', title: '5–30–5 Clock', detail: '5m plan · 30m ~280 words · 5m proofread' },
      { step: '2', title: '5 Blueprints', detail: 'Debate host (T2) to judge’s gavel (outweigh)' },
      { step: '3', title: 'Zero Molds', detail: 'Never use shopping mall blueprints for a house' }
    ],
    revealOffsetsSec: [4.0, 15.0, 27.8]
  },
  {
    id: 'ep07-en-s80-recap-part2-peel-proofread',
    startSec: 2577,
    kind: 'diagram',
    eyebrow: 'MASTERCLASS RECAP · PART 2',
    headline: 'PEEL Depth Engine + 5-Point L1 Sweep = Engineering an Argument',
    nodes: [
      { step: '1', title: 'PEEL Depth', detail: 'Point · Explain · Grounded Example · Link' },
      { step: '2', title: '5-Point Sweep', detail: 'Prompt · Count · Referencing · L1 · Conclusion' },
      { step: '3', title: 'Mindset Shift', detail: 'Stop merely writing — engineer an argument' }
    ],
    revealCuePatterns: ['Peel Paragraph Engine', 'proofreading checklist', 'engineering an argument']
  },
  {
    id: 'ep07-en-s81-beyond-the-exam',
    startSec: 2606,
    kind: 'statement',
    eyebrow: 'FINAL REFLECTION',
    headline: 'What If PEEL & Structural Clarity Are Far Bigger Than an English Test?',
    lines: [
      'Not merely about satisfying an examiner or beating a Band 8 rubric',
      'This mental model reaches infinitely beyond standardized testing',
      'Pause and ask: where else does rigorous persuasion change outcomes?'
    ],
    lineOffsetsSec: [3.0, 12.0, 18.0]
  },
  {
    id: 'ep07-en-s81b-real-world-pitches',
    startSec: 2627,
    kind: 'diagram',
    eyebrow: 'EVERYDAY PERSUASION HABITS',
    headline: 'Pitching Your Boss, Negotiating Contracts, or Winning Over a Skeptic',
    nodes: [
      { step: '1', title: 'High Stakes', detail: 'Pitching a complex idea to your boss or client' },
      { step: '2', title: 'Common Flaw', detail: 'Throwing shallow bullet piles hoping one sticks' },
      { step: '3', title: 'PEEL Cure', detail: 'Strip fluff — explain 1 deep idea causally' }
    ],
    revealOffsetsSec: [5.0, 13.0, 19.0]
  },
  {
    id: 'ep07-en-s82-more-persuasive-human',
    startSec: 2648,
    kind: 'comparison',
    eyebrow: 'REAL-WORLD SUPERPOWER',
    headline: 'Replacing Shallow Lists With 1 Causally Linked Idea Transforms Persuasion',
    leftTitle: 'Everyday Habit',
    rightTitle: 'Trained PEEL Thinker',
    rows: [
      { label: 'Delivery', left: 'Chaotic pile of superficial bullet points', right: '1 deep, causally linked, grounded argument' },
      { label: 'Outcome', left: 'Hopes something magically sticks', right: 'Constructs thoughts the world must respect' }
    ],
    revealCuePatterns: ['superficial points', 'persuasive']
  },
  {
    id: 'ep07-en-s83-closing-architecture-of-persuasion',
    startSec: 2674,
    kind: 'hero',
    eyebrow: 'EP 07 COMPLETE · THE ARCHITECTURE OF PERSUASION',
    headline: 'Build Thoughts So Solid the Reader Has No Choice but to Respect Them',
    badge: 'Band 8.0+ Essay',
    subline: 'Apply the 5–30–5 clock, PEEL depth engine, and 5-point L1 sweep in your next timed practice.',
    metrics: [
      { label: 'CLOCK', value: '5 · 30 · 5', note: '5m Blueprint · 30m ~290w · 5m Sweep' },
      { label: 'DEPTH', value: 'P · E · E · L', note: 'Grounded reality — zero fake stats' },
      { label: 'MINDSET', value: 'Persuasion', note: 'Clear logic beats flashy vocab every time' }
    ],
    revealOffsetsSec: [1.5, 8.0, 14.5]
  }
];

compileEpisodeStoryboard({
  episodeId: 'ielts-writing-t2-blueprint',
  epNumber: 7,
  lang: 'en',
  title: 'IELTS Writing Task 2: The 5-30-5 Blueprint, 5 Essay Types & PEEL Depth Engine',
  targetBadge: 'Band 8.0+',
  headerLabel: 'EP 07 · WRITING TASK 2',
  transcriptPath: path.join(REPO_ROOT, 'qa-reports/transcripts/ielts-writing-t2-blueprint-en.full.transcript.json'),
  outPath: path.join(REPO_ROOT, 'shared/storyboards/ielts-writing-t2-blueprint-en.full.json'),
  rawSlides: RAW_SLIDES
});
