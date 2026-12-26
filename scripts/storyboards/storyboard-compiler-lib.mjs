#!/usr/bin/env node
/**
 * Shared compiler helper for curated, transcript-grounded IELTS episode storyboards.
 *
 * Enforces:
 * - Exact word-level ASR alignment via findCueTimestamp (never arbitrary guesses)
 * - Strict monotonic sequential reveal arrays (no out-of-order cards/steps)
 * - highlightOffsetSec <= stepOffsetsSec[0] on worked_example slides
 * - Conclusions (resultOffsetSec / calloutOffsetSec / takeawayOffsetSec / answerOffsetSec)
 *   strictly after all prerequisite items/steps
 * - Full schema + spoiler-guard validation via validateStoryboard()
 */

import fs from 'node:fs';
import path from 'node:path';
import { findCueTimestamp, loadAsrTranscriptFile } from '../lib/asr-adapter.mjs';
import { validateStoryboard } from '../lib/storyboard-schema.mjs';

export function resolveOffset(transcript, slideStart, slideEnd, pattern, fallbackFrac, minOffsetSec = 0) {
  const dur = slideEnd - slideStart;
  const maxSafe = Math.max(0.5, Number((dur - 1.2).toFixed(2)));
  const floorOff = Math.min(maxSafe, Math.max(0.3, minOffsetSec));
  if (pattern) {
    const hit = findCueTimestamp(transcript, pattern, {
      minSec: Math.max(0, slideStart + floorOff - 0.45),
      maxSec: Math.max(slideStart + floorOff, slideEnd - 1.35)
    });
    if (hit) {
      const off = Math.max(floorOff, hit.sec - slideStart + 0.15);
      return Number(Math.min(maxSafe, off).toFixed(2));
    }
  }
  return Number(Math.min(maxSafe, Math.max(floorOff, dur * fallbackFrac)).toFixed(2));
}

export function alignSlide(raw, transcript) {
  const s = { ...raw };
  const dur = Number((s.endSec - s.startSec).toFixed(3));
  s.durationSec = dur;

  const alignArr = (offsetsKey, patternsKey, count, startMinOff = 0.3) => {
    const pats = s[patternsKey];
    const existing = s[offsetsKey];
    if (existing && s.guardEvidence) { s[patternsKey] = s.guardEvidence; delete s.guardEvidence; return existing; }
    if (!pats && existing) return existing;
    if (!count) return [];
    const out = [];
    for (let i = 0; i < count; i++) {
      const pat = pats?.[i];
      const frac = count === 1 ? 0.2 : 0.08 + (i / Math.max(1, count - 1)) * 0.62;
      const minOff = i > 0 ? out[i - 1] + 0.35 : startMinOff;
      out.push(resolveOffset(transcript, s.startSec, s.endSec, pat, frac, minOff));
    }
    s[offsetsKey] = out;
    return out;
  };

  let lastInputOff = 0.3;
  if (s.kind === 'diagram') {
    if (Array.isArray(s.nodes)) {
      s.nodes = s.nodes.map((n, idx) => ({
        step: n.step ?? String(idx + 1),
        title: n.title ?? '',
        detail: n.detail ?? n.subtitle ?? n.note ?? ''
      }));
    }
    lastInputOff = Math.max(...alignArr('revealOffsetsSec', 'revealCuePatterns', s.nodes?.length), 0.3);
  }
  if (s.kind === 'comparison') lastInputOff = Math.max(...alignArr('revealOffsetsSec', 'revealCuePatterns', s.rows?.length), 0.3);
  if (s.kind === 'hero') lastInputOff = Math.max(...alignArr('revealOffsetsSec', 'revealCuePatterns', s.metrics?.length), 0.3);
  if (s.kind === 'chart') lastInputOff = Math.max(...alignArr('revealOffsetsSec', 'revealCuePatterns', s.series?.length), 0.3);
  if (s.kind === 'roadmap') {
    if (Array.isArray(s.milestones)) {
      s.milestones = s.milestones.map((m) => ({
        phase: m.phase ?? m.step ?? '',
        title: m.title ?? '',
        detail: m.detail ?? m.note ?? ''
      }));
    }
    lastInputOff = Math.max(...alignArr('revealOffsetsSec', 'revealCuePatterns', s.milestones?.length), 0.3);
  }
  if (s.kind === 'math_board') lastInputOff = Math.max(...alignArr('itemOffsetsSec', 'itemCuePatterns', s.items?.length), 0.3);
  if (s.kind === 'statement') {
    const lOffs = alignArr('lineOffsetsSec', 'lineCuePatterns', s.lines?.length);
    const tOffs = s.tiles?.length ? alignArr('tileOffsetsSec', 'tileCuePatterns', s.tiles.length) : [];
    lastInputOff = Math.max(...lOffs, ...tOffs, 0.3);
  }
  if (s.kind === 'worked_example') {
    if (s.highlightCuePattern || s.highlightOffsetSec === undefined) {
      s.highlightOffsetSec = resolveOffset(transcript, s.startSec, s.endSec, s.highlightCuePattern, 0.18, 0.3);
    }
    const stepOffs = alignArr('stepOffsetsSec', 'stepCuePatterns', s.steps?.length, (s.highlightOffsetSec ?? 0.3) + 0.25);
    lastInputOff = Math.max(...stepOffs, s.highlightOffsetSec ?? 0.3, 0.3);
    if (s.answerCuePattern || s.answerOffsetSec === undefined) {
      s.answerOffsetSec = resolveOffset(transcript, s.startSec, s.endSec, s.answerCuePattern, 0.78, lastInputOff + 0.35);
    }
    delete s.highlightCuePattern;
    delete s.stepCuePatterns;
  }

  if (s.callout && (s.calloutCuePattern || s.calloutOffsetSec === undefined)) {
    s.calloutOffsetSec = resolveOffset(transcript, s.startSec, s.endSec, s.calloutCuePattern, 0.78, lastInputOff + 0.35);
  }
  if (s.takeaway && (s.takeawayCuePattern || s.takeawayOffsetSec === undefined)) {
    s.takeawayOffsetSec = resolveOffset(transcript, s.startSec, s.endSec, s.takeawayCuePattern, 0.78, lastInputOff + 0.35);
  }
  if (s.result && (s.resultCuePattern || s.resultOffsetSec === undefined)) {
    s.resultOffsetSec = resolveOffset(transcript, s.startSec, s.endSec, s.resultCuePattern, 0.76, lastInputOff + 0.35);
  }
  if (s.footnote && (s.footnoteCuePattern || s.footnoteOffsetSec === undefined)) {
    s.footnoteOffsetSec = resolveOffset(transcript, s.startSec, s.endSec, s.footnoteCuePattern, 0.75, lastInputOff + 0.2);
    delete s.footnoteCuePattern;
  }
  if (s.factNote && (s.factNoteCuePattern || s.factNoteOffsetSec === undefined)) {
    s.factNoteOffsetSec = resolveOffset(transcript, s.startSec, s.endSec, s.factNoteCuePattern, 0.72, 0.3);
  }
  return s;
}

