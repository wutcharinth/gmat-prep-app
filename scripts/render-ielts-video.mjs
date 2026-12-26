#!/usr/bin/env node
/**
 * Real synchronized 16:9 animated MP4 video renderer for EloFocus IELTS (and GMAT) lessons.
 *
 * Key guarantees:
 * - Uses ONLY real original NotebookLM audio (never synthetic TTS, never added music).
 * - Accepts Mac local ASR JSONs directly (e.g. ~/elofocus-ielts/review-delivery/*.transcript.json)
 *   without re-transcribing, OR runs local free faster-whisper via --auto-transcribe.
 * - Never writes to production, never modifies GMAT shared/video-release.json.
 * - Enforces spoiler-guard validation against actual ASR timestamps before rendering.
 * - Renders smooth 24fps React/Remotion transitions + progressive reveals in headless Chromium,
 *   overlays a continuous 24fps EloFocus progress bar in FFmpeg, and muxes original audio.
 *
 * Usage:
 *   node scripts/render-ielts-video.mjs \
 *     --episode ielts-master-overview --lang th \
 *     --audio qa-reports/audio/ielts-master-overview-th.m4a \
 *     --transcript ~/elofocus-ielts/review-delivery/ielts-master-overview-th.transcript.json \
 *     --storyboard shared/storyboards/ielts-master-overview-th.pilot.json \
 *     --start-sec 0 --duration-sec 180 \
 *     --out qa-reports/renders/ielts-master-overview-th.pilot.mp4
 */

import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { execFileSync, spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

function runProcessAsync(cmd, args, opts = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn(cmd, args, { stdio: 'inherit', ...opts });
    child.on('error', reject);
    child.on('close', (code) => {
      if (code === 0) resolve();
      else reject(new Error(`${cmd} exited with code ${code}`));
    });
  });
}
import {
  auditTranscriptFacts,
  expandUserPath,
  loadAsrTranscriptFile
} from './lib/asr-adapter.mjs';
import {
  buildAutoStoryboardFromTranscript,
  computeRenderPlan,
  validateStoryboard
} from './lib/storyboard-schema.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = path.resolve(__dirname, '..');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.json': 'application/json; charset=utf-8'
};

export function probeMedia(filePath) {
  const out = execFileSync(
    'ffprobe',
    [
      '-v', 'error',
      '-show_entries', 'format=duration,size,bit_rate,format_name',
      '-show_entries', 'stream=codec_type,codec_name,width,height,r_frame_rate,pix_fmt,sample_rate,channels',
      '-of', 'json',
      filePath
    ],
    { encoding: 'utf8' }
  );
  const parsed = JSON.parse(out);
  return {
    durationSec: Number(parsed.format?.duration || 0),
    sizeBytes: Number(parsed.format?.size || 0),
    bitRate: Number(parsed.format?.bit_rate || 0),
    formatName: parsed.format?.format_name || '',
    streams: parsed.streams || []
  };
}

function startStaticDistServer(distDir) {
  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      try {
        const u = new URL(req.url || '/', 'http://127.0.0.1');
        let relPath = decodeURIComponent(u.pathname);
        if (relPath === '/' || !path.extname(relPath)) {
          relPath = '/index.html';
        }
        const safePath = path.normalize(path.join(distDir, relPath));
        if (!safePath.startsWith(distDir) || !fs.existsSync(safePath)) {
          res.writeHead(404);
          res.end('Not found');
          return;
        }
        const ext = path.extname(safePath).toLowerCase();
        res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
        fs.createReadStream(safePath).pipe(res);
      } catch (err) {
        res.writeHead(500);
        res.end(String(err));
      }
    });
    server.on('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, port: addr.port });
    });
  });
}

async function downloadAudioReadOnly(audioUrl, cachePath) {
  if (fs.existsSync(cachePath) && fs.statSync(cachePath).size > 10000) {
    console.log(`[AUDIO] Reusing cached read-only audio: ${cachePath}`);
    return cachePath;
  }
  fs.mkdirSync(path.dirname(cachePath), { recursive: true });
  console.log(`[AUDIO] Downloading read-only audio from ${audioUrl} ...`);
  const resp = await fetch(audioUrl, {
    headers: { 'User-Agent': 'EloFocus-Video-Renderer/2.0' }
  });
  if (!resp.ok) {
    throw new Error(`Read-only audio fetch failed (${resp.status}) for ${audioUrl}`);
  }
  const buf = Buffer.from(await resp.arrayBuffer());
  fs.writeFileSync(cachePath, buf);
  return cachePath;
}

