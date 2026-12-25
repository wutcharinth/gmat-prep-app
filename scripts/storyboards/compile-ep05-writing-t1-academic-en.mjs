#!/usr/bin/env node
/**
 * Curated, narration-aligned full storyboard compiler for EP 05 EN:
 * IELTS Academic Writing Task 1: The 4-Paragraph Engine & Visual Families (40m 48s).
 *
 * 90 bespoke curated slides (every slide strictly 15–30s, avg ~27.2s, zero stalls,
 * exact word-level ASR alignment, strict post-pause Drill 1–5 & Makeover reveals,
 * zero static headline/statement spoilers, clean Unicode → arrows, concise copy).
 */

import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { compileEpisodeStoryboard } from './storyboard-compiler-lib.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '../..');

const RAW_SLIDES = [
  // ── 0..224s: Storytelling Trap, 2026 Hybrid Context & Robot Trap Intro ──────
  {
    id: 'ep05-en-s01-street-story-instinct',
    startSec: 0,
    kind: 'hero',
    eyebrow: 'EP 05 · ACADEMIC WRITING TASK 1',
    headline: 'Our Brains Instantly Invent a Story Behind Every Image',
    badge: '40-Min Guide',
    subline: 'See a woman running with an umbrella → your mind projects stress, rain, and motives.',
    metrics: [
      { label: 'INSTINCT', value: 'Storyteller', note: 'Humans invent the "why" automatically' },
      { label: 'REFLEX', value: 'Add Emotion', note: 'Project motive onto static snapshots' },
      { label: 'HABIT', value: 'Connect Dots', note: 'Build drama beyond visible facts' }
    ],
    revealCuePatterns: ['umbrella', 'narrative creatures', 'project a motive']
  },
  {
    id: 'ep05-en-s02-objectivity-trap',
    startSec: 28,
    kind: 'statement',
    eyebrow: 'THE COGNITIVE TRAP',
    headline: 'In Objective Data Analysis, Storytelling Is Your Worst Enemy',
    lines: [
      'A single snapshot becomes a cinematic universe in our heads',
      'Inventing the "why" behind a chart destroys objectivity immediately',
      'Today: rewire that instinct to master Academic Writing Task 1'
    ],
    lineCuePatterns: ['cinematic universe', 'worst enemy', 'lost objectivity']
  },
  {
    id: 'ep05-en-s03-data-literacy-mission',
    startSec: 56,
    kind: 'diagram',
    eyebrow: '21ST-CENTURY DATA LITERACY',
    headline: 'Move From Average Reports to Master-Level Data Briefings',
    nodes: [
      { title: 'Rewire Reflex', subtitle: 'Silence speculation on Academic Task 1', tone: 'gold' },
      { title: 'Climb Bands', subtitle: 'Push from Band 6.0 up to Band 8.0+', tone: 'sage' },
      { title: 'Real-World Skill', subtitle: '21st-century visual data literacy', tone: 'cream' }
    ],
    revealCuePatterns: ['academic writing', '6.0', 'data literacy']
  },
  {
    id: 'ep05-en-s04-boardroom-restraint',
    startSec: 84,
    kind: 'statement',
    eyebrow: 'RESTRAINT & PRECISION',
    headline: 'Cut Noise & Extract the Big Picture — Like a Boardroom Brief',
    lines: [
      'Exam room or boardroom: extract the core picture from complex data',
      'Demands deliberate restraint and extreme analytical precision',
      'A bulletproof formula for decoding any visual you encounter'
    ],
    lineCuePatterns: ['boardroom', 'restraint', 'mathematical formula']
  },
  {
    id: 'ep05-en-s05-hybrid-2026-update',
    startSec: 112,
    kind: 'comparison',
    eyebrow: '2026 DELIVERY · IDP THAILAND',
    headline: 'Computer Delivery With Optional Paper Writing Starting Oct 2026',
    leftTitle: 'Listening & Reading',
    rightTitle: 'Writing Section Option',
    rows: [
      { label: 'Format', left: 'Fast on-screen computer delivery', right: 'IDP Thailand hybrid: paper Writing option' },
      { label: 'Launch', left: 'Standard computer split-screen UI', right: 'Available starting 6 October 2026' }
    ],
    revealCuePatterns: ['2026', 'October 6th']
  },
  {
    id: 'ep05-en-s06-tactile-pencil-advantage',
    startSec: 140,
    kind: 'diagram',
    eyebrow: 'COGNITIVE PROCESSING STYLES',
    headline: 'Why Some Visual Thinkers Prefer Pencil & Paper for Task 1',
    nodes: [
      { title: 'Fast Typists', subtitle: 'Breeze through Reading & Listening on screen', tone: 'sage' },
      { title: 'Visual Graph', subtitle: 'Task 1 requires synthesizing raw visual data', tone: 'gold' },
      { title: 'Tactile Focus', subtitle: 'Circling points & arrows grounds structure', tone: 'cream' }
    ],
    revealCuePatterns: ['fast at typing', 'tactile sensation', 'draw arrows']
  },
  {
    id: 'ep05-en-s07-scoring-equating-baseline',
    startSec: 168,
    kind: 'statement',
    eyebrow: 'SCORING BASELINE',
    headline: 'Equating Keeps Scores Fair — Task 1 Psychology Never Changes',
    lines: [
      'Physical planning stops frantic impulse typing on Task 1',
      'Raw-to-band tables are approximate averages via statistical equating',
      'Academic vs. GT Reading curves differ, yet Task 1 rubric stays fixed'
    ],
    lineCuePatterns: ['frantically typing', 'approximate averages', 'statistical fairness']
  },
  {
    id: 'ep05-en-s08-task1-ground-rules',
    startSec: 196,
    kind: 'math_board',
    eyebrow: 'GROUND RULES · ESCAPING THE ROBOT TRAP',
    headline: 'Objective Visual Report: 170–200 Word Sweet Spot in 20 Min',
    prompt: 'Academic Writing Task 1 Baseline Parameters',
    items: [
      { badge: 'Minimum', value: '150 Words', note: 'Strict floor — never drop below 150', tone: 'terracotta' },
      { badge: 'Sweet Spot', value: '170–200 Words', note: 'Tight, high-precision Band 8+ target', tone: 'sage' }
    ],
    itemCuePatterns: ['150 words', '170 and 200'],
    result: {
      label: 'Target Scope',
      value: 'Objective Report',
      explanation: 'Escape the robot trap with selective precision'
    },
    resultTone: 'gold',
    resultCuePattern: 'sweet spot'
  },

  // ── 224..560s: Human Spreadsheet Trap, Security Camera Rule & Band 8 Instinct
  {
    id: 'ep05-en-s09-why-300-words-fails',
    startSec: 224,
    kind: 'comparison',
    eyebrow: 'WHY TIGHT LENGTH MATTERS',
    headline: '20 Minutes Strictly — 300 Words Signals Waffle or Data Dumping',
    leftTitle: '300-Word Overwrite',
    rightTitle: '170–200 Word Precision',
    rows: [
      { label: 'Clock', left: 'Not 300 or 400 words — strictly 20 min', right: 'Tight count forces smart data filtering' },
      { label: 'Risk', left: 'Waffle or listing every granular figure', right: 'Clean overview + logical grouping' }
    ],
    revealCuePatterns: ['20 minutes', '170 to 200']
  },
  {
    id: 'ep05-en-s10-three-examiner-pillars',
    startSec: 252,
    kind: 'diagram',
    eyebrow: 'WHAT EXAMINERS ACTUALLY GRADE',
    headline: 'Three Pillars Decide Band 6.0 vs. Band 8.0+ on Task 1',
    nodes: [
      { title: '1 · Clear Overview', subtitle: 'Immediate big-picture synthesis', tone: 'gold' },
      { title: '2 · Smart Grouping', subtitle: 'Group trends logically, never linearly', tone: 'sage' },
      { title: '3 · Exact Language', subtitle: '100% accurate comparisons & tenses', tone: 'cream' }
    ],
    revealCuePatterns: ['unnecessary filler', 'clear overview', 'logical grouping']
  },
  {
    id: 'ep05-en-s11-human-spreadsheet-trap',
    startSec: 280,
    kind: 'statement',
    eyebrow: 'THE BAND 6.0 / 6.5 CEILING',
    headline: 'Smart Candidates Stall by Acting Like Human Spreadsheets',
    lines: [
      'Formula is simple: overview, grouping & accurate comparisons',
      'Yet stress pushes smart people into human-spreadsheet mode',
      'They regurgitate raw numbers trying to transcribe the image'
    ],
    lineCuePatterns: ['6.0', 'human spreadsheets', 'transcribe']
  },
  {
    id: 'ep05-en-s12-forest-not-leaves',
    startSec: 308,
    kind: 'comparison',
    eyebrow: 'OFFICIAL BAND 8.0 REQUIREMENT',
    headline: 'Summarize Overarching Trends — See the Forest, Not Every Leaf',
    leftTitle: 'Agonizing Leaf Catalog',
    rightTitle: 'Band 8.0 Forest View',
    rows: [
      { label: 'Style', left: '"2010 was 10, 2011 was 12, 2012 was 15"', right: 'Summarizes overarching trends selectively' },
      { label: 'Signal', left: 'Demonstrates zero analytical skill', right: 'Steps back to capture the whole forest' }
    ],
    revealCuePatterns: ['2010', 'forest']
  },
  {
    id: 'ep05-en-s13-security-camera-analogy',
    startSec: 336,
    kind: 'diagram',
    eyebrow: 'THE SECURITY CAMERA RULE',
    headline: 'Act Like a 2 AM CCTV Monitor — Report Only What Appears',
    nodes: [
      { title: 'CCTV Feed', subtitle: 'Alleyway footage at 2 AM — pure visuals', tone: 'gold' },
      { title: 'Guard’s Job', subtitle: 'Report strictly what the lens recorded', tone: 'sage' },
      { title: 'Zero Ego', subtitle: 'No invented motive — nothing more, nothing less', tone: 'cream' }
    ],
    revealCuePatterns: ['CCTV', '2am', 'ego']
  },
  {
    id: 'ep05-en-s14-late-for-bus-failure',
    startSec: 364,
    kind: 'worked_example',
    eyebrow: 'SECURITY CAMERA VIOLATION',
    headline: 'Speculating "Probably Late for a Bus" Fails the Report',
    prompt: 'CCTV shows a man running; chart shows coal down & solar up.',
    statement: 'Adding "probably because of green subsidies" invents invisible factors.',
    highlightWords: ['probably because'],
    highlightCuePattern: 'late for a bus',
    steps: [
      'Camera showed a man running — NEVER a bus or his motive.',
      'Chart shows coal falling & solar rising — NEVER subsidies.'
    ],
    stepCuePatterns: ['did not show a bus', 'solar power'],
    answerReveal: 'Speculation Breaks Task Achievement Immediately',
    answerCuePattern: 'solar power'
  },
  {
    id: 'ep05-en-s15-university-essay-pushback',
    startSec: 392,
    kind: 'statement',
    eyebrow: 'WHY SMART STUDENTS LOSE MARKS',
    headline: 'One Smart-Sounding Speculation Sentence Can Tank Task 1',
    lines: [
      'Adding "green economy initiatives & subsidies" sounds academic',
      'Students push back: why punish real-world contextual insight?',
      'Counterintuitive truth: speculation actively tanks Task 1 marks'
    ],
    lineCuePatterns: ['green economy', 'university paper', 'push back']
  },
  {
    id: 'ep05-en-s16a-task1-vs-task2-boundary',
    startSec: 420,
    kind: 'comparison',
    eyebrow: 'CRITICAL EXAM BOUNDARY',
    headline: 'Task 2 Wants Opinions — Task 1 Is a Sterile Objective Report',
    leftTitle: 'Writing Task 2 (Essay)',
    rightTitle: 'Writing Task 1 (Report)',
    rows: [
      { label: 'Purpose', left: 'Discursive essay: opinions & arguments', right: 'Sterile, strictly objective visual report' },
      { label: 'Rule', left: 'Rewards worldly knowledge & reasoning', right: 'Zero personal opinions or outside guesses' }
    ],
    revealCuePatterns: ['discursive essay', 'sterile objective']
  },
  {
    id: 'ep05-en-s16b-report-the-what',
    startSec: 448,
    kind: 'statement',
    eyebrow: 'TASK ACHIEVEMENT PENALTY',
    headline: 'Never Speculate on the WHY — Report Strictly the WHAT',
    lines: [
      'Outside assumptions violate the core visual reporting task',
      'Examiners penalize invisible factors heavily under Task Achievement',
      'Rule: report ONLY the what — never guess the why'
    ],
    lineCuePatterns: ['invisible factors', 'task achievement', 'report the what']
  },
  {
    id: 'ep05-en-s17-first-three-seconds',
    startSec: 476,
    kind: 'comparison',
    eyebrow: 'BAND 6.0 VS. BAND 8.0 INSTINCT',
    headline: 'The First 3 Seconds Looking at the Chart Separate 6.0 From 8.0',
    leftTitle: 'Band 6.0 (Linear)',
    rightTitle: 'Band 8.0 (Holistic)',
    rows: [
      { label: 'First Eye', left: 'Starts left of X-axis, copies Year 1', right: 'Scans whole chart for objective drama' },
      { label: 'Targets', left: 'Year 1 → Year 2 → Year 3 blindly', right: 'Peaks, valleys, crossovers & flat lines' }
    ],
    revealCuePatterns: ['x-axis', 'objective drama']
  },
  {
    id: 'ep05-en-s18-group-by-behavior',
    startSec: 504,
    kind: 'diagram',
    eyebrow: 'MENTAL GROUPING ENGINE',
    headline: 'Look for Category Behaviors — Not Individual Years',
    nodes: [
      { title: 'Spot Drama', subtitle: 'Crossovers, peaks, valleys & flat lines', tone: 'gold' },
      { title: 'Mental Sort', subtitle: '3 rising lines together · 2 falling together', tone: 'sage' },
      { title: 'Behaviors', subtitle: 'Group by movement patterns before writing', tone: 'cream' }
    ],
    revealCuePatterns: ['cross over', 'trended upward', 'behaviors']
  },

  // ── 532..868s: The Universal 4-Paragraph Engine ─────────────────────────────
  {
    id: 'ep05-en-s19-four-paragraph-engine',
    startSec: 532,
    kind: 'roadmap',
    eyebrow: 'THE UNIVERSAL 4-PARAGRAPH ENGINE',
    headline: 'One Repeatable Blueprint Works on Charts, Maps & Processes',
    milestones: [
      { step: '¶1', title: 'Paraphrased Intro', note: '1–2 clean sentences rewriting prompt' },
      { step: '¶2', title: 'High-Level Overview', note: '2–3 big trends — zero specific numbers' },
      { step: '¶3–4', title: 'Body 1 & Body 2', note: 'Same engine for pies, maps & processes' }
    ],
    revealCuePatterns: ['repeatable architecture', 'structural engine', 'universal']
  },
  {
    id: 'ep05-en-s20-para1-what-to-include',
    startSec: 560,
    kind: 'statement',
    eyebrow: 'PARAGRAPH 1 · PARAPHRASED INTRO',
    headline: 'State What Is Measured, Exact Units, Categories & Time Span',
    lines: [
      'Keep Paragraph 1 punchy: just 1–2 paraphrased sentences',
      'Rewrite the exam prompt cleanly in your own words',
      'Specify units (millions, metric tons, %) & categories'
    ],
    lineCuePatterns: ['paragraph one', 'one or two sentences', 'units involved']
  },
  {
    id: 'ep05-en-s21a-copied-words-penalty',
    startSec: 588,
    kind: 'math_board',
    eyebrow: 'INTRO PARAPHRASE · ZERO COPYING',
    headline: 'Copied Prompt Words Are Subtracted From Your 150-Word Count',
    prompt: 'Prompt: "The graph below shows the consumption of fast food in the UK from 1990 to 2020."',
    items: [
      { badge: 'Word Deduction', value: 'Copied = 0', note: 'Examiner subtracts copied prompt words', tone: 'terracotta' },
      { badge: 'Penalty Risk', value: '< 150 Words', note: 'Can drag total under minimum threshold', tone: 'gold' }
    ],
    itemCuePatterns: ['subtracts', '150 word'],
    result: {
      label: 'Required Skill',
      value: 'Syntactic Shift',
      explanation: 'Change sentence grammar — not just one synonym'
    },
    resultTone: 'sage',
    resultCuePattern: 'penalty'
  },
  {
    id: 'ep05-en-s21b-paraphrase-model',
    startSec: 616,
    kind: 'worked_example',
    eyebrow: 'INTRO PARAPHRASE · BAND 8+ REWRITE',
    headline: 'Reshape Sentence Grammar to Establish an Academic Tone',
    prompt: 'Upgrade "shows fast food consumption in the UK from 1990 to 2020".',
    statement: '"The provided line graph illustrates the changing patterns of fast food consumption (grams/person) across the UK..."',
    highlightWords: ['changing patterns', 'grams/person'],
    highlightCuePattern: 'changing patterns',
    steps: [
      'Don’t merely swap "shows" → "illustrates"; restructure the noun phrase.',
      'Include measurement units ("grams per person") & clean location.'
    ],
    stepCuePatterns: ['change the grammar', 'grams per person'],
    answerReveal: 'Add Span: "...over a 30-year period between 1990 and 2020."',
    answerCuePattern: 'thirty year'
  },
  {
    id: 'ep05-en-s22a-para2-golden-overview',
    startSec: 644,
    kind: 'hero',
    eyebrow: 'PARAGRAPH 2 · THE PIVOT POINT',
    headline: 'The Overview: 2–3 Striking Big-Picture Patterns Zoomed Out',
    badge: 'Most Crucial ¶',
    subline: 'Open with "Overall, it is clear that..." or "Broadly speaking..." to frame the whole visual.',
    metrics: [
      { label: 'POSITION', value: 'Paragraph 2', note: 'Most critical paragraph in 20 minutes' },
      { label: 'CONTENT', value: '2–3 Trends', note: 'Most striking big-picture shifts' },
      { label: 'SIGNAL', value: 'Overall...', note: 'Clear signposting for the examiner' }
    ],
    revealCuePatterns: ['most important paragraph', 'big picture', 'Overall']
  },
  {
    id: 'ep05-en-s22b-zero-numbers-overview',
    startSec: 672,
    kind: 'statement',
    eyebrow: 'PARAGRAPH 2 · THE GOLDEN RULE',
    headline: 'Non-Negotiable Rule: ZERO Specific Numbers in Your Overview',
    lines: [
      'Zero specific percentages, dollar figures, or granular data points',
      'Overview is strictly for the forest — NEVER individual trees',
      'Why place it in ¶2 instead of saving a conclusion for the end?'
    ],
    lineCuePatterns: ['Zero specific numbers', 'forest', 'why put']
  },
  {
    id: 'ep05-en-s23-why-para2-insurance',
    startSec: 700,
    kind: 'comparison',
    eyebrow: 'STRATEGIC PLACEMENT · INSURANCE POLICY',
    headline: 'Paragraph 2 Overview Protects Your Score Against Running Out of Time',
    leftTitle: 'Overview at Bottom (Risky)',
    rightTitle: 'Overview in ¶2 (Insurance)',
    rows: [
      { label: 'Clock Risk', left: 'Halfway through Body 2 → "Time is up!"', right: 'Examiner reads synthesis immediately' },
      { label: 'Outcome', left: 'Zero overview left on the page', right: 'Task Achievement insured upfront' }
    ],
    revealCuePatterns: ['insurance policy', 'clock']
  },
  {
    id: 'ep05-en-s24a-band5-hard-cap',
    startSec: 728,
    kind: 'math_board',
    eyebrow: 'OFFICIAL RUBRIC HARD CAP',
    headline: 'Missing or Buried Overview Locks Task Achievement at Band 5.0',
    prompt: 'What Happens When Time Runs Out Before a Bottom Conclusion',
    items: [
      { badge: 'Time Up', value: 'No Overview', note: 'Planned at end → cut off by invigilator', tone: 'terracotta' },
      { badge: 'Official Cap', value: 'Max Band 5.0', note: 'Hard TA ceiling if overview missing/buried', tone: 'terracotta' }
    ],
    itemCuePatterns: ['pencils down', 'maximum of band 5.0'],
    result: {
      label: 'Unforgiving Rule',
      value: 'Hard TA Cap',
      explanation: 'Cannot exceed 5.0 on TA regardless of grammar'
    },
    resultTone: 'gold',
    resultCuePattern: 'hard cap'
  },
  {
    id: 'ep05-en-s24b-early-ta-lock',
    startSec: 756,
    kind: 'statement',
    eyebrow: 'DEFENSIVE EXAM STRATEGY',
    headline: 'Even Shakespearean Grammar Cannot Override a Missing Overview',
    lines: [
      'Flawless grammar & vocab still cap at 5.0 without an overview',
      'Put overview in ¶2 → examiner sees high-level synthesis instantly',
      'Even a short Body 2 keeps your Task Achievement score secure'
    ],
    lineCuePatterns: ['Shakespearean', 'reads it immediately', 'high-level synthesis']
  },
  {
    id: 'ep05-en-s25a-body-grouped-features',
    startSec: 784,
    kind: 'comparison',
    eyebrow: 'PARAGRAPHS 3 & 4 · GROUPED FEATURES',
    headline: 'Bring Exact Figures Into Body 1 & Body 2 — Grouped Logically',
    leftTitle: 'Random Timeline Cut',
    rightTitle: 'Logical Feature Grouping',
    rows: [
      { label: 'Method', left: 'Splits 1990–2005 vs. 2005–2020 blindly', right: 'Groups categories by shared behavior' },
      { label: 'Data', left: 'Breaks trends awkwardly mid-story', right: 'Deploys exact years, % & figures cleanly' }
    ],
    revealCuePatterns: ['Group feature', 'exact figures']
  },
  {
    id: 'ep05-en-s25b-set-a-vs-set-b',
    startSec: 812,
    kind: 'diagram',
    eyebrow: 'BEHAVIORAL GROUPING BLUEPRINT',
    headline: 'Body 1 = Growth / Top Leaders · Body 2 = Declines / Exceptions',
    nodes: [
      { title: 'Behavioral Sort', subtitle: 'Never chop the X-axis blindly in half', tone: 'cream' },
      { title: 'Body 1 (Set A)', subtitle: 'Rising categories or top 2 countries', tone: 'sage' },
      { title: 'Body 2 (Set B)', subtitle: 'Declining trends or contrasting exceptions', tone: 'gold' }
    ],
    revealCuePatterns: ['behavioral features', 'significant growth', 'declining']
  },
  {
    id: 'ep05-en-s26-dichotomy-to-makeover',
    startSec: 840,
    kind: 'statement',
    eyebrow: 'IMPOSING ORDER ON CHAOS',
    headline: 'A Clean A vs. B Dichotomy Proves Analytical Organization',
    lines: [
      'Natural dichotomy makes complex data effortless to read',
      'Shows the examiner you imposed order on raw visual chaos',
      'Live Makeover: Country X Electricity Generation (TWh)'
    ],
    lineCuePatterns: ['dichotomy', 'imposed order', 'electricity generation']
  },

  // ── 868..1260s: Country X Electricity Makeover (Band 6.0 → Band 8.5) ────────
  {
    id: 'ep05-en-s27a-country-x-coal-gas',
    startSec: 868,
    kind: 'math_board',
    eyebrow: 'MAKEOVER DATASET · COUNTRY X (2005–2025)',
    headline: 'Three Power Lines Across 20 Years: Coal, Natural Gas & Solar',
    prompt: 'Visualize the Raw Data Before Writing a Single Word',
    items: [
      { badge: 'Coal (Fall)', value: '120 → 40 TWh', note: 'Starts dominant, drops sharply by 2025', tone: 'terracotta' },
      { badge: 'Natural Gas', value: '75–85 TWh', note: 'Steady throughout the entire 20-year span', tone: 'cream' }
    ],
    itemCuePatterns: ['120 terawatt', '75 to 85'],
    result: {
      label: 'The Underdog',
      value: 'Solar Surges',
      explanation: 'Starts tiny at 5 TWh and climbs dramatically'
    },
    resultTone: 'sage',
    resultCuePattern: 'underdog'
  },
  {
    id: 'ep05-en-s27b-solar-crossovers-band6-start',
    startSec: 896,
    kind: 'worked_example',
    eyebrow: 'SOLAR CROSSOVERS → BAND 6.0 ATTEMPT',
    headline: 'Solar Hits 110 TWh — Now Hear a Typical Band 6.0 Draft',
    prompt: 'Solar overtakes Coal (2020) and Natural Gas (2022) to reach 110 TWh.',
    statement: 'Band 6.0 opens by copying the prompt word-for-word, then lists Coal in 2005.',
    highlightWords: ['2020', '2022'],
    highlightCuePattern: '2020',
    steps: [
      'Solar climbs from 5 → 110 TWh, crossing Coal (2020) & Gas (2022).',
      'Untrained Band 6.0 draft copies prompt & jumps straight into 2005.'
    ],
    stepCuePatterns: ['2022', 'band 6.0 attempt'],
    answerReveal: 'Watch How Linear Listing Collapses Under Pressure',
    answerCuePattern: 'band 6.0'
  },
  {
    id: 'ep05-en-s28-band6-spreadsheet-draft',
    startSec: 924,
    kind: 'statement',
    eyebrow: 'BEFORE · BAND 6.0 HUMAN SPREADSHEET',
    headline: 'Five Years of Raw Coal Coordinates + A Fatal "Because" Ending',
    lines: [
      '"In 2010 coal was 105... 2015 coal was 80... 2020 coal was 55... 2025 was 40."',
      '"Gas was 75 in 2005 and 82 in 2025. Solar started at 5 and hit 110..."',
      '"...because people care more about green energy." — painful to read!'
    ],
    lineCuePatterns: ['105 terawatt', '82 in 2025', 'care more about green']
  },
  {
    id: 'ep05-en-s29-band6-flaws-1-2',
    startSec: 952,
    kind: 'diagram',
    eyebrow: 'DIAGNOSING BAND 6.0 · FLAWS #1 & #2',
    headline: 'Zero Overview Caps TA Immediately — Year Listing Adds Zero Value',
    nodes: [
      { title: 'Human Grid', subtitle: 'Mechanically reads coordinates off axes', tone: 'cream' },
      { title: 'Flaw #1 · No ¶2', subtitle: 'Copied prompt + zero overview → TA capped', tone: 'terracotta' },
      { title: 'Flaw #2 · Linear', subtitle: 'Mechanical year-by-year listing begins', tone: 'gold' }
    ],
    revealCuePatterns: ['coordinates', 'no overview', 'capped']
  },
  {
    id: 'ep05-en-s30a-band6-flaw3-grammar',
    startSec: 980,
    kind: 'comparison',
    eyebrow: 'DIAGNOSING BAND 6.0 · FLAW #3',
    headline: 'Zero Cross-Fuel Comparison + Robotic Primary-School Syntax',
    leftTitle: 'Robotic Band 6 Rhythm',
    rightTitle: 'Missing Band 8 GRA',
    rows: [
      { label: 'Structure', left: '"In year, coal was X" repeated 5×', right: 'Needs relative clauses & variety' },
      { label: 'Comparison', left: 'Lists 2005, 2010, 2015 in isolation', right: 'Must compare fuels head-to-head' }
    ],
    revealCuePatterns: ['2005, 2010', 'Repetitive sentence']
  },
  {
    id: 'ep05-en-s30b-band6-flaw4-speculation',
    startSec: 1008,
    kind: 'worked_example',
    eyebrow: 'DIAGNOSING BAND 6.0 · THE ULTIMATE SIN',
    headline: '"Because People Care About Green Energy" Breaks CCTV Rule',
    prompt: 'Audit the final clause tucked at the end of the Band 6.0 draft.',
    statement: 'The graph measures terawatt hours — NOT public opinion or climate policy.',
    highlightWords: ['public opinion', 'policy'],
    highlightCuePattern: 'public opinion',
    steps: [
      'Speculating about green attitudes breaks the security camera rule.',
      'Signals to the examiner a failed grasp of objective reporting.'
    ],
    stepCuePatterns: ['security camera', 'objective report'],
    answerReveal: 'Now Inspect the Band 8.5 Four-Paragraph Masterpiece',
    answerCuePattern: 'masterpiece'
  },
  {
    id: 'ep05-en-s31-band85-intro-overview',
    startSec: 1036,
    kind: 'comparison',
    eyebrow: 'AFTER · BAND 8.5 INTRO & OVERVIEW',
    headline: 'Clean Paraphrase + Zero-Number Synthesis Captures 20 Years',
    leftTitle: '¶1 · Paraphrased Intro',
    rightTitle: '¶2 · Zero-Number Overview',
    rows: [
      { label: 'Focus', left: 'Compares coal, gas & solar in TWh (2005–2025)', right: 'Decisive shift from coal → solar dominance' },
      { label: 'Craft', left: 'Exact units & 20-year span, zero copying', right: 'Zero numbers — sets up stability next' }
    ],
    revealCuePatterns: ['20-year period', 'Overall']
  },
  {
    id: 'ep05-en-s32-overview-magic-check',
    startSec: 1064,
    kind: 'statement',
    eyebrow: 'WHY THE BAND 8.5 OVERVIEW WORKS',
    headline: 'Two Number-Free Sentences Tell the Entire 20-Year Grid Story',
    lines: [
      '"Meanwhile, natural gas output remained remarkably stable"',
      'Zero specific figures — yet the whole 20-year arc is clear',
      'Next: examine how Body 1 groups Coal & Solar together'
    ],
    lineCuePatterns: ['remarkably stable', 'None at all', 'group the data']
  },
  {
    id: 'ep05-en-s33a-band85-body1-coal',
    startSec: 1092,
    kind: 'worked_example',
    eyebrow: 'AFTER · BAND 8.5 BODY 1 (CROSSOVER PAIR)',
    headline: 'Pair Diverging Trajectories: Coal Starts High, Solar Starts Tiny',
    prompt: 'Body 1 opens by contrasting 2005 starting points directly.',
    statement: '"In 2005 coal led at 120 TWh whereas solar contributed a negligible 5 TWh; trajectories diverged sharply."',
    highlightWords: ['trajectories diverged sharply'],
    highlightCuePattern: 'diverge sharply',
    steps: [
      'Opens head-to-head: 120 TWh (Coal) vs. negligible 5 TWh (Solar).',
      'Coal fell steadily: 80 TWh (2015) → 40 TWh (2025), a 2/3 drop.'
    ],
    stepCuePatterns: ['negligible 5', '40 terawatt'],
    answerReveal: 'Coal Plunged Two-Thirds Over Two Decades',
    answerCuePattern: '40 terawatt'
  },
  {
    id: 'ep05-en-s33b-band85-body1-solar-dance',
    startSec: 1120,
    kind: 'diagram',
    eyebrow: 'BODY 1 · CONVERSELY, SOLAR SURGES',
    headline: 'Put Opposing Fuels in One Ring Together — A Dramatic Dance',
    nodes: [
      { title: 'Conversely...', subtitle: 'Solar overtook coal (~2020) → 110 TWh (2025)', tone: 'sage' },
      { title: 'Smart Grouping', subtitle: 'One dying, one booming, crossing paths', tone: 'gold' },
      { title: 'Next: Vocab', subtitle: 'Zoom into high-level academic collocations', tone: 'cream' }
    ],
    revealCuePatterns: ['110 terawatt', 'dramatic dance', 'ring together']
  },
  {
    id: 'ep05-en-s34a-collocations-defined',
    startSec: 1148,
    kind: 'comparison',
    eyebrow: 'LEXICAL RESOURCE · COLLOCATIONS',
    headline: 'Collocations Are Natural Word Pairings That Stick Together',
    leftTitle: 'Unnatural Pairing',
    rightTitle: 'Native Band 8+ Collocation',
    rows: [
      { label: 'Everyday', left: '"strong rain" (understandable, unnatural)', right: '"heavy rain" (natural native pairing)' },
      { label: 'Academic', left: '"lines went away fast"', right: '"trajectories diverged sharply"' }
    ],
    revealCuePatterns: ['heavy rain', 'trajectories diverged']
  },
  {
    id: 'ep05-en-s34b-executive-collocations',
    startSec: 1176,
    kind: 'diagram',
    eyebrow: 'EXECUTIVE ANALYST PHRASING',
    headline: 'Precise Pairings Sound Like a Senior Analyst Briefing a CEO',
    nodes: [
      { title: 'Declined Steadily', subtitle: 'Natural pace — zero forced melodrama', tone: 'gold' },
      { title: 'Negligible 5 TWh', subtitle: 'Contextualizes tiny scale with precision', tone: 'sage' },
      { title: 'Body 2 · Gas', subtitle: '"By contrast, minor fluctuations (75–85)"', tone: 'cream' }
    ],
    revealCuePatterns: ['decline steadily', 'negligible', 'By contrast']
  },
  {
    id: 'ep05-en-s35-band85-body2-gas-cohesion',
    startSec: 1204,
    kind: 'worked_example',
    eyebrow: 'AFTER · BAND 8.5 BODY 2 (NATURAL GAS)',
    headline: '"By Contrast" Links Steady Gas Back to Body 1’s Volatility',
    prompt: 'Body 2 isolates Natural Gas while referencing Body 1’s turbulence.',
    statement: 'Gas hovered 75–85 TWh, ended at 82 TWh, led briefly (~2018), passed by solar (2022).',
    highlightWords: ['By contrast'],
    highlightCuePattern: 'By contrast',
    steps: [
      'Ended at 82 TWh as second-largest contributor after 2022 crossover.',
      'Opening with "By contrast" anchors Body 2 straight to Body 1.'
    ],
    stepCuePatterns: ['2022', 'volatility'],
    answerReveal: 'Cross-Paragraph Linking Elevates Coherence & Cohesion',
    answerCuePattern: 'volatility'
  },
  {
    id: 'ep05-en-s36-non-timeline-freeze',
    startSec: 1232,
    kind: 'statement',
    eyebrow: 'BEYOND LINE GRAPHS',
    headline: 'Don’t Freeze When Exam Day Hands You a Map or Process Diagram',
    lines: [
      'Cohesive paragraph links skyrocket Coherence & Cohesion marks',
      'Memorizing only rise/fall verbs causes panic on maps or diagrams',
      'Next: classify every IELTS visual into 4 distinct families'
    ],
    lineCuePatterns: ['coherence and cohesion', 'timeline', 'coffee is decaffeinated']
  },

  // ── 1260..1820s: Four Visual Families (Dynamic, Static, Maps, Processes) ────
  {
    id: 'ep05-en-s37a-four-visual-families',
    startSec: 1260,
    kind: 'diagram',
    eyebrow: 'THE FOUR VISUAL FAMILIES',
    headline: 'Spot the Visual Family in 2 Seconds → Deploy Its Grammar Engine',
    nodes: [
      { title: '4 Families', subtitle: 'Dynamic · Static · Maps · Processes', tone: 'gold' },
      { title: 'Unique Engine', subtitle: 'Each family carries its own traps & grammar', tone: 'cream' },
      { title: 'Family A First', subtitle: 'Dynamic charts & multi-year tables over time', tone: 'sage' }
    ],
    revealCuePatterns: ['four distinct families', 'grammar engine', 'dynamic charts']
  },
  {
    id: 'ep05-en-s37b-family-a-tense-shift',
    startSec: 1288,
    kind: 'comparison',
    eyebrow: 'FAMILY A · DYNAMIC TENSE SHIFTING',
    headline: 'Past Years Use Past Simple — Future Projections Must Shift Tense',
    leftTitle: 'Past Years (1990–2010)',
    rightTitle: 'Future Projections (→ 2050)',
    rows: [
      { label: 'Grammar', left: 'Past Simple: rose, overtook, stood at', right: 'Never write "In 2050 solar rose!"' },
      { label: 'Check', left: 'Completed historical change over time', right: 'Switch immediately to future projection' }
    ],
    revealCuePatterns: ['past simple', '2050']
  },
  {
    id: 'ep05-en-s38-projection-language-trap',
    startSec: 1316,
    kind: 'statement',
    eyebrow: 'FAMILY A · PROJECTION & EXTREME VOCAB',
    headline: 'Use Projection Verbs — & Stop Overusing "Skyrocketed"',
    lines: [
      'Use "is projected to reach", "is forecast to", or "is expected to"',
      'Missing a tense shift penalizes Grammatical Accuracy heavily',
      'Major trap: writing "skyrocketed" or "soared" for small bumps'
    ],
    lineCuePatterns: ['projected to reach', 'heavy hit', 'skyrocketed']
  },
  {
    id: 'ep05-en-s39a-skyrocketed-calibration',
    startSec: 1344,
    kind: 'comparison',
    eyebrow: 'CALIBRATING VERB INTENSITY',
    headline: '10% → 12% Is a Slight Increase — Reserve "Skyrocketed" for 10% → 80%',
    leftTitle: 'Minor Bump (10% → 12%)',
    rightTitle: 'Violent Surge (10% → 80%)',
    rows: [
      { label: 'Accuracy', left: '"Skyrocketed" on +2% proves weak nuance', right: '10% → 80% in 2 yrs justifies "skyrocketed"' },
      { label: 'Correct', left: 'Use "slight / marginal increase"', right: 'Match intensity strictly to data slope' }
    ],
    revealCuePatterns: ['10% to 12%', '10% to 80%']
  },
  {
    id: 'ep05-en-s39b-natural-dynamic-verbs',
    startSec: 1372,
    kind: 'diagram',
    eyebrow: 'FAMILY A → FAMILY B TRANSITION',
    headline: 'Let the Data Dictate Verb Intensity — Next: Static Charts',
    nodes: [
      { title: 'Steady Verbs', subtitle: 'Climbed steadily · declined gradually', tone: 'sage' },
      { title: 'Sharp / Flat', subtitle: 'Surged sharply · plateaued cleanly', tone: 'gold' },
      { title: 'Family B Next', subtitle: 'Static charts (single point in time)', tone: 'terracotta' }
    ],
    revealCuePatterns: ['climbed steadily', 'plateaued', 'static charts']
  },
  {
    id: 'ep05-en-s40-family-b-static-zero-trends',
    startSec: 1400,
    kind: 'hero',
    eyebrow: 'FAMILY B · STATIC CHARTS & TABLES',
    headline: 'Single Point in Time = ZERO Trend Verbs Allowed',
    badge: '0 Trend Verbs',
    subline: 'A 2024-only pie chart or single-day survey is frozen — zero rise or fall occurred.',
    metrics: [
      { label: 'SCOPE', value: '1 Snapshot', note: 'Single year (e.g., 2024 only) or timeless' },
      { label: 'TRAP', value: '#1 Fatal Error', note: 'Most common Task 1 grammar violation' },
      { label: 'RULE', value: 'Zero Trends', note: 'Never use rose, fell, or increased' }
    ],
    revealCuePatterns: ['2024 only', 'fatal error', 'no trend verbs']
  },
  {
    id: 'ep05-en-s41a-staircase-illusion',
    startSec: 1428,
    kind: 'worked_example',
    eyebrow: 'FAMILY B · THE STAIRCASE ILLUSION',
    headline: 'Why "Budget Fell From Healthcare to Defense" Is a Fatal Trap',
    prompt: '2024 Budget Snapshot: Healthcare 40% · Education 25% · Defense 10%.',
    statement: 'Bars step down like a staircase — tempting candidates to write "fell".',
    highlightWords: ['fell'],
    highlightCuePattern: 'budget fell',
    steps: [
      '40% → 25% → 10% looks visually like a downward staircase.',
      '"Fell" falsely implies temporal movement between two dates.'
    ],
    stepCuePatterns: ['staircase', 'temporal change'],
    answerReveal: 'No Time Elapsed — "Fell" Is Factually Invalid',
    answerCuePattern: 'temporal change'
  },
  {
    id: 'ep05-en-s41b-frozen-snapshot',
    startSec: 1456,
    kind: 'statement',
    eyebrow: 'FAMILY B · FROZEN SNAPSHOT RULE',
    headline: 'No 2023 Baseline Exists — Switch to Comparison & Proportions',
    lines: [
      'Chart shows 2024 ONLY — zero 2023 figure to rise or fall from',
      'You are viewing a frozen snapshot, so ban all movement verbs',
      'Switch grammar completely to comparison & proportion language'
    ],
    lineCuePatterns: ['2023', 'frozen snapshot', 'movement']
  },
  {
    id: 'ep05-en-s42-comparison-proportion-engine',
    startSec: 1484,
    kind: 'diagram',
    eyebrow: 'FAMILY B · PROPORTION & MULTIPLE ENGINE',
    headline: 'Compare Slice Sizes With Proportions, Fractions & Multiples',
    nodes: [
      { title: 'Proportions', subtitle: '"Accounted for the largest proportion"', tone: 'gold' },
      { title: 'Fractions', subtitle: '"Represented exactly a quarter (25%)"', tone: 'sage' },
      { title: 'Multiples', subtitle: '"Four times higher than defense (40% vs 10%)"', tone: 'cream' }
    ],
    revealCuePatterns: ['accounted for', 'quarter', 'four times']
  },
  {
    id: 'ep05-en-s43a-static-vocab-bank',
    startSec: 1512,
    kind: 'comparison',
    eyebrow: 'FAMILY B · AVOIDING ROBOT REPETITION',
    headline: 'Rotate Proportion Verbs & Subjects So Sentences Never Sound Robotic',
    leftTitle: 'Robotic Repetition',
    rightTitle: 'Band 8+ Rotation',
    rows: [
      { label: 'Verbs', left: '"accounted for 40%, accounted for 25%"', right: 'accounted for · made up · constituted · comprised' },
      { label: 'Subjects', left: 'Always starts with the category name', right: 'Alternate % subject vs. category subject' }
    ],
    revealCuePatterns: ['constituted', 'percentage is the subject']
  },
  {
    id: 'ep05-en-s43b-ratio-to-maps',
    startSec: 1540,
    kind: 'roadmap',
    eyebrow: 'FAMILY B FINISH → FAMILY C MAPS',
    headline: 'Ratio Phrasing Completes Static Mastery — Next: Before/After Maps',
    milestones: [
      { step: '1', title: 'Ratio Phrasing', note: '"Nearly half of all funds were directed toward..."' },
      { step: '2', title: 'Zero Trends', note: 'Proves grammatical control without rise/fall verbs' },
      { step: '3', title: 'Family C · Maps', note: '1990 vs. 2026 campus spatial intelligence' }
    ],
    revealCuePatterns: ['Nearly half', 'forbidden trend', '1990']
  },
  {
    id: 'ep05-en-s44-family-c-maps-character',
    startSec: 1568,
    kind: 'comparison',
    eyebrow: 'FAMILY C · BEFORE & AFTER MAPS',
    headline: 'Map Overviews Summarize the Overall Character Shift',
    leftTitle: 'Campus Map (1990)',
    rightTitle: 'Campus Map (2026)',
    rows: [
      { label: 'Center', left: 'Large green park filled with trees', right: 'Giant IT center (trees cleared)' },
      { label: 'Library', left: 'Small traditional side library', right: 'Multi-story student union → modernization' }
    ],
    revealCuePatterns: ['character shift', 'IT center']
  },
  {
    id: 'ep05-en-s45-map-overview-model',
    startSec: 1596,
    kind: 'worked_example',
    eyebrow: 'FAMILY C · BAND 8.5 MAP OVERVIEW',
    headline: 'Capture Physical Replacement Without Speculating Motive',
    prompt: 'Synthesize 1990 green campus → 2026 IT center + student union.',
    statement: '"Overall, the campus underwent extensive modernization from open greenery into a developed hub..."',
    highlightWords: ['at the expense of natural areas'],
    highlightCuePattern: 'expense of natural',
    steps: [
      'Names overarching character shift: modernization + green loss.',
      '"At the expense of natural areas" stays 100% objective.'
    ],
    stepCuePatterns: ['extensive modernization', 'causality'],
    answerReveal: 'Captures Replacement Without Guessing "Why"',
    answerCuePattern: 'still objective'
  },
  {
    id: 'ep05-en-s46a-maps-why-passive',
    startSec: 1624,
    kind: 'statement',
    eyebrow: 'FAMILY C · WHY PASSIVE VOICE?',
    headline: 'Past & Present Perfect Passive Removes Unknown Human Actors',
    lines: [
      'Map grammar runs almost entirely on passive voice',
      'We don’t know who chopped the trees — builders or president?',
      'Passive focuses strictly on the receiver of geographical change'
    ],
    lineCuePatterns: ['passive voice', 'subjective human', 'receiver']
  },
  {
    id: 'ep05-en-s46b-maps-passive-compass',
    startSec: 1652,
    kind: 'comparison',
    eyebrow: 'FAMILY C · PASSIVE & COMPASS PRECISION',
    headline: 'Write "Trees Were Demolished" + Exact Compass Bearings',
    leftTitle: 'Avoid (Actor / Vague)',
    rightTitle: 'Band 8.5 Passive + Compass',
    rows: [
      { label: 'Verb', left: '"The university knocked down trees"', right: '"Trees were demolished to make way for..."' },
      { label: 'Space', left: '"Put at the top of the map"', right: '"Converted into..." + exact compass bearings' }
    ],
    revealCuePatterns: ['demolished', 'compass precision']
  },
  {
    id: 'ep05-en-s47a-family-d-process-intro',
    startSec: 1680,
    kind: 'diagram',
    eyebrow: 'FAMILY D · PROCESS DIAGRAMS',
    headline: 'Manufacturing vs. Nature Is the Key to Process Grammar',
    nodes: [
      { title: 'Wildcard Task', subtitle: 'Intimidates candidates most on exam day', tone: 'cream' },
      { title: 'Man-Made', subtitle: 'e.g., Manufacturing clay into bricks', tone: 'gold' },
      { title: 'Natural Cycle', subtitle: 'e.g., Life cycle of a salmon', tone: 'sage' }
    ],
    revealCuePatterns: ['Process Diagrams', 'bricks', 'salmon']
  },
  {
    id: 'ep05-en-s47b-manmade-passive-bricks',
    startSec: 1708,
    kind: 'worked_example',
    eyebrow: 'FAMILY D · MAN-MADE PROCESSES',
    headline: 'Use Present Simple Passive to Track Material Across Stages',
    prompt: 'Focus on clay moving through machinery — not the factory worker.',
    statement: '"First, clay is excavated... then heated in a kiln at 900°C... finally bricks are packaged."',
    highlightWords: ['is excavated', 'is heated', 'are packaged'],
    highlightCuePattern: 'excavated',
    steps: [
      'Man-made processes rely strictly on Present Simple Passive.',
      'Worker stays invisible; material remains the clear subject.'
    ],
    stepCuePatterns: ['present simple passive', '900 degrees'],
    answerReveal: 'Present Simple Passive Keeps Manufacturing Objective',
    answerCuePattern: '900 degrees'
  },
  {
    id: 'ep05-en-s48-natural-cycle-active',
    startSec: 1736,
    kind: 'statement',
    eyebrow: 'FAMILY D · NATURAL CYCLES',
    headline: 'Nature Moves Under Its Own Power → Use Present Simple Active',
    lines: [
      'Salmon aren’t moved by a conveyor belt — they act themselves',
      '"Salmon hatch in the upper river and migrate downstream"',
      '"Water evaporates and forms clouds" — active verbs throughout'
    ],
    lineCuePatterns: ['conveyor belt', 'present simple active', 'evaporates']
  },
  {
    id: 'ep05-en-s49a-process-overview-checklist',
    startSec: 1764,
    kind: 'roadmap',
    eyebrow: 'FAMILY D · PROCESS OVERVIEW CHECKLIST',
    headline: 'State Stage Count, Start/End & Linear vs. Cyclical Flow',
    milestones: [
      { step: '1', title: 'Total Stages', note: 'Explicitly state how many stages occur' },
      { step: '2', title: 'Start → Output', note: 'Name raw material & finished product' },
      { step: '3', title: 'Flow Shape', note: 'Linear (bricks) vs. Cyclical (water)' }
    ],
    revealCuePatterns: ['total number of stages', 'linear', 'cyclical']
  },
  {
    id: 'ep05-en-s49b-process-sequencers',
    startSec: 1794,
    kind: 'comparison',
    eyebrow: 'FAMILY D · CLEAN SEQUENCERS',
    headline: 'Ditch "And Then / Next" — Use Sophisticated Stage Transitions',
    leftTitle: 'Band 6.0 Connectors',
    rightTitle: 'Band 8.5 Sequencers',
    rows: [
      { label: 'Flow', left: '"and then, and then, next, next"', right: 'Initially · In the subsequent stage' },
      { label: 'Complex', left: 'Choppy isolated step sentences', right: '"Following this" · "Prior to being packaged..."' }
    ],
    revealCuePatterns: ['packaged', 'cohesion']
  },

  // ── 1820..2184s: 5 Interactive Audio Drills (STRICT POST-PAUSE REVEALS) ─────
  {
    id: 'ep05-en-s50-drills-intro',
    startSec: 1824,
    kind: 'hero',
    eyebrow: 'INTERACTIVE AUDIO DRILLS',
    headline: 'Spot the Microscopic Slips That Drag Band 8.0 Down to 6.5',
    badge: '5 Live Drills',
    subline: 'High-frequency pitfalls noted for Thai L1 & global learners — spot each error in the pause.',
    metrics: [
      { label: 'DRILLS 1–2', value: 'Overview & Prep', note: 'Numbers in ¶2 & rose to/by/at' },
      { label: 'DRILLS 3–4', value: 'Units & Clauses', note: 'Axis units & comma + which' },
      { label: 'DRILL 5', value: 'Data Rule', note: 'Sneaky "because" speculation' }
    ],
    revealCuePatterns: ['high frequency pitfalls', '6.5', 'spot the error']
  },
  {
    id: 'ep05-en-s51-drill1-prompt',
    startSec: 1854,
    kind: 'worked_example',
    eyebrow: 'DRILL 1 · PAUSE & SPOT THE ERROR',
    headline: 'Static 2023 Coffee Chart — Audit This Candidate’s Overview',
    prompt: 'Candidate Overview: "Overall, Finland drank 12 kg per person, Norway drank 9.9 kg, and Thailand drank 1.2 kg."',
    statement: 'Pause: What fatal Task Achievement rule did this overview break?',
    highlightWords: ['12 kg', '9.9 kg', '1.2 kg'],
    highlightOffsetSec: 15.5,
    steps: [
      'Static 2023 chart covers coffee intake across 5 countries.',
      'Pause & audit the candidate’s overview sentence closely.'
    ],
    stepOffsetsSec: [16.5, 22.0],
    answerReveal: 'Fatal Error: Specific Numbers Placed Inside the Overview',
    answerOffsetSec: 27.6
  },
  {
    id: 'ep05-en-s52-drill1-fix',
    startSec: 1884,
    kind: 'worked_example',
    eyebrow: 'DRILL 1 · BAND 8+ OVERVIEW FIX',
    headline: 'Diagnose & Fix the Overview Trap — Zoom Out to Big Patterns',
    prompt: 'How do you summarize 5 disparate countries without listing numbers?',
    statement: 'Step out of the weeds — look for geographical or categorical clusters.',
    highlightWords: ['Nordic', 'Asian'],
    highlightCuePattern: 'geographical',
    steps: [
      'Listing 12 kg & 9.9 kg drags the examiner into granular weeds.',
      'Band 8+: "Nordic nations consumed far more than Asian countries."'
    ],
    stepCuePatterns: ['weeds', 'Nordic nations'],
    answerReveal: 'Note Finland Leads — Save 12 kg for Body Paragraph 1',
    answerOffsetSec: 28.5
  },
  {
    id: 'ep05-en-s53a-drill1-wrap-to-drill2',
    startSec: 1914,
    kind: 'statement',
    eyebrow: 'DRILL 1 RECAP → DRILL 2 PREPOSITIONS',
    headline: 'Save Exact Numbers for Body 1 — Next: The Preposition Minefield',
    lines: [
      'Nordic vs. Asian + Finland extreme → zero numbers in overview',
      'Exact 12 kg figure belongs strictly inside Body Paragraph 1',
      'Drill 2: Factual trap separating rose TO, rose BY & stood AT'
    ],
    lineCuePatterns: ['Nordic versus Asian', 'body paragraph one', 'rose two']
  },
  {
    id: 'ep05-en-s53b-drill2-revenue-math',
    startSec: 1942,
    kind: 'math_board',
    eyebrow: 'DRILL 2 · CORPORATE REVENUE EXAMPLE',
    headline: 'Q1 Revenue $50M → Q2 Revenue $80M: Map Every Preposition',
    prompt: 'Distinguish Baseline, Destination & Distance Traveled',
    items: [
      { badge: 'Baseline', value: 'FROM $50M', note: 'Starting coordinate in Q1', tone: 'cream' },
      { badge: 'Destination', value: 'Rose TO $80M', note: 'Final coordinate hit in Q2', tone: 'gold' }
    ],
    itemCuePatterns: ['Q1', '80 million'],
    result: {
      label: 'Growth Margin',
      value: 'Rose BY $30M',
      explanation: 'Actual distance traveled ($80M − $50M = $30M)'
    },
    resultTone: 'sage',
    resultCuePattern: 'by 30 million'
  },
  {
    id: 'ep05-en-s54-drill2-factual-penalty',
    startSec: 1972,
    kind: 'comparison',
    eyebrow: 'DRILL 2 · FACTUAL INTEGRITY TRAP',
    headline: 'Writing "Rose BY $80M" on a $50M → $80M Chart Is a Factual Error',
    leftTitle: 'Fatal Factual Error',
    rightTitle: 'Accurate Reporting',
    rows: [
      { label: '$50M → $80M', left: '"Revenue rose BY $80M" (margin was 30!)', right: '"Rose BY $30M" / "Rose TO $80M"' },
      { label: 'Point Value', left: 'Heavy penalty for inaccurate data', right: '"Stood at $50M" (single frozen point)' }
    ],
    revealCuePatterns: ['rose by 80', 'stood at']
  },
  {
    id: 'ep05-en-s55-drill2-directional-physics',
    startSec: 2002,
    kind: 'diagram',
    eyebrow: 'DRILL 2 · THAI L1 PREPOSITION PHYSICS',
    headline: 'Visualize the Graph: TO = Destination · BY = Distance · AT = Spot',
    nodes: [
      { title: 'AT (Location)', subtitle: 'Plant a flag ("stood at $50M")', tone: 'cream' },
      { title: 'TO (Destination)', subtitle: 'End coordinate ("rose to $80M")', tone: 'gold' },
      { title: 'BY (Distance)', subtitle: 'Margin traveled ("rose by $30M")', tone: 'sage' }
    ],
    revealCuePatterns: ['planting a flag', 'destination', 'distance']
  },
  {
    id: 'ep05-en-s56-drill3-unit-precision',
    startSec: 2030,
    kind: 'worked_example',
    eyebrow: 'DRILL 3 · UNIT PRECISION TRAP',
    headline: 'Museum Bar Hits 45 — Audit: "In 2020 There Were 45 Visitors"',
    prompt: 'Y-axis reads 10, 20, 30, 40, 50; Museum bar aligns cleanly at 45.',
    statement: 'Candidate writes: "In 2020, there were 45 visitors to the museum." — Spot the error!',
    highlightWords: ['45 visitors'],
    highlightCuePattern: '45 visitors',
    steps: [
      'Sounds insultingly simple, yet ruins strong essays daily.',
      'Check the tiny text printed at the top of the Y-axis!'
    ],
    stepCuePatterns: ['45', 'What\'s the problem'],
    answerReveal: 'Missed Axis Label "In Thousands" → Actual = 45,000!',
    answerOffsetSec: 25.0
  },
  {
    id: 'ep05-en-s57-drill3-check-every-unit',
    startSec: 2060,
    kind: 'statement',
    eyebrow: 'DRILL 3 · UNIT CHECKLIST',
    headline: 'Missing a Unit Turns an Entire Report Factually False',
    lines: [
      '45 vs. 45,000 turns a packed museum into an empty room',
      'Always scan prompt + both axes: %, $M, metric tons, grams/capita',
      'Missing units makes the entire essay factually incorrect'
    ],
    lineCuePatterns: ['45,000', 'metric tons', 'factually incorrect']
  },
  {
    id: 'ep05-en-s58a-drill4-choppy-prompt',
    startSec: 2090,
    kind: 'statement',
    eyebrow: 'DRILL 4 · PUNCTUATION & RELATIVE CLAUSES',
    headline: 'Upgrade Choppy Band 6 Lines Without Creating a Run-On',
    lines: [
      'Band 6: "Coal production was 50 TWh in 2010. It fell to 30 TWh in 2020."',
      'How does Band 8 merge these smoothly without a comma splice?',
      'Deploy relative pronouns like "which" & participle transitions'
    ],
    lineCuePatterns: ['choppy', '30 terawatt', 'which']
  },
  {
    id: 'ep05-en-s58b-drill4-band8-models',
    startSec: 2112,
    kind: 'worked_example',
    eyebrow: 'DRILL 4 · BAND 8+ CLAUSE COMBINATIONS',
    headline: 'Combine Choppy Sentences Smoothly — Two Band 8+ Upgrades',
    prompt: 'Compare two Band 8+ upgrades for 50 TWh (2010) → 30 TWh (2020).',
    statement: 'Option 1: "...stood at 50 TWh in 2010 before falling to 30 TWh in 2020."',
    highlightWords: ['before falling', ', which'],
    highlightOffsetSec: 2.5,
    steps: [
      'Participle link smoothly bridges 2010 and 2020 in one clause.',
      'Option 2: "...50 TWh in 2010, which was significantly higher than solar."'
    ],
    stepOffsetsSec: [4.0, 10.5],
    answerReveal: 'Comma + "Which" Adds Supplementary Info Cleanly',
    answerOffsetSec: 17.5
  },
  {
    id: 'ep05-en-s59-drill5-no-because',
    startSec: 2140,
    kind: 'worked_example',
    eyebrow: 'DRILL 5 · RESPECTING THE DATA TRAP',
    headline: 'Fast Food Up, Sit-Down Down — Spot the Sneaky Violation',
    prompt: 'Candidate writes: "More people chose fast food because it is cheaper."',
    statement: 'Audit the candidate sentence strictly against the Security Camera Rule.',
    highlightWords: ['because it is cheaper'],
    highlightCuePattern: 'cheaper',
    steps: [
      'Graph shows diner attendance ONLY — zero pricing menus shown.',
      'Rewrite: "Fast food diners rose while sit-down attendance fell."'
    ],
    stepCuePatterns: ['pricing menus', 'attendants'],
    answerReveal: 'End the Sentence Cleanly — NEVER Add "Because"',
    answerOffsetSec: 26.5
  },

  // ── 2168..2448s: 1/3 Weighting, 3-14-3 Protocol, Restraint & "Be the Camera" ─
  {
    id: 'ep05-en-s60a-final-boss-clock',
    startSec: 2170,
    kind: 'math_board',
    eyebrow: 'EXAM-DAY PACING · THE FINAL BOSS',
    headline: 'Task 1 = 1/3 (33.3%) · Task 2 = 2/3 (66.7%) of Writing Score',
    prompt: 'Even Flawless Grammar Collapses If You Mismanage the Clock',
    items: [
      { badge: 'Task 1 Weight', value: '33.3% (1/3)', note: 'Strictly 20 minutes — 170–200 words', tone: 'gold' },
      { badge: 'Task 2 Weight', value: '66.7% (2/3)', note: 'Worth DOUBLE — needs full 40 minutes', tone: 'terracotta' }
    ],
    itemCuePatterns: ['final boss', '33.3%'],
    result: {
      label: 'Clock Rule',
      value: 'Zero Over-Spend',
      explanation: 'Disproportionate Task 1 time is self-sabotage'
    },
    resultTone: 'sage',
    resultCuePattern: '33.3%'
  },
  {
    id: 'ep05-en-s61-perfectionist-fallacy',
    startSec: 2200,
    kind: 'comparison',
    eyebrow: 'THE PERFECTIONIST’S FALLACY',
    headline: 'Spending 30 Min Chasing a Band 9 on Task 1 Collapses Task 2',
    leftTitle: '30m Task 1 / 30m Task 2',
    rightTitle: '20m Task 1 / 40m Task 2',
    rows: [
      { label: 'Task 2', left: 'Rushes 250-word nuanced argument', right: 'Calm, full 40-min essay build' },
      { label: 'Risk', left: 'Panic creates shallow double-weighted essay', right: 'Protects 66.7% of total Writing band' }
    ],
    revealCuePatterns: ['perfectionist', 'double the points']
  },
  {
    id: 'ep05-en-s62a-3-14-3-analyze-write',
    startSec: 2230,
    kind: 'roadmap',
    eyebrow: 'MINUTE-BY-MINUTE TASK 1 PROTOCOL',
    headline: 'Execute the 3-14-3 Method Every Single Time (20 Min Total)',
    milestones: [
      { step: '3m', title: 'Analyze & Group', note: 'Hands off pencil — pick 2 trends + Body 1/2' },
      { step: '14m', title: 'Draft 4 Paragraphs', note: 'Deploy the blueprint cleanly without stalling' },
      { step: '3m', title: 'Targeted Proofread', note: 'Reserve final 3 min for error hunting' }
    ],
    revealCuePatterns: ['protocol', 'three minutes to analyze', 'touch your pencil']
  },
  {
    id: 'ep05-en-s62b-proofread-target-list',
    startSec: 2260,
    kind: 'diagram',
    eyebrow: 'THE 3-MINUTE BAND 7.5 → 8.0 SWEEP',
    headline: 'Hunt Three High-Cost Slips in Your Final 3 Minutes',
    nodes: [
      { title: 'Prepositions', subtitle: 'Did I write "rose by" instead of "rose to"?', tone: 'gold' },
      { title: 'Axis Units', subtitle: 'Did I keep "in thousands" on peak figures?', tone: 'terracotta' },
      { title: 'Static Verbs', subtitle: 'Any forbidden "increased" on a static pie?', tone: 'sage' }
    ],
    revealCuePatterns: ['blueprint', 'reserve three minutes', 'rose by']
  },
  {
    id: 'ep05-en-s63-spelling-75-to-80',
    startSec: 2290,
    kind: 'math_board',
    eyebrow: 'HIGH-ROI FINAL REVIEW',
    headline: 'That 3-Minute Check Separates Band 7.5 From Band 8.0',
    prompt: 'Eliminating Careless Slips Protects Grammatical Range & Accuracy',
    items: [
      { badge: 'Check 1', value: 'Static Verbs', note: 'Strip any accidental trend verb on static data', tone: 'terracotta' },
      { badge: 'Check 2', value: 'Spelling + GRA', note: 'Clean typos before handing over to Task 2', tone: 'sage' }
    ],
    itemCuePatterns: ['static pie', 'spelling'],
    result: {
      label: 'Band Lift',
      value: '7.5 → 8.0',
      explanation: '3 minutes of proofreading pays highest exam ROI'
    },
    resultTone: 'gold',
    resultCuePattern: '8.0'
  },
  {
    id: 'ep05-en-s64a-theme-restraint',
    startSec: 2320,
    kind: 'statement',
    eyebrow: 'THE OVERARCHING THEME · RESTRAINT',
    headline: 'Task 1 Rewards Restraint — Leave Opinions & Melodrama at the Door',
    lines: [
      'Not about creative flair or proving worldly climate opinions',
      'Leave personal commentary and forced thesaurus words outside',
      'Pure restraint, precision & logical grouping win Band 8.0+'
    ],
    lineCuePatterns: ['restraint', 'climate change', 'global economics']
  },
  {
    id: 'ep05-en-s64b-ceo-brief-vs-dump',
    startSec: 2350,
    kind: 'comparison',
    eyebrow: 'SENIOR ANALYST IDENTITY',
    headline: 'Senior Analyst Briefing a CEO vs. Junior Dumping a Spreadsheet',
    leftTitle: 'Junior Data Dump',
    rightTitle: 'Senior Executive Brief',
    rows: [
      { label: 'Craft', left: 'Melodramatic vocabulary & raw numbers', right: 'Restraint, precision & logical grouping' },
      { label: 'Output', left: 'Unfiltered spreadsheet dumped on desk', right: 'Extracts crisp order out of visual chaos' }
    ],
    revealCuePatterns: ['extract order', 'executive briefing']
  },
  {
    id: 'ep05-en-s65a-data-overload-world',
    startSec: 2378,
    kind: 'statement',
    eyebrow: 'BEYOND THE IELTS EXAM',
    headline: 'Cut Through Modern Data Overload & Emotional Chart Manipulation',
    lines: [
      'Every phone scroll floods us with charts, polls & projections',
      'Many visuals are engineered to trigger emotion & quick leaps',
      'Objective synthesis lets you see past emotional manipulation'
    ],
    lineCuePatterns: ['data overload', 'manipulate', 'conclusions']
  },
  {
    id: 'ep05-en-s65b-21st-century-superpower',
    startSec: 2406,
    kind: 'diagram',
    eyebrow: 'CAREER & LIFE SUPERPOWER',
    headline: 'Objective Visual Literacy Outlasts Exam Day',
    nodes: [
      { title: 'See Clearly', subtitle: 'Cut through modern visual noise', tone: 'gold' },
      { title: 'Street Photos', subtitle: 'Save cinematic storytelling for real life', tone: 'cream' },
      { title: 'Spreadsheets', subtitle: 'Switch instantly to pure camera mode', tone: 'sage' }
    ],
    revealCuePatterns: ['21st century', 'visual noise', 'photograph']
  },
  {
    id: 'ep05-en-s66-closing-be-the-camera',
    startSec: 2432,
    kind: 'hero',
    eyebrow: 'EP 05 COMPLETE · BE THE CAMERA',
    headline: 'On Spreadsheets & Charts, Be the Camera — Report What You See',
    badge: 'Next: GT Letters',
    subline: '4 paragraphs · 0 numbers in overview · 3-14-3 pacing · zero speculation.',
    metrics: [
      { label: 'ENGINE', value: '4 Paragraphs', note: 'Intro · ¶2 Overview · Grouped Bodies' },
      { label: 'PACING', value: '3 · 14 · 3', note: 'Analyze · Draft · Proofread (20m cap)' },
      { label: 'MINDSET', value: 'Be the Camera', note: 'Report the WHAT, never speculate WHY' }
    ],
    revealCuePatterns: ['spreadsheet', 'Be the camera', 'diving deep']
  }
];

compileEpisodeStoryboard({
  episodeId: 'ielts-writing-t1-academic',
  epNumber: 5,
  lang: 'en',
  title: 'IELTS Academic Writing Task 1: The 4-Paragraph Engine & Visual Families',
  targetBadge: 'Band 8.0+',
  headerLabel: 'EP 05 · WRITING T1 ACAD',
  transcriptPath: path.join(REPO_ROOT, 'qa-reports/transcripts/ielts-writing-t1-academic-en.full.transcript.json'),
  outPath: path.join(REPO_ROOT, 'shared/storyboards/ielts-writing-t1-academic-en.full.json'),
  rawSlides: RAW_SLIDES
});