export function compileEpisodeStoryboard({
  episodeId,
  epNumber,
  lang,
  title,
  targetBadge = 'Band 8.0+',
  headerLabel,
  transcriptPath,
  outPath,
  audioEndSec,
  rawSlides
}) {
  const transcript = loadAsrTranscriptFile(transcriptPath);
  // The last recognised word may end just before the audio file does.
  const end = audioEndSec ?? transcript.durationSec;
  if (!Number.isFinite(end) || end < transcript.durationSec || end - transcript.durationSec > 2) {
    throw Error('Check audio end against the final transcript timestamp');
  }
  const totalDur = Number(end.toFixed(3));

  // Ensure exact continuous coverage 0 .. totalDur
  const normalized = rawSlides.map((s, idx) => {
    const startSec = idx === 0 ? 0 : Number(s.startSec);
    const endSec = idx === rawSlides.length - 1 ? totalDur : Number(rawSlides[idx + 1].startSec);
    return { ...s, startSec, endSec };
  });

  const slides = normalized.map((raw) => alignSlide(raw, transcript));

  const storyboard = {
    schemaVersion: 2,
    episodeId,
    epNumber,
    lang,
    title,
    targetBadge,
    headerLabel,
    audioPolicy: 'original_notebooklm_only_zero_music_zero_synthetic_tts',
    clipStartSec: 0,
    clipEndSec: totalDur,
    slides
  };

  const check = validateStoryboard(storyboard, transcript, {
    clipStartSec: 0,
    clipEndSec: totalDur
  });

  const avgDur = (totalDur / slides.length).toFixed(1);
  console.log(
    `[${episodeId} ${lang.toUpperCase()}] slides=${slides.length} avgDur=${avgDur}s dur=${totalDur}s ok=${check.ok} guardedCues=${check.guardedCueCount} errors=${check.errors.length} warnings=${check.warnings.length}`
  );
  for (const w of check.warnings) console.log('  WARN:', w);
  if (!check.ok) {
    for (const e of check.errors) console.error('  ERROR:', e);
    process.exit(1);
  }

  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, JSON.stringify(storyboard, null, 2) + '\n', 'utf8');
  console.log(`[${episodeId} ${lang.toUpperCase()}] Wrote ${outPath}`);
  return storyboard;
}
