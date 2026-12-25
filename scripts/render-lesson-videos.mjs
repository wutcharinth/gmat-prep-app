#!/usr/bin/env node
/**
 * Generalized, checkpointed EloFocus lesson video pipeline (reuses Remotion + real NotebookLM audio).
 *
 * Strictly enforces:
 * - Zero synthetic narration, zero added background music, zero fabricated timestamps.
 * - Preserves existing GMAT shared/video-release.json production entries untouched.
 * - Tracks rendered vs. pending status explicitly in a resumable checkpoint file.
 *
 * Usage:
 *   node scripts/render-lesson-videos.mjs --exam ielts --mode status
 *   node scripts/render-lesson-videos.mjs --exam ielts --mode sync-audio --app-url https://elofocus.com
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '..');

export function loadManifest(exam = 'ielts') {
  const file = path.join(REPO_ROOT, 'shared', `${exam}-video-manifest.json`);
  if (!fs.existsSync(file)) {
    throw new Error(`Manifest not found: ${file}`);
  }
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

export function loadCheckpoint(checkpointPath) {
  if (!fs.existsSync(checkpointPath)) {
    return { schemaVersion: 1, updatedAt: null, tracks: {} };
  }
  return JSON.parse(fs.readFileSync(checkpointPath, 'utf8'));
}

export function saveCheckpoint(checkpointPath, data) {
  fs.mkdirSync(path.dirname(checkpointPath), { recursive: true });
  fs.writeFileSync(
    checkpointPath,
    JSON.stringify({ ...data, updatedAt: new Date().toISOString() }, null, 2) + '\n',
    'utf8'
  );
}

import { expandUserPath, loadAsrTranscriptFile } from './lib/asr-adapter.mjs';

export function hasLiveAudio(audioMeta) {
  if (!audioMeta || typeof audioMeta !== 'object') return false;
  return Boolean(
    audioMeta.sizeBytes > 0 ||
      audioMeta.bytes > 0 ||
      (typeof audioMeta.uploadedAt === 'number' && audioMeta.uploadedAt > 0)
  );
}

/**
 * Pure planner: classifies every manifest track into:
 * - skip_already_rendered
 * - ready_for_audio_sync (real NotebookLM audio AND real transcript verified)
 * - pending_transcript (real audio live, transcript still needed before narration-aligned render)
 * - pending_real_audio (real NotebookLM audio not uploaded yet)
 */
export function planVideoQueue(manifest, liveAudioMap, liveTranscriptSet, checkpoint) {
  const plan = [];
  for (const track of manifest.tracks) {
    const audioMeta = liveAudioMap[track.audioKey];
    const done = checkpoint.tracks?.[track.videoKey];
    if (
      Boolean(audioMeta?.uploadedAt) &&
      done?.status === 'rendered_audio_synced' &&
      done?.audioUploadedAt === audioMeta.uploadedAt
    ) {
      plan.push({
        videoKey: track.videoKey,
        episodeId: track.episodeId,
        lang: track.lang,
        audioKey: track.audioKey,
        action: 'skip_already_rendered',
        reason: 'Already rendered and verified for current audio version'
      });
      continue;
    }

    if (!hasLiveAudio(audioMeta)) {
      plan.push({
        videoKey: track.videoKey,
        episodeId: track.episodeId,
        lang: track.lang,
        audioKey: track.audioKey,
        action: 'pending_real_audio',
        previewAvailable: Array.isArray(track.slides) && track.slides.length > 0,
        reason: 'Awaiting user-authorized NotebookLM audio upload (never synthesize replacement audio)'
      });
      continue;
    }

    if (!liveTranscriptSet.has(track.audioKey)) {
      plan.push({
        videoKey: track.videoKey,
        episodeId: track.episodeId,
        lang: track.lang,
        audioKey: track.audioKey,
        action: 'pending_transcript',
        reason: 'Real audio live; import local Mac ASR JSON or run local ASR first (never use estimated timestamps)'
      });
      continue;
    }

    plan.push({
      videoKey: track.videoKey,
      episodeId: track.episodeId,
      lang: track.lang,
      audioKey: track.audioKey,
      action: 'ready_for_audio_sync',
      reason: 'Real NotebookLM audio + verbatim ASR transcript verified'
    });
  }
  return plan;
}

export function discoverLocalTranscripts(manifest, transcriptDir) {
  const verified = new Set();
  if (!transcriptDir) return verified;
  const resolvedDir = path.resolve(expandUserPath(transcriptDir));
  if (!fs.existsSync(resolvedDir)) return verified;

  for (const track of manifest.tracks) {
    const candidates = [
      path.join(resolvedDir, `${track.episodeId}-${track.lang}.transcript.json`),
      path.join(resolvedDir, `${track.audioKey}.transcript.json`),
      path.join(resolvedDir, `${track.episodeId}-${track.lang}.json`)
    ];
    for (const candidate of candidates) {
      if (!fs.existsSync(candidate)) continue;
      try {
        const parsed = loadAsrTranscriptFile(candidate);
        if (parsed.segmentCount > 0) {
          verified.add(track.audioKey);
          break;
        }
      } catch {
        // invalid or partial JSON; keep pending_transcript
      }
    }
  }
  return verified;
}

