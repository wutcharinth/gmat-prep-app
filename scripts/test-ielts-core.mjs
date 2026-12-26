import assert from 'node:assert/strict';
import fs from 'node:fs';
import crypto from 'node:crypto';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

import {
  loadManifest,
  planVideoQueue,
  validateSlideTimingContract
} from './render-lesson-videos.mjs';
import {
  academicReadingRawToBand,
  countWords,
  gtReadingRawToBand,
  listeningRawToBand,
  roundOverallBand
} from '../src/utils/ieltsScoring.ts';
import { IELTS_LR_LESSONS } from '../src/data/ieltsCurriculumListeningReading.ts';
import { IELTS_WS_LESSONS } from '../src/data/ieltsCurriculumWritingSpeaking.ts';
import {
  IELTS_LISTENING_DRILLS,
  IELTS_READING_DRILLS,
  IELTS_SPEAKING_PROMPTS,
  IELTS_WRITING_PROMPTS
} from '../src/data/ieltsPractice.ts';

const IELTS_LESSONS = [...IELTS_LR_LESSONS, ...IELTS_WS_LESSONS];
const getIeltsLessonsForTrack = (track) =>
  IELTS_LESSONS.filter((l) =>
    l.trackScope === 'SHARED' || (track === 'ACADEMIC' ? l.trackScope === 'ACADEMIC_ONLY' : l.trackScope === 'GT_ONLY')
  );

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '..');

test('Official IELTS overall band rounding follows exact .25 -> .5 and .75 -> +1.0 rules', () => {
  assert.equal(roundOverallBand(8.5, 8.0, 7.0, 7.5), 8.0); // 7.75 -> 8.0
  assert.equal(roundOverallBand(7.5, 7.0, 7.0, 7.5), 7.5); // 7.25 -> 7.5
  assert.equal(roundOverallBand(7.0, 7.0, 7.0, 7.5), 7.0); // 7.125 -> 7.0
  assert.equal(roundOverallBand(7.5, 7.5, 7.5, 8.0), 7.5); // 7.625 -> 7.5
  assert.equal(roundOverallBand(9.0, 9.0, 9.0, 9.0), 9.0);
});

test('Official raw-to-band conversion keeps Academic vs General Training Reading curves and 0/40 floor explicit', () => {
  assert.equal(listeningRawToBand(0), 0.0);
  assert.equal(academicReadingRawToBand(0), 0.0);
  assert.equal(gtReadingRawToBand(0), 0.0);
  assert.equal(listeningRawToBand(35), 8.0);
  assert.equal(academicReadingRawToBand(35), 8.0);
  assert.equal(gtReadingRawToBand(35), 7.0); // GT requires ~37/40 for Band 8.0
  assert.equal(gtReadingRawToBand(37), 8.0);
  assert.equal(countWords('  one two   three  '), 3);
});

test('All 10 IELTS lessons use isolated ielts-* IDs, bilingual copy, and explicit Academic/GT scopes', () => {
  assert.equal(IELTS_LESSONS.length, 10);
  const ids = new Set();
  for (const lesson of IELTS_LESSONS) {
    assert.ok(lesson.id.startsWith('ielts-'), `Lesson ${lesson.id} must start with ielts-`);
    assert.ok(!ids.has(lesson.id), `Duplicate lesson ID: ${lesson.id}`);
    ids.add(lesson.id);
    assert.ok(lesson.title.en.length > 10 && lesson.title.th.length > 10);
    assert.ok(lesson.mentalModel.en.length > 30 && lesson.mentalModel.th.length > 30);
    assert.ok(lesson.coreRules.length >= 3);
    assert.ok(lesson.workedExamples.length >= 1);
    assert.ok(lesson.quickCheck.length >= 1);
    for (const qc of lesson.quickCheck) {
      assert.ok(qc.correctIndex >= 0 && qc.correctIndex < qc.options.length);
    }
  }
  const acad = getIeltsLessonsForTrack('ACADEMIC');
  const gt = getIeltsLessonsForTrack('GENERAL_TRAINING');
  assert.ok(acad.some((l) => l.id === 'ielts-writing-t1-academic'));
  assert.ok(!acad.some((l) => l.id === 'ielts-writing-t1-gt'));
  assert.ok(gt.some((l) => l.id === 'ielts-writing-t1-gt'));
  assert.ok(!gt.some((l) => l.id === 'ielts-writing-t1-academic'));
});

