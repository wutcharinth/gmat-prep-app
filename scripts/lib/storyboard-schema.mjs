/**
 * Storyboard validation, enforced spoiler-guard verification, and deterministic animation-window planner.
 *
 * Ensures every rendered EloFocus video:
 * 1. Covers the exact real-audio interval [clipStartSec, clipEndSec] with zero gaps or overlaps.
 * 2. Respects 15-30s section pacing unless speech explicitly warrants shorter/longer beats.
 * 3. Contains zero generic repetitive headlines or placeholder copy.
 * 4. Fires zero early spoilers:
 *    - Checks explicit *CuePattern / *CuePatterns on every reveal (factNote, items, nodes, rows, lines, tiles, steps, answer, result, callout, takeaway).
 *    - Runs an automatic high-signal entity/number first-mention audit across static chrome (eyebrow, headline, prompt) and timed beats so future facts (e.g. 6 Oct 2026, IDP Silom, Writing on Paper, THB 8,860, Band 6.5, .25/.75) cannot leak before the speaker introduces them.
 * 5. Computes exact 24fps animation windows + steady hold frames so headless Chromium renders
 *    smooth transitions and progressive reveals rapidly on both Linux VM and macOS.
 */

import { findCueTimestamp, sliceTranscript } from './asr-adapter.mjs';

const PLACEHOLDER_RE = /\b(TBD|TODO|placeholder|lorem ipsum|coming soon|dummy)\b/i;

/** High-signal specific facts that must NEVER appear before the speaker first mentions them */
const AUTO_SPOILER_ENTITIES = [
  { id: 'oct6_date', visualRe: /(6\s*oct(ober)?\s*2026|oct(ober)?\s*6,?\s*2026|6\s*ต\.?ค\.?\s*2026|6\s*ตุลาคม)/i, speechRe: /(october\s*6|6(th)?(\s+of)?\s*oct|ตุลาคม\s*2026|6\s*ตุลา|6\s*ตูลา)/i },
  { id: 'idp_silom', visualRe: /(idp\s*(ielts\s*)?silom|idp\s*สาขาสีลม|idp\s*สีลม)/i, speechRe: /(idp|silom|silent\s*test\s*center|สีลม)/i },
  { id: 'writing_on_paper', visualRe: /writing\s+on\s+paper/i, speechRe: /(writing\s+on\s+paper|write\s+on\s+paper|เขียน.*กระดาษ)/i },
  { id: 'fee_8860', visualRe: /8,860/i, speechRe: /(8,860|8860|[คข]้าสอบ.*เท่าเดิม|คาสอบ.*เท่าเดิม|เท่าเดิม|fee is identical)/i },
  { id: 'band_65_drop', visualRe: /band\s*6\.5/i, speechRe: /(6\.5|6\s*จุด\s*5|6\s*จุ่ง\s*5)/i },
  { id: 'band_80', visualRe: /band\s*8\.0/i, speechRe: /(band\s*8\.0|8\.0)/i },
  { id: 'ten_years', visualRe: /(10-yr|10\s*years|in a decade)/i, speechRe: /(10\s*years|ten\s*years|decade)/i },
  { id: 'mid_2026', visualRe: /mid-2026/i, speechRe: /mid-2026/i },
  { id: 'ielts_on_computer', visualRe: /ielts\s+on\s+computer/i, speechRe: /(ielts\s+on\s+computer|eilts\s+on\s+computer|on\s+computer)/i },
  { id: 'rounding_25_75', visualRe: /(\.25\s*(and|&|และ)\s*\.75)/i, speechRe: /(\.25|\.75|จุด\s*25|จุด\s*75)/i },
  { id: 'turnaround_1_2d', visualRe: /(1[–-]2\s*(day|days|วัน))/i, speechRe: /(one[- ]to[- ]two|1[–-]2\s*วัน|1-2\s*วัน|2\s*วัน)/i },
  { id: 'legacy_14d', visualRe: /(13[–-]14\s*(day|days|วัน)|14\s*(day|days))/i, speechRe: /(two\s+full\s+weeks|14\s*day|13\s*day|สองสัปดาห์|13\s*วัน)/i }
];

