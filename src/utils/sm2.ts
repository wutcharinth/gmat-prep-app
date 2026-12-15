import type { SM2State } from '../types/gmat';

const DAY_MS = 24 * 60 * 60 * 1000;

/**
 * Standard SM-2 spaced repetition algorithm.
 * quality: 1 = Again, 3 = Hard, 4 = Good, 5 = Easy
 */
export function reviewCardSM2(prev: SM2State | undefined, cardId: string, quality: 1 | 3 | 4 | 5): SM2State {
  const now = Date.now();
  let repetition = prev?.repetition ?? 0;
  let intervalDays = prev?.intervalDays ?? 0;
  let easeFactor = prev?.easeFactor ?? 2.5;

  if (quality < 3) {
    repetition = 0;
    intervalDays = 1;
  } else {
    if (repetition === 0) intervalDays = 1;
    else if (repetition === 1) intervalDays = 3;
    else intervalDays = Math.round(intervalDays * easeFactor);
    repetition += 1;
  }

  easeFactor = Math.max(1.3, easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02)));

  return {
    cardId,
    intervalDays,
    repetition,
    easeFactor: Math.round(easeFactor * 100) / 100,
    nextReviewTs: now + intervalDays * DAY_MS
  };
}
