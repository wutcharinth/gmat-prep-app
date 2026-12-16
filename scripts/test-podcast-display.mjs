import { test } from 'node:test';
import assert from 'node:assert/strict';
import { recordedAudioDuration } from '../shared/recordedAudioDuration.ts';
import { podcastDurationLabel, podcastFallbackLabel, podcastDownloadName } from '../src/utils/podcastDisplay.ts';

function mp4(version, seconds) {
  const bytes = new Uint8Array(version ? 60 : 48);
  const v = new DataView(bytes.buffer);
  const label = (offset, value) => bytes.set(new TextEncoder().encode(value), offset);
  v.setUint32(0, 12); label(4, 'ftyp');
  v.setUint32(12, bytes.length - 12); label(16, 'moov');
  v.setUint32(20, bytes.length - 20); label(24, 'mvhd');
  v.setUint8(28, version);
  if (version === 0) {
    v.setUint32(40, 1000);
    v.setUint32(44, seconds * 1000);
  } else {
    v.setUint32(48, 1000);
    v.setBigUint64(52, BigInt(seconds * 1000));
  }
  return bytes.buffer;
}

test('reads recording duration from short and long MP4 movie headers', () => {
  assert.equal(recordedAudioDuration(mp4(0, 1443)), 1443);
  assert.equal(recordedAudioDuration(mp4(1, 3929)), 3929);
  assert.equal(recordedAudioDuration(mp4(1, 3929).slice(0, 58)), undefined);
  assert.equal(recordedAudioDuration(new ArrayBuffer(0)), undefined);
});

test('reads WAV duration from its byte rate and audio length', () => {
  const bytes = new Uint8Array(44 + 16000);
  const v = new DataView(bytes.buffer);
  for (const [at, text] of [[0, 'RIFF'], [8, 'WAVE'], [12, 'fmt '], [36, 'data']]) {
    bytes.set(new TextEncoder().encode(text), at);
  }
  v.setUint32(4, bytes.length - 8, true);
  v.setUint32(16, 16, true);
  v.setUint32(28, 16000, true);
  v.setUint32(40, 16000, true);
  assert.equal(recordedAudioDuration(bytes.buffer), 1);
});

test('episode runtimes, fallbacks, and filenames use learner-facing copy', () => {
  assert.equal(podcastDurationLabel(2082, false), '34 min');
  assert.equal(podcastDurationLabel(2082, true), '34 นาที');
  assert.equal(podcastDurationLabel(undefined, false), undefined);
  assert.equal(podcastFallbackLabel(false), 'AI-generated on demand');
  assert.equal(podcastDownloadName('ep00', 'en', 'old-brand-recording.mp3'), 'elofocus-ep00-en.mp3');
});
