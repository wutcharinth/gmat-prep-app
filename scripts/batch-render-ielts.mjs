#!/usr/bin/env node
/**
 * Scalable, checkpointed batch workflow for all 22 EloFocus IELTS synchronized 16:9 videos.
 *
 * Strictly enforces:
 * - Curated transcript-grounded storyboards only by default (never silently renders generic
 *   auto-storyboards unless --allow-auto-draft is explicitly passed for draft previews).
 * - Original published NotebookLM audio read-only (never generates audio, never uploads to prod).
 * - Directly consumes Mac local ASR JSONs (e.g. ~/elofocus-ielts/review-delivery/*.transcript.json)
 *   without re-transcribing.
 * - Preserves resumable per-episode status in qa-reports/video-checkpoints/ielts-batch-checkpoint.json.
 *
 * Usage:
 *   node scripts/batch-render-ielts.mjs --mode status --transcript-dir ~/elofocus-ielts/review-delivery
 *   node scripts/batch-render-ielts.mjs --mode render --transcript-dir ~/elofocus-ielts/review-delivery --workers 4
 *   node scripts/batch-render-ielts.mjs --mode render --only ielts-master-overview --langs th,en --workers 2
 */

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { expandUserPath, loadAsrTranscriptFile } from './lib/asr-adapter.mjs';
import { hasLiveAudio, loadCheckpoint, loadManifest, saveCheckpoint } from './render-lesson-videos.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '..');

export function resolveLocalTranscript(track, transcriptDirs) {
  for (const dir of transcriptDirs) {
    if (!dir) continue;
    const resolved = path.resolve(expandUserPath(dir));
    if (!fs.existsSync(resolved)) continue;
    const candidates = [
      path.join(resolved, `${track.episodeId}-${track.lang}.transcript.json`),
      path.join(resolved, `${track.episodeId}-${track.lang}.full.transcript.json`),
      path.join(resolved, `${track.audioKey}.transcript.json`),
      path.join(resolved, `${track.episodeId}-${track.lang}.json`)
    ];
    for (const c of candidates) {
      if (!fs.existsSync(c)) continue;
      try {
        const parsed = loadAsrTranscriptFile(c);
        if (parsed.segmentCount > 0) {
          return { path: c, durationSec: parsed.durationSec, segments: parsed.segmentCount, words: parsed.wordCount };
        }
      } catch {
        // ignore partial/invalid transcript
      }
    }
  }
  return null;
}

export function resolveCuratedStoryboard(track, storyboardDir) {
  const dir = path.resolve(expandUserPath(storyboardDir));
  const candidates = [
    path.join(dir, `${track.episodeId}-${track.lang}.full.json`),
    path.join(dir, `${track.episodeId}-${track.lang}.json`)
  ];
  for (const c of candidates) {
    if (fs.existsSync(c)) return c;
  }
  return null;
}

export function buildBatchPlan({
  manifest,
  liveAudioMap,
  transcriptDirs,
  storyboardDir,
  outDir,
  checkpoint,
  onlyEpisodes = null,
  langs = null
}) {
  const items = [];
  for (const track of manifest.tracks) {
    if (onlyEpisodes && !onlyEpisodes.has(track.episodeId) && !onlyEpisodes.has(track.audioKey)) continue;
    if (langs && !langs.has(track.lang)) continue;

    const audioMeta = liveAudioMap[track.audioKey] || null;
    const audioLive = hasLiveAudio(audioMeta);
    const transcript = resolveLocalTranscript(track, transcriptDirs);
    const storyboard = resolveCuratedStoryboard(track, storyboardDir);
    const outMp4 = path.join(path.resolve(expandUserPath(outDir)), `${track.episodeId}-${track.lang}.full.mp4`);
    const prev = checkpoint.tracks?.[track.videoKey];

    let state = 'pending_real_audio';
    if (!audioLive) {
      state = 'pending_real_audio';
    } else if (!transcript) {
      state = 'pending_transcript';
    } else if (!storyboard) {
      state = 'needs_curated_storyboard';
    } else if (
      prev?.status === 'rendered_full' &&
      prev?.audioUploadedAt === audioMeta?.uploadedAt &&
      fs.existsSync(outMp4)
    ) {
      state = 'already_rendered';
    } else {
      state = 'ready_to_render';
    }

    items.push({
      videoKey: track.videoKey,
      episodeId: track.episodeId,
      epNumber: track.epNumber,
      lang: track.lang,
      audioKey: track.audioKey,
      audioLive,
      audioUploadedAt: audioMeta?.uploadedAt ?? null,
      transcriptPath: transcript?.path ?? null,
      transcriptDurationSec: transcript?.durationSec ?? null,
      storyboardPath: storyboard,
      outMp4,
      state
    });
  }
  return items;
}

async function fetchLiveAudioMap(appUrl) {
  const resp = await fetch(`${appUrl}/api/lesson-audio?list=1`, {
    headers: { 'User-Agent': 'EloFocus-Batch-Renderer/2.0' }
  });
  if (!resp.ok) throw new Error(`HTTP ${resp.status} fetching ${appUrl}/api/lesson-audio?list=1`);
  const data = await resp.json();
  const map = Object.create(null);
  for (const item of data.items ?? []) {
    map[item.lessonId] = item;
  }
  return map;
}