test('Original IELTS practice bank covers Listening P1-4, Academic & GT Reading (TFNG + Summary + Heading), exact Writing models, Speaking P1-3', () => {
  assert.deepEqual(IELTS_LISTENING_DRILLS.map((d) => d.part), [1, 2, 3, 4]);
  const acadReading = IELTS_READING_DRILLS.find((d) => d.track === 'ACADEMIC');
  const gtReading = IELTS_READING_DRILLS.find((d) => d.track === 'GENERAL_TRAINING');
  assert.ok(acadReading && acadReading.questions.some((q) => q.type === 'SUMMARY'));
  assert.ok(gtReading && gtReading.questions.some((q) => q.type === 'HEADING'));

  assert.ok(IELTS_WRITING_PROMPTS.some((p) => p.task === 'TASK_1_ACADEMIC'));
  assert.ok(IELTS_WRITING_PROMPTS.some((p) => p.task === 'TASK_1_GT'));
  assert.ok(IELTS_WRITING_PROMPTS.some((p) => p.task === 'TASK_2'));
  for (const wp of IELTS_WRITING_PROMPTS) {
    const actualWords = countWords(wp.band8Model);
    assert.ok(
      actualWords >= wp.minWords,
      `${wp.id} Band 8.5 model (${actualWords}w) must meet minWords (${wp.minWords})`
    );
    const enMatch = wp.band8Strengths.en.match(/(\d+)\s+words/);
    if (enMatch) {
      assert.equal(Number(enMatch[1]), actualWords, `${wp.id} EN declared word count must match countWords()`);
    }
    const thMatch = wp.band8Strengths.th.match(/(\d+)\s+คำ/);
    if (thMatch) {
      assert.equal(Number(thMatch[1]), actualWords, `${wp.id} TH declared word count must match countWords()`);
    }
  }

  assert.deepEqual(IELTS_SPEAKING_PROMPTS.map((p) => p.part), [1, 2, 3]);
  const part2 = IELTS_SPEAKING_PROMPTS.find((p) => p.part === 2);
  const part3 = IELTS_SPEAKING_PROMPTS.find((p) => p.part === 3);
  assert.equal(part2.prepSec, 60);
  assert.equal(part3.prepSec, 0, 'Speaking Part 3 has no official prep countdown');
});

test('IELTS 22-track video manifest honors >=15s slide rule, real-audio gate, checkpointing & GMAT isolation', () => {
  const manifest = loadManifest('ielts');
  assert.equal(manifest.tracks.length, 22);
  assert.deepEqual(validateSlideTimingContract(manifest), []);

  const gmatRelease = JSON.parse(
    fs.readFileSync(path.join(REPO_ROOT, 'shared', 'video-release.json'), 'utf8')
  );
  const published = Object.keys(gmatRelease.videos);
  assert.equal(published.filter(key => !key.startsWith('ielts-')).length, 22, 'All 22 GMAT production videos must remain untouched');
  const ieltsPublished = published.filter(key => key.startsWith('ielts-'));
  assert.equal(ieltsPublished.length, 22);
  for (const key of ieltsPublished) {
    const video = gmatRelease.videos[key];
    assert.match(video.sha, /^[a-f0-9]{64}$/);
    assert.equal(video.chunks, Math.ceil(video.bytes / (8 * 1024 * 1024)));
    assert.ok(video.duration > 600, 'Published IELTS videos must be full episodes, not pilot clips');
  }

  const plan = planVideoQueue(
    manifest,
    {
      'ielts-master-overview': { lessonId: 'ielts-master-overview', sizeBytes: 12000000, uploadedAt: 100 },
      'ielts-master-overview-en': { lessonId: 'ielts-master-overview-en', sizeBytes: 13000000, uploadedAt: 200 },
      'ielts-listening-mechanics': { lessonId: 'ielts-listening-mechanics', sizeBytes: 11000000, uploadedAt: 999 },
      'ielts-listening-academic': { lessonId: 'ielts-listening-academic', sizeBytes: 11000000 }
    },
    new Set(['ielts-master-overview-en', 'ielts-listening-mechanics', 'ielts-listening-academic']),
    {
      tracks: {
        'ielts-video-listening-mechanics-th': { status: 'rendered_audio_synced', audioUploadedAt: 999 },
        'ielts-video-listening-academic-th': { status: 'rendered_audio_synced' }
      }
    }
  );
  const byKey = Object.fromEntries(plan.map((p) => [p.videoKey, p]));
  assert.equal(byKey['ielts-video-master-overview-th'].action, 'pending_transcript');
  assert.equal(byKey['ielts-video-master-overview-en'].action, 'ready_for_audio_sync');
  assert.equal(byKey['ielts-video-listening-mechanics-th'].action, 'skip_already_rendered');
  assert.equal(
    byKey['ielts-video-listening-academic-th'].action,
    'ready_for_audio_sync',
    'Missing uploadedAt must never falsely trigger skip_already_rendered via undefined === undefined'
  );
  assert.equal(byKey['ielts-video-listening-mechanics-en'].action, 'pending_real_audio');
});

test('Every shared IELTS listening drill has a fixed, source-aligned, integrity-checked neural recording', () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(REPO_ROOT,'docs/ielts-listening-recordings.json'),'utf8'));
  assert.equal(manifest.recordings.length, IELTS_LISTENING_DRILLS.length);
  for (const drill of IELTS_LISTENING_DRILLS) {
    const recording = manifest.recordings.find(r => r.id === drill.id);
    assert.ok(recording);
    assert.equal(recording.file, drill.id + '-v1.mp3');
    assert.deepEqual(recording.cues.map(c => ({speaker:c.speaker,line:c.text})),drill.transcriptCues.map(c => ({speaker:c.speaker,line:c.line})));
    assert.ok(recording.durationSeconds > 10 && recording.durationSeconds < drill.timeLimitSec);
    const binary = fs.readFileSync(path.join(REPO_ROOT,'public/ielts-listening',recording.file));
    assert.equal(crypto.createHash('sha256').update(binary).digest('hex'),recording.sha256);
    if (drill.part === 1 || drill.part === 3) assert.ok(new Set(recording.cues.map(c => c.voice)).size > 1);
  }
  const view = fs.readFileSync(path.join(REPO_ROOT,'src/views/IeltsPracticeView.tsx'),'utf8');
  assert.ok(!view.includes('speechSynthesis') && view.includes('new Audio('));
});
