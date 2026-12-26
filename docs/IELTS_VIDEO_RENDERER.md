# EloFocus Synchronized 16:9 IELTS Video Renderer

Reusable offline video pipeline for rendering narration-synced `1600x900 @ 24fps` (16:9 H.264 `yuv420p` + lossless original AAC) EloFocus teaching videos from **real published NotebookLM recordings** and **real local ASR transcripts**.

## Strict Safety & Quality Rules
- **Original Audio Only:** Uses only real published/recorded NotebookLM audio (zero synthetic TTS, zero added music). Full-length renders stream-copy (`-c:a copy`) the original AAC track bit-for-bit.
- **Zero Production Writes:** Reads audio read-only (`GET`) or from local files; never uploads to Cloudflare KV/Pages and never touches GMAT `shared/video-release.json`, `functions/`, or `wrangler.toml`.
- **Mac Local ASR Adapter ([`scripts/lib/asr-adapter.mjs`](file:///home/antigravity/wutcharinth/gmat-prep-app/scripts/lib/asr-adapter.mjs)):** Imports Mac ASR JSONs directly (`~/elofocus-ielts/review-delivery/*.transcript.json`, Whisper `segments+words`, OpenAI `verbose_json`, or EloFocus `/api/lesson-transcript` turns) with **zero re-transcription**.
- **Enforced Spoiler-Guard & Monotonic Sync ([`scripts/lib/storyboard-schema.mjs`](file:///home/antigravity/wutcharinth/gmat-prep-app/scripts/lib/storyboard-schema.mjs)):** Automatically verifies non-finite/null offset rejection, monotonic sequential reveals, conclusion-after-inputs (`calloutOffsetSec`, `answerOffsetSec`, `resultOffsetSec`), `highlightOffsetSec <= stepOffsetsSec[0]`, and word-level first-mention spoiler checks across EN punctuation subtokens and Thai BPE tokens before rendering.
- **Resumable Parallel Capture & Chunked Encoding ([`scripts/render-ielts-video.mjs`](file:///home/antigravity/wutcharinth/gmat-prep-app/scripts/render-ielts-video.mjs)):** Parallel multi-process Chromium frame capture (`--workers N`, atomic PNG caching with `--resume`) plus frame-exact chunked FFmpeg encoding (`400s` parts with `timeOffsetSec` seamless 24fps terracotta progress bar and lossless `-c:v copy -c:a copy` final mux) so long 30–60 minute renders never lose progress.

---

## Prerequisites (macOS or Linux)
1. Node.js 20+, `npm ci`, and `ffmpeg` / `ffprobe` (`brew install ffmpeg` on macOS).
2. Python 3.10+ with Playwright Chromium:
   ```bash
   python3 -m pip install playwright
   python3 -m playwright install chromium
   ```
3. *(Optional — only needed if transcribing without existing Mac ASR JSONs)*:
   ```bash
   python3 -m pip install faster-whisper
   ```

---

## Reproducible Local Commands (macOS Using Existing Mac ASR JSONs)

### 1. Check Scalable Batch Status Across All 22 IELTS Tracks (Read-Only)
Inspects live published audio at `https://elofocus.com/api/lesson-audio?list=1`, local Mac ASR JSONs in `~/elofocus-ielts/review-delivery`, and curated storyboards in `shared/storyboards/`:
```bash
node scripts/batch-render-ielts.mjs \
  --mode status \
  --app-url https://elofocus.com \
  --transcript-dir ~/elofocus-ielts/review-delivery
```

### 2. Render Full-Length QA-Verified Overview Videos on Mac (Zero Re-Transcription)
**Full Thai Overview (`1698.52s` / 28m 18s · 61 curated slides):**
```bash
node scripts/render-ielts-video.mjs \
  --episode ielts-master-overview \
  --lang th \
  --audio-url "https://elofocus.com/api/lesson-audio?lessonId=ielts-master-overview" \
  --transcript ~/elofocus-ielts/review-delivery/ielts-master-overview-th.transcript.json \
  --storyboard shared/storyboards/ielts-master-overview-th.full.json \
  --width 1600 --height 900 --fps 24 \
  --workers 4 --resume \
  --out qa-reports/renders/ielts-master-overview-th.full.mp4
```

**Full English Overview (`3088.42s` / 51m 28s · 107 curated slides):**
```bash
node scripts/render-ielts-video.mjs \
  --episode ielts-master-overview \
  --lang en \
  --audio-url "https://elofocus.com/api/lesson-audio?lessonId=ielts-master-overview-en" \
  --transcript ~/elofocus-ielts/review-delivery/ielts-master-overview-en.transcript.json \
  --storyboard shared/storyboards/ielts-master-overview-en.full.json \
  --width 1600 --height 900 --fps 24 \
  --workers 4 --resume \
  --out qa-reports/renders/ielts-master-overview-en.full.mp4
```

*(If you already have local `.m4a` files in `~/elofocus-ielts/review-delivery/`, pass `--audio ~/elofocus-ielts/review-delivery/ielts-master-overview-th.m4a` instead of `--audio-url`.)*

### 3. Scalable Batch Render Workflow (Remaining Published Episodes)
`scripts/batch-render-ielts.mjs` strictly enforces curated storyboards (`shared/storyboards/<episodeId>-<lang>.full.json`) and maintains resumable checkpoints in `qa-reports/video-checkpoints/ielts-batch-checkpoint.json`:
```bash
# Render all episodes that have live audio + Mac ASR JSON + curated storyboard:
node scripts/batch-render-ielts.mjs \
  --mode render \
  --app-url https://elofocus.com \
  --transcript-dir ~/elofocus-ielts/review-delivery \
  --workers 4 --resume

# Or target a single episode pair (e.g. ielts-listening-mechanics TH + EN):
node scripts/batch-render-ielts.mjs \
  --mode render \
  --only ielts-listening-mechanics \
  --langs th,en \
  --transcript-dir ~/elofocus-ielts/review-delivery \
  --workers 4 --resume
```

### 4. Recompile Curated Overview Storyboards from Real ASR Transcripts
```bash
node scripts/storyboards/compile-th-overview-full.mjs
node scripts/storyboards/compile-en-overview-full.mjs
```

### 5. Local VM Fallback Transcription (Free `faster-whisper`, Zero Paid API)
```bash
python3 scripts/transcribe-local-asr.py \
  --audio qa-reports/audio/ielts-master-overview-en.m4a \
  --lang en \
  --model base.en \
  --out qa-reports/transcripts/ielts-master-overview-en.full.transcript.json
```

---

## Automated Tests
```bash
node --test scripts/test-video-renderer.mjs scripts/test-ielts-core.mjs
python3 -m unittest scripts/test_sync_ielts_podcasts.py
python3 scripts/test_sync_en_podcasts.py
npm run lint
npm run build
```

## Thai EP02–07

The curated source files are in scripts/storyboards/epNN.th.txt. Each starts with the lesson ID, episode number and topic separated by vertical bars. Each subsequent line uses absolute seconds for a slide and its reveals. A heading may start with a section name followed by >. Reveal entries use a time, optional ~ASR-pattern and a space before the text. Two-part nodes use a colon. Comparison rows use /@ separators. Add @@year/year to a numeric comparison heading to draw paired bars. Only use values given in the conversation.

Example from the repository root, with the original Mac transcript directory in R:

```sh
R="$HOME/elofocus-ielts/review-delivery"
node scripts/storyboards/compile-th-track.mjs scripts/storyboards/ep02.th.txt "$R/ielts-listening-academic.transcript.json"
```

For the full render, use the commands above with the corresponding episode, original audio, transcript and generated storyboard. Resume only with identical inputs. After an edit, give the output a fresh working directory. The complete AAC stream must match, including its final packet. Run scripts/qa-video-audit.py with --mp4, --audio, --storyboard and --out-dir. Also check real join times in the renderer log, since a cut can fall before the nominal 400-second boundary. Manually compare pauses and answer reveals to the recording where recognition is uncertain.
