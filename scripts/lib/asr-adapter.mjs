/**
 * Multi-format local ASR transcript adapter & IELTS factual/numerical cue auditor.
 *
 * Designed to import real timestamped transcripts without re-transcribing:
 * 1. Mac local ASR JSONs (e.g. ~/elofocus-ielts/review-delivery/ielts-master-overview-{th,en}.transcript.json)
 *    with { segments: [{ start, end, text, words: [{ start, end, word }] }] } or top-level segment arrays.
 * 2. Local VM faster-whisper JSON produced by scripts/transcribe-local-asr.py.
 * 3. OpenAI / Whisper verbose_json ({ segments, words, duration, language }).
 * 4. EloFocus /api/lesson-transcript ({ turns: [{ speaker, startSec, endSec, text }] }).
 *
 * Strictly rejects synthetic/placeholder timings (non-finite, negative, or inverted timestamps).
 */

import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

export function expandUserPath(p) {
  if (!p) return p;
  if (p === '~') return os.homedir();
  if (p.startsWith('~/') || p.startsWith('~\\')) {
    return path.join(os.homedir(), p.slice(2));
  }
  return p;
}

function toFiniteNumber(v) {
  if (typeof v === 'number' && Number.isFinite(v)) return v;
  if (typeof v === 'string' && v.trim() !== '') {
    const n = Number(v);
    if (Number.isFinite(n)) return n;
  }
  return null;
}

function normalizeWord(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const start =
    toFiniteNumber(raw.start) ??
    toFiniteNumber(raw.startSec) ??
    (Array.isArray(raw.timestamps) ? toFiniteNumber(raw.timestamps[0]) : null);
  const end =
    toFiniteNumber(raw.end) ??
    toFiniteNumber(raw.endSec) ??
    (Array.isArray(raw.timestamps) ? toFiniteNumber(raw.timestamps[1]) : null);
  const word = String(raw.word ?? raw.text ?? raw.token ?? '').trim();
  if (start === null || end === null || start < 0 || end < start || !word) return null;
  return { start: Number(start.toFixed(3)), end: Number(end.toFixed(3)), word };
}

function normalizeSegment(raw, index) {
  if (!raw || typeof raw !== 'object') {
    throw new Error(`Transcript segment #${index} is not an object`);
  }
  const start =
    toFiniteNumber(raw.start) ??
    toFiniteNumber(raw.startSec) ??
    toFiniteNumber(raw.start_sec) ??
    toFiniteNumber(raw.from) ??
    (Array.isArray(raw.timestamps) ? toFiniteNumber(raw.timestamps[0]) : null);
  const end =
    toFiniteNumber(raw.end) ??
    toFiniteNumber(raw.endSec) ??
    toFiniteNumber(raw.end_sec) ??
    toFiniteNumber(raw.to) ??
    (Array.isArray(raw.timestamps) ? toFiniteNumber(raw.timestamps[1]) : null);
  const text = String(raw.text ?? raw.transcript ?? '').trim();

  if (start === null || end === null) {
    throw new Error(`Transcript segment #${index} is missing valid numeric start/end timestamps`);
  }
  if (start < 0 || end < start) {
    throw new Error(`Transcript segment #${index} has invalid timestamp range [${start}, ${end}]`);
  }

  const rawWords = Array.isArray(raw.words) ? raw.words : [];
  const words = rawWords.map(normalizeWord).filter(Boolean);

  return {
    id: raw.id ?? index,
    start: Number(start.toFixed(3)),
    end: Number(end.toFixed(3)),
    text,
    ...(raw.speaker ? { speaker: String(raw.speaker) } : {}),
    words
  };
}

/**
 * Parse and normalize any supported ASR transcript JSON object.
 */
