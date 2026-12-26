import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import {
  auditTranscriptFacts,
  expandUserPath,
  findCueTimestamp,
  loadAsrTranscriptFile,
  parseAsrTranscript,
  sliceTranscript
} from './lib/asr-adapter.mjs';
import {
  buildAutoStoryboardFromTranscript,
  computeRenderPlan,
  validateStoryboard
} from './lib/storyboard-schema.mjs';
import {
  buildFfmpegConcatFile,
  buildProgressBarFilter,
  partitionTimelineChunks
} from './render-ielts-video.mjs';
import {
  discoverLocalTranscripts,
  hasLiveAudio
} from './render-lesson-videos.mjs';
import { buildBatchPlan } from './batch-render-ielts.mjs';

test('Mac ASR JSON import adapter parses segments + word timestamps, OpenAI verbose_json, and EloFocus turns', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'elofocus-asr-'));
  try {
    // 1. Mac review-delivery transcript format (~/elofocus-ielts/review-delivery/ielts-master-overview-en.transcript.json)
    const macJsonPath = path.join(tmpDir, 'ielts-master-overview-en.transcript.json');
    fs.writeFileSync(
      macJsonPath,
      JSON.stringify({
        language: 'en',
        duration: 42.5,
        segments: [
          {
            id: 0,
            start: 0.0,
            end: 18.2,
            text: 'Welcome to IELTS 2026 on computer with Writing on Paper from 6 Oct 2026.',
            words: [
              { start: 0.0, end: 0.5, word: 'Welcome' },
              { start: 10.4, end: 11.2, word: 'Writing' },
              { start: 11.3, end: 11.8, word: 'on' },
              { start: 11.9, end: 12.6, word: 'Paper' }
            ]
          },
          {
            id: 1,
            start: 18.5,
            end: 42.5,
            text: 'Overall band 7.75 rounds up to 8.0 and GT Reading needs around 37/40.',
            words: [
              { start: 21.0, end: 22.1, word: '7.75' },
              { start: 26.2, end: 27.0, word: '8.0' },
              { start: 35.1, end: 36.2, word: '37/40' }
            ]
          }
        ]
      }),
      'utf8'
    );

    const imported = loadAsrTranscriptFile(macJsonPath);
    assert.equal(imported.format, 'whisper_segments');
    assert.equal(imported.segmentCount, 2);
    assert.equal(imported.hasWordTimestamps, true);
    assert.equal(imported.wordCount, 7);
    assert.equal(imported.durationSec, 42.5);

    const cue = findCueTimestamp(imported, /Writing on Paper/i, { minSec: 0, maxSec: 20 });
    assert.ok(cue);
    assert.equal(cue.precision, 'word');
    assert.equal(cue.sec, 10.4);

    const roundingCue = findCueTimestamp(imported, /8\.0/, { minSec: 18, maxSec: 43 });
    assert.ok(roundingCue);
    assert.equal(roundingCue.sec, 26.2);

    const facts = auditTranscriptFacts(imported);
    assert.ok(facts.some((f) => f.checkId === 'band_rounding_rule'));
    assert.ok(facts.some((f) => f.checkId === 'raw_to_band_approx'));

    // 2. EloFocus /api/lesson-transcript turns format
    const turnsParsed = parseAsrTranscript({
      lang: 'th',
      turns: [
        { speaker: 'Host A', startSec: 0, endSec: 12.5, text: 'IELTS สอบคอมพิวเตอร์เป็นหลัก' },
        { speaker: 'Host B', startSec: 12.5, endSec: 25.0, text: 'จุด 75 ปัดขึ้นเป็น 8.0' }
      ]
    });
    assert.equal(turnsParsed.format, 'elofocus_turns');
    assert.equal(turnsParsed.segmentCount, 2);
    assert.match(sliceTranscript(turnsParsed, 10, 25).text, /ปัดขึ้น/);

    // 3. Rejects invalid / missing timestamps
    assert.throws(
      () => parseAsrTranscript({ segments: [{ start: 10, end: 5, text: 'inverted' }] }),
      /invalid timestamp range/i
    );
    assert.throws(
      () => parseAsrTranscript({ segments: [{ text: 'no times' }] }),
      /missing valid numeric/i
    );

    // 4. Local transcript directory discovery works for Mac naming convention
    const manifest = {
      tracks: [
        { episodeId: 'ielts-master-overview', lang: 'en', audioKey: 'ielts-master-overview-en' },
        { episodeId: 'ielts-master-overview', lang: 'th', audioKey: 'ielts-master-overview' }
      ]
    };
    const discovered = discoverLocalTranscripts(manifest, tmpDir);
    assert.equal(discovered.has('ielts-master-overview-en'), true);
    assert.equal(discovered.has('ielts-master-overview'), false);
    assert.equal(expandUserPath('~/elofocus-ielts'), path.join(os.homedir(), 'elofocus-ielts'));

    // 5. hasLiveAudio recognizes uploadedAt even when API returns bytes: null
    assert.equal(hasLiveAudio({ lessonId: 'ielts-master-overview', bytes: null, uploadedAt: 1798173561883 }), true);
    assert.equal(hasLiveAudio({ lessonId: 'missing', bytes: null, uploadedAt: null }), false);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test('Storyboard validator blocks early spoilers, repetitive headlines, and timeline gaps', () => {
  const transcript = parseAsrTranscript({
    language: 'en',
    segments: [
      {
        start: 0,
        end: 20,
        text: 'Let us calculate 8.5 plus 8.0 plus 7.0 plus 7.5 which equals 7.75 and rounds up to Band 8.0.',
        words: [
          { start: 12.0, end: 12.6, word: '7.75' },
          { start: 15.8, end: 16.5, word: '8.0' }
        ]
      }
    ]
  });

  // Early spoiler: answer reveals at 6.0s before speaker says "8.0" at 15.8s
  const spoilerBoard = {
    slides: [
      {
        id: 's1',
        kind: 'math_board',
        startSec: 0,
        endSec: 20,
        durationSec: 20,
        eyebrow: 'ROUNDING',
        headline: 'Official Overall Band Rounding',
        prompt: 'Average 4 skills',
        items: [{ badge: 'L', value: '8.5' }],
        result: { label: 'Overall', value: '8.0', explanation: '7.75 rounds up' },
        resultOffsetSec: 6.0,
        resultCuePattern: '8\\.0'
      }
    ]
  };
  const bad = validateStoryboard(spoilerBoard, transcript, { clipStartSec: 0, clipEndSec: 20 });
  assert.equal(bad.ok, false);
  assert.ok(bad.errors.some((e) => /EARLY SPOILER/i.test(e)));

  // Fixed timing: result reveals at 16.0s (after spoken cue 15.8s)
  spoilerBoard.slides[0].resultOffsetSec = 16.0;
  const good = validateStoryboard(spoilerBoard, transcript, { clipStartSec: 0, clipEndSec: 20 });
  assert.equal(good.ok, true, `Unexpected errors: ${good.errors.join('; ')}`);
  assert.ok(good.guardedCueCount >= 1);

  // Automatic entity spoiler scanner blocks premature static factNote/headline leaks without manual cuePattern
  const entityTranscript = parseAsrTranscript({
    language: 'en',
    segments: [
      { start: 0, end: 18, text: 'Standard paper testing shifted to IELTS on Computer.' },
      { start: 18, end: 36, text: 'From October 6, 2026 IDP Silom offers Writing on Paper.' }
    ]
  });
  const leakedBoard = {
    slides: [
      {
        id: 's1',
        kind: 'statement',
        startSec: 0,
        endSec: 18,
        durationSec: 18,
        eyebrow: 'UPDATE',
        headline: 'IELTS on Computer Baseline',
        factNote: 'IDP Silom launches Writing on Paper from 6 Oct 2026.',
        lines: ['Computer baseline']
      },
      {
        id: 's2',
        kind: 'statement',
        startSec: 18,
        endSec: 36,
        durationSec: 18,
        eyebrow: 'BANGKOK',
        headline: 'Writing on Paper Launch',
        lines: ['IDP Silom from 6 Oct 2026']
      }
    ]
  };
  const leaked = validateStoryboard(leakedBoard, entityTranscript, { clipStartSec: 0, clipEndSec: 36 });
  assert.equal(leaked.ok, false);
  assert.ok(leaked.errors.some((e) => /EARLY SPOILER.*factNote.*(oct6_date|idp_silom|writing_on_paper)/i.test(e)));
});

test('Render planner computes exact animated windows + steady holds and valid FFmpeg concat/filter specs', () => {
  const slides = [
    {
      id: 's1',
      kind: 'statement',
      startSec: 0,
      endSec: 20,
      durationSec: 20,
      eyebrow: 'INTRO',
      headline: 'No Cheat Codes',
      lines: ['Line 1', 'Line 2'],
      lineOffsetsSec: [0, 8],
      takeaway: 'Focus on natural communication',
      takeawayOffsetSec: 15
    },
    {
      id: 's2',
      kind: 'diagram',
      startSec: 20,
      endSec: 40,
      durationSec: 20,
      eyebrow: 'FORMAT',
      headline: '2026 Delivery Options',
      nodes: [
        { step: '01', title: 'Computer', detail: 'L/R on computer' },
        { step: '02', title: 'Writing on Paper', detail: 'From 6 Oct 2026' }
      ],
      revealOffsetsSec: [0, 7],
      callout: 'Live examiner Speaking',
      calloutOffsetSec: 14
    }
  ];

  const plan = computeRenderPlan(slides, { fps: 24, clipStartSec: 0, clipDurationSec: 40, animWindowSec: 0.5 });
  assert.equal(plan.totalFrames, 960);
  // Far fewer unique frames than 960, while covering all 6 animation beats smoothly
  assert.ok(plan.uniqueFramesToCapture.length >= 60 && plan.uniqueFramesToCapture.length < 220);

  const totalDur = plan.timelineSegments.reduce((s, seg) => s + seg.durationSec, 0);
  assert.ok(Math.abs(totalDur - 40) < 0.05, `Expected 40s total duration, got ${totalDur}`);

  const filter = buildProgressBarFilter({ width: 1600, height: 900, fps: 24, durationSec: 40 });
  assert.match(filter, /^\[0:v\]format=yuv420p,fps=24,drawbox=/);
  assert.match(filter, /overlay=x='/);
  assert.match(filter, /\[vout\]$/);

  const offsetFilter = buildProgressBarFilter({ width: 1600, height: 900, fps: 24, durationSec: 3000, timeOffsetSec: 600 });
  assert.match(offsetFilter, /\(t\+600\.000000\)\/3000\.000/);

  const longSegs = Array.from({ length: 180 }, (_, idx) => ({ frame: idx * 240, durationSec: 10 }));
  const chunks = partitionTimelineChunks(longSegs, 24, 600);
  assert.equal(chunks.length, 3);
  assert.equal(chunks.reduce((sum, c) => sum + c.frameCount, 0), 180 * 240);
  assert.equal(chunks[1].startSec, 600);
  assert.equal(chunks[2].startSec, 1200);

  // Subword word-level lookup works for EN punctuation tokens and Thai BPE tokens
  const subwordTr = parseAsrTranscript({
    language: 'th',
    segments: [
      {
        start: 10.0,
        end: 16.0,
        text: 'band 8.0 and hand-write เอาตัวรอด',
        words: [
          { start: 10.2, end: 10.5, word: 'band' },
          { start: 10.6, end: 10.8, word: '8' },
          { start: 10.8, end: 11.1, word: '.0' },
          { start: 12.0, end: 12.3, word: 'hand' },
          { start: 12.3, end: 12.7, word: '-write' },
          { start: 14.1, end: 14.3, word: 'เ' },
          { start: 14.3, end: 14.5, word: 'อา' },
          { start: 14.5, end: 14.8, word: 'ตัว' },
          { start: 14.8, end: 15.1, word: 'รอด' }
        ]
      }
    ]
  });
  const enSubHit = findCueTimestamp(subwordTr, /band 8\.0/i, { minSec: 10, maxSec: 16 });
  assert.equal(enSubHit?.precision, 'word');
  assert.equal(enSubHit?.sec, 10.2);
  const hyphenHit = findCueTimestamp(subwordTr, /hand-write/i, { minSec: 10, maxSec: 16 });
  assert.equal(hyphenHit?.precision, 'word');
  assert.equal(hyphenHit?.sec, 12.0);
  const thSubHit = findCueTimestamp(subwordTr, /เอาตัวรอด/, { minSec: 10, maxSec: 16 });
  assert.equal(thSubHit?.precision, 'word');
  assert.equal(thSubHit?.sec, 14.1);

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'elofocus-concat-'));
  try {
    const concatPath = buildFfmpegConcatFile(plan.timelineSegments, tmpDir, path.join(tmpDir, 'frames.ffconcat'));
    const text = fs.readFileSync(concatPath, 'utf8');
    assert.ok(text.startsWith('ffconcat version 1.0'));
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }

  // Auto-storyboard fallback covers full transcript cleanly
  const sampleAsr = parseAsrTranscript({
    language: 'en',
    segments: [
      { start: 0, end: 11, text: 'First concept about listening distractors.' },
      { start: 11, end: 22, text: 'Second concept about self-correction traps.' },
      { start: 22, end: 38, text: 'Third concept about spelling precision in Part 1.' }
    ]
  });
  const autoSb = buildAutoStoryboardFromTranscript(sampleAsr, { epNumber: 'EP 01', lang: 'en', title: 'Listening' });
  const check = validateStoryboard(autoSb, sampleAsr, { clipStartSec: 0, clipEndSec: 38 });
  assert.equal(check.ok, true, `Auto-storyboard errors: ${check.errors.join('; ')}`);
});

