import type { IeltsTrack } from '../types/ielts';

/**
 * Official IELTS Overall Band rounding:
 * - Average of Listening, Reading, Writing, Speaking (each 0.0-9.0 in 0.5 steps)
 * - Ends in .25 -> rounds UP to .5
 * - Ends in .75 -> rounds UP to next whole band
 * - Ends in .125 -> rounds DOWN to .0; .625 -> rounds DOWN to .5
 * Equivalent exact formula: Math.round(avg * 2) / 2 (with .25/.75 rounding half up).
 */
export function roundOverallBand(
  listening: number,
  reading: number,
  writing: number,
  speaking: number
): number {
  const sum = listening + reading + writing + speaking;
  const avg = sum / 4;
  // Standard IELTS rule: floor(avg * 2 + 0.5) / 2 rounds .25 -> .5 and .75 -> next integer cleanly
  return Math.min(9, Math.max(0, Math.floor(avg * 2 + 0.5 + 1e-9) / 2));
}

function clampRaw(raw: number): number {
  if (!Number.isFinite(raw)) return 0;
  return Math.max(0, Math.min(40, Math.round(raw)));
}

/**
 * Approximate Listening raw score (/40) -> Band (shared Academic & GT).
 * Per official IELTS guidance (ielts.org/take-a-test/your-results/ielts-scoring-in-detail),
 * exact raw cutoffs vary slightly from test version to test version.
 */
export function listeningRawToBand(raw: number): number {
  const n = clampRaw(raw);
  if (n >= 39) return 9.0;
  if (n >= 37) return 8.5;
  if (n >= 35) return 8.0;
  if (n >= 32) return 7.5;
  if (n >= 30) return 7.0;
  if (n >= 26) return 6.5;
  if (n >= 23) return 6.0;
  if (n >= 18) return 5.5;
  if (n >= 16) return 5.0;
  if (n >= 13) return 4.5;
  if (n >= 10) return 4.0;
  if (n >= 6) return 3.5;
  if (n >= 4) return 3.0;
  if (n >= 3) return 2.5;
  if (n >= 2) return 2.0;
  if (n >= 1) return 1.0;
  return 0.0;
}

/** Official illustrative Academic Reading raw score (/40) -> Band */
export function academicReadingRawToBand(raw: number): number {
  const n = clampRaw(raw);
  if (n >= 39) return 9.0;
  if (n >= 37) return 8.5;
  if (n >= 35) return 8.0;
  if (n >= 33) return 7.5;
  if (n >= 30) return 7.0;
  if (n >= 27) return 6.5;
  if (n >= 23) return 6.0;
  if (n >= 19) return 5.5;
  if (n >= 15) return 5.0;
  if (n >= 13) return 4.5;
  if (n >= 10) return 4.0;
  if (n >= 8) return 3.5;
  if (n >= 6) return 3.0;
  if (n >= 4) return 2.5;
  if (n >= 2) return 2.0;
  if (n >= 1) return 1.0;
  return 0.0;
}

/** Official illustrative General Training Reading raw score (/40) -> Band (steeper top end) */
export function gtReadingRawToBand(raw: number): number {
  const n = clampRaw(raw);
  if (n >= 40) return 9.0;
  if (n >= 39) return 8.5;
  if (n >= 37) return 8.0;
  if (n >= 36) return 7.5;
  if (n >= 34) return 7.0;
  if (n >= 32) return 6.5;
  if (n >= 30) return 6.0;
  if (n >= 27) return 5.5;
  if (n >= 23) return 5.0;
  if (n >= 19) return 4.5;
  if (n >= 15) return 4.0;
  if (n >= 12) return 3.5;
  if (n >= 9) return 3.0;
  if (n >= 6) return 2.5;
  if (n >= 3) return 2.0;
  if (n >= 1) return 1.0;
  return 0.0;
}

export function readingRawToBand(raw: number, track: IeltsTrack): number {
  return track === 'GENERAL_TRAINING' ? gtReadingRawToBand(raw) : academicReadingRawToBand(raw);
}

export function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).filter(Boolean).length;
}
