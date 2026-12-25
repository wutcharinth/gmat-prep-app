#!/usr/bin/env node
/**
 * Curated, narration-aligned full storyboard compiler for EP 06 EN:
 * IELTS General Training Writing Task 1: The Three-Register Matrix & Letter Masterclass (48m 17s).
 *
 * 104 bespoke curated slides (every slide strictly 15–30s, avg ~27.9s, zero stalls,
 * exact word-level ASR alignment, strict post-pause Drill A/B/C & Camera Makeover reveals,
 * zero static headline/statement spoilers, clean Unicode → arrows, concise copy).
 */

import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { compileEpisodeStoryboard } from './storyboard-compiler-lib.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '../..');

const RAW_SLIDES = [
  // ── 0..308s: Sydney Visa Stakes, Compliance Matrix, 2026 Hybrid & Fixed Rubric
  {
    id: 'ep06-en-s01-sydney-engineer-stakes',
    startSec: 0,
    kind: 'hero',
    eyebrow: 'EP 06 · GENERAL TRAINING WRITING TASK 1',
    headline: 'A Skilled Engineer With a Sydney Offer — One Final Hurdle',
    badge: 'GT Letters',
    subline: 'Flawless grammar and massive technical vocabulary still stall on GT Task 1.',
    metrics: [
      { label: 'PROFILE', value: 'Pro Engineer', note: 'Strong English & career offer in Sydney' },
      { label: 'STAKES', value: 'Visa Gate', note: 'Apartment packed — IELTS GT is the final step' },
      { label: 'TASK', value: 'Task 1 Letter', note: 'Writes what feels like a persuasive letter' }
    ],
    revealCuePatterns: ['engineer', 'Sydney', 'final hurdle']
  },
  {
    id: 'ep06-en-s02-one-letter-s-denial',
    startSec: 28,
    kind: 'worked_example',
    eyebrow: 'THE BRUTAL VERDICT',
    headline: 'Two Weeks Later: Visa Stalled Over a Single Letter "S"',
    prompt: 'Candidate wrote one brilliant, deeply detailed idea for a prompt bullet.',
    statement: 'Missed Band 8.0 target because the prompt asked for "ideas" (plural).',
    highlightWords: ['ideas'],
    highlightCuePattern: 'with an S',
    steps: [
      'Results arrive two weeks later — misses the required score.',
      'One detailed idea fails when the prompt specifies plural "ideas".'
    ],
    stepCuePatterns: ['two weeks later', 'one brilliant'],
    answerReveal: 'One Missing Plural Detail Can Stall an Entire Visa',
    answerCuePattern: 'ideas'
  },
  {
    id: 'ep06-en-s03-hidden-trapdoors',
    startSec: 56,
    kind: 'statement',
    eyebrow: 'HIDDEN LANGUAGE TRAPDOORS',
    headline: 'One Plural Noun or Tone Slip Creates a Massive Bottleneck',
    lines: [
      'The plural trap trips thousands of capable professionals yearly',
      'A tiny social-tone mismatch caps scores despite strong fluency',
      'Core hurdle for skilled migration worldwide'
    ],
    lineCuePatterns: ['plural trap', 'thousands of times', 'social tone']
  },
  {
    id: 'ep06-en-s04-migration-gravity-rules',
    startSec: 84,
    kind: 'diagram',
    eyebrow: 'SKILLED MIGRATION GATEWAY',
    headline: 'Demystifying GT Task 1 for AU, CA, NZ & UK Pathways',
    nodes: [
      { title: '4 Destinations', subtitle: 'Australia · Canada · New Zealand · UK', tone: 'gold' },
      { title: 'Hidden Gravity', subtitle: 'Feels like unseen rules suddenly changed', tone: 'terracotta' },
      { title: 'Core Focus', subtitle: 'Complete 2026 GT Task 1 letter system', tone: 'sage' }
    ],
    revealCuePatterns: ['Australia', 'gravity', 'Writing Task 1']
  },
  {
    id: 'ep06-en-s05-masterclass-mission',
    startSec: 112,
    kind: 'roadmap',
    eyebrow: '2026 EXHAUSTIVE MASTERCLASS',
    headline: 'Total Control Over Tone, Register & Bullet Execution',
    milestones: [
      { step: '1', title: 'Tone & Register', note: 'Master Formal, Semi-Formal & Informal' },
      { step: '2', title: 'Bullet Precision', note: 'Eliminate plural & tense trapdoors' },
      { step: '3', title: 'End Anxiety', note: 'Dismantle fear of a "subjective grader"' }
    ],
    revealCuePatterns: ['masterclass', 'bullet point', 'subjective']
  },
  {
    id: 'ep06-en-s06-dismantle-subjective-myth',
    startSec: 140,
    kind: 'comparison',
    eyebrow: 'PSYCHOLOGICAL BARRIER #1',
    headline: 'It Is Not a Grader’s "Vibe" — It Is a Strict Compliance Matrix',
    leftTitle: 'Common Candidate Myth',
    rightTitle: 'Actual IELTS Rubric',
    rows: [
      { label: 'Belief', left: '"Examiner didn’t like my vibe or style"', right: 'Highly calibrated matrix of compliance' },
      { label: 'Control', left: 'Feels random & unpredictable', right: 'Nearly mathematical — hit exact metrics' }
    ],
    revealCuePatterns: ['subjective', 'vibe', 'strict']
  },
  {
    id: 'ep06-en-s07-logistics-inform-strategy',
    startSec: 168,
    kind: 'statement',
    eyebrow: 'RUBRIC CLARITY & 2026 LOGISTICS',
    headline: 'Master the Metrics First — Then Match 2026 Test Delivery',
    lines: [
      'Rubric works like math: hit exact criteria, anxiety vanishes',
      'Not about decorative style — purely measurable execution',
      'Next: 2026 administrative delivery update in Thailand'
    ],
    lineCuePatterns: ['mathematical', 'exact metrics', 'Thailand']
  },
  {
    id: 'ep06-en-s08-idp-thailand-hybrid-2026',
    startSec: 196,
    kind: 'comparison',
    eyebrow: 'IDP THAILAND · 2026 DELIVERY UPDATE',
    headline: 'How the IELTS Testing Landscape Is Evolving in Thailand',
    leftTitle: 'Computer Sections',
    rightTitle: 'Optional Hybrid Mode',
    rows: [
      { label: 'Launch', left: 'Listening & Reading stay on computer', right: 'IDP Thailand hybrid from 6 Oct 2026' },
      { label: 'Writing', left: 'Keyboard typing & quick editing', right: 'Optional Writing on Paper mode' }
    ],
    revealCuePatterns: ['October 6th', 'writing on paper']
  },
  {
    id: 'ep06-en-s09-pencil-finality',
    startSec: 224,
    kind: 'statement',
    eyebrow: 'PAPER VS. KEYBOARD PLANNING',
    headline: 'On Paper You Cannot Copy-Paste — Plan With Finality Upfront',
    lines: [
      'Many test takers type far faster than they write by hand',
      'Keyboard allows copy-paste; paper activates different planning',
      'Holding a pencil demands upfront structural finality'
    ],
    lineCuePatterns: ['type way faster', 'copy paste', 'finality']
  },
  {
    id: 'ep06-en-s10-approximate-equating',
    startSec: 251,
    kind: 'comparison',
    eyebrow: 'OFFICIAL SCORING CLARITY',
    headline: 'Reading Tables Are Approximate Averages — Writing Rubric Is Fixed',
    leftTitle: 'Raw-to-Band Tables',
    rightTitle: 'Version Difficulty Curve',
    rows: [
      { label: 'Nature', left: 'Approximate — never written in stone', right: 'Varies slightly across test versions' },
      { label: 'Takeaway', left: 'Do not obsess over rigid online charts', right: 'Accounts for minute difficulty shifts' }
    ],
    revealCuePatterns: ['approximate', 'vary slightly']
  },
  {
    id: 'ep06-en-s11-fixed-writing-rubric',
    startSec: 281,
    kind: 'diagram',
    eyebrow: 'ACADEMIC VS. GT SCALING',
    headline: 'Reading Scales Differ — Yet Writing Criteria Stay Rigorously Fixed',
    nodes: [
      { title: 'Reading Scales', subtitle: 'Academic & GT use distinct band scales', tone: 'cream' },
      { title: 'Writing Rubric', subtitle: '4 criteria remain rigorously constant', tone: 'gold' },
      { title: 'Universal Rules', subtitle: 'Same bar on every test version worldwide', tone: 'sage' }
    ],
    revealCuePatterns: ['different scoring scales', 'rigorously fixed', 'rules are the rules']
  },

  // ── 309..650s: 165-200 Sweet Spot, Two Fatal Flaws & 3-Layer Mental Model ───
  {
    id: 'ep06-en-s12-task-constraints-sweet-spot',
    startSec: 309,
    kind: 'math_board',
    eyebrow: 'GT TASK 1 CONSTRAINTS',
    headline: '20 Minutes · 3 Mandatory Bullets · 165–200 Word Sweet Spot',
    prompt: 'Same Foundation Whether on Pencil in Bangkok or Keyboard in London',
    items: [
      { badge: 'Time Limit', value: '20 Minutes', note: 'Everyday or workplace letter scenario', tone: 'gold' },
      { badge: 'Mandatory', value: '3 Bullet Points', note: 'Every directive must be incorporated', tone: 'cream' }
    ],
    itemCuePatterns: ['20 minutes', 'three mandatory'],
    result: {
      label: 'Band 8.0+ Length',
      value: '165–200 Words',
      explanation: 'Optimal sweet spot for concrete depth without rushing'
    },
    resultTone: 'sage',
    resultOffsetSec: 29.5
  },
  {
    id: 'ep06-en-s13-why-150-is-dangerous',
    startSec: 339,
    kind: 'statement',
    eyebrow: 'THE 150-WORD DANGER ZONE',
    headline: 'Minimum Is 150 Words — Yet Aiming for 150 Caps Depth',
    lines: [
      'Instructions state a 150-word floor — aiming there is risky',
      'Band 8.0 Task Achievement requires deep bullet extension',
      'You must fully develop and extend all 3 bullet points'
    ],
    lineCuePatterns: ['minimum of 150', 'dangerous', 'fully develop']
  },
  {
    id: 'ep06-en-s14-skeleton-vs-300-word-trap',
    startSec: 366,
    kind: 'comparison',
    eyebrow: 'GOLDILOCKS LENGTH DISCIPLINE',
    headline: '150 = Empty Skeleton · 300 = Anxious Rambling Mess',
    leftTitle: 'Too Short (~150 Words)',
    rightTitle: 'Too Long (250–300 Words)',
    rows: [
      { label: 'Problem', left: 'Zero room for concrete narrative proof', right: 'Confuses raw word volume with fluency' },
      { label: 'Result', left: 'Reads like a bare skeleton of a letter', right: 'Rushing degrades accuracy under 20m clock' }
    ],
    revealCuePatterns: ['skeleton', '250 or 300']
  },
  {
    id: 'ep06-en-s15-why-rushing-degrades-gra',
    startSec: 394,
    kind: 'diagram',
    eyebrow: 'THE 300-WORD COLLAPSE',
    headline: 'Faster Writing Under 20 Min Triggers Tense & Drift Errors',
    nodes: [
      { title: 'Rambling Mess', subtitle: 'Unfocused filler steals editing time', tone: 'terracotta' },
      { title: 'Grammar Drops', subtitle: 'Tense slips & vocab repetition spike', tone: 'gold' },
      { title: 'Bullet Drift', subtitle: 'Strays away from exact prompt goals', tone: 'cream' }
    ],
    revealCuePatterns: ['unfocused mess', 'tense errors', 'drift entirely']
  },
  {
    id: 'ep06-en-s16-two-fatal-flaws-intro',
    startSec: 420,
    kind: 'statement',
    eyebrow: 'WHY FLUENT WRITERS STILL FAIL',
    headline: '165–200 Forces Discipline — Avoid the Two Instant Score Killers',
    lines: [
      'Tight length makes every single word pull real weight',
      'Two isolated fatal flaws cap fluent speakers immediately',
      'Fatal Flaw #1 (most pervasive): Tone or Register Mismatch'
    ],
    lineCuePatterns: ['pull its weight', 'two fatal flaws', 'most pervasive']
  },
  {
    id: 'ep06-en-s17-actor-breaking-character',
    startSec: 448,
    kind: 'diagram',
    eyebrow: 'FATAL FLAW #1 · TONE MISMATCH',
    headline: 'Tone Mismatch = An Actor Breaking Character Live on Stage',
    nodes: [
      { title: 'Social Role', subtitle: 'Examiner grades your social performance', tone: 'gold' },
      { title: 'Prompt Casts You', subtitle: 'e.g., "Write to your best friend" = peer', tone: 'sage' },
      { title: 'Broken Illusion', subtitle: 'Wrong register shatters credibility fast', tone: 'terracotta' }
    ],
    revealOffsetsSec: [10.5, 19.5, 29.0]
  },
  {
    id: 'ep06-en-s18-corporate-lawyer-in-living-room',
    startSec: 478,
    kind: 'worked_example',
    eyebrow: 'BREAKING CHARACTER EXAMPLE',
    headline: 'Corporate Lawyer Language in a Friend’s Living Room',
    prompt: 'Prompt: Write to your best friend about your upcoming visit.',
    statement: '"I am writing to formally inform you of my upcoming arrival."',
    highlightWords: ['formally inform', 'upcoming arrival'],
    highlightCuePattern: 'upcoming arrival',
    steps: [
      'Opens an intimate peer letter like a corporate legal notice.',
      'Illusion shatters — redefines how Lexical Resource is graded.'
    ],
    stepCuePatterns: ['illusion shatters', 'corporate lawyer'],
    answerReveal: 'Severe Register Penalty — Not a Big-Word Contest',
    answerCuePattern: 'lexical'
  },
  {
    id: 'ep06-en-s19-lexical-resource-redefined',
    startSec: 505,
    kind: 'comparison',
    eyebrow: 'LEXICAL RESOURCE MYTH BUSTED',
    headline: 'Big Words in the Wrong Social Setting Earn a Severe Penalty',
    leftTitle: 'Student Misconception',
    rightTitle: 'Actual Band 8+ Rubric',
    rows: [
      { label: 'Focus', left: 'Vocabulary size contest — biggest words', right: 'Flexibility & social appropriateness' },
      { label: 'Effect', left: 'Stiff formal words to a friend → PENALTY', right: 'Context dictates every word choice' }
    ],
    revealCuePatterns: ['vocabulary contest', 'appropriateness']
  },
  {
    id: 'ep06-en-s20-flaw2-incomplete-bullets',
    startSec: 533,
    kind: 'statement',
    eyebrow: 'FATAL FLAW #2 · INCOMPLETE BULLETS',
    headline: 'Skipping or Barely Touching 1 Bullet Hard-Caps Task Achievement',
    lines: [
      'Saying "photographic equipment" to a buddy fails situational fit',
      'Fatal Flaw #2: skipping, misreading, or under-developing a bullet',
      'Even a half-sentence afterthought caps Task Achievement hard'
    ],
    lineCuePatterns: ['photographic equipment', 'Incomplete bullet', 'half a sentence']
  },
  {
    id: 'ep06-en-s21-band8-three-layers-intro',
    startSec: 562,
    kind: 'statement',
    eyebrow: 'THE BAND 8.0+ MENTAL MODEL',
    headline: 'Flawless Grammar Cannot Save an Incomplete Prompt Response',
    lines: [
      'Skip one directive → Task Achievement is instantly hard-capped',
      'Even perfect grammar fails if you didn’t follow all instructions',
      'Band 8.0+ demands surgical precision across 3 distinct layers'
    ],
    lineCuePatterns: ['hard-kept', 'doesn\'t matter', 'three distinct layers']
  },
  {
    id: 'ep06-en-s22-three-layer-architecture',
    startSec: 591,
    kind: 'roadmap',
    eyebrow: 'THREE LAYERS OF BAND 8.0+ PRECISION',
    headline: 'Sentence 1 Purpose · Mapped Paragraphs · 100% Consistent Tone',
    milestones: [
      { step: 'L1', title: 'Sentence 1 Purpose', note: 'Crystal-clear reason for writing immediately' },
      { step: 'L2', title: '1 ¶ per Bullet', note: 'Visual letter maps directly onto 3 bullets' },
      { step: 'L3', title: '100% Tone Lock', note: 'Zero character drift greeting → sign-off' }
    ],
    revealCuePatterns: ['crystal clear purpose', 'one focused paragraph', 'map directly']
  },
  {
    id: 'ep06-en-s23-three-register-matrix-intro',
    startSec: 620,
    kind: 'diagram',
    eyebrow: 'FOUNDATIONAL ARCHITECTURE',
    headline: 'The Three-Register Tone Matrix Governs Every GT Letter',
    nodes: [
      { title: '100% Tone Lock', subtitle: 'Drift for 1 sentence → whole letter collapses', tone: 'gold' },
      { title: 'Tone Matrix', subtitle: 'Foundational architecture of GT Task 1', tone: 'sage' },
      { title: '3 Registers', subtitle: 'Formal · Semi-Formal · Informal boundaries', tone: 'terracotta' }
    ],
    revealOffsetsSec: [2.0, 21.5, 26.0]
  },

  // ── 650..1262s: Formal, Semi-Formal & Informal Mechanics + Sign-Off History ──
  {
    id: 'ep06-en-s24-formal-register-defined',
    startSec: 650,
    kind: 'statement',
    eyebrow: 'REGISTER 1 · FORMAL',
    headline: 'Formal = Unknown Recipient & Zero Personal Relationship',
    lines: [
      'Misdiagnosing register early makes Band 8 recovery near impossible',
      'Formal applies strictly when you do NOT know the reader’s name',
      'Zero personal connection — institutional or official channel'
    ],
    lineCuePatterns: ['nearly impossible', 'unknown recipients', 'do not know']
  },
  {
    id: 'ep06-en-s25-formal-vs-semiformal-edge',
    startSec: 678,
    kind: 'comparison',
    eyebrow: 'FACELESS ENTITY VS. KNOWN BOUNDARY',
    headline: 'City Council / Airline = Formal · Known Name + Boundary = Semi',
    leftTitle: 'Formal (Faceless)',
    rightTitle: 'Semi-Formal (Blurry Zone)',
    rows: [
      { label: 'Examples', left: 'City council · airline · hotel manager · HR', right: 'Most nuanced register — trips most people' },
      { label: 'Test', left: 'Zero name, totally faceless entity', right: 'Circumstantial or professional connection' }
    ],
    revealCuePatterns: ['city council', 'most nuanced']
  },
  {
    id: 'ep06-en-s26-semiformal-defined',
    startSec: 706,
    kind: 'diagram',
    eyebrow: 'REGISTER 2 · SEMI-FORMAL',
    headline: 'You Know Their Name — Yet They Are NOT Your Casual Peer',
    nodes: [
      { title: 'Known Name', subtitle: 'Defined real-world social connection', tone: 'gold' },
      { title: 'Who Fits?', subtitle: 'Boss · Landlord · Professor · Neighbor', tone: 'cream' },
      { title: 'Barbecue Test', subtitle: 'Know their name, wouldn’t invite to BBQ', tone: 'terracotta' }
    ],
    revealCuePatterns: ['know the person', 'landlord', 'neighbor']
  },
  {
    id: 'ep06-en-s27-informal-defined',
    startSec: 732,
    kind: 'comparison',
    eyebrow: 'REGISTER 3 · INFORMAL',
    headline: 'Respectful Hierarchy = Semi-Formal · Friends & Family = Informal',
    leftTitle: 'Semi-Formal Boundary',
    rightTitle: 'Informal (Exclusive Bucket)',
    rows: [
      { label: 'Dynamic', left: 'Built-in hierarchy or polite distance', right: 'Close friends & family — ZERO exceptions' },
      { label: 'Cue', left: 'Professional or tenant-landlord tie', right: 'Prompt says "to a friend" → Informal ONLY' }
    ],
    revealCuePatterns: ['hierarchy', 'close friends']
  },
  {
    id: 'ep06-en-s28-opening-formal',
    startSec: 760,
    kind: 'worked_example',
    eyebrow: 'MECHANICS #1 · FORMAL OPENING',
    headline: 'Signal Your Register From Word One: "Dear Sir or Madam,"',
    prompt: 'Faceless entity: watch exact capitalization & direct purpose.',
    statement: '"Dear Sir or Madam, I am writing to express my concern regarding recent zoning changes."',
    highlightWords: ['Dear Sir or Madam', 'express my concern'],
    highlightCuePattern: 'capitalization',
    steps: [
      'Greeting immediately signals formal register to the examiner.',
      'Direct purpose in Sentence 1 — completely devoid of emotion.'
    ],
    stepCuePatterns: ['immediate signal', 'devoid of emotion'],
    answerReveal: 'Zero Small Talk — Straight to Official Purpose',
    answerOffsetSec: 27.0
  },
  {
    id: 'ep06-en-s29-opening-semiformal',
    startSec: 788,
    kind: 'comparison',
    eyebrow: 'MECHANICS #1 · FORMAL VS. SEMI-FORMAL OPENINGS',
    headline: 'Formal Skips Small Talk · Semi-Formal Uses Surname + Brief Warmth',
    leftTitle: 'Formal Opening',
    rightTitle: 'Semi-Formal Opening',
    rows: [
      { label: 'Greeting', left: 'Dear Sir or Madam, (zero small talk)', right: 'Dear Mr. Henderson, / Dear Ms. Patel,' },
      { label: 'Line 1', left: '"I am writing to apply for the position..."', right: 'Brief polite warmth before stating issue' }
    ],
    revealCuePatterns: ['small talk', 'Henderson']
  },
  {
    id: 'ep06-en-s30-opening-semiformal-to-informal',
    startSec: 814,
    kind: 'worked_example',
    eyebrow: 'SEMI-FORMAL MODEL → INFORMAL GREETING',
    headline: 'Acknowledge the Human Connection Without Dropping Boundaries',
    prompt: 'Writing to landlord Mr. Henderson about an apartment plumbing issue.',
    statement: '"I hope this letter finds you well. I am writing to inform you about a plumbing issue in Apt 4B."',
    highlightWords: ['finds you well', 'Apt 4B'],
    highlightCuePattern: 'finds you well',
    steps: [
      'Softens approach without sounding rude or overly buddy-buddy.',
      'Informal shifts to first names only: "Dear Alex," or "Hi Maya,".'
    ],
    stepCuePatterns: ['softens', 'first names'],
    answerReveal: 'Informal Opens With Authentic Spoken Warmth',
    answerCuePattern: 'Alex'
  },
  {
    id: 'ep06-en-s31-informal-openings-contractions-intro',
    startSec: 841,
    kind: 'statement',
    eyebrow: 'INFORMAL OPENINGS & CONTRACTION RULES',
    headline: 'Mirror Spoken Conversation — Now Master the Contraction Rule',
    lines: [
      '"Hi Maya, Hope everything’s going great with the new job!"',
      'Exclamation points & shared context make peer letters feel real',
      'Next rigid rule: contractions (can’t, won’t, I’m, hasn’t)'
    ],
    lineCuePatterns: ['Hi Maya', 'exclamation points', 'contractions']
  },
  {
    id: 'ep06-en-s32-contractions-psychology',
    startSec: 870,
    kind: 'diagram',
    eyebrow: 'MECHANICS #2 · CONTRACTIONS',
    headline: 'Contractions Signal Speed & Intimacy in Spoken English',
    nodes: [
      { title: 'Collapse Words', subtitle: '"I am" → "I’m" accelerates spoken rhythm', tone: 'gold' },
      { title: 'Social Signal', subtitle: 'Proves comfort & closeness between peers', tone: 'sage' },
      { title: 'Strict Rubric', subtitle: 'IELTS enforces hard lines across registers', tone: 'terracotta' }
    ],
    revealOffsetsSec: [11.0, 20.0, 27.6]
  },
  {
    id: 'ep06-en-s33-formal-contractions-banned',
    startSec: 898,
    kind: 'comparison',
    eyebrow: 'FORMAL REGISTER · ZERO CONTRACTIONS',
    headline: 'Contractions Are 100% BANNED in Formal Letters',
    leftTitle: 'Mechanical Error (Banned)',
    rightTitle: 'Band 8+ Formal Standard',
    rows: [
      { label: 'Examples', left: '"I can’t accept" · "I’m writing" · "don’t"', right: '"I cannot accept" · "I am writing" · "do not"' },
      { label: 'Rhythm', left: 'Too casual & intimate for institutions', right: 'Slower, deliberate, authoritative distance' }
    ],
    revealCuePatterns: ['completely banned', 'cannot accept']
  },
  {
    id: 'ep06-en-s34-semiformal-tightrope',
    startSec: 924,
    kind: 'statement',
    eyebrow: 'SEMI-FORMAL · THE TIGHTROPE WALK',
    headline: 'Semi-Formal Allows Light Contractions — Safer to Minimize Them',
    lines: [
      'Full forms create formal psychological distance automatically',
      'Semi-formal allows light forms ("I’d appreciate", "I’m writing")',
      'Safest rule: lean toward full words so you never slip too casual'
    ],
    lineOffsetsSec: [1.0, 11.0, 28.2]
  },
  {
    id: 'ep06-en-s35-informal-contractions-required',
    startSec: 953,
    kind: 'comparison',
    eyebrow: 'INFORMAL REGISTER · CONTRACTIONS REQUIRED',
    headline: 'Skipping Contractions to a Best Friend Breaks Character',
    leftTitle: 'Robot / Hostage Tone',
    rightTitle: 'Required Informal Cadence',
    rows: [
      { label: 'Line', left: '"I do not know... I cannot wait to see you."', right: '"I don’t know... I can’t wait to see you!"' },
      { label: 'Verdict', left: 'Sounds bizarre → register penalty', right: 'Contractions REQUIRED for Band 8+' }
    ],
    revealCuePatterns: ['absolutely required', 'hostage']
  },
  {
    id: 'ep06-en-s36-vocab-across-matrix-formal',
    startSec: 982,
    kind: 'diagram',
    eyebrow: 'MECHANICS #3 · VOCABULARY ACROSS REGISTERS',
    headline: 'Track One Idea ("Fix a Problem") Across All Three Registers',
    nodes: [
      { title: 'Apostrophe Test', subtitle: 'Tiny marks prove social intelligence', tone: 'cream' },
      { title: 'Latin Admin Tone', subtitle: 'Formal relies on Latin administrative phrasing', tone: 'terracotta' },
      { title: 'Formal Phrasing', subtitle: '"Rectify the inconvenience / enclosed docs"', tone: 'gold' }
    ],
    revealCuePatterns: ['apostrophe', 'Latin-based', 'rectify']
  },
  {
    id: 'ep06-en-s37-vocab-semiformal-vs-informal',
    startSec: 1012,
    kind: 'comparison',
    eyebrow: 'SEMI-FORMAL VS. INFORMAL WORDING',
    headline: '"Sort Out This Issue" (Semi) vs. "Huge Hassle / Fix This" (Informal)',
    leftTitle: 'Semi-Formal (Grounded)',
    rightTitle: 'Informal (Colloquial)',
    rows: [
      { label: 'Request', left: '"I would be grateful if you could sort out..."', right: '"Let me know how we can fix this!"' },
      { label: 'Tone', left: 'Strips heavy bureaucracy, stays polite', right: 'Uses phrasal verbs ("huge hassle")' }
    ],
    revealCuePatterns: ['sort out', 'grounded']
  },
  {
    id: 'ep06-en-s38-wardrobe-to-signoffs',
    startSec: 1040,
    kind: 'statement',
    eyebrow: 'MATCHING THE WARDROBE TO THE OCCASION',
    headline: 'Phrasal Verbs Fit Friends — Next: The Rigid British Sign-Off Rule',
    lines: [
      'Informal letters embrace colloquialisms & natural phrasal verbs',
      '"Huge hassle" / "Don’t worry" match your wardrobe to the room',
      'Next up: the strict greeting-to-sign-off pairing rule'
    ],
    lineCuePatterns: ['phrasal verbs', 'huge hassle', 'wardrobe']
  },
  {
    id: 'ep06-en-s39-signoff-rule1-formal',
    startSec: 1066,
    kind: 'roadmap',
    eyebrow: 'MECHANICS #4 · RIGID SIGN-OFF PAIRING',
    headline: 'Rule 1: "Dear Sir or Madam," Always Pairs With "Yours faithfully,"',
    milestones: [
      { step: 'Open', title: 'Dear Sir or Madam,', note: 'Unknown name — faceless entity' },
      { step: 'Close', title: 'Yours faithfully,', note: 'Strict British formal pairing' },
      { step: 'Sign', title: 'Full Name', note: 'First + Last name underneath' }
    ],
    revealCuePatterns: ['Rule one', 'yours faithfully', 'full name']
  },
  {
    id: 'ep06-en-s40-signoff-rules-2-3',
    startSec: 1094,
    kind: 'comparison',
    eyebrow: 'SIGN-OFF RULES 2 & 3',
    headline: 'Surname → "Yours sincerely," · First Name → "Best wishes / Cheers,"',
    leftTitle: 'Rule 2 · Semi-Formal',
    rightTitle: 'Rule 3 · Informal',
    rows: [
      { label: 'Greeting', left: 'Dear Mr. Carter, (known surname)', right: 'Dear Sam, / Hi Sam, (first name)' },
      { label: 'Sign-Off', left: 'Yours sincerely, + Full Name', right: 'Best wishes / Cheers, + First Name ONLY' }
    ],
    revealCuePatterns: ['yours sincerely', 'first name only']
  },
  {
    id: 'ep06-en-s41-why-yours-faithfully',
    startSec: 1122,
    kind: 'statement',
    eyebrow: 'THE "YOURS FAITHFULLY" PARADOX',
    headline: 'Why Pledge "Faithfulness" to a Faceless Water Department?',
    lines: [
      'Modern English links "faithful" to romantic or emotional loyalty',
      'Feels contradictory when writing a complaint to total strangers',
      'The answer lies in centuries of British mercantile & legal history'
    ],
    lineOffsetsSec: [2.0, 13.0, 25.2]
  },
  {
    id: 'ep06-en-s42-mercantile-legal-handshake',
    startSec: 1148,
    kind: 'comparison',
    eyebrow: 'HISTORICAL ORIGIN · FACTUAL TRUTH',
    headline: '"Yours Faithfully" = Faithful to the Facts, Not Emotional Loyalty',
    leftTitle: 'Modern Misreading',
    rightTitle: '18th-Century Mercantile Meaning',
    rows: [
      { label: 'Sense', left: 'Romantic devotion or personal loyalty', right: 'Legalistic handshake: faithful to facts' },
      { label: 'Purpose', left: 'Feels awkward to modern test takers', right: 'Certifies factual truth of document' }
    ],
    revealCuePatterns: ['British etiquette', 'factual truth']
  },
  {
    id: 'ep06-en-s43-cultural-gatekeepers',
    startSec: 1177,
    kind: 'statement',
    eyebrow: 'WHY 2026 IELTS ENFORCES IT',
    headline: 'Language Tests Act as Cultural Gatekeepers for Host Countries',
    lines: [
      'A legalistic handshake — not a romantic pledge to strangers',
      'Why enforce an 18th-century phrase in a 2026 exam?',
      'AU, UK & CA check whether you learned local cultural norms'
    ],
    lineCuePatterns: ['legalistic handshake', 'archaic', 'cultural gatekeepers']
  },
  {
    id: 'ep06-en-s44-cultural-homework-compliance',
    startSec: 1205,
    kind: 'diagram',
    eyebrow: 'SIGNALLING CULTURAL FLUENCY',
    headline: 'Get the Handshake Right — Prove You Did the Cultural Homework',
    nodes: [
      { title: 'Beyond Vocab', subtitle: 'Shows you learned unwritten social rituals', tone: 'gold' },
      { title: 'Host Respect', subtitle: 'Signals readiness for host-country norms', tone: 'sage' },
      { title: 'Compliance Check', subtitle: 'Execute cleanly even if archaic', tone: 'cream' }
    ],
    revealOffsetsSec: [2.0, 12.0, 28.4]
  },
  {
    id: 'ep06-en-s45-theory-to-exam-room',
    startSec: 1234,
    kind: 'statement',
    eyebrow: 'FROM THEORY TO LIVE MAKEOVER',
    headline: 'When the 20-Min Clock Ticks, Watch How Theory Fails or Wins',
    lines: [
      'No need to love the idiom — just execute the compliance check',
      'Under 20-minute panic, beautiful theory often evaporates',
      'Next: watch a real-world Band 6.0 letter vs. Band 8.5 Masterclass'
    ],
    lineCuePatterns: ['compliance check', '20 minutes', 'vanishes']
  },

  // ── 1262..1712s: Broken Camera Letter Makeover (Band 6.0 → Band 8.5) ───────
  {
    id: 'ep06-en-s46-camera-prompt-setup',
    startSec: 1262,
    kind: 'roadmap',
    eyebrow: 'LIVE MAKEOVER · BROKEN CAMERA SCENARIO',
    headline: 'Prompt: You Accidentally Damaged a Friend’s Borrowed Camera Lens',
    milestones: [
      { step: 'B1', title: 'Explain Damage', note: 'Explain how the lens damage happened' },
      { step: 'B2', title: 'Apologize & Fix', note: 'Apologize + say what you HAVE DONE' },
      { step: 'B3', title: 'Suggest Meeting', note: 'Suggest when you can meet to return it' }
    ],
    revealOffsetsSec: [4.0, 14.0, 27.3]
  },
  {
    id: 'ep06-en-s47-camera-register-and-b6-start',
    startSec: 1290,
    kind: 'statement',
    eyebrow: 'STEP 1 REGISTER CHECK → BAND 6.0 DRAFT',
    headline: 'Letter to a Friend = Strictly Informal · Now Hear Band 6.0',
    lines: [
      'Required register: Informal (first name, contractions, casual)',
      'Hear the real Band 6.0 attempt from an anxious test taker',
      'Opens: "Dear Sir friend Tom, I am writing to inform you..."'
    ],
    lineCuePatterns: ['strictly in the informal', 'band 6.0 attempt', 'Dear Sir friend Tom']
  },
  {
    id: 'ep06-en-s48-band6-victorian-lawyer',
    startSec: 1318,
    kind: 'worked_example',
    eyebrow: 'BEFORE · BAND 6.0 LETTER AUDIT',
    headline: 'Sounds Like a Victorian Lawyer Texting a Liability Waiver',
    prompt: '"...your photographic equipment. During my excursion, I dropped it on a rock. I will fix it. Yours faithfully, Natthapong."',
    statement: 'Spotted errors: stiff nouns, zero contractions, wrong tense & skipped bullet.',
    highlightWords: ['photographic equipment', 'I will fix it', 'Yours faithfully'],
    highlightCuePattern: 'photographic equipment',
    steps: [
      '"Excursion" & "inconvenience caused" shatter peer intimacy.',
      'Signing "Yours faithfully" + full name to a buddy backfires.'
    ],
    stepCuePatterns: ['inconvenience caused', 'Yours faithfully'],
    answerReveal: 'Classic L2 Over-Complication Backfires Hard',
    answerCuePattern: 'Victorian lawyer'
  },
  {
    id: 'ep06-en-s49-l2-academic-fallacy',
    startSec: 1348,
    kind: 'comparison',
    eyebrow: 'WHY CANDIDATES WRITE LIKE ROBOTS',
    headline: 'The L2 Fallacy: Equating "Good English" Strictly With Academic English',
    leftTitle: 'L2 Exam Panic Reflex',
    rightTitle: 'True Band 8+ Fluency',
    rows: [
      { label: 'Habit', left: 'Crams multi-syllabic reading vocab everywhere', right: 'Adapts word choice cleanly to context' },
      { label: 'Trap', left: 'Thinks "photographic equipment" > "camera"', right: 'Knows natural peer phrasing wins LR' }
    ],
    revealCuePatterns: ['second language', 'multi-syllabic']
  },
  {
    id: 'ep06-en-s50-band6-tone-deductions',
    startSec: 1376,
    kind: 'diagram',
    eyebrow: 'BAND 6.0 DEDUCTIONS · TONE CLASH',
    headline: 'Four Catastrophic Tone Clashes Inside One Short Letter',
    nodes: [
      { title: '"Dear Sir friend"', subtitle: 'Hedging bets proves zero register confidence', tone: 'terracotta' },
      { title: '"Inform regarding"', subtitle: 'Administrative jargon to a close buddy', tone: 'gold' },
      { title: '"Yours faithfully"', subtitle: 'Shatters required informal dynamic', tone: 'terracotta' }
    ],
    revealCuePatterns: ['photographic equipment', 'dear sir friend Tom', 'hedging']
  },
  {
    id: 'ep06-en-s51-band6-bullet2-tense-fail',
    startSec: 1404,
    kind: 'worked_example',
    eyebrow: 'BAND 6.0 DEDUCTIONS · BULLET 2 TENSE ERROR',
    headline: 'Prompt Asks "What You HAVE DONE" — Writing "I Will Fix It" Fails',
    prompt: 'Bullet 2: "Apologize and say what you have done to fix it."',
    statement: 'Candidate wrote: "I will fix it." → Wrong timeline & incomplete task!',
    highlightWords: ['what you have done', 'I will fix it'],
    highlightCuePattern: 'bullet two',
    steps: [
      'Administrative jargon & "Yours faithfully" already wrecked tone.',
      'Bullet 2 demands a completed past/present-perfect action, NOT future.'
    ],
    stepCuePatterns: ['yours faithfully', 'bullet two'],
    answerReveal: 'Devastating Tense Error Breaks Timeline Control',
    answerCuePattern: 'I will fix it'
  },
  {
    id: 'ep06-en-s52-present-perfect-timeline',
    startSec: 1434,
    kind: 'comparison',
    eyebrow: 'TIMELINE CONTROL FAILURE',
    headline: 'Promising Future Action Fails to Report What You Have Already Done',
    leftTitle: 'Band 6.0 ("I will fix it")',
    rightTitle: 'Required Tense Control',
    rows: [
      { label: 'Tense', left: 'Future promise — nothing done yet', right: 'Past Simple or Present Perfect' },
      { label: 'Impact', left: 'Fails GRA timeline AND Task Achievement', right: 'Past action with concrete present result' }
    ],
    revealCuePatterns: ['devastating tense', 'present perfect']
  },
  {
    id: 'ep06-en-s53-bullet3-dodged',
    startSec: 1460,
    kind: 'worked_example',
    eyebrow: 'BAND 6.0 DEDUCTIONS · BULLET 3 DODGED',
    headline: '"Inform Me of Your Availability" Dodges "Suggest When to Meet"',
    prompt: 'Bullet 3: "Suggest when you can meet to return it."',
    statement: 'Candidate threw the scheduling burden back onto the friend instead of proposing a time.',
    highlightWords: ['suggest when'],
    highlightCuePattern: 'suggest when',
    steps: [
      'Failed Bullet 2 by only promising a future fix.',
      'Dodged Bullet 3 completely — never suggested a day or time.'
    ],
    stepCuePatterns: ['future', 'availability'],
    answerReveal: 'Bullet 3 Marked Incomplete → Hard Band 6.0 Ceiling',
    answerCuePattern: 'burden'
  },
  {
    id: 'ep06-en-s54-palette-cleanse-to-b85',
    startSec: 1488,
    kind: 'statement',
    eyebrow: 'BAND 6.0 CEILING → BAND 8.5 UPGRADE',
    headline: 'Three Stackable Failures Cap at 6.0 — Now Hear Band 8.5 Rhythm',
    lines: [
      'Tone clash + broken timeline + dodged bullet = Band 6.0 ceiling',
      'Tragedy of over-complication under exam pressure',
      'Cleanse the palette: listen to Nat’s authentic Band 8.5 letter'
    ],
    lineCuePatterns: ['incomplete', 'band 6.0', 'Masterclass upgrade']
  },
  {
    id: 'ep06-en-s55-band85-opening-narrative',
    startSec: 1514,
    kind: 'statement',
    eyebrow: 'AFTER · BAND 8.5 OPENING & BULLET 1',
    headline: '"Hi Tom, ... Awkward News About the Sony Camera" — Vivid Story',
    lines: [
      '"Hi Tom, I hope your week has been going smoothly. I’m writing with awkward news..."',
      'Micro-narrative: Sunday hike after rain shower → muddy step → stone wall',
      'Reassures Tom: camera body fine, sharp photos, noticeable edge mark'
    ],
    lineCuePatterns: ['Hi Tom', 'muddy step', 'stone wall']
  },
  {
    id: 'ep06-en-s56-band85-action-and-close',
    startSec: 1542,
    kind: 'statement',
    eyebrow: 'AFTER · BAND 8.5 BULLETS 2 & 3 + SIGN-OFF',
    headline: 'Concrete Repair Done + Specific Friday 6:30 Coffee + "Best, Nat"',
    lines: [
      'Monday: took it straight to authorized Siam service center',
      '"They’ve already ordered a replacement lens, paid in full — ready Thursday"',
      '"Free for coffee/dinner Friday 6:30 near your office? Best, Nat"'
    ],
    lineCuePatterns: ['service center', 'Thursday', 'Friday']
  },
  {
    id: 'ep06-en-s57-narrative-secret-engine',
    startSec: 1570,
    kind: 'diagram',
    eyebrow: 'WHY BAND 8.5 FEELS LIKE A DIFFERENT LANGUAGE',
    headline: 'Authentic Micro-Narrative Is the Secret Engine of Band 8.0+',
    nodes: [
      { title: 'Real Sympathy', subtitle: 'Muddy step + water bottle feels genuinely human', tone: 'gold' },
      { title: 'Secret Engine', subtitle: 'Concrete narrative detail unlocks Band 8+', tone: 'sage' },
      { title: 'Bullet 1 Proof', subtitle: 'Compare bare minimum vs. vivid sequencing', tone: 'cream' }
    ],
    revealCuePatterns: ['different language', 'sympathy', 'secret engine']
  },
  {
    id: 'ep06-en-s58-micronarrative-lexical-payoff',
    startSec: 1598,
    kind: 'comparison',
    eyebrow: 'BULLET 1 · MICRO-NARRATIVE PAYOFF',
    headline: '"Dropped It on a Rock" vs. Rain Shower → Muddy Step → Stone Wall',
    leftTitle: 'Band 6.0 Bare Minimum',
    rightTitle: 'Band 8.5 Micro-Narrative',
    rows: [
      { label: 'Prose', left: '"I dropped it on a rock." (zero depth)', right: 'Rain shower + muddy step + stone wall' },
      { label: 'Rubric', left: 'Fails to show advanced verb/prep range', right: 'Natural prepositions, varied verbs & flow' }
    ],
    revealCuePatterns: ['bare minimum', 'lexical flexibility']
  },
  {
    id: 'ep06-en-s59-effortless-informal-register',
    startSec: 1626,
    kind: 'comparison',
    eyebrow: 'EFFORTLESS INFORMAL REGISTER',
    headline: 'Natural Contractions + Peer Vocabulary Lock In Character 100%',
    leftTitle: 'Robotic Formal Words',
    rightTitle: 'Band 8.5 Peer Register',
    rows: [
      { label: 'Contractions', left: 'Zero contractions ("I am writing")', right: 'I’m · they’ve · it’ll · I’d love to' },
      { label: 'Vocab Swap', left: 'photographic equipment / inconvenience', right: '"gear" · "awkward news" · "hassle"' }
    ],
    revealCuePatterns: ['Contractions are everywhere', 'hassle']
  },
  {
    id: 'ep06-en-s60-bullet2-tense-mastery',
    startSec: 1654,
    kind: 'worked_example',
    eyebrow: 'BULLET 2 · FLAWLESS TENSE TIMELINE',
    headline: 'Past Simple + Present Perfect Proves the Fix Is Already Underway',
    prompt: 'Audit Nat’s exact verbs answering "what you have done to fix it".',
    statement: '"I TOOK it straight to the service center... They’VE ALREADY ORDERED... which I’VE PAID for in full."',
    highlightWords: ['TOOK', 'VE ALREADY ORDERED', 'VE PAID'],
    highlightCuePattern: 'past simple',
    steps: [
      'Past Simple ("took") anchors the completed Monday drop-off.',
      'Present Perfect ("have ordered / paid") links action straight to now.'
    ],
    stepCuePatterns: ['present, perfect', 'direct consequence'],
    answerReveal: 'Action Completed + Grounded Local Detail ("Siam")',
    answerCuePattern: 'geographical'
  },
  {
    id: 'ep06-en-s61-bullet3-balanced-to-pitfalls',
    startSec: 1682,
    kind: 'statement',
    eyebrow: 'BULLET 3 MASTERED → HIDDEN TRAPDOORS',
    headline: 'Friday 6:30 + Dinner Offer Nails Bullet 3 — Now Expose Trapdoors',
    lines: [
      'Specific day, time & location cleanly satisfies "suggest when"',
      'Offering dinner maintains warm apologetic peer tone effortlessly',
      'Next critical junction: High-Frequency Pitfalls ("the trapdoors")'
    ],
    lineCuePatterns: ['suggest when', 'masterfully balanced', 'critical junction']
  },

  // ── 1712..2053s: Two Hidden Trapdoors (Plural Noun + L1 Tense Interference) ─
  {
    id: 'ep06-en-s62-plural-trap-intro',
    startSec: 1712,
    kind: 'statement',
    eyebrow: 'TRAPDOOR #1 · THE PLURAL NOUN TRAP',
    headline: 'Microscopic Prompt Details Silently Cap Non-Native Scores',
    lines: [
      'High-frequency trapdoors hide inside single words of the prompt',
      'Miss them once → fall straight through every exam sitting',
      'Most brutal #1 trapdoor: the single-letter Plural Noun Trap ("s")'
    ],
    lineCuePatterns: ['high frequency pitfalls', 'silently destroy', 'plural noun trap']
  },
  {
    id: 'ep06-en-s63-improvements-pool-trap',
    startSec: 1739,
    kind: 'worked_example',
    eyebrow: 'PLURAL TRAP IN ACTION',
    headline: 'Prompt: "Suggest Possible IMPROVEMENTS" — 1 Brilliant Pool Fails',
    prompt: 'Candidate writes a stunning 70-word paragraph proposing 1 indoor swimming pool.',
    statement: 'Complex conditionals, community health benefits & rich detail — yet ONLY ONE idea.',
    highlightWords: ['IMPROVEMENTS', 'ONLY ONE'],
    highlightCuePattern: 'improvements',
    steps: [
      'Exploits a strong writer’s urge to craft one gorgeous deep paragraph.',
      'Ignores the plural "s" on "improvements" in the bullet directive.'
    ],
    stepCuePatterns: ['swimming pool', 'conditional'],
    answerReveal: 'What Happens to Task Achievement? Watch Next',
    answerOffsetSec: 29.1
  },
  {
    id: 'ep06-en-s64-plural-automatic-penalty',
    startSec: 1769,
    kind: 'math_board',
    eyebrow: 'THE AUTOMATIC TA PENALTY',
    headline: 'One Gorgeous Idea for a Plural Prompt = Automatic TA Deduction',
    prompt: 'Prompt Asked for "Improvements" (Plural) — Depth Cannot Replace Count',
    items: [
      { badge: 'Written', value: '1 Pool Idea', note: '70 words of flawless grammar & vocab', tone: 'gold' },
      { badge: 'Required', value: '>= 2 Ideas', note: 'Prompt explicitly specified plural noun', tone: 'terracotta' }
    ],
    itemCuePatterns: ['best paragraph', 'automatically penalized'],
    result: {
      label: 'Hard Rule',
      value: 'Min 2 Distinct',
      explanation: 'Always deliver at least two separate items for plurals'
    },
    resultTone: 'sage',
    resultCuePattern: 'only one'
  },
  {
    id: 'ep06-en-s65-pedantic-pushback',
    startSec: 1796,
    kind: 'statement',
    eyebrow: 'CANDIDATE PUSHBACK',
    headline: '"Why Grade Me on Counting Ideas Instead of English Fluency?"',
    lines: [
      'Feels pedantic: isn’t 1 deep pool paragraph better than 2 rushed lines?',
      'Feels like a math count rather than genuine language fluency',
      'Frustration stems from misunderstanding what IELTS replicates'
    ],
    lineOffsetsSec: [5.5, 24.5, 29.0]
  },
  {
    id: 'ep06-en-s65b-real-world-functionality',
    startSec: 1826,
    kind: 'diagram',
    eyebrow: 'WHY IELTS ENFORCES STRICT COMPLIANCE',
    headline: 'IELTS Tests English as a Vehicle for Real-World Functionality',
    nodes: [
      { title: 'Not a Vacuum', subtitle: 'Does not test decorative English in isolation', tone: 'cream' },
      { title: 'Real Stakes', subtitle: 'Replicates high-stakes academic & work life', tone: 'gold' },
      { title: 'Precision Fit', subtitle: 'Reading instructions accurately is part of fluency', tone: 'sage' }
    ],
    revealCuePatterns: ['vacuum', 'real-world functionality', 'professional environment']
  },
  {
    id: 'ep06-en-s66-architect-lobby-analogy',
    startSec: 1848,
    kind: 'comparison',
    eyebrow: 'REAL-WORLD BUSINESS COMMUNICATION',
    headline: 'Architect Analogy: Client Asks for "Options" — 1 Design Fails',
    leftTitle: '1 Design Sent (Ultimatum)',
    rightTitle: '2+ Options Sent (Compliant)',
    rows: [
      { label: 'Client Ask', left: 'Asked for multiple lobby design options', right: 'Follows exact brief specifications' },
      { label: 'Result', left: 'Failed business communication — not grammar', right: 'Delivers exactly what the client asked for' }
    ],
    revealCuePatterns: ['architect', 'ultimatum']
  },
  {
    id: 'ep06-en-s66b-compliance-masquerading',
    startSec: 1872,
    kind: 'statement',
    eyebrow: 'THE CORE INSIGHT',
    headline: 'A Reading Comprehension & Compliance Test Masquerading as Writing',
    lines: [
      'In professional life, missing exact specifics has real consequences',
      'Task 1 is a compliance test hidden inside a writing prompt',
      'Next: the permanent fix that eliminates the plural trap forever'
    ],
    lineCuePatterns: ['real consequences', 'masquerading', 'permanent fix']
  },
  {
    id: 'ep06-en-s67-circle-every-s-fix',
    startSec: 1892,
    kind: 'roadmap',
    eyebrow: 'PERMANENT FIX · HUNT FOR "S"',
    headline: 'Before Drafting, Circle Every Plural Noun in the 3 Bullets',
    milestones: [
      { step: '1', title: 'Scan Prompt', note: 'Hunt reasons · ways · suggestions · problems' },
      { step: '2', title: 'Circle Every "S"', note: 'Mark plurals aggressively in planning' },
      { step: '3', title: 'Invent 2+ Items', note: 'Lock in >= 2 distinct ideas before writing' }
    ],
    revealOffsetsSec: [2.0, 10.5, 16.5]
  },
  {
    id: 'ep06-en-s68-trapdoor2-l1-tense-intro',
    startSec: 1916,
    kind: 'statement',
    eyebrow: 'TRAPDOOR #2 · TENSE ALIGNMENT',
    headline: 'Why Thai L1 Writers Slip Into "I Will" on Completed Past Prompts',
    lines: [
      'Prompt asks "what you have already tried" → candidate writes "I will"',
      'High-frequency error for Thai learners via L1 interference',
      'Root cause: a fascinating intersection of comparative linguistics'
    ],
    lineOffsetsSec: [2.5, 11.0, 19.6]
  },
  {
    id: 'ep06-en-s69-inflectional-vs-isolating',
    startSec: 1936,
    kind: 'comparison',
    eyebrow: 'LINGUISTIC MECHANICS · L1 INTERFERENCE',
    headline: 'English Mutates Verbs for Time · Thai Adds Time Markers Instead',
    leftTitle: 'English (Inflectional)',
    rightTitle: 'Thai (Isolating)',
    rows: [
      { label: 'Mechanism', left: 'Alters verb shape ("have tried / took")', right: 'Does not conjugate verbs to show time' },
      { label: 'Present Link', left: 'Present Perfect links past directly to now', right: 'Relies on contextual time markers instead' }
    ],
    revealCuePatterns: ['inflectional', 'isolating languages']
  },
  {
    id: 'ep06-en-s70-time-markers-native-reversion',
    startSec: 1962,
    kind: 'diagram',
    eyebrow: 'UNDER EXAM PRESSURE',
    headline: 'Under High Stress, the Brain Reverts to Native L1 Architecture',
    nodes: [
      { title: 'Base Verb + Marker', subtitle: 'Thai uses "already / yesterday / tomorrow"', tone: 'cream' },
      { title: 'Stress Reversion', subtitle: 'Exam clock triggers native mental template', tone: 'gold' },
      { title: 'Direct Translation', subtitle: 'Translates thought literally word-for-word', tone: 'terracotta' }
    ],
    revealCuePatterns: ['base verb', 'native architecture', 'translate it directly']
  },
  {
    id: 'ep06-en-s70b-time-collision-page',
    startSec: 1986,
    kind: 'worked_example',
    eyebrow: 'COGNITIVE TIME COLLISION',
    headline: 'Literal Translation Produces Clashes Like "I Will Fix It Yesterday"',
    prompt: 'Two different cognitive systems for mapping time collide live on paper.',
    statement: 'Base/future verb paired with a past-time concept fails "what you have tried".',
    highlightWords: ['future verb', 'past-time concept'],
    highlightCuePattern: 'future verb',
    steps: [
      'Misses that "what you have tried" demands a completed past action.',
      'Not just a typo — two time-processing systems colliding on the page.'
    ],
    stepCuePatterns: ['completed past action', 'cognitive systems'],
    answerReveal: 'Double Rubric Penalty Strikes Next',
    answerCuePattern: 'colliding on the page'
  },
  {
    id: 'ep06-en-s71-double-score-hit',
    startSec: 2007,
    kind: 'math_board',
    eyebrow: 'DOUBLE RUBRIC PENALTY',
    headline: 'Wrong Tense Hits BOTH Grammatical Accuracy AND Task Achievement',
    prompt: 'Why "I Will Call the Manager" Fails Two Separate Rubric Criteria',
    items: [
      { badge: 'GRA Hit', value: 'Timeline Broken', note: 'Verb tense disagrees with prompt time', tone: 'terracotta' },
      { badge: 'TA Hit', value: 'Unanswered', note: 'Promised future action ≠ reported action', tone: 'terracotta' }
    ],
    itemCuePatterns: ['grammatical range', 'task achievement'],
    result: {
      label: 'Core Failure',
      value: 'Promised ≠ Done',
      explanation: 'Prompt asked what you already did — not a future pledge'
    },
    resultTone: 'gold',
    resultCuePattern: 'promised action'
  },
  {
    id: 'ep06-en-s71b-theory-to-reflexes',
    startSec: 2027,
    kind: 'statement',
    eyebrow: 'THEORY → MINUTE-18 REFLEXES',
    headline: 'Theory Alone Is Useless Without Automatic Minute-18 Reflexes',
    lines: [
      'We built the mental model, 3-Register Matrix & trapdoor map',
      'Reflexes are what rescue you when adrenaline spikes at Min 18',
      'Enter the Mental Flight Simulator: 3 live audio drills'
    ],
    lineOffsetsSec: [5.0, 17.5, 25.3]
  },

  // ── 2053..2362s: Mental Flight Simulator — Drills A, B & C (STRICT POST-PAUSE)
  {
    id: 'ep06-en-s72-drills-flight-simulator',
    startSec: 2053,
    kind: 'hero',
    eyebrow: 'THE MENTAL FLIGHT SIMULATOR',
    headline: 'Lock In Your Answer During Each Pause — Build Minute-18 Reflexes',
    badge: '3 Live Drills',
    subline: 'Debate each prompt in the pause before the Band 8+ debrief unlocks.',
    metrics: [
      { label: 'DRILL A', value: 'Register', note: 'Diagnose the exact tone for a landlord' },
      { label: 'DRILL B', value: 'Plural Trap', note: 'Audit a 1-idea gym improvement letter' },
      { label: 'DRILL C', value: 'Tense Lock', note: 'Pick exact tense for an ISP complaint' }
    ],
    revealCuePatterns: ['active listening', 'pause the audio', 'band 8']
  },
  {
    id: 'ep06-en-s73-drill-a-prompt',
    startSec: 2079,
    kind: 'statement',
    eyebrow: 'DRILL A · PAUSE & LOCK IN',
    headline: 'Broken AC in Midsummer — Write to Your Landlord: Which Register?',
    lines: [
      'Scenario: Apartment AC broke 3 days ago in the middle of summer',
      'Task: Write to your landlord explaining the issue & asking for action',
      'Pause & lock in: Formal · Semi-Formal · or Informal?'
    ],
    lineCuePatterns: ['Drill A', 'landlord', 'Which of the three']
  },
  {
    id: 'ep06-en-s74-drill-a-verdict-no-formal',
    startSec: 2105,
    kind: 'diagram',
    eyebrow: 'DRILL A · VERDICT & WHY NOT FORMAL',
    headline: 'Drill A Debrief — Register Verdict & Why Formal Fails',
    nodes: [
      { title: 'Answer: Semi-Formal', subtitle: 'Known person + clear business boundary', tone: 'sage' },
      { title: 'Why Not Formal?', subtitle: 'Formal is strictly for faceless unknown entities', tone: 'terracotta' },
      { title: 'You Know Them', subtitle: 'Signed a lease, have their number & name', tone: 'gold' }
    ],
    revealOffsetsSec: [0.3, 7.5, 16.0]
  },
  {
    id: 'ep06-en-s75-drill-a-no-informal',
    startSec: 2129,
    kind: 'comparison',
    eyebrow: 'DRILL A · TOO COLD VS. TOO CASUAL',
    headline: 'Formal Is Bizarrely Cold · Friendly Landlord Is Still NOT Your Peer',
    leftTitle: 'Too Cold (Formal)',
    rightTitle: 'Too Casual (Informal)',
    rows: [
      { label: 'Mistake', left: '"Dear Sir or Madam / Yours faithfully"', right: '"He’s a nice guy downstairs — write casual"' },
      { label: 'Why Wrong', left: 'Unnatural dynamic with someone you know', right: 'Ignores financial & legal hierarchy' }
    ],
    revealCuePatterns: ['bizarrely cold', 'hierarchy']
  },
  {
    id: 'ep06-en-s75b-drill-a-goldilocks',
    startSec: 2153,
    kind: 'comparison',
    eyebrow: 'DRILL A · THE SEMI-FORMAL GOLDILOCKS ZONE',
    headline: 'Acknowledge Humanity While Protecting the Business Boundary',
    leftTitle: 'Crossed Boundary',
    rightTitle: 'Band 8+ Semi-Formal',
    rows: [
      { label: 'Opening', left: '"Hey John, AC is busted... Cheers!"', right: '"Dear Mr. Somchai," — polite yet firm' },
      { label: 'Sign-Off', left: 'Too casual for a lease dispute', right: 'Zero slang · close with "Yours sincerely,"' }
    ],
    revealCuePatterns: ['busted', 'Goldilocks']
  },
  {
    id: 'ep06-en-s76-drill-b-prompt',
    startSec: 2178,
    kind: 'statement',
    eyebrow: 'DRILL B · PAUSE & LOCK IN',
    headline: 'Gym Prompt: "Suggest WAYS to Improve" — 1 Perfect Yoga Paragraph',
    lines: [
      'Bullet 3 asks you to "suggest ways" to improve evening classes',
      'You write a flawless 60-word pitch for ONE 7 PM Ashtanga yoga class',
      'Pause & lock in: What happens to your Task Achievement score?'
    ],
    lineOffsetsSec: [4.5, 12.0, 27.0]
  },
  {
    id: 'ep06-en-s76b-drill-b-verdict',
    startSec: 2208,
    kind: 'worked_example',
    eyebrow: 'DRILL B · VERDICT & 2-MIN PANIC QUESTION',
    headline: 'Drill B Debrief — Plural "Ways" Impact & 2-Minute Clock Panic',
    prompt: '1 phenomenal way vs. a bullet demanding multiple "ways".',
    statement: 'You spot the missing 2nd idea with ONLY 2 minutes left on the clock.',
    highlightWords: ['ways', '2 minutes'],
    highlightOffsetSec: 0.8,
    steps: [
      'Your Task Achievement score drops immediately over that single "S".',
      'With 2 minutes left: do you cross out your yoga paragraph and restart?'
    ],
    stepOffsetsSec: [1.0, 12.5],
    answerReveal: 'Question: Cross Out & Rewrite Two Short ¶s? Watch Next',
    answerCuePattern: 'cross out'
  },
  {
    id: 'ep06-en-s77-drill-b-2min-salvage',
    startSec: 2229,
    kind: 'statement',
    eyebrow: 'DRILL B · TWO-MINUTE EXAM SALVAGE',
    headline: 'NEVER Erase a Strong Paragraph — Tack On a Distinct 2nd Idea',
    lines: [
      'Absolutely NOT — you do not need two 60-word mini-essays',
      'You only need to prove comprehension of the plural requirement',
      'Seamlessly add one distinct 2nd suggestion at the paragraph end'
    ],
    lineCuePatterns: ['absolutely not', 'comprehended', 'second suggestion']
  },
  {
    id: 'ep06-en-s78-drill-b-salvage-model',
    startSec: 2253,
    kind: 'worked_example',
    eyebrow: 'DRILL B · GRACEFUL SALVAGE SENTENCE',
    headline: 'One Transitional Sentence Rescues Plural Compliance Cleanly',
    prompt: 'Keep your full 7 PM Ashtanga yoga pitch, then close the paragraph with:',
    statement: '"Additionally, extending the current 6 PM Pilates class by 15 minutes would also benefit members."',
    highlightWords: ['Additionally', '6 PM Pilates'],
    highlightCuePattern: 'Additionally',
    steps: [
      'One clean transitional sentence delivers a distinct second idea.',
      'Rescues Band 8.0 TA with zero wasted rewriting.'
    ],
    stepOffsetsSec: [1.5, 13.0],
    answerReveal: '2 Distinct Ideas Confirmed → Next: Drill C (Tense)',
    answerCuePattern: 'Drill C'
  },
  {
    id: 'ep06-en-s79-drill-c-prompt-verdict',
    startSec: 2275,
    kind: 'worked_example',
    eyebrow: 'DRILL C · PAUSE & LOCK IN',
    headline: 'ISP Dropout: "Describe What You HAVE ALREADY TRIED" — Which Tense?',
    prompt: 'Chronic internet dropout letter to your ISP · Bullet 2 asks what you have already tried.',
    statement: 'Pause & lock in: Which grammatical tense must anchor this bullet?',
    highlightWords: ['have already tried'],
    highlightCuePattern: 'already tried',
    steps: [
      'Scenario: chronic connection dropout happening right now.',
      'Pause & commit to the exact tense before the reveal.'
    ],
    stepCuePatterns: ['dropout', 'Think about it'],
    answerReveal: 'Answer: Present Perfect or Past Simple Tense',
    answerCuePattern: 'present perfect'
  },
  {
    id: 'ep06-en-s80-drill-c-no-past-perfect',
    startSec: 2304,
    kind: 'comparison',
    eyebrow: 'DRILL C · WHY "HAD TRIED" (PAST PERFECT) FAILS',
    headline: 'Past Perfect Distances the Problem From Now — Blend Tenses Instead',
    leftTitle: 'Wrong ("I had tried...")',
    rightTitle: 'Band 8+ Timeline Link',
    rows: [
      { label: 'Meaning', left: 'Completed before another past event', right: 'Actions causing frustration RIGHT NOW' },
      { label: 'Problem', left: 'Disconnects from current ongoing dropout', right: 'Requires Present Perfect + Past Simple' }
    ],
    revealOffsetsSec: [4.0, 22.0]
  },
  {
    id: 'ep06-en-s81-drill-c-band8-model',
    startSec: 2334,
    kind: 'worked_example',
    eyebrow: 'DRILL C · BAND 8+ BLENDED TIMELINE MODEL',
    headline: 'Present Perfect + Past Simple + Present State = Flawless Control',
    prompt: 'Hear how a Band 8+ candidate connects past attempts to today’s issue.',
    statement: '"I HAVE ALREADY RESTARTED the router 3× this week, and I CALLED support yesterday, yet it REMAINS unstable."',
    highlightWords: ['HAVE ALREADY RESTARTED', 'CALLED', 'REMAINS'],
    highlightCuePattern: 'restarted',
    steps: [
      'Present Perfect ("have restarted") + Past Simple ("called yesterday").',
      'Tells reader what happened, when, and why complaint stands today.'
    ],
    stepCuePatterns: ['yesterday evening', 'flawless control'],
    answerReveal: 'Timeline Control Locked → Next: 20-Min Exam Blueprint',
    answerCuePattern: 'present complaint'
  },

  // ── 2362..2897.45s: 3-14-3 Exam-Day Blueprint, Recap & Emotional Intelligence
  {
    id: 'ep06-en-s82-clock-overload-blueprint',
    startSec: 2362,
    kind: 'statement',
    eyebrow: 'DRILLS COMPLETE → EXAM EXECUTION',
    headline: '20 Minutes Induces Cognitive Overload Without a Strict Timing System',
    lines: [
      'You survived the drills — now protect reflexes under a ticking clock',
      'The 20-minute limit is engineered to trigger cognitive overload',
      'Without structure, exam panic drags you back into old habits'
    ],
    lineCuePatterns: ['survived the drills', 'cognitive overload', 'bad habits']
  },
  {
    id: 'ep06-en-s82b-setup-phase-min0-3',
    startSec: 2385,
    kind: 'roadmap',
    eyebrow: 'EXAM-DAY PACING CHECKLIST · PHASE 1',
    headline: 'Minutes 0–3 (The Setup): Pen Down, Hands Off Keyboard',
    milestones: [
      { step: 'Sys', title: 'Pacing Checklist', note: 'Minute-by-minute exam-day lifesaver' },
      { step: '0–3m', title: 'The Setup', note: 'Physically write almost nothing upfront' },
      { step: 'Rule', title: 'Hands Off', note: 'Pen down / hands off keyboard while planning' }
    ],
    revealCuePatterns: ['pacing checklist', 'zero to three', 'hands should be off']
  },
  {
    id: 'ep06-en-s83-three-minutes-stillness',
    startSec: 2410,
    kind: 'statement',
    eyebrow: 'MINUTES 0–3 · RESISTING PEER PANIC',
    headline: '40 People Start Typing at Minute 0 — Sit Still & Plan Anyway',
    lines: [
      'Active planning — NOT drafting — during Minutes 0 to 3',
      'Hearing 40 candidates scribbling creates intense impulse panic',
      'Those 3 quiet minutes are the most terrifying & most critical step'
    ],
    lineOffsetsSec: [1.0, 12.0, 28.5]
  },
  {
    id: 'ep06-en-s84-organized-panic-warning',
    startSec: 2439,
    kind: 'statement',
    eyebrow: 'THE STARK REASSURANCE',
    headline: 'Start Writing at Minute 1 → Crash at Minute 15 ("Organized Panic")',
    lines: [
      'People who write at Minute 1 are the ones who fail at Minute 15',
      'Writing without a plan is nothing more than organized panic',
      'Midway through, you spot wrong register or a missing bullet'
    ],
    lineCuePatterns: ['minute one', 'organized panic', 'formal vocabulary']
  },
  {
    id: 'ep06-en-s84b-erasing-at-min15',
    startSec: 2462,
    kind: 'comparison',
    eyebrow: 'PLAN THE WORK, THEN WORK THE PLAN',
    headline: 'Frantic Erasing Destroys Cohesion — 3 Min Planning Prevents Chaos',
    leftTitle: 'Min 15–20 Meltdown',
    rightTitle: '3-Min Setup Payoff',
    rows: [
      { label: 'Page', left: 'Erasing whole paragraphs & crossing out', right: 'Clean visual cohesion on first pass' },
      { label: 'Clock', left: 'Runs out of time before finishing', right: 'Plan the work, then work the plan' }
    ],
    revealCuePatterns: ['erasing', 'work the plan']
  },
  {
    id: 'ep06-en-s85-four-step-tactical-audit',
    startSec: 2481,
    kind: 'roadmap',
    eyebrow: 'MINUTES 0–3 · FOUR-STEP TACTICAL AUDIT',
    headline: 'Steps 1–3: Lock Register, Circle Every Plural "S" & Map Verb Tenses',
    milestones: [
      { step: '1', title: 'Lock Register', note: 'Formal · Semi-Formal · or Informal' },
      { step: '2', title: 'Circle Every "S"', note: 'Hunt plural nouns in all 3 bullets' },
      { step: '3', title: 'Prompt Verbs', note: 'Lock exact required verb tenses' }
    ],
    revealOffsetsSec: [2.5, 15.5, 22.5]
  },
  {
    id: 'ep06-en-s85b-invent-concrete-details',
    startSec: 2504,
    kind: 'diagram',
    eyebrow: 'STEP 4 · BUILD THE SCAFFOLDING',
    headline: 'Invent 1–2 Concrete Realistic Details Per Bullet Before Word One',
    nodes: [
      { title: 'Pre-Invent', subtitle: 'Pick concrete specifics before writing', tone: 'gold' },
      { title: 'Examples', subtitle: 'Muddy step on hike · 7 PM yoga class', tone: 'cream' },
      { title: 'Scaffolding', subtitle: 'Build frame now → pour concrete next', tone: 'sage' }
    ],
    revealCuePatterns: ['concrete realistic', 'muddy step', 'scaffolding']
  },
  {
    id: 'ep06-en-s86-pour-concrete-min3-17',
    startSec: 2525,
    kind: 'roadmap',
    eyebrow: 'MINUTES 3–17 · 14-MIN EXECUTION PHASE',
    headline: '14 Minutes of Smooth Uninterrupted Writing — Zero Stopping to Think',
    milestones: [
      { step: 'Open', title: 'Greeting + S1', note: 'Exact greeting + crystal-clear purpose' },
      { step: 'Body', title: '3 Distinct ¶s', note: 'Deploy your pre-invented details smoothly' },
      { step: 'Close', title: 'Rigid Sign-Off', note: 'Matching closing line + paired sign-off' }
    ],
    revealOffsetsSec: [2.0, 16.0, 25.0]
  },
  {
    id: 'ep06-en-s87-min17-finish-sweet-spot',
    startSec: 2554,
    kind: 'math_board',
    eyebrow: 'MINUTES 3–17 PAYOFF · MINUTE 17 FINISH',
    headline: '100% RAM on Language Hits 165–200 Words Cleanly by Minute 17',
    prompt: 'Pre-Planned Content Frees All Working Memory for Grammar & Vocab',
    items: [
      { badge: 'Focus', value: 'HOW You Write', note: '100% energy on grammar & lexical control', tone: 'gold' },
      { badge: 'Pace', value: '14 Minutes', note: 'Naturally hits 165–200 word sweet spot', tone: 'sage' }
    ],
    itemCuePatterns: ['how you were writing', '165-200'],
    result: {
      label: 'Minute 17 Mark',
      value: 'Final Period',
      explanation: 'Signature placed at bottom — 3 minutes left to audit'
    },
    resultTone: 'cream',
    resultCuePattern: 'minute 17'
  },
  {
    id: 'ep06-en-s87b-audit-tone-slips',
    startSec: 2577,
    kind: 'comparison',
    eyebrow: 'MINUTES 17–20 · THE 3-MINUTE AUDIT',
    headline: 'Zero New Ideas — Hunt Mechanical & Tone Slips That Break Band 8',
    leftTitle: 'Sneaky Muscle-Memory Slip',
    rightTitle: '3-Min Audit Fix',
    rows: [
      { label: 'Formal', left: 'Sneaky "I’m" inside city council letter', right: 'Erase → replace with full "I am"' },
      { label: 'Informal', left: '"Rectify" inside a letter to a buddy', right: 'Swap immediately → natural "fix"' }
    ],
    revealCuePatterns: ['final three minutes', 'rectify']
  },
  {
    id: 'ep06-en-s88-audit-checklist-3-14-3',
    startSec: 2605,
    kind: 'roadmap',
    eyebrow: 'AUDIT CHECKLIST & 3-14-3 SYSTEM',
    headline: 'Verify Plural Counts, Articles, Agreement & Tenses → 3 · 14 · 3',
    milestones: [
      { step: '1', title: 'Plural Audit', note: 'Confirm 2+ distinct items on every "S"' },
      { step: '2', title: 'Mechanics Scan', note: 'Check a/an/the, S-V agreement & tenses' },
      { step: '3', title: '3 · 14 · 3 Lock', note: 'Setup 3m · Execute 14m · Audit 3m' }
    ],
    revealCuePatterns: ['two suggestions', 'articles', 'balanced']
  },
  {
    id: 'ep06-en-s89-stopwatch-muscle-memory',
    startSec: 2635,
    kind: 'comparison',
    eyebrow: 'DAILY PRACTICE PROTOCOL',
    headline: 'Practice With a Hard Stopwatch — Never Leisurely With Translate',
    leftTitle: 'Passive Home Prep',
    rightTitle: 'Stopwatch Muscle Memory',
    rows: [
      { label: 'Habits', left: '30m + coffee + Google Translate open', right: 'Strict stopwatch: sit 3m, pen down at 17m' },
      { label: 'Exam Day', left: 'Adrenaline breaks unpracticed timing', right: 'Automatic pacing frees 100% RAM for prose' }
    ],
    revealCuePatterns: ['Google Translate', 'Muscle memory']
  },
  {
    id: 'ep06-en-s90-recap-part1-matrix',
    startSec: 2665,
    kind: 'diagram',
    eyebrow: 'MASTERCLASS RECAP · PART 1',
    headline: 'Compliance Matrix, 165–200 Sweet Spot & Three-Register Architecture',
    nodes: [
      { title: 'Rubric Clarity', subtitle: 'Dismantled subjective myth → exact metrics', tone: 'gold' },
      { title: 'Core Guardrails', subtitle: '165–200 words · zero tone clash / missed bullets', tone: 'sage' },
      { title: '3 Registers', subtitle: 'Formal · Semi-Formal · Informal + sign-offs', tone: 'cream' }
    ],
    revealCuePatterns: ['subjective', '165-200', 'three register']
  },
  {
    id: 'ep06-en-s91-recap-part2-makeover',
    startSec: 2695,
    kind: 'comparison',
    eyebrow: 'MASTERCLASS RECAP · PART 2',
    headline: 'Forensic Makeover: Victorian Lawyer Band 6.0 → Band 8.5 Craft',
    leftTitle: 'Band 6.0 Disaster',
    rightTitle: 'Band 8.5 Masterclass',
    rows: [
      { label: 'Cause', left: 'L2 academic panic & robotic formality', right: 'Vivid micro-narrative & natural contractions' },
      { label: 'Control', left: 'Future tense error & dodged Bullet 3', right: 'Flawless timeline & complete bullet mapping' }
    ],
    revealCuePatterns: ['Victorian', 'narrative detail']
  },
  {
    id: 'ep06-en-s91b-recap-part3-matrix',
    startSec: 2717,
    kind: 'diagram',
    eyebrow: 'MASTERCLASS RECAP · PART 3',
    headline: 'Internalize the System → Turn the Exam Into a Predictable Matrix',
    nodes: [
      { title: 'Trapdoors Closed', subtitle: 'Plural "S" & L1 tense traps neutralized', tone: 'terracotta' },
      { title: 'Sharp Reflexes', subtitle: 'Audio drills + 3-14-3 survival blueprint', tone: 'gold' },
      { title: 'Predictable Win', subtitle: 'No longer guessing — filling out a matrix', tone: 'sage' }
    ],
    revealCuePatterns: ['audio drills', 'blueprint', 'compliance matrix']
  },
  {
    id: 'ep06-en-s92-philosophical-question',
    startSec: 2736,
    kind: 'statement',
    eyebrow: 'A DEEPER PERSPECTIVE',
    headline: 'Beyond Cold Mechanics, What Is GT Task 1 Actually Measuring?',
    lines: [
      'Easy to view IELTS as a cold clinical test of plurals & tenses',
      'Yet tone penalties & strict social registers hint at something deeper',
      'Pause and ask: what are examiners fundamentally measuring?'
    ],
    lineCuePatterns: ['philosophical', 'tone mismatch', 'deeper question']
  },
  {
    id: 'ep06-en-s92b-empathy-and-eq',
    startSec: 2762,
    kind: 'statement',
    eyebrow: 'THE REAL CORE TEST',
    headline: 'GT Task 1 Is a High-Speed Test of Social Empathy & EQ',
    lines: [
      'Not fundamentally a raw vocabulary or grammar trivia contest',
      'Every register rule encodes respect for the reader’s social role',
      'At its core: high-speed social empathy & emotional intelligence'
    ],
    lineCuePatterns: ['actually measuring', 'vocabulary and grammar', 'emotional intelligence']
  },
  {
    id: 'ep06-en-s93-reading-the-room',
    startSec: 2780,
    kind: 'comparison',
    eyebrow: 'SITUATIONAL AWARENESS',
    headline: 'Modulating Tone Smoothly Proves You Can Read Any Room',
    leftTitle: 'Frustrated Hotel Manager',
    rightTitle: 'Friend Whose Camera Broke',
    rows: [
      { label: 'Skill', left: 'De-escalates with polite formal distance', right: 'Pivots to warm colloquial apology' },
      { label: 'Proof', left: 'Not a dictionary show — situational grace', right: 'Proves you can truly read a room' }
    ],
    revealCuePatterns: ['hotel manager', 'read a room']
  },
  {
    id: 'ep06-en-s94-respecting-boundaries',
    startSec: 2802,
    kind: 'diagram',
    eyebrow: 'SEAMLESS HOST-COUNTRY INTEGRATION',
    headline: 'Respect Boundaries, Navigate Conflict & Integrate Without Friction',
    nodes: [
      { title: 'Boundaries', subtitle: 'Proves respect for host-country social norms', tone: 'gold' },
      { title: 'Hierarchies', subtitle: 'Handles conflict & requests with poise', tone: 'cream' },
      { title: 'Integration', subtitle: 'Operates smoothly without friction or offense', tone: 'sage' }
    ],
    revealCuePatterns: ['respect boundaries', 'hierarchies', 'without causing friction']
  },
  {
    id: 'ep06-en-s94b-eq-is-the-paint',
    startSec: 2824,
    kind: 'comparison',
    eyebrow: 'GRAMMAR IS THE CANVAS — EQ IS THE PAINT',
    headline: 'Band 8.0+ Letters Handle Human Interaction With Grace',
    leftTitle: 'Tools & Canvas',
    rightTitle: 'The Actual Paint',
    rows: [
      { label: 'Role', left: 'Grammar, vocabulary & letter format', right: 'Empathy honoring the reader’s position' },
      { label: 'Result', left: 'Necessary technical scaffolding', right: 'Feels emotionally intelligent & graceful' }
    ],
    revealCuePatterns: ['actual paint', 'grace']
  },
  {
    id: 'ep06-en-s95-social-fabric-lock',
    startSec: 2844,
    kind: 'statement',
    eyebrow: 'THE COMBINATION TO THE VAULT',
    headline: 'The Lock Protects Social Fabric — Its Combination Is Empathy + Register',
    lines: [
      'Not just guarding a skilled migration visa — guarding community fabric',
      'Prove you know how to operate smoothly inside that society',
      'Combination: genuine empathy expressed through perfect register'
    ],
    lineCuePatterns: ['combination lock', 'social fabric', 'perfect register']
  },
  {
    id: 'ep06-en-s95b-closing-align-the-dials',
    startSec: 2868,
    kind: 'hero',
    eyebrow: 'EP 06 COMPLETE · ALIGN THE DIALS',
    headline: 'Wait 3 Minutes, Align the Dials — And the Vault Opens',
    badge: 'Next: Task 2 Essay',
    subline: 'Tape the 3-Register Matrix above your desk, train with a stopwatch, and trust the system.',
    metrics: [
      { label: 'REGISTER', value: 'F · SF · I', note: 'Match greeting, contractions & sign-off' },
      { label: 'TRAPS', value: 'S + Tense', note: 'Circle plurals & align timeline verbs' },
      { label: 'CLOCK', value: '3 · 14 · 3', note: 'Align the dials and the vault opens' }
    ],
    revealCuePatterns: ['tape it above', 'muscle memory', 'vault will open']
  }
];

compileEpisodeStoryboard({
  episodeId: 'ielts-writing-t1-gt',
  epNumber: 6,
  lang: 'en',
  title: 'IELTS General Training Writing Task 1: The Three-Register Matrix & Letter Masterclass',
  targetBadge: 'Band 8.0+',
  headerLabel: 'EP 06 · WRITING T1 GT',
  transcriptPath: path.join(REPO_ROOT, 'qa-reports/transcripts/ielts-writing-t1-gt-en.full.transcript.json'),
  outPath: path.join(REPO_ROOT, 'shared/storyboards/ielts-writing-t1-gt-en.full.json'),
  rawSlides: RAW_SLIDES
});
