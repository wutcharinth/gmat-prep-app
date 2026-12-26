#!/usr/bin/env node
/**
 * Curated, narration-aligned full storyboard compiler for EP 01 EN:
 * IELTS Listening Parts 1–2: Prediction, Maps, Spelling & Distractor Immunity (52m 49s).
 *
 * 118 bespoke curated slides (every slide 18–30s, avg ~26.9s/slide, zero stalls,
 * exact word-level ASR alignment, zero early spoilers, matched EloFocus brown schema).
 */

import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { compileEpisodeStoryboard } from './storyboard-compiler-lib.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '../..');

const RAW_SLIDES = [
  // ── 0..252s: Opening Analogy & Band 8.0 Math ──────────────────────────────────
  {
    id: 'ep01-en-s01-opening-game',
    startSec: 0,
    kind: 'hero',
    eyebrow: 'EP 01 · LISTENING PARTS 1 & 2',
    headline: 'The Early-Game Resource Phase',
    badge: 'Strategy Game',
    subline: 'Why calm opening minutes feel deceptively safe yet decide the entire match.',
    metrics: [
      { label: 'OPENING PHASE', value: 'Calm Map', note: 'Chopping wood, mining stone, collecting gold' },
      { label: 'TEMPTATION', value: 'Zone Out', note: 'Lean back or glance at notifications' },
      { label: 'ILLUSION', value: 'Too Easy', note: 'Calm music hides high late-game stakes' }
    ],
    revealCuePatterns: ['opening phase', 'zone out', 'too easy']
  },
  {
    id: 'ep01-en-s02-early-game-truth',
    startSec: 28,
    kind: 'statement',
    eyebrow: 'COMPETITIVE REALITY',
    headline: 'Sloppy Early Play Loses Before the Boss Appears',
    lines: [
      'Messing up early resource gathering seals your fate',
      'Dropping your guard eliminates every margin of safety',
      'When the final boss arrives, an unoptimized match is already over'
    ],
    lineCuePatterns: ['mess up that early', 'drop your guard', 'final boss'],
    tiles: [
      { label: 'Sloppy Opening', sub: 'Guard drops early', tone: 'terracotta' },
      { label: 'Final Boss', sub: 'Zero cushion left', tone: 'gold' }
    ],
    tileCuePatterns: ['get sloppy', 'three hours later'],
    takeaway: 'Optimize every single early advantage from the very first minute.',
    takeawayCuePattern: 'game is already over'
  },
  {
    id: 'ep01-en-s03-parts12-mission',
    startSec: 56,
    kind: 'hero',
    eyebrow: 'EPISODE MISSION · LISTENING PARTS 1 & 2',
    headline: 'Mastering IELTS Listening Parts 1 & 2',
    badge: 'Q1–Q20 Focus',
    subline: 'Why treating the opening half as "the easy half" triggers dangerous false security.',
    metrics: [
      { label: 'TARGET', value: 'Band 8.0+', note: 'Zero-waste opening execution' },
      { label: 'TRAP', value: 'False Security', note: 'Calm tone tricks candidates into relaxing' },
      { label: 'ILLUSION', value: '"Easy Half"', note: 'Everyday phone calls feel harmless' }
    ],
    revealCuePatterns: ['band 8\\.0', 'false sense of security', 'easy half']
  },
  {
    id: 'ep01-en-s04-casual-trap',
    startSec: 84,
    kind: 'comparison',
    eyebrow: 'THE PSYCHOLOGICAL TRAP',
    headline: 'Conversational Tone vs. Real Exam Consequences',
    leftTitle: 'What Candidates Feel',
    rightTitle: 'What Is Actually Happening',
    rows: [
      { label: 'Setting', left: 'Casual audio tour of a public park', right: 'Every blank carries equal raw score weight' },
      { label: 'Tone', left: 'Accessible, non-academic language', right: 'Relaxing in Parts 1–2 is the #1 high-band danger' }
    ],
    revealCuePatterns: ['public park', 'dangerous thing']
  },
  {
    id: 'ep01-en-s05-band8-cutoff',
    startSec: 112,
    kind: 'math_board',
    eyebrow: 'OFFICIAL IELTS.ORG DATA',
    headline: 'Raw Score Needed for Listening Band 8.0',
    prompt: '40 Total Listening Items · Approximate Official Band 8.0 Range',
    items: [
      { badge: 'Total Items', value: '40 Qs', note: '1 raw point per correct item', tone: 'cream' },
      { badge: 'Band 8.0 Range', value: '~35–36 / 40', note: 'Exact cutoffs vary slightly by version', tone: 'gold' }
    ],
    itemCuePatterns: ['40 total', '35 or 36'],
    result: {
      label: 'Psychometric Note',
      value: 'Equated Per Test',
      explanation: 'IELTS adjusts exact cutoffs slightly across test versions'
    },
    resultTone: 'gold',
    resultCuePattern: 'fluctuations in difficulty'
  },
  {
    id: 'ep01-en-s06-uniform-margin',
    startSec: 140,
    kind: 'math_board',
    eyebrow: 'ERROR MARGIN REALITY',
    headline: 'Uniform Listening Scale & Tiny Error Margin',
    prompt: 'Unlike Reading (Academic vs. GT), Listening Uses One Shared Scale',
    items: [
      { badge: 'Scale Scope', value: 'Uniform', note: 'Same raw-to-band curve for Acad & GT', tone: 'cream' },
      { badge: 'Band 8.0 Floor', value: '~35–36 / 40', note: 'Tight accuracy requirement across 4 parts', tone: 'gold' }
    ],
    itemCuePatterns: ['listening', '35 or 36'],
    result: {
      label: 'Total Error Margin',
      value: 'Only 4–5 Mistakes',
      explanation: 'Maximum total errors allowed across the entire 40-question test'
    },
    resultTone: 'terracotta',
    resultCuePattern: 'four or five'
  },
  {
    id: 'ep01-en-s07-boss-fight-p34',
    startSec: 168,
    kind: 'diagram',
    eyebrow: 'THE SECOND HALF · PARTS 3 & 4',
    headline: 'Why Parts 3 & 4 Are the Final Boss Fight',
    nodes: [
      { step: '01', title: 'Dense Lectures', detail: 'Linguistically heavy cognitive endurance test' },
      { step: '02', title: 'Research Debates', detail: 'Multiple speakers arguing methodology' },
      { step: '03', title: 'Long MCQs', detail: 'Every option engineered to sound plausible' }
    ],
    revealCuePatterns: ['academic lectures', 'multiple speakers', 'monstrously long'],
    callout: 'Even strong candidates inevitably drop marks in Parts 3–4.',
    calloutCuePattern: 'lose points in parts three'
  },
  {
    id: 'ep01-en-s08-hoard-lifelines',
    startSec: 196,
    kind: 'math_board',
    eyebrow: 'NON-NEGOTIABLE EARLY MISSION',
    headline: 'Hoard Your 4–5 Lifelines for Parts 3 & 4',
    prompt: 'Parts 1 & 2 (Q1–Q20) = Mandatory Free-Points Goldmine',
    items: [
      { badge: 'Total Lifelines', value: '4–5 Errors', note: 'Save strictly for dense Parts 3–4', tone: 'gold' },
      { badge: 'Parts 1–2 Goal', value: '18–20 / 20', note: 'Near-perfect accuracy in first 20 mins', tone: 'sage' }
    ],
    itemCuePatterns: ['four or five lifelines', '18 to 20'],
    result: {
      label: 'Careless Slip Risk',
      value: 'Costly Early Loss',
      explanation: 'Missing one plural -s or basic spelling burns your margin early'
    },
    resultTone: 'terracotta',
    resultCuePattern: 'plural s'
  },
  {
    id: 'ep01-en-s09-understand-board',
    startSec: 224,
    kind: 'statement',
    eyebrow: 'STRATEGIC SHIFT',
    headline: 'See Q1–Q20 as a Designed Psychological Board',
    lines: [
      'Careless early mistakes make Band 8.0 mathematically near-impossible',
      'Treat the first 20 questions with maximum focus from Question 1',
      'Study how test makers engineer two distinct listening environments'
    ],
    lineCuePatterns: ['mathematically near impossible', 'life depends on it', 'psychological environment']
  },

  // ── 252..420s: Part 1 vs Part 2 Anatomy ───────────────────────────────────────
  {
    id: 'ep01-en-s10-part1-scenarios',
    startSec: 252,
    kind: 'diagram',
    eyebrow: 'BOARD ANATOMY · PART 1 (Q1–Q10)',
    headline: 'Everyday Transactional Two-Speaker Dialogue',
    nodes: [
      { step: '01', title: 'Two Environments', detail: 'Distinct psychological pressure in each part' },
      { step: '02', title: 'Part 1 (Q1–Q10)', detail: 'Everyday transactional two-speaker dialogue' },
      { step: '03', title: 'Mundane Admin', detail: 'Lost property call or apartment rental deposit' }
    ],
    revealCuePatterns: ['psychological pressures', 'two-speaker dialogue', 'commuter train']
  },
  {
    id: 'ep01-en-s11-part1-tasks',
    startSec: 280,
    kind: 'statement',
    eyebrow: 'PART 1 FORMAT & SURFACE FEEL',
    headline: 'Familiar Q&A Forms Hide a Deliberate Weapon',
    lines: [
      'Reserving a photography course → form, note, or table completion',
      'Feels like an easy question → answer → clarification exchange',
      'Hidden design: the second speaker is deployed as a weapon'
    ],
    lineCuePatterns: ['form completion', 'back and forth', 'second speaker as a weapon']
  },
  {
    id: 'ep01-en-s12-trojan-horse',
    startSec: 308,
    kind: 'diagram',
    eyebrow: 'PART 1 PSYCHOLOGICAL MECHANIC',
    headline: 'Speaker B: The Linguistic Trojan Horse',
    nodes: [
      { step: '01', title: 'Injects Doubt', detail: 'Challenges or qualifies Speaker A’s first claim' },
      { step: '02', title: 'Hesitation', detail: 'Pauses and reconsiders details mid-turn' },
      { step: '03', title: 'Contradiction', detail: 'Replaces initial info during live negotiation' }
    ],
    revealCuePatterns: ['trojan horse', 'hesitation', 'negotiating information']
  },
  {
    id: 'ep01-en-s13-part2-monologue',
    startSec: 336,
    kind: 'comparison',
    eyebrow: 'BOARD ANATOMY · PART 2 (Q11–Q20)',
    headline: 'Dialogue Pauses vs. Relentless Monologue',
    leftTitle: 'Part 1 · Dialogue',
    rightTitle: 'Part 2 · Monologue',
    rows: [
      { label: 'Delivery', left: 'Two speakers trading turns', right: 'Informational 1-speaker monologue' },
      { label: 'Pace', left: 'Natural reply pauses to catch up', right: 'Relentless forward momentum' }
    ],
    revealCuePatterns: ['one-speaker monologue', 'relentless momentum']
  },
  {
    id: 'ep01-en-s14-part2-maps-intro',
    startSec: 364,
    kind: 'statement',
    eyebrow: 'PART 2 SIGNATURE FORMAT',
    headline: 'Nonstop Tours + Map & Plan Labeling',
    lines: [
      'Settings: workplace induction or local arts festival tour',
      'No conversational back-and-forth — single voice flows nonstop',
      'Signature Part 2 challenge: Map or Plan Labeling'
    ],
    lineCuePatterns: ['workplace induction', 'keeps going', 'map or plan labeling']
  },
  {
    id: 'ep01-en-s15-gps-spatial-load',
    startSec: 392,
    kind: 'diagram',
    eyebrow: 'WHY MAPS TRIGGER PANIC',
    headline: 'Simultaneous Spatial Reasoning + Audio Decoding',
    nodes: [
      { step: '01', title: 'Deceptive GPS', detail: 'Directions test wrong turns and dead ends' },
      { step: '02', title: 'Spatial Load', detail: 'Decode spatial layout while parsing live speech' },
      { step: '03', title: 'Workflow Shift', detail: 'First, lock down the 2026 computer workflow' }
    ],
    revealCuePatterns: ['gps', 'spatial reasoning', 'fundamental shift']
  },

  // ── 420..616s: 2026 Computer-Delivered Workflow ───────────────────────────────
  {
    id: 'ep01-en-s16-paper-transfer-gone',
    startSec: 420,
    kind: 'comparison',
    eyebrow: '2026 COMPUTER-DELIVERED WORKFLOW',
    headline: 'The Old 10-Minute Transfer Safety Net',
    leftTitle: 'Legacy Paper Test',
    rightTitle: '2026 Computer Shift',
    rows: [
      { label: 'Transfer Time', left: '10 full minutes to copy pencil notes', right: 'Dictates a completely new exam rhythm' },
      { label: 'Safety Net', left: 'Extra window to fix rushed notes', right: 'Must adapt workflow to digital entry' }
    ],
    revealCuePatterns: ['computer delivered', '10 full minutes']
  },
  {
    id: 'ep01-en-s17-idp-hybrid-note',
    startSec: 448,
    kind: 'statement',
    eyebrow: '2026 REGIONAL CLARIFICATION',
    headline: 'Listening Remains Digital Even in Hybrid Test Modes',
    lines: [
      'Standard computer test eliminates the 10-minute transfer buffer',
      'IDP Thailand launches an Oct 2026 computer + paper-writing hybrid',
      'Hybrid mode affects Writing only — Listening has zero transfer time'
    ],
    lineCuePatterns: ['entirely gone', 'october 2026', 'hybrid approach']
  },
  {
    id: 'ep01-en-s18-golden-rule-2min',
    startSec: 476,
    kind: 'diagram',
    eyebrow: 'COMPUTER-DELIVERED GOLDEN RULE',
    headline: 'One Play · Live Typing · 2-Minute Final Check',
    nodes: [
      { step: '01', title: 'Plays Once', detail: 'Audio plays exactly once across all 40 items' },
      { step: '02', title: 'Type Live', detail: 'Enter answers directly on screen while listening' },
      { step: '03', title: '2-Min Check', detail: 'Only two fast minutes remain at the very end' }
    ],
    revealCuePatterns: ['plays exactly once', 'while you are listening', 'two very fast minutes']
  },
  {
    id: 'ep01-en-s19-multitasking-myth',
    startSec: 504,
    kind: 'statement',
    eyebrow: 'COGNITIVE SCIENCE REALITY',
    headline: 'Why Typing While Listening Creates Interference',
    lines: [
      'Human brains do not truly multitask two complex streams',
      'We rapidly switch attention between keyboard and voice',
      'Typing a tough word while speech continues creates massive interference'
    ],
    lineCuePatterns: ['multitasking is largely a myth', 'switch attention', 'interference']
  },
  {
    id: 'ep01-en-s20-passive-panic-trap',
    startSec: 532,
    kind: 'comparison',
    eyebrow: 'WORKING MEMORY STRESS TEST',
    headline: 'Passive Reaction vs. Engineered Cognitive Load',
    leftTitle: 'Passive Listener',
    rightTitle: 'Actual Exam Design',
    rows: [
      { label: 'Attention', left: 'Waits passively for audio to hand answers', right: 'Spikes split-attention cognitive load' },
      { label: 'Outcome', left: 'Falls 3 sentences behind and freezes', right: 'Deliberate stress test of working memory' }
    ],
    revealCuePatterns: ['split attention', 'reacting passively']
  },
  {
    id: 'ep01-en-s21-lower-load-before-play',
    startSec: 560,
    kind: 'diagram',
    eyebrow: 'HOW BAND 8.0+ SURVIVES',
    headline: 'Not Faster Typing — Lower Cognitive Load Upfront',
    nodes: [
      { step: '01', title: 'Stress Test', detail: 'Exam tests working memory under pressure' },
      { step: '02', title: 'Not Faster Typing', detail: 'Raw typing speed cannot beat split attention' },
      { step: '03', title: 'Not Magic Ears', detail: 'Accent perfection is not the core secret' }
    ],
    revealCuePatterns: ['working memory', 'tiking faster|typing faster', 'british or australian']
  },
  {
    id: 'ep01-en-s22-predict-future',
    startSec: 588,
    kind: 'statement',
    eyebrow: 'THE PREDICTIVE EDGE',
    headline: 'Predict the Shape, Grammar & Meaning Ahead of Time',
    lines: [
      'Lower cognitive load before audio starts by predicting the future',
      'When your brain knows what is coming, processing becomes effortless',
      'Anticipate grammar slot, word count, and meaning before speech starts'
    ],
    lineCuePatterns: ['predicting the future', 'analytical frameworks', 'open their mouth']
  },

  // ── 616..1036s: Framework 1 — 30-Second Predict-Before-Play ───────────────────
  {
    id: 'ep01-en-s23-30sec-silence',
    startSec: 616,
    kind: 'diagram',
    eyebrow: 'FRAMEWORK 1 · 30-SECOND PROTOCOL',
    headline: 'The Most Crucial 30 Seconds of Your Entire Exam',
    nodes: [
      { step: '01', title: 'Narrator Cue', detail: '"You now have some time to look at Q1–5"' },
      { step: '02', title: '25–30s Silence', detail: 'Dead air before each block begins' },
      { step: '03', title: 'Protocol Window', detail: 'Prime your screen before a single syllable plays' }
    ],
    revealCuePatterns: ['predict before play', 'questions 1-5', '25-30 seconds']
  },
  {
    id: 'ep01-en-s24-passive-vs-recon',
    startSec: 644,
    kind: 'comparison',
    eyebrow: '30-SECOND WINDOW · MINDSET GAP',
    headline: 'Movie Intermission vs. Tactical Reconnaissance',
    leftTitle: 'Band 6.0 · Intermission',
    rightTitle: 'Band 8.0+ · Reconnaissance',
    rows: [
      { label: 'Action', left: 'Stretches neck and stares at blank screen', right: 'Runs rapid 3-step tactical survey' },
      { label: 'Posture', left: 'Waits passively to be entertained by audio', right: 'Maps battlefield limits, grammar & anchors' }
    ],
    revealCuePatterns: ['band 6\\.0', 'reconnaissance mission']
  },
  {
    id: 'ep01-en-s25-step1-limits-rule',
    startSec: 672,
    kind: 'statement',
    eyebrow: '30-SECOND PREP · STEP 1 (ABSOLUTE LAW)',
    headline: 'Check Bold Word Limits Before Reading Anything Else',
    lines: [
      'Computer grading runs pure unfeeling exact-string matching',
      'Scan bold caps first: ONE WORD ONLY or NO MORE THAN TWO WORDS',
      'Lock that exact numeric ceiling into working memory'
    ],
    lineCuePatterns: ['word limits first', 'exact string matching', 'bold capitalized']
  },
  {
    id: 'ep01-en-s26-blue-jacket-trap',
    startSec: 700,
    kind: 'worked_example',
    eyebrow: 'STEP 1 IN ACTION · ZERO-MERCY WORD CAP',
    headline: 'How One Article ("A") Turns Correct Hearing Into Zero',
    prompt: 'Limit: STRICTLY TWO WORDS · Audio: "he wore a heavy blue jacket"',
    statement: 'Candidate hears perfectly and types "A blue jacket" into the box.',
    highlightWords: ['A blue jacket'],
    highlightCuePattern: 'a blue jacket',
    steps: [
      'Step 1: Lock the strict 2-word ceiling in short-term memory.',
      'Step 2: Typing "A blue jacket" counts as 3 words (includes "A").'
    ],
    stepCuePatterns: ['two words', 'three words'],
    answerReveal: 'Instant Zero — Drop Extra Articles to Fit Word Cap',
    answerCuePattern: 'instant zero'
  },
  {
    id: 'ep01-en-s27-instruction-test',
    startSec: 728,
    kind: 'statement',
    eyebrow: 'STANDARDIZED TESTING REALITY',
    headline: 'IELTS Tests Strict Parameter Compliance Under Pressure',
    lines: [
      'Perfect comprehension + perfect spelling still earns 0 if over limit',
      'Including one stray article ("a") fails the instruction check',
      'Strict parameters under pressure decide whether your mark counts'
    ],
    lineCuePatterns: ['word a', 'attention to detail', 'strict parameters']
  },
  {
    id: 'ep01-en-s28-step2-grammar-pred',
    startSec: 756,
    kind: 'worked_example',
    eyebrow: '30-SECOND PREP · STEP 2',
    headline: 'Use Surrounding Syntax to Predict Every Blank',
    prompt: 'Gap-fill prompt on screen: "Located near the _____."',
    statement: 'Inspect grammatical clues immediately before and after the empty box.',
    highlightWords: ['near the'],
    highlightCuePattern: 'located near',
    steps: [
      'Step 1: Definite article "the" forces a noun directly into the blank.',
      'Step 2: Let English syntax do the heavy lifting for your ears.'
    ],
    stepCuePatterns: ['grammatical clues', 'definite article'],
    answerReveal: 'Syntax Constrains the Blank Before Audio Even Begins',
    answerCuePattern: 'definite article'
  },
  {
    id: 'ep01-en-s29-singular-place-filter',
    startSec: 784,
    kind: 'diagram',
    eyebrow: 'STEP 2 · SEMANTIC NARROWING',
    headline: 'Combine Grammar + Context to Pinpoint the Exact Category',
    nodes: [
      { step: '01', title: 'Context Clue', detail: '"Located near" → physical place or landmark' },
      { step: '02', title: 'Number Clue', detail: 'No plural cue → likely singular countable noun' },
      { step: '03', title: 'Target Candidates', detail: 'Station · bridge · roundabout' }
    ],
    revealCuePatterns: ['physical place', 'singular, countable', 'roundabout']
  },
  {
    id: 'ep01-en-s30-search-filter-effect',
    startSec: 812,
    kind: 'statement',
    eyebrow: 'WHY PREDICTION WORKS',
    headline: 'Apply a Search Filter to Infinite English Vocabulary',
    lines: [
      '3 seconds of syntax analysis narrows infinite words to 1 category',
      'Primed neural pathways stop decoding every syllable equally',
      'Next check: table completion prompts with currency symbols'
    ],
    lineCuePatterns: ['three seconds', 'neural pathways', 'search engine']
  },
  {
    id: 'ep01-en-s31-currency-box-check',
    startSec: 840,
    kind: 'worked_example',
    eyebrow: 'STEP 2 · TABLE COMPLETION MICRO-TRAP',
    headline: 'Check Pre-Printed Currency Symbols Outside the Box',
    prompt: 'Table prompt on screen: "Cost per adult: £ [ _____ ]"',
    statement: 'Check visually whether £, $, or € is already printed to the left of the input box.',
    highlightWords: ['£'],
    highlightCuePattern: 'pound sign',
    steps: [
      'Step 1: "Cost" logically predicts a numeric value.',
      'Step 2: Verify whether currency symbol sits outside the typing box.'
    ],
    stepCuePatterns: ['has to be a number', 'already printed'],
    answerReveal: 'Visual Check Prevents a Costly Redundancy Trap',
    answerCuePattern: 'already printed'
  },
  {
    id: 'ep01-en-s32-digits-only-rule',
    startSec: 868,
    kind: 'comparison',
    eyebrow: 'MACHINE REDUNDANCY PENALTY',
    headline: 'Type Digits Only When £ Is Already Printed Outside',
    leftTitle: 'What Candidates Type',
    rightTitle: 'What Machine Reads',
    rows: [
      { label: 'Clean Digits', left: 'Types digits "45" only', right: 'Reads "£45" → Full Mark' },
      { label: 'Duplicate Unit', left: 'Types "£45" or "45 pounds" next to £', right: 'Flags redundant "££45" → Instant ZERO' }
    ],
    revealCuePatterns: ['only type the digits', 'pound symbol again']
  },
  {
    id: 'ep01-en-s33-visual-awareness-bridge',
    startSec: 896,
    kind: 'diagram',
    eyebrow: '30-SECOND RECON · THREE STEPS COMBINED',
    headline: 'Visual Awareness + Grammar + Anchor Keywords',
    nodes: [
      { step: '01', title: 'Word Limits', detail: 'Lock bold cap & printed currency symbols' },
      { step: '02', title: 'Grammar Slot', detail: 'Predict part of speech & semantic category' },
      { step: '03', title: 'Anchor Keywords', detail: 'Lock un-paraphraseable words to never get lost' }
    ],
    revealCuePatterns: ['visual awareness', 'grammar and semantic', 'anchor keywords']
  },
  {
    id: 'ep01-en-s34-step3-anchors-detail',
    startSec: 924,
    kind: 'diagram',
    eyebrow: '30-SECOND PREP · STEP 3',
    headline: 'What Makes an Un-Paraphraseable Anchor Keyword?',
    nodes: [
      { step: '01', title: 'Proper Names', detail: 'People, venues & street names stay verbatim' },
      { step: '02', title: 'Dates & Times', detail: 'Exact clock times such as 10:30 AM' },
      { step: '03', title: 'Room Numbers', detail: 'Room 42 or technical terms cannot be rephrased' }
    ],
    revealCuePatterns: ['proper names', '10\\.30', 'room 42']
  },
  {
    id: 'ep01-en-s35-lighthouse-fog',
    startSec: 952,
    kind: 'statement',
    eyebrow: 'WHY ANCHORS NEVER PARAPHRASE',
    headline: 'Anchors Are Lighthouses in the Audio Fog',
    lines: [
      'A speaker cannot paraphrase "Room 42" into "the 42nd chamber"',
      'If spelling Q3 distracts you and you fall behind — do not panic',
      'Stop typing, look at your next anchor, and listen for the lighthouse'
    ],
    lineCuePatterns: ['42nd chamber', 'lighthouses', 'question 3']
  },
  {
    id: 'ep01-en-s36-hard-reset-damage',
    startSec: 980,
    kind: 'comparison',
    eyebrow: 'DAMAGE ISOLATION',
    headline: 'One Missed Question Never Cascades Into Three',
    leftTitle: 'Panic Spiral',
    rightTitle: 'Lighthouse Reset',
    rows: [
      { label: 'When Lost', left: 'Keeps obsessing over missed Q3', right: 'Snaps back the instant "Room 42" hits' },
      { label: 'Damage', left: 'Loses 3–4 questions in a row', right: 'Hard reset isolates loss to 1 mark' }
    ],
    revealCuePatterns: ['room 42', 'isolates the damage']
  },
  {
    id: 'ep01-en-s37-prep-not-enough-yet',
    startSec: 1008,
    kind: 'statement',
    eyebrow: 'BRIDGE TO FRAMEWORK 2',
    headline: 'Even Perfect 30-Second Prep Faces One More Threat',
    lines: [
      'Emotional regulation + anchors protect your rhythm across blanks',
      'You hear your anchor, hear the predicted noun, and type it in',
      'Are you automatically safe? Not yet — distractors await'
    ],
    lineCuePatterns: ['emotional regulation', 'anchor word', 'exact noun']
  },

  // ── 1036..1372s: Framework 2 — Distractor & Self-Correction Immunity ──────────
  {
    id: 'ep01-en-s38-distractor-warfare',
    startSec: 1036,
    kind: 'statement',
    eyebrow: 'FRAMEWORK 2 · DISTRACTOR IMMUNITY',
    headline: 'Why Hearing the Right Word Type Still Isn’t Safe',
    lines: [
      'Hearing your predicted noun does not guarantee it is the final mark',
      'Enter Framework 2: Distractor & Self-Correction Immunity',
      'Test writers wage psychological warfare against human cognitive biases'
    ],
    lineCuePatterns: ['not necessarily', 'self-correction immunity', 'cognitive biases']
  },
  {
    id: 'ep01-en-s39-anchoring-bias-loop',
    startSec: 1064,
    kind: 'diagram',
    eyebrow: 'HOW ANCHORING BIAS TRAPS YOU',
    headline: 'Why Stressed Working Memory Grabs the First Bait',
    nodes: [
      { step: '01', title: 'Anchoring Bias', detail: 'Over-relying on the very first info offered' },
      { step: '02', title: 'Close the Loop', detail: 'Stressed memory craves instant cognitive relief' },
      { step: '03', title: 'Plausible Bait', detail: 'Grammatically right wrong answer dangles upfront' }
    ],
    revealCuePatterns: ['anchoring bias', 'close the loop', 'plausible']
  },
  {
    id: 'ep01-en-s40-four-traps-preview',
    startSec: 1094,
    kind: 'diagram',
    eyebrow: 'FOUR DISTRACTOR BLUEPRINTS',
    headline: 'Recognize All Four Patterns to Build Immunity',
    nodes: [
      { step: '01', title: 'Bait & Yank', detail: 'Brain grabs bait right before rod yanks back' },
      { step: '02', title: 'Four Patterns', detail: 'Recognizing blueprints is the path to immunity' },
      { step: '03', title: 'Trap #1 First', detail: 'Self-correction — the most destructive trap' }
    ],
    revealCuePatterns: ['fishing rod', 'build immunity', 'self-correction']
  },
  {
    id: 'ep01-en-s41-trap1-self-correction',
    startSec: 1120,
    kind: 'worked_example',
    eyebrow: 'TRAP 1 OF 4 · SELF-CORRECTION',
    headline: 'Single Speaker Revises Mid-Sentence',
    prompt: 'Audio: "Schedule the final meeting for Tuesday. Oh wait, dentist — Thursday instead."',
    statement: 'Extremely common in Part 1: speaker gives one answer then reverses next breath.',
    highlightWords: ['Oh wait', 'Thursday'],
    highlightCuePattern: 'oh wait',
    steps: [
      'Step 1: Confident first bait lands ("Tuesday").',
      'Step 2: Immediate self-pivot ("Oh wait... make it Thursday instead").'
    ],
    stepCuePatterns: ['tuesday', 'thursday instead'],
    answerReveal: 'Confirmed Meeting Day: Thursday',
    answerCuePattern: 'thursday instead'
  },
  {
    id: 'ep01-en-s42-typing-masks-pivot',
    startSec: 1148,
    kind: 'statement',
    eyebrow: 'NEUROLOGICAL COST OF EARLY TYPING',
    headline: 'Typing the Wrong Answer Blocks Hearing the Real One',
    lines: [
      'Panicked brain hears "Tuesday" and floods with premature relief',
      'Looking down to type T-U-E-S-D-A-Y shuts down auditory tracking',
      'You score zero because typing masked "oh wait, Thursday"'
    ],
    lineCuePatterns: ['floods with relief', 't-u-e-s-d-a-y', 'score a zero']
  },
  {
    id: 'ep01-en-s43-trap2-disagreement',
    startSec: 1174,
    kind: 'worked_example',
    eyebrow: 'TRAP 2 OF 4 · SPEAKER DISAGREEMENT',
    headline: 'Speaker B Vetoes Speaker A’s Initial Suggestion',
    prompt: 'Form asks: "Departure time: _____"',
    statement: 'Speaker A proposes 8:30; Speaker B shoots it down immediately.',
    highlightWords: ['too early', '10.15'],
    highlightCuePattern: 'too early',
    steps: [
      'Step 1: Speaker A suggests booking the 8:30 morning coach.',
      'Step 2: Speaker B vetoes ("too early for kids") → 10:15 bus wins.'
    ],
    stepCuePatterns: ['8\\.30', '10\\.15'],
    answerReveal: 'Wait for Consensus → Confirmed Departure: 10:15',
    answerCuePattern: '10\\.15'
  },
  {
    id: 'ep01-en-s44-trap3-past-current',
    startSec: 1204,
    kind: 'comparison',
    eyebrow: 'TRAP 3 OF 4 · PAST VS. CURRENT',
    headline: 'Listen Closely for Timeline & Tense Markers',
    leftTitle: 'Historical Distractor',
    rightTitle: 'Current Closing Time',
    rows: [
      { label: 'Consensus Rule', left: 'Wait for both parties to agree', right: 'Trap #3 plays with verb timelines' },
      { label: 'Library Audio', left: '"Originally stayed open until 9 PM"', right: '"Since January we close at 7:30"' }
    ],
    revealCuePatterns: ['both parties', '730|7:30']
  },
  {
    id: 'ep01-en-s45-historical-vs-condition',
    startSec: 1234,
    kind: 'comparison',
    eyebrow: 'TRAPS 3 & 4 · TIMELINES & FINE PRINT',
    headline: 'Historical Bait vs. Bureaucratic Condition Traps',
    leftTitle: 'Trap 3 · Past Habit',
    rightTitle: 'Trap 4 · Fine Print',
    rows: [
      { label: 'Danger', left: '9 PM is tied to closing, yet outdated', right: 'Reads like contract fine print' },
      { label: 'Audio Bait', left: 'Prompt asks CURRENT closing time', right: 'Emphasizes standard £45 monthly fee' }
    ],
    revealCuePatterns: ['historical distractor', 'fine print']
  },
  {
    id: 'ep01-en-s46-condition-exception-fix',
    startSec: 1260,
    kind: 'statement',
    eyebrow: 'TRAP 4 RESOLVED · ALL FOUR BLUEPRINTS',
    headline: 'Bypass Standard Bait Until the Conditional Clause Resolves',
    lines: [
      'If prompt asks for Student Rate, ignore the emphasized £45',
      'Four traps mapped: Self-Correction · Disagreement · Past · Condition',
      'Now unlock the single overarching tactical defense against all four'
    ],
    lineCuePatterns: ['student rate', 'self correction', 'overarching']
  },
  {
    id: 'ep01-en-s47-golden-rule-backspace',
    startSec: 1288,
    kind: 'diagram',
    eyebrow: 'DISTRACTOR IMMUNITY GOLDEN RULE',
    headline: 'Never Stop Listening — Keep Backspace Ready',
    nodes: [
      { step: '01', title: 'Stay Alert', detail: 'Never stop listening the instant a candidate word lands' },
      { step: '02', title: 'Hover Backspace', detail: 'Keep finger ready to wipe invalidated bait cleanly' },
      { step: '03', title: 'Track Hinges', detail: 'Pivot words swing sentence meaning in reverse' }
    ],
    revealCuePatterns: ['never stop listening', 'backspace', 'pivot words']
  },
  {
    id: 'ep01-en-s48-pivot-alarm-list',
    startSec: 1316,
    kind: 'diagram',
    eyebrow: 'PIVOT ALARM VOCABULARY',
    headline: 'Treat Every Pivot Word as a Blaring Alarm Bell',
    nodes: [
      { step: '01', title: 'Timeline Hinges', detail: 'originally · used to · now' },
      { step: '02', title: 'Contrast Hinges', detail: 'however · instead · unfortunately' },
      { step: '03', title: 'Alarm Mindset', detail: 'Treat every first answer as an unconfirmed draft' }
    ],
    revealCuePatterns: ['originally', 'however', 'alarm bell']
  },
  {
    id: 'ep01-en-s49-period-end-bridge',
    startSec: 1344,
    kind: 'statement',
    eyebrow: 'EXTREME SKEPTICISM → LINGUISTICS',
    headline: 'Wait Until the Period — Then Watch Out for Your Ears',
    lines: [
      'Do not trust any answer until the sentence completely finishes',
      'Next shift: physical limitations of the human auditory system',
      'Even after dodging every trap, one hidden sound still trips candidates'
    ],
    lineCuePatterns: ['period at the end', 'human ear', 'great section']
  },

  // ── 1372..1652s: Thai L1 Pitfall — Plural -s & Grammar Safety Net ─────────────
  {
    id: 'ep01-en-s50-l1-pitfalls-intro',
    startSec: 1372,
    kind: 'hero',
    eyebrow: 'LINGUISTICS · HIGH-FREQUENCY L1 PITFALLS',
    headline: 'Microscopic Sounds That Defeat Perfect Strategy',
    badge: 'L1 Auditory Wiring',
    subline: 'Your native language (L1) wires your brain to hear certain frequencies and ignore others.',
    metrics: [
      { label: 'PERFECT PREP', value: 'Still Wrong', note: 'Knows word & dodges pivot, yet scores 0' },
      { label: 'ROOT CAUSE', value: 'L1 Wiring', note: 'First language tunes automatic hearing' },
      { label: 'BLIND SPOT', value: 'Hidden Sounds', note: 'Microscopic endings go unheard' }
    ],
    revealCuePatterns: ['still get it wrong', 'l1 refers', 'first language']
  },
  {
    id: 'ep01-en-s51-thai-plural-s',
    startSec: 1400,
    kind: 'hero',
    eyebrow: 'THAI L1 MASSIVE BLIND SPOT',
    headline: 'The Single Letter Costing Thai Candidates Band 8.0',
    badge: 'Plural -s Trap',
    subline: 'For Thai speakers in Listening Parts 1–2, one single letter is the #1 point of failure.',
    metrics: [
      { label: 'THAI L1 FOCUS', value: 'Single Letter', note: 'Biggest Band 8.0 barrier in Parts 1–2' },
      { label: 'CULPRIT', value: 'Plural -s', note: 'Clear hissing sound to native ears' },
      { label: 'QUESTION', value: 'Why Invisible?', note: 'Rooted deep in Thai phonotactics' }
    ],
    revealCuePatterns: ['thai speakers', 'band 8.0', 'plural s']
  },
  {
    id: 'ep01-en-s52-thai-phonotactics-1',
    startSec: 1430,
    kind: 'comparison',
    eyebrow: 'PHONOTACTICS BREAKDOWN',
    headline: 'English Suffix Plurals vs. Thai Quantity Markers',
    leftTitle: 'English Pluralization',
    rightTitle: 'Thai Pluralization',
    rows: [
      { label: 'Mechanism', left: 'Attaches fricative /s/ or /z/ to noun root', right: 'Noun root never changes ending' },
      { label: 'Example', left: 'cats · dogs signal plural at word tail', right: 'Uses separate quantity/context words' }
    ],
    revealCuePatterns: ['phonotactics', 'pluralization']
  },
  {
    id: 'ep01-en-s53-unreleased-stops',
    startSec: 1458,
    kind: 'diagram',
    eyebrow: 'PHONOTACTICS · FINAL CONSONANTS',
    headline: 'Unreleased Stops vs. Continuous English Fricatives',
    nodes: [
      { step: '01', title: 'No Structural -s', detail: 'Final plural -s does not exist in everyday Thai' },
      { step: '02', title: 'Thai Final Stops', detail: 'Unreleased stops abruptly cut off airflow' },
      { step: '03', title: 'English Fricatives', detail: '/s/ and /z/ require soft continuous airflow' }
    ],
    revealCuePatterns: ['linguistic framework', 'unreleased stops', 'abruptly cut off']
  },
  {
    id: 'ep01-en-s54-categorical-perception',
    startSec: 1484,
    kind: 'statement',
    eyebrow: 'NEUROLOGICAL FILTER',
    headline: 'Categorical Perception Discards Soft -s as Noise',
    lines: [
      'Auditory cortex classifies soft final /s/ or /z/ as background noise',
      'Known in linguistics as Categorical Perception',
      'Even crystal-clear audio like "two photographs" sounds singular'
    ],
    lineCuePatterns: ['background noise', 'categorical perception', 'application']
  },
  {
    id: 'ep01-en-s55-two-photographs',
    startSec: 1512,
    kind: 'worked_example',
    eyebrow: 'REAL EXAM CONSEQUENCE',
    headline: 'How "Two Photographs" Turns Into an Instant Zero',
    prompt: 'Audio clearly says: "For this application, we require two photographs."',
    statement: 'Under exam speed, the brain perceives singular "photograph" and drops the -s.',
    highlightWords: ['two photographs', 'photograph'],
    highlightCuePattern: 'two photographs',
    steps: [
      'Step 1: Brain filters the soft final /s/ and types "photograph".',
      'Step 2: Machine exact-match gives 0 credit — zero partial points.'
    ],
    stepCuePatterns: ['singular word photograph', 'instant zero'],
    answerReveal: 'Missing Final -s Is Always a Fatal Zero on IELTS',
    answerCuePattern: 'partial credit'
  },
  {
    id: 'ep01-en-s56-logical-safety-net',
    startSec: 1540,
    kind: 'statement',
    eyebrow: 'HACKING THE NEUROLOGICAL BLIND SPOT',
    headline: 'Use 30-Second Grammar Prediction as a Safety Net',
    lines: [
      'If your ears cannot reliably catch soft -s under stress, use logic',
      'Bring 30-second grammar prediction full circle as a safety net',
      'Let syntax save you when auditory input fails'
    ],
    lineCuePatterns: ['grammar prediction', 'logical safety net', 'ears might betray']
  },
  {
    id: 'ep01-en-s57-available-for-syntax',
    startSec: 1568,
    kind: 'worked_example',
    eyebrow: 'SYNTAX OVERRIDE IN PRACTICE',
    headline: 'Zero Article Before Blank Rules Out Singular Nouns',
    prompt: 'ONE WORD ONLY · "Available for _____."',
    statement: 'There is no "a" or "an" before the blank — singular countable "car" breaks grammar.',
    highlightWords: ['no article', 'cars'],
    highlightCuePattern: 'no article',
    steps: [
      'Step 1: Cannot say "available for car" — must be "a car" or "cars".',
      'Step 2: Logic demands either a plural noun or an uncountable noun.'
    ],
    stepCuePatterns: ['available for car', 'plural noun'],
    answerReveal: 'Grammar Forces Plural Before Audio Even Plays',
    answerCuePattern: 'uncountable noun'
  },
  {
    id: 'ep01-en-s58-override-hearing-cars',
    startSec: 1596,
    kind: 'worked_example',
    eyebrow: 'OVERRIDE YOUR EARS WITH SYNTAX',
    headline: 'When Ears Hear "Car", Logic Types "C-A-R-S"',
    prompt: 'Audio plays "cars" → L1 ear hears "car" → Syntax overrides',
    statement: 'Retroactively edit your auditory input using strict English grammar rules.',
    highlightWords: ['C-A-R-S'],
    highlightCuePattern: 'c-a-r-s',
    steps: [
      'Step 1: Brain flags conflict: "I heard car, yet grammar requires plural."',
      'Step 2: Trust syntax override and confidently type C-A-R-S.'
    ],
    stepCuePatterns: ['override your auditory', 'c-a-r-s'],
    answerReveal: 'Syntax Overrides Hearing Under Pressure',
    answerCuePattern: 'override your auditory'
  },
  {
    id: 'ep01-en-s59-quantifier-guarantee',
    startSec: 1624,
    kind: 'statement',
    eyebrow: 'ABSOLUTE GRAMMATICAL GUARANTEE',
    headline: '"Includes Two ___" Puts the -s In Automatically',
    lines: [
      'Retroactively edit auditory input based on exact syntax',
      'Quantifier prompts like "Includes two ___" guarantee a plural noun',
      'Zero ear-straining needed — removes blind-spot anxiety'
    ],
    lineCuePatterns: ['includes two', 'grammatical guarantee', 'puts it there']
  },

  // ── 1652..1932s: Dictation, Letters, -teen vs -ty & Date Minimalism ───────────
  {
    id: 'ep01-en-s60-dictation-chaos',
    startSec: 1652,
    kind: 'statement',
    eyebrow: 'DICTATION & SPELLING TRAPS',
    headline: 'Why Names, Postcodes & Phone Numbers Become Disaster Zones',
    lines: [
      'Basic dictation turns treacherous under single-play pressure',
      'English spelling mixes chaotic French, Latin & Germanic roots',
      'Stylized dictation conventions catch unprepared candidates off guard'
    ],
    lineCuePatterns: ['disaster zone', 'stylized', 'french, latin']
  },
  {
    id: 'ep01-en-s61-double-and-oh',
    startSec: 1680,
    kind: 'diagram',
    eyebrow: 'IELTS DICTATION CONVENTIONS',
    headline: 'Expect Multi-Syllable Names, "Double L" & "O" for Zero',
    nodes: [
      { step: '01', title: 'No Easy "Smith"', detail: 'Expect long multi-syllabic foreign surnames' },
      { step: '02', title: '"Double" Phrasing', detail: 'Speakers say "double L" or "double R", not L-L' },
      { step: '03', title: '"O" = Zero (0)', detail: 'Letter O routinely spoken for digit 0 in codes' }
    ],
    revealCuePatterns: ['smith', 'double l', 'zero']
  },
  {
    id: 'ep01-en-s62-confusable-letters',
    startSec: 1708,
    kind: 'diagram',
    eyebrow: 'HIGH-PRESSURE ALPHABET TRAPS',
    headline: 'Confusable Spoken Letters & Regional Accent Shifts',
    nodes: [
      { step: '01', title: 'Letter Pairs', detail: 'G vs J · E vs I · A vs E under one-play stress' },
      { step: '02', title: 'UK / AU / NZ R', detail: 'Soft R can sound like a drawn-out "ah"' },
      { step: '03', title: 'V vs W Blur', detail: 'Native L1s often blend V and W phonemes' }
    ],
    revealCuePatterns: ['g and j', 'drawn-out', 'v and w']
  },
  {
    id: 'ep01-en-s63-teen-vs-ty-intro',
    startSec: 1738,
    kind: 'statement',
    eyebrow: 'CLASSIC NUMBER TRAP',
    headline: 'The -teen (13–19) vs. -ty (30–90) Stress Trap',
    lines: [
      'Pairs like 13/30, 14/40, 15/50 ruin otherwise perfect scores',
      'In rapid native speech, consonants sound virtually identical',
      'Separate them by listening for syllable stress + vowel length'
    ],
    lineCuePatterns: ['13 and 30', '15 and 50', 'talking quickly']
  },
  {
    id: 'ep01-en-s64-teen-stress-tail',
    startSec: 1768,
    kind: 'comparison',
    eyebrow: 'PHONETIC RHYTHM DECODER · PART 1',
    headline: 'Track Where Vocal Weight & Vowel Length Fall',
    leftTitle: 'How to Spot It',
    rightTitle: '-teen Numbers (13–19)',
    rows: [
      { label: 'Signal', left: 'Vocal weight (stress) + vowel duration', right: 'Stress lands on SECOND syllable' },
      { label: 'Sound', left: 'Listen to energy curve, not letters', right: 'Long extended /iː/ tail ("fif-TEEN")' }
    ],
    revealCuePatterns: ['vocal weight', 'second syllable']
  },
  {
    id: 'ep01-en-s65-ty-stress-front',
    startSec: 1798,
    kind: 'comparison',
    eyebrow: 'PHONETIC RHYTHM DECODER · PART 2',
    headline: '-teen Rises on the Tail vs. -ty Drops From the Front',
    leftTitle: '-teen (15 · 13)',
    rightTitle: '-ty (50 · 30)',
    rows: [
      { label: 'Energy', left: 'Emphasis rises into the long tail', right: 'Front-loaded on FIRST syllable' },
      { label: 'Ending', left: 'Extended /iː/ ("fif-TEEN")', right: 'Short abrupt /ɪ/ drop-off ("FIF-ty")' }
    ],
    revealCuePatterns: ['emphasis is on the tail', 'first syllable']
  },
  {
    id: 'ep01-en-s66-musicality-and-dates',
    startSec: 1824,
    kind: 'statement',
    eyebrow: 'WORD MUSICALITY → DATE FORMATTING',
    headline: 'Hear the Rhythm — Then Solve Date-Format Anxiety',
    lines: [
      '15 vs 50 is pure musical rhythm, not consonant straining',
      'Next anxiety: audio says "the 14th of July" — what do you type?',
      '14 July, July 14, or 14th of July? Check machine flexibility next'
    ],
    lineCuePatterns: ['musicality', '14th of july', '14 july']
  },
  {
    id: 'ep01-en-s67-date-flexibility',
    startSec: 1850,
    kind: 'comparison',
    eyebrow: 'DATE CONVENTION FLEXIBILITY',
    headline: 'Standard Conventions Pass — Until Word Limits Strike',
    leftTitle: 'Accepted Styles',
    rightTitle: 'Hidden Danger',
    rows: [
      { label: 'UK / US / AU', left: '14 July · July 14 · 14th July accepted', right: 'Flexibility hides a word-limit trap' },
      { label: 'Word Cap', left: 'ONE WORD AND/OR A NUMBER', right: 'Adding "of" breaks the 1-word ceiling!' }
    ],
    revealCuePatterns: ['british, us and australian', 'word limit']
  },
  {
    id: 'ep01-en-s68-date-minimalism',
    startSec: 1880,
    kind: 'math_board',
    eyebrow: 'BULLETPROOF DATE MINIMALISM',
    headline: 'Why "14 July" Beats "14th of July" Every Time',
    prompt: 'Limit: ONE WORD AND/OR A NUMBER',
    items: [
      { badge: 'Risky Phrase', value: '14th of July', note: '1 number + 2 words ("of" = FAIL)', tone: 'terracotta' },
      { badge: 'Bulletproof', value: '14 July', note: '1 number + 1 word · fewest keystrokes', tone: 'sage' }
    ],
    itemCuePatterns: ['14th of july', '14 july'],
    result: {
      label: 'Pro Strategy',
      value: 'Absolute Minimalism',
      explanation: 'Minimizes typo risk and passes every standard word-limit rule'
    },
    resultTone: 'sage',
    resultCuePattern: 'minimalism'
  },
  {
    id: 'ep01-en-s69-minimalist-bridge',
    startSec: 1906,
    kind: 'statement',
    eyebrow: 'BRIDGE TO WORKED MAKEOVERS',
    headline: 'Keep It Minimalist — Now Test Every Rule Live',
    lines: [
      'Fewer keystrokes cut spelling mistakes across all 40 blanks',
      'Theory locked: 30s prep, distractors, grammar safety net & dictation',
      'Time to move into forensic worked makeovers'
    ],
    lineCuePatterns: ['spelling error', 'minimalist', 'deep theory']
  },

  // ── 1936..2156s: Makeover 1 — Kayak Rental ────────────────────────────────────
  {
    id: 'ep01-en-s70a-makeover-method',
    startSec: 1936,
    kind: 'statement',
    eyebrow: 'FROM THEORY TO PRACTICE',
    headline: 'Forensic Cognitive Replay: Band 6.0 vs. Band 8.5',
    lines: [
      'Slow down time across the exact same 10 seconds of audio',
      'Compare passive reaction against active predictive listening',
      'Watch how tiny habits decide the entire score'
    ],
    lineCuePatterns: ['worked makeovers', 'forensic', 'band 6.0']
  },
  {
    id: 'ep01-en-s70b-kayak-preview',
    startSec: 1962,
    kind: 'statement',
    eyebrow: 'WORKED MAKEOVER 1 · PART 1 FORM COMPLETION',
    headline: 'Active Predictive Listening on a Kayak Rental Task',
    lines: [
      'Passive listening lets the audio wash right over you',
      'Active predictive listening locks limits & grammar first',
      'Scenario: Part 1 Kayak Rental bulleted equipment list'
    ],
    lineCuePatterns: ['passive listening', 'makeover one', 'kayak rental']
  },
  {
    id: 'ep01-en-s71-kayak-setup',
    startSec: 1986,
    kind: 'worked_example',
    eyebrow: 'MAKEOVER 1 · KAYAK RENTAL AUDIO',
    headline: 'Screen Prompt & Exact Spoken Audio Track',
    prompt: 'ONE WORD ONLY · "Equipment included: life jacket and _____."',
    statement: '"Every kayak comes with a fitted life jacket... We used to lend waterproof cameras too, though too many got lost, so now we include a pair of paddles."',
    highlightWords: ['life jacket', 'used to lend'],
    highlightCuePattern: 'life jacket',
    steps: [
      'Step 1: Anchor "life jacket" signals answer zone is starting.',
      'Step 2: Wait past "used to lend cameras" until "so now... paddles".'
    ],
    stepCuePatterns: ['life jacket', 'pair of paddles'],
    answerReveal: 'Now Watch Band 6.0 vs. Band 8.5 Handle This Audio',
    answerCuePattern: 'pair of paddles'
  },
  {
    id: 'ep01-en-s72-kayak-band6-fail1',
    startSec: 2015,
    kind: 'statement',
    eyebrow: 'MAKEOVER 1 · BAND 6.0 FAILURE PATH A',
    headline: 'Anchoring Bias Grabs "Cameras" Immediately',
    lines: [
      'Hears anchor "life jacket" and leans in for the very next noun',
      'Latches onto "cameras" and furiously types C-A-M-E-R-A-S',
      'Sighs in relief and tunes out the rest of the sentence'
    ],
    lineCuePatterns: ['anchor word', 'anchoring bias', 'c-a-m-e-r-a-s']
  },
  {
    id: 'ep01-en-s73-kayak-band6-fail2',
    startSec: 2042,
    kind: 'comparison',
    eyebrow: 'MAKEOVER 1 · BAND 6.0 FAILURE PATH B',
    headline: 'Dodging the Distractor Only to Lose on Plural -s',
    leftTitle: 'What Goes Right',
    rightTitle: 'Double Failure Trap',
    rows: [
      { label: 'Distractor', left: 'Spots past-vs-current bait ("cameras")', right: 'L1 filter drops soft final -s on "paddles"' },
      { label: 'Outcome', left: 'Waits for "a pair of paddles"', right: 'Types singular "paddle" → Instant ZERO' }
    ],
    revealCuePatterns: ['past versus current', 'double failure']
  },
  {
    id: 'ep01-en-s74-kayak-band85-pivots',
    startSec: 2072,
    kind: 'worked_example',
    eyebrow: 'MAKEOVER 1 · BAND 8.5 EXECUTION (PART 1)',
    headline: '30-Second Prep + "Used To" Pivot Alarm',
    prompt: '30s Prep locked: Noun slot · ONE WORD ONLY',
    statement: 'Hearing "used to lend out waterproof cameras" triggers an instant historical-bait alarm.',
    highlightWords: ['used to'],
    highlightCuePattern: 'used to',
    steps: [
      'Step 1: Locked noun prediction + 1-word limit during 30s prep.',
      'Step 2: "used to" flags cameras as past-vs-current bait.'
    ],
    stepCuePatterns: ['one word limit', 'past versus current'],
    answerReveal: 'Historical Bait Flagged — Stay Calm & Keep Listening',
    answerCuePattern: 'deployed'
  },
  {
    id: 'ep01-en-s75-kayak-band85-win',
    startSec: 2102,
    kind: 'worked_example',
    eyebrow: 'MAKEOVER 1 · BAND 8.5 EXECUTION (PART 2)',
    headline: '"So Now" Pivot + "A Pair Of" Plural Lock',
    prompt: 'Audio: "...so now we just include a pair of paddles."',
    statement: 'Secondary pivot "so now" + quantifier "a pair of" guarantee a plural noun.',
    highlightWords: ['so now', 'a pair of'],
    highlightCuePattern: 'so now',
    steps: [
      'Step 1: Reject bait → "so now" signals true current inclusion.',
      'Step 2: "a pair of" grammatically guarantees plural even if /z/ is soft.'
    ],
    stepCuePatterns: ['secondary pivot', 'a pair of'],
    answerReveal: 'Flawless 1-Word Entry: paddles',
    answerCuePattern: 'paddles with an s'
  },

  // ── 2132..2408s: Makeover 2 — Part 2 Map Labeling ─────────────────────────────
  {
    id: 'ep01-en-s76-map-intro',
    startSec: 2132,
    kind: 'statement',
    eyebrow: 'WORKED MAKEOVER 2 · PART 2 MAP LABELING',
    headline: 'Surviving Deceptive GPS Directions With Spatial Tracking',
    lines: [
      'Maps trigger panic because audio mixes wrong turns & dead ends',
      'Band 8.5 stops treating maps as pure listening',
      'Uses a strict 4-step visual-spatial tracking system instead'
    ],
    lineCuePatterns: ['map labeling', 'dead ends', 'band 8.5']
  },
  {
    id: 'ep01-en-s77-map-step1-anchor',
    startSec: 2162,
    kind: 'diagram',
    eyebrow: 'MAP SYSTEM · STEP 1 (30-SECOND PREP)',
    headline: 'Anchor Your Starting Point & Compass Rose First',
    nodes: [
      { step: '01', title: 'Find Start Point', detail: 'Spot "You are here" star or Main Entrance gate' },
      { step: '02', title: 'Check Compass', detail: 'Lock North, South, East, West orientation early' }
    ],
    revealCuePatterns: ['anchor point', 'compass rose']
  },
  {
    id: 'ep01-en-s78-map-step2-landmarks',
    startSec: 2188,
    kind: 'statement',
    eyebrow: 'MAP SYSTEM · STEP 2',
    headline: 'Scan Printed Landmarks Before Blank Boxes A/B/C',
    lines: [
      'Ignore empty boxes A, B, and C during your first visual sweep',
      'Read printed landmarks: Ticket Office, Duck Pond, Main Road',
      'Build a mental terrain model before the audio begins'
    ],
    lineCuePatterns: ['labeled landmarks', 'ticket office', 'mental model']
  },
  {
    id: 'ep01-en-s79-map-step3-cursor',
    startSec: 2212,
    kind: 'comparison',
    eyebrow: 'MAP SYSTEM · STEP 3',
    headline: 'Trace Live With Your Cursor — Your Physical Footprint',
    leftTitle: 'Common Worry',
    rightTitle: 'Actual Benefit',
    rows: [
      { label: 'Focus', left: 'Fears mouse movement will distract eyes', right: 'Ties physical hand motion to live speech' },
      { label: 'Control', left: 'Eyes dart randomly across map in panic', right: 'Prevents random eye-darting across screen' }
    ],
    revealCuePatterns: ['computer cursor', 'darting randomly']
  },
  {
    id: 'ep01-en-s80-map-step4-vocab',
    startSec: 2240,
    kind: 'diagram',
    eyebrow: 'MAP SYSTEM · STEP 4',
    headline: 'Physical Footprint + High-Frequency Spatial Vocabulary',
    nodes: [
      { step: '01', title: 'Position Words', detail: 'adjacent to · directly opposite · overlooking' },
      { step: '02', title: 'Movement Words', detail: 'branch off · cross over the bridge · first turning' }
    ],
    revealCuePatterns: ['adjacent to', 'branch off']
  },
  {
    id: 'ep01-en-s81-park-map-terrain',
    startSec: 2268,
    kind: 'diagram',
    eyebrow: 'MAKEOVER 2 · PARK MAP TERRAIN',
    headline: 'Mental Map Before Clicking Any Letter Box',
    nodes: [
      { step: '01', title: 'South Entrance', detail: 'Walk straight North past Ticket Office on left' },
      { step: '02', title: 'Duck Pond Fork', detail: 'West (left) → Box B  |  East (right) → Box D' },
      { step: '03', title: 'North Edge', detail: 'Box C sits across water on the far north shore' }
    ],
    revealCuePatterns: ['south edge', 'box labeled b', 'box labeled c']
  },
  {
    id: 'ep01-en-s82-park-audio-track',
    startSec: 2296,
    kind: 'worked_example',
    eyebrow: 'MAKEOVER 2 · LIVE AUDIO TRACK',
    headline: 'Follow Every Turn Through the Negation Pivot',
    prompt: 'Target: New Picnic Pavilion overlooking the water',
    statement: '"Walk straight past ticket booth to duck pond. Don’t take Western track (staff only). Instead, circle far side of pond."',
    highlightWords: ["Don't take", 'Instead'],
    highlightCuePattern: 'western track',
    steps: [
      'Step 1: Walk North past ticket booth to the duck pond.',
      'Step 2: Catch "Don’t take Western track" → pivot "Instead, far side".'
    ],
    stepCuePatterns: ['ticket booth', 'picnic pavilion'],
    answerReveal: 'Now Compare Band 6.0 vs. Band 8.5 Execution',
    answerCuePattern: 'band 6\\.0'
  },
  {
    id: 'ep01-en-s83-park-band6-fail',
    startSec: 2324,
    kind: 'comparison',
    eyebrow: 'MAKEOVER 2 · BAND 6.0 VS. CURSOR TRACKING',
    headline: 'Hearing "Western" Without Negation Triggers Wrong Click B',
    leftTitle: 'Band 6.0 Panic',
    rightTitle: 'Band 8.5 Cursor',
    rows: [
      { label: 'Reaction', left: 'Hears "Western" → clicks Box B instantly', right: 'Traces line North from South Entrance' },
      { label: 'Result', left: 'Overwhelmed by speed → freezes completely', right: 'Cursor passes Ticket Booth to Pond edge' }
    ],
    revealCuePatterns: ['click it', 'south at the entrance']
  },
  {
    id: 'ep01-en-s84-park-band85-negation',
    startSec: 2354,
    kind: 'worked_example',
    eyebrow: 'MAKEOVER 2 · SPOTTING THE NEGATIVE TRAP',
    headline: 'Catch "Don’t" → Reject Box B → Hold Cursor on Pond',
    prompt: 'Audio: "Don’t take the Western track... Instead..."',
    statement: 'The GPS tried routing into a staff-only dead end — active listening spots the lie.',
    highlightWords: ["Don't", 'Instead'],
    highlightCuePattern: 'don\'t',
    steps: [
      'Step 1: Catch vital negation "don’t" right before "Western track".',
      'Step 2: Immediately reject Box B and catch pivot "Instead".'
    ],
    stepCuePatterns: ['western track', 'reject box b'],
    answerReveal: 'Box B Eliminated — Ready for Pivot "Instead"',
    answerCuePattern: 'instead'
  },
  {
    id: 'ep01-en-s85-park-band85-boxc',
    startSec: 2384,
    kind: 'worked_example',
    eyebrow: 'MAKEOVER 2 · FINAL SPATIAL DEDUCTION',
    headline: 'South Entry → "Far Side of Pond" = North Edge',
    prompt: 'Audio: "Circle around the far side of the pond... Picnic Pavilion."',
    statement: 'Pure sequential spatial logic locks the final answer cleanly.',
    highlightWords: ['far side', 'North Edge'],
    highlightCuePattern: 'far side',
    steps: [
      'Step 1: Entered from South → far side of pond must be North Edge.',
      'Step 2: Cursor hovers right over Box C as Picnic Pavilion confirms.'
    ],
    stepCuePatterns: ['north edge', 'picnic pavilion'],
    answerReveal: 'Confirmed Map Location: Box C',
    answerCuePattern: 'box c'
  },

  // ── 2414..2548s: Makeover 3 — Spelling & Postcode Cascade ─────────────────────
  {
    id: 'ep01-en-s86-makeover3-setup',
    startSec: 2414,
    kind: 'worked_example',
    eyebrow: 'MAKEOVER 3 · PART 1 SPELLING + POSTCODE',
    headline: 'Setup: Contact Surname & UK Postcode Audio',
    prompt: 'Form on screen: Contact Surname: Mr. _____  |  Postcode: _____',
    statement: 'Watch how Contact Surname and Postcode get hit by a live spelling self-correction.',
    highlightWords: ['Contact Surname'],
    highlightOffsetSec: 9.2,
    steps: [
      'Step 1: First-name bait spelled rapidly — "Graham (G-R-A-E-M-E)".',
      'Step 2: Live pivot — "No sorry, first name! Surname is McAllister (double L)".'
    ],
    stepOffsetsSec: [16.8, 21.2],
    answerReveal: 'Followed Immediately by UK Postcode: BH14 8QJ',
    answerOffsetSec: 26.5,
    answerCuePattern: 'b-h-14|postcode is'
  },
  {
    id: 'ep01-en-s87-makeover3-combo-attack',
    startSec: 2444,
    kind: 'diagram',
    eyebrow: 'ANATOMY OF A COMBINATION ATTACK',
    headline: 'Three Layers Stacked to Shatter Working Memory',
    nodes: [
      { step: '01', title: 'Self-Correction', detail: 'Forces instant deletion of typed name' },
      { step: '02', title: 'Rapid Spelling', detail: 'Multi-syllable surname ("double L")' },
      { step: '03', title: 'UK Postcode', detail: 'BH14 8QJ alphanumeric blast with zero pause' }
    ],
    revealCuePatterns: ['self-correction', 'spelling test', 'working memory']
  },
  {
    id: 'ep01-en-s88-makeover3-backspace-trap',
    startSec: 2464,
    kind: 'statement',
    eyebrow: 'MAKEOVER 3 · BAND 6.0 CASCADE (PART 1)',
    headline: 'Hitting Backspace 6 Times Eats the Real Surname',
    lines: [
      'Band 6.0 furiously types G-R-A-E-M-E as spelling begins',
      'Hears "No sorry" → hits Backspace 6 times to clear the box',
      'While backspacing, misses "double L" in McAllister completely'
    ],
    lineCuePatterns: ['g-r-a-e-m-e', 'backspace key', 'double l']
  },
  {
    id: 'ep01-en-s89-makeover3-postcode-blur',
    startSec: 2490,
    kind: 'comparison',
    eyebrow: 'MAKEOVER 3 · CASCADE VS. CALM',
    headline: 'Spiked Heart Rate Blurs 8/A and Q/K — Unless You Reset',
    leftTitle: 'Flustered Cascade',
    rightTitle: 'Band 8.5 Calm',
    rows: [
      { label: 'Postcode', left: 'Confuses 8 vs A and Q vs K under panic', right: 'Emotional regulation prevents cascade' },
      { label: 'Focus', left: 'One distractor ruins two blanks in a row', right: 'Knows form asks strictly for surname' }
    ],
    revealCuePatterns: ['cascade failure', 'emotional regulation']
  },
  {
    id: 'ep01-en-s90-makeover3-band85-reset',
    startSec: 2518,
    kind: 'worked_example',
    eyebrow: 'MAKEOVER 3 · BAND 8.5 CALM EXECUTION',
    headline: 'Select-Delete Cleanly & Anticipate UK Postcode Format',
    prompt: 'Surname: McAllister  |  UK Postcode: BH14 8QJ',
    statement: 'Anticipating mixed letters + numbers keeps both boxes effortless.',
    highlightWords: ['double L', 'BH14 8QJ'],
    highlightCuePattern: 'double l',
    steps: [
      'Step 1: Highlight-delete Graham cleanly → catch "double L" in McAllister.',
      'Step 2: Expect UK letter-digit mix → type BH14 8QJ with middle space.'
    ],
    stepCuePatterns: ['delete the text', 'space in the middle'],
    answerReveal: 'Verified Entries: McAllister  |  BH14 8QJ',
    answerCuePattern: 'space in the middle'
  },

  // ── 2548..2748s: Three Interactive Audio Drills (Zero Early Spoilers!) ────────
  {
    id: 'ep01-en-s91-drills-intro',
    startSec: 2548,
    kind: 'statement',
    eyebrow: 'INTERACTIVE PRACTICE SEGMENT',
    headline: 'Three Live Audio Drills: Test Your Exact Keystrokes',
    lines: [
      'Step into the hot seat for three real-format audio drills',
      'Hear the screen prompt, spoken line, and a short thinking pause',
      'Decide the exact characters you would type before the reveal'
    ],
    lineCuePatterns: ['hot seat', 'three interactive', 'pause for a few seconds']
  },
  {
    id: 'ep01-en-s92-drill-a-prompt',
    startSec: 2578,
    kind: 'worked_example',
    eyebrow: 'DRILL A · WORD LIMIT & SYMBOL CHECK',
    headline: 'Pause & Decide Exact Characters Before Reveal',
    prompt: 'ONE WORD AND/OR A NUMBER · Date: [ _____ ]  |  Fee: £ [ _____ ]',
    statement: 'Audio: "The workshop starts on the 23rd of October and costs 45 pounds."',
    highlightWords: ['ONE WORD', '£ [ _____ ]'],
    highlightCuePattern: 'one word',
    steps: [
      'Step 1: Check bold limit: max ONE WORD and/or a NUMBER.',
      'Step 2: Check whether £ is already printed outside the Fee box.'
    ],
    stepCuePatterns: ['23rd of october', '45 pounds'],
    answerReveal: 'Pause & Lock Both Boxes Mentally Now',
    answerCuePattern: '45 pounds'
  },
  {
    id: 'ep01-en-s93-drill-a-solution',
    startSec: 2608,
    kind: 'math_board',
    eyebrow: 'DRILL A · BAND 8+ SOLUTION (PART 1)',
    headline: 'Minimalist Date + Digits-Only Fee Entry',
    prompt: 'Exact Characters That Pass Automated Grading',
    items: [
      { badge: 'Date Box', value: '23 October', note: '1 number + 1 word — fits strict cap', tone: 'sage' },
      { badge: 'Fee Box', value: '45', note: 'Digits ONLY — never type £ or "pounds"', tone: 'gold' }
    ],
    itemCuePatterns: ['23 october', 'digits 45'],
    result: {
      label: 'Trap Avoided',
      value: 'No Extra Symbol',
      explanation: 'Typing £45 or 45 pounds fails the question instantly'
    },
    resultTone: 'terracotta',
    resultCuePattern: '45 pounds'
  },
  {
    id: 'ep01-en-s94-drill-a-lesson-to-b',
    startSec: 2634,
    kind: 'statement',
    eyebrow: 'DRILL A LESSON → DRILL B SETUP',
    headline: 'Zero Mercy for Redundancy — Ready for Drill B',
    lines: [
      '£ was already printed before the box — duplicating it fails visual check',
      'Computer grading shows zero mercy for redundant symbols',
      'Next up: Drill B — Distractor Catch ("Recommended parking area")'
    ],
    lineCuePatterns: ['visual awareness', 'no mercy for redundancy', 'recommended parking']
  },
  {
    id: 'ep01-en-s95-drill-b-prompt',
    startSec: 2658,
    kind: 'worked_example',
    eyebrow: 'DRILL B · DISTRACTOR CATCH',
    headline: 'Listen, Pause & Catch the Exception Pivot',
    prompt: 'Prompt on screen: "Recommended parking area: _____"',
    statement: 'Listen carefully for the exception pivot during the clip, then pause and lock your answer.',
    highlightWords: ['exception pivot'],
    highlightOffsetSec: 3.8,
    steps: [
      'Step 1: Clip mentions North Lot first, then pivots "except closed all month".',
      'Step 2: Post-pause reveal — follow "instead" to the true destination.'
    ],
    stepOffsetsSec: [5.2, 13.0],
    answerReveal: 'Confirmed Parking Area: Riverfront Garage',
    answerOffsetSec: 13.6,
    answerCuePattern: 'mentally locked in'
  },
  {
    id: 'ep01-en-s96-drill-b-debrief',
    startSec: 2684,
    kind: 'diagram',
    eyebrow: 'DRILL B · CONDITION / EXCEPTION DEBRIEF',
    headline: 'Why "Normally + Except" Is a Classic Trap Pairing',
    nodes: [
      { step: '01', title: 'Normally', detail: 'Introduces a logical, tempting default bait' },
      { step: '02', title: 'Except', detail: 'Yanks the default bait away immediately' },
      { step: '03', title: 'Instead', detail: 'Points cleanly to the true current winner' }
    ],
    revealCuePatterns: ['except', 'instead', 'sentence to resolve']
  },
  {
    id: 'ep01-en-s97-drill-c-plural',
    startSec: 2710,
    kind: 'worked_example',
    eyebrow: 'DRILL C · PLURAL GRAMMAR PREDICTION',
    headline: 'Analyze the Syntax Before Hearing One Syllable',
    prompt: 'Screen prompt: "Volunteers must bring strong _____."',
    statement: 'Pause and inspect the grammar around the blank before any audio plays.',
    highlightWords: ['grammar'],
    highlightOffsetSec: 7.5,
    steps: [
      'Step 1: Post-pause deduction — syntax predicts a plural noun.',
      'Step 2: No "a/an" before "strong" rules out singular "boot".'
    ],
    stepOffsetsSec: [17.6, 21.5],
    answerReveal: 'Predicted Form: Plural Noun (boots / gloves / bags)',
    answerOffsetSec: 27.2
  },

  // ── 2740..2996s: Exam-Day 2-Minute Copy-Edit Checklist ────────────────────────
  {
    id: 'ep01-en-s98-mechanics-not-magic',
    startSec: 2740,
    kind: 'statement',
    eyebrow: 'FROM PRACTICE TO FINAL CHECKLIST',
    headline: 'Not Magic — Pure Repeatable Exam Mechanics',
    lines: [
      'High-band Listening is mechanics, not native-speaker magic',
      'Audio track ends → enter the final Exam-Day Pacing Checklist',
      '2 minutes remain on the master clock before screen lockout'
    ],
    lineCuePatterns: ['analytical', 'native speaker', 'understanding the mechanics']
  },
  {
    id: 'ep01-en-s99-semantic-satiation',
    startSec: 2768,
    kind: 'statement',
    eyebrow: 'FINAL 120 SECONDS · PSYCHOLOGY WARNING',
    headline: 'Adrenaline & Semantic Satiation Trigger Self-Sabotage',
    lines: [
      'Under adrenaline, 2 minutes feels like 10 seconds in the exam room',
      'Semantic satiation makes correctly spelled words suddenly look wrong',
      'Run a rigid robotic system to prevent last-second self-sabotage'
    ],
    lineCuePatterns: ['two minutes left', 'feels like 10 seconds', 'semantic satiation']
  },
  {
    id: 'ep01-en-s100-copy-editor-shift',
    startSec: 2798,
    kind: 'comparison',
    eyebrow: 'CRUCIAL MINDSET SHIFT',
    headline: 'Stop Being a Listener — Become a Robotic Copy Editor',
    leftTitle: 'What NOT to Do',
    rightTitle: 'Copy-Editor Focus',
    rows: [
      { label: 'Memory', left: 'Second-guesses audio from 20 mins ago', right: 'Short-term audio memory has degraded' },
      { label: 'Action', left: 'Changes answers on gut panic', right: 'Runs strict 4-step mechanical copy edit' }
    ],
    revealCuePatterns: ['second-guessing', 'copy editor']
  },
  {
    id: 'ep01-en-s101-copyedit-step1-limits',
    startSec: 2826,
    kind: 'statement',
    eyebrow: '2-MINUTE COPY EDIT · STEP 1',
    headline: 'Rapid Word-Limit Scan Across Every Box',
    lines: [
      'Sweep every filled box against its bold section word cap',
      'Remove accidental 3rd words, stray articles, or bad hyphens',
      'Fix any limit violation immediately — every breach is a 0'
    ],
    lineCuePatterns: ['word limits', 'unnecessary article', 'fix it immediately']
  },
  {
    id: 'ep01-en-s102-copyedit-step2-grammar',
    startSec: 2852,
    kind: 'worked_example',
    eyebrow: '2-MINUTE COPY EDIT · STEP 2',
    headline: 'Silent Grammar-Fit Read-Through Catches Plurals',
    prompt: 'Prompt: "She works as an _____."  |  Typed: "accountants"',
    statement: 'Read each completed sentence silently to verify syntax and number agreement.',
    highlightWords: ['an accountants'],
    highlightCuePattern: 'an accountants',
    steps: [
      'Step 1: Check natural grammatical flow across every blank.',
      'Step 2: "an" + plural "accountants" clashes → delete -s!'
    ],
    stepCuePatterns: ['grammar fit', 'impossible'],
    answerReveal: 'Corrected Singular Entry: accountant',
    answerCuePattern: 'impossible'
  },
  {
    id: 'ep01-en-s103-spelling-hotspots-1',
    startSec: 2882,
    kind: 'diagram',
    eyebrow: '2-MINUTE COPY EDIT · STEP 3A SPELLING HOTSPOTS',
    headline: 'Hunt Double Letters & Silent Consonants',
    nodes: [
      { step: '01', title: 'French & Latin Roots', detail: 'Tricky double letters and silent vowels trip speed typing' },
      { step: '02', title: 'accommodation', detail: 'Verify double C and double M (cc + mm)' },
      { step: '03', title: 'environment · government', detail: 'Keep the silent N before M in environment' }
    ],
    revealCuePatterns: ['french or latin', 'two-minute review', 'accommodation']
  },
  {
    id: 'ep01-en-s104-spelling-hotspots-2',
    startSec: 2908,
    kind: 'diagram',
    eyebrow: '2-MINUTE COPY EDIT · STEP 3B SPELLING HOTSPOTS',
    headline: 'Check High-Risk Calendar Words & Nouns Letter-by-Letter',
    nodes: [
      { step: '01', title: 'questionnaire · committee', detail: 'Double N · double M, double T, double E' },
      { step: '02', title: 'maintenance · restaurant', detail: 'Audit interior vowels carefully' },
      { step: '03', title: 'separate (e-p-a-r)', detail: 'Inspect every high-risk word letter by letter' }
    ],
    revealCuePatterns: ['questionnaire', 'maintenance', 'letter by precise letter']
  },
  {
    id: 'ep01-en-s105-zero-negative-rule',
    startSec: 2936,
    kind: 'math_board',
    eyebrow: '2-MINUTE COPY EDIT · STEP 4 FINAL RULE',
    headline: 'Zero Negative Marking: Empty Boxes Guarantee Zero',
    prompt: 'What to Do With Any Unanswered White Box at 0:30 Left',
    items: [
      { badge: 'Penalty Rule', value: '0 Penalty', note: 'Wrong answers never deduct points on IELTS', tone: 'cream' },
      { badge: 'Empty Box', value: '0% Chance', note: 'Leaving a blank mathematically locks in 0', tone: 'terracotta' }
    ],
    itemCuePatterns: ['leave a box blank', 'zero negative marking'],
    result: {
      label: 'Golden Rule',
      value: 'Zero Penalty',
      explanation: 'You are never penalized for incorrect guesses on IELTS'
    },
    resultTone: 'sage',
    resultCuePattern: 'not penalized'
  },
  {
    id: 'ep01-en-s106-educated-deduction',
    startSec: 2966,
    kind: 'worked_example',
    eyebrow: 'SMART GUESSING · NEVER RANDOM',
    headline: 'Use Step-2 Grammar Prediction to Fill Any Gap',
    prompt: 'Missing winter plural clothing → "gloves"  |  Missing room → "12"',
    statement: 'Because you already predicted part of speech and category, your guess is an educated deduction.',
    highlightWords: ['gloves', '12'],
    highlightCuePattern: 'gloves',
    steps: [
      'Step 1: Non-zero statistical chance beats guaranteed zero.',
      'Step 2: Match predicted grammar & category (e.g., gloves, Room 12).'
    ],
    stepCuePatterns: ['statistical', 'room number'],
    answerReveal: 'Non-Negotiable Rule: Fill Every Blank Before 0:00',
    answerCuePattern: 'band 8\\.0'
  },

  // ── 2996..3169s: Grand Synthesis & Closing ────────────────────────────────────
  {
    id: 'ep01-en-s107-recap-part1',
    startSec: 2996,
    kind: 'roadmap',
    eyebrow: 'EPISODE 01 RECAP · CORE ARCHITECTURE',
    headline: 'Your Complete Parts 1–2 Band 8.0+ Defense Stack',
    milestones: [
      { phase: 'LOCKOUT', title: 'Clock Hits Zero', detail: 'Complete Parts 1–2 foundation secured' },
      { phase: 'WORKFLOW', title: 'Live Computer Typing', detail: 'Manage cognitive load — 2-min final edit' },
      { phase: 'PREP', title: '30-Sec Recon Protocol', detail: 'Word limits · grammar prediction · anchors' }
    ],
    revealCuePatterns: ['clock hits zero', 'cognitive load', '30 second prep']
  },
  {
    id: 'ep01-en-s108-recap-part2',
    startSec: 3024,
    kind: 'diagram',
    eyebrow: 'EPISODE 01 RECAP · LINGUISTICS & EXECUTION',
    headline: 'Phonetic Hacks, Spatial Tracking & Calm Resets',
    nodes: [
      { step: '01', title: 'Thai L1 Plural -s', detail: 'Override filtered sounds with syntax' },
      { step: '02', title: '-teen vs -ty Rhythm', detail: 'Track syllable stress & vowel duration' },
      { step: '03', title: 'Maps & Spelling', detail: 'Trace live cursor · reset cleanly on pivots' }
    ],
    revealCuePatterns: ['thai phonotactics', 'syllable stress', 'spelling test']
  },
  {
    id: 'ep01-en-s109-active-anticipation',
    startSec: 3050,
    kind: 'statement',
    eyebrow: 'ULTIMATE TAKEAWAY',
    headline: 'Active, Aggressive Anticipation Beats Passive Hearing',
    lines: [
      'Band 8.0+ is not a magical ear for regional British accents',
      'Anticipate psychological traps and grammatical context proactively',
      'Stay coldly calm when a speaker reverses course mid-sentence'
    ],
    lineCuePatterns: ['magical year|magical ear', 'active, aggressive anticipation', 'coldly calm']
  },
  {
    id: 'ep01-en-s110-real-world-transfer',
    startSec: 3080,
    kind: 'diagram',
    eyebrow: 'BEYOND THE EXAM ROOM',
    headline: 'Real-World Communication Never Follows a Clean Script',
    nodes: [
      { step: '01', title: 'Global Meetings', detail: 'Colleagues constantly backtrack & self-correct' },
      { step: '02', title: 'Fast Lectures', detail: 'Real speakers use distractors & backtrack live' },
      { step: '03', title: 'Spoken Flaws', detail: 'Humans mumble plurals & drop endings naturally' }
    ],
    revealCuePatterns: ['strategy meeting', 'backtrack', 'self-correct']
  },
  {
    id: 'ep01-en-s111-communication-masterclass',
    startSec: 3109,
    kind: 'statement',
    eyebrow: 'REFRAMING YOUR PREP',
    headline: 'Listen for Underlying Structure — Not Isolated Words',
    lines: [
      'Training these frameworks builds precision for chaotic real speech',
      'Decode how speakers pivot, qualify, and structure meaning',
      'Turns exam prep into a genuine masterclass in human communication'
    ],
    lineCuePatterns: ['chaotic, real-world', 'underlying structure', 'human communication']
  },
  {
    id: 'ep01-en-s112-forensic-closing',
    startSec: 3139,
    kind: 'hero',
    eyebrow: 'YOUR WEEKLY PRACTICE ROUTINE',
    headline: 'Analyze Every Practice Mistake Forensically',
    badge: 'Lock Parts 1–2',
    subline: 'Build your mental fortress & secure your early-game goldmine.',
    metrics: [
      { label: 'AUDIT 1', value: 'Pivot Missed?', note: 'Tag which distractor trap caught you' },
      { label: 'AUDIT 2', value: 'Limit Broken?', note: 'Spot extra words or duplicate symbols' },
      { label: 'AUDIT 3', value: 'L1 Filter?', note: 'Enforce grammar-first plural checks' }
    ],
    revealCuePatterns: ['pivot word', 'word limit', 'l1 filter']
  }
];

compileEpisodeStoryboard({
  episodeId: 'ielts-listening-mechanics',
  epNumber: 'EP 01',
  lang: 'en',
  title: 'Listening Parts 1–2: Prediction, Maps, Spelling & Distractor Immunity (EN)',
  targetBadge: 'Band 8.0+',
  headerLabel: 'IELTS  /  EP 01 LISTENING P1–2  •  EN',
  transcriptPath: path.join(REPO_ROOT, 'qa-reports/transcripts/ielts-listening-mechanics-en.full.transcript.json'),
  outPath: path.join(REPO_ROOT, 'shared/storyboards/ielts-listening-mechanics-en.full.json'),
  rawSlides: RAW_SLIDES
});
