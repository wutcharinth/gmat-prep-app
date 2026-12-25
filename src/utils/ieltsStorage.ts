import type { IeltsUserState } from '../types/ielts';

const IELTS_STORAGE_KEY = 'elofocus_ielts_state_v1';

export function getDefaultIeltsState(): IeltsUserState {
  return {
    track: 'ACADEMIC',
    targetBand: 8.0,
    weeklyDaysGoal: 4,
    completedLessons: [],
    attempts: [],
    writingDrafts: {},
    speakingSessions: [],
    officialScores: [],
    activeDays: []
  };
}

export function loadIeltsState(): IeltsUserState {
  try {
    const raw = localStorage.getItem(IELTS_STORAGE_KEY);
    if (!raw) return getDefaultIeltsState();
    const parsed = JSON.parse(raw) as Partial<IeltsUserState>;
    const base = getDefaultIeltsState();
    return {
      ...base,
      ...parsed,
      track: parsed.track === 'GENERAL_TRAINING' ? 'GENERAL_TRAINING' : 'ACADEMIC',
      targetBand:
        typeof parsed.targetBand === 'number' && parsed.targetBand >= 5 && parsed.targetBand <= 9
          ? Math.round(parsed.targetBand * 2) / 2
          : base.targetBand,
      completedLessons: Array.isArray(parsed.completedLessons)
        ? parsed.completedLessons.filter((id) => typeof id === 'string' && id.startsWith('ielts-'))
        : [],
      attempts: Array.isArray(parsed.attempts) ? parsed.attempts : [],
      writingDrafts: parsed.writingDrafts && typeof parsed.writingDrafts === 'object' ? parsed.writingDrafts : {},
      speakingSessions: Array.isArray(parsed.speakingSessions) ? parsed.speakingSessions : [],
      officialScores: Array.isArray(parsed.officialScores) ? parsed.officialScores : [],
      activeDays: Array.isArray(parsed.activeDays) ? parsed.activeDays : []
    };
  } catch {
    return getDefaultIeltsState();
  }
}

export function saveIeltsState(state: IeltsUserState): void {
  try {
    localStorage.setItem(IELTS_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

export function computeIeltsXP(state: IeltsUserState): number {
  const lessonXP = state.completedLessons.length * 40;
  const uniqueCorrect = new Set(state.attempts.filter((a) => a.isCorrect).map((a) => a.itemId)).size;
  const practiceXP = uniqueCorrect * 15;
  const writingXP = Object.values(state.writingDrafts).filter((d) => d.text.trim().split(/\s+/).length >= 80).length * 30;
  const speakingXP = state.speakingSessions.length * 25;
  return lessonXP + practiceXP + writingXP + speakingXP;
}

export function computeIeltsWeekDays(state: IeltsUserState, todayIso: string): { count: number; goal: number } {
  const now = new Date(`${todayIso}T00:00:00`);
  const dayOfWeek = (now.getDay() + 6) % 7; // Monday = 0
  const monday = new Date(now);
  monday.setDate(now.getDate() - dayOfWeek);
  const mondayIso = monday.toISOString().slice(0, 10);
  const count = new Set(state.activeDays.filter((d) => d >= mondayIso && d <= todayIso)).size;
  return { count, goal: state.weeklyDaysGoal || 4 };
}

export function touchIeltsActiveDay(state: IeltsUserState, todayIso: string): IeltsUserState {
  if (state.activeDays.includes(todayIso)) return state;
  return { ...state, activeDays: [...state.activeDays.slice(-60), todayIso] };
}