export function buildFfmpegConcatFile(timelineSegments, framesDir, concatPath) {
  const lines = ['ffconcat version 1.0'];
  for (const seg of timelineSegments) {
    const file = path.join(framesDir, `frame_${String(seg.frame).padStart(6, '0')}.png`);
    lines.push(`file '${file.replace(/'/g, "'\\''")}'`);
    lines.push(`duration ${seg.durationSec.toFixed(6)}`);
  }
  // FFmpeg concat demuxer requires repeating the final file so its duration is respected
  if (timelineSegments.length > 0) {
    const last = timelineSegments[timelineSegments.length - 1];
    const lastFile = path.join(framesDir, `frame_${String(last.frame).padStart(6, '0')}.png`);
    lines.push(`file '${lastFile.replace(/'/g, "'\\''")}'`);
  }
  fs.writeFileSync(concatPath, lines.join('\n') + '\n', 'utf8');
  return concatPath;
}

export function buildProgressBarFilter({ width, height, fps, durationSec, timeOffsetSec = 0 }) {
  const marginX = Math.round(((86 / 1920) * width) / 2) * 2;
  const barW = width - marginX * 2;
  const barH = Math.max(8, Math.round(((14 / 1080) * height) / 2) * 2);
  const barY = Math.round((height - Math.round((36 / 1080) * height) - barH) / 2) * 2;
  const dur = Math.max(0.1, durationSec).toFixed(3);
  const tExpr = timeOffsetSec > 0 ? `(t+${timeOffsetSec.toFixed(6)})` : 't';
  return [
    `[0:v]format=yuv420p,fps=${fps},drawbox=x=${marginX}:y=${barY}:w=${barW}:h=${barH}:color=0xf3e1d8@1:t=fill[bg]`,
    `color=c=0x9c4b36:s=${barW}x${barH}:r=${fps},format=yuv420p[bar]`,
    `[bg][bar]overlay=x='${marginX}-${barW}+round(${barW}*min(1,${tExpr}/${dur}))':y=${barY}:shortest=1[ov]`,
    `[ov]drawbox=x=0:y=${barY - 2}:w=${marginX}:h=${barH + 4}:color=0xfbf6f2@1:t=fill[vout]`
  ].join(';');
}

export function partitionTimelineChunks(timelineSegments, fps, maxChunkSec = 600) {
  const chunks = [];
  let curSegs = [];
  let curFrames = 0;
  let chunkStartFrames = 0;
  const maxFrames = Math.max(fps * 60, Math.round(maxChunkSec * fps));

  for (const seg of timelineSegments) {
    const segFrames = Math.max(1, Math.round(seg.durationSec * fps));
    if (curSegs.length > 0 && curFrames + segFrames > maxFrames) {
      chunks.push({
        index: chunks.length,
        startFrames: chunkStartFrames,
        frameCount: curFrames,
        startSec: chunkStartFrames / fps,
        durationSec: curFrames / fps,
        segments: curSegs
      });
      chunkStartFrames += curFrames;
      curSegs = [];
      curFrames = 0;
    }
    curSegs.push(seg);
    curFrames += segFrames;
  }

  if (curSegs.length > 0) {
    chunks.push({
      index: chunks.length,
      startFrames: chunkStartFrames,
      frameCount: curFrames,
      startSec: chunkStartFrames / fps,
      durationSec: curFrames / fps,
      segments: curSegs
    });
  }
  return chunks;
}

