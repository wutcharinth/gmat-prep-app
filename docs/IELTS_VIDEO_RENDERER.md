# EloFocus Synchronized 16:9 IELTS Video Renderer

Reusable offline video pipeline for rendering narration-synced `1600x900 @ 24fps` (16:9 H.264 `yuv420p` + original AAC) EloFocus teaching videos from **real published NotebookLM recordings** and **real local ASR transcripts**.

## Strict Safety & Quality Rules
- **Original Audio Only:** Uses only real published/recorded NotebookLM audio (zero synthetic TTS, zero added music).
- **Zero Production Writes:** Reads audio read-only (`GET`) or from local files; never uploads to Cloudflare KV/Pages and never touches GMAT `shared/video-release.json`.
- **Mac Local ASR Adapter (`scripts/lib/asr-adapter.mjs`):** Imports Mac ASR JSONs directly (`~/elofocus-ielts/review-delivery/*.transcript.json`, Whisper `segments+words`, OpenAI `verbose_json`, or EloFocus `/api/lesson-transcript` turns) with **zero re-transcription**.
- **Enforced Spoiler-Guard (`scripts/lib/storyboard-schema.mjs`):** Automatically verifies both explicit `*CuePatterns` and high-signal entity/number first mentions (`6 Oct 2026`, `IDP Silom`, `Writing on Paper`, `THB 8,860`, `Band 6.5`, `Band 8.0`, `10 years`, `mid-2026`, `IELTS on Computer`, `1–2 days`, `13–14 days`, `.25/.75`) at word-level precision across EN punctuation subtokens and Thai BPE tokens before rendering.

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

### 1. Check Queue Status Against Live Audio + Mac Local ASR Directory (Read-Only)
```bash
node scripts/render-lesson-videos.mjs \
  --exam ielts \
  --mode status \
  --app-url https://elofocus.com \
  --transcript-dir ~/elofocus-ielts/review-delivery
```

### 2. Render Verified Overview Pilots on Mac (Zero Re-Transcription)
**Thai Overview Pilot (`0–240s`, 4m 00s):**
```bash
node scripts/render-ielts-video.mjs \
  --episode ielts-master-overview \
  --lang th \
  --audio-url "https://elofocus.com/api/lesson-audio?lessonId=ielts-master-overview" \
  --transcript ~/elofocus-ielts/review-delivery/ielts-master-overview-th.transcript.json \
  --storyboard shared/storyboards/ielts-master-overview-th.pilot.json \
  --start-sec 0 --duration-sec 240 \
  --width 1600 --height 900 --fps 24 \
  --out qa-reports/renders/ielts-master-overview-th.pilot.mp4
```

**English Overview Pilot (`0–420s`, 7m 00s):**
```bash
node scripts/render-ielts-video.mjs \
  --episode ielts-master-overview \
  --lang en \
  --audio-url "https://elofocus.com/api/lesson-audio?lessonId=ielts-master-overview-en" \
  --transcript ~/elofocus-ielts/review-delivery/ielts-master-overview-en.transcript.json \
  --storyboard shared/storyboards/ielts-master-overview-en.pilot.json \
  --start-sec 0 --duration-sec 420 \
  --width 1600 --height 900 --fps 24 \
  --out qa-reports/renders/ielts-master-overview-en.pilot.mp4
```

*(If you already have local `.m4a` files in `~/elofocus-ielts/review-delivery/`, pass `--audio ~/elofocus-ielts/review-delivery/ielts-master-overview-th.m4a` instead of `--audio-url`.)*

### 3. Render Full-Length Preview Videos (or Scale Across the Remaining 20 Episodes)
Once a curated full-episode storyboard JSON is authored (or using `--auto-storyboard` for an initial ASR-synced draft preview before editorial polish), omit `--duration-sec` (or set `--duration-sec 0`) to render the full recording with lossless original AAC (`-c:a copy`):

```bash
# Example: Full Thai overview or any of the remaining 20 episodes (e.g., ielts-listening-mechanics)
node scripts/render-ielts-video.mjs \
  --episode ielts-listening-mechanics \
  --lang en \
  --audio-url "https://elofocus.com/api/lesson-audio?lessonId=ielts-listening-mechanics-en" \
  --transcript ~/elofocus-ielts/review-delivery/ielts-listening-mechanics-en.transcript.json \
  --auto-storyboard \
  --width 1600 --height 900 --fps 24 \
  --out qa-reports/renders/ielts-listening-mechanics-en.preview.mp4
```

### 4. Local VM Fallback Transcription (Free `faster-whisper`, Zero Paid API)
```bash
python3 scripts/transcribe-local-asr.py \
  --audio qa-reports/audio/ielts-master-overview-en.m4a \
  --lang en \
  --model base.en \
  --out qa-reports/transcripts/ielts-master-overview-en.transcript.json
```

---

## Automated Tests
```bash
node --test scripts/test-video-renderer.mjs scripts/test-ielts-core.mjs
npm run lint
npm run build
```