export function parseAsrTranscript(rawData, sourceLabel = 'memory') {
  if (!rawData || (typeof rawData !== 'object' && !Array.isArray(rawData))) {
    throw new Error(`Invalid ASR transcript JSON (${sourceLabel})`);
  }

  let rawSegments = null;
  let format = 'unknown';

  if (Array.isArray(rawData)) {
    rawSegments = rawData;
    format = 'segment_array';
  } else if (Array.isArray(rawData.segments)) {
    rawSegments = rawData.segments;
    format = 'whisper_segments';
  } else if (Array.isArray(rawData.turns)) {
    rawSegments = rawData.turns;
    format = 'elofocus_turns';
  } else if (Array.isArray(rawData.chunks)) {
    rawSegments = rawData.chunks;
    format = 'hf_chunks';
  } else {
    throw new Error(`Unsupported ASR JSON schema in ${sourceLabel}: expected segments[], turns[], chunks[], or array`);
  }

  const segments = rawSegments
    .map((seg, idx) => normalizeSegment(seg, idx))
    .filter((seg) => seg.text.length > 0)
    .sort((a, b) => a.start - b.start || a.end - b.end);

  if (segments.length === 0) {
    throw new Error(`ASR transcript (${sourceLabel}) contains zero non-empty timed segments`);
  }

  // Attach top-level words (e.g. OpenAI verbose_json top-level words[]) if segments lack words
  if (!Array.isArray(rawData) && Array.isArray(rawData.words) && rawData.words.length > 0) {
    const topWords = rawData.words.map(normalizeWord).filter(Boolean);
    if (topWords.length > 0 && segments.every((s) => s.words.length === 0)) {
      let wIdx = 0;
      for (const seg of segments) {
        while (wIdx < topWords.length && topWords[wIdx].end < seg.start - 0.1) wIdx++;
        let j = wIdx;
        while (j < topWords.length && topWords[j].start <= seg.end + 0.1) {
          seg.words.push(topWords[j]);
          j++;
        }
      }
    }
  }

  const lastEnd = segments.reduce((max, s) => Math.max(max, s.end), 0);
  const declaredDuration =
    (!Array.isArray(rawData) &&
      (toFiniteNumber(rawData.audioDurationSec) ??
        toFiniteNumber(rawData.durationSec) ??
        toFiniteNumber(rawData.duration))) ||
    null;

  const durationSec = Number(Math.max(lastEnd, declaredDuration ?? 0).toFixed(3));
  const wordCount = segments.reduce((sum, s) => sum + s.words.length, 0);

  return {
    source: sourceLabel,
    format,
    language: (!Array.isArray(rawData) && (rawData.language || rawData.lang)) || 'unknown',
    model: (!Array.isArray(rawData) && rawData.model) || 'imported-asr',
    durationSec,
    segmentCount: segments.length,
    hasWordTimestamps: wordCount > 0,
    wordCount,
    segments
  };
}

/**
 * Load a local ASR JSON file (supports ~ expansion for Mac review-delivery paths).
 */
export function loadAsrTranscriptFile(filePath) {
  const resolved = path.resolve(expandUserPath(filePath));
  if (!fs.existsSync(resolved)) {
    throw new Error(`ASR transcript file not found: ${resolved}`);
  }
  const raw = JSON.parse(fs.readFileSync(resolved, 'utf8'));
  return parseAsrTranscript(raw, resolved);
}

/**
 * Extract all transcript text spoken within [startSec, endSec].
 */
export function sliceTranscript(transcript, startSec, endSec) {
  const matched = transcript.segments.filter(
    (seg) => seg.end > startSec && seg.start < endSec
  );
  return {
    startSec,
    endSec,
    segments: matched,
    text: matched.map((s) => s.text).join(' ').replace(/\s+/g, ' ').trim()
  };
}

/**
 * Locate the exact timestamp (word-level if available, else segment start) when a cue phrase is first spoken
 * within [minSec, maxSec]. Returns null if not found.
 */
export function findCueTimestamp(transcript, patterns, { minSec = 0, maxSec = Infinity } = {}) {
  const regexes = (Array.isArray(patterns) ? patterns : [patterns]).map((p) =>
    p instanceof RegExp ? p : new RegExp(p, 'i')
  );

  for (const seg of transcript.segments) {
    if (seg.end < minSec || seg.start > maxSec) continue;
    const hitRe = regexes.find((re) => re.test(seg.text));
    if (!hitRe) continue;

    // Refine to exact word timestamp when word-level ASR timestamps exist.
    // Handles both English punctuation subtokens (["8", ".0"], ["hand", "-write"])
    // and Thai BPE subword tokens (["ก", "ล", "้", "อง"]) without inserting artificial spaces.
    if (seg.words.length > 0) {
      const tryMatchJoined = (compact) => {
        let joined = '';
        const spans = [];
        for (const w of seg.words) {
          const isThaiTok = /[\u0E00-\u0E7F]/.test(w.word);
          const isPunctCont = /^[.,;:!?%)\]\-']/.test(w.word);
          const prevEndedDash = joined.endsWith('-') || joined.endsWith('/');
          if (!compact && joined.length > 0 && !isThaiTok && !isPunctCont && !prevEndedDash) {
            joined += ' ';
          }
          const charStart = joined.length;
          joined += w.word;
          spans.push({ charStart, charEnd: joined.length, word: w });
        }
        const match = hitRe.exec(joined);
        if (!match) return null;
        const hitSpan =
          spans.find((sp) => match.index >= sp.charStart && match.index < sp.charEnd) ??
          spans.find((sp) => sp.charEnd > match.index);
        if (hitSpan && hitSpan.word.start <= maxSec) {
          return {
            sec: Number(Math.max(minSec, hitSpan.word.start).toFixed(3)),
            precision: 'word',
            matchedText: seg.text,
            segmentStart: seg.start,
            segmentEnd: seg.end
          };
        }
        return null;
      };

      const wordHit = tryMatchJoined(false) ?? tryMatchJoined(true);
      if (wordHit) return wordHit;
    }

    return {
      sec: Number(Math.max(minSec, seg.start).toFixed(3)),
      precision: 'segment',
      matchedText: seg.text,
      segmentStart: seg.start,
      segmentEnd: seg.end
    };
  }
  return null;
}

