import type { UserState } from '../types/gmat';

const STORAGE_KEY = 'gmat_focus_705_state_v1';

function todayISO(): string {
  return new Date().toISOString().slice(0, 10);
}

function generateSyncCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = 'GMAT-';
  for (let i = 0; i < 6; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

export function getDefaultUserState(): UserState {
  return {
    targetScore: 705,
    studyTrack: 'DEEP_MASTERY',
    languageMode: 'EN_HINT',
    darkMode: false,
    weeklyHoursGoal: 18,
    studyMinutesLogged: 0,
    streakDays: 1,
    lastActiveDate: todayISO(),
    completedLessons: [],
    bookmarkedQuestions: [],
    attempts: [],
    sm2States: {},
    mockResults: [],
    officialMocks: [],
    tutorHistory: [
      {
        id: 'welcome-msg',
        role: 'assistant',
        text: 'สวัสดีครับ! ผมคือติวเตอร์ GMAT Focus 675–705+ ส่วนตัวของคุณ\n\nคุณสามารถ:\n• พิมพ์โจทย์หรือคำถามได้ทั้งภาษาไทยและอังกฤษ\n• กดแนบรูปภาพ/แคปหน้าจอโจทย์ (เหมือนส่งใน LINE)\n• อัปโหลดไฟล์ PDF ชีทเรียนหรือ Official Guide เพื่อให้ช่วยสรุปและอธิบายเฉลยทีละขั้นครับ',
        timestamp: Date.now()
      }
    ],
    syncCode: generateSyncCode()
  };
}

export function loadUserState(): UserState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return getDefaultUserState();
    const parsed = JSON.parse(raw) as Partial<UserState>;
    const base = getDefaultUserState();
    return {
      ...base,
      ...parsed,
      // The legacy default was automatic until a learner completed setup.
      targetScore: parsed.targetScore === 695 && !parsed.hasCompletedOnboarding
        ? base.targetScore : parsed.targetScore ?? base.targetScore,
      syncCode: parsed.syncCode || base.syncCode
    };
  } catch {
    return getDefaultUserState();
  }
}

export function saveUserState(state: UserState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore quota errors
  }
}

export async function pushCloudSync(state: UserState): Promise<{ ok: boolean; syncedAt?: number }> {
  try {
    const resp = await fetch(`/api/sync?code=${encodeURIComponent(state.syncCode)}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(state)
    });
    if (!resp.ok) return { ok: false };
    return { ok: true, syncedAt: Date.now() };
  } catch {
    return { ok: false };
  }
}

export async function pullCloudSync(syncCode: string): Promise<UserState | null> {
  try {
    const resp = await fetch(`/api/sync?code=${encodeURIComponent(syncCode)}`);
    if (!resp.ok) return null;
    const data = (await resp.json()) as { state?: UserState };
    return data.state ?? null;
  } catch {
    return null;
  }
}