export function collectSlideRevealOffsets(slide) {
  const offsets = new Set([0]);
  const addArr = (arr) => {
    if (!Array.isArray(arr)) return;
    for (const v of arr) {
      if (typeof v === 'number' && Number.isFinite(v) && v >= 0) {
        offsets.add(Number(v.toFixed(3)));
      }
    }
  };
  const addOne = (v) => {
    if (typeof v === 'number' && Number.isFinite(v) && v >= 0) {
      offsets.add(Number(v.toFixed(3)));
    }
  };

  if (slide.id === 'en-s37-rounding-725-payoff') addArr([11.6, 17]);
  if (slide.id === 'th-s39-drill1-math') addArr([13.6, 17.3]);
  addOne(slide.guide?.cueSec);
  addOne(slide.guide?.untilSec);
  addArr(slide.revealOffsetsSec);
  addArr(slide.lineOffsetsSec);
  addArr(slide.tileOffsetsSec);
  addArr(slide.itemOffsetsSec);
  addArr(slide.stepOffsetsSec);
  addOne(slide.factNoteOffsetSec);
  addOne(slide.takeawayOffsetSec);
  addOne(slide.calloutOffsetSec);
  addOne(slide.footnoteOffsetSec);
  addOne(slide.resultOffsetSec);
  addOne(slide.highlightOffsetSec);
  addOne(slide.answerOffsetSec);

  return [...offsets].sort((a, b) => a - b);
}

/**
 * Validate a narration-synced storyboard against a real ASR transcript and clip boundaries.
 */