async function main() {
  const args = process.argv.slice(2);
  const getArg = (flag, fallback) => {
    const i = args.indexOf(flag);
    return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
  };
  const hasFlag = (flag) => args.includes(flag);

  const mode = getArg('--mode', 'status');
  const appUrl = getArg('--app-url', process.env.ELOFOCUS_APP_URL || 'https://elofocus.com');
  const transcriptDirArg = getArg('--transcript-dir', process.env.ELOFOCUS_TRANSCRIPT_DIR || '');
  const audioDirArg = getArg('--audio-dir', process.env.ELOFOCUS_AUDIO_DIR || '');
  const storyboardDir = getArg('--storyboard-dir', path.join(REPO_ROOT, 'shared', 'storyboards'));
  const outDir = getArg('--out-dir', path.join(REPO_ROOT, 'qa-reports', 'renders'));
  const workers = Math.max(1, Number(getArg('--workers', '2')) || 2);
  const onlyArg = getArg('--only', '');
  const langsArg = getArg('--langs', '');
  const force = hasFlag('--force');
  const resume = hasFlag('--resume');

  const onlyEpisodes = onlyArg ? new Set(onlyArg.split(',').map((s) => s.trim()).filter(Boolean)) : null;
  const langs = langsArg ? new Set(langsArg.split(',').map((s) => s.trim()).filter(Boolean)) : null;
  const transcriptDirs = [
    transcriptDirArg,
    path.join(REPO_ROOT, 'qa-reports', 'transcripts')
  ].filter(Boolean);

  const manifest = loadManifest('ielts');
  const checkpointPath = path.join(REPO_ROOT, 'qa-reports', 'video-checkpoints', 'ielts-batch-checkpoint.json');
  const checkpoint = loadCheckpoint(checkpointPath);
  const liveAudioMap = await fetchLiveAudioMap(appUrl);

  const plan = buildBatchPlan({
    manifest,
    liveAudioMap,
    transcriptDirs,
    storyboardDir,
    outDir,
    checkpoint,
    onlyEpisodes,
    langs
  });

  const summary = {
    totalSelected: plan.length,
    audioLive: plan.filter((p) => p.audioLive).length,
    alreadyRendered: plan.filter((p) => p.state === 'already_rendered').length,
    readyToRender: plan.filter((p) => p.state === 'ready_to_render').length,
    needsCuratedStoryboard: plan.filter((p) => p.state === 'needs_curated_storyboard').length,
    pendingTranscript: plan.filter((p) => p.state === 'pending_transcript').length,
    pendingRealAudio: plan.filter((p) => p.state === 'pending_real_audio').length
  };

  if (mode === 'status') {
    console.log(JSON.stringify({ summary, plan }, null, 2));
    return;
  }

  if (mode !== 'render') {
    throw new Error(`Unknown --mode ${mode}; expected status or render`);
  }

  const queue = plan.filter((p) => p.state === 'ready_to_render' || (force && p.state === 'already_rendered'));
  if (queue.length === 0) {
    console.log('[BATCH] Nothing ready to render. Current summary:', JSON.stringify(summary, null, 2));
    return;
  }

  // Build frontend dist once before batch rendering
  execFileSync('npm', ['run', 'build'], { cwd: REPO_ROOT, stdio: 'inherit' });

  for (const item of queue) {
    console.log(`\n[BATCH] Rendering ${item.videoKey} (${item.epNumber} ${item.lang.toUpperCase()}) -> ${item.outMp4}`);
    const localAudioCandidates = audioDirArg
      ? [
          path.join(path.resolve(expandUserPath(audioDirArg)), `${item.episodeId}-${item.lang}.m4a`),
          path.join(path.resolve(expandUserPath(audioDirArg)), `${item.audioKey}.m4a`)
        ]
      : [];
    const localAudio = localAudioCandidates.find((p) => fs.existsSync(p));

    const renderArgs = [
      path.join(REPO_ROOT, 'scripts', 'render-ielts-video.mjs'),
      '--episode', item.episodeId,
      '--lang', item.lang,
      ...(localAudio
        ? ['--audio', localAudio]
        : ['--audio-url', `${appUrl}/api/lesson-audio?lessonId=${encodeURIComponent(item.audioKey)}`]),
      '--transcript', item.transcriptPath,
      '--storyboard', item.storyboardPath,
      '--width', '1600',
      '--height', '900',
      '--fps', '24',
      '--workers', String(workers),
      '--skip-build',
      ...(resume ? ['--resume'] : []),
      '--out', item.outMp4
    ];

    execFileSync('node', renderArgs, { cwd: REPO_ROOT, stdio: 'inherit' });
    checkpoint.tracks = checkpoint.tracks || {};
    checkpoint.tracks[item.videoKey] = {
      status: 'rendered_full',
      audioUploadedAt: item.audioUploadedAt,
      storyboardPath: item.storyboardPath,
      transcriptPath: item.transcriptPath,
      outMp4: item.outMp4,
      renderedAt: new Date().toISOString()
    };
    saveCheckpoint(checkpointPath, checkpoint);
  }

  console.log(`\n[BATCH] Finished rendering ${queue.length} full video(s). Checkpoint saved to ${checkpointPath}`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
