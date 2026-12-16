export type SectionId = 'QR' | 'VR' | 'DI';

export type QuestionFormat =
  | 'PS'   // Problem Solving (QR)
  | 'CR'   // Critical Reasoning (VR)
  | 'RC'   // Reading Comprehension (VR)
  | 'DS'   // Data Sufficiency (DI)
  | 'MSR'  // Multi-Source Reasoning (DI)
  | 'TA'   // Table Analysis (DI)
  | 'GI'   // Graphics Interpretation (DI)
  | 'TPA'; // Two-Part Analysis (DI)

export type DifficultyBand = '505-555' | '555-605' | '605-655' | '655-705+';

export type LanguageMode = 'TH_ASSIST' | 'EN_HINT' | 'EN_EXAM';

export type StudyTrack = 'FAST_TRACK' | 'DEEP_MASTERY';

export type NavTab = 'home' | 'learn' | 'practice' | 'mocks' | 'tutor' | 'community';

export type ErrorRootCause =
  | 'CONCEPT_GAP'
  | 'CARELESS'
  | 'TIME_PRESSURE'
  | 'TRAP_CHOICE'
  | 'ENGLISH_NUANCE';

export interface BilingualText {
  en: string;
  th: string;
}

export interface SolutionStep {
  title: BilingualText;
  body: BilingualText;
}

export interface MSRTab {
  title: string;
  content: string;
}

export interface TableData {
  headers: string[];
  rows: (string | number)[][];
}

export interface GIDropdown {
  id: string;
  promptBefore: string;
  options: string[];
  correctIndex: number;
  promptAfter?: string;
}

export interface TPAData {
  col1Header: string;
  col2Header: string;
  rows: string[];
  correctCol1Index: number;
  correctCol2Index: number;
}

export interface Question {
  id: string;
  section: SectionId;
  format: QuestionFormat;
  subtopicId: string;
  subtopicName: string;
  difficultyBand: DifficultyBand;
  difficultyRating: number; // 505 to 755
  isParametric?: boolean;
  passage?: string; // For RC
  msrTabs?: MSRTab[]; // For MSR
  tableData?: TableData; // For TA
  chartSummary?: {
    title: string;
    bars: { label: string; value: number; unit?: string }[];
    note?: string;
  }; // For GI visual chart
  giDropdowns?: GIDropdown[]; // For GI
  tpaData?: TPAData; // For TPA
  statements?: [string, string]; // For DS (1) and (2)
  stem: string;
  stemThHint?: string;
  choices?: string[]; // For PS, CR, RC, DS, MSR, TA (Yes/No or 5 choices)
  correctIndex?: number; // For standard choice formats
  explanationFormal: BilingualText;
  explanationShortcut: BilingualText;
  steps: SolutionStep[];
  trapNote: BilingualText;
  targetTimeSec: number;
}

export interface LessonDeepDive {
  heading: BilingualText;
  body: BilingualText;
  keyTakeaway: BilingualText;
  miniExample?: string;
}

export interface LessonQuickCheck {
  prompt: string;
  promptTh: string;
  options: string[];
  correctIndex: number;
  explanation: BilingualText;
}

export interface StepWorkedExample {
  level: string;
  trickTag: string;
  formalTimeSec: number;
  shortcutTimeSec: number;
  problem: string;
  problemTh: string;
  trickSteps: {
    label: BilingualText;
    visual: string;
    detail: BilingualText;
  }[];
  formal: BilingualText;
  shortcut: BilingualText;
  trapWarning: BilingualText;
}

export interface Lesson {
  id: string;
  section: SectionId;
  title: BilingualText;
  track: 'BOTH' | 'DEEP_ONLY';
  estMinutes: number;
  summary: BilingualText;
  intuition?: BilingualText;
  keyRules: BilingualText[];
  formulas?: string[];
  deepDiveSections?: LessonDeepDive[];
  comparisonTable?: {
    headers: string[];
    rows: string[][];
  };
  thaiTrapCallout: BilingualText;
  workedExample: {
    problem: string;
    formal: BilingualText;
    shortcut: BilingualText;
  };
  extraWorkedExamples?: StepWorkedExample[];
  quickCheck?: LessonQuickCheck[];
  audioScript: BilingualText;
}

export interface AttemptRecord {
  archived?: boolean;
  id: string;
  questionId: string;
  usedHint?: boolean;
  answerText?: string;
  contentKey?: string;
  xp?: number;
  reviewQuestion?: Question; // Generated values cannot be reconstructed from the ID alone.
  section: SectionId;
  format: QuestionFormat;
  subtopicId: string;
  difficultyBand: DifficultyBand;
  difficultyRating: number;
  isCorrect: boolean;
  timeSec: number;
  timestamp: number;
  bookmarked?: boolean;
  rootCause?: ErrorRootCause;
  userNotes?: string;
}

export interface Flashcard {
  id: string;
  section: SectionId;
  tag: string;
  front: BilingualText;
  back: BilingualText;
  shortcut: BilingualText;
}

export interface SM2State {
  cardId: string;
  intervalDays: number;
  repetition: number;
  easeFactor: number;
  nextReviewTs: number;
}

export interface MockExamResult {
  xp?: number;
  id: string;
  mockNumber: number; // 1-6
  dateTs: number;
  sectionOrder: SectionId[];
  qrScore: number; // 60-90
  vrScore: number; // 60-90
  diScore: number; // 60-90
  totalScore: number; // 205-805
  percentile: number;
  editsUsed: Record<SectionId, number>;
  totalTimeSec: number;
  questionCount: number;
  correctCount: number;
}

export interface OfficialMockEntry {
  id: string;
  reportedTotal?: boolean;
  examNumber: number; // 1-6 on mba.com
  date: string;
  qrScore: number;
  vrScore: number;
  diScore: number;
  totalScore: number;
  notes: string;
}

export interface TutorMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  imageName?: string;
  pdfName?: string;
  timestamp: number;
  audioText?: string;
}

export interface MissionResult {
  weeklyCheck?: boolean;
  section: SectionId;
  day: string;
  recall: boolean;
  correct: number;
  count: number;
  xp: number;
  weeklyWin?: boolean;
}

export interface Mission {
  weeklyCheck?: boolean;
  section: SectionId;
  minutes: 5 | 10 | 20;
  recall: boolean;
  sequence: number;
  index: number; // -1 for the example, then question index, then reflection
  hinted?: boolean;
  selected?: number;
  answers: { choice: number; correct: boolean; xp: number }[];
}

export interface UserState {
  weeklyDays?: number;
  mission?: Mission;
  missionHistory?: MissionResult[];
  targetScore: number; // default 705
  studyTrack: StudyTrack;
  languageMode: LanguageMode;
  darkMode: boolean;
  weeklyHoursGoal: number;
  studyMinutesLogged: number;
  streakDays: number;
  lastActiveDate: string;
  completedLessons: string[];
  bookmarkedQuestions: string[];
  attempts: AttemptRecord[];
  sm2States: Record<string, SM2State>;
  mockResults: MockExamResult[];
  officialMocks: OfficialMockEntry[];
  tutorHistory: TutorMessage[];
  syncCode: string;
  lastSyncedAt?: number;
  hasCompletedOnboarding?: boolean;
}
