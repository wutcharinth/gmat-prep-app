import type { AttemptRecord, Mission, MissionResult, UserState } from '../types/gmat';
import { exercise, skills } from '../data/missions.ts';

export const sections = ['QR', 'VR', 'DI'] as const;
export const sessionSize = { 5: 1, 10: 3, 20: 6 };
export const levelSize = 150;

// Use calendar days in the learner's timezone, including across DST changes.
export function localDay(date = new Date()) {
  return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-');
}

export function offsetDay(day: string, offset: number) {
  const d = new Date(day + 'T12:00:00');
  d.setDate(d.getDate() + offset);
  return localDay(d);
}

export function weekProgress(state: UserState, today: string) {
  const monday = offsetDay(today, -(new Date(today + 'T12:00:00').getDay() + 6) % 7);
  const history = state.missionHistory ?? [];
  const days = Array.from({ length: 7 }, (_, i) => {
    const day = offsetDay(monday, i);
    return { day, done: history.some(m => m.day === day) };
  });
  return { days, count: days.filter(d => d.done).length, goal: state.weeklyDays ?? 4 };
}

export function reviewDate(result: MissionResult) {
  return offsetDay(result.day, result.recall && result.xp === 20 ? 7 : 1);
}

export function recommend(state: UserState, today: string) {
  const history = state.missionHistory ?? [];
  const rankings = sections.map(section => {
    const last = history.find(m => m.section === section);
    const recent = state.attempts.filter(a => a.section === section).slice(0, 5);
    const misses = recent.filter(a => !a.isCorrect || a.usedHint);
    // Extra drills between reviews must not reset the seven-day interval.
    const review = history.find(m => m.section === section && m.recall);
    const due = last && reviewDate(review ?? last);
    return {
      section, due, weeklyCheck: review?.xp === 20, recent, misses, last,
      priority: misses.filter(a => a.subtopicId === skills[section].id).length * 2 + misses.length,
    };
  });
  const due = rankings.filter(s => s.due && s.due <= today).sort((a,b) => a.due!.localeCompare(b.due!));
  const next = rankings.filter(s => s.last?.day !== today).sort((a,b) =>
    Number(!!a.last) - Number(!!b.last) || b.priority - a.priority || (a.last?.day ?? '').localeCompare(b.last?.day ?? ''));
  return { due, next: next[0], rankings, completed: history.find(m => !m.recall && m.day === today) };
}

export function totalXP(state: UserState) {
  // Existing learners retain credit for pre-mission activity.
  return state.completedLessons.length * 40 + Object.keys(state.sm2States).length * 15
    + state.attempts.reduce((sum, a) => sum + (a.xp ?? (a.isCorrect ? 25 : 5)), 0)
    + (state.missionHistory ?? []).filter(m => !m.recall).length * 5
    + state.mockResults.reduce((sum, m) => sum + (m.xp ?? 120), 0);
}

export function recordAnswer(state: UserState, attempt: AttemptRecord, reward = 10) {
  const repeated = state.attempts.some(a => a.questionId === attempt.questionId ||
    (attempt.contentKey && a.contentKey === attempt.contentKey));
  const xp = !repeated && !attempt.usedHint && attempt.isCorrect ? reward : 0;
  return {
    ...state, attempts: [{ ...attempt, xp }, ...state.attempts],
    studyMinutesLogged: state.studyMinutesLogged + Math.max(1, Math.round(attempt.timeSec / 60)),
  };
}

export type MissionAction =
  | { type: 'mixed'; day: string; section: typeof sections[number]; choice: number; seconds: number }
  | { type: 'start'; minutes: Mission['minutes'] }
  | { type: 'pick'; choice: number }
  | { type: 'hint' | 'next' | 'finish' }
  | { type: 'submit'; seconds: number };

export function missionCount(m: Mission) {
  return m.recall ? 1 : sessionSize[m.minutes];
}