function parseCliArgs(argv) {
  const opts = {
    episode: 'ielts-master-overview',
    lang: 'th',
    audio: '',
    audioUrl: '',
    transcript: '',
    storyboard: '',
    out: '',
    startSec: 0,
    durationSec: 0,
    width: 1600,
    height: 900,
    fps: 24,
    animWindowSec: 0.5,
    workers: 2,
    resume: false,
    timeBudgetSec: 0,
    autoTranscribe: false,
    autoStoryboard: false,
    fullFrames: false,
    skipBuild: false,
    keepWorkdir: false
  };

  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    const next = () => argv[++i];
    if (a === '--episode') opts.episode = next();
    else if (a === '--lang') opts.lang = next();
    else if (a === '--audio') opts.audio = next();
    else if (a === '--audio-url') opts.audioUrl = next();
    else if (a === '--transcript') opts.transcript = next();
    else if (a === '--storyboard') opts.storyboard = next();
    else if (a === '--out') opts.out = next();
    else if (a === '--start-sec') opts.startSec = Number(next());
    else if (a === '--duration-sec') opts.durationSec = Number(next());
    else if (a === '--width') opts.width = Number(next());
    else if (a === '--height') opts.height = Number(next());
    else if (a === '--fps') opts.fps = Number(next());
    else if (a === '--anim-window-sec') opts.animWindowSec = Number(next());
    else if (a === '--workers') opts.workers = Math.max(1, Number(next()) || 1);
    else if (a === '--resume') opts.resume = true;
    else if (a === '--time-budget-sec') opts.timeBudgetSec = Math.max(0, Number(next()) || 0);
    else if (a === '--auto-transcribe') opts.autoTranscribe = true;
    else if (a === '--auto-storyboard') opts.autoStoryboard = true;
    else if (a === '--full-frames') opts.fullFrames = true;
    else if (a === '--skip-build') opts.skipBuild = true;
    else if (a === '--keep-workdir') opts.keepWorkdir = true;
    else if (a === '--help' || a === '-h') {
      console.log(`Usage: node scripts/render-ielts-video.mjs [options]
  --episode <id>           Episode ID (default: ielts-master-overview)
  --lang <th|en>           Language (default: th)
  --audio <path>           Local audio file (supports ~ expansion)
  --audio-url <url>        Read-only audio URL (cached under qa-reports/audio/)
  --transcript <path>      Local ASR JSON (supports Mac ~/elofocus-ielts/review-delivery/*.transcript.json)
  --auto-transcribe        Run local free faster-whisper if --transcript is omitted
  --storyboard <path>      Hand-curated ASR-aligned storyboard JSON
  --auto-storyboard        Generate starter ASR-aligned storyboard from transcript
  --start-sec <sec>        Clip start offset in seconds (default: 0)
  --duration-sec <sec>     Clip duration in seconds (0 = full audio length)
  --width <px>             Output width (default: 1600, matching live GMAT 16:9)
  --height <px>            Output height (default: 900)
  --fps <n>                Frames per second (default: 24)
  --workers <n>            Parallel Chromium capture workers (default: 2)
  --resume                 Reuse existing captured frames in workdir if present
  --out <path.mp4>         Output MP4 file path (required)
  --skip-build             Reuse existing dist/ build
  --full-frames            Capture every single frame instead of animation-window + hold mode`);
      process.exit(0);
    }
  }
  return opts;
}