/**
 * Factual & numerical IELTS 2026 transcript audit.
 * Scans actual spoken segments for numerical/policy statements that require visual accuracy checks
 * (e.g. Listening transfer time 2m vs 10m, Writing weights 33%/67%, band rounding .25/.75,
 * IDP Writing on Paper 6 Oct 2026, approximate raw-to-band cutoffs, One Skill Retake 60 days).
 */
export function auditTranscriptFacts(transcript) {
  const checks = [
    {
      id: 'computer_only_claim',
      severity: 'warn',
      pattern: /(100%\s*computer|computer[- ]only|no paper option|ไม่มีแบบกระดาษเลย|สอบคอมพิวเตอร์เท่านั้น|ยกเลิกกระดาษทั้งหมด)/i,
      note: 'Check IDP Thailand 6 Oct 2026 IELTS on computer (Writing on Paper) exception: L/R on computer, Writing prompts on screen with handwritten paper answers, live Speaking (Academic & GT; UKVI remains on computer).'
    },
    {
      id: 'listening_transfer_time',
      severity: 'info',
      pattern: /(10\s*min|ten\s*min|2\s*min|two\s*min|สิบนาที|สองนาที|10\s*นาที|2\s*นาที)/i,
      note: 'Verify Listening review time: 2 minutes on IELTS on Computer (vs. 10 minutes transfer time on legacy paper tests).'
    },
    {
      id: 'band_rounding_rule',
      severity: 'info',
      pattern: /(\.25|\.75|จุด\s*25|จุด\s*75|\bround(s|ed|ing)?\b|ปัดขึ้น|ปัดเศษ)/i,
      note: 'Verify official IELTS Overall Band rounding: .25 rounds UP to .5, .75 rounds UP to the next whole band, .125/.625 round down.'
    },
    {
      id: 'raw_to_band_approx',
      severity: 'info',
      pattern: /(35\s*(out of|\/)\s*40|37\s*(out of|\/)\s*40|30\s*(out of|\/)\s*40|35\s*ข้อ|37\s*ข้อ|30\s*ข้อ)/i,
      note: 'Ensure visual labels raw-to-band cutoffs as approximate (varies slightly across test versions per ielts.org) and separates Academic vs. GT Reading.'
    },
    {
      id: 'writing_weight_words',
      severity: 'info',
      pattern: /(150\s*word|250\s*word|67%|33%|two[- ]thirds|one[- ]third|150\s*คำ|250\s*คำ|สองเท่า)/i,
      note: 'Verify Writing Task 1 (>=150 words, 1/3 weight, ~20m) and Task 2 (>=250 words, 2/3 weight, ~40m) within 60m total.'
    },
    {
      id: 'osr_60_days',
      severity: 'info',
      pattern: /(one skill retake|osr|60\s*day|60\s*วัน|สอบซ่อม)/i,
      note: 'Verify One Skill Retake rule: 1 skill within 60 days of original IELTS on Computer test.'
    }
  ];

  const findings = [];
  for (const seg of transcript.segments) {
    for (const check of checks) {
      if (check.pattern.test(seg.text)) {
        findings.push({
          checkId: check.id,
          severity: check.severity,
          start: seg.start,
          end: seg.end,
          text: seg.text,
          note: check.note
        });
      }
    }
  }
  return findings;
}