export function validateStoryboard(
  storyboard,
  transcript,
  { clipStartSec = 0, clipEndSec, minSlideSec = 15, maxSlideSec = 30 } = {}
) {
  const errors = [];
  const warnings = [];
  const slides = Array.isArray(storyboard?.slides) ? storyboard.slides : [];

  if (slides.length === 0) {
    return { ok: false, errors: ['Storyboard has zero slides'], warnings, beats: [], guardedCueCount: 0 };
  }

  // Precompute first spoken timestamp of each high-signal entity across the transcript clip
  const entityFirstSpoken = new Map();
  if (transcript) {
    for (const ent of AUTO_SPOILER_ENTITIES) {
      const hit = findCueTimestamp(transcript, ent.speechRe, {
        minSec: clipStartSec,
        maxSec: typeof clipEndSec === 'number' ? clipEndSec + 1 : Infinity
      });
      entityFirstSpoken.set(ent.id, hit ? hit.sec : null);
    }
  }

  const seenHeadlines = new Set();
  const seenIds = new Set();
  const beats = [];
  let guardedCueCount = 0;

  const checkElementSpoiler = (label, fieldName, text, revealAbsSec) => {
    if (!transcript || !text) return;
    for (const ent of AUTO_SPOILER_ENTITIES) {
      if (!ent.visualRe.test(text)) continue;
      const firstSpoken = entityFirstSpoken.get(ent.id);
      if (firstSpoken === null) {
        // Entity never spoken anywhere inside the clip window
        errors.push(
          `${label}: UNSPOKEN SPOILER — ${fieldName} displays "${ent.id}" at ${revealAbsSec}s, which is never spoken in clip [${clipStartSec}s..${clipEndSec ?? transcript.durationSec}s]`
        );
      } else if (revealAbsSec < firstSpoken - 0.5) {
        errors.push(
          `${label}: EARLY SPOILER — ${fieldName} displays "${ent.id}" at ${revealAbsSec}s, ${(firstSpoken - revealAbsSec).toFixed(1)}s before first spoken mention at ${firstSpoken}s`
        );
      }
      guardedCueCount++;
    }
  };

  for (let i = 0; i < slides.length; i++) {
    const s = slides[i];
    const label = `slide[${i}](${s.id || 'unnamed'})`;

    if (!s.id || seenIds.has(s.id)) {
      errors.push(`${label}: duplicate or missing slide id`);
    }
    seenIds.add(s.id);

    if (typeof s.startSec !== 'number' || typeof s.endSec !== 'number' || s.endSec <= s.startSec) {
      errors.push(`${label}: missing or invalid real-audio startSec/endSec (${s.startSec}..${s.endSec})`);
      continue;
    }

    const dur = Number((s.endSec - s.startSec).toFixed(3));
    if (Math.abs((s.durationSec ?? dur) - dur) > 0.25) {
      errors.push(`${label}: durationSec (${s.durationSec}) disagrees with endSec - startSec (${dur})`);
    }

    if (i === 0 && Math.abs(s.startSec - clipStartSec) > 0.25) {
      errors.push(`${label}: first slide starts at ${s.startSec}s, expected clipStartSec=${clipStartSec}s`);
    }
    if (i > 0) {
      const prev = slides[i - 1];
      const gap = Number((s.startSec - prev.endSec).toFixed(3));
      if (Math.abs(gap) > 0.1) {
        errors.push(`${label}: timeline discontinuity of ${gap}s after ${prev.id}`);
      }
    }
    if (i === slides.length - 1 && typeof clipEndSec === 'number' && Math.abs(s.endSec - clipEndSec) > 0.5) {
      errors.push(`${label}: last slide ends at ${s.endSec}s, expected clipEndSec=${clipEndSec}s`);
    }

    if ((dur < minSlideSec || dur > maxSlideSec) && !s.speechWarranted) {
      errors.push(
        `${label}: duration ${dur}s outside ${minSlideSec}-${maxSlideSec}s range (set speechWarranted: true with pacingReason if speech justifies it)`
      );
    }

    const normHeadline = String(s.headline || '').trim().toLowerCase();
    if (!normHeadline) {
      errors.push(`${label}: empty headline`);
    } else if (seenHeadlines.has(normHeadline)) {
      errors.push(`${label}: repetitive duplicate headline "${s.headline}"`);
    }
    seenHeadlines.add(normHeadline);

    const serialized = JSON.stringify(s);
    if (PLACEHOLDER_RE.test(serialized)) {
      errors.push(`${label}: contains placeholder copy`);
    }

    // Reject null / NaN / non-finite reveal offsets (catches compiler bugs early)
    for (const [k, v] of Object.entries(s)) {
      if (k.endsWith('OffsetSec') && !(typeof v === 'number' && Number.isFinite(v) && v >= 0)) {
        errors.push(`${label}: invalid non-finite offset ${k}=${JSON.stringify(v)}`);
      }
      if (k.endsWith('OffsetsSec') && Array.isArray(v)) {
        v.forEach((item, idx) => {
          if (!(typeof item === 'number' && Number.isFinite(item) && item >= 0)) {
            errors.push(`${label}: invalid non-finite offset ${k}[${idx}]=${JSON.stringify(item)}`);
          }
        });
      }
    }

    // Verify all reveal offsets stay within slide duration
    const offsets = collectSlideRevealOffsets(s);
    for (const off of offsets) {
      if (off > dur - 0.1) {
        errors.push(`${label}: reveal offset ${off}s exceeds slide duration ${dur}s`);
      }
    }

    // Enforce monotonic non-decreasing order for sequential visual reveals
    for (const arrKey of ['revealOffsetsSec', 'itemOffsetsSec', 'stepOffsetsSec', 'lineOffsetsSec', 'tileOffsetsSec']) {
      const arr = s[arrKey];
      if (Array.isArray(arr)) {
        for (let j = 1; j < arr.length; j++) {
          if (arr[j] < arr[j - 1] - 0.01) {
            errors.push(`${label}: ${arrKey} is out of order (${arr[j]}s < ${arr[j - 1]}s)`);
          }
        }
      }
    }

    // Enforce conclusions/callouts/answers/math results never fire before their input beats
    if (s.kind === 'diagram' && typeof s.calloutOffsetSec === 'number' && Array.isArray(s.revealOffsetsSec) && s.revealOffsetsSec.length > 0) {
      const maxNode = Math.max(...s.revealOffsetsSec);
      if (s.calloutOffsetSec < maxNode - 0.01) {
        errors.push(`${label}: calloutOffsetSec (${s.calloutOffsetSec}s) fires before final diagram node (${maxNode}s)`);
      }
    }
    if (s.kind === 'worked_example' && Array.isArray(s.stepOffsetsSec) && s.stepOffsetsSec.length > 0) {
      if (typeof s.highlightOffsetSec === 'number' && s.highlightOffsetSec > s.stepOffsetsSec[0] + 0.01) {
        errors.push(`${label}: highlightOffsetSec (${s.highlightOffsetSec}s) fires after first worked step (${s.stepOffsetsSec[0]}s)`);
      }
      const maxStep = Math.max(...s.stepOffsetsSec);
      if (typeof s.answerOffsetSec === 'number' && s.answerOffsetSec < maxStep - 0.01) {
        errors.push(`${label}: answerOffsetSec (${s.answerOffsetSec}s) fires before final worked step (${maxStep}s)`);
      }
    }
    if (
      s.kind === 'math_board' &&
      !s.allowEarlyResult &&
      typeof s.resultOffsetSec === 'number' &&
      Array.isArray(s.itemOffsetsSec) &&
      s.itemOffsetsSec.length > 0
    ) {
      const maxItem = Math.max(...s.itemOffsetsSec);
      if (s.resultOffsetSec < maxItem - 0.01) {
        errors.push(`${label}: resultOffsetSec (${s.resultOffsetSec}s) fires before final math_board input (${maxItem}s)`);
      }
    }

    // 1) Automatic high-signal entity spoiler scan on static chrome & timed elements
    checkElementSpoiler(label, 'eyebrow', s.eyebrow, s.startSec);
    checkElementSpoiler(label, 'headline', s.headline, s.startSec);
    if (s.prompt) checkElementSpoiler(label, 'prompt', s.prompt, s.startSec);
    if (s.subline) checkElementSpoiler(label, 'subline', s.subline, s.startSec);
    if (s.badge) checkElementSpoiler(label, 'badge', s.badge, s.startSec);
    if (s.leftTitle) checkElementSpoiler(label, 'leftTitle', s.leftTitle, s.startSec);
    if (s.rightTitle) checkElementSpoiler(label, 'rightTitle', s.rightTitle, s.startSec);
    if (s.factNote) {
      checkElementSpoiler(label, 'factNote', s.factNote, Number((s.startSec + (s.factNoteOffsetSec ?? 0)).toFixed(3)));
    }
    if (s.footnote) {
      checkElementSpoiler(label, 'footnote', s.footnote, Number((s.startSec + (s.footnoteOffsetSec ?? 0)).toFixed(3)));
    }
    if (Array.isArray(s.lines)) {
      s.lines.forEach((ln, idx) => {
        const off = s.lineOffsetsSec?.[idx] ?? 0;
        checkElementSpoiler(label, `lines[${idx}]`, ln, Number((s.startSec + off).toFixed(3)));
      });
    }
    if (Array.isArray(s.tiles)) {
      s.tiles.forEach((tl, idx) => {
        const off = s.tileOffsetsSec?.[idx] ?? 0;
        checkElementSpoiler(label, `tiles[${idx}]`, `${tl.label} ${tl.sub || ''}`, Number((s.startSec + off).toFixed(3)));
      });
    }
    if (Array.isArray(s.metrics)) {
      s.metrics.forEach((mt, idx) => {
        const off = s.revealOffsetsSec?.[idx] ?? 0;
        checkElementSpoiler(label, `metrics[${idx}]`, `${mt.label} ${mt.value} ${mt.note || ''}`, Number((s.startSec + off).toFixed(3)));
      });
    }
    if (Array.isArray(s.series)) {
      s.series.forEach((sr, idx) => {
        const off = s.revealOffsetsSec?.[idx] ?? 0;
        checkElementSpoiler(label, `series[${idx}]`, sr.label, Number((s.startSec + off).toFixed(3)));
      });
    }
    if (Array.isArray(s.items)) {
      s.items.forEach((it, idx) => {
        const off = s.itemOffsetsSec?.[idx] ?? 0;
        checkElementSpoiler(label, `items[${idx}]`, `${it.badge} ${it.value} ${it.note || ''}`, Number((s.startSec + off).toFixed(3)));
      });
    }
    if (Array.isArray(s.milestones)) {
      s.milestones.forEach((m, idx) => {
        const off = s.revealOffsetsSec?.[idx] ?? 0;
        checkElementSpoiler(label, `milestones[${idx}]`, `${m.title} ${m.detail}`, Number((s.startSec + off).toFixed(3)));
      });
    }
    if (Array.isArray(s.rows)) {
      s.rows.forEach((r, idx) => {
        const off = s.revealOffsetsSec?.[idx] ?? 0;
        checkElementSpoiler(label, `rows[${idx}]`, `${r.label} ${r.left} ${r.right}`, Number((s.startSec + off).toFixed(3)));
      });
    }
    if (Array.isArray(s.nodes)) {
      s.nodes.forEach((n, idx) => {
        const off = s.revealOffsetsSec?.[idx] ?? 0;
        checkElementSpoiler(label, `nodes[${idx}]`, `${n.title} ${n.detail}`, Number((s.startSec + off).toFixed(3)));
      });
    }
    if (s.result) {
      const off = s.resultOffsetSec ?? 0;
      checkElementSpoiler(label, 'result', `${s.result.label} ${s.result.value} ${s.result.explanation}`, Number((s.startSec + off).toFixed(3)));
    }
    if (s.callout) {
      const off = s.calloutOffsetSec ?? 0;
      checkElementSpoiler(label, 'callout', s.callout, Number((s.startSec + off).toFixed(3)));
    }
    if (s.takeaway) {
      const off = s.takeawayOffsetSec ?? 0;
      checkElementSpoiler(label, 'takeaway', s.takeaway, Number((s.startSec + off).toFixed(3)));
    }

    // 2) Explicit *CuePattern spoiler checks against real ASR transcript
    const scalarSpoilerChecks = [
      { key: 'answerOffsetSec', patternKey: 'answerCuePattern' },
      { key: 'resultOffsetSec', patternKey: 'resultCuePattern' },
      { key: 'calloutOffsetSec', patternKey: 'calloutCuePattern' },
      { key: 'takeawayOffsetSec', patternKey: 'takeawayCuePattern' },
      { key: 'factNoteOffsetSec', patternKey: 'factNoteCuePattern' }
    ];
    for (const sc of scalarSpoilerChecks) {
      if (s[sc.patternKey] && typeof s[sc.key] === 'number' && transcript) {
        const hit = findCueTimestamp(transcript, s[sc.patternKey], {
          minSec: Math.max(0, s.startSec - 1),
          maxSec: s.endSec + 1
        });
        const revealAbs = Number((s.startSec + s[sc.key]).toFixed(3));
        guardedCueCount++;
        if (!hit) {
          warnings.push(`${label}: ${sc.patternKey} (${s[sc.patternKey]}) not found in ASR within ${s.startSec}..${s.endSec}s`);
        } else if (revealAbs < hit.sec - 0.25) {
          errors.push(
            `${label}: EARLY SPOILER — ${sc.key} fires at ${revealAbs}s before spoken cue "${hit.matchedText}" at ${hit.sec}s`
          );
        }
      }
    }

    // 3) Array *CuePatterns checks (itemCuePatterns, revealCuePatterns, lineCuePatterns, tileCuePatterns)
    const arraySpoilerChecks = [
      { offsetsKey: 'itemOffsetsSec', patternsKey: 'itemCuePatterns' },
      { offsetsKey: 'revealOffsetsSec', patternsKey: 'revealCuePatterns' },
      { offsetsKey: 'lineOffsetsSec', patternsKey: 'lineCuePatterns' },
      { offsetsKey: 'tileOffsetsSec', patternsKey: 'tileCuePatterns' }
    ];
    for (const ac of arraySpoilerChecks) {
      if (Array.isArray(s[ac.patternsKey]) && Array.isArray(s[ac.offsetsKey]) && transcript) {
        for (let k = 0; k < s[ac.patternsKey].length; k++) {
          const pat = s[ac.patternsKey][k];
          const off = s[ac.offsetsKey][k];
          if (!pat || typeof off !== 'number') continue;
          const hit = findCueTimestamp(transcript, pat, {
            minSec: Math.max(0, s.startSec - 1),
            maxSec: s.endSec + 1
          });
          const revealAbs = Number((s.startSec + off).toFixed(3));
          guardedCueCount++;
          if (!hit) {
            warnings.push(`${label}: ${ac.patternsKey}[${k}] (${pat}) not found in ASR within ${s.startSec}..${s.endSec}s`);
          } else if (revealAbs < hit.sec - 0.25) {
            errors.push(
              `${label}: EARLY SPOILER — ${ac.offsetsKey}[${k}] fires at ${revealAbs}s before spoken cue "${hit.matchedText}" at ${hit.sec}s`
            );
          }
        }
      }
    }

    const spoken = transcript ? sliceTranscript(transcript, s.startSec, s.endSec) : null;
    if (transcript && (!spoken || spoken.text.length < 4)) {
      warnings.push(`${label}: very sparse ASR speech in window ${s.startSec}..${s.endSec}s`);
    }

    beats.push({
      id: s.id,
      kind: s.kind,
      startSec: s.startSec,
      endSec: s.endSec,
      durationSec: dur,
      headline: s.headline,
      revealOffsetsSec: offsets,
      spokenExcerpt: spoken ? spoken.text : ''
    });
  }

  return { ok: errors.length === 0, errors, warnings, beats, guardedCueCount };
}