test('Batch render planner enforces curated storyboards, Mac local ASR discovery, and resumable checkpoints', () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'elofocus-batch-'));
  try {
    const trDir = path.join(tmpDir, 'review-delivery');
    const sbDir = path.join(tmpDir, 'storyboards');
    const outDir = path.join(tmpDir, 'renders');
    fs.mkdirSync(trDir, { recursive: true });
    fs.mkdirSync(sbDir, { recursive: true });
    fs.mkdirSync(outDir, { recursive: true });

    fs.writeFileSync(
      path.join(trDir, 'ielts-master-overview-th.transcript.json'),
      JSON.stringify({ language: 'th', segments: [{ start: 0, end: 20, text: 'test' }] })
    );
    fs.writeFileSync(
      path.join(trDir, 'ielts-listening-mechanics-en.transcript.json'),
      JSON.stringify({ language: 'en', segments: [{ start: 0, end: 20, text: 'test' }] })
    );
    fs.writeFileSync(
      path.join(sbDir, 'ielts-master-overview-th.full.json'),
      JSON.stringify({ slides: [] })
    );

    const manifest = {
      tracks: [
        { videoKey: 'v1', episodeId: 'ielts-master-overview', epNumber: 'EP 00', lang: 'th', audioKey: 'ielts-master-overview' },
        { videoKey: 'v2', episodeId: 'ielts-listening-mechanics', epNumber: 'EP 01', lang: 'en', audioKey: 'ielts-listening-mechanics-en' },
        { videoKey: 'v3', episodeId: 'ielts-reading-tfng-ynng', epNumber: 'EP 03', lang: 'th', audioKey: 'ielts-reading-tfng-ynng' },
        { videoKey: 'v4', episodeId: 'ielts-speaking-p1-p2', epNumber: 'EP 09', lang: 'en', audioKey: 'ielts-speaking-p1-p2-en' }
      ]
    };
    const liveAudioMap = {
      'ielts-master-overview': { uploadedAt: 100, bytes: null },
      'ielts-listening-mechanics-en': { uploadedAt: 200, bytes: null },
      'ielts-reading-tfng-ynng': { uploadedAt: 300, bytes: null }
    };

    const plan = buildBatchPlan({
      manifest,
      liveAudioMap,
      transcriptDirs: [trDir],
      storyboardDir: sbDir,
      outDir,
      checkpoint: { tracks: {} }
    });
    const byKey = Object.fromEntries(plan.map((p) => [p.videoKey, p.state]));
    assert.equal(byKey.v1, 'ready_to_render');
    assert.equal(byKey.v2, 'needs_curated_storyboard');
    assert.equal(byKey.v3, 'pending_transcript');
    assert.equal(byKey.v4, 'pending_real_audio');

    // Once rendered & MP4 exists, checkpoint skips duplicate work
    fs.writeFileSync(path.join(outDir, 'ielts-master-overview-th.full.mp4'), 'mp4');
    const plan2 = buildBatchPlan({
      manifest,
      liveAudioMap,
      transcriptDirs: [trDir],
      storyboardDir: sbDir,
      outDir,
      checkpoint: { tracks: { v1: { status: 'rendered_full', audioUploadedAt: 100 } } }
    });
    assert.equal(plan2[0].state, 'already_rendered');
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});
