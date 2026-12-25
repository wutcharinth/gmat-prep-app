import type { BilingualText } from './gmat';

export type ExamId = 'gmat' | 'ielts';

export type IeltsTrack = 'ACADEMIC' | 'GENERAL_TRAINING';

export type IeltsSkill = 'LISTENING' | 'READING' | 'WRITING' | 'SPEAKING';

export type IeltsNavTab = 'home' | 'learn' | 'practice' | 'audio' | 'guide';

export type IeltsTrackScope = 'SHARED' | 'ACADEMIC_ONLY' | 'GT_ONLY';

export interface IeltsComparisonRow {
  label: BilingualText;
  band6: BilingualText;
  band8: BilingualText;
  why: BilingualText;
}

export interface IeltsWorkedStep {
  title: BilingualText;
  detail: BilingualText;
  cue?: string;
}

export interface IeltsWorkedExample {
  id: string;
  tag: string;
  trackScope: IeltsTrackScope;
  prompt: BilingualText;
  context?: string;
  steps: IeltsWorkedStep[];
  answer: BilingualText;
  commonTrap: BilingualText;
}

export interface IeltsQuickCheckItem {
  id: string;
  prompt: BilingualText;
  options: string[];
  correctIndex: number;
  explanation: BilingualText;
  trapNote: BilingualText;
}

export interface IeltsLesson {
  id: string; // strictly prefixed with 'ielts-'
  epNumber: string; // 'EP 01' .. 'EP 10'
  skill: IeltsSkill;
  trackScope: IeltsTrackScope;
  estMinutes: number;
  title: BilingualText;
  summary: BilingualText;
  mentalModel: BilingualText;
  rubricFocus: BilingualText[];
  coreRules: BilingualText[];
  makeovers: IeltsComparisonRow[];
  thaiL1Traps: BilingualText[];
  workedExamples: IeltsWorkedExample[];
  quickCheck: IeltsQuickCheckItem[];
  examDayChecklist: BilingualText[];
}

export interface IeltsListeningDrill {
  id: string;
  part: 1 | 2 | 3 | 4;
  title: BilingualText;
  timeLimitSec: number;
  wordLimitNote: BilingualText;
  transcriptCues: { speaker: string; line: string; highlight?: boolean }[];
  question: BilingualText;
  type: 'FILL' | 'MCQ';
  acceptedAnswers?: string[];
  options?: string[];
  correctIndex?: number;
  steps: BilingualText[];
  answerLabel: string;
  commonTrap: BilingualText;
}

export interface IeltsReadingQuestion {
  id: string;
  type: 'TFNG' | 'YNNG' | 'HEADING' | 'SUMMARY';
  statement: string;
  options: string[];
  correctIndex: number;
  evidenceSentenceIndex: number;
  steps: BilingualText[];
  commonTrap: BilingualText;
}

export interface IeltsReadingDrill {
  id: string;
  track: IeltsTrack;
  title: BilingualText;
  timeLimitSec: number;
  passageSentences: string[];
  questions: IeltsReadingQuestion[];
}

export interface IeltsWritingRubricCheck {
  id: string;
  criterion: 'TA/TR' | 'CC' | 'LR' | 'GRA';
  label: BilingualText;
}

export interface IeltsWritingPrompt {
  id: string;
  task: 'TASK_1_ACADEMIC' | 'TASK_1_GT' | 'TASK_2';
  trackScope: IeltsTrackScope;
  title: BilingualText;
  timeLimitMin: 20 | 40;
  minWords: 150 | 250;
  promptText: string;
  bullets?: string[];
  chartData?: {
    caption: string;
    headers: string[];
    rows: string[][];
  };
  planSteps: BilingualText[];
  band6Sample: string;
  band6Issues: BilingualText;
  band8Model: string;
  band8Strengths: BilingualText;
  rubricChecks: IeltsWritingRubricCheck[];
}

export interface IeltsSpeakingPrompt {
  id: string;
  part: 1 | 2 | 3;
  title: BilingualText;
  prepSec: number;
  speakSec: number;
  promptText: string;
  bullets?: string[];
  frameworkSteps: BilingualText[];
  band6Sample: string;
  band8Model: string;
  pronunciationFocus: BilingualText;
  selfChecks: BilingualText[];
}

export interface IeltsAttemptRecord {
  id: string;
  skill: IeltsSkill;
  track: IeltsTrack;
  itemId: string;
  isCorrect: boolean;
  timeSec: number;
  timestamp: number;
}

export interface IeltsWritingDraft {
  text: string;
  checkedRubric: string[];
  updatedAt: number;
}

export interface IeltsSpeakingSession {
  id: string;
  promptId: string;
  part: 1 | 2 | 3;
  durationSec: number;
  checkedCount: number;
  timestamp: number;
}

export interface IeltsOfficialScoreEntry {
  id: string;
  date: string;
  track: IeltsTrack;
  listening: number;
  reading: number;
  writing: number;
  speaking: number;
  overall: number;
  notes: string;
}

export interface IeltsUserState {
  track: IeltsTrack;
  targetBand: number; // 6.0 - 9.0 in 0.5 steps
  weeklyDaysGoal: number;
  completedLessons: string[]; // strictly 'ielts-*'
  attempts: IeltsAttemptRecord[];
  writingDrafts: Record<string, IeltsWritingDraft>;
  speakingSessions: IeltsSpeakingSession[];
  officialScores: IeltsOfficialScoreEntry[];
  activeDays: string[]; // YYYY-MM-DD local dates
}
