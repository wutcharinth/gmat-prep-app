# EloFocus Documentation Hub (Start Here for Any AI Agent or Harness)

This `docs/` folder is the single source of truth for **product intent, user preferences, architecture, editorial rules, and expansion plans** for **EloFocus** (`wutcharinth/gmat-prep-app`). It is written to be **harness-agnostic** so any AI coding agent (Antigravity, Claude Code, Codex, Cursor, Windsurf, or human contributor) can immediately understand the project and continue work without losing context.

## Live Production & Repository

- **Production Domain:** https://elofocus.com (alias: `https://gmat-prep-app-6af.pages.dev`)
- **GitHub Repository:** `https://github.com/wutcharinth/gmat-prep-app` (`main` branch)
- **Cloudflare Pages Project:** `gmat-prep-app` (direct uploads via `wrangler pages deploy`; **a GitHub push alone does NOT publish to production**).

## Reading Order

1. **[`PRODUCT_INTENT_AND_ROADMAP.md`](./PRODUCT_INTENT_AND_ROADMAP.md)** — Product vision, Terracotta Elo brand identity, non-negotiable UX/editorial rules, user preferences, and the GMAT → IELTS multi-exam roadmap.
2. **[`ARCHITECTURE.md`](./ARCHITECTURE.md)** — Current codebase map, Cloudflare Pages Functions, KV/D1/video chunking architecture, deployment workflow, and how to extend cleanly to multiple exams (`gmat` + `ielts`).
3. **[`course-source-map.md`](./course-source-map.md)** — GMAT curriculum authority crosswalk, copyright/originality guardrails, and lesson QA rules.
4. **[`IELTS_2026_DEEP_RESEARCH.md`](./IELTS_2026_DEEP_RESEARCH.md)** — Verified 2026 IELTS exam format (IELTS on Computer & IDP Thailand's Writing on Paper option from 6 Oct 2026), One Skill Retake, Thailand fees/logistics, approximate Academic vs. General Training scoring guides, official Band 6–9 rubrics, and Thai learner pitfalls.
5. **[`IELTS_PODCAST_AND_APP_EXPANSION.md`](./IELTS_PODCAST_AND_APP_EXPANSION.md)** — 11-episode bilingual Thai & English IELTS Podcast Series plan, NotebookLM CLI (`nlm`) / MCP creation workflow, media key conventions, and phased IELTS app expansion blueprint.

## Active Priorities (as of Dec 2026)

1. **GMAT Focus (Live & Stable on `elofocus.com`):** Terracotta EloFocus UI, 5/10/20-min missions, 10 expanded bilingual guided lessons, 22 seekable TH/EN videos (EP 00 + 10 lessons), continuous Spotify-style podcast player with lock-screen controls, Google Sign-In + KV sync, and D1 Community board.
2. **Next Milestone — IELTS Podcast Series (Thai & English):** Create 11 original IELTS NotebookLM source guides (`EP 00` Master Overview + 10 deep-dive skill episodes) and generate 15–25+ min Thai & English 2-host podcasts via `nlm` CLI (NotebookLM).
3. **Following Milestone — Multi-Exam App Expansion (EloFocus: GMAT + IELTS):** Add an exam switcher (`GMAT Focus` | `IELTS`) while preserving 100% of existing GMAT learner data, URLs, and media links.

## Standard Verification Commands

Run these from the repository root before committing or deploying:

```sh
npm run lint
node --test scripts/test-*.mjs
python3 scripts/test_sync_en_podcasts.py
npm run build
```

*(For end-to-end Playwright verification of guided lessons, start `npx vite preview --port 4177` and run `python3 scripts/test-course-expansion.py`.)*

## Production Deployment Workflow

```sh
npx wrangler whoami
npx wrangler d1 migrations apply COMMUNITY --remote
npm run build
npx wrangler pages deploy dist --project-name gmat-prep-app --branch main
```

Never commit secrets (`.dev.vars`, API keys, OAuth secrets, or Cloudflare tokens). All runtime credentials live in Cloudflare Pages environment variables.