function complete(state: UserState, m: Mission, today: string): UserState {
  const result: MissionResult = {
    weeklyCheck: m.weeklyCheck, section: m.section, day: today, recall: m.recall, count: m.answers.length,
    correct: m.answers.filter(a => a.correct).length,
    xp: m.answers.reduce((sum, a) => sum + a.xp, m.recall ? 0 : 5),
  };
  const updated = { ...state, mission: undefined, missionHistory: [result, ...(state.missionHistory ?? [])] };
  const week = weekProgress(updated, today);
  result.weeklyWin = week.count >= week.goal;
  return updated;
}

export function updateMission(state: UserState, action: MissionAction, now: number): UserState {
  const today = localDay(new Date(now));
  const m = state.mission;
  if (action.type === 'mixed') {
    const { section, question } = mixedSet(state, today);
    if (m || action.day !== today || !question || action.section !== section || !Number.isInteger(action.choice) || !question.choices[action.choice]) return state;
    return recordAnswer(state, {
      id: 'mixed-' + today + '-' + section, questionId: question.id, contentKey: question.prompt,
      section, subtopicId: skills[section].id, isCorrect: question.answer === action.choice,
      answerText: question.choices[action.choice], timeSec: action.seconds, timestamp: now,
      format: section === 'QR' ? 'PS' : section === 'VR' ? 'CR' : 'DS',
      difficultyBand: '555-605', difficultyRating: 580,
    });
  }
  if (action.type === 'start') {
    if (m) return state;
    const { due, next, completed } = recommend(state, today);
    const recall = !!due.length;
    if (!recall && (!next || completed)) return state;
    const section = (due[0] ?? next).section;
    const sequence = (recall ? 0 : mixedCount(state, section)) + (state.missionHistory ?? []).filter(r => r.section === section && r.recall === recall)
      .reduce((sum, r) => sum + r.count, 0);
    return { ...state, mission: { section, weeklyCheck: !!due[0]?.weeklyCheck, minutes: action.minutes, recall, sequence, index: recall ? 0 : -1, answers: [] } };
  }
  if (!m) return state;
  const answered = m.answers[m.index];
  const reflecting = m.index === missionCount(m);
  if (action.type === 'next' && (m.index < 0 || answered)) {
    if (m.recall) return complete(state, m, today);
    return { ...state, mission: { ...m, index: m.index + 1, hinted: false, selected: undefined } };
  }
  if (m.index < 0 || answered) return state;
  if (action.type === 'pick') return { ...state, mission: { ...m, selected: action.choice } };
  if (reflecting) {
    return action.type === 'finish' && m.selected === skills[m.section].answer ? complete(state, m, today) : state;
  }
  if (action.type === 'hint') return { ...state, mission: { ...m, hinted: true } };
  if (action.type !== 'submit' || m.selected == null) return state;

  const skill = skills[m.section];
  const q = exercise(m.section, m.sequence + m.index, m.recall);
  const correct = q.answer === m.selected;
  const updated = recordAnswer(state, {
    id: q.id + '-' + now, questionId: q.id, contentKey: q.prompt,
    section: m.section, subtopicId: skill.id, isCorrect: correct,
    usedHint: m.hinted, answerText: q.choices[m.selected], timeSec: action.seconds, timestamp: now,
    format: m.section === 'QR' ? 'PS' : m.section === 'VR' ? 'CR' : 'DS',
    difficultyBand: '555-605', difficultyRating: 580,
  }, m.recall ? 20 : 10);
  return { ...updated, mission: { ...m, answers: [...m.answers, { choice: m.selected, correct, xp: updated.attempts[0].xp ?? 0 }] } };
}

function mixedCount(state: UserState, section: typeof sections[number]) {
  return state.attempts.filter(a => a.id.startsWith('mixed-') && a.section === section).length;
}

// Mixed drills share the practice sequence, leaving recall questions unseen.
export function mixedSet(state: UserState, today: string) {
  const answers = state.attempts.filter(a => a.id.startsWith('mixed-' + today + '-')).reverse();
  const section = sections[answers.length] ?? 'QR';
  const sequence = mixedCount(state, section) + (state.missionHistory ?? [])
    .filter(m => !m.recall && m.section === section).reduce((n,m) => n + m.count, 0);
  return { answers, section, question: answers.length < 3 ? exercise(section, sequence, false) : null };
}
