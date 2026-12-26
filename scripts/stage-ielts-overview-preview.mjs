#!/usr/bin/env node
/**
 * Isolated Preview Stager for the QA-passed bilingual IELTS Overview video pair
 * (`ielts-master-overview-th.full.mp4` and `ielts-master-overview-en.full.mp4`).
 *
 * Strictly isolated:
 * - Writes ONLY into `qa-reports/preview-ielts-overview/` (gitignored).
 * - NEVER modifies `shared/video-release.json`, `functions/`, or `wrangler.toml`.
 * - NEVER deploys to production (`elofocus.com` / `main`).
 * - Reuses the exact established GMAT 8 MiB chunked media playback route
 *   (`/api/lesson-video?key=<key>&v=<sha>` -> `/video/<sha[:20]>/<part>.bin`),
 *   strictly respecting Cloudflare Pages' 25 MiB per-file limit, while preserving
 *   all 22 GMAT entries (with 307 fallback to `release.origin`).
 */

import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '..');
const CHUNK_SIZE = 8 * 1024 * 1024; // 8 MiB (matches production lesson-video.ts, well under 25 MiB Pages limit)
const PAGES_MAX_FILE_BYTES = 25 * 1024 * 1024;

const STAGE_DIR = path.join(REPO_ROOT, 'qa-reports', 'preview-ielts-overview');
const STAGE_DIST = path.join(STAGE_DIR, 'dist');
const STAGE_FUNCS = path.join(STAGE_DIR, 'functions', 'api');

const OVERVIEW_TARGETS = [
  {
    key: 'ielts-master-overview-th',
    lang: 'th',
    mp4: path.join(REPO_ROOT, 'qa-reports', 'renders', 'ielts-master-overview-th.full.mp4'),
    labelEn: 'IELTS 2026 Master Overview · Thai (Pilot Preview)',
    labelTh: 'ภาพรวม IELTS 2026 ฉบับเต็ม · ภาษาไทย (Pilot Preview)'
  },
  {
    key: 'ielts-master-overview-en',
    lang: 'en',
    mp4: path.join(REPO_ROOT, 'qa-reports', 'renders', 'ielts-master-overview-en.full.mp4'),
    labelEn: 'IELTS 2026 Master Overview · English (Pilot Preview)',
    labelTh: 'ภาพรวม IELTS 2026 ฉบับเต็ม · ภาษาอังกฤษ (Pilot Preview)'
  }
];

function probeDuration(mp4Path) {
  const out = execFileSync(
    'ffprobe',
    ['-v', 'error', '-show_entries', 'format=duration', '-of', 'default=noprint_wrappers=1:nokey=1', mp4Path],
    { encoding: 'utf8' }
  ).trim();
  return Number(Number(out).toFixed(3));
}

function sha256File(filePath) {
  const h = crypto.createHash('sha256');
  const fd = fs.openSync(filePath, 'r');
  const buf = Buffer.alloc(1024 * 1024);
  try {
    let n = 0;
    while ((n = fs.readSync(fd, buf, 0, buf.length, null)) > 0) {
      h.update(buf.subarray(0, n));
    }
  } finally {
    fs.closeSync(fd);
  }
  return h.digest('hex');
}

function chunkMp4(mp4Path, outRoot) {
  const stat = fs.statSync(mp4Path);
  const sha = sha256File(mp4Path);
  const duration = probeDuration(mp4Path);
  const prefix = sha.slice(0, 20);
  const chunkDir = path.join(outRoot, 'video', prefix);
  fs.mkdirSync(chunkDir, { recursive: true });

  const totalChunks = Math.ceil(stat.size / CHUNK_SIZE);
  const fd = fs.openSync(mp4Path, 'r');
  const buf = Buffer.alloc(CHUNK_SIZE);
  let maxChunkBytes = 0;
  try {
    for (let part = 0; part < totalChunks; part++) {
      const expected = Math.min(CHUNK_SIZE, stat.size - part * CHUNK_SIZE);
      const outPath = path.join(chunkDir, `${part}.bin`);
      if (fs.existsSync(outPath) && fs.statSync(outPath).size === expected) {
        maxChunkBytes = Math.max(maxChunkBytes, expected);
        continue;
      }
      const read = fs.readSync(fd, buf, 0, expected, part * CHUNK_SIZE);
      if (read !== expected) {
        throw new Error(`Short read on ${mp4Path} part ${part}: got ${read}, expected ${expected}`);
      }
      if (read >= PAGES_MAX_FILE_BYTES) {
        throw new Error(`Chunk ${part} exceeds 25 MiB Pages limit: ${read}`);
      }
      fs.writeFileSync(outPath, buf.subarray(0, read));
      maxChunkBytes = Math.max(maxChunkBytes, read);
    }
  } finally {
    fs.closeSync(fd);
  }
  return { sha, bytes: stat.size, chunks: totalChunks, duration, maxChunkBytes, chunkDir };
}

