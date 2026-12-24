# EloFocus Technical Architecture & Multi-Exam Extension Guide

This document reflects the live codebase on `main` (`fe4663b`, live at https://elofocus.com) and describes how to safely extend EloFocus to support **IELTS** alongside **GMAT Focus**.

## 1. Stack Overview

- **Frontend:** React 19 + TypeScript + Vite 8 (`src/`), KaTeX (`MathText.tsx`), `lucide-react`, self-hosted variable fonts (`@fontsource-variable/plus-jakarta-sans`, `@fontsource-variable/noto-sans-thai`).
- **Styling:** Layered stylesheets loaded from `src/main.tsx` (`index.css`, `elo.css`, `study.css`, `missions.css`, component CSS files). Terracotta Elo tokens live in `src/elo.css` & `src/study.css`.
- **Backend (Cloudflare Pages Functions):** TypeScript serverless routes under `functions/api/` + middleware `functions/_middleware.ts`.
- **Persistence & Media:**
  - **Cloudflare KV (`GMAT_SYNC`, ID `753224999605495296c0a22b7e3f4c17`):** Learner progress sync, NotebookLM audio binaries (`nlm_audio:<key>`), transcripts (`nlm_transcript:<key>`), studio media (`nlm_studio:<type>:<key>`), and 30-day TTS audio cache (`tts_v5:*`).
  - **Cloudflare D1 (`COMMUNITY`, DB `elofocus-community`, ID `d24a335b-e8da-4a6c-8222-fee10155539f`):** Community posts, replies, votes, reports, and accepted answers (`migrations/0001_community.sql`).
  - **Versioned Chunked Video Assets (`shared/video-release.json` + `functions/api/lesson-video.ts`):** 8 MiB chunks stored as static Pages assets under `/video/<sha20>/<part>.bin` on pinned deployments, streamed via HTTP 206 byte-range requests with 1-year immutable caching and HTTP 307 fallback to `release.origin` / `release.previous.origin` so code-only deploys never break existing video links.

## 2. Current Directory & Module Map

```text
├── docs/                                # Harness-agnostic specs, research & source maps
├── functions/
│   ├── _middleware.ts                   # Request headers / routing middleware
│   └── api/
│       ├── auth/                        # Google OAuth / ID-token session cookie handlers
│       ├── community.ts                 # D1 Community Q&A board CRUD, votes, reports, moderation
│       ├── lesson-audio.ts              # KV audio streaming (HTTP 206 ranges) & upload/list
│       ├── lesson-transcript.ts         # KV timestamped podcast transcripts
│       ├── lesson-video.ts              # Versioned seekable MP4 streaming (8MB chunks + 307 fallback)
│       ├── podcast.ts                   # On-demand 2-host AI podcast generator
│       ├── studio-media.ts              # NotebookLM Studio artifacts (quiz/flashcards/infographic/mindmap/video)
│       ├── sync.ts                      # Authenticated learner state cloud sync (KV)
│       ├── tts.ts                       # ElevenLabs v4/v3 -> Gemini 3.8 Flash TTS + KV cache
│       └── tutor.ts                     # AI Tutor (text + OCR/image + structured Thai visual explain)
├── migrations/
│   └── 0001_community.sql               # D1 schema for posts & reactions
├── public/                              # PWA manifest, service worker, owl icons, cover PNGs
├── scripts/
│   ├── sync-notebooklm-en-podcasts.sh   # Turnkey nlm CLI English podcast batch generator & uploader
│   ├── sync-notebooklm-studio.sh        # Turnkey nlm CLI Studio artifact uploader
│   ├── setup-notebooklm.sh              # Initial NotebookLM notebook & source uploader
│   ├── upload-notebooklm-audio.sh       # Single-file uploader to /api/lesson-audio
│   ├── test-*.mjs / test_*.py           # Unit tests for audio, community, missions, course expansion
├── shared/
│   ├── video-release.json               # Pinned SHA/bytes/chunks/durations for 22 TH+EN lesson videos + previous map
│   ├── recorded-podcast-durations.json  # Verified durations for recorded audio episodes
│   └── recordedAudioDuration.ts         # Shared duration resolver used by app & API
└── src/
    ├── App.tsx                          # Top-level state, URL deep links (?podcast=, ?studio=, ?lesson=), routing
    ├── context/PodcastPlayerContext.tsx # Persistent root <audio>, continuous queue, sleep timer, MediaSession widget
    ├── components/                      # Layout, GlobalPodcastDock, AudioHubView, OverviewVideo, CourseExpansion,
    │                                    # RatiosWalkthrough, QuestionRenderer, LessonVisual, TrickAnimator, MathText, etc.
    ├── data/                            # curriculum.ts, courseExpansionQuant/VerbalDI.json, questions.ts,
    │                                    # parametricGenerator.ts, missions.ts, masterPodcastOverview.ts, flashcards.ts
    ├── utils/                           # catEngine.ts, missions.ts, sm2.ts, storage.ts, voice.ts, longBriefing.ts
    └── views/                           # HomeView, LearnView, MissionView, PracticeView, MixedPractice,
                                         # MocksView, TutorView, CommunityView
```

## 3. Media & Deep-Link Conventions

| Feature | Key Pattern | Endpoint / URL |
|---|---|---|
| GMAT Audio (TH) | `master-overview`, `<lessonId>` | `/api/lesson-audio?lessonId=<key>` |
| GMAT Audio (EN) | `master-overview-en`, `<lessonId>-en` | `/api/lesson-audio?lessonId=<key>` |
| GMAT Transcript | Same `<key>` as audio | `/api/lesson-transcript?lessonId=<key>` |
| GMAT Video (TH/EN) | `podcast-overview-{th,en}`, `podcast-lesson-<lessonId>-{th,en}` | `/api/lesson-video?key=<key>&v=<sha>` |
| Podcast Share Link | `/?podcast=<key>` | Opens `learn` → `AUDIO` focused on episode & language |
| Lesson Deep Link | `/?lesson=<lessonId>` | Opens `learn` → `LESSONS` |

### Recommended Key Namespace for IELTS (Zero Collision with GMAT)

Prefix all IELTS assets with `ielts-` so existing KV namespaces, D1 tables, and `video-release.json` stay backward-compatible without migrations breaking GMAT:

- **IELTS Audio (KV `nlm_audio:`):** `ielts-master-overview`, `ielts-master-overview-en`, `ielts-<moduleId>`, `ielts-<moduleId>-en`
- **IELTS Transcripts (KV `nlm_transcript:`):** Matching `ielts-*` keys
- **IELTS Videos (`shared/video-release.json`):** `podcast-ielts-overview-{th,en}`, `podcast-ielts-lesson-<moduleId>-{th,en}`
- **IELTS Share Links:** `/?exam=ielts&podcast=ielts-<moduleId>-en`
- **Community Board (`posts.lesson` column):** Prefix lesson slug with `ielts:` (e.g., `ielts:writing-task2`) or add nullable `exam TEXT DEFAULT 'gmat'` in `migrations/0002_exam_scope.sql`.

## 4. Clean Multi-Exam Frontend Extension Blueprint

To expand EloFocus to `GMAT Focus` + `IELTS` cleanly without bloating GMAT code paths:

1. **Add Exam Track Type (`src/types/exam.ts`):**
   - `export type ExamId = 'gmat' | 'ielts';`
   - Persist `activeExam: ExamId` (default `'gmat'`) in `UserState` (`src/utils/storage.ts`). Existing localStorage & KV payloads default safely to `'gmat'`.
2. **Scope `PodcastPlayerContext` by `examId`:**
   - Replace hardcoded `PODCAST_EPISODES` with `getPodcastEpisodes(examId)` returning the 11 GMAT episodes or 11 IELTS episodes.
   - Keep the single root `<audio>` element, MediaSession lock-screen widget, floating mini-player, and full-screen Now Playing sheet shared identically across both exams.
3. **Exam Switcher in `Layout.tsx`:**
   - Compact pill switch (`GMAT` | `IELTS`) in the sidebar header & mobile topbar. Switching updates the active curriculum, missions, podcast catalog, practice bank, mock center, and AI Tutor system prompt.
4. **Separate IELTS Data & View Modules (`src/ielts/`):**
   - `src/ielts/data/curriculum.ts` — 10 core IELTS lessons + EP 00 Master Overview metadata.
   - `src/ielts/data/scoring.ts` — Official Listening, Academic Reading, General Training Reading conversion tables + `.25/.75` overall band rounding calculator.
   - `src/ielts/data/questions.ts` — Listening, Reading (TFNG/YNNG/Matching Headings/Summary), Writing Task 1 & 2 prompts, Speaking Parts 1–3 cue cards.
   - `src/ielts/components/WritingCoach.tsx` — Split-pane timed editor (20m/150w Task 1, 40m/250w Task 2) calling `/api/tutor` with `exam: 'ielts'` for 4-criterion Band scoring.
   - `src/ielts/components/SpeakingCoach.tsx` — Timed Part 1/2/3 simulator with 1-min prep timer, 2-min speaking countdown, microphone capture, and AI rubric + pronunciation feedback.
5. **AI Tutor Prompt Routing (`functions/api/tutor.ts`):**
   - Accept optional `exam: 'gmat' | 'ielts'` and `ieltsSkill?: 'listening' | 'reading' | 'writing_t1' | 'writing_t2' | 'speaking'`.
   - When `exam === 'ielts'`, inject official IELTS public Band Descriptors (TA/TR, CC, LR, GRA or FC, LR, GRA, P) and return structured JSON scoring + Thai/English coaching.
