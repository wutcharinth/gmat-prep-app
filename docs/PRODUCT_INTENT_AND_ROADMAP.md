# EloFocus — Product Intent, User Preferences & Multi-Exam Roadmap

## 1. Core Product Vision

**EloFocus** (*"Smarter practice. Higher scores."*) is a **mobile-first, desktop-polished bilingual (Thai + English) exam preparation platform** designed to take Thai and international learners from foundational clarity to top-percentile scores through:

1. **Learn first (visual-led, step-by-step clarity):** Concept diagrams, object-morphing animations, side-by-side formal vs. fast-method comparisons, and guided practice with optional hints.
2. **Listen & Watch anywhere (Spotify / YouTube Music style):** Long-form (15–25+ min) bilingual Thai & English 2-host podcasts (NotebookLM Deep Dives) and seekable lesson videos that play continuously across tabs and when the phone screen is locked (Media Session lock-screen widget).
3. **Practice with immediate visual explanations:** Short 5/10/20-minute missions, mixed adaptive drills, and spaced 7-day verification checks where **every `Check Answer` locks the question and displays a clear visual step-by-step solution regardless of right or wrong**.
4. **Community & Cloud Sync:** Google Sign-In with cross-device Cloudflare KV progress sync and a D1-backed Community Q&A board.

## 2. Brand & Visual Identity (Terracotta Elo)

- **Name:** EloFocus (`https://elofocus.com`)
- **Mascot / Logo:** Focus Owl (`/focus-owl.svg`, `/elofocus-owl-180.png`, `/elofocus-owl-192.png`, `/elofocus-owl-512.png`)
- **Palette:** Warm paper background (`#fffcf8`), Terracotta primary accent (`#853e30`), deep ink text, clean dark-mode support (`data-theme="dark"`).
- **Typography:** Self-hosted variable fonts `@fontsource-variable/plus-jakarta-sans` + `@fontsource-variable/noto-sans-thai`, plus `KaTeX` for clean math rendering (`MathText.tsx`).

## 3. Non-Negotiable User Preferences & Guardrails

Every future agent MUST preserve these rules gathered across user feedback:

1. **Clean minimal icons only — no raw color emojis in UI components:** Use `lucide-react` icons or clean custom SVGs (`focus-owl.svg`, `trail-owl.svg`, `trail-medal.svg`, `summit.svg`).
2. **Mobile-first + Desktop excellence:**
   - Zero horizontal overflow at `390×844` mobile viewport (`scrollWidth === innerWidth`).
   - Collapsible desktop sidebar (`#btn-toggle-sidebar`), full reading column for lessons, sticky/accessible navigation.
3. **Natural everyday Thai + strict 3-mode language separation:**
   - Modes: `TH_ASSIST` (ไทย + EN), `EN_HINT` (EN + on-demand Thai hints), `EN_EXAM` (100% English).
   - Thai copy must read like a helpful human coach ("ประโยคที่คนใช้กัน"), never awkward literal machine translation.
   - Do **not** let audio/video playback language override the reader's chosen UI language.
4. **Visual-led learning & Check Answer contract:**
   - Every exercise (`Check Answer`) must keep the answered question visible and immediately show a clear visual, step-by-step explanation whether the learner answered right OR wrong.
   - Prefer continuous visual object morphing / clear step-by-step progression over jarring unrelated scene cuts.
5. **Podcast & Audio standards:**
   - Four clean voice labels where TTS is used: `Male Thai`, `Male Eng`, `Female Thai`, `Female Eng` (never personal names like `Oui` or `Pim`).
   - Playback speed control (`0.75×` – `1.75×`) everywhere audio plays.
   - **NotebookLM Deep Dive podcasts** should be long-form (**15–25+ minutes** each) in both **Thai and English**, with copyable per-episode share URLs, continuous auto-next queue, floating mini-player, expandable Now Playing sheet, and OS lock-screen controls.
   - Label chapter summaries separately from verbatim spoken transcripts.
6. **Editorial integrity & honest metrics (from [`course-source-map.md`](./course-source-map.md)):**
   - Independently author all lessons, stems, examples, data, and distractors. Never copy copyrighted test stems, third-party transcripts, or slides.
   - Avoid guaranteed score promises or rigid shortcut-time claims. XP measures study activity; mini mocks are practice sets, not official score predictors.
   - Preserve previously shared media/video links across releases (`shared/video-release.json` `previous` redirect map).
7. **Always verify visually & functionally before shipping:** Run lint, unit tests, production build, and live Desktop + Mobile QA checks.

## 4. Strategic Multi-Exam Roadmap

### Phase 1 — GMAT Focus Edition (Shipped & Live on `elofocus.com`)
- 10 core lessons across Quant (QR), Verbal (VR), and Data Insights (DI) with bilingual guided practice.
- 22 versioned seekable videos (`EP 00` + 10 lessons × TH & EN) and 22 NotebookLM podcast tracks.
- 5/10/20-minute missions, 7-day spaced retrieval, Review/Error Log, Mini Mocks, AI Tutor, and D1 Community board.

### Phase 2 — IELTS Bilingual Podcast Series (Next Immediate Deliverable)
- Deeply researched **2026 IELTS curriculum** (Academic & General Training; computer-delivered + One Skill Retake era).
- **11-episode bilingual source pack** (`EP 00` Master Overview + 10 deep-dive skill episodes covering Listening, Reading, Writing Task 1 & 2, Speaking Parts 1–3, Band 8+ Lexis/Grammar, and Thai-speaker traps).
- Generate **22 long-form (15–25+ min) NotebookLM Deep Dive podcasts** (11 Thai + 11 English) via `nlm` CLI + upload to Cloudflare KV / versioned video release pipeline, with shareable links and Spotify-style continuous playback.

### Phase 3 — Expand EloFocus App to Multi-Exam (GMAT + IELTS)
- Introduce a clean top-level exam selector (`GMAT Focus` | `IELTS`) persisted in `UserState` (defaulting to `gmat` for existing users so zero state breaks).
- Reuse EloFocus core engines across both exams:
  - **Shared Shell & Engagement:** Terracotta Elo UI, Missions, Weekly Goal, XP/Level, Google Sign-In + KV Sync, D1 Community (scoped by `exam` + `lesson`), Spotify-style `PodcastPlayerContext` + `GlobalPodcastDock`.
  - **IELTS-Specific Study Modules:**
    - **Listening Lab:** Timed 4-part audio drills with distractor/self-correction replay highlights & word-limit validation (`ONE WORD AND/OR A NUMBER`).
    - **Reading Studio:** Split-pane passage + question UI (matching Computer-Delivered IELTS) with highlighter, TFNG / YNNG / Matching Headings drills, and Academic vs. General Training raw-to-band converter.
    - **Writing Coach (AI-powered via `/api/tutor`):** Split-pane live word counter (150w Task 1 / 250w Task 2), Academic chart/process/map + GT letter prompts, and **4-criterion Official Band Rubric grading** (TA/TR, CC, LR, GRA) with visual sentence-level upgrades.
    - **Speaking Simulator:** Timed Part 1 / Part 2 (1-min prep + 2-min cue card timer) / Part 3 voice interview using browser microphone + Gemini audio evaluation for Fluency, Lexical Resource, Grammar, and Thai-speaker Pronunciation focus (final consonants, word stress, intonation).
    - **IELTS Band Calculator & One Skill Retake Planner:** Official `.25 → .5` / `.75 → next whole` rounding calculator + targeted OSR study plans.