function main() {
  const repoDist = path.join(REPO_ROOT, 'dist');
  if (!fs.existsSync(path.join(repoDist, 'index.html'))) {
    throw new Error('dist/index.html missing — run npm run build first (outside active renders)');
  }

  fs.mkdirSync(STAGE_DIST, { recursive: true });
  fs.mkdirSync(STAGE_FUNCS, { recursive: true });

  // Copy static dist files (preserving already-chunked video/ dir for fast re-runs)
  for (const entry of fs.readdirSync(repoDist)) {
    if (entry === 'video') continue;
    fs.cpSync(path.join(repoDist, entry), path.join(STAGE_DIST, entry), { recursive: true, force: true });
  }

  // Merge existing production GMAT video-release.json + 2 isolated IELTS overview pilot entries
  const prodRelease = JSON.parse(fs.readFileSync(path.join(REPO_ROOT, 'shared', 'video-release.json'), 'utf8'));
  const previewVideos = { ...prodRelease.videos };
  const pilotManifest = {
    pilot: true,
    label: 'Pilot Preview · Isolated Chunked Playback (Non-Production)',
    chunkSizeBytes: CHUNK_SIZE,
    pagesPerFileLimitBytes: PAGES_MAX_FILE_BYTES,
    tracks: {}
  };

  for (const target of OVERVIEW_TARGETS) {
    if (!fs.existsSync(target.mp4)) {
      throw new Error(`Missing QA-passed overview MP4: ${target.mp4}`);
    }
    const meta = chunkMp4(target.mp4, STAGE_DIST);
    previewVideos[target.key] = {
      sha: meta.sha,
      bytes: meta.bytes,
      chunks: meta.chunks,
      duration: meta.duration
    };
    pilotManifest.tracks[target.lang] = {
      key: target.key,
      sha: meta.sha,
      bytes: meta.bytes,
      chunks: meta.chunks,
      duration: meta.duration,
      maxChunkBytes: meta.maxChunkBytes,
      labelEn: target.labelEn,
      labelTh: target.labelTh,
      videoUrl: `/api/lesson-video?key=${encodeURIComponent(target.key)}&v=${meta.sha}`
    };
    console.log(
      `[STAGE] ${target.key}: ${(meta.bytes / 1048576).toFixed(2)} MiB | ${meta.chunks} chunks (max ${(meta.maxChunkBytes / 1048576).toFixed(2)} MiB < 25 MiB) | ${meta.duration}s | sha=${meta.sha.slice(0, 16)}...`
    );
  }

  const previewRelease = {
    ...prodRelease,
    videos: previewVideos
  };
  fs.writeFileSync(
    path.join(STAGE_DIR, 'preview-video-release.json'),
    JSON.stringify(previewRelease, null, 2) + '\n',
    'utf8'
  );
  fs.writeFileSync(
    path.join(STAGE_DIST, 'ielts-overview-pilot.json'),
    JSON.stringify(pilotManifest, null, 2) + '\n',
    'utf8'
  );

  // Clone production functions/api/lesson-video.ts into isolated staging functions/ pointing to preview-video-release.json
  const prodFn = fs.readFileSync(path.join(REPO_ROOT, 'functions', 'api', 'lesson-video.ts'), 'utf8');
  const stageFn = prodFn.replace('../../shared/video-release.json', '../../preview-video-release.json');
  if (stageFn === prodFn) {
    throw new Error('Failed to rewrite video-release.json import in staged lesson-video.ts');
  }
  fs.writeFileSync(path.join(STAGE_FUNCS, 'lesson-video.ts'), stageFn, 'utf8');

  // Minimal isolated wrangler.toml for local wrangler pages dev (no production KV/D1 writes)
  fs.writeFileSync(
    path.join(STAGE_DIR, 'wrangler.toml'),
    'name = "elofocus-ielts-overview-pilot-preview"\ncompatibility_date = "2025-12-01"\npages_build_output_dir = "dist"\n',
    'utf8'
  );

  console.log(`[STAGE] Ready at ${STAGE_DIR}`);
  console.log(`[STAGE] Run locally: npx wrangler pages dev dist --port 8799 (cwd: ${STAGE_DIR})`);
}

main();
