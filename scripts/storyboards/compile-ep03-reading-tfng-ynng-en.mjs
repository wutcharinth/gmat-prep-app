#!/usr/bin/env node
/**
 * Curated, narration-aligned full storyboard compiler for EP 03 EN:
 * IELTS Reading TFNG & YNNG: Courtroom Logic, Opposite Test & 90-Second Rule (52m 02s).
 *
 * 112 bespoke curated slides (every slide 18–30s, avg ~27.9s, zero stalls,
 * exact word-level ASR alignment, strict post-pause Drill A/B/C & Makeover reveals,
 * zero static headline spoilers, clean Unicode → arrows, short non-clipping copy).
 */

import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { compileEpisodeStoryboard } from './storyboard-compiler-lib.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '../..');

const RAW_SLIDES = [
  // ── 0..224s: Bicycles Trap, Over-Inference & Strict Courtroom Judge ───────────
  {
    id: 'ep03-en-s01-bicycle-trap',
    startSec: 0,
    kind: 'worked_example',
    eyebrow: 'EP 03 · READING TFNG & YNNG',
    headline: 'The "Bicycles Have Two Wheels" Psychological Trap',
    prompt: 'Passage: Urban transport & bicycles · Statement: "Bicycles have two wheels."',
    statement: 'You ride a bike daily and know it inside out — so your brain immediately signals agreement.',
    highlightWords: ['inside and out'],
    highlightCuePattern: 'inside and out',
    steps: [
      'Step 1: Dense passage discusses the history of urban transportation.',
      'Step 2: You know bicycles inside and out — then a simple claim appears.'
    ],
    stepCuePatterns: ['urban transportation', 'inside and out'],
    answerReveal: 'Pause: What Happens When You Confidently Mark TRUE?',
    answerCuePattern: 'simple statement'
  },
  {
    id: 'ep03-en-s02-absent-from-record',
    startSec: 28,
    kind: 'statement',
    eyebrow: 'THE ULTIMATE EXAM TRAP',
    headline: 'An Undeniable Fact Still Fails If the Passage Is Silent',
    lines: [
      'You confidently mark TRUE on a real-world fact — and fail the item',
      'Passage covered frames, handlebars & chains, never wheel count',
      'If a fact is never stated in the text, it does not exist on the test'
    ],
    lineCuePatterns: ['fail the question', 'handlebars', 'number of wheels']
  },
  {
    id: 'ep03-en-s03-worst-score-killers',
    startSec: 58,
    kind: 'hero',
    eyebrow: 'EPISODE MISSION · ACADEMIC & GENERAL TRAINING',
    headline: 'Tearing Apart TFNG & YNNG — IELTS Reading’s Top Score Killers',
    badge: 'Acad & GT',
    subline: 'Applies equally to Academic & General Training — appears in almost every exam sitting.',
    metrics: [
      { label: 'TRACKS', value: 'Acad & GT', note: 'Same core logical test across both tracks' },
      { label: 'TYPES', value: 'TFNG / YNNG', note: 'Shows up in almost every single exam' },
      { label: 'RISK', value: 'Score Killer', note: 'Highest-attrition question block in Reading' }
    ],
    revealCuePatterns: ['score killers', 'true false', 'every single test']
  },
  {
    id: 'ep03-en-s04-six-to-twelve-qs',
    startSec: 86,
    kind: 'math_board',
    eyebrow: 'HIGH-STAKES SCORE WEIGHT',
    headline: 'Why Fluent English Readers Still Bleed 3–5 Marks Here',
    prompt: '40 Total Reading Questions — Huge Chunk Locked Behind One Logic System',
    items: [
      { badge: 'Exam Share', value: '6–12 / 40 Qs', note: 'Up to 30% of the entire Reading paper', tone: 'gold' },
      { badge: 'Fluent Bleed', value: '3–5 Marks', note: 'Lost despite strong everyday English fluency', tone: 'terracotta' }
    ],
    itemCuePatterns: ['six to 12', 'three to five'],
    result: {
      label: 'Real Root Cause',
      value: 'Not Vocabulary',
      explanation: 'Lost marks rarely stem from missing vocab — it is a rules mismatch'
    },
    resultTone: 'cream',
    resultCuePattern: 'lack of vocabulary'
  },
  {
    id: 'ep03-en-s05-rules-of-engagement',
    startSec: 114,
    kind: 'comparison',
    eyebrow: 'MISALIGNED READING HABITS',
    headline: 'Everyday Intuitive Reading vs. Strict Exam Rules',
    leftTitle: 'Daily News & Novels',
    rightTitle: 'IELTS Reading Exam',
    rows: [
      { label: 'Brain Goal', left: 'Cognitive efficiency — get gist quickly', right: 'Rules of engagement ban outside leaps' },
      { label: 'Habit', left: 'Read between lines & fill blanks naturally', right: 'Background knowledge breaks verdicts' }
    ],
    revealCuePatterns: ['fundamental misalignment', 'read between the lines']
  },
  {
    id: 'ep03-en-s06-over-inference',
    startSec: 142,
    kind: 'statement',
    eyebrow: 'DIAGNOSING THE ENEMY',
    headline: 'Eradicate Over-Inference With a Mechanical Mental Model',
    lines: [
      'Intuitive leaps make you a smart reader in everyday life',
      'In IELTS Reading, intuitive leaps ("over-inference") dismantle scores',
      'Mission: replace organic habits with an uncompromising mechanical model'
    ],
    lineCuePatterns: ['smart reader', 'over inference', 'eradicate']
  },
  {
    id: 'ep03-en-s07-courtroom-judge',
    startSec: 170,
    kind: 'diagram',
    eyebrow: 'THE BAND 8.5+ MENTAL MODEL',
    headline: 'Step Into the Role of a Strict Courtroom Judge',
    nodes: [
      { step: '01', title: 'Not a Consumer', detail: 'Stop reading casually for gist or background' },
      { step: '02', title: 'Strict Judge', detail: 'Preside literally over a court of justice' },
      { step: '03', title: 'Record Only', detail: 'Rule solely on formally submitted evidence' }
    ],
    revealCuePatterns: ['mechanical', 'court of justice', 'court of law']
  },
  {
    id: 'ep03-en-s08-thrown-off-bench',
    startSec: 198,
    kind: 'statement',
    eyebrow: 'JUDICIAL DISCIPLINE',
    headline: 'Ignore Evening News & Personal Experience Completely',
    lines: [
      'A judge cannot rule from evening news or personal life belief',
      'Every ruling must derive exclusively from on-record passage text',
      'Next foundational error: lumping TFNG and YNNG together'
    ],
    lineCuePatterns: ['evening news', 'thrown off the bench', 'evidence']
  },

  // ── 226..394s: TFNG vs YNNG & Computer Label Penalty ──────────────────────────
  {
    id: 'ep03-en-s09-foundational-error',
    startSec: 226,
    kind: 'statement',
    eyebrow: 'FIRST CRITICAL DISTINCTION',
    headline: 'Stop Lumping TFNG and YNNG Into One Category',
    lines: [
      'Many candidates treat TFNG and YNNG as identical labels',
      'That assumption is a foundational error right out of the gate',
      'The label dictates what kind of evidence you are hunting for'
    ],
    lineCuePatterns: ['terrifying category', 'different labels', 'foundational error']
  },
  {
    id: 'ep03-en-s10-tfng-objective-facts',
    startSec: 256,
    kind: 'diagram',
    eyebrow: 'TRUE / FALSE / NOT GIVEN (TFNG)',
    headline: 'TFNG Tests Purely Objective Factual Information',
    nodes: [
      { step: '01', title: 'Factual Record', detail: 'Verify objective reality stated inside the text' },
      { step: '02', title: 'Empirical Data', detail: 'Dates, scientific study results & quantities' },
      { step: '03', title: 'Measurable', detail: 'Historical events or physical measurements' }
    ],
    revealCuePatterns: ['factual information', 'scientific study', 'historical events']
  },
  {
    id: 'ep03-en-s11-ynng-subjective-views',
    startSec: 284,
    kind: 'comparison',
    eyebrow: 'YES / NO / NOT GIVEN (YNNG)',
    headline: 'Objective Facts (TFNG) vs. Subjective Writer Views (YNNG)',
    leftTitle: 'TFNG · Objective Facts',
    rightTitle: 'YNNG · Subjective Layer',
    rows: [
      { label: 'Examples', left: 'Boiling temperature or treaty signing year', right: 'Writer’s opinions, claims & attitudes' },
      { label: 'Question', left: 'Did an event objectively happen?', right: 'Does this match what the AUTHOR thinks?' }
    ],
    revealCuePatterns: ['treaty', 'subjective layer']
  },
  {
    id: 'ep03-en-s12-pepperoni-pizza',
    startSec: 314,
    kind: 'comparison',
    eyebrow: 'THE RESTAURANT REVIEW ANALOGY',
    headline: 'Did the Menu Have Pizza (TFNG) vs. Did the Critic Like It (YNNG)?',
    leftTitle: 'TFNG · Matter of Record',
    rightTitle: 'YNNG · Matter of Perspective',
    rows: [
      { label: 'Check', left: 'Did the restaurant serve pepperoni pizza?', right: 'Did the critic actually LIKE the pizza?' },
      { label: 'Scope', left: 'Verifies existence of a menu item', right: 'Analyzes authorial attitude & judgment' }
    ],
    revealCuePatterns: ['restaurant review', 'pepperoni pizza']
  },
  {
    id: 'ep03-en-s13-record-vs-perspective',
    startSec: 342,
    kind: 'statement',
    eyebrow: '2026 DIGITAL INTERFACE WARNING',
    headline: 'Blurring Record vs. Perspective — Plus Rigid Machine Interfaces',
    lines: [
      'Record vs. perspective errors become fatal on digital screens',
      '2026 computer-delivered platforms enforce unforgiving exact matching',
      'Never run on autopilot between TRUE/FALSE and YES/NO prompts'
    ],
    lineCuePatterns: ['matter of record', '2026 delivery', 'unforgiving']
  },
  {
    id: 'ep03-en-s14-label-mismatch-zero',
    startSec: 368,
    kind: 'worked_example',
    eyebrow: 'AUTOMATIC DATA-ENTRY PENALTY',
    headline: 'Right Comprehension + Wrong Label = Automatic Fail',
    prompt: 'Prompt asks: YES / NO / NOT GIVEN  |  Autopilot types: "TRUE"',
    statement: 'Computer grading does not interpret intent — it runs exact string matching.',
    highlightWords: ['string match'],
    highlightCuePattern: 'string match',
    steps: [
      'Step 1: Brain reads writer’s attitude accurately, yet types TRUE on autopilot.',
      'Step 2: Algorithm checks string match → automatic zero on that item.'
    ],
    stepCuePatterns: ['automatic fail', 'string match'],
    answerReveal: 'Always Verify Exact Label Set (T/F/NG vs. Y/N/NG)',
    answerCuePattern: 'string match'
  },

  // ── 396..530s: 2026 IDP Thailand Hybrid Logistics & Digital Highlighting ──────
  {
    id: 'ep03-en-s15-logistics-shift',
    startSec: 396,
    kind: 'statement',
    eyebrow: '2026 EXAM ROOM LOGISTICS',
    headline: 'Data Entry Precision + Evolving Southeast Asia Test Formats',
    lines: [
      'Failing data entry after grasping English costs hard-earned bands',
      'Test-room logistics directly affect working-memory load',
      'Major regional update arriving for Southeast Asia candidates'
    ],
    lineCuePatterns: ['data entry', 'cognitive load', 'southeast asia']
  },
  {
    id: 'ep03-en-s16-idp-hybrid-format',
    startSec: 424,
    kind: 'hero',
    eyebrow: '2026 IDP THAILAND DELIVERY UPDATE',
    headline: 'Managing Visual Focus in the Hybrid Exam Environment',
    badge: 'IDP Thailand 2026',
    subline: 'IELTS on Computer (Writing on Paper) keeps Reading on screen while Writing moves to paper.',
    metrics: [
      { label: 'READING', value: 'On Screen', note: 'Digital passage & question interface' },
      { label: 'WRITING', value: 'On Paper', note: 'Handwritten essays on physical paper' },
      { label: 'VISUAL', value: 'Single Plane', note: 'Keep eyes anchored cleanly to screen' }
    ],
    revealCuePatterns: ['hybrid format', 'visual real estate', 'one plane']
  },
  {
    id: 'ep03-en-s17-visual-saccades',
    startSec: 452,
    kind: 'comparison',
    eyebrow: 'VISUAL ERGONOMICS & COGNITIVE TAX',
    headline: 'Rapid Screen ↔ Desk Eye Jumps Break Short-Term Memory',
    leftTitle: 'Single Visual Plane',
    rightTitle: 'Frequent Eye Saccades',
    rows: [
      { label: 'Movement', left: 'Steady visual lock on the passage', right: 'Rapid jumps between monitor & desk notes' },
      { label: 'Cost', left: 'Preserves working-memory chain', right: 'Micro-interruption taxes short-term recall' }
    ],
    revealCuePatterns: ['visual saccades', 'cognitive tax']
  },
  {
    id: 'ep03-en-s18-digital-highlight-anchor',
    startSec: 478,
    kind: 'statement',
    eyebrow: 'FIGHTING VISUAL FRAGMENTATION',
    headline: 'Use the On-Screen Digital Highlight Tool to Anchor Your Line',
    lines: [
      'Looking away while holding a dense paraphrase breaks your lock',
      'Mental constructs evaporate, forcing costly paragraph re-reads',
      'Fix: use the digital highlight tool on screen to mark your spot'
    ],
    lineCuePatterns: ['working memory', 'evaporate', 'digital highlight']
  },
  {
    id: 'ep03-en-s19-bridge-golden-rules',
    startSec: 504,
    kind: 'statement',
    eyebrow: 'FROM MEDIUM BACK TO COURTROOM LOGIC',
    headline: 'Anchor Your Eyes — Now Install the Three Golden Rules',
    lines: [
      'Digital highlights stop wasted seconds re-scanning dense paragraphs',
      'The medium tests focus just as fiercely as the passage tests logic',
      'Band 8.5+ operates by three immutable courtroom laws'
    ],
    lineCuePatterns: ['re-scanning', 'three golden rules', 'immutable']
  },

  // ── 530..618s: Three Golden Rules ─────────────────────────────────────────────
  {
    id: 'ep03-en-s20-rule1-and-2',
    startSec: 530,
    kind: 'comparison',
    eyebrow: 'COURTROOM MATRIX · GOLDEN RULES 1 & 2',
    headline: '100% Semantic Agreement vs. Direct Logical Contradiction',
    leftTitle: 'Rule 1 · TRUE / YES',
    rightTitle: 'Rule 2 · FALSE / NO',
    rows: [
      { label: 'Standard', left: '100% semantic agreement with passage', right: 'Direct mathematical/logical contradiction' },
      { label: 'Nuance', left: 'Vocabulary is heavily disguised', right: 'Not merely "slightly off" or different focus' }
    ],
    revealCuePatterns: ['100%', 'direct contradiction']
  },
  {
    id: 'ep03-en-s21-rule2-coexist',
    startSec: 560,
    kind: 'statement',
    eyebrow: 'WHY CONTRADICTION IS A HIGH BAR',
    headline: 'FALSE Means Both Claims Literally Cannot Coexist',
    lines: [
      'If the passage claim is true, the statement must be impossible',
      'The two propositions mathematically cannot coexist',
      'Anything short of direct impossibility leads to Rule 3: NOT GIVEN'
    ],
    lineCuePatterns: ['logically impossible', 'cannot coexist', 'not given']
  },
  {
    id: 'ep03-en-s22-rule3-not-given',
    startSec: 588,
    kind: 'diagram',
    eyebrow: 'COURTROOM MATRIX · GOLDEN RULE 3',
    headline: 'NOT GIVEN Means the Evidentiary Record Is Silent',
    nodes: [
      { step: '01', title: 'Missing Data', detail: 'Statement may even be true in the real world' },
      { step: '02', title: 'Same Tone?', detail: 'May still fit the article’s overall vibe' },
      { step: '03', title: 'Text Is Silent', detail: 'No explicit localized evidence → NOT GIVEN' }
    ],
    revealCuePatterns: ['real world', 'overall tone', 'text is silent']
  },

  // ── 616..786s: Psychometric Statistical Equating & Academic vs GT Camouflage ──
  {
    id: 'ep03-en-s23-statistical-equating',
    startSec: 616,
    kind: 'math_board',
    eyebrow: 'OFFICIAL SCORING MECHANICS',
    headline: 'Raw-to-Band Conversions Fluctuate via Statistical Equating',
    prompt: 'Why Static Online Score Tables Are Approximate Averages',
    items: [
      { badge: 'Myth', value: 'Static Table', note: 'Assumes one rigid raw number every sitting', tone: 'terracotta' },
      { badge: 'Reality', value: 'Equated', note: 'Approximate averages adjusted per version', tone: 'gold' }
    ],
    itemCuePatterns: ['not static', 'statistical equating'],
    result: {
      label: 'Core Reason',
      value: 'Version Fairness',
      explanation: 'Not all reading passages carry identical human comprehension load'
    },
    resultTone: 'sage',
    resultCuePattern: 'statistical equating'
  },
  {
    id: 'ep03-en-s24-not-all-equal',
    startSec: 646,
    kind: 'statement',
    eyebrow: 'WHY PASSAGE DIFFICULTY VARIES',
    headline: 'Pilot Testing Strives for Parity — Equating Finishes the Job',
    lines: [
      'Not all reading test versions have identical passage density',
      'Even after pilot testing, human text difficulty still varies slightly',
      'Compare a quantum mechanics passage vs. a history of tomatoes'
    ],
    lineCuePatterns: ['created equal', 'uniformity', 'pilot testing']
  },
  {
    id: 'ep03-en-s25-quantum-vs-tomatoes',
    startSec: 676,
    kind: 'comparison',
    eyebrow: 'STATISTICAL EQUATING IN PRACTICE',
    headline: 'Dense Quantum Mechanics vs. Accessible History of Tomatoes',
    leftTitle: 'Harder Test Paper',
    rightTitle: 'More Accessible Paper',
    rows: [
      { label: 'Passage', left: 'Dense quantum mechanics passage', right: 'Accessible history of tomatoes' },
      { label: 'Equating', left: 'Scoring threshold drops slightly', right: 'Scoring threshold adjusts slightly upward' }
    ],
    revealCuePatterns: ['tomatoes', 'threshold just drops']
  },
  {
    id: 'ep03-en-s26-control-accuracy',
    startSec: 702,
    kind: 'math_board',
    eyebrow: 'FOCUS ON WHAT YOU CONTROL',
    headline: 'Approximate Band 8.0 Range: ~34 vs. ~36 Out of 40',
    prompt: 'You Cannot Control Paper Weight — Control Your Logical Accuracy',
    items: [
      { badge: 'Harder Paper', value: '~34 / 40', note: 'Equated threshold for Band 8.0', tone: 'gold' },
      { badge: 'Easier Paper', value: '~36 / 40', note: 'Higher cutoff when texts are accessible', tone: 'cream' }
    ],
    itemCuePatterns: ['34', '36'],
    result: {
      label: 'Smart Focus',
      value: 'Pure Logic',
      explanation: 'Stop chasing static cutoffs — master strict courtroom accuracy'
    },
    resultTone: 'sage',
    resultCuePattern: 'strict adherence'
  },
  {
    id: 'ep03-en-s27-camouflage-identical',
    startSec: 730,
    kind: 'statement',
    eyebrow: 'ACADEMIC VS. GENERAL TRAINING',
    headline: 'Identical Logic Engine Beneath Very Different Camouflage',
    lines: [
      'TFNG & YNNG logical rules are 100% identical on Academic & GT',
      'A contradiction is a contradiction in a gym ad or astrophysics paper',
      'What changes dramatically is the lexical camouflage hiding the claim'
    ],
    lineCuePatterns: ['camouflage', 'identical', 'astrophysics']
  },
  {
    id: 'ep03-en-s28-gt-vs-acad-density',
    startSec: 758,
    kind: 'comparison',
    eyebrow: 'TEXT COMPLEXITY SCALING',
    headline: 'Everyday GT Notices vs. Dense Academic Subordinate Clauses',
    leftTitle: 'General Training (GT)',
    rightTitle: 'Academic Reading',
    rows: [
      { label: 'Texts', left: 'Workplace guidelines & public notices', right: 'Specialized terminology & dense syntax' },
      { label: 'Risk', left: 'Accessible everyday vocabulary', right: 'Passive voice traps organic intuition' }
    ],
    revealCuePatterns: ['workplace guidelines', 'everyday language']
  },

  // ── 786..1012s: 4-Step Band 8.5 Decision Engine (Solar Panels Example) ────────
  {
    id: 'ep03-en-s29-engine-step1-intro',
    startSec: 786,
    kind: 'statement',
    eyebrow: '4-STEP BAND 8.5 DECISION ENGINE · STEP 1',
    headline: 'Strip Away Camouflage: Divorce Topic From Controlling Claim',
    lines: [
      'Mechanical 4-step decision engine strips away academic camouflage',
      'Step 1: separate the concrete topic noun from the controlling claim',
      'Human brains naturally fixate on concrete, visualizable nouns'
    ],
    lineCuePatterns: ['decision engine', 'controlling claim', 'concrete nouns']
  },
  {
    id: 'ep03-en-s30-solar-noun-trap',
    startSec: 814,
    kind: 'worked_example',
    eyebrow: 'STEP 1 EXAMPLE · CONCRETE NOUN BAIT',
    headline: 'Finding "Early Solar Panels" Only Locates the Paragraph',
    prompt: 'Statement: "Early solar panels were PRIMARILY installed on COMMERCIAL buildings."',
    statement: 'Band 6.0 locks onto tangible noun "early solar panels" and feels halfway done.',
    highlightWords: ['early solar panels'],
    highlightCuePattern: 'early solar panels',
    steps: [
      'Step 1: Concrete noun "solar panels" is easy to scan and visualize.',
      'Step 2: Locating the topic paragraph is NOT answering the question!'
    ],
    stepCuePatterns: ['early solar panels', 'scan the text'],
    answerReveal: 'Topic Noun = Map Pin Only, Never the Verdict',
    answerCuePattern: 'scan the text'
  },
  {
    id: 'ep03-en-s31-isolate-controlling-claims',
    startSec: 842,
    kind: 'worked_example',
    eyebrow: 'STEP 1 · BAND 8.5 ISOLATION',
    headline: 'Logical Weight Rests on "Primarily" + "Commercial"',
    prompt: 'Statement: "Early solar panels were PRIMARILY installed on COMMERCIAL buildings."',
    statement: 'Band 8.5 bypasses the noun and isolates the frequency qualifier + target group.',
    highlightWords: ['PRIMARILY', 'COMMERCIAL'],
    highlightCuePattern: 'primarily',
    steps: [
      'Step 1: "primarily" = frequency qualifier · "commercial" = demographic target.',
      'Step 2: Exam interrogates dominant application — not panel existence.'
    ],
    stepCuePatterns: ['primarily', 'commercial'],
    answerReveal: 'Controlling Claims Isolated → Ready for Verification',
    answerCuePattern: 'commercial'
  },
  {
    id: 'ep03-en-s32-qualifier-destroys-match',
    startSec: 870,
    kind: 'comparison',
    eyebrow: 'WHY QUALIFIERS DECIDE THE RULING',
    headline: 'Nouns Match Perfectly — Yet the Qualifier Flips the Verdict',
    leftTitle: 'Statement Claim',
    rightTitle: 'Contradictory Passage',
    rows: [
      { label: 'Topic', left: 'Early solar panels (exact match)', right: 'Early solar panels (exact match)' },
      { label: 'Claim', left: 'PRIMARILY commercial buildings', right: 'Occasionally commercial, MOSTLY residential → FALSE' }
    ],
    revealCuePatterns: ['residential homes', 'destroys the agreement']
  },
  {
    id: 'ep03-en-s33-step2-and-step3-intro',
    startSec: 896,
    kind: 'diagram',
    eyebrow: 'DECISION ENGINE · STEPS 2 & 3',
    headline: 'Drop Anchor With Nouns → Run the Binary Opposite Test',
    nodes: [
      { step: '02', title: 'Anchor Keywords', detail: 'Use concrete nouns to find the exact 2–3 sentences' },
      { step: '03', title: 'Evaluate Claims', detail: 'Switch immediately from nouns to controlling claims' },
      { step: 'TEST', title: 'Opposite Test', detail: 'Separates FALSE from NOT GIVEN permanently' }
    ],
    revealCuePatterns: ['two to three sentences', 'evaluate using', 'opposite test']
  },
  {
    id: 'ep03-en-s34-opposite-test-false',
    startSec: 926,
    kind: 'worked_example',
    eyebrow: 'STEP 3 · OPPOSITE TEST (DIRECT CONTRADICTION)',
    headline: '"Mostly Residential" Directly Opposes "Primarily Commercial"',
    prompt: 'Passage: "Early solar panels were mostly utilized on residential homes."',
    statement: 'Ask the courtroom one binary question: does the text directly contradict the claim?',
    highlightWords: ['mostly', 'residential'],
    highlightCuePattern: 'residential',
    steps: [
      'Step 1: "Residential" occupies the same logical space as "commercial".',
      'Step 2: "Mostly" aligns with "primarily" → active pushback.'
    ],
    stepCuePatterns: ['logical space', 'pushes back'],
    answerReveal: 'Direct Mathematical Contradiction → Verdict: FALSE',
    answerCuePattern: 'pushes back'
  },
  {
    id: 'ep03-en-s35-opposite-test-ng',
    startSec: 956,
    kind: 'worked_example',
    eyebrow: 'STEP 3 · OPPOSITE TEST (SILENT RECORD)',
    headline: '"Expensive in the 1970s" Offers Zero Building-Type Data',
    prompt: 'Passage: "Early solar panels were exorbitantly expensive to manufacture in the 1970s."',
    statement: 'Same topic (panels), new fact (cost) — completely silent on where they were installed.',
    highlightWords: ['expensive', 'completely silent'],
    highlightCuePattern: 'expensive',
    steps: [
      'Step 1: Neither contradicts commercial use nor confirms it.',
      'Step 2: Fails the Opposite Test → Verdict is NOT GIVEN.'
    ],
    stepCuePatterns: ['completely silent', 'not given'],
    answerReveal: 'Fails Opposite Test → Verdict: NOT GIVEN',
    answerCuePattern: 'not given'
  },
  {
    id: 'ep03-en-s36-five-traps-intro',
    startSec: 986,
    kind: 'statement',
    eyebrow: 'DECISION ENGINE · STEP 4',
    headline: 'Surviving the Five Classic Engineered Logic Traps',
    lines: [
      'Test writers deploy 5 specific mechanisms to lure working memory',
      'Understanding the architecture of a trap lets you diffuse it fast',
      'Trap #1: Extreme Quantifiers — all, always, only, never, solely'
    ],
    lineCuePatterns: ['five classic', 'architecture of a trap', 'extreme quantifiers']
  },

  // ── 1016..1372s: Five Classic Logic Traps ─────────────────────────────────────
  {
    id: 'ep03-en-s37-trap1-quantifiers-rule',
    startSec: 1016,
    kind: 'diagram',
    eyebrow: 'LOGIC TRAP 1 OF 5 · EXTREME QUANTIFIERS',
    headline: 'Absolute Boundary Words Quietly Swap Nuanced Claims',
    nodes: [
      { step: '01', title: 'Boundary Words', detail: 'all · always · only · never · solely · every' },
      { step: '02', title: 'Quiet Swap', detail: 'Nuanced passage claim turned into an absolute rule' },
      { step: '03', title: 'Example Setup', detail: '"SOME prominent historians argue empire fell to drought"' }
    ],
    revealCuePatterns: ['all, always', 'nuanced', 'some prominent']
  },
  {
    id: 'ep03-en-s38-trap1-some-vs-all',
    startSec: 1044,
    kind: 'worked_example',
    eyebrow: 'TRAP 1 IN ACTION · SOME VS. ALL',
    headline: 'Near-Perfect Vocab Match — Destroyed by One Quantifier',
    prompt: 'Passage: "SOME historians argue..."  |  Statement: "ALL historians agree..."',
    statement: 'Fatigued eyes see historians, empire, and drought — missing the boundary shift.',
    highlightWords: ['SOME', 'ALL'],
    highlightCuePattern: 'all historians',
    steps: [
      'Step 1: "Some" leaves room for alternative theories.',
      'Step 2: "All" eliminates alternative theories → direct contradiction!'
    ],
    stepCuePatterns: ['all historians', 'eliminates that room'],
    answerReveal: 'Quantifier Swap Shifts Statement to FALSE',
    answerCuePattern: 'direct contradiction'
  },
  {
    id: 'ep03-en-s39-trap2-fake-comparison-setup',
    startSec: 1072,
    kind: 'statement',
    eyebrow: 'LOGIC TRAP 2 OF 5 · THE FAKE COMPARISON',
    headline: 'Storytelling Brains Invent Bridges Between Adjacent Facts',
    lines: [
      'Humans crave narrative cohesion and connect adjacent facts naturally',
      'Passage: Model T retailed for $50 · Model A achieved wide popularity',
      'Statement claims: "The Model T was cheaper than the Model A"'
    ],
    lineCuePatterns: ['fake comparison', 'model t', 'mainstream popularity']
  },
  {
    id: 'ep03-en-s40-trap2-fake-comparison-verdict',
    startSec: 1102,
    kind: 'worked_example',
    eyebrow: 'TRAP 2 VERDICT · AUDIT THE RECORD',
    headline: 'Price of Car 1 + Sales Volume of Car 2 ≠ Price Comparison',
    prompt: 'Evidence on record: Model T ($50 price) · Model A (popular sales volume)',
    statement: 'Cognitive pull whispers "$50 is cheap" — strict judge checks what is actually on record.',
    highlightWords: ['hallucination'],
    highlightCuePattern: 'hallucination',
    steps: [
      'Step 1: Text gives price of one car and sales popularity of the other.',
      'Step 2: Never puts both price tags on a scale → bridge is a hallucination.'
    ],
    stepCuePatterns: ['sales volume', 'hallucination'],
    answerReveal: 'Unstated Comparison → Verdict: NOT GIVEN',
    answerCuePattern: 'hallucination'
  },
  {
    id: 'ep03-en-s41-trap3-cause-effect',
    startSec: 1132,
    kind: 'worked_example',
    eyebrow: 'LOGIC TRAP 3 OF 5 · CAUSE & EFFECT INVENTION',
    headline: 'Chronological Sequence (1990 → 1991) Never Proves Causation',
    prompt: 'Passage: "New CEO took over in 1990; profits doubled in 1991."',
    statement: 'Statement claims: "The new CEO caused profits to double." (Post-hoc fallacy)',
    highlightWords: ['1990', '1991'],
    highlightCuePattern: '1990',
    steps: [
      'Step 1: Event B after Event A never proves Event A caused Event B.',
      'Step 2: Without "due to / as a direct result of / responsible for" → no link.'
    ],
    stepCuePatterns: ['caused', 'causal language'],
    answerReveal: 'Event B Following Event A Never Proves Causation',
    answerCuePattern: 'caused'
  },
  {
    id: 'ep03-en-s41b-explicit-causal-rule',
    startSec: 1156,
    kind: 'statement',
    eyebrow: 'TRAP 3 VERDICT · EXPLICIT CAUSAL LANGUAGE',
    headline: 'Without Explicit Causal Connectors, Rule NOT GIVEN',
    lines: [
      'Chronology alone never proves a new CEO doubled profits',
      'Look strictly for explicit cause words: due to · as a direct result of',
      'Without stated causality in the passage, verdict stays NOT GIVEN'
    ],
    lineCuePatterns: ['explicit causal', 'due to', 'responsible for']
  },
  {
    id: 'ep03-en-s42-trap4-word-matching-intro',
    startSec: 1176,
    kind: 'statement',
    eyebrow: 'LOGIC TRAP 4 OF 5 · WORD-MATCHING ILLUSION',
    headline: 'Why Five Identical Complex Nouns Are the Most Insidious Trap',
    lines: [
      'Under intense clock stress, spotting 5 matching nouns feels like victory',
      'Why shouldn’t you mark TRUE immediately on a 5-noun visual match?',
      'The Word-Matching Illusion exploits human neurobiology directly'
    ],
    lineCuePatterns: ['word matching illusion', 'five complex nouns', 'ultimate goal']
  },
  {
    id: 'ep03-en-s43-trap4-dopamine-relief',
    startSec: 1206,
    kind: 'diagram',
    eyebrow: 'NEUROBIOLOGY OF THE WORD-MATCH TRAP',
    headline: 'Writers Give You 5 Nouns for Dopamine — Then Flip the Core',
    nodes: [
      { step: '01', title: 'Pattern Hunt', detail: 'Stressed visual cortex desperately hunts matching nouns' },
      { step: '02', title: 'Dopamine Relief', detail: '5 exact nouns trigger instant false sense of safety' },
      { step: '03', title: 'Hidden Flip', detail: 'Writers quietly alter verbs, modals, or syntax' }
    ],
    revealCuePatterns: ['visual cortex', 'dopamine', 'feel safe']
  },
  {
    id: 'ep03-en-s44-trap4-epistemic-modality',
    startSec: 1234,
    kind: 'worked_example',
    eyebrow: 'TRAP 4A · EPISTEMIC MODALITY FLIP',
    headline: 'Identical Nouns — Yet "May" vs. "Must" Inverts Truth Value',
    prompt: 'Passage: "...MAY reduce emissions."  |  Statement: "...MUST reduce emissions."',
    statement: 'Epistemic modality expresses degree of certainty — swapping one modal flips the verdict.',
    highlightWords: ['MAY', 'MUST'],
    highlightCuePattern: 'epistemic modality',
    steps: [
      'Step 1: "May" signals hypothetical possibility only.',
      'Step 2: "Must" demands guaranteed obligation → truth inverted!'
    ],
    stepCuePatterns: ['may reduce', 'must reduce'],
    answerReveal: 'Modal Verb Shift Changes Hypothetical Into Guaranteed',
    answerCuePattern: 'may reduce'
  },
  {
    id: 'ep03-en-s44b-modality-inversion',
    startSec: 1262,
    kind: 'comparison',
    eyebrow: 'TRAP 4A · MAY VS. MUST VERDICT',
    headline: 'Identical Nouns — Completely Inverted Semantic Reality',
    leftTitle: '"MAY Reduce" (Passage)',
    rightTitle: '"MUST Reduce" (Statement)',
    rows: [
      { label: 'Certainty', left: 'Hypothetical possibility only', right: 'Absolute guaranteed obligation' },
      { label: 'Outcome', left: '5 nouns look identical on screen', right: 'Truth value is totally inverted' }
    ],
    revealCuePatterns: ['must reduce', 'totally inverted']
  },
  {
    id: 'ep03-en-s45-trap4-subject-object-flip',
    startSec: 1290,
    kind: 'worked_example',
    eyebrow: 'TRAP 4B · REVERSED SUBJECT-OBJECT CAUSALITY',
    headline: 'Every Single Word Matches — Yet the Causal Arrow Runs Backward',
    prompt: 'Passage: "Warming oceans altered whale migration."  |  Statement: "Whale migration altered warming oceans."',
    statement: 'Looks like a flawless visual copy — yet whales did not cause global warming.',
    highlightWords: ['altered'],
    highlightCuePattern: 'ocean temperatures',
    steps: [
      'Step 1: Passage arrow: Ocean Temperatures → altered → Whale Migration.',
      'Step 2: Statement flips arrow backward: Whale Migration → Ocean Temperatures.'
    ],
    stepCuePatterns: ['migration patterns', 'global warming'],
    answerReveal: 'Visual Copy ≠ Structural Truth — Check Subject & Object!',
    answerCuePattern: 'backwards'
  },
  {
    id: 'ep03-en-s46-trap5-outside-knowledge',
    startSec: 1320,
    kind: 'worked_example',
    eyebrow: 'LOGIC TRAP 5 OF 5 · OUTSIDE KNOWLEDGE EGO TRAP',
    headline: 'Swallow Your Pride on "Water Boils at 100°C" If Unstated',
    prompt: 'Passage: Thermodynamics history (never cites boiling point) · Statement: "Water boils at 100°C."',
    statement: 'The educated reader’s ego is a major liability inside a closed evidentiary courtroom.',
    highlightWords: ['100 degrees'],
    highlightCuePattern: 'outside knowledge',
    steps: [
      'Step 1: Undeniable scientific fact of the physical universe.',
      'Step 2: Absent from the passage record → swallow pride & rule NOT GIVEN.'
    ],
    stepCuePatterns: ['pattern matching', 'ego'],
    answerReveal: 'Visual Pattern Matching Gets Punished — Check Ego Next',
    answerCuePattern: 'outside knowledge'
  },
  {
    id: 'ep03-en-s46b-water-boils-ng',
    startSec: 1344,
    kind: 'worked_example',
    eyebrow: 'TRAP 5 VERDICT · WATER BOILS AT 100°C',
    headline: 'Swallow Your Pride When Real-World Facts Are Absent',
    prompt: 'Passage: Thermodynamics history (never cites boiling point) · Statement: "Water boils at 100°C."',
    statement: 'An undeniable scientific fact of the universe still fails if missing from the record.',
    highlightWords: ['not in the record'],
    highlightCuePattern: 'not given',
    steps: [
      'Step 1: Statement is 100% true in physical reality.',
      'Step 2: Passage never cites boiling point → swallow pride & rule NOT GIVEN.'
    ],
    stepCuePatterns: ['swallow your pride', 'not given'],
    answerReveal: 'Absent From Record → Verdict: NOT GIVEN',
    answerCuePattern: 'not given'
  },

  // ── 1368..1876s: Four Worked Makeovers (ZERO early spoilers in headlines!) ────
  {
    id: 'ep03-en-s47-makeover1-passage',
    startSec: 1368,
    kind: 'statement',
    eyebrow: 'WORKED MAKEOVER 1 · QUALIFIER FLIP',
    headline: '19th-Century Northern England Canals: Read the Passage',
    lines: [
      'Examine the exact micro-decisions separating Band 6.0 vs. Band 8.5',
      'Makeover 1: 19th-century urban canals in Northern England',
      'Text: "...transported not only coal and timber, but also fragile pottery"'
    ],
    lineCuePatterns: ['band 8\\.5', 'makeovers', 'qualifier flip']
  },
  {
    id: 'ep03-en-s47b-makeover1-canal-text',
    startSec: 1396,
    kind: 'statement',
    eyebrow: 'MAKEOVER 1 · READING THE CANAL PASSAGE',
    headline: 'Urban Canals Carried Coal, Timber — AND Fragile Pottery',
    lines: [
      'Passage: 19th-century Northern England urban canal infrastructure',
      'Cargo listed: "not only coal and timber, but also fragile pottery"',
      'Statement claims canals moved "exclusively raw materials"'
    ],
    lineCuePatterns: ['19th century', 'fragile pottery', 'exclusively']
  },
  {
    id: 'ep03-en-s48-makeover1-band6-trap',
    startSec: 1422,
    kind: 'worked_example',
    eyebrow: 'MAKEOVER 1 · BAND 6.0 WORD-SEARCH TRAP',
    headline: 'Three Solid Visual Matches Pull Band 6.0 Into the Illusion',
    prompt: 'Statement: "In the 1800s canals were used EXCLUSIVELY for raw materials (coal & wood)."',
    statement: 'Band 6.0 maps 19th century→1800s, timber→wood, coal→coal and rushes to mark TRUE.',
    highlightWords: ['1800s', 'coal and wood'],
    highlightCuePattern: '1800s',
    steps: [
      'Step 1: Visual pattern matcher spots 3 exact synonym pairs.',
      'Step 2: Consumed by the word-matching illusion — misses the boundary word!'
    ],
    stepCuePatterns: ['timber to wood', 'word matching illusion'],
    answerReveal: 'Bypass Concrete Nouns — Isolate the Controlling Claim Next',
    answerCuePattern: 'word matching illusion'
  },
  {
    id: 'ep03-en-s49-makeover1-controlling-claim',
    startSec: 1450,
    kind: 'worked_example',
    eyebrow: 'MAKEOVER 1 · BAND 8.5 OPPOSITE TEST',
    headline: 'Isolate "Exclusively" & Deploy the Opposite Test',
    prompt: 'Controlling Claim: "EXCLUSIVELY raw materials" — test the absolute boundary.',
    statement: 'Does the passage allow only raw materials, or does it mention another cargo?',
    highlightWords: ['EXCLUSIVELY'],
    highlightCuePattern: 'exclusively',
    steps: [
      'Step 1: "Exclusively" sets an absolute boundary: raw materials were the ONLY cargo.',
      'Step 2: Deploy the Opposite Test against the passage wording.'
    ],
    stepCuePatterns: ['absolute boundary', 'opposite test'],
    answerReveal: 'Passage Deploys Correlative "Not Only ... But Also"',
    answerOffsetSec: 26.5
  },
  {
    id: 'ep03-en-s49b-makeover1-antagonist',
    startSec: 1480,
    kind: 'worked_example',
    eyebrow: 'MAKEOVER 1 · STRUCTURAL ANTAGONIST & VERDICT',
    headline: '"Not Only ... But Also" Breaks the Absolute "Exclusively" Boundary',
    prompt: 'Passage explicitly lists "fragile pottery" alongside raw materials.',
    statement: 'Compare manufactured pottery against the claim of "exclusively raw materials".',
    highlightWords: ['fragile pottery'],
    highlightOffsetSec: 0.6,
    steps: [
      'Step 1: Fragile pottery is a manufactured good, NOT a raw material.',
      'Step 2: Presence of pottery directly contradicts "exclusively" → boundary broken.'
    ],
    stepOffsetsSec: [1.8, 7.2],
    answerReveal: 'Direct Contradiction → Makeover 1 Verdict: FALSE',
    answerOffsetSec: 10.2
  },
  {
    id: 'ep03-en-s50-makeover2-setup',
    startSec: 1508,
    kind: 'statement',
    eyebrow: 'WORKED MAKEOVER 2 · UNSTATED COMPARISON',
    headline: 'Aarhus Cycling Investment (€40M): Passage vs. Ranking Claim',
    lines: [
      'Makeover 2 targets the #1 trap confusing FALSE vs. NOT GIVEN',
      'Passage: In 2021, Aarhus invested €40M in bike bridges & heated lanes',
      'Statement: "Aarhus spent MORE than ANY OTHER Danish city in 2021"'
    ],
    lineCuePatterns: ['european urban', '40 million', 'any other danish city']
  },
  {
    id: 'ep03-en-s51-makeover2-overinference',
    startSec: 1538,
    kind: 'comparison',
    eyebrow: 'MAKEOVER 2 · TWO OVER-INFERENCE MONOLOGUES',
    headline: 'Why Both Outside-Logic Guesses Fail in a Closed Courtroom',
    leftTitle: 'Guess TRUE (Scale Bias)',
    rightTitle: 'Guess FALSE (Geography Bias)',
    rows: [
      { label: 'Thought', left: '"€40M sounds massive → must be #1!"', right: '"Copenhagen is capital → surely spent more!"' },
      { label: 'Flaw', left: 'Assumes ranking without data', right: 'Imports outside geography knowledge' }
    ],
    revealCuePatterns: ['highest amount', 'copenhagen']
  },
  {
    id: 'ep03-en-s52-makeover2-record-check',
    startSec: 1568,
    kind: 'statement',
    eyebrow: 'MAKEOVER 2 · EVIDENTIARY RECORD CHECK',
    headline: 'Check Strictly Whether Other Danish Cities Appear on Record',
    lines: [
      'Both internal monologues import outside logic into a closed system',
      'Statement asserts a definitive ranking across all Danish cities',
      'Does the text cite budgets for Copenhagen, Odense, or Aalborg? Zero!'
    ],
    lineCuePatterns: ['closed system', 'definitive ranking', 'copenhagen']
  },
  {
    id: 'ep03-en-s53-makeover2-verdict',
    startSec: 1596,
    kind: 'math_board',
    eyebrow: 'MAKEOVER 2 · COURTROOM VERDICT',
    headline: 'Single Isolated Data Point Suspended in a Vacuum',
    prompt: 'Unstated Ranking Without Baseline Budgets',
    items: [
      { badge: 'Aarhus 2021', value: '€40M', note: 'Only city figure cited in text', tone: 'gold' },
      { badge: 'Other Cities', value: 'No Data', note: 'Cannot prove OR disprove the ranking', tone: 'cream' }
    ],
    itemCuePatterns: ['vacuum', 'disprove'],
    result: {
      label: 'Makeover 2 Verdict',
      value: 'NOT GIVEN',
      explanation: 'Suppress the urge to guess — missing evidence = NOT GIVEN'
    },
    resultTone: 'sage',
    resultCuePattern: 'not given'
  },
  {
    id: 'ep03-en-s54-makeover3-passage',
    startSec: 1624,
    kind: 'statement',
    eyebrow: 'WORKED MAKEOVER 3 · C2 PARAPHRASE MATCH',
    headline: 'Retail Automated Checkouts: Fear vs. Reality Passage',
    lines: [
      'C2-level reading tests wrap identical meaning in total disguise',
      'Passage: Despite fears automated checkouts would slash retail headcount...',
      '...longitudinal store audits reveal chains reassigned cashiers instead'
    ],
    lineCuePatterns: ['c2 level', 'automated checkout', 'reassigned cashiers']
  },
  {
    id: 'ep03-en-s55-makeover3-disguise',
    startSec: 1652,
    kind: 'worked_example',
    eyebrow: 'MAKEOVER 3 · ZERO SHARED SURFACE WORDS',
    headline: 'Identical Structural Skeleton — Every Major Word Swapped',
    prompt: 'Statement: "Long-term store data showed self-checkout generally shifted staff duties rather than mass layoffs."',
    statement: 'Opaque to a visual word scanner — like a bank robber in a flawless disguise.',
    highlightWords: ['flawless disguise'],
    highlightCuePattern: 'disguise',
    steps: [
      'Step 1: Not a single original vocabulary word remains visible on screen.',
      'Step 2: Band 8.5 maps semantic equivalencies beneath the disguise.'
    ],
    stepCuePatterns: ['visual matching', 'disguise'],
    answerReveal: 'Now Trace All Four C2 Paraphrase Pairs One-to-One',
    answerCuePattern: 'disguise'
  },
  {
    id: 'ep03-en-s56-makeover3-map-1',
    startSec: 1680,
    kind: 'comparison',
    eyebrow: 'MAKEOVER 3 · SEMANTIC MAP (PAIRS 1 & 2)',
    headline: 'Longitudinal Audits → Long-Term Data · Automated → Self-Checkout',
    leftTitle: 'Passage Academic Phrase',
    rightTitle: 'Statement Paraphrase',
    rows: [
      { label: 'Pair 1', left: 'longitudinal store audits', right: 'long-term store data' },
      { label: 'Pair 2', left: 'automated checkout lanes', right: 'self-checkout technology' }
    ],
    revealCuePatterns: ['longitudinal', 'long-term store data']
  },
  {
    id: 'ep03-en-s57-makeover3-map-2-verdict',
    startSec: 1708,
    kind: 'comparison',
    eyebrow: 'MAKEOVER 3 · SEMANTIC MAP (PAIRS 3 & 4)',
    headline: 'Reassigned → Shifted · Slash Headcount → Mass Layoffs',
    leftTitle: 'Passage Academic Phrase',
    rightTitle: 'Statement Paraphrase',
    rows: [
      { label: 'Pair 3', left: 'reassigned cashiers', right: 'generally shifted staff duties' },
      { label: 'Pair 4', left: 'slash retail headcount', right: 'causing mass layoffs' }
    ],
    revealCuePatterns: ['self-checkout', 'shifted staff duties'],
    callout: 'Every single lexical item maps cleanly across the disguise.',
    calloutCuePattern: 'cashiers'
  },
  {
    id: 'ep03-en-s57b-makeover3-verdict',
    startSec: 1736,
    kind: 'statement',
    eyebrow: 'MAKEOVER 3 VERDICT → MAKEOVER 4 INTRO',
    headline: 'Airtight Semantic Map · Next: Author vs. Cited Critics',
    lines: [
      '"Slashing headcount" is the precise idiom for "mass layoffs"',
      'Every concept aligns 100% semantically → unequivocally TRUE',
      'Makeover 4 enters YNNG: tracking the writer vs. cited critics'
    ],
    lineCuePatterns: ['mass layoffs', 'unequivocally true', 'makeover 4']
  },
  {
    id: 'ep03-en-s58-makeover4-setup',
    startSec: 1766,
    kind: 'statement',
    eyebrow: 'WORKED MAKEOVER 4 · YNNG (TRACKING WHO BELIEVES WHAT)',
    headline: 'Congestion Pricing: Separating Cited Critics From the Author',
    lines: [
      'In YNNG, tracking WHO holds the view is as vital as WHAT it says',
      'Passage: "Critics argue congestion pricing unfairly burdens low-income drivers..."',
      '"...yet Stockholm & London evidence shows commuters save time and money"'
    ],
    lineCuePatterns: ['tracking the who', 'critics argue', 'stockholm']
  },
  {
    id: 'ep03-en-s59-makeover4-attribution',
    startSec: 1794,
    kind: 'worked_example',
    eyebrow: 'MAKEOVER 4 · ISOLATE AUTHORIAL INTENT',
    headline: 'Claim Attributes Harm to "The Writer" — Check Who Actually Said It',
    prompt: 'Statement: "The WRITER believes congestion charges inevitably harm lower-income commuters."',
    statement: 'Sentence 1 reports critics’ theory; watch for the author’s own hand in Sentence 2.',
    highlightWords: ['The WRITER believes', 'Critics argue'],
    highlightCuePattern: 'writer believes',
    steps: [
      'Step 1: Controlling claim centers strictly on "the writer believes".',
      'Step 2: Sentence 1 assigns harm to "critics argue", NOT the author.'
    ],
    stepCuePatterns: ['two distinct perspectives', 'writer believes'],
    answerReveal: 'Now Inspect the Author’s Own Pivot Word Next',
    answerCuePattern: 'authorial intent'
  },
  {
    id: 'ep03-en-s60-makeover4-verdict',
    startSec: 1822,
    kind: 'worked_example',
    eyebrow: 'MAKEOVER 4 · CONTRAST CONJUNCTION "YET"',
    headline: 'Author Uses Empirical Data to Dismantle the Critics’ Claim',
    prompt: 'Passage: "...YET evidence proves commuters save both time and money."',
    statement: 'Contrastive conjunction "yet" exposes the author’s real opinion directly.',
    highlightWords: ['yet', 'save both time and money'],
    highlightCuePattern: 'yet',
    steps: [
      'Step 1: Author deploys Stockholm/London data to dismantle critics.',
      'Step 2: Author believes charges can BENEFIT commuters (opposite of harm).'
    ],
    stepCuePatterns: ['dismantle', 'mathematical opposite'],
    answerReveal: 'Contrastive "Yet" Reveals Author’s Empirical Stance',
    answerCuePattern: 'save both time'
  },
  {
    id: 'ep03-en-s60b-makeover4-no-verdict',
    startSec: 1848,
    kind: 'worked_example',
    eyebrow: 'MAKEOVER 4 · FINAL YNNG RULING',
    headline: 'Author Sees Commuter Benefit — Mathematical Opposite of Harm',
    prompt: 'Author’s proven stance: charges CAN BENEFIT vs. Statement: "inevitably harm"',
    statement: 'Test whether the statement agrees with or directly contradicts the writer’s opinion.',
    highlightWords: ['mathematical opposite'],
    highlightCuePattern: 'mathematical opposite',
    steps: [
      'Step 1: Empirical evidence shows commuters save time and money.',
      'Step 2: Statement directly contradicts writer’s demonstrable opinion.'
    ],
    stepCuePatterns: ['benefit', 'verdict is no'],
    answerReveal: 'Makeover 4 Verdict: NO',
    answerCuePattern: 'verdict is no'
  },

  // ── 1874..2268s: Thai L1 Syntactic Tripwires ──────────────────────────────────
  {
    id: 'ep03-en-s61-l1-interference-intro',
    startSec: 1874,
    kind: 'statement',
    eyebrow: 'SOCIOLINGUISTICS · L1 INTERFERENCE IN READING',
    headline: 'How Direct Translation From Thai Trips Syntactic Wires',
    lines: [
      'Reading precision depends on how your native language parses syntax',
      'L1 Interference: first-language rules dictate how you read English',
      'IELTS Reading heavily exploits these structural clashes'
    ],
    lineCuePatterns: ['mother tongue', 'sociolinguistics', 'l1 interference']
  },
  {
    id: 'ep03-en-s62-semantic-polarity-intro',
    startSec: 1904,
    kind: 'comparison',
    eyebrow: 'THAI L1 TRIPWIRE 1 · SEMANTIC POLARITY',
    headline: 'Explicit Thai Negation vs. One Tiny English Letter ("a")',
    leftTitle: 'Thai Negation Structure',
    rightTitle: 'English Polarity Flip',
    rows: [
      { label: 'Risk Zone', left: 'Thai relies on explicit separate "no" words', right: 'Minor English articles invert +/- value' },
      { label: 'Flip', left: 'Looks for an obvious negative word', right: 'Presence/absence of "a" flips pass to fail' }
    ],
    revealCuePatterns: ['thai speaker', 'semantic polarity']
  },
  {
    id: 'ep03-en-s62b-isolating-language-flip',
    startSec: 1934,
    kind: 'comparison',
    eyebrow: 'WHY ONE LETTER "A" TRIPS THAI READERS',
    headline: 'Explicit Separate Negation vs. Single-Article Polarity Flip',
    leftTitle: 'Thai (Isolating Language)',
    rightTitle: 'English Article Polarity',
    rows: [
      { label: 'Mechanism', left: 'Adds an explicit separate "no" word', right: 'Adding/dropping "a" flips success to fail' },
      { label: 'Example', left: 'Expects visible negative marker', right: 'Concrete pair: "few" vs. "a few"' }
    ],
    revealCuePatterns: ['isolating language', 'few and a']
  },
  {
    id: 'ep03-en-s63-few-vs-afew-setup',
    startSec: 1962,
    kind: 'comparison',
    eyebrow: 'POLARITY INVERSION · FEW VS. A FEW',
    headline: 'Similar Physical Quantity — Totally Inverted Grammatical Polarity',
    leftTitle: 'Conceptual Translation',
    rightTitle: 'English Grammatical Polarity',
    rows: [
      { label: 'Quantity', left: '"few apples" & "a few apples" both feel small', right: 'Semantic polarities are 100% opposite!' },
      { label: '"few" (no a)', left: 'No obvious "no/not" word present', right: 'Inherently NEGATIVE (almost none / failure)' }
    ],
    revealCuePatterns: ['few apples', 'inherently negative']
  },
  {
    id: 'ep03-en-s64-policy-successes',
    startSec: 1990,
    kind: 'comparison',
    eyebrow: 'FEW VS. A FEW IN AN IELTS PASSAGE',
    headline: 'One Letter "a" Turns a Policy Disaster Into Real Achievement',
    leftTitle: '"had FEW successes"',
    rightTitle: '"had A FEW successes"',
    rows: [
      { label: 'Polarity', left: 'NEGATIVE — localized failure/disaster', right: 'POSITIVE — confirms real gains achieved' },
      { label: 'Tone', left: 'Signals disappointment or inadequacy', right: 'Insists on existence & positive outcomes' }
    ],
    revealCuePatterns: ['localized disaster', 'semantically positive']
  },
  {
    id: 'ep03-en-s65-anomalies-little-alittle',
    startSec: 2018,
    kind: 'worked_example',
    eyebrow: 'EXAM IMPACT · FEW/A FEW & LITTLE/A LITTLE',
    headline: 'One Missing Letter "a" Creates a Direct FALSE Contradiction',
    prompt: 'Passage: "found A FEW anomalies"  |  Statement: "found FEW anomalies"',
    statement: 'Identical polarity law governs uncountable "little" (≈0) vs. "a little" (foundational engagement).',
    highlightWords: ['A FEW', 'FEW'],
    highlightCuePattern: 'anomalies',
    steps: [
      'Step 1: "a few anomalies" proves existence; "few" means almost zero → FALSE.',
      'Step 2: Same polarity flip on "little interest" vs. "a little interest".'
    ],
    stepCuePatterns: ['answer is false', 'little interest'],
    answerReveal: 'One Missing "a" Creates a Direct FALSE Contradiction',
    answerCuePattern: 'answer is false'
  },
  {
    id: 'ep03-en-s65b-little-alittle-adverbs',
    startSec: 2046,
    kind: 'comparison',
    eyebrow: 'UNCOUNTABLE POLARITY + STEALTH ADVERBS',
    headline: 'Little vs. A Little — Plus Adverbial Stealth Negations',
    leftTitle: 'Little vs. A Little',
    rightTitle: 'Stealth Negation Adverbs',
    rows: [
      { label: 'Meaning', left: '"little interest" (≈0) vs. "a little" (engaged)', right: 'No obvious "not" or "no" marker present' },
      { label: 'Next Trap', left: 'Same single-letter polarity flip', right: 'Adverbial negations: hardly · scarcely · seldom' }
    ],
    revealCuePatterns: ['little interest', 'adverbial negations']
  },
  {
    id: 'ep03-en-s66-stealth-adverbs',
    startSec: 2074,
    kind: 'worked_example',
    eyebrow: 'THAI L1 TRIPWIRE 2 · STEALTH ADVERBIAL NEGATIONS',
    headline: 'Hardly, Scarcely & Seldom Flip Propositions Negative Without "Not"',
    prompt: 'Passage: "Orchid is SELDOM found outside rainforest."  |  Statement: "COMMONLY found in urban gardens."',
    statement: 'Because Thai negation is explicit, stealth negative adverbs slip past hurried scanners.',
    highlightWords: ['SELDOM', 'COMMONLY'],
    highlightCuePattern: 'seldom',
    steps: [
      'Step 1: "Seldom found outside rainforest" = functionally NOT found elsewhere.',
      'Step 2: "Commonly found in urban gardens" directly contradicts "seldom" → FALSE.'
    ],
    stepCuePatterns: ['rainforest canopy', 'urban gardens'],
    answerReveal: '"Seldom" Declares Functional Negation Inside the Clause',
    answerCuePattern: 'rainforest canopy'
  },
  {
    id: 'ep03-en-s66b-seldom-false-verdict',
    startSec: 2100,
    kind: 'worked_example',
    eyebrow: 'STEALTH NEGATION VERDICT',
    headline: '"Commonly Found" Directly Contradicts "Seldom Found" → FALSE',
    prompt: 'Passage: "SELDOM outside rainforest" vs. Statement: "COMMONLY in urban gardens"',
    statement: 'Processing "seldom" merely as a time word misses the hard negative boundary completely.',
    highlightWords: ['negative boundary'],
    highlightCuePattern: 'negative boundary',
    steps: [
      'Step 1: "Commonly in urban gardens" directly clashes with "seldom".',
      'Step 2: Treat hardly / scarcely / seldom as strict negative walls.'
    ],
    stepCuePatterns: ['urban gardens', 'negative boundary'],
    answerReveal: 'Direct Contradiction → Verdict: FALSE',
    answerCuePattern: 'negative boundary'
  },
  {
    id: 'ep03-en-s67-nominalization-concept',
    startSec: 2126,
    kind: 'statement',
    eyebrow: 'THAI L1 TRIPWIRE 3 · VERB-TO-NOUN NOMINALIZATION',
    headline: 'C2 Academic Writing Turns Active Verbs Into Static Noun Phrases',
    lines: [
      'Nominalization transforms an action (verb) into a static concept (noun)',
      'Packs dense academic ideas into compact clauses',
      'Forces readers to translate seamlessly between verbs & noun phrases'
    ],
    lineCuePatterns: ['nominalization', 'static concept', 'concept-based']
  },
  {
    id: 'ep03-en-s68-nominalization-example',
    startSec: 2154,
    kind: 'comparison',
    eyebrow: 'NOMINALIZATION IN ACTION',
    headline: '"Grew Rapidly" Morphs Into "A Sharp Rise in the Expansion"',
    leftTitle: 'Passage (Active Verb)',
    rightTitle: 'Statement (Nominalized Noun)',
    rows: [
      { label: 'Action → Noun', left: '"grew rapidly"', right: '"a sharp rise in the expansion"' },
      { label: 'Subject', left: '"the city’s industrial sector"', right: '"urban industries during the 90s"' }
    ],
    revealCuePatterns: ['grew rapidly', 'sharp rise']
  },
  {
    id: 'ep03-en-s69-double-negatives-fatigue',
    startSec: 2184,
    kind: 'statement',
    eyebrow: 'THAI L1 TRIPWIRE 4 · DOUBLE NEGATIVES',
    headline: 'How Double Negatives Drain Working Memory in Passage 3',
    lines: [
      'Example: "rarely fails to attract" instead of "attracts many visitors"',
      'Engineered to tax working memory during severe Passage 3 fatigue',
      'Forces a manual cognitive reset instead of automatic comprehension'
    ],
    lineCuePatterns: ['double negatives', 'attracts a lot', 'cognitive fatigue']
  },
  {
    id: 'ep03-en-s70-double-negatives-math',
    startSec: 2212,
    kind: 'worked_example',
    eyebrow: 'DOUBLE NEGATIVE ALGEBRAIC CANCELLATION',
    headline: 'Cancel Two Negatives Fast: "Rarely Fails" & "Hardly Surprising"',
    prompt: '(1) "Rarely fails to attract"  |  (2) "Results were hardly surprising"',
    statement: 'Hold Negative 1 + Negative 2, cancel mathematically, and read the clean positive.',
    highlightWords: ['Rarely fails', 'hardly surprising'],
    highlightCuePattern: 'rarely',
    steps: [
      'Step 1: "Rarely fails" = does not fail = succeeds almost all the time.',
      'Step 2: "Hardly surprising" = NOT unexpected = predictable!'
    ],
    stepCuePatterns: ['short term memory', 'succeeds almost all'],
    answerReveal: '"Rarely Fails" = Does Not Fail = Succeeds Almost Always',
    answerCuePattern: 'succeeds almost all'
  },
  {
    id: 'ep03-en-s70b-hardly-surprising',
    startSec: 2240,
    kind: 'worked_example',
    eyebrow: 'DOUBLE NEGATIVE EXAMPLE 2',
    headline: '"Hardly Surprising" = NOT Unexpected = Predictable',
    prompt: 'Passage phrase: "The laboratory results were HARDLY SURPRISING."',
    statement: 'Algebraic cancellation converts confusing academic hedging into plain meaning.',
    highlightWords: ['HARDLY', 'SURPRISING'],
    highlightCuePattern: 'hardly surprising',
    steps: [
      'Step 1: "hardly" = negative · "surprising" = unexpected.',
      'Step 2: NOT unexpected = predictable!'
    ],
    stepCuePatterns: ['unexpected', 'predictable'],
    answerReveal: '"Hardly Surprising" Simply Means PREDICTABLE',
    answerCuePattern: 'predictable'
  },

  // ── 2266..2588s: Three Interactive Audio Drills (STRICTLY POST-PAUSE!) ────────
  {
    id: 'ep03-en-s71-drills-intro',
    startSec: 2266,
    kind: 'statement',
    eyebrow: 'INTERACTIVE AUDIO DRILLS · COURTROOM HOT SEAT',
    headline: 'Commit to a Verdict in Your Head Before Every Reveal',
    lines: [
      'Transition from passive theory to live real-time ruling under pressure',
      'Each drill reads a passage excerpt, statement, and 3-second pause',
      'Force your brain to rule TRUE, FALSE, or NOT GIVEN before reveal'
    ],
    lineCuePatterns: ['interactive audio drills', 'emotional regulation', 'passage excerpt']
  },
  {
    id: 'ep03-en-s71b-drill-rules',
    startSec: 2288,
    kind: 'statement',
    eyebrow: 'HOW THE AUDIO DRILLS WORK',
    headline: 'Force a Verdict During the 3-Second Mental Pause',
    lines: [
      'Do not wait passively for the explanation — commit to a ruling',
      'Pick TRUE, FALSE, or NOT GIVEN during the pause',
      'Next: Drill A targets the Outside Knowledge Trap'
    ],
    lineCuePatterns: ['mental pause', 'make a ruling', 'band 8\.5']
  },
  {
    id: 'ep03-en-s72-drill-a-prompt',
    startSec: 2308,
    kind: 'worked_example',
    eyebrow: 'DRILL A · OUTSIDE KNOWLEDGE TRAP (PAUSE & RULE)',
    headline: 'Dr. Chen’s Solid-State Battery: Lock In Your Verdict',
    prompt: 'Statement: "The new battery alloy outperformed standard lithium cells in hot desert conditions."',
    statement: 'Passage: "Dr. Chen’s team tested the solid-state battery in sub-zero chambers, retaining 92% after 500 cycles."',
    highlightWords: ['sub-zero', 'hot desert'],
    highlightOffsetSec: 12.0,
    steps: [
      'Step 1: Passage evidence — sub-zero chambers, 92% retention after 500 cycles.',
      'Step 2: Pause now — commit mentally to TRUE, FALSE, or NOT GIVEN!'
    ],
    stepOffsetsSec: [14.0, 26.5],
    answerReveal: 'Hold Your Ruling — Audit Both Tempting Instincts Next',
    answerOffsetSec: 28.0
  },
  {
    id: 'ep03-en-s73-drill-a-wrong-instincts',
    startSec: 2338,
    kind: 'comparison',
    eyebrow: 'DRILL A · TWO FAILING HUMAN INSTINCTS',
    headline: 'Why Both "TRUE" and "FALSE" Instincts Fail Here',
    leftTitle: 'Instinct A → Guesses TRUE',
    rightTitle: 'Instinct B → Guesses FALSE',
    rows: [
      { label: 'Thought', left: 'Solid-state beats lithium overall', right: 'Sub-zero vs. hot desert are opposites' },
      { label: 'Error', left: 'Imports outside battery knowledge', right: 'Mistakes unstated opposite for contradiction' }
    ],
    revealCuePatterns: ['global standard', 'superior technology']
  },
  {
    id: 'ep03-en-s73b-drill-a-both-fail',
    startSec: 2360,
    kind: 'statement',
    eyebrow: 'DRILL A · WHY BOTH INTUITIVE PATHWAYS FAIL',
    headline: 'External Synthesis & Unstated Opposites Both Score Zero',
    lines: [
      'Sub-zero vs. hot desert looks opposite → tempts a FALSE guess',
      'Both TRUE and FALSE pathways lead straight to a failing mark',
      'Why? Both rely on external synthesis rather than passage record'
    ],
    lineCuePatterns: ['maybe it\'s false', 'failing score', 'external synthesis']
  },
  {
    id: 'ep03-en-s74-drill-a-record-check',
    startSec: 2382,
    kind: 'worked_example',
    eyebrow: 'DRILL A · BACK TO THE COURTROOM RECORD',
    headline: 'Isolate Controlling Claims: Neither Variable Exists in the Text',
    prompt: 'Claims to verify: (1) "outperformed standard lithium cells" · (2) "hot desert conditions"',
    statement: 'Explicit passage record contains ONLY sub-zero chambers & 92% retention.',
    highlightWords: ['standard lithium cells', 'hot desert'],
    highlightCuePattern: 'standard lithium',
    steps: [
      'Step 1: Explicit record gives sub-zero chambers & 92% retention only.',
      'Step 2: Neither "standard lithium cells" nor "hot desert" exists in text.'
    ],
    stepCuePatterns: ['sub-zero chambers', 'neither of those variables'],
    answerReveal: 'Zero Data Exists in Record — Ready for Final Ruling',
    answerCuePattern: 'neither of those variables'
  },
  {
    id: 'ep03-en-s75-drill-a-verdict',
    startSec: 2408,
    kind: 'math_board',
    eyebrow: 'DRILL A · FINAL COURTROOM RULING',
    headline: 'You Cannot Contradict a Metric Never Established',
    prompt: 'Missing Baseline + Missing Environment = Silent Record',
    items: [
      { badge: 'Lithium Cells', value: 'Absent', note: 'Never mentioned anywhere in passage', tone: 'gold' },
      { badge: 'Hot Desert', value: 'Absent', note: 'Zero hot-climate metrics reported', tone: 'gold' }
    ],
    itemCuePatterns: ['standard lithium', 'hot desert'],
    result: {
      label: 'Drill A Verdict',
      value: 'NOT GIVEN',
      explanation: 'Polar-opposite climate without data is silence, never contradiction'
    },
    resultTone: 'sage',
    resultCuePattern: 'definitively not given'
  },
  {
    id: 'ep03-en-s76-drill-b-prompt',
    startSec: 2438,
    kind: 'worked_example',
    eyebrow: 'DRILL B · SCOPE & SYNONYM MATCH (PAUSE & RULE)',
    headline: 'March Town Hall Attendance: Lock In Your Verdict',
    prompt: 'Statement: "Attendance at the first public meeting in March was low."',
    statement: 'Passage: "While few residents attended the initial town hall meeting in March, nearly 300 citizens packed the follow-up vote."',
    highlightWords: ['initial town hall', 'first public meeting'],
    highlightOffsetSec: 12.0,
    steps: [
      'Step 1: Pause & commit to your verdict before semantic mapping starts.',
      'Step 2: Event aligns — "first public meeting" = "initial town hall meeting".'
    ],
    stepOffsetsSec: [18.5, 24.5],
    answerReveal: 'Event Aligned — Now Evaluate "Few Residents" Next',
    answerOffsetSec: 27.0
  },
  {
    id: 'ep03-en-s77-drill-b-polarity',
    startSec: 2468,
    kind: 'statement',
    eyebrow: 'DRILL B · CONTROLLING QUANTIFIER ANALYSIS',
    headline: 'Evaluate "Few Residents" Through L1 Semantic Polarity',
    lines: [
      'Chronology and event align cleanly with the initial March meeting',
      'Passage states "few residents attended" — WITHOUT the article "a"',
      'Negative quantifier "few" establishes almost nobody attended'
    ],
    lineCuePatterns: ['chronology', 'few residents', 'almost nobody']
  },
  {
    id: 'ep03-en-s78-drill-b-verdict',
    startSec: 2492,
    kind: 'worked_example',
    eyebrow: 'DRILL B · FINAL COURTROOM RULING',
    headline: 'Severe Lack of People = Low Attendance (Zero Shared Words)',
    prompt: 'Passage: "few residents attended"  |  Statement: "attendance... was low"',
    statement: 'Concepts map flawlessly without relying on identical surface vocabulary.',
    highlightWords: ['few residents', 'low attendance'],
    highlightCuePattern: 'low attendance',
    steps: [
      'Step 1: "few residents" = severe lack of people.',
      'Step 2: Semantically synonymous with "low attendance".'
    ],
    stepCuePatterns: ['severe lack', 'low attendance'],
    answerReveal: 'Drill B Verdict: TRUE',
    answerOffsetSec: 12.8,
    answerCuePattern: 'verdict is true'
  },
  {
    id: 'ep03-en-s79-drill-c-prompt',
    startSec: 2510,
    kind: 'worked_example',
    eyebrow: 'DRILL C · ABSOLUTE CONTRADICTION (PAUSE & RULE)',
    headline: 'Coral Samples & Extreme Quantifier: Lock In Your Verdict',
    prompt: 'Statement: "Amateur divers are occasionally permitted to collect coral fragments."',
    statement: 'Passage: "Only licensed marine biologists are permitted to collect live coral samples inside the boundary."',
    highlightWords: ['licensed marine biologists'],
    highlightOffsetSec: 5.5,
    steps: [
      'Step 1: Pause now and deploy the Opposite Test mentally.',
      'Step 2: Statement grants access to amateur divers (even if "occasionally").'
    ],
    stepOffsetsSec: [22.5, 25.5],
    answerReveal: 'Statement Grants Access — Now Audit Passage Boundary',
    answerOffsetSec: 28.0
  },
  {
    id: 'ep03-en-s80-drill-c-boundary',
    startSec: 2540,
    kind: 'statement',
    eyebrow: 'DRILL C · ANALYZE THE PASSAGE BOUNDARY',
    headline: 'Extreme Quantifier "ONLY" Builds an Impenetrable Wall',
    lines: [
      'Statement grants occasional permission to amateur divers',
      'Passage controlling claim is driven by extreme quantifier "ONLY"',
      '"Only licensed marine biologists" creates an exclusionary boundary'
    ],
    lineCuePatterns: ['grants access', 'only', 'exclusionary boundary']
  },
  {
    id: 'ep03-en-s81-drill-c-verdict',
    startSec: 2564,
    kind: 'worked_example',
    eyebrow: 'DRILL C · FINAL COURTROOM RULING',
    headline: 'Exclusive Restriction Makes Amateur Permission Impossible',
    prompt: 'Passage: "ONLY licensed marine biologists..." vs. Statement: "amateur divers permitted"',
    statement: 'Every demographic outside licensed biologists is mathematically locked out.',
    highlightWords: ['mathematically impossible'],
    highlightCuePattern: 'mathematically impossible',
    steps: [
      'Step 1: Exclusive biologist-only rule locks amateur divers out completely.',
      'Step 2: Absolute boundary directly contradicts the statement’s access.'
    ],
    stepCuePatterns: ['mathematically impossible', 'directly contradicts'],
    answerReveal: 'Drill C Verdict: FALSE',
    answerOffsetSec: 19.6,
    answerCuePattern: 'verdict is false'
  },

  // ── 2588..2940s: Exam-Day Pacing Checklist (Order, Tape & 90-Second Rule) ─────
  {
    id: 'ep03-en-s82-40-items-fatigue',
    startSec: 2588,
    kind: 'statement',
    eyebrow: 'EXAM-DAY OPERATIONAL PHASE',
    headline: 'Executing Courtroom Logic 40 Times Demands Mechanical Pacing',
    lines: [
      'Running this logic 40 consecutive times under the clock is grueling',
      'Pacing strategy is the invisible architecture of a Band 8.5 score',
      'Enter the Exam-Day Pacing Checklist for Reading'
    ],
    lineCuePatterns: ['40 consecutive', 'invisible architecture', 'pacing checklist']
  },
  {
    id: 'ep03-en-s83-passage-order-superpower',
    startSec: 2618,
    kind: 'statement',
    eyebrow: 'STRUCTURAL ADVANTAGE · PASSAGE ORDER SUPERPOWER',
    headline: 'TFNG & YNNG Answers ALWAYS Appear in Chronological Order',
    lines: [
      'Greatest tactical weapon in Reading: the Passage Order Superpower',
      'Answers for TFNG & YNNG always follow linear chronological order',
      'Q5 evidence will NEVER hide above Q1 in Paragraph A'
    ],
    lineCuePatterns: ['passage order', 'chronological order', 'too good to be true']
  },
  {
    id: 'ep03-en-s84-linear-progression',
    startSec: 2648,
    kind: 'diagram',
    eyebrow: 'UNALTERABLE IELTS DESIGN RULE',
    headline: 'Linear Question Flow Mirrors Linear Text Progression',
    nodes: [
      { step: '01', title: 'Zero Exceptions', detail: 'Unalterable rule across both TFNG & YNNG blocks' },
      { step: '02', title: 'Linear Lock', detail: 'Q1 → Q2 → Q3 → Q4 → Q5 always march downward' },
      { step: '03', title: 'Anchor Q2', detail: 'Spot Q2 in middle of Paragraph B and answer it' }
    ],
    revealCuePatterns: ['never', 'unalterable', 'linear progression']
  },
  {
    id: 'ep03-en-s84b-anchor-q2-para-b',
    startSec: 2668,
    kind: 'statement',
    eyebrow: 'WEAPONIZING PASSAGE ORDER · STEP 1',
    headline: 'Lock Your First Coordinate: Find Q2 in Middle of Paragraph B',
    lines: [
      'Working through a block of five TFNG items in order',
      'Locate anchor sentence for Q2 in middle of Paragraph B → answer it',
      'Now scan for Q3 — what happens if Q3 is nowhere to be found?'
    ],
    lineCuePatterns: ['five true false', 'paragraph b', 'answer it']
  },
  {
    id: 'ep03-en-s85-weaponize-skip',
    startSec: 2690,
    kind: 'worked_example',
    eyebrow: 'PASSAGE ORDER IN ACTION · GEOGRAPHIC TRAP',
    headline: 'Skip Missing Q3 → Anchor Q4 in Line 1 of Paragraph D',
    prompt: 'Coordinates locked: Q2 (mid-Paragraph B) · Q4 (Line 1 of Paragraph D)',
    statement: 'Cannot spot Q3? Do not panic — strategically skip ahead to lock Q4’s coordinates.',
    highlightWords: ['Paragraph B', 'Paragraph D'],
    highlightCuePattern: 'paragraph d',
    steps: [
      'Step 1: Skip elusive Q3 strategically and locate Q4 in Paragraph D.',
      'Step 2: Geographic coordinates locked — where can Q3 possibly exist?'
    ],
    stepCuePatterns: ['skip it', 'paragraph d'],
    answerReveal: 'Q3 Is Geographically Trapped Between Para B and Para D',
    answerCuePattern: 'geographic coordinates'
  },
  {
    id: 'ep03-en-s86-missing-from-gap-ng',
    startSec: 2716,
    kind: 'diagram',
    eyebrow: 'MATHEMATICAL CERTAINTY FOR NOT GIVEN',
    headline: 'If Q3 Isn’t Inside the Trapped Window, It Does Not Exist',
    nodes: [
      { step: '01', title: 'Exact Window', detail: 'Bottom of Para B → Para C → top of Para D' },
      { step: '02', title: 'Zero Panic', detail: 'Never re-read the entire 2-page article again' },
      { step: '03', title: 'Certain Ruling', detail: 'Missing from the gap → mark NOT GIVEN cleanly' }
    ],
    revealCuePatterns: ['bottom half of b', 'two page article', 'mathematical certainty']
  },
  {
    id: 'ep03-en-s87-break-anxiety-loop',
    startSec: 2746,
    kind: 'statement',
    eyebrow: 'COMPUTER-TEST ADVANTAGE',
    headline: 'Pair Passage Order With the On-Screen Highlight Function',
    lines: [
      'Geographic trapping eliminates endless re-scanning & anxiety loops',
      'On computer tests, pair this logic directly with digital tools',
      'Your best friend on screen: the bright yellow highlight function'
    ],
    lineCuePatterns: ['anxiety loop', 'digital tools', 'highlight tool']
  },
  {
    id: 'ep03-en-s88-crime-scene-tape',
    startSec: 2776,
    kind: 'diagram',
    eyebrow: 'BRIGHT YELLOW CRIME-SCENE TAPE',
    headline: 'Visually Fence Off Every Single Paragraph Gap on Screen',
    nodes: [
      { step: '01', title: 'Mark Q1 & Q2', detail: 'Drag bright yellow highlight across every anchor found' },
      { step: '02', title: 'Crime-Scene Tape', detail: 'Yellow tape for Q2 & Q4 fences off Q3’s exact zone' },
      { step: '03', title: 'Prevent Wandering', detail: 'Stops eyes drifting back to Para A in panic' }
    ],
    revealCuePatterns: ['bright yellow', 'crime scene tape', 'fencing off']
  },
  {
    id: 'ep03-en-s89-walk-away-sunk-cost',
    startSec: 2804,
    kind: 'statement',
    eyebrow: 'STOPPING SUNK-COST FALLACY',
    headline: 'No Evidence Inside the Yellow Tape? Mark NG & Walk Away',
    lines: [
      'Visual fence isolates the ONLY possible location for Q3',
      'If evidence is absent inside the tape, the investigation is over',
      'Managing sunk cost brings us to the uncompromising 90-Second Rule'
    ],
    lineCuePatterns: ['visual fence', 'walk away', 'sunk cost']
  },
  {
    id: 'ep03-en-s90-90-second-math',
    startSec: 2830,
    kind: 'math_board',
    eyebrow: 'UNCOMPROMISING PACING LAW',
    headline: 'The 90-Second Rule: Why Agonizing Breaks the Math',
    prompt: '40 Complex Reading Questions ÷ 60 Minutes = Hard Time Ceiling',
    items: [
      { badge: 'Total Budget', value: '60 Mins', note: 'Across 3 dense passages & 40 items', tone: 'cream' },
      { badge: 'Average Cap', value: '1.5 Min / Q', note: '90 seconds max — including passage reading', tone: 'gold' }
    ],
    itemCuePatterns: ['40 complex', '1\\.5 minutes'],
    result: {
      label: 'Red Zone',
      value: 'Never Spend 3 Mins',
      explanation: 'Spending 3 mins agonizing on 1 statement wrecks your clock'
    },
    resultTone: 'terracotta',
    resultCuePattern: 'three minutes'
  },
  {
    id: 'ep03-en-s91-hitting-the-85s-wall',
    startSec: 2860,
    kind: 'statement',
    eyebrow: 'WHEN THE CLOCK HITS 85–90 SECONDS',
    headline: 'Stuck Inside the Window at 90s? Trust the Test Mechanics',
    lines: [
      'You fenced the exact text, isolated claims & ran the Opposite Test',
      'Clock hits 80s → 85s → 90s with zero clear match or contradiction',
      'Do not freeze — trust what persistent ambiguity is telling you'
    ],
    lineCuePatterns: ['hit a wall', '85 seconds', '90 seconds']
  },
  {
    id: 'ep03-en-s92-ambiguity-is-answer',
    startSec: 2890,
    kind: 'worked_example',
    eyebrow: '90-SECOND ESCAPE PROTOCOL',
    headline: 'Ambiguity Itself Is the Signal → Mark NG, Flag & Move On',
    prompt: '90s elapsed inside exact window · No clear match or contradiction',
    statement: 'If no structural contradiction appears in 90s, the evidence is overwhelmingly likely missing.',
    highlightWords: ['ambiguity itself', 'Flag it'],
    highlightCuePattern: 'ambiguity itself',
    steps: [
      'Step 1: Recognize persistent ambiguity as a strong NOT GIVEN signal.',
      'Step 2: Mark NOT GIVEN, flag digitally for end review, move on fast!'
    ],
    stepCuePatterns: ['missing', 'flag it'],
    answerReveal: 'Never Let 1 Ambiguous Item Consume 5 Minutes',
    answerCuePattern: 'move on'
  },
  {
    id: 'ep03-en-s93-harvest-easy-marks',
    startSec: 2920,
    kind: 'statement',
    eyebrow: 'PROTECTING FORWARD MOMENTUM',
    headline: 'Sacrifice 1 Tough Item to Harvest 4 Easy Marks Ahead',
    lines: [
      'Burning 5 minutes on one murky NOT GIVEN drains mental bandwidth',
      'Running out of time forfeits 4 straightforward questions waiting ahead',
      'Forward momentum is the hallmark of a Band 8.5 Reading performance'
    ],
    lineCuePatterns: ['confusing', 'four incredibly', 'forward momentum']
  },

  // ── 2948..3122s: Grand Synthesis & Real-World Media Literacy ──────────────────
  {
    id: 'ep03-en-s94-recap-delivery-engine',
    startSec: 2948,
    kind: 'roadmap',
    eyebrow: 'EPISODE 03 RECAP · ARCHITECTURE',
    headline: '2026 Digital Focus, Equating & 4-Step Decision Engine',
    milestones: [
      { phase: 'DELIVERY', title: '2026 Focus', detail: 'Anchor screen text against eye-jump friction' },
      { phase: 'SCORING', title: 'Equating', detail: 'Approximate cutoffs adjust fairly for difficulty' },
      { phase: 'ENGINE', title: '4-Step Filter', detail: 'Controlling claims · anchors · Opposite Test' }
    ],
    revealCuePatterns: ['2026 delivery', 'statistical equating', 'four-step decision']
  },
  {
    id: 'ep03-en-s95a-recap-5-traps',
    startSec: 2978,
    kind: 'diagram',
    eyebrow: 'EPISODE 03 RECAP · FIVE CLASSIC TRAPS',
    headline: 'Quantifiers, Fake Comparisons, Causation, Modality & Ego',
    nodes: [
      { step: '01', title: 'Boundaries', detail: 'Extreme quantifiers & hallucinated comparisons' },
      { step: '02', title: 'Causation', detail: 'Chronological post-hoc cause-effect fallacies' },
      { step: '03', title: 'Illusions', detail: 'Dopamine word-matching & outside-knowledge ego' }
    ],
    revealCuePatterns: ['five classic logic', 'cause and effect', 'outside knowledge']
  },
  {
    id: 'ep03-en-s95b-recap-l1-pacing',
    startSec: 3006,
    kind: 'diagram',
    eyebrow: 'EPISODE 03 RECAP · L1 TRIPWIRES & CLOCK MASTERY',
    headline: 'Semantic Polarity, Double Negatives & 90-Second Control',
    nodes: [
      { step: '01', title: 'L1 Polarity', detail: 'few vs. a few · stealth adverbs like seldom' },
      { step: '02', title: 'Double Negs', detail: 'Cancel double negatives cleanly under fatigue' },
      { step: '03', title: 'Clock Law', detail: 'Passage Order Superpower + 90-Second Rule' }
    ],
    revealCuePatterns: ['few versus a few', 'double negatives', '90 second rule']
  },
  {
    id: 'ep03-en-s96-recap-pacing-shift',
    startSec: 3032,
    kind: 'statement',
    eyebrow: 'THE COMPLETE PARADIGM SHIFT',
    headline: 'You No Longer Read to Be Informed — You Adjudicate Evidence',
    lines: [
      'Complete paradigm shift: read like a courtroom judge, not a fan',
      'This analytical framework reaches far beyond the testing center',
      'Real power: applying courtroom logic to daily information'
    ],
    lineCuePatterns: ['adjudicate evidence', 'testing center', 'consume every single day']
  },
  {
    id: 'ep03-en-s97-daily-media-courtroom',
    startSec: 3062,
    kind: 'comparison',
    eyebrow: 'BEYOND THE EXAM · REAL-WORLD MEDIA LITERACY',
    headline: 'View Daily Feeds & Viral Claims Through the IELTS Justice Court',
    leftTitle: 'Everyday Media Traps',
    rightTitle: 'Band 8.5 Judge Filter',
    rows: [
      { label: 'Politics', left: 'Extreme quantifiers ("all / never") radicalize nuance', right: 'Spots quantifier swaps immediately' },
      { label: 'Tech Ads', left: '"Faster & more efficient" with zero stated baseline', right: 'Flags fake comparisons as NOT GIVEN' }
    ],
    revealCuePatterns: ['extreme quantifiers', 'fake comparisons']
  },
  {
    id: 'ep03-en-s98-closing-media-literacy',
    startSec: 3092,
    kind: 'hero',
    eyebrow: 'FINAL TAKEAWAY · EP 03 COMPLETE',
    headline: 'The TFNG Matrix Is a Lifelong Tool for Media Literacy',
    badge: 'Band 8.5 Mindset',
    subline: 'Spot logical gaps, unstated comparisons & over-inference daily — and dominate Reading.',
    metrics: [
      { label: 'GAP CHECK', value: 'Baselines', note: 'Catch "faster" claims with zero baseline' },
      { label: 'HABIT', value: 'Daily Lens', note: 'Practice courtroom logic on real news' },
      { label: 'EXAM DAY', value: 'Unstoppable', note: 'Reading passages will not stand a chance' }
    ],
    revealCuePatterns: ['logical gaps', 'media literacy', 'band 8\\.5']
  }
];

compileEpisodeStoryboard({
  episodeId: 'ielts-reading-tfng-ynng',
  epNumber: 'EP 03',
  lang: 'en',
  title: 'Reading TFNG & YNNG: Courtroom Logic, Opposite Test & 90-Second Rule (EN)',
  targetBadge: 'Band 8.0+',
  headerLabel: 'IELTS  /  EP 03 READING TFNG/YNNG  •  EN',
  transcriptPath: path.join(REPO_ROOT, 'qa-reports/transcripts/ielts-reading-tfng-ynng-en.full.transcript.json'),
  outPath: path.join(REPO_ROOT, 'shared/storyboards/ielts-reading-tfng-ynng-en.full.json'),
  rawSlides: RAW_SLIDES
});