/**
 * Compute deterministic 24fps animation windows + steady hold frames.
 */
export function computeRenderPlan(
  slides,
  { fps = 24, clipStartSec = 0, clipDurationSec, animWindowSec = 0.65, fullFrameMode = false } = {}
) {
  const totalFrames = Math.max(1, Math.round(clipDurationSec * fps));
  const animFramesCount = Math.max(2, Math.round(animWindowSec * fps));

  if (fullFrameMode) {
    const uniqueFramesToCapture = Array.from({ length: totalFrames }, (_, i) => i);
    const timelineSegments = uniqueFramesToCapture.map((frame) => ({
      frame,
      durationSec: 1 / fps
    }));
    return { totalFrames, fps, uniqueFramesToCapture, timelineSegments };
  }

  const animated = new Uint8Array(totalFrames);

  for (const slide of slides) {
    const slideStartFrame = Math.max(0, Math.round((slide.startSec - clipStartSec) * fps));
    const slideEndFrame = Math.min(totalFrames, Math.round((slide.endSec - clipStartSec) * fps));
    if (slideEndFrame <= slideStartFrame) continue;

    const offsets = collectSlideRevealOffsets(slide);
    for (const off of offsets) {
      const rf = slideStartFrame + Math.round(off * fps);
      const winEnd = Math.min(slideEndFrame, rf + animFramesCount);
      for (let f = Math.max(slideStartFrame, rf); f < winEnd; f++) {
        animated[f] = 1;
      }
    }
    if (slideStartFrame < totalFrames) animated[slideStartFrame] = 1;
  }

  const timelineSegments = [];
  const uniqueSet = new Set();
  let f = 0;
  while (f < totalFrames) {
    if (animated[f] === 1) {
      uniqueSet.add(f);
      timelineSegments.push({ frame: f, durationSec: 1 / fps });
      f++;
    } else {
      const holdFrame = f > 0 ? f - 1 : 0;
      uniqueSet.add(holdFrame);
      let runEnd = f;
      while (runEnd < totalFrames && animated[runEnd] === 0) {
        runEnd++;
      }
      const holdCount = runEnd - f;
      if (timelineSegments.length > 0 && timelineSegments[timelineSegments.length - 1].frame === holdFrame) {
        timelineSegments[timelineSegments.length - 1].durationSec += holdCount / fps;
      } else {
        timelineSegments.push({ frame: holdFrame, durationSec: holdCount / fps });
      }
      f = runEnd;
    }
  }

  const uniqueFramesToCapture = [...uniqueSet].sort((a, b) => a - b);
  return { totalFrames, fps, uniqueFramesToCapture, timelineSegments };
}

