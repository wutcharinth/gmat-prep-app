#!/usr/bin/env node
/**
 * Curated, narration-aligned full storyboard compiler for EP 02 EN:
 * IELTS Listening Parts 3–4: Academic Discussions, Lectures & Paraphrase Tracking (49m 42s).
 *
 * 107 bespoke curated slides (every slide 18–30s, avg ~27.9s, zero stalls,
 * exact word-level ASR alignment, strict post-pause Drill A/B reveals, zero early spoilers).
 */

import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { compileEpisodeStoryboard } from './storyboard-compiler-lib.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '../..');

const RAW_SLIDES = [
  // ── 0..252s: Vending-Machine Myth & Band 6.5 vs Band 8.5 Academic Tracker ─────
  {
    id: 'ep02-en-s01-words-lie',
    startSec: 0,
    kind: 'statement',
    eyebrow: 'EP 02 · LISTENING PARTS 3 & 4',
    headline: 'What If the Printed Exam Words Are Misdirecting You?',
    lines: [
      'The printed test paper is engineered to pull your attention off track',
      'It breaks the old contract we expect from basic language exams',
      'Most candidates treat listening like a simple vending machine'
    ],
    lineCuePatterns: ['misdirect your attention', 'breaks this contract', 'vending machine']
  },
  {
    id: 'ep02-en-s02-vending-machine-illusion',
    startSec: 28,
    kind: 'comparison',
    eyebrow: 'THE ONE-TO-ONE ILLUSION',
    headline: 'Why the "Vending Machine" Model Breaks at High Bands',
    leftTitle: 'Vending Machine Myth',
    rightTitle: 'Advanced IELTS Reality',
    rows: [
      { label: 'Expectation', left: 'Hear "apple" → see "apple" → tick box', right: 'One-to-one literal matching collapses' },
      { label: 'Outcome', left: 'Clean, comforting elementary test habit', right: 'Shattered immediately in Parts 3 & 4' }
    ],
    revealCuePatterns: ['word apple', 'entirely false']
  },
  {
    id: 'ep02-en-s03-gatekeepers-mission',
    startSec: 56,
    kind: 'hero',
    eyebrow: 'EPISODE MISSION · LISTENING PARTS 3 & 4',
    headline: 'Unlocking the Ultimate Gatekeepers of IELTS Listening',
    badge: 'Q21–Q40 Mastery',
    subline: 'Built on official Cambridge rubrics, IDP Thailand 2026 updates, and cognitive-load linguistics.',
    metrics: [
      { label: 'GATEKEEPERS', value: 'Parts 3 & 4', note: 'Academic discussions & uninterrupted lectures' },
      { label: 'REALITY', value: 'Zero Shortcuts', note: 'Vending-machine matching fails completely' },
      { label: 'EVIDENCE', value: 'Official Data', note: 'Rubrics, workflow rules & L1 phonetics' }
    ],
    revealCuePatterns: ['vending machine', 'deep dive', 'gatekeepers']
  },
  {
    id: 'ep02-en-s04-band65-to-90',
    startSec: 84,
    kind: 'comparison',
    eyebrow: 'THE COGNITIVE LEAP',
    headline: 'From Word Matcher to Academic Tracker',
    leftTitle: 'Word Matcher',
    rightTitle: 'Academic Tracker',
    rows: [
      { label: 'Sources', left: 'Relies on surface vocabulary matching', right: 'Backed by Cambridge rubrics & IDP Thailand data' },
      { label: 'Gap', left: 'Chases printed words on the screen', right: 'Bridges a huge leap in cognitive processing' }
    ],
    revealCuePatterns: ['idp thailand', 'linguistic research']
  },
  {
    id: 'ep02-en-s05-functional-reality',
    startSec: 112,
    kind: 'statement',
    eyebrow: 'BEYOND NUMBERS ON PAPER',
    headline: 'What Functional Everyday Listening Looks Like in Real Life',
    lines: [
      'Jumping from 6.5 to 8.0–9.0 is a massive cognitive processing leap',
      'A Band 6.5 listener is already highly functional in everyday English',
      'Can handle a busy coffee shop, colleague chats, and movie plots'
    ],
    lineCuePatterns: ['8\\.0', 'highly functional', 'coffee shop']
  },
  {
    id: 'ep02-en-s06-drowning-in-lecture',
    startSec: 140,
    kind: 'comparison',
    eyebrow: 'THE LECTURE HALL DIVIDE',
    headline: 'Why Word-by-Word Listeners Drown in University Lectures',
    leftTitle: 'Band 6.5 Sequential Processing',
    rightTitle: 'Academic Lecture Demand',
    rows: [
      { label: 'Scenario', left: 'Follows everyday plots comfortably', right: 'Professor contrasts 3 conflicting theories' },
      { label: 'Habit', left: 'Processes surface words sequentially', right: 'Word-by-word tracking starts to drown' }
    ],
    revealCuePatterns: ['economic theories', 'word by word']
  },
  {
    id: 'ep02-en-s07-architecture-not-bricks',
    startSec: 168,
    kind: 'diagram',
    eyebrow: 'HOW AN ACADEMIC TRACKER LISTENS',
    headline: 'Track the Architecture of Ideas — Not Individual Bricks',
    nodes: [
      { step: '01', title: 'Live Synthesis', detail: 'Connects claims and counterclaims in real time' },
      { step: '02', title: 'Idea Relations', detail: 'Maps cause, contrast, and qualification cleanly' },
      { step: '03', title: 'Polite Consensus', detail: 'Spots agreement beneath polite academic debate' }
    ],
    revealCuePatterns: ['synthesizing', 'relationships between', 'underlying consensus']
  },
  {
    id: 'ep02-en-s08-sleight-of-hand',
    startSec: 196,
    kind: 'comparison',
    eyebrow: 'PARTS 1–2 VS. PARTS 3–4',
    headline: 'Well-Lit Park Stroll vs. Magician’s Sleight of Hand',
    leftTitle: 'Parts 1 & 2',
    rightTitle: 'Parts 3 & 4',
    rows: [
      { label: 'Style', left: 'Direct everyday speech in a well-lit park', right: 'Magician’s linguistic misdirection' },
      { label: 'Truth', left: 'Speakers mostly mean literal words', right: 'Highly orchestrated — undeniable patterns' }
    ],
    revealCuePatterns: ['makes total sense', 'sleight of hand']
  },
  {
    id: 'ep02-en-s09-orchestrated-patterns',
    startSec: 224,
    kind: 'statement',
    eyebrow: 'THE GOOD NEWS',
    headline: 'Parts 3 & 4 Are Not Chaotic — They Are Orchestrated',
    lines: [
      'Despite high stakes (admission, visa, career), patterns are repeatable',
      'Audio follows strict structural orchestration, never random noise',
      'Step 1 to crack the puzzle: rewire your core mental model'
    ],
    lineCuePatterns: ['orchestrated', 'crack this puzzle', 'rewire']
  },

  // ── 252..392s: Map vs. Terrain Mental Model ───────────────────────────────────
  {
    id: 'ep02-en-s10-literal-trap',
    startSec: 252,
    kind: 'statement',
    eyebrow: 'THE PARADIGM SHIFT',
    headline: 'Waiting for Exact Printed Words Is a Lethal Trap',
    lines: [
      'Passive Band 6.5 listener reads Option A: "financial budget"',
      'Then waits passively to hear the exact words "financial budget"',
      'That reflex feels logical — yet fails completely in Parts 3 & 4'
    ],
    lineCuePatterns: ['paradigm shift', 'option a', 'financial budget']
  },
  {
    id: 'ep02-en-s11-school-conditioning',
    startSec: 280,
    kind: 'comparison',
    eyebrow: 'BREAK ELEMENTARY TEST CONDITIONING',
    headline: 'Exact-Word Hunting vs. High-Band Wavelength',
    leftTitle: 'School Habit (Trap)',
    rightTitle: 'Band 8.0–9.0 Wavelength',
    rows: [
      { label: 'Belief', left: 'Answer words on page appear verbatim', right: 'Printed option phrases almost never repeat' },
      { label: 'Verdict', left: 'Lethal trap in IELTS Parts 3 & 4', right: 'Anticipates synonyms before audio starts' }
    ],
    revealCuePatterns: ['elementary school', 'lethal trap']
  },
  {
    id: 'ep02-en-s12-listen-for-meaning',
    startSec: 308,
    kind: 'diagram',
    eyebrow: 'ACTIVE CONCEPT TRANSLATION',
    headline: 'Three Things a Band 8.5 Listener Tracks Instead of Words',
    nodes: [
      { step: '01', title: 'Core Meaning', detail: 'Translate "financial budget" into concepts upfront' },
      { step: '02', title: 'Paraphrase Map', detail: 'Recognize disguised synonyms in live speech' },
      { step: '03', title: 'Speaker Agreement', detail: 'Monitor who actually endorses the final choice' }
    ],
    revealCuePatterns: ['translate them', 'paraphrase recognition', 'multi-speaker agreement']
  },
  {
    id: 'ep02-en-s13-map-not-terrain',
    startSec: 336,
    kind: 'worked_example',
    eyebrow: 'CORE MENTAL MODEL',
    headline: 'Treat Printed Options as a Conceptual Map — Not the Terrain',
    prompt: 'Printed Map: "financial budget"  |  Spoken Terrain: "don’t have the capital to fund"',
    statement: 'Focus on the underlying function of the language rather than surface wording.',
    highlightWords: ['conceptual map', 'capital'],
    highlightCuePattern: 'conceptual map',
    steps: [
      'Step 1: Map "financial budget" to concepts of money, funding, or limits.',
      'Step 2: Link spoken "don’t have the capital to fund" instantly to Option A.'
    ],
    stepCuePatterns: ['concept of money', 'lack of capital'],
    answerReveal: 'Map Concept → Match Disguised Spoken Terrain',
    answerCuePattern: 'capital to fund'
  },
  {
    id: 'ep02-en-s14-defense-against-literalism',
    startSec: 364,
    kind: 'statement',
    eyebrow: 'FROM MENTAL MODEL TO 2026 INTERFACE',
    headline: 'Play Active Defense Against Literalism on a Digital Screen',
    lines: [
      'Anticipate how each concept might be disguised before audio plays',
      'Physical testing environments have shifted too — adding cognitive load',
      'Next: review IDP Thailand’s 2026 delivery format data'
    ],
    lineCuePatterns: ['literalism', 'cognitive load', 'idp thailand']
  },

  // ── 392..504s: 2026 IDP Thailand Hybrid Delivery & Screen Ergonomics ──────────
  {
    id: 'ep02-en-s15-idp-oct6-hybrid',
    startSec: 392,
    kind: 'hero',
    eyebrow: '2026 DELIVERY DATA · IDP THAILAND',
    headline: 'Breaking the Binary Paper vs. Computer Choice',
    badge: '2026 IDP Data',
    subline: 'Breaking the old binary choice between 100% paper and 100% computer testing.',
    metrics: [
      { label: 'OLD CHOICE', value: 'Binary', note: 'Either all-paper booklets or all-computer' },
      { label: 'LAUNCH DATE', value: '6 Oct 2026', note: 'IDP Thailand hybrid test option' },
      { label: 'MODE', value: 'Blended', note: 'Digital L/R + handwritten Writing' }
    ],
    revealCuePatterns: ['very binary', 'october 6th, 2026', 'press release']
  },
  {
    id: 'ep02-en-s16-listening-stays-digital',
    startSec: 420,
    kind: 'comparison',
    eyebrow: 'WHAT THE HYBRID MODE MEANS FOR LISTENING',
    headline: 'Listening & Reading Stay 100% Screen-Based',
    leftTitle: 'Listening & Reading',
    rightTitle: 'Writing (Hybrid Option)',
    rows: [
      { label: 'Interface', left: 'Click, type & drag-drop on screen', right: 'Transitions to physical pencil & paper' },
      { label: 'Perks', left: 'On-screen timer & headset volume control', right: 'Handwritten essays only' }
    ],
    revealCuePatterns: ['computer screen', 'pencil and paper']
  },
  {
    id: 'ep02-en-s17-digital-friction',
    startSec: 448,
    kind: 'comparison',
    eyebrow: 'SCREEN ERGONOMICS & COGNITIVE FRICTION',
    headline: 'Digital Advantages vs. Loss of Physical Pencil Markup',
    leftTitle: 'Digital Perks',
    rightTitle: 'Cognitive Friction',
    rows: [
      { label: 'Controls', left: 'Clean tabbing & headset volume', right: 'Cannot draw circles or slash distractors' },
      { label: 'Adaptation', left: 'Fast direct typing into blanks', right: 'Must hold conceptual map mentally 10 steps ahead' }
    ],
    revealCuePatterns: ['tab through', 'scribble notes']
  },
  {
    id: 'ep02-en-s18-working-memory-jungle',
    startSec: 476,
    kind: 'diagram',
    eyebrow: 'THREE SIMULTANEOUS STREAMS',
    headline: 'Why Digital Parts 3 & 4 Demand High Working Memory',
    nodes: [
      { step: '01', title: 'Screen Interface', detail: 'Track scroll position, tabs & input boxes' },
      { step: '02', title: 'Conceptual Map', detail: 'Translate printed stems & options live' },
      { step: '03', title: 'Academic Audio', detail: 'Decode nonstop high-density lecture speech' }
    ],
    revealCuePatterns: ['digital interface', 'conceptual map', 'video game']
  },

  // ── 504..604s: Official Cambridge Raw-to-Band Disclaimer ──────────────────────
  {
    id: 'ep02-en-s19-approx-disclaimer',
    startSec: 504,
    kind: 'math_board',
    eyebrow: 'MANDATORY CAMBRIDGE RUBRIC DISCLAIMER',
    headline: 'Raw-to-Band Conversion Tables Are Approximate Averages',
    prompt: 'Why Online Charts (e.g., 30 / 40 ≈ Band 7.0) Are Guides, Not Fixed Law',
    items: [
      { badge: 'Guide Example', value: '~30 / 40', note: 'Typical average around Band 7.0', tone: 'cream' },
      { badge: 'Official Rule', value: 'Approximate', note: 'Never treat one raw number as rigid', tone: 'gold' }
    ],
    itemCuePatterns: ['disclaimer', 'raw score of 30'],
    result: {
      label: 'Key Principle',
      value: 'Approximate Guide',
      explanation: 'Published raw-to-band charts are statistical averages'
    },
    resultTone: 'gold',
    resultCuePattern: 'band 7\.0'
  },
  {
    id: 'ep02-en-s20-irt-statistical-fairness',
    startSec: 532,
    kind: 'diagram',
    eyebrow: 'PSYCHOMETRIC FAIRNESS',
    headline: 'How Item Response Theory Protects Band Score Integrity',
    nodes: [
      { step: '01', title: 'Difficulty Shifts', detail: 'No two exam versions have identical difficulty' },
      { step: '02', title: 'Statistical Scaling', detail: 'Slightly harder test → slightly lower cutoff' },
      { step: '03', title: 'Global Parity', detail: 'Band 7.0 in Jan equals Band 7.0 in Dec' }
    ],
    revealCuePatterns: ['not every single', 'statistical fairness', 'slightly lower']
  },
  {
    id: 'ep02-en-s21-listening-vs-reading-curve',
    startSec: 562,
    kind: 'comparison',
    eyebrow: 'KEEP YOUR DATA STREAMS CLEAN',
    headline: 'Uniform Listening Curve vs. Split Reading Curves',
    leftTitle: 'IELTS Listening',
    rightTitle: 'IELTS Reading',
    rows: [
      { label: 'Scope', left: 'Identical exam for Academic & GT', right: 'Completely separate Academic vs. GT exams' },
      { label: 'Scoring', left: 'One shared raw-to-band curve', right: 'Never conflate Academic & GT Reading curves' }
    ],
    revealCuePatterns: ['january', 'differs entirely']
  },

  // ── 592..784s: Part 3 (Q21–30) Two-Pass 30-Second Prep Strategy ───────────────
  {
    id: 'ep02-en-s22-part3-mechanics',
    startSec: 592,
    kind: 'diagram',
    eyebrow: 'PART 3 MECHANICS · QUESTIONS 21–30',
    headline: 'Multi-Speaker Academic Discussions & Heavy Question Types',
    nodes: [
      { step: '01', title: '2–4 Speakers', detail: 'Students debating research or meeting a tutor' },
      { step: '02', title: 'Long MCQs', detail: 'Options A, B, and C read like mini-paragraphs' },
      { step: '03', title: 'Matching & Flow', detail: 'Opinion matching + flowchart completion' }
    ],
    revealCuePatterns: ['questions 21', 'two to four speakers', 'long multiple choice']
  },
  {
    id: 'ep02-en-s23-30sec-overload',
    startSec: 622,
    kind: 'statement',
    eyebrow: 'THE 30-SECOND COGNITIVE OVERLOAD',
    headline: 'Why Reading 5 Dense MCQs Wipes Your Brain Blank',
    lines: [
      'Notorious formats: long MCQs, opinion matching & flowcharts',
      'Only ~30 seconds of preview before Part 3 audio starts',
      'Reading all 15 dense sentences wipes short-term memory completely'
    ],
    lineCuePatterns: ['cognitive overload', '30 seconds', 'completely wiped']
  },
  {
    id: 'ep02-en-s24-working-memory-bottleneck',
    startSec: 650,
    kind: 'math_board',
    eyebrow: 'WHY READING EVERYTHING FAILS',
    headline: 'The 7-Item Working-Memory Bottleneck in 30 Seconds',
    prompt: '5 Dense MCQs × 3 Long Options = 15 Complex Sentences in 30 Seconds',
    items: [
      { badge: 'Brain Limit', value: '~7 Items', note: 'Short-term working memory ceiling', tone: 'gold' },
      { badge: 'Full Read', value: '15 Sentences', note: 'Floods memory → blank mind at audio start', tone: 'terracotta' }
    ],
    itemCuePatterns: ['7 items', '15 complex sentences'],
    result: {
      label: 'Band 8.5 Solution',
      value: 'Two-Pass Prep',
      explanation: 'Never read every word — split 30s into two laser-focused passes'
    },
    resultTone: 'sage',
    resultCuePattern: 'two pass'
  },
  {
    id: 'ep02-en-s25-pass1-stems-only',
    startSec: 678,
    kind: 'worked_example',
    eyebrow: 'PART 3 TWO-PASS PREP · PASS 1 (0–15 SECONDS)',
    headline: 'Ignore A/B/C Completely — Tag Exact Question Parameters',
    prompt: 'Stem: "What is the MAIN REASON the students chose the local river?"',
    statement: 'Spend the first 15 seconds reading ONLY question stems (Q21–Q25).',
    highlightWords: ['ONLY question stems', 'MAIN REASON'],
    highlightCuePattern: 'question stems',
    steps: [
      'Step 1: Skip options A, B, and C entirely during seconds 0–15.',
      'Step 2: Tag exact qualifier: "main reason" (not just any reason).'
    ],
    stepCuePatterns: ['ignore options', 'main reason'],
    answerReveal: 'Isolate the Exact Parameter Before Touching Options',
    answerCuePattern: 'main reason'
  },
  {
    id: 'ep02-en-s26-pass1-agree-to-change',
    startSec: 706,
    kind: 'worked_example',
    eyebrow: 'PASS 1 · ISOLATING EXACT PARAMETERS',
    headline: 'Distinguish "Agree to Change" From Complaints or Keeps',
    prompt: 'Stem: "What do the students AGREE TO CHANGE in the presentation?"',
    statement: 'Audio will mention 3–4 reasons or complaints — only the exact parameter scores.',
    highlightWords: ['AGREE TO CHANGE'],
    highlightCuePattern: 'agree to change',
    steps: [
      'Step 1: Ignore what they want to keep or complain about.',
      'Step 2: Lock onto what BOTH speakers mutually agree to change.'
    ],
    stepCuePatterns: ['want to keep', 'mutually agree'],
    answerReveal: 'First 15s Done: Every Target Parameter Locked',
    answerCuePattern: 'isolated the parameters'
  },
  {
    id: 'ep02-en-s27-pass2-scan-differences',
    startSec: 734,
    kind: 'statement',
    eyebrow: 'PART 3 TWO-PASS PREP · PASS 2 (15–30 SECONDS)',
    headline: 'Scan A/B/C Strictly for Unique Differentiating Words',
    lines: [
      'Use final 15 seconds to scan options A, B, and C for differences',
      'Underline or mentally tag only 1–2 unique contrast words per option',
      'Aggressively ignore shared filler words repeated across every choice'
    ],
    lineCuePatterns: ['final 15 seconds', 'scanning for differences', 'shared filler']
  },
  {
    id: 'ep02-en-s28-pass2-equipment-example',
    startSec: 758,
    kind: 'worked_example',
    eyebrow: 'PASS 2 IN PRACTICE · CUT SHARED NOISE',
    headline: 'Compress 3 Full Lines Into 3 Clean Data Points',
    prompt: 'A: Cost of the equipment  |  B: Size of the equipment  |  C: Availability of the equipment',
    statement: 'The phrase "of the equipment" repeats in all 3 options — delete it mentally.',
    highlightWords: ['Cost', 'Size', 'Availability'],
    highlightCuePattern: 'shared noise',
    steps: [
      'Step 1: Strip shared noise ("of the equipment") immediately.',
      'Step 2: Hold only 3 distinct concepts: Cost · Size · Availability.'
    ],
    stepCuePatterns: ['shared noise', 'three distinct'],
    answerReveal: 'Bypasses Working-Memory Bottleneck Completely',
    answerCuePattern: 'working memory bottleneck'
  },

  // ── 786..1198s: Part 4 (Q31–40) 4-Step Academic Lecture GPS Blueprint ─────────
  {
    id: 'ep02-en-s29-part4-paradox',
    startSec: 786,
    kind: 'comparison',
    eyebrow: 'PART 4 · QUESTIONS 31–40 (FINAL GAUNTLET)',
    headline: 'Why Band 8.5+ Candidates Find Part 4 Easier Than Part 3',
    leftTitle: 'Part 4 Fear',
    rightTitle: 'Band 8.5+ Reality',
    rows: [
      { label: 'Format', left: 'Unbroken 5-minute university lecture', right: 'Consistently rated EASIER than Part 3' },
      { label: 'Pause', left: 'Zero mid-section break across Q31–40', right: 'Rigid, predictable academic architecture' }
    ],
    revealCuePatterns: ['final gauntlet', 'five minute']
  },
  {
    id: 'ep02-en-s30-part4-predictability',
    startSec: 816,
    kind: 'comparison',
    eyebrow: 'PREDICTABILITY ADVANTAGE',
    headline: 'Messy Student Debate vs. Formal Lecture Architecture',
    leftTitle: 'Part 3 · Messy Conversation',
    rightTitle: 'Part 4 · Formal Lecture',
    rows: [
      { label: 'Flow', left: 'Interruptions, mind-changes & wild tangents', right: 'Formal, mathematically predictable structure' },
      { label: 'Navigation', left: 'Fluid negotiation with hidden turns', right: 'Printed headings act as an exact GPS system' }
    ],
    revealCuePatterns: ['predictability', 'messy conversation']
  },
  {
    id: 'ep02-en-s31-part4-gps-intro',
    startSec: 846,
    kind: 'statement',
    eyebrow: 'THE 4-STEP PART 4 GPS BLUEPRINT',
    headline: 'Turn Printed Lecture Headings Into Your Exact GPS Map',
    lines: [
      'Printed notes & bold headings mirror the lecturer’s exact outline',
      'Four-step blueprint keeps you locked inside a 5-minute lecture',
      'Step 1 begins during the longer ~40-second Part 4 preview'
    ],
    lineCuePatterns: ['formal lectures', 'gps system', 'four-step blueprint']
  },
  {
    id: 'ep02-en-s32a-part4-40sec-scan',
    startSec: 876,
    kind: 'statement',
    eyebrow: 'PART 4 GPS BLUEPRINT · STEP 1A (40-SECOND PREVIEW)',
    headline: 'Use the 40-Second Preview to Tag All 10 Grammar Slots',
    lines: [
      'Part 4 gives a longer ~40-second preview before speech begins',
      'Scan every blank from Q31 to Q40 with rapid grammatical analysis',
      'Look at words immediately preceding each blank to tag word class'
    ],
    lineCuePatterns: ['40 seconds', 'q31 to q40', 'grammar slot']
  },
  {
    id: 'ep02-en-s32b-caused-by-a',
    startSec: 896,
    kind: 'worked_example',
    eyebrow: 'PART 4 STEP 1A · DEFINING THE PUZZLE PIECE',
    headline: 'Predict Singular Noun, Plural, Adjective, Verb or Number',
    prompt: 'Printed note: "Caused by a _____."',
    statement: 'Article "a" immediately restricts the slot to a singular countable noun.',
    highlightWords: ['caused by a'],
    highlightCuePattern: 'caused by a',
    steps: [
      'Step 1: Check article cue: "caused by a" → singular noun.',
      'Step 2: Tag singular/plural, adjective, verb, or number on all 10 blanks.'
    ],
    stepCuePatterns: ['singular noun', 'adjective'],
    answerReveal: 'Shape of Every Puzzle Piece Defined Before Audio Plays',
    answerCuePattern: 'adjective'
  },
  {
    id: 'ep02-en-s33-part4-step1-headings',
    startSec: 916,
    kind: 'diagram',
    eyebrow: 'PART 4 GPS BLUEPRINT · STEP 1B',
    headline: 'Use Bold Subheadings as Instant Re-Sync Checkpoints',
    nodes: [
      { step: '01', title: 'Tag Bold Headings', detail: 'Scan subheadings & bullets alongside blanks' },
      { step: '02', title: 'Track Current Zone', detail: '"Historical Background" → 19th century talk' },
      { step: '03', title: 'Instant Re-Sync', detail: 'Missed Q34? Hear "21st century" → snap to Q35' }
    ],
    revealCuePatterns: ['section subheadings', 'historical background', 'modern applications']
  },
  {
    id: 'ep02-en-s34-part4-step2-signposting',
    startSec: 946,
    kind: 'diagram',
    eyebrow: 'PART 4 GPS BLUEPRINT · STEP 2A',
    headline: 'Track Verbal Street Signs (Academic Signposting)',
    nodes: [
      { step: '01', title: 'Structural Re-Sync', detail: 'Use lecture headings to recover without panic' },
      { step: '02', title: 'Verbal Street Signs', detail: '"Turning now to..." · "Moving on to the second phase..."' },
      { step: '03', title: 'Heading Lock', detail: 'Spoken transitions map cleanly onto bold headings' }
    ],
    revealCuePatterns: ['academic signposting', 'turning now to', 'bold headings']
  },
  {
    id: 'ep02-en-s35-part4-micro-signposts',
    startSec: 976,
    kind: 'statement',
    eyebrow: 'PART 4 GPS BLUEPRINT · STEP 2B',
    headline: 'Micro-Signposts Signal an Answer Word Is Seconds Away',
    lines: [
      'Listen for spotlight cues: "What researchers refer to as..."',
      'Watch cause-effect alerts: "Crucially, this led to..."',
      'Next up: Step 3 — Predicting Paraphrased Triggers'
    ],
    lineCuePatterns: ['micro sign posts', 'answer is imminent', 'step three']
  },
  {
    id: 'ep02-en-s36-part4-step3-verbatim',
    startSec: 1004,
    kind: 'comparison',
    eyebrow: 'PART 4 GPS BLUEPRINT · STEP 3',
    headline: 'Disguised Surrounding Sentence vs. Verbatim Answer Word',
    leftTitle: 'Words Around the Blank',
    rightTitle: 'Exact Answer Word',
    rows: [
      { label: 'Audio Form', left: 'Almost always paraphrased by lecturer', right: 'Spoken VERBATIM in the recording' },
      { label: 'Grammar Rule', left: 'Sentence structure gets manipulated', right: 'NEVER change word form — type as heard' }
    ],
    revealCuePatterns: ['paraphrased', 'verbatim']
  },
  {
    id: 'ep02-en-s37-no-word-conversion',
    startSec: 1034,
    kind: 'statement',
    eyebrow: 'GOLDEN VERBATIM RULE',
    headline: 'Never Mentally Convert a Verb Into a Noun to Make It Fit',
    lines: [
      'You NEVER change the grammatical form of a heard word in IELTS',
      'Always type the exact word form spoken by the lecturer',
      'If you have to alter a word to fit, you picked the wrong word'
    ],
    lineCuePatterns: ['change the word form', 'write down exactly', 'wrong word entirely']
  },
  {
    id: 'ep02-en-s38-sim1-amphibians',
    startSec: 1062,
    kind: 'worked_example',
    eyebrow: 'STEP 3 SIMULATION 1 · PARAPHRASE MAPPING',
    headline: 'Mapping Paraphrased Triggers to Exact Spoken "Amphibians"',
    prompt: 'Printed paper: "Rapid decline in _____ populations."',
    statement: 'Audio: "Numbers of amphibians dropped sharply over the decade."',
    highlightWords: ['dropped sharply', 'Numbers of'],
    highlightCuePattern: 'dropped sharply',
    steps: [
      'Step 1: "dropped sharply" = rapid decline · "numbers of" = populations.',
      'Step 2: Exact word nestled inside the paraphrases → amphibians.'
    ],
    stepCuePatterns: ['rapid decline', 'amphibians'],
    answerReveal: 'Verbatim Entry: amphibians',
    answerCuePattern: 'amphibians'
  },
  {
    id: 'ep02-en-s39-sim2-earthquakes',
    startSec: 1092,
    kind: 'worked_example',
    eyebrow: 'STEP 3 SIMULATION 2 · CRYPTOGRAPHIC CODE',
    headline: 'Mapping Paraphrased Triggers to Exact Spoken "Earthquakes"',
    prompt: 'Printed paper: "Built to withstand severe _____."',
    statement: 'Audio: "Engineered to survive intense earthquakes."',
    highlightWords: ['Engineered to survive', 'intense'],
    highlightCuePattern: 'engineered to survive',
    steps: [
      'Step 1: "engineered to survive" = built to withstand · "intense" = severe.',
      'Step 2: Spoken word fitting the blank verbatim → earthquakes.'
    ],
    stepCuePatterns: ['built to withstand', 'earthquakes'],
    answerReveal: 'Verbatim Entry: earthquakes',
    answerCuePattern: 'earthquakes'
  },
  {
    id: 'ep02-en-s40-part4-step4-intro',
    startSec: 1122,
    kind: 'statement',
    eyebrow: 'PART 4 GPS BLUEPRINT · STEP 4',
    headline: 'Ultimate Defensive Maneuver: Always Track 1 Question Ahead',
    lines: [
      'Cracking paraphrases in real time works like a systematic code',
      'Step 4 defense: train eyes to monitor Q34 and Q35 simultaneously',
      'Why watch two blanks at once? To stop a single miss cascading'
    ],
    lineCuePatterns: ['systematic code', 'one question ahead', 'simultaneously']
  },
  {
    id: 'ep02-en-s41-part4-step4-cascade',
    startSec: 1150,
    kind: 'comparison',
    eyebrow: 'WHY DUAL TRACKING SAVES YOUR SCORE',
    headline: 'Single-Blank Tunnel Vision vs. Horizon Protection',
    leftTitle: 'Tunnel Vision (Q34 Only)',
    rightTitle: 'One Eye on Q35 Horizon',
    rows: [
      { label: 'Missed Q34', left: 'Waits indefinitely for Q34 trigger', right: 'Instantly hears Q35 paraphrase trigger' },
      { label: 'Damage', left: 'Loses Q34, Q35 & Q36 scrambling', right: 'Accepts 1 drop cleanly & saves test' }
    ],
    revealCuePatterns: ['waiting indefinitely', 'miss 34']
  },
  {
    id: 'ep02-en-s42-bridge-to-makeovers',
    startSec: 1176,
    kind: 'statement',
    eyebrow: 'FROM BLUEPRINTS TO LIVE MAKEOVERS',
    headline: 'Accept One Loss Fast — Now Test Every Trap Live',
    lines: [
      'When Q35’s trigger lands, Q34 is gone — move forward immediately',
      'Now apply every framework to three realistic IELTS makeovers',
      'Makeover 1: Part 3 Multi-Speaker "Polite Rejection Trap"'
    ],
    lineCuePatterns: ['horizon', 'accept the loss', 'makeovers']
  },

  // ── 1206..1402s: Makeover 1 — Part 3 Polite Rejection Trap ────────────────────
  {
    id: 'ep02-en-s43-makeover1-setup',
    startSec: 1206,
    kind: 'diagram',
    eyebrow: 'WORKED MAKEOVER 1 · PART 3 POLITE REJECTION TRAP',
    headline: 'Sam & Priya: What Do They Decide to Remove?',
    nodes: [
      { step: 'A', title: 'Financial Budget', detail: 'Budget breakdown table for rooftop farms' },
      { step: 'B', title: 'Historical Timeline', detail: 'History of 19th-century rooftop gardens' },
      { step: 'C', title: 'Restaurant Interviews', detail: 'Interviews with local restaurant owners' }
    ],
    revealCuePatterns: ['option a', 'option b', 'rooftop gardens']
  },
  {
    id: 'ep02-en-s44-all-options-baited',
    startSec: 1234,
    kind: 'comparison',
    eyebrow: 'MAKEOVER 1 · WHY BAND 6.5 FALLS FOR BAIT',
    headline: 'Every Single Option Gets Mentioned Out Loud',
    leftTitle: 'Band 6.5 Literal Bait',
    rightTitle: 'Actual Exam Trap',
    rows: [
      { label: 'Bait C', left: 'Hears "chef interviews" → clicks C fast', right: 'Mentioning an option never proves agreement' },
      { label: 'Bait A', left: 'Hears "cost figures" → clicks A fast', right: 'Passive matching walks straight into trap' }
    ],
    revealCuePatterns: ['chef interviews', 'cost figures']
  },
  {
    id: 'ep02-en-s45-polite-disagreement-culture',
    startSec: 1260,
    kind: 'statement',
    eyebrow: 'BRITISH & AUSTRALIAN ACADEMIC CULTURE',
    headline: 'Track Attitude & Consensus Beneath Polite Disagreement',
    lines: [
      'Band 8.5 dissects speaker attitude and consensus, not raw words',
      'British & Australian academia softens disagreement politely',
      'Speakers rarely say "No, terrible idea" — listen for soft pivots'
    ],
    lineCuePatterns: ['band 8\\.5', 'attitude and consensus', 'terrible idea']
  },
  {
    id: 'ep02-en-s46-sam-suggests-c',
    startSec: 1288,
    kind: 'worked_example',
    eyebrow: 'MAKEOVER 1 · TURN 1 (SAM PROPOSES C)',
    headline: 'Do NOT Click Option C When Sam First Suggests It',
    prompt: 'Sam: "I thought about cutting the chef interviews — audio quality is rough."',
    statement: 'Nervous test-takers hear Option C mentioned and stop listening too early.',
    highlightWords: ['wait for agreement'],
    highlightCuePattern: 'wait for agreement',
    steps: [
      'Step 1: Sam suggests cutting chef interviews (Option C).',
      'Step 2: Hold fire — one speaker’s suggestion is NOT consensus.'
    ],
    stepCuePatterns: ['cutting the chef interviews', 'wait for agreement'],
    answerReveal: 'Wait for Priya’s Response Before Clicking Anything',
    answerCuePattern: 'wait for agreement'
  },
  {
    id: 'ep02-en-s47-priya-protects-c',
    startSec: 1314,
    kind: 'worked_example',
    eyebrow: 'MAKEOVER 1 · TURN 2 (PRIYA PROTECTS C, FLOATS A)',
    headline: 'Polite Rejection Kills C — Now Hold Through Option A',
    prompt: 'Priya: "Oh no, keep those (tutor wants field data). What about cost figures?"',
    statement: 'Priya protects Option C and pivots toward cutting Option A.',
    highlightWords: ['keep those', 'cost figures'],
    highlightCuePattern: 'keep those',
    steps: [
      'Step 1: "Keep those" eliminates Option C immediately.',
      'Step 2: Priya floats cost figures (Option A) — wait for Sam’s reply!'
    ],
    stepCuePatterns: ['option c is eliminated', 'hold the line'],
    answerReveal: 'C Eliminated · A Pending Sam’s Counter-Response',
    answerCuePattern: 'hold the line'
  },
  {
    id: 'ep02-en-s48-sam-protects-a',
    startSec: 1340,
    kind: 'worked_example',
    eyebrow: 'MAKEOVER 1 · TURN 3 (FINAL NEGOTIATION)',
    headline: 'Sam Responds on Option A — Wait for Mutual Agreement',
    prompt: 'Target: What do Sam & Priya mutually agree to remove?',
    statement: 'Listen as Sam defends the budget table and floats a third candidate section.',
    highlightWords: ['defends the budget table'],
    highlightOffsetSec: 4.5,
    steps: [
      'Step 1: Sam defends Option A ("nobody will believe they are viable without it") → A eliminated.',
      'Step 2: Sam floats 19th-century gardens → Priya says "Good call! Drop the background section".'
    ],
    stepOffsetsSec: [5.5, 22.0],
    answerReveal: 'Consensus Locked: Option B (Drop Background = Historical Timeline)',
    answerOffsetSec: 23.5,
    answerCuePattern: 'background section'
  },
  {
    id: 'ep02-en-s49-makeover1-arc-takeaway',
    startSec: 1370,
    kind: 'comparison',
    eyebrow: 'MAKEOVER 1 · NEGOTIATION ARC TAKEAWAY',
    headline: 'Chasing Isolated Nouns vs. Tracking the Full Negotiation Arc',
    leftTitle: 'Band 6.5 Listener',
    rightTitle: 'Band 8.5 Listener',
    rows: [
      { label: 'Focus', left: 'Chases isolated nouns (C, then A)', right: 'Eliminates C → eliminates A → locks B' },
      { label: 'Answer', left: 'Fails on polite rejection bait', right: 'Undeniably Option B via paraphrase' }
    ],
    revealCuePatterns: ['undeniably b', 'isolated nouns']
  },

  // ── 1400..1574s: Makeover 2 — Part 4 Ancient Roman Concrete ───────────────────
  {
    id: 'ep02-en-s50-roman-prompt',
    startSec: 1400,
    kind: 'statement',
    eyebrow: 'WORKED MAKEOVER 2 · PART 4 LECTURE NOTES',
    headline: 'Ancient Roman Concrete: Inspect Blank 36 First',
    lines: [
      'Classic IELTS Part 4 topic: ancient Roman maritime engineering',
      'Prompt: "Volcanic ash reacted with seawater to seal tiny [36] ___ automatically"',
      'Strict cap: ONE WORD ONLY — now listen to the lecture track'
    ],
    lineCuePatterns: ['ancient roman concrete', 'seal tiny', 'one word only']
  },
  {
    id: 'ep02-en-s51-roman-audio',
    startSec: 1428,
    kind: 'worked_example',
    eyebrow: 'MAKEOVER 2 · SPOKEN LECTURE TRACK',
    headline: 'Not One Trigger Phrase Matches the Printed Note Verbatim',
    prompt: 'Audio: "...when ocean water seeped inside, crystals naturally filled microscopic cracks..."',
    statement: 'If you wait to hear "seal tiny automatically", you will hear nothing at all.',
    highlightWords: ['ocean water', 'microscopic'],
    highlightCuePattern: 'ocean water',
    steps: [
      'Step 1: Listen past modern Portland cement to Roman maritime concrete.',
      'Step 2: Map "naturally filled microscopic cracks" + "self-healing".'
    ],
    stepCuePatterns: ['portland cement', 'microscopic cracks'],
    answerReveal: 'Masterclass in Dynamic Paraphrase Mapping',
    answerCuePattern: 'paraphrase mapping'
  },
  {
    id: 'ep02-en-s52-roman-paraphrase-matrix',
    startSec: 1456,
    kind: 'comparison',
    eyebrow: 'MAKEOVER 2 · PARAPHRASE MATRIX',
    headline: 'Every Cue Around Blank 36 Was Disguised — Except the Target Word',
    leftTitle: 'Printed Note Phrase',
    rightTitle: 'Spoken Lecture Terrain',
    rows: [
      { label: 'Trigger 1', left: 'reacted with seawater', right: 'when ocean water seeped inside' },
      { label: 'Trigger 2', left: 'seal tiny [36]', right: 'naturally filled microscopic CRACKS' },
      { label: 'Trigger 3', left: 'automatically', right: 'making the structure self-healing' }
    ],
    revealCuePatterns: ['ocean water', 'microscopic', 'cracks']
  },
  {
    id: 'ep02-en-s53-plural-s-cracks-why',
    startSec: 1484,
    kind: 'statement',
    eyebrow: 'CRITICAL INSIGHT · THE PLURAL -S',
    headline: 'Why the Final -s on "Cracks" Is Mathematically Devastating',
    lines: [
      'Verbatim spoken word nestled inside the matrix: "cracks"',
      'Seems trivial, yet dropping one -s ruins marks you legitimately earned',
      'Why does IELTS enforce that final -s so ruthlessly?'
    ],
    lineCuePatterns: ['plural s', 'trivial', 'devastating']
  },
  {
    id: 'ep02-en-s54-seal-tiny-grammar',
    startSec: 1512,
    kind: 'worked_example',
    eyebrow: 'GRAMMAR SLOT ENFORCEMENT',
    headline: 'Zero Article Before "Tiny" Demands Plural "Cracks"',
    prompt: 'Grammar slot: "...to seal tiny _____ automatically."',
    statement: 'There is NO "a" or "the" before "tiny" — singular countable "crack" is broken.',
    highlightWords: ['no article', 'tiny'],
    highlightCuePattern: 'no article',
    steps: [
      'Step 1: IELTS tests grammar awareness simultaneously with listening.',
      'Step 2: You cannot grammatically say "seal tiny crack".'
    ],
    stepCuePatterns: ['grammatical awareness', 'seal tiny crack'],
    answerReveal: 'Grammar Slot Absolutely Demands a Plural Noun',
    answerCuePattern: 'seal tiny crack'
  },
  {
    id: 'ep02-en-s55-binary-zero-credit',
    startSec: 1542,
    kind: 'comparison',
    eyebrow: 'ZERO PARTIAL CREDIT REALITY',
    headline: 'Exact Morphological Match ("cracks") or Instant Zero',
    leftTitle: 'Typed "crack" (Singular)',
    rightTitle: 'Typed "cracks" (Plural)',
    rows: [
      { label: 'Score', left: '0 points — zero partial credit', right: 'Full 1.0 mark' },
      { label: 'Lesson', left: 'Broken grammar fails binary check', right: 'Step-1 grammar tagging saves the mark' }
    ],
    revealCuePatterns: ['zero points', 'binary outcome']
  },

  // ── 1572..1736s: Makeover 3 — Part 3 Matching Evaluation (Henderson) ──────────
  {
    id: 'ep02-en-s56-makeover3-options',
    startSec: 1572,
    kind: 'diagram',
    eyebrow: 'WORKED MAKEOVER 3 · PART 3 MATCHING TASK',
    headline: 'Evaluating Q26: The Henderson Report (4 Options)',
    nodes: [
      { step: 'A · B', title: 'Outdated · Small Sample', detail: 'A: too outdated · B: sample size too small' },
      { step: 'C · D', title: 'No Proof · Biased Funding', detail: 'C: lacks statistical proof · D: biased funding' }
    ],
    revealCuePatterns: ['matching task', 'evaluating']
  },
  {
    id: 'ep02-en-s57-henderson-transcript',
    startSec: 1602,
    kind: 'worked_example',
    eyebrow: 'MAKEOVER 3 · HENDERSON REPORT AUDIO',
    headline: 'Two Positive Concessions Followed by One Fatal Flaw',
    prompt: 'Item to evaluate: Q26 — The Henderson Report',
    statement: '"Henderson’s paper is recent and includes plenty of charts, though in the appendix they only surveyed 14 factories — hardly enough to generalize."',
    highlightWords: ['recent', 'plenty of charts', '14 factories'],
    highlightCuePattern: 'recent',
    steps: [
      'Step 1: Speaker concedes "recent" + "plenty of charts" first.',
      'Step 2: Pivot "though" reveals only 14 factories surveyed nationwide.'
    ],
    stepCuePatterns: ['plenty of charts', '14 factories'],
    answerReveal: 'Watch How Anchoring Bias Trips Band 6.5 Listeners',
    answerCuePattern: 'anchoring bias'
  },
  {
    id: 'ep02-en-s58-henderson-anchoring-trap',
    startSec: 1632,
    kind: 'comparison',
    eyebrow: 'MAKEOVER 3 · BAND 6.5 ANCHORING TRAP',
    headline: 'Why Opposites Confuse Band 6.5 Listeners',
    leftTitle: 'Audio Concession',
    rightTitle: 'Band 6.5 Trap vs. Smart Elimination',
    rows: [
      { label: '"recent"', left: 'Opposite of Option A (too outdated)', right: 'Confuses Band 6.5 → should eliminate A!' },
      { label: '"plenty of charts"', left: 'Opposite of Option C (lacks proof)', right: 'Confuses Band 6.5 → should eliminate C!' }
    ],
    revealCuePatterns: ['recent', 'plenty of charts']
  },
  {
    id: 'ep02-en-s59-henderson-band85-win',
    startSec: 1660,
    kind: 'worked_example',
    eyebrow: 'MAKEOVER 3 · BAND 8.5 CONCEPTUAL LINK',
    headline: 'Link "14 Factories · Hardly Generalize" to the Evaluation Category',
    prompt: 'Audio: "...only surveyed 14 factories, hardly enough to generalize nationwide."',
    statement: 'Band 8.5 maps real-world clues directly onto academic evaluation categories.',
    highlightWords: ['14 factories', 'hardly enough'],
    highlightCuePattern: '14 factories',
    steps: [
      'Step 1: "14 factories" maps cleanly to academic "sample size".',
      'Step 2: "hardly enough to generalize" maps directly to "too small".'
    ],
    stepCuePatterns: ['sample size', 'too small|to small'],
    answerReveal: 'Confirmed Match for Q26: Option B (A & C Eliminated)',
    answerCuePattern: 'eliminate options'
  },
  {
    id: 'ep02-en-s60a-concession-sleight',
    startSec: 1690,
    kind: 'statement',
    eyebrow: 'MAKEOVER 3 TAKEAWAY',
    headline: 'Concessions Eliminate Distractors Before the Fatal Flaw',
    lines: [
      'Speaker concedes positive points before delivering the fatal flaw',
      'Charts and recency scream for attention while the flaw hides in the appendix',
      'Classic Part 3 sleight of hand — navigate the contrast calmly'
    ],
    lineCuePatterns: ['fatal flaw', 'appendix', 'sleight of hand|slide of hand']
  },
  {
    id: 'ep02-en-s60b-internal-l1-traps',
    startSec: 1716,
    kind: 'statement',
    eyebrow: 'SHIFT TO INTERNAL BRAIN TRAPS',
    headline: 'What Happens When Your Own Brain Creates the Trap?',
    lines: [
      'External traps use synonyms, grammar & conversational logic',
      'Internal traps come from native-language (L1) auditory wiring',
      'Let’s audit high-frequency pitfalls for native Thai speakers'
    ],
    lineCuePatterns: ['internal traps', 'l1 interference', 'idp']
  },

  // ── 1736..2156s: Thai L1 Interference (Speaker Muting + Academic Spelling) ────
  {
    id: 'ep02-en-s61-trap1-speaker-identity',
    startSec: 1744,
    kind: 'statement',
    eyebrow: 'L1 & COGNITIVE PITFALL 1 · SPEAKER IDENTITY',
    headline: 'Trap 1: Solving the Wrong Speaker’s Opinion Under Stress',
    lines: [
      'IDP Thailand data highlights high-frequency pitfalls for Thai learners',
      'Prompt asks specifically: "What does MAYA think is the biggest weakness?"',
      'In the audio, Liam speaks right before Maya with a crystal-clear opinion'
    ],
    lineCuePatterns: ['speaker identity', 'mechanism', 'specific speaker']
  },
  {
    id: 'ep02-en-s62-dopamine-wrong-puzzle',
    startSec: 1772,
    kind: 'worked_example',
    eyebrow: 'HOW SPEAKER CONFUSION HAPPENS',
    headline: 'The Dopamine Surge of Solving the Wrong Puzzle',
    prompt: 'Prompt: "What does MAYA think?"  |  Audio: Liam gives a strong opinion first',
    statement: 'Under time pressure, brains rush to lock onto the first clear opinion comprehended.',
    highlightWords: ['wrong puzzle'],
    highlightCuePattern: 'first clear opinion',
    steps: [
      'Step 1: Candidate understands Liam perfectly and clicks the matching option.',
      'Step 2: Feels dopamine relief — completely forgetting the stem asked for MAYA!'
    ],
    stepCuePatterns: ['liam\'s words', 'wrong puzzle'],
    answerReveal: 'Understanding Liam Perfectly Still Solves the Wrong Puzzle',
    answerCuePattern: 'liam'
  },
  {
    id: 'ep02-en-s62b-aggressive-filtering',
    startSec: 1800,
    kind: 'statement',
    eyebrow: 'SPEAKER IDENTITY FIX · CALIBRATION',
    headline: 'Defeat Wrong-Person Traps With Aggressive Voice Filtering',
    lines: [
      'IELTS rewards you with zero for understanding the wrong speaker',
      'Fix: use the first 10 seconds of the preamble to map voices',
      'Explicitly tag gender and vocal tone to every printed name'
    ],
    lineCuePatterns: ['wrong person', 'first 10 seconds', 'gender and tone']
  },
  {
    id: 'ep02-en-s63-voice-mapping-10sec',
    startSec: 1828,
    kind: 'diagram',
    eyebrow: 'SPEAKER IDENTITY FIX · FIRST 10 SECONDS',
    headline: 'Calibrate Voice-to-Name Mapping During the Preamble',
    nodes: [
      { step: '01', title: 'First 10 Seconds', detail: 'Map gender & tone to every printed name immediately' },
      { step: '02', title: 'Voice Roster', detail: 'Maya (female) · Liam (male) · Dr. Patel (tutor)' },
      { step: '03', title: 'Mental Mute', detail: 'When prompt asks for Maya, mentally mute Liam' }
    ],
    revealCuePatterns: ['female voice', 'dr\\. patel', 'mentally mute']
  },
  {
    id: 'ep02-en-s64-mental-muting-exception',
    startSec: 1856,
    kind: 'comparison',
    eyebrow: 'THE ONE EXCEPTION TO MENTAL MUTING',
    headline: 'Mute Non-Target Speakers — Unless Target Explicitly Agrees',
    leftTitle: 'Target Explicitly Agrees',
    rightTitle: 'Target Disagrees / Pivots',
    rows: [
      { label: 'Audio', left: 'Maya: "Yes, exactly — I totally agree!"', right: 'Maya disagrees or shifts to funding' },
      { label: 'Rule', left: 'Liam’s claim retroactively becomes Maya’s', right: 'Liam’s whole monologue was a weaponized trap' }
    ],
    revealCuePatterns: ['totally agree', 'wrong option']
  },
  {
    id: 'ep02-en-s65-spelling-minefield-intro',
    startSec: 1884,
    kind: 'statement',
    eyebrow: 'L1 PITFALL 2 · ACADEMIC SPELLING MINEFIELD',
    headline: 'Your Ear Caught the Word — Can Your Hand Produce Every Letter?',
    lines: [
      'Mental muting takes discipline — yet one final hurdle still awaits',
      'Academic spelling trips thousands of high-comprehension candidates',
      'Hardest for Thai speakers due to phonetic rhythm, not lack of study'
    ],
    lineCuePatterns: ['real discipline', 'mechanical hurdle', 'spelling']
  },
  {
    id: 'ep02-en-s65b-thai-phonetic-root',
    startSec: 1912,
    kind: 'statement',
    eyebrow: 'WHY SPELLING HITS THAI SPEAKERS HARD',
    headline: 'Not Lack of Memorization — Fundamental Phonetic Rhythm',
    lines: [
      'Complex academic suffixes & unstressed vowels trigger silent typos',
      'Patterns do not map cleanly onto Thai phonetic structure',
      'Root cause: English is stress-timed, compressing unstressed syllables'
    ],
    lineCuePatterns: ['academic suffixes', 'memorization', 'rhythm']
  },
  {
    id: 'ep02-en-s66-stress-timed-vs-syllable',
    startSec: 1938,
    kind: 'comparison',
    eyebrow: 'LINGUISTIC ROOT CAUSE · SCHWA REDUCTION',
    headline: 'English Stress-Timed Schwas vs. Thai Syllable-Timed Tones',
    leftTitle: 'English (Stress-Timed)',
    rightTitle: 'Thai (Syllable-Timed & Tonal)',
    rows: [
      { label: 'Rhythm', left: 'Compresses unstressed vowels into neutral schwa', right: 'Every syllable keeps distinct clarity & pitch' },
      { label: 'Effect', left: 'Rapid lectures slur middle letters together', right: 'Tonal ear struggles to reconstruct swallowed vowels' }
    ],
    revealCuePatterns: ['schwa', 'tonal language']
  },
  {
    id: 'ep02-en-s67-slurring-archaeology',
    startSec: 1966,
    kind: 'worked_example',
    eyebrow: 'SCHWA IN ACTION · SLURRED MIDDLE VOWELS',
    headline: 'How Rapid English Lectures Blur "Archaeology"',
    prompt: 'Spoken rapidly in lecture: middle "-aeo-" mashes into one neutral vowel',
    statement: 'Non-native ears tuned to distinct syllables struggle when English slurs middle letters.',
    highlightWords: ['slurs', 'archaeology'],
    highlightCuePattern: 'slurring',
    steps: [
      'Step 1: English compresses unstressed letters to fit a rhythmic beat.',
      'Step 2: In "archaeology", middle "-aeo-" mashes into one neutral sound.'
    ],
    stepCuePatterns: ['slurring', 'archaeology'],
    answerReveal: 'Swallowed Unstressed Letters Create Silent Spelling Traps',
    answerCuePattern: 'archaeology'
  },
  {
    id: 'ep02-en-s67b-single-letter-zero',
    startSec: 1994,
    kind: 'statement',
    eyebrow: 'ZERO PARTIAL CREDIT FOR SPELLING TYPOS',
    headline: 'One Dropped Silent Letter Still Costs the Full 1.0 Mark',
    lines: [
      'UK spelling uses A-R-C-H-A-E-O-L-O-G-Y (note: IELTS accepts US "archeology")',
      'Any genuine dropped silent letter (e.g., "archaelogy", "enviroment") earns 0',
      'Next: audit 5 high-risk Part 4 academic words letter by letter'
    ],
    lineCuePatterns: ['a-r-c-h-e-o-l-o-g-y', 'entire 1\\.0 mark', 'five incredibly lethal']
  },
  {
    id: 'ep02-en-s68-lethal-words-12',
    startSec: 2022,
    kind: 'diagram',
    eyebrow: '5 LETHAL PART 4 SPELLING WORDS · #1 & #2',
    headline: 'Audit Your Exact Letters: Archaeology & Hypothesis',
    nodes: [
      { step: '01', title: 'archaeology', detail: 'Keep the hidden A before E: A-R-C-H-A-E-O-L-O-G-Y' },
      { step: '02', title: 'hypothesis', detail: 'No I in middle, no E at end: H-Y-P-O-T-H-E-S-I-S' }
    ],
    revealCuePatterns: ['a-r-c-h-a-e-o-l-o-g-y', 'hypothesis']
  },
  {
    id: 'ep02-en-s69-lethal-words-3',
    startSec: 2050,
    kind: 'worked_example',
    eyebrow: '5 LETHAL PART 4 SPELLING WORDS · #3',
    headline: 'Phenomenon: The Schwa Traps "E" Into Looking Like "I"',
    prompt: 'Common mistake: P-H-E-N-O-M-I-N-O-N (wrong!)',
    statement: 'Neutral schwa obscures the middle E and both O vowels under exam speed.',
    highlightWords: ['P-H-E-N-O-M-E-N-O-N'],
    highlightCuePattern: 'phenomenon',
    steps: [
      'Step 1: Spot the trap — middle vowel is E, never I.',
      'Step 2: Verify exact sequence: P-H-E-N-O-M-E-N-O-N.'
    ],
    stepCuePatterns: ['used an i', 'p-h-e-n-o-m-e-n-o-n'],
    answerReveal: 'Exact Spelling: P-H-E-N-O-M-E-N-O-N',
    answerCuePattern: 'p-h-e-n-o-m-e-n-o-n'
  },
  {
    id: 'ep02-en-s70-lethal-words-45',
    startSec: 2080,
    kind: 'worked_example',
    eyebrow: '5 LETHAL PART 4 SPELLING WORDS · #4',
    headline: 'Word #4: Sustainability — Keep the Hidden "A" in Sustain',
    prompt: 'Spoken rapidly: suffix "-ability" is clear, yet "-tain-" compresses',
    statement: 'Under exam pressure, candidates routinely drop the A inside "sustain".',
    highlightWords: ['A inside'],
    highlightCuePattern: 'sustain',
    steps: [
      'Step 1: Verify the root first: S-U-S-T-A-I-N (keep A-I intact).',
      'Step 2: Attach the suffix cleanly: S-U-S-T-A-I-N-A-B-I-L-I-T-Y.'
    ],
    stepCuePatterns: ['sustain', 's-u-s-t'],
    answerReveal: 'Exact Spelling: S-U-S-T-A-I-N-A-B-I-L-I-T-Y',
    answerCuePattern: 's-u-s-t'
  },
  {
    id: 'ep02-en-s70b-architecture-trap',
    startSec: 2106,
    kind: 'worked_example',
    eyebrow: '5 LETHAL PART 4 SPELLING WORDS · #5',
    headline: 'Word #5: Architecture — Watch CH (/k/) & Interior Vowels',
    prompt: 'Tricky cluster: CH sounds like /k/, followed by I before T and E before C',
    statement: 'Dropping even one unstressed interior vowel costs the entire mark.',
    highlightWords: ['CH', 'interior vowel'],
    highlightCuePattern: 'architecture',
    steps: [
      'Step 1: Remember CH makes the hard /k/ sound (A-R-C-H-I-).',
      'Step 2: Verify exact ending: T-E-C-T-U-R-E.'
    ],
    stepCuePatterns: ['architecture', 'a-r-c-h-i'],
    answerReveal: 'Exact Spelling: A-R-C-H-I-T-E-C-T-U-R-E',
    answerCuePattern: 'a-r-c-h-i'
  },
  {
    id: 'ep02-en-s71-admin-precision',
    startSec: 2130,
    kind: 'statement',
    eyebrow: 'THE TRAGEDY OF IELTS LISTENING',
    headline: 'IELTS Is Both a Language Test & Administrative Precision Test',
    lines: [
      'Huge score drops happen despite 100% lecture comprehension',
      'Knowing the exact concept earns zero if one typed letter is wrong',
      'Now put your defensive listening precision to the live test'
    ],
    lineCuePatterns: ['administrative', 'comprehension', 'tragedy of ielts']
  },

  // ── 2156..2408s: Two Interactive Audio Drills (STRICTLY POST-PAUSE REVEALS!) ──
  {
    id: 'ep02-en-s72-drills-intro',
    startSec: 2160,
    kind: 'statement',
    eyebrow: 'INTERACTIVE AUDIO DRILLS · HOT SEAT',
    headline: 'Force Your Brain to Experience Live Misdirection',
    lines: [
      'Theory time is over — step directly into the hot seat',
      'Active practice is the only way to wire defensive neural pathways',
      'Hear the prompt, play the clip, pause briefly & lock your answer'
    ],
    lineCuePatterns: ['theory time is over', 'hot seat', 'misdirection']
  },
  {
    id: 'ep02-en-s73-drill-a-setup',
    startSec: 2190,
    kind: 'statement',
    eyebrow: 'DRILL A · PART 3 AGREEMENT ("THE LAB SOFTWARE")',
    headline: 'Prepare Your Parameter: What Problem Did BOTH Experience?',
    lines: [
      'Lock your answer mentally during the pause before the expert reveals',
      'Scenario: Two students reviewing their recent science lab software',
      'Target parameter: shared PROBLEM experienced by BOTH students'
    ],
    lineCuePatterns: ['mentally lock in', 'drill a', 'both students experience']
  },
  {
    id: 'ep02-en-s74-drill-a-audio-reveal',
    startSec: 2216,
    kind: 'worked_example',
    eyebrow: 'DRILL A · LIVE SIMULATION & POST-PAUSE REVEAL',
    headline: 'Track Negative Problem vs. Positive Distractors',
    prompt: 'Prompt: "What problem did BOTH students experience?"',
    statement: 'Listen across both speakers and separate complaints from praise before locking your answer.',
    highlightWords: ['complaints from praise'],
    highlightOffsetSec: 4.0,
    steps: [
      'Step 1: Student A had a clunky login screen, yet calls graphing engine "super smooth".',
      'Step 2: Student B wasted 10 mins signing in, yet says charts "saved us hours".'
    ],
    stepOffsetsSec: [6.0, 12.0],
    answerReveal: 'Confirmed Mutual Problem: Difficulty Logging In / Login Process',
    answerOffsetSec: 21.8
  },
  {
    id: 'ep02-en-s75-drill-a-debrief-1',
    startSec: 2242,
    kind: 'comparison',
    eyebrow: 'DRILL A · WHY TECHNICAL BUZZWORDS WERE BAIT',
    headline: 'Both Students Liked the Graphing Engine & Charts',
    leftTitle: 'Passive Band 6.5 Trap',
    rightTitle: 'Actual Spoken Sentiment',
    rows: [
      { label: 'Graphing Engine', left: 'Sounds technical → grabs as topic', right: 'Student A: "actually super smooth" (+)' },
      { label: 'Charts', left: 'Sounds academic → grabs as topic', right: 'Student B: "saved us hours" (+)' }
    ],
    revealCuePatterns: ['graphing engine', 'problem they experienced']
  },
  {
    id: 'ep02-en-s76-drill-a-valence',
    startSec: 2272,
    kind: 'statement',
    eyebrow: 'DRILL A · VALENCE TRACKING TAKEAWAY',
    headline: 'Track Positive vs. Negative Valence — Not Just Vocabulary',
    lines: [
      'Only shared negative experience: clunky login + 10 mins signing in',
      'High-band listening tracks emotional valence (+ vs −), not nouns',
      'Next up: Drill B — Part 4 Paraphrase ("High-Altitude Birds")'
    ],
    lineCuePatterns: ['clunky login', 'valence', 'drill b']
  },
  {
    id: 'ep02-en-s77-drill-b-birds',
    startSec: 2302,
    kind: 'worked_example',
    eyebrow: 'DRILL B · PART 4 PARAPHRASE ("HIGH-ALTITUDE BIRDS")',
    headline: 'Listen & Lock Exact ONE WORD ONLY Entry',
    prompt: 'ONE WORD ONLY · "High-altitude birds adapt by enlarging their _____."',
    statement: 'Track the paraphrased lecture sentence and verify exact singular vs. plural form.',
    highlightWords: ['ONE WORD ONLY'],
    highlightOffsetSec: 8.5,
    steps: [
      'Step 1: Lecture cue — "Species living above 4,000 meters evolve significantly bigger..."',
      'Step 2: Map paraphrases: adapt = evolve · enlarging = significantly bigger.'
    ],
    stepOffsetsSec: [14.0, 21.0],
    answerReveal: 'Verified Verbatim Entry: HEARTS (Plural H-E-A-R-T-S)',
    answerOffsetSec: 26.8
  },
  {
    id: 'ep02-en-s78-drill-b-paraphrase',
    startSec: 2332,
    kind: 'comparison',
    eyebrow: 'DRILL B · PARAPHRASE BREAKDOWN',
    headline: 'Exact Paraphrase Links — Yet Many Shout Singular "Heart"',
    leftTitle: 'Printed Prompt',
    rightTitle: 'Spoken Lecture',
    rows: [
      { label: 'Verb', left: 'adapt by enlarging', right: 'evolve significantly bigger' },
      { label: 'Trap', left: 'Tempted to write singular "heart"', right: 'Exact spoken plural = "hearts"' }
    ],
    revealCuePatterns: ['significantly bigger', 'heart singular']
  },
  {
    id: 'ep02-en-s79-drill-b-plural-logic',
    startSec: 2362,
    kind: 'worked_example',
    eyebrow: 'DRILL B · GRAMMATICAL PERIMETER CHECK',
    headline: 'Plural Subject ("Birds ... Their") Forces Plural "Hearts"',
    prompt: '"High-altitude birds (plural) adapt by enlarging their (plural) _____."',
    statement: 'One bird has one heart; multiple birds have multiple hearts — singular "heart" gets 0.',
    highlightWords: ['birds', 'their'],
    highlightCuePattern: 'birds',
    steps: [
      'Step 1: Writing singular "heart" gets zero points — fails grammar & audio.',
      'Step 2: Multiple birds → multiple hearts → exact plural H-E-A-R-T-S.'
    ],
    stepCuePatterns: ['zero points', 'multiple hearts'],
    answerReveal: 'Plural Context + Exact Spoken Form = HEARTS',
    answerCuePattern: 'multiple hearts'
  },

  // ── 2394..2744s: Exam-Day Pacing, Recovery, Passive→Active & 2-Min Audit ──────
  {
    id: 'ep02-en-s80-detective-stamina',
    startSec: 2392,
    kind: 'statement',
    eyebrow: 'EXAM-DAY PACING & STAMINA',
    headline: '30 Minutes of Defensive Detective Work Drains Working Memory',
    lines: [
      'Be a detective checking grammatical perimeters, not a stenographer',
      'Playing active defense for 30 uninterrupted minutes is exhausting',
      'Without pacing, working memory short-circuits by Question 35'
    ],
    lineCuePatterns: ['detective', '30 uninterrupted minutes', 'cognitive load']
  },
  {
    id: 'ep02-en-s81-pacing-stamina-bridge',
    startSec: 2422,
    kind: 'statement',
    eyebrow: 'PSYCHOLOGICAL SURVIVAL GUIDE',
    headline: 'Golden Rule of Recovery: Never Dwell on a Missed Question',
    lines: [
      'Strategic pacing is just as vital as vocabulary or grammar',
      'Manage mental stamina and emotional regulation steadily',
      'When you inevitably miss an item — never, ever dwell on it'
    ],
    lineCuePatterns: ['question 35', 'pacing checklist', 'emotional regulation']
  },
  {
    id: 'ep02-en-s82-abandon-q33',
    startSec: 2452,
    kind: 'worked_example',
    eyebrow: 'GOLDEN RULE OF RECOVERY · SUNK-COST TRAP',
    headline: 'Speaker Hits Q34 Heading → Abandon Q33 Instantly',
    prompt: 'Cursor still on Q33 while lecture moves into Q34 bold heading',
    statement: 'Sunk-cost fallacy begs for 3 extra seconds — yet echoic memory decays in 3–4 seconds.',
    highlightWords: ['abandon question 33', 'three to four seconds'],
    highlightCuePattern: 'question 34',
    steps: [
      'Step 1: Spot Q34 bold heading spoken → immediately let Q33 go.',
      'Step 2: Echoic auditory memory vanishes in 3–4 seconds.'
    ],
    stepCuePatterns: ['abandon question 33', 'three to four seconds'],
    answerReveal: 'Let Q33 Go Immediately — Trying to Rewind Costs 4 Marks',
    answerCuePattern: 'sunk cost'
  },
  {
    id: 'ep02-en-s83-drop-the-baton',
    startSec: 2482,
    kind: 'math_board',
    eyebrow: 'THE RELAY-RACE ANALOGY',
    headline: 'Drop the Baton — Lose 1 Mark Instead of 4',
    prompt: 'Economic Cost of Panicking vs. Sprinting Forward to the Next Heading',
    items: [
      { badge: 'Calm Drop', value: '-1 Mark', note: 'Abandon Q33 cleanly, catch Q34–Q36', tone: 'sage' },
      { badge: 'Panic Cascade', value: '-4 Marks', note: 'Rewinding Q33 ruins Q34, Q35 & Q36 too', tone: 'terracotta' }
    ],
    itemCuePatterns: ['one mark', 'four marks'],
    result: {
      label: 'Relay Rule',
      value: 'Sprint Forward',
      explanation: 'Never run backward against the track — sprint to the next heading'
    },
    resultTone: 'gold',
    resultCuePattern: 'four marks'
  },
  {
    id: 'ep02-en-s84-sprint-to-checkpoint',
    startSec: 2512,
    kind: 'statement',
    eyebrow: 'NEXT CHECKPOINT → SYNTAX FLIP',
    headline: 'Sprint to the Next Bold Heading — Then Watch for Syntax Flips',
    lines: [
      'Accept the single penalty and sprint straight to the next heading',
      'Bold headings act as your recovery checkpoints across Part 4',
      'Next advanced Part 4 trap: Passive-to-Active syntactical flips'
    ],
    lineCuePatterns: ['dropping a baton', 'momentum', 'bolded headings']
  },
  {
    id: 'ep02-en-s85-passive-printed-notes',
    startSec: 2542,
    kind: 'comparison',
    eyebrow: 'ADVANCED PART 4 TRAP · PASSIVE VS. ACTIVE',
    headline: 'Printed Notes Use Passive Voice; Lecturers Speak Active Voice',
    leftTitle: 'Printed Note (Passive)',
    rightTitle: 'Spoken Lecture (Active)',
    rows: [
      { label: 'Structure', left: 'Object → Verb → Subject ("was discovered by ___")', right: 'Subject → Verb → Object' },
      { label: 'Example', left: '"The ancient artifact was discovered by ___"', right: '"Professor Lin uncovered the artifact"' }
    ],
    revealCuePatterns: ['syntactical flip', 'passive voice']
  },
  {
    id: 'ep02-en-s86-answer-before-trigger',
    startSec: 2572,
    kind: 'worked_example',
    eyebrow: 'SYNTAX FLIP IN REAL TIME',
    headline: 'Why the Answer Arrives BEFORE the Verbal Trigger',
    prompt: 'Printed: "Artifact was discovered by ___"  |  Audio: "Professor Lin uncovered the artifact"',
    statement: 'Subject and object swap chronological order — passive waiting misses the answer completely.',
    highlightWords: ['Professor Lin', 'before'],
    highlightCuePattern: 'professor lin',
    steps: [
      'Step 1: Waiting for "was discovered by" misses "Professor Lin" spoken earlier.',
      'Step 2: Mentally flip passive equations ahead of time while scanning.'
    ],
    stepCuePatterns: ['before the action verb', 'flip'],
    answerReveal: 'Answer Arrives BEFORE the Verb Trigger in Active Speech',
    answerCuePattern: 'chronological order'
  },
  {
    id: 'ep02-en-s86b-flip-equation-live',
    startSec: 2602,
    kind: 'statement',
    eyebrow: 'LIVE MENTAL ALGEBRA → AUDIO ENDS',
    headline: 'Flip Passive Sentences Mentally — Then Prepare for the Final 2 Mins',
    lines: [
      'Anticipate that the spoken answer may precede the verbal trigger',
      'Flipping passive notes live is like quick mental algebra',
      'Audio ends → compare legacy paper vs. computer review time'
    ],
    lineCuePatterns: ['precede the verbal trigger', 'algebra', 'audio finally ends']
  },
  {
    id: 'ep02-en-s87-2min-computer-reality',
    startSec: 2630,
    kind: 'comparison',
    eyebrow: 'AUDIO ENDS · FINAL 2-MINUTE CHECK',
    headline: 'No 10-Minute Transfer on Computer or Hybrid Listening',
    leftTitle: 'Legacy Paper Test',
    rightTitle: 'Computer / Hybrid Listening',
    rows: [
      { label: 'Review Time', left: '10 minutes to copy paper notes', right: 'Only 2 minutes (120s) at the very end' },
      { label: 'Why', left: 'Manual sheet transfer required', right: 'Answers already typed live on screen' }
    ],
    revealCuePatterns: ['10 minutes', 'two minutes']
  },
  {
    id: 'ep02-en-s88-no-false-memories',
    startSec: 2658,
    kind: 'statement',
    eyebrow: '2-MINUTE DISCIPLINE RULE',
    headline: 'Administrative Precision Only — Never Trust 25-Min-Old Memory',
    lines: [
      'Use 120 seconds strictly for administrative precision, not memory',
      'Echoic memory decayed 25 minutes ago — gut changes invent false memories',
      'Follow three specific mechanical checks instead of second-guessing'
    ],
    lineCuePatterns: ['administrative precision', 'gut feeling', '25 minutes ago']
  },
  {
    id: 'ep02-en-s89-checks-1-and-2',
    startSec: 2688,
    kind: 'comparison',
    eyebrow: 'THE 120-SECOND MECHANICAL AUDIT · CHECKS 1 & 2',
    headline: 'Check 1: Plural -s Fit  |  Check 2: Academic Spelling',
    leftTitle: 'Check 1 · Plural -s Audit',
    rightTitle: 'Check 2 · Spelling Audit',
    rows: [
      { label: 'Action', left: 'Scan every typed noun against prior article', right: 'Check double letters & silent vowels' },
      { label: 'Fix', left: 'Add missing -s or fix glaring grammar clash', right: 'Verify environment (N) & archaeology (A)' }
    ],
    revealCuePatterns: ['plural s', 'academic spelling']
  },
  {
    id: 'ep02-en-s90-check-3-perimeter',
    startSec: 2718,
    kind: 'statement',
    eyebrow: 'THE 120-SECOND MECHANICAL AUDIT · CHECK 3',
    headline: 'Proofread Your Own Data Entry & Secure the Perimeter',
    lines: [
      'Audit silent killers like "environment" (N) and "archaeology" (A)',
      'Check 3: confirm exact data entry — zero stray typos or word-cap slips',
      'Protect every legitimate point you worked hard to earn'
    ],
    lineCuePatterns: ['archaeology', 'proofreading', 'securing the perimeter']
  },

  // ── 2746..2982s: Grand Synthesis & Real-World Critical Listening ──────────────
  {
    id: 'ep02-en-s91-recap-mindset-2026',
    startSec: 2746,
    kind: 'roadmap',
    eyebrow: 'EPISODE 02 RECAP · MINDSET & INTERFACE',
    headline: 'Map vs. Terrain + 2026 Digital Working Memory',
    milestones: [
      { phase: 'MINDSET', title: 'End Vending Matching', detail: 'Replace literal hunting with active paraphrase tracking' },
      { phase: 'ANALOGY', title: 'Map vs. Terrain', detail: 'Treat printed text as conceptual map, not spoken words' },
      { phase: 'INTERFACE', title: '2026 Digital Mode', detail: 'Adapt working memory cleanly to screen-based testing' }
    ],
    revealCuePatterns: ['vending', 'map versus the terrain', '2026 delivery']
  },
  {
    id: 'ep02-en-s92-recap-p3-p4',
    startSec: 2776,
    kind: 'comparison',
    eyebrow: 'EPISODE 02 RECAP · PART 3 & PART 4 SYSTEMS',
    headline: 'Two-Pass 30s Prep + 4-Step Lecture GPS Blueprint',
    leftTitle: 'Part 3 · Two-Pass Prep',
    rightTitle: 'Part 4 · 4-Step GPS',
    rows: [
      { label: 'Focus', left: 'Avoid flooding 7-item short-term memory', right: 'Track predictable lecture architecture' },
      { label: 'Execution', left: 'Stems first → unique contrast words second', right: 'Slots · headings · signposts · 1 Q ahead' }
    ],
    revealCuePatterns: ['part three', 'part 4']
  },
  {
    id: 'ep02-en-s93-recap-traps-l1',
    startSec: 2802,
    kind: 'diagram',
    eyebrow: 'EPISODE 02 RECAP · MAKEOVERS & THAI L1 FIXES',
    headline: 'Polite Rejections, Mandatory Plurals & L1 Defenses',
    nodes: [
      { step: '01', title: 'Makeover Traps', detail: 'Polite rejections · plural -s · anchoring bias' },
      { step: '02', title: 'Speaker Muting', detail: 'Voice-map in 10s & mute non-target speakers' },
      { step: '03', title: 'Schwa Spelling', detail: 'Audit stress-timed spelling hotspots carefully' }
    ],
    revealCuePatterns: ['plural s', 'speaker identity', 'spelling']
  },
  {
    id: 'ep02-en-s94-recap-drills-audit',
    startSec: 2830,
    kind: 'roadmap',
    eyebrow: 'EPISODE 02 RECAP · DRILLS & RECOVERY',
    headline: 'Valence Filtering, Baton Recovery & 2-Minute Audit',
    milestones: [
      { phase: 'DRILLS', title: 'Filter Positives', detail: 'Track sentiment valence & grammatical perimeters' },
      { phase: 'RECOVERY', title: 'Drop the Baton', detail: 'Abandon missed items fast → sprint to next heading' },
      { phase: 'CLOSE', title: '2-Minute Audit', detail: 'Mechanical plural, spelling & data-entry check' }
    ],
    revealCuePatterns: ['positive distractors', 'dropping the baton|drop the baton', 'two-minute mechanical']
  },
  {
    id: 'ep02-en-s95-matrix-clarity',
    startSec: 2856,
    kind: 'statement',
    eyebrow: 'SEEING THE UNDERLYING MATRIX',
    headline: 'Understanding the Architecture Turns Anxiety Into Focus',
    lines: [
      'Once you see the underlying matrix, exam anxiety evaporates into action',
      'Parts 3 & 4 are far more than an isolated visa or university hurdle',
      'At their core, they test how well you track real academic consensus'
    ],
    lineCuePatterns: ['underlying matrix', 'evaporates into action', 'isolated academic']
  },
  {
    id: 'ep02-en-s96-subtle-bias-real-life',
    startSec: 2886,
    kind: 'diagram',
    eyebrow: 'BEYOND THE EXAM ROOM',
    headline: 'Navigating Nuanced Paraphrasing & Subtle Bias in Real Life',
    nodes: [
      { step: '01', title: 'Tone & Bias', detail: 'Detect subtle biases beneath polished tone' },
      { step: '02', title: 'Weak Arguments', detail: 'Politely evaluate and negotiate complex claims' },
      { step: '03', title: 'Nuanced Speech', detail: 'Real people paraphrase — rarely binary wording' }
    ],
    revealCuePatterns: ['subtle biases', 'weak arguments', 'real life']
  },
  {
    id: 'ep02-en-s97a-media-agendas',
    startSec: 2914,
    kind: 'comparison',
    eyebrow: 'MODERN CRITICAL LISTENING · MEDIA',
    headline: 'Passive Buzzword Hearing vs. Active Agenda Tracking',
    leftTitle: 'Band 6.5 Passive Habit',
    rightTitle: 'Band 8.5 Active Tracking',
    rows: [
      { label: 'Debates', left: 'Waits passively for familiar buzzwords', right: 'Tracks paraphrased underlying agendas' },
      { label: 'Skill', left: 'Surface-level word matching', right: 'Critical analysis of real intent' }
    ],
    revealCuePatterns: ['buzzwords', 'underlying agendas']
  },
  {
    id: 'ep02-en-s97b-corporate-meetings',
    startSec: 2936,
    kind: 'statement',
    eyebrow: 'MODERN CRITICAL LISTENING · BOARDROOMS',
    headline: 'Spot Polite Rejections in High-Stakes Corporate Meetings',
    lines: [
      'Never assume a project is approved just because someone sounded polite',
      'Map who actually agreed to what before committing',
      'Defend yourself against media spin and corporate misdirection'
    ],
    lineCuePatterns: ['corporate business meeting', 'actually agreed', 'media spin']
  },
  {
    id: 'ep02-en-s98-closing-consensus',
    startSec: 2960,
    kind: 'hero',
    eyebrow: 'FINAL TAKEAWAY · EP 02 COMPLETE',
    headline: 'Wait for Consensus Before Writing Anything Down',
    badge: 'Track the Matrix',
    subline: 'Defend yourself against exam traps, media spin, and corporate misdirection.',
    metrics: [
      { label: 'PRECISION', value: 'Critical Ear', note: 'Listen to the modern world defensively' },
      { label: 'PRACTICE', value: 'Track Matrix', note: 'Apply two-pass & GPS blueprints live' },
      { label: 'GOLDEN RULE', value: 'Verify First', note: 'Check who agrees before locking an answer' }
    ],
    revealCuePatterns: ['practice tests', 'keep learning', 'cut the budget']
  }
];

compileEpisodeStoryboard({
  episodeId: 'ielts-listening-academic',
  epNumber: 'EP 02',
  lang: 'en',
  title: 'Listening Parts 3–4: Academic Discussions, Lectures & Paraphrase Tracking (EN)',
  targetBadge: 'Band 8.0+',
  headerLabel: 'IELTS  /  EP 02 LISTENING P3–4  •  EN',
  transcriptPath: path.join(REPO_ROOT, 'qa-reports/transcripts/ielts-listening-academic-en.full.transcript.json'),
  outPath: path.join(REPO_ROOT, 'shared/storyboards/ielts-listening-academic-en.full.json'),
  rawSlides: RAW_SLIDES
});