export function validateSlideTimingContract(manifest) {
  const minSec = manifest.minSlideDurationSec ?? 15;
  const errors = [];
  for (const track of manifest.tracks) {
    if (!Array.isArray(track.slides)) continue;
    for (const slide of track.slides) {
      if (typeof slide.durationSec !== 'number' || (slide.durationSec < minSec && !slide.speechWarranted)) {
        errors.push(`${track.videoKey}/${slide.id}: durationSec=${slide.durationSec} < ${minSec}s`);
      }
    }
  }
  return errors;
}

async function fetchLiveAudioMap(appUrl) {
  const resp = await fetch(`${appUrl}/api/lesson-audio?list=1`, {
    headers: { 'User-Agent': 'EloFocus-Video-Pipeline/1.0' }
  });
  if (!resp.ok) throw new Error(`Audio list failed with HTTP ${resp.status}`);
  const data = await resp.json();
  const map = Object.create(null);
  for (const item of data.items ?? []) {
    map[item.lessonId] = item;
  }
  return map;
}

async function fetchLiveTranscriptSet(appUrl, audioKeys) {
  const verified = new Set();
  for (const key of audioKeys) {
    try {
      const resp = await fetch(`${appUrl}/api/lesson-transcript?lessonId=${encodeURIComponent(key)}`, {
        headers: { 'User-Agent': 'EloFocus-Video-Pipeline/1.0' }
      });
      if (!resp.ok) continue;
      const data = await resp.json();
      if (Array.isArray(data?.turns) && data.turns.length > 0 && data.turns.every((t) => typeof t.startSec === 'number')) {
        verified.add(key);
      }
    } catch {
      // ignore offline transcript probe failure
    }
  }
  return verified;
}

async function main() {
  const args = process.argv.slice(2);
  const getArg = (flag, fallback) => {
    const i = args.indexOf(flag);
    return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
  };
  const exam = getArg('--exam', 'ielts');
  const mode = getArg('--mode', 'status');
  const appUrl = getArg('--app-url', process.env.ELOFOCUS_APP_URL || 'https://elofocus.com');
  const transcriptDir = getArg('--transcript-dir', process.env.ELOFOCUS_TRANSCRIPT_DIR || '');
  const checkpointPath = path.join(REPO_ROOT, 'qa-reports', 'video-checkpoints', `${exam}-checkpoint.json`);

  const manifest = loadManifest(exam);
  const timingErrors = validateSlideTimingContract(manifest);
  if (timingErrors.length > 0) {
    console.error('Slide timing contract violations:\n' + timingErrors.join('\n'));
    process.exit(1);
  }

  const checkpoint = loadCheckpoint(checkpointPath);
  let liveAudioMap = Object.create(null);
  let liveTranscriptSet = discoverLocalTranscripts(manifest, transcriptDir);
  if (mode === 'status' || mode === 'sync-audio') {
    try {
      liveAudioMap = await fetchLiveAudioMap(appUrl);
      const presentKeys = manifest.tracks
        .map((t) => t.audioKey)
        .filter((k) => hasLiveAudio(liveAudioMap[k]) && !liveTranscriptSet.has(k));
      if (presentKeys.length > 0) {
        const remoteTranscripts = await fetchLiveTranscriptSet(appUrl, presentKeys);
        for (const k of remoteTranscripts) liveTranscriptSet.add(k);
      }
    } catch (err) {
      console.error(`Warning: Could not reach ${appUrl} (${err.message}); treating audio map as offline.`);
    }
  }

  const plan = planVideoQueue(manifest, liveAudioMap, liveTranscriptSet, checkpoint);
  if (mode === 'sync-audio' || mode === 'preview') {
    const nextTracks = { ...(checkpoint.tracks || {}) };
    for (const item of plan) {
      if (item.action !== 'skip_already_rendered') {
        nextTracks[item.videoKey] = {
          status: item.action,
          previewAvailable: Boolean(item.previewAvailable),
          checkedAt: new Date().toISOString()
        };
      }
    }
    saveCheckpoint(checkpointPath, { ...checkpoint, tracks: nextTracks });
  }

  const summary = {
    exam,
    totalTracks: plan.length,
    renderedAudioSynced: plan.filter((p) => p.action === 'skip_already_rendered').length,
    readyForAudioSync: plan.filter((p) => p.action === 'ready_for_audio_sync').length,
    pendingTranscript: plan.filter((p) => p.action === 'pending_transcript').length,
    pendingRealAudio: plan.filter((p) => p.action === 'pending_real_audio').length,
    silentPreviewsReady: plan.filter((p) => p.previewAvailable).length
  };

  console.log(JSON.stringify({ summary, plan }, null, 2));
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