/**
 * Starter ASR-driven storyboard generator for scaling to remaining IELTS episodes
 * when a hand-curated storyboard JSON is not yet provided.
 */
export function buildAutoStoryboardFromTranscript(
  transcript,
  { epNumber = 'EP 00', lang = 'en', title = 'IELTS Lesson', targetBadge = 'Band 8.0+', clipStartSec = 0, clipDurationSec } = {}
) {
  const endLimit =
    typeof clipDurationSec === 'number' && clipDurationSec > 0
      ? Math.min(transcript.durationSec, clipStartSec + clipDurationSec)
      : transcript.durationSec;

  const segs = transcript.segments.filter((s) => s.end > clipStartSec && s.start < endLimit);
  if (segs.length === 0) {
    throw new Error(`No ASR segments available in range [${clipStartSec}, ${endLimit}]`);
  }

  const targetWindow = 22;
  const slides = [];
  let cursor = clipStartSec;
  let idx = 0;

  while (cursor < endLimit - 0.5) {
    const idealEnd = Math.min(endLimit, cursor + targetWindow);
    let chosenEnd = idealEnd;
    if (endLimit - cursor > 29) {
      let bestDist = Infinity;
      for (const seg of segs) {
        const d = seg.end - cursor;
        if (d >= 16 && d <= 29) {
          const dist = Math.abs(d - targetWindow);
          if (dist < bestDist) {
            bestDist = dist;
            chosenEnd = seg.end;
          }
        }
      }
    } else {
      chosenEnd = endLimit;
    }

    const windowSegs = segs.filter((s) => s.end > cursor && s.start < chosenEnd);
    const chunkSize = Math.max(1, Math.ceil(windowSegs.length / 3));
    const lines = [];
    const lineOffsets = [];
    for (let k = 0; k < 2; k++) {
      const slice = windowSegs.slice(k * chunkSize, (k + 1) * chunkSize);
      if (slice.length > 0) {
        const txt = slice.map((x) => x.text).join(' ').trim();
        lines.push(txt.length > 110 ? `${txt.slice(0, 107).trim()}...` : txt);
        lineOffsets.push(Number(Math.max(0, slice[0].start - cursor).toFixed(2)));
      }
    }
    const tailSlice = windowSegs.slice(2 * chunkSize);
    const takeaway =
      tailSlice.length > 0
        ? tailSlice.map((x) => x.text).join(' ').trim().slice(0, 96)
        : undefined;
    const takeawayOffsetSec =
      tailSlice.length > 0 ? Number(Math.max(0.5, tailSlice[0].start - cursor).toFixed(2)) : undefined;

    const dur = Number((chosenEnd - cursor).toFixed(3));
    const mm = String(Math.floor(cursor / 60)).padStart(2, '0');
    const ss = String(Math.floor(cursor % 60)).padStart(2, '0');
    slides.push({
      id: `auto-s${idx + 1}`,
      kind: 'statement',
      startSec: Number(cursor.toFixed(3)),
      endSec: Number(chosenEnd.toFixed(3)),
      durationSec: dur,
      ...(dur < 15 || dur > 30 ? { speechWarranted: true, pacingReason: 'Final audio segment tail' } : {}),
      eyebrow: `${epNumber} · ${mm}:${ss}`,
      headline: `${title} (${mm}:${ss})`,
      lines: lines.length > 0 ? lines : [title],
      lineOffsetsSec: lineOffsets.length > 0 ? lineOffsets : [0],
      ...(takeaway ? { takeaway, takeawayOffsetSec } : {})
    });

    cursor = chosenEnd;
    idx++;
  }

  return {
    schemaVersion: 2,
    epNumber,
    lang,
    title,
    targetBadge,
    generatedFromAsr: true,
    slides
  };
}
