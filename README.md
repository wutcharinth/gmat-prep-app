# EloFocus

*Smarter practice. Higher scores.*

GMAT preparation in Thai and English 🇹🇭

[Open EloFocus](https://elofocus.com)

## Study with Elo

- Choose a 5, 10 or 20 minute mission. Return for a fresh problem and solve it independently to unlock a seven-day check.
- Try the daily mix of Quantitative Reasoning, Verbal Reasoning and Data Insights. Review each answer alongside its lesson, podcast and discussion.
- Use Review to revisit missed, guided or slow answers. Archive individual attempts and restore them later without changing XP or accuracy.
- Set a weekly study goal and record official practice scores. XP measures activity. Mini mocks are practice sets and do not predict a GMAT score.
- Ask lesson questions or suggest improvements in Community. Anyone can read. Signed-in learners can reply, vote and report posts. The question author can mark an answer as accepted.

## Development

Use Node.js 24 and npm. Run these commands from the repository root.

```sh
npm ci
npm run dev
```

The Vite server supports frontend development. To use accounts, sync and the shared board locally, create a git-ignored `.dev.vars` file with a local-only `AUTH_SESSION_SECRET` and run the Pages emulator.

```sh
npm run build
npx wrangler d1 migrations apply COMMUNITY --local
npx wrangler pages dev dist
```

Local Wrangler storage is isolated from production. Rebuild after changes to the frontend.

## Checks

```sh
npm run lint
node --test scripts/test-*.mjs
python3 scripts/test_sync_en_podcasts.py
npm run build
```

## Cloudflare Pages

The production project uses direct uploads. A GitHub push alone does not publish the app. Keep the project’s Pages Functions and static files in the same deployment.

| Setting | Purpose |
| --- | --- |
| GMAT_SYNC | KV namespace for learner sync and media |
| COMMUNITY | D1 database for posts, replies, votes and reports |
| AUTH_SESSION_SECRET | Stable session signing secret, also used for board aliases |
| COMMUNITY_ADMIN_SUB | Google account subject in the app’s `google:<sub>` format for report review and moderation |
| GOOGLE_CLIENT_ID | Google sign-in client with the website origins authorized |
| ELEVENLABS_API_KEY, GEMINI_API_KEY | Optional provider credentials for audio and tutor features |

Set credentials in the Pages environment. Never commit secret values. For a separate deployment, replace the storage bindings in `wrangler.toml` with that environment’s own resources.

After checking the active Cloudflare account, apply any pending migrations and publish from the repository root.

```sh
npx wrangler whoami
npx wrangler d1 migrations apply COMMUNITY --remote
npm run build
npx wrangler pages deploy dist --project-name gmat-prep-app --branch main
```

Verify the homepage, sign-in, podcast playback and community after deployment. Use the previous successful deployment in Pages for a rollback. Database migrations persist across rollbacks.

## Project layout

- `docs` holds product intent, architecture, editorial source maps, IELTS research, and multi-exam roadmaps ([start here](docs/README.md)).
- `src/views` contains study screens and the community board.
- `src/data` and `src/utils` contain lesson content, questions and scheduling logic.
- `functions/api` serves authentication, community, media and study data.
- `migrations` holds the community database schema.
- `shared` contains verified podcast duration metadata used by the app and API.