async function main() {
  const opts = parseCliArgs(process.argv.slice(2));
  if (!opts.out) {
    throw new Error('Missing required --out <output.mp4>');
  }

  const outMp4 = path.resolve(expandUserPath(opts.out));
  fs.mkdirSync(path.dirname(outMp4), { recursive: true });
  const workDir = path.join(path.dirname(outMp4), `.work_${path.basename(outMp4, '.mp4')}`);
  fs.mkdirSync(workDir, { recursive: true });

  // 1. Resolve original audio (local file or read-only GET cache)
  let audioPath = '';
  if (opts.audio) {
    audioPath = path.resolve(expandUserPath(opts.audio));
    if (!fs.existsSync(audioPath)) {
      throw new Error(`Audio file not found: ${audioPath}`);
    }
  } else if (opts.audioUrl) {
    const cacheFile = path.join(REPO_ROOT, 'qa-reports', 'audio', `${opts.episode}-${opts.lang}.m4a`);
    audioPath = await downloadAudioReadOnly(opts.audioUrl, cacheFile);
  } else {
    throw new Error('Provide either --audio <local-file> or --audio-url <read-only-url>');
  }

  const audioInfo = probeMedia(audioPath);
  if (!(audioInfo.durationSec > 1)) {
    throw new Error(`Invalid audio duration (${audioInfo.durationSec}s) for ${audioPath}`);
  }
  const clipStartSec = Math.max(0, opts.startSec);
  const clipDurationSec =
    opts.durationSec > 0
      ? Math.min(opts.durationSec, Math.max(1, audioInfo.durationSec - clipStartSec))
      : Math.max(1, audioInfo.durationSec - clipStartSec);
  const clipEndSec = Number((clipStartSec + clipDurationSec).toFixed(3));
  const isTrimmed = clipStartSec > 0.01 || clipEndSec < audioInfo.durationSec - 0.5;

  console.log(
    `[RENDER] Episode=${opts.episode} lang=${opts.lang} audio=${audioInfo.durationSec.toFixed(2)}s clip=[${clipStartSec}s..${clipEndSec}s] (${clipDurationSec.toFixed(2)}s)`
  );

  // 2. Resolve real ASR transcript (Mac local-file import adapter OR local faster-whisper)
  let transcriptPath = opts.transcript ? path.resolve(expandUserPath(opts.transcript)) : '';
  if (!transcriptPath) {
    if (!opts.autoTranscribe) {
      throw new Error('Provide --transcript <local-asr-json> (e.g. Mac review-delivery JSON) or pass --auto-transcribe');
    }
    transcriptPath = path.join(workDir, `${opts.episode}-${opts.lang}.transcript.json`);
    const asrArgs = [
      path.join(REPO_ROOT, 'scripts', 'transcribe-local-asr.py'),
      '--audio', audioPath,
      '--lang', opts.lang,
      '--start-sec', String(clipStartSec),
      '--duration-sec', String(clipDurationSec),
      '--out', transcriptPath
    ];
    execFileSync('python3', asrArgs, { stdio: 'inherit' });
  }
  const transcript = loadAsrTranscriptFile(transcriptPath);
  const factFindings = auditTranscriptFacts(transcript);
  console.log(
    `[ASR] Imported ${transcript.format} (${transcript.segmentCount} segments, ${transcript.wordCount} words, duration=${transcript.durationSec}s, factChecks=${factFindings.length})`
  );

  // 3. Load and validate storyboard against real ASR transcript
  let storyboard;
  if (opts.storyboard) {
    const sbPath = path.resolve(expandUserPath(opts.storyboard));
    storyboard = JSON.parse(fs.readFileSync(sbPath, 'utf8'));
  } else if (opts.autoStoryboard) {
    storyboard = buildAutoStoryboardFromTranscript(transcript, {
      epNumber: opts.episode.includes('overview') ? 'EP 00' : opts.episode,
      lang: opts.lang,
      title: opts.episode,
      clipStartSec,
      clipDurationSec
    });
  } else {
    throw new Error('Provide --storyboard <storyboard.json> or --auto-storyboard');
  }

  const validation = validateStoryboard(storyboard, transcript, {
    clipStartSec,
    clipEndSec
  });
  if (validation.warnings.length > 0) {
    console.warn('[STORYBOARD WARNINGS]\n' + validation.warnings.map((w) => '  - ' + w).join('\n'));
  }
  if (!validation.ok) {
    throw new Error('Storyboard validation failed:\n' + validation.errors.map((e) => '  - ' + e).join('\n'));
  }
  console.log(
    `[STORYBOARD] Validated ${storyboard.slides.length} narration-synced slides (0 errors, ${validation.guardedCueCount} spoiler-guarded cues verified)`
  );

  // 4. Build dist/ if needed and serve locally on 127.0.0.1
  const distDir = path.join(REPO_ROOT, 'dist');
  if (!opts.skipBuild || !fs.existsSync(path.join(distDir, 'index.html'))) {
    console.log('[BUILD] Building frontend bundle (npm run build) for headless Chromium renderer...');
    execFileSync('npm', ['run', 'build'], { cwd: REPO_ROOT, stdio: 'inherit' });
  }

  // 5. Compute animation-window + steady-hold capture plan
  const plan = computeRenderPlan(storyboard.slides, {
    fps: opts.fps,
    clipStartSec,
    clipDurationSec,
    animWindowSec: opts.animWindowSec,
    fullFrameMode: opts.fullFrames
  });
  console.log(
    `[PLAN] Total frames=${plan.totalFrames} @ ${opts.fps}fps | Unique Chromium frames=${plan.uniqueFramesToCapture.length} | Concat segments=${plan.timelineSegments.length}`
  );

  const framesDir = path.join(workDir, 'frames');
  if (!opts.resume) {
    fs.rmSync(framesDir, { recursive: true, force: true });
  }
  fs.mkdirSync(framesDir, { recursive: true });

  const { server, port } = await startStaticDistServer(distDir);
  try {
    const jobPath = path.join(workDir, 'capture-job.json');
    const trackProps = {
      epNumber: storyboard.epNumber || 'EP 00',
      lang: storyboard.lang || opts.lang,
      title: storyboard.title || opts.episode,
      subtitle: '',
      targetBadge: storyboard.targetBadge || 'Band 8.0+',
      headerLabel:
        storyboard.headerLabel ||
        (opts.lang === 'th'
          ? `IELTS  /  ${storyboard.epNumber || 'ภาพรวม'}  •  TH`
          : `IELTS  /  ${storyboard.epNumber || 'OVERVIEW'}  •  EN`),
      slides: storyboard.slides,
      hideProgressBar: true,
      clipStartSec,
      clipDurationSec,
      fps: opts.fps,
      totalFrames: plan.totalFrames
    };
    fs.writeFileSync(
      jobPath,
      JSON.stringify(
        {
          url: `http://127.0.0.1:${port}/?videoRender=1`,
          width: opts.width,
          height: opts.height,
          workers: opts.workers,
          resume: opts.resume,
          trackProps,
          frames: plan.uniqueFramesToCapture,
          outDir: framesDir
        },
        null,
        2
      ),
      'utf8'
    );

    await runProcessAsync('python3', [path.join(REPO_ROOT, 'scripts', 'lib', 'capture-frames.py'), jobPath]);
  } finally {
    server.close();
  }

  // 6. Encode 16:9 H.264 MP4 with continuous 24fps progress bar + ONLY original audio
  const encodeStartMs = Date.now();
  if (clipDurationSec > 900) {
    const partsDir = path.join(workDir, 'parts');
    fs.mkdirSync(partsDir, { recursive: true });
    const chunks = partitionTimelineChunks(plan.timelineSegments, opts.fps, 400);
    const partFiles = [];

    console.log(
      `[FFMPEG] Chunked resumable encode: ${chunks.length} parts (${opts.width}x${opts.height} @ ${opts.fps}fps) -> ${outMp4}`
    );
    let encodedThisRun = 0;
    for (const chunk of chunks) {
      const partMp4 = path.join(partsDir, `part_${String(chunk.index).padStart(3, '0')}.mp4`);
      const partTmp = `${partMp4}.tmp.mp4`;
      partFiles.push(partMp4);

      if (opts.resume && fs.existsSync(partMp4) && fs.statSync(partMp4).size > 50_000) {
        console.log(
          `[FFMPEG] Part ${chunk.index + 1}/${chunks.length} resumed (${chunk.startSec.toFixed(1)}s..${(chunk.startSec + chunk.durationSec).toFixed(1)}s)`
        );
        continue;
      }

      const elapsedSec = (Date.now() - encodeStartMs) / 1000;
      if (opts.timeBudgetSec > 0 && encodedThisRun > 0 && elapsedSec >= opts.timeBudgetSec) {
        console.log(
          `[FFMPEG] Time budget (${opts.timeBudgetSec}s) reached cleanly after ${chunk.index}/${chunks.length} parts. Re-run with --resume to continue.`
        );
        process.exit(2);
      }

      const chunkConcat = buildFfmpegConcatFile(
        chunk.segments,
        framesDir,
        path.join(partsDir, `part_${String(chunk.index).padStart(3, '0')}.ffconcat`)
      );
      const chunkFilter = buildProgressBarFilter({
        width: opts.width,
        height: opts.height,
        fps: opts.fps,
        durationSec: clipDurationSec,
        timeOffsetSec: chunk.startSec
      });
      const t0 = Date.now();
      const partArgs = [
        '-y',
        '-loglevel', 'warning',
        '-f', 'concat',
        '-safe', '0',
        '-i', chunkConcat,
        '-filter_complex', chunkFilter,
        '-map', '[vout]',
        '-an',
        '-c:v', 'libx264',
        '-preset', 'ultrafast',
        '-crf', '22',
        '-pix_fmt', 'yuv420p',
        '-r', String(opts.fps),
        '-fps_mode', 'cfr',
        '-video_track_timescale', String(opts.fps * 1000),
        '-g', String(opts.fps * 10),
        '-t', chunk.durationSec.toFixed(6),
        partTmp
      ];
      execFileSync('ffmpeg', partArgs, { stdio: 'inherit' });
      fs.renameSync(partTmp, partMp4);
      encodedThisRun += 1;
      console.log(
        `[FFMPEG] Part ${chunk.index + 1}/${chunks.length} done (${chunk.startSec.toFixed(1)}s..${(chunk.startSec + chunk.durationSec).toFixed(1)}s) in ${((Date.now() - t0) / 1000).toFixed(1)}s`
      );
    }

    const partsConcat = path.join(partsDir, 'parts.ffconcat');
    fs.writeFileSync(
      partsConcat,
      ['ffconcat version 1.0', ...partFiles.map((f) => `file '${f.replace(/'/g, "'\\''")}'`)].join('\n') + '\n',
      'utf8'
    );
    const muxArgs = [
      '-y',
      '-loglevel', 'warning',
      '-f', 'concat',
      '-safe', '0',
      '-i', partsConcat,
      ...(isTrimmed ? ['-ss', clipStartSec.toFixed(3), '-t', clipDurationSec.toFixed(3)] : []),
      '-i', audioPath,
      '-map', '0:v:0',
      '-map', '1:a:0',
      '-c:v', 'copy',
      ...(isTrimmed ? ['-c:a', 'aac', '-b:a', '96k'] : ['-c:a', 'copy']),
      '-movflags', '+faststart',
      ...(isTrimmed ? ['-shortest'] : []),
      outMp4
    ];
    console.log(`[FFMPEG] Lossless mux (${chunks.length} video parts + original AAC) -> ${outMp4}`);
    execFileSync('ffmpeg', muxArgs, { stdio: 'inherit' });
  } else {
    const concatPath = buildFfmpegConcatFile(plan.timelineSegments, framesDir, path.join(workDir, 'frames.ffconcat'));
    const filterComplex = buildProgressBarFilter({
      width: opts.width,
      height: opts.height,
      fps: opts.fps,
      durationSec: clipDurationSec
    });

    const ffArgs = [
      '-y',
      '-loglevel', 'warning',
      '-f', 'concat',
      '-safe', '0',
      '-i', concatPath,
      ...(isTrimmed ? ['-ss', clipStartSec.toFixed(3), '-t', clipDurationSec.toFixed(3)] : []),
      '-i', audioPath,
      '-filter_complex', filterComplex,
      '-map', '[vout]',
      '-map', '1:a:0',
      '-c:v', 'libx264',
      '-preset', 'superfast',
      '-tune', 'stillimage',
      '-crf', '21',
      '-pix_fmt', 'yuv420p',
      '-r', String(opts.fps),
      '-fps_mode', 'cfr',
      ...(isTrimmed ? ['-c:a', 'aac', '-b:a', '96k'] : ['-c:a', 'copy']),
      '-movflags', '+faststart',
      ...(isTrimmed ? ['-shortest'] : []),
      outMp4
    ];

    console.log(`[FFMPEG] Encoding synchronized ${opts.width}x${opts.height} @ ${opts.fps}fps MP4 -> ${outMp4}`);
    execFileSync('ffmpeg', ffArgs, { stdio: 'inherit' });
  }

  const outInfo = probeMedia(outMp4);
  const qaManifestPath = outMp4.replace(/\.mp4$/i, '.qa-manifest.json');
  const qaManifest = {
    schemaVersion: 2,
    renderedAt: new Date().toISOString(),
    episodeId: opts.episode,
    lang: opts.lang,
    audioPolicy: 'original_notebooklm_only_zero_music_zero_synthetic_tts',
    inputs: {
      audioPath,
      audioDurationSec: audioInfo.durationSec,
      transcriptPath,
      transcriptFormat: transcript.format,
      transcriptHasWordTimestamps: transcript.hasWordTimestamps,
      storyboardPath: opts.storyboard || 'auto-generated-from-asr'
    },
    clip: {
      startSec: clipStartSec,
      endSec: clipEndSec,
      durationSec: clipDurationSec,
      isTrimmed
    },
    output: {
      mp4Path: outMp4,
      ...outInfo
    },
    renderStats: {
      width: opts.width,
      height: opts.height,
      fps: opts.fps,
      totalFrames: plan.totalFrames,
      uniqueCapturedFrames: plan.uniqueFramesToCapture.length,
      concatSegments: plan.timelineSegments.length
    },
    factualAuditFindings: factFindings,
    beats: validation.beats
  };
  fs.writeFileSync(qaManifestPath, JSON.stringify(qaManifest, null, 2) + '\n', 'utf8');

  if (!opts.keepWorkdir) {
    fs.rmSync(workDir, { recursive: true, force: true });
  }

  console.log(
    `[DONE] Rendered ${outMp4} (${(outInfo.sizeBytes / 1024 / 1024).toFixed(2)} MB, ${outInfo.durationSec.toFixed(2)}s) | QA manifest: ${qaManifestPath}`
  );
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main().catch((err) => {
    console.error(err);
    process.exit(1);
  });
}
