# IELTS Bilingual Podcast Series & EloFocus App Expansion Plan

This blueprint translates [`IELTS_2026_DEEP_RESEARCH.md`](./IELTS_2026_DEEP_RESEARCH.md) into:
1. A **22-episode Bilingual (11 Thai + 11 English) Long-Form NotebookLM Podcast Series** (15–25+ mins each, matching EloFocus GMAT's audio/video quality).
2. A **turnkey CLI / MCP workflow** for generating and uploading the podcasts.
3. A **phased engineering plan** to expand EloFocus (`elofocus.com`) into a dual-exam **GMAT Focus + IELTS** platform.

---

## 1. The 11-Episode Bilingual IELTS Podcast Series (TH & EN)

Every episode follows the EloFocus **6-Chapter 18–25 Minute Deep Dive Structure** (strictly >15 minutes):
1. Big-picture intuition & Band 7.5–8.5 mental model
2. Official examiner rubric / mechanics unpacked clearly
3. Concrete worked examples (Band 6.0 mistake vs. Band 8.0+ upgrade side by side)
4. Interactive audio drill (hosts pose a real-style prompt, pause briefly, and dissect it)
5. Thai-speaker L1 traps & high-frequency exam distractors
6. Exam-day timing checklist & key takeaways

| Ep | Module ID (`ielts-*`) | Skill | English Title | Thai Title | Core Focus |
|---|---|---|---|---|---|
| **EP 00** | `ielts-master-overview` | Overview | IELTS 2026 Complete Master Guide: Computer Test, Scoring & Band 8 Roadmap | เจาะลึก IELTS 2026 ฉบับเต็ม: สอบคอมพิวเตอร์ เกณฑ์คะแนน และแผนปั้น Band 8.0 | IELTS on Computer + IDP Thailand Writing on Paper option (from 6 Oct 2026), Academic vs. GT, One Skill Retake, Thailand fees, overall rounding math & approximate raw-to-band guides, 8-week study plan |
| **EP 01** | `ielts-listening-mechanics` | Listening | Listening Parts 1–2: Prediction, Maps, Spelling & Distractor Immunity | Listening พาร์ท 1–2: เทคนิคเดาคำก่อนฟัง แผนที่ และหนีกับดักเปลี่ยนคำตอบ | 30s preview prediction, self-correction distractors, numbers/dates/postcodes, map compass & signposts, 2-min computer review |
| **EP 02** | `ielts-listening-academic` | Listening | Listening Parts 3–4: Academic Discussions, Lectures & Paraphrase Tracking | Listening พาร์ท 3–4: บทสนทนามหาวิทยาลัย เลคเชอร์ยาว และจับคำพ้องความหมาย | Multi-speaker agreement/disagreement traps, Part 4 zero-pause flow, synonym/paraphrase mapping, MCQ elimination |
| **EP 03** | `ielts-reading-tfng-ynng` | Reading | Reading Core: True/False/Not Given, Yes/No/Not Given & Paraphrase Logic | Reading แก่นหลัก: พิชิต True/False/Not Given และ Yes/No/Not Given แบบไม่เดา | Fact vs. Writer Opinion, direct contradiction vs. absence of evidence, extreme qualifiers (`only`, `always`, `most`), scanning workflow |
| **EP 04** | `ielts-reading-matching-speed` | Reading | Reading Mastery: Matching Headings, Summary Completion & 60-Min Pacing | Reading ระดับสูง: จับคู่หัวข้อ เติมสรุปความ และบริหารเวลา 60 นาทีครบ 3 บท | Main idea vs. detail trap, ordered vs. unordered question types, 15/20/25-min pacing split, Academic vs. GT Reading curve |
| **EP 05** | `ielts-writing-t1-academic` | Writing T1 | Academic Writing Task 1: Charts, Tables, Maps & Processes for Band 8+ | Writing Task 1 (Academic): เขียนกราฟ ตาราง แผนที่ และกระบวนการให้ทะลุ Band 8 | Mandatory Overview rule (avoiding Band 5 cap), grouping data vs. listing, comparison grammar, passive voice for processes, map tense shifts |
| **EP 06** | `ielts-writing-t1-gt` | Writing T1 | General Training Writing Task 1: Formal, Semi-Formal & Informal Letters | Writing Task 1 (General Training): เขียนจดหมายครบ 3 โทนและเก็บครบทุก Bullet | Tone calibration (register matching), fully developing all 3 bullets, natural openings/closings, avoiding stiff or overly casual clashes |
| **EP 07** | `ielts-writing-t2-blueprint` | Writing T2 | Writing Task 2 Blueprint: Essay Types, Clear Position & Paragraph Depth | Writing Task 2: โครงสร้างเรียงความทุกแนว การวาง Thesis และขยายไอเดียให้ลึก | All 5 essay types (Opinion, Discuss Both, Adv/Disadv, Problem/Sol, 2-Part), 5-min planning, PEEL paragraph depth, why templates fail |
| **EP 08** | `ielts-writing-lexis-grammar` | Writing | Band 8+ Vocabulary, Collocations & Eliminating Thai-Speaker Grammar Leaks | อัปเกรดศัพท์ Collocation และปิดรูรั่วไวยากรณ์ยอดฮิตของคนไทยสู่ Band 8+ | Precision over "big words", natural academic collocations, complex sentences (relatives, participles, concessions), 5-min Thai L1 proofreading checklist |
| **EP 09** | `ielts-speaking-p1-p2` | Speaking | Speaking Parts 1 & 2: Natural Fluency & The 2-Minute Cue Card Engine | Speaking พาร์ท 1–2: พูดให้ลื่นเป็นธรรมชาติ และสูตรเล่า Cue Card 2 นาทีไม่ตัน | Extending Part 1 naturally (2–4 sentences), 1-min keyword-only prep, 4-stage storytelling arc for Part 2, handling unfamiliar topics gracefully |
| **EP 10** | `ielts-speaking-p3-pronunciation` | Speaking | Speaking Part 3 & Pronunciation: Abstract Arguments, Intonation & Thai L1 Fixes | Speaking พาร์ท 3 และการออกเสียง: ถกประเด็นเชิงลึกและแก้จุดอ่อนการออกเสียงคนไทย | Structured Part 3 reasoning, hedging & nuance, word/sentence stress, connected speech, fixing final `-s/-ed/-t/-l` clusters without losing natural rhythm |

---

## 2. How to Generate the Podcasts via CLI / MCP

### Option A (Recommended — Authentic 15–25+ Min NotebookLM 2-Host Deep Dives via `nlm` CLI)

**Important Environment Note for Remote Agents:**
- `notebooklm-mcp-cli` (`nlm`) authenticates via the user's Google account in Chrome (`nlm login`).
- A remote cloud VM cannot complete interactive Google Chrome sign-in for NotebookLM; therefore, **the agent authors all 11 rich IELTS Markdown source files + the turnkey `nlm` CLI script in the repo**, and **the user runs one command on their local Mac** where `nlm login` is already authenticated.

**Delivered Files in Phase 2A:**
1. `ielts-notebooklm-sources/00-ielts-master-overview.md` through `10-ielts-speaking-p3-pronunciation.md` (11 comprehensive, original bilingual EN+TH source guides with Band 6 vs. Band 8.5 worked makeovers, interactive audio drills, and Thai L1 error breakdowns).
2. `scripts/sync-ielts-notebooklm.sh` — Turnkey script (macOS Bash 3.2+ & Linux compatible) with offline regression suite `scripts/test_sync_ielts_podcasts.py` that:
   - Auto-creates and persists the `"EloFocus IELTS 2026 Master Podcasts"` notebook ID (or reuses an existing notebook ID).
   - Idempotently uploads all 11 IELTS `.md` source guides without duplicating existing sources.
   - Generates **both Thai (`th`) and English (`en`)** `--format deep_dive --length long` episodes (22 total; interleaved per episode in `both` mode, or `th` / `en` individually) with:
     - Explicit 6-chapter 18–25 min focus prompts (strictly >15 min target).
     - Confirmed `artifact_id` tracking, resume checkpoints, SHA-256 deduplication, and exponential rate-limit backoff (exit code `75` when exhausted).
     - Duration verification (`afinfo` / `ffprobe`) with automatic 1-time retry if `<15m`.
     - Automatic `ffmpeg` / `afconvert` 64k AAC compression if >22.5 MB.
     - Direct verified upload to `https://elofocus.com/api/lesson-audio?lessonId=ielts-<slug>` (TH) and `ielts-<slug>-en` (EN), **never touching any GMAT episode**.
   - Supports read-only `bash scripts/sync-ielts-notebooklm.sh --status` and is 100% resume-safe (skips any `ielts-*` key already live in Cloudflare KV).
3. Optional: Batch transcription via Gemini 3.8 Flash into `/api/lesson-transcript?lessonId=ielts-*` (verbatim spoken timestamps, clearly labeled separate from chapter summaries).

### Option B (Immediate In-VM Synthesis Fallback — Gemini 3.8 Flash TTS / ElevenLabs)
- If rapid audio prototypes are ever needed directly from a remote VM without NotebookLM Chrome login, agents can synthesize multi-speaker scripts via Gemini 3.8 Flash TTS (`/api/tts` or direct Gemini API) and upload to `/api/lesson-audio`. However, for final 15–25+ min conversational quality, **Option A (NotebookLM via `nlm` CLI)** is strongly preferred by the user.

---

## 3. Phased App Expansion Roadmap (Adding IELTS to EloFocus)

### Phase 2A — IELTS Podcast Source Pack & Generation (Completed — Ready to Run)
- All 11 original IELTS source guides (`ielts-notebooklm-sources/00`–`10`) authored following [`course-source-map.md`](./course-source-map.md) originality standards.
- `scripts/sync-ielts-notebooklm.sh` + `scripts/test_sync_ielts_podcasts.py` verified (`bash -n` + 6/6 offline regression tests + live `--status`).
- User runs `bash scripts/sync-ielts-notebooklm.sh both` on their Mac to generate & upload all 22 TH + EN episodes (15–25+ min each).
- Optional: Generate seekable MP4 lesson videos aligned to narration and publish via `shared/video-release.json` (preserving all existing GMAT `previous` links).

### Phase 2B — Multi-Exam Shell & IELTS Podcast Hub in EloFocus
- Add `ExamId = 'gmat' | 'ielts'` switcher in `Layout.tsx` + `UserState` (default `'gmat'`, 100% backward-compatible).
- Wire `PodcastPlayerContext` & `AudioHubView` to serve the 11 IELTS TH/EN episodes with the same Spotify-style continuous queue, mini-player, Now Playing sheet, and lock-screen widget.
- Add `?exam=ielts&podcast=ielts-...` shareable deep links.

### Phase 2C — Full Interactive IELTS Study Experience
- **IELTS Exam Guide & Band Calculator:** 2026 Computer-Delivered overview, Thailand IDP/BC fee reference, interactive Overall Band & Academic/GT raw-score converter, and One Skill Retake planner.
- **10 Visual-Led Bilingual IELTS Lessons:** Following the EloFocus Terracotta reader + guided practice pattern (`CourseExpansion.tsx` + `LessonVisual` SVGs for IELTS: Listening Distractor Flow, TFNG Decision Tree, Task 1 Chart Grouping, Task 2 PEEL Blueprint, Speaking Part 2 Story Arc).
- **Interactive Practice Drills:**
  - Reading split-pane simulator (TFNG, YNNG, Matching Headings, Summary Completion) with immediate visual step-by-step `Check Answer` explanations.
  - Listening timed drills with transcript jump & distractor callouts.
  - Writing Task 1 & Task 2 studio with live word counter, timer, and AI 4-criterion Band rubric grading via `/api/tutor`.
  - Speaking Part 1/2/3 simulator with 1-min prep + 2-min cue card timer and AI fluency/grammar/pronunciation feedback.
- **IELTS Community Scope:** Tag D1 community threads by exam (`gmat` vs. `ielts`) so learners discuss GMAT and IELTS cleanly in separate channels.
