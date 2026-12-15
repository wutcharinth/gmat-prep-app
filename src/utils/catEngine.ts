import type { AttemptRecord, Question, SectionId } from '../types/gmat';

/**
 * Estimates a GMAT Focus section score (60–90) from attempts using
 * difficulty-weighted accuracy (IRT/Elo approximation).
 */
export function estimateSectionScore(attempts: AttemptRecord[], section: SectionId): number {
  const sec = attempts.filter((a) => a.section === section);
  if (sec.length === 0) return 78; // Starting baseline (~585 total)

  let ability = 615;
  for (const a of sec) {
    const expected = 1 / (1 + Math.pow(10, (a.difficultyRating - ability) / 140));
    const speedFactor = a.timeSec > 180 ? 0.85 : 1.0;
    const score = a.isCorrect ? 1 * speedFactor : 0;
    ability += 32 * (score - expected);
  }
  ability = Math.max(480, Math.min(760, ability));
  // Map 480..760 -> 60..90
  const scaled = Math.round(60 + ((ability - 480) / (760 - 480)) * 30);
  return Math.max(60, Math.min(90, scaled));
}

/**
 * Converts QR + VR + DI section scores (each 60–90, sum 180–270)
 * into official GMAT Focus Total Score (205–805 in 10-point increments ending in 5).
 */
export function computeFocusTotalScore(qr: number, vr: number, di: number): number {
  const sum = qr + vr + di; // 180 to 270
  const normalized = (sum - 180) / 90; // 0 to 1
  const raw = 205 + normalized * 600;
  // Snap to nearest 10 ending in 5 (205, 215, ..., 805)
  const snapped = Math.round((raw - 5) / 10) * 10 + 5;
  return Math.max(205, Math.min(805, snapped));
}

export function getFocusPercentile(totalScore: number): number {
  if (totalScore >= 735) return 100;
  if (totalScore >= 705) return 99;
  if (totalScore >= 695) return 98;
  if (totalScore >= 685) return 96;
  if (totalScore >= 675) return 95;
  if (totalScore >= 655) return 91;
  if (totalScore >= 635) return 85;
  if (totalScore >= 615) return 78;
  if (totalScore >= 595) return 68;
  if (totalScore >= 575) return 58;
  if (totalScore >= 545) return 45;
  return 30;
}

/**
 * Selects the next computer-adaptive (CAT) question closest to current target difficulty.
 */
export function pickNextAdaptiveQuestion(
  pool: Question[],
  usedIds: Set<string>,
  currentAbility: number
): Question | null {
  const remaining = pool.filter((q) => !usedIds.has(q.id));
  if (remaining.length === 0) return null;
  remaining.sort(
    (a, b) => Math.abs(a.difficultyRating - currentAbility) - Math.abs(b.difficultyRating - currentAbility)
  );
  return remaining[0];
}

export function updateAbilityEstimate(currentAbility: number, questionDifficulty: number, isCorrect: boolean): number {
  const expected = 1 / (1 + Math.pow(10, (questionDifficulty - currentAbility) / 140));
  const delta = 38 * ((isCorrect ? 1 : 0) - expected);
  return Math.max(505, Math.min(755, Math.round(currentAbility + delta)));
}

export interface SubtopicStat {
  subtopicId: string;
  section: SectionId;
  attempts: number;
  correct: number;
  accuracy: number;
  avgTimeSec: number;
  abilityScore: number; // 0-100 Scholaranium style
  quadrant: 'MASTERED' | 'ACCURATE_SLOW' | 'FAST_CARELESS' | 'PRIORITY_GAP';
}

export function computeSubtopicStats(attempts: AttemptRecord[]): SubtopicStat[] {
  const map = new Map<string, AttemptRecord[]>();
  for (const a of attempts) {
    const arr = map.get(a.subtopicId) ?? [];
    arr.push(a);
    map.set(a.subtopicId, arr);
  }
  const stats: SubtopicStat[] = [];
  for (const [subtopicId, list] of map.entries()) {
    const correct = list.filter((x) => x.isCorrect).length;
    const accuracy = Math.round((correct / list.length) * 100);
    const avgTimeSec = Math.round(list.reduce((s, x) => s + x.timeSec, 0) / list.length);
    const avgDiff = list.reduce((s, x) => s + x.difficultyRating, 0) / list.length;
    const diffBoost = Math.max(0, (avgDiff - 550) / 200) * 15;
    const abilityScore = Math.min(100, Math.round(accuracy * 0.85 + diffBoost));

    let quadrant: SubtopicStat['quadrant'] = 'PRIORITY_GAP';
    if (accuracy >= 75 && avgTimeSec <= 135) quadrant = 'MASTERED';
    else if (accuracy >= 75 && avgTimeSec > 135) quadrant = 'ACCURATE_SLOW';
    else if (accuracy < 75 && avgTimeSec <= 120) quadrant = 'FAST_CARELESS';

    stats.push({
      subtopicId,
      section: list[0].section,
      attempts: list.length,
      correct,
      accuracy,
      avgTimeSec,
      abilityScore,
      quadrant
    });
  }
  return stats.sort((a, b) => a.abilityScore - b.abilityScore);
}
