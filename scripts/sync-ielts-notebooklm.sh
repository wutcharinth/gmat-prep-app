#!/usr/bin/env bash
set -euo pipefail

# Bash 3.2+ compatible (macOS default /bin/bash and Linux Bash 4/5+).
# Turnkey Google NotebookLM Long-Form (15-25+ min) IELTS 2026 Podcast Generator & Safe Sync.
#
# SAFE BY DEFAULT (Local Review Mode):
#   By default, this script generates and downloads NotebookLM .m4a tracks ONLY to a local
#   review directory (`ielts-notebooklm-audio-out/<notebook-id>/`) and records a local
#   `review-manifest.json` checkpoint. It does NOT POST to production elofocus.com unless
#   you explicitly pass `--upload-approved` (and `ELOFOCUS_APPROVE_PROD_UPLOAD=1` for prod).
#   Uploads NEVER overwrite or delete existing remote audio and only ever write `ielts-*` keys.
#
# Usage:
#   bash scripts/sync-ielts-notebooklm.sh --status
#       Read-only live status + local review checkpoint status (no NotebookLM or write calls).
#   bash scripts/sync-ielts-notebooklm.sh [both | th | en] [notebook-id]
#       Generate & download locally for review ONLY (default --local-only; zero remote POSTs).
#   bash scripts/sync-ielts-notebooklm.sh --local-only [both | th | en] [notebook-id]
#       Explicit local-download-only review mode (identical to default).
#   bash scripts/sync-ielts-notebooklm.sh --upload-approved [both | th | en] [notebook-id]
#       Upload reviewed local .m4a files (or generate missing ones) to ELOFOCUS_APP_URL.
#       Refuses production hosts (elofocus.com / gmat-prep-app-6af.pages.dev) unless
#       ELOFOCUS_APPROVE_PROD_UPLOAD=1 is explicitly set. Never overwrites existing remote keys.
#
# Optional env vars:
#   ELOFOCUS_APP_URL                 (default: https://elofocus.com)
#   ELOFOCUS_APPROVE_PROD_UPLOAD     (must be "1" to allow --upload-approved to production hosts)
#   NLM_RATE_LIMIT_WAIT_SECONDS      (default: 900)
#   NLM_RATE_LIMIT_MAX_RETRIES       (default: 4; set 0 to stop on first quota error)
#   NLM_RATE_LIMIT_MAX_WAIT_SECONDS  (default: 3600)

trap 'echo "IELTS podcast sync interrupted. Run the same command again to resume from local checkpoints." >&2; exit 130' INT

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
if [ ! -d "$REPO_ROOT/ielts-notebooklm-sources" ]; then
  REPO_ROOT="$PWD"
fi
SOURCES_DIR="$REPO_ROOT/ielts-notebooklm-sources"
OUT_ROOT="$REPO_ROOT/ielts-notebooklm-audio-out"
APP_URL="${ELOFOCUS_APP_URL:-${GMAT_APP_URL:-https://elofocus.com}}"
NOTEBOOK_TITLE="EloFocus IELTS 2026 Master Podcasts"

RATE_LIMIT_WAIT_SECONDS="${NLM_RATE_LIMIT_WAIT_SECONDS:-900}"
RATE_LIMIT_MAX_RETRIES="${NLM_RATE_LIMIT_MAX_RETRIES:-4}"
RATE_LIMIT_MAX_WAIT_SECONDS="${NLM_RATE_LIMIT_MAX_WAIT_SECONDS:-3600}"
RATE_LIMIT_BLOCKED=0

EPISODES='00-|ielts-master-overview|00-ielts-master-overview.md|IELTS 2026 Master Guide: Computer Delivery & Writing on Paper Option (6 Oct 2026), Academic vs General Training, Band Scoring, One Skill Retake & 8-Week Study Plan
01-|ielts-listening-mechanics|01-ielts-listening-mechanics.md|IELTS Listening Parts 1 and 2: Distractor Traps, Spelling, Numbers, Maps & Computer-Test Workflow
02-|ielts-listening-academic|02-ielts-listening-academic.md|IELTS Listening Parts 3 and 4: Academic Discussions, MCQs, Signposting & Lecture Note Completion
03-|ielts-reading-tfng-ynng|03-ielts-reading-tfng-ynng.md|IELTS Reading True/False/Not Given & Yes/No/Not Given: Eliminating Over-Inference & Paraphrase Recognition
04-|ielts-reading-matching-speed|04-ielts-reading-matching-speed.md|IELTS Reading Matching Headings, Summary Completion & 60-Minute Pacing Strategy
05-|ielts-writing-t1-academic|05-ielts-writing-t1-academic.md|IELTS Academic Writing Task 1: Charts, Trends, Maps, Process Diagrams & The Band 8 Overview Formula
06-|ielts-writing-t1-gt|06-ielts-writing-t1-gt.md|IELTS General Training Writing Task 1: Formal, Semi-Formal & Informal Letters, Tone Control & Bullet Mastery
07-|ielts-writing-t2-blueprint|07-ielts-writing-t2-blueprint.md|IELTS Writing Task 2 Blueprint: All 5 Essay Types, Clear Thesis Position & PEEL Paragraph Depth
08-|ielts-writing-lexis-grammar|08-ielts-writing-lexis-grammar.md|IELTS Band 8+ Vocabulary, Academic Collocations & Eliminating Thai-Speaker Grammar Leaks
09-|ielts-speaking-p1-p2|09-ielts-speaking-p1-p2.md|IELTS Speaking Parts 1 and 2: Natural Fluency, Anti-Template Answers & The 2-Minute Cue Card Engine
10-|ielts-speaking-p3-pronunciation|10-ielts-speaking-p3-pronunciation.md|IELTS Speaking Part 3 and Pronunciation: Abstract Arguments, Word/Sentence Stress, Intonation & Thai L1 Fixes'

usage() {
  echo "Usage: $0 [--status | [--local-only | --upload-approved] [--overview-only] [--target-url URL] [both|th|en] [notebook-id]]" >&2
  exit 2
}

DELIVERY_MODE="local"
OVERVIEW_ONLY=0
MODE=""
CLI_NB_ID=""

while [ $# -gt 0 ]; do
  case "$1" in
    --status)
      if [ -n "$MODE" ] || [ -n "$CLI_NB_ID" ]; then usage; fi
      MODE="--status"
      shift
      ;;
    --local-only)
      DELIVERY_MODE="local"
      shift
      ;;
    --upload-approved)
      DELIVERY_MODE="upload"
      shift
      ;;
    --overview-only)
      OVERVIEW_ONLY=1
      shift
      ;;
    --target-url)
      [ $# -ge 2 ] || usage
      APP_URL="$2"
      shift 2
      ;;
    both|th|en)
      if [ -n "$MODE" ]; then usage; fi
      MODE="$1"
      shift
      ;;
    -*)
      usage
      ;;
    *)
      if [ -z "$MODE" ] || [ "$MODE" = "--status" ] || [ -n "$CLI_NB_ID" ]; then usage; fi
      CLI_NB_ID="$1"
      shift
      ;;
  esac
done

if [ -z "$MODE" ]; then
  MODE="both"
fi

if [ "$MODE" = "--status" ]; then
  [ -z "$CLI_NB_ID" ] || usage
else
  if [ -n "$CLI_NB_ID" ]; then
    if [[ ! "$CLI_NB_ID" =~ ^[a-zA-Z0-9_-]+$ || "$CLI_NB_ID" == -* ]]; then
      usage
    fi
  fi
fi

for value in "$RATE_LIMIT_WAIT_SECONDS" "$RATE_LIMIT_MAX_RETRIES" "$RATE_LIMIT_MAX_WAIT_SECONDS"; do
  if [[ ! "$value" =~ ^(0|[1-9][0-9]{0,7})$ ]]; then
    echo "Retry counts and delays must be non-negative integers." >&2
    exit 2
  fi
done

is_production_url() {
  local raw="$1"
  local host
  host="$(printf '%s' "$raw" | sed -E 's#^[a-zA-Z]+://##; s#/.*$##; s#:[0-9]+$##' | tr '[:upper:]' '[:lower:]')"
  case "$host" in
    elofocus.com|*.elofocus.com|gmat-prep-app-6af.pages.dev|*.gmat-prep-app-6af.pages.dev)
      return 0 ;;
    *)
      return 1 ;;
  esac
}

if [ "$MODE" != "--status" ] && [ "$DELIVERY_MODE" = "upload" ]; then
  if is_production_url "$APP_URL" && [ "${ELOFOCUS_APPROVE_PROD_UPLOAD:-0}" != "1" ]; then
    echo "BLOCKED: Refusing to upload review audio to production ($APP_URL) without explicit approval." >&2
    echo "Run in default --local-only review mode first, or point --target-url to an isolated staging origin." >&2
    echo "Once reviewed and approved, export ELOFOCUS_APPROVE_PROD_UPLOAD=1 and re-run with --upload-approved." >&2
    exit 2
  fi
fi

# A failed list request must never be interpreted as an empty account.
list_uploads() {
  local action="$1"
  local lang_filter="${2:-both}"
  curl -fsS --max-time 30 -H "User-Agent: Mozilla/5.0" "$APP_URL/api/lesson-audio?list=1" |
    python3 -c 'import json, sys
try:
    items = json.load(sys.stdin)["items"]
    if not isinstance(items, list):
        raise ValueError()
    live = {item["lessonId"]: item for item in items}
except (KeyError, TypeError, ValueError):
    sys.exit("Could not read the app audio listing. Check ELOFOCUS_APP_URL and network access.")
rows = [r.split("|") for r in sys.argv[1].splitlines() if r.strip()]
action = sys.argv[2]
mode = sys.argv[3]
th_keys = [r[1] for r in rows]
en_keys = [r[1] + "-en" for r in rows]
if action == "keys":
    target = []
    if mode in ("both", "th"):
        target.extend(th_keys)
    if mode in ("both", "en"):
        target.extend(en_keys)
    for k in target:
        if k in live:
            print(k)
else:
    if mode in ("both", "th"):
        print("IELTS Thai overview:", "live" if th_keys[0] in live else "missing")
        print("IELTS Thai lessons live: {}/{}".format(sum(k in live for k in th_keys[1:]), len(th_keys) - 1))
        for k in th_keys:
            if k in live:
                mb = (live[k].get("sizeBytes") or 0) / 1048576
                print("  - {}: {:.1f} MB".format(k, mb))
    if mode in ("both", "en"):
        print("IELTS English overview:", "live" if en_keys[0] in live else "missing")
        print("IELTS English lessons live: {}/{}".format(sum(k in live for k in en_keys[1:]), len(en_keys) - 1))
        for k in en_keys:
            if k in live:
                mb = (live[k].get("sizeBytes") or 0) / 1048576
                print("  - {}: {:.1f} MB".format(k, mb))' "$EPISODES" "$action" "$lang_filter"
}

report_local_review() {
  local nb_file="$OUT_ROOT/.notebook_id"
  if [ ! -s "$nb_file" ]; then
    echo "Local review cache: none yet ($OUT_ROOT)"
    return 0
  fi
  local nb_id manifest
  nb_id="$(tr -d ' \t\r\n' < "$nb_file")"
  manifest="$OUT_ROOT/$nb_id/review-manifest.json"
  if [ ! -s "$manifest" ]; then
    echo "Local review cache ($nb_id): 0 completed tracks"
    return 0
  fi
  python3 - "$manifest" << 'PY'
import json, os, sys
p = sys.argv[1]
data = json.load(open(p, encoding="utf-8"))
tracks = data.get("tracks") or {}
ready = [k for k, v in tracks.items() if os.path.isfile(v.get("filePath") or "")]
print(f"Local review cache ({data.get('notebookId', '?')}): {len(ready)}/22 tracks downloaded for review in {os.path.dirname(p)}")
for k in sorted(ready):
    t = tracks[k]
    mb = (t.get("sizeBytes") or 0) / 1048576
    dur = t.get("durationSec") or 0
    print(f"  - [local] {k}: {mb:.1f} MB ({dur}s)")
PY
}

echo "EloFocus IELTS 2026 Podcast Sync • mode=$MODE • delivery=$DELIVERY_MODE • $APP_URL"
if [ "$MODE" = "--status" ]; then
  list_uploads report both
  report_local_review
  exit 0
fi

EXISTING_KEYS=""
if [ "$DELIVERY_MODE" = "upload" ]; then
  EXISTING_KEYS="$(list_uploads keys "$MODE")"
else
  # Read-only check when reachable; never fails local review mode if offline
  EXISTING_KEYS="$(list_uploads keys "$MODE" 2>/dev/null || true)"
fi

EPISODE_COUNT="$(wc -l <<< "$EPISODES" | tr -d ' ')"
if [ "$MODE" = "both" ]; then
  TARGET_COUNT=$((EPISODE_COUNT * 2))
else
  TARGET_COUNT="$EPISODE_COUNT"
fi
LIVE_COUNT="$(grep -c . <<< "$EXISTING_KEYS" || true)"
if [ "$DELIVERY_MODE" = "upload" ] && [ "$LIVE_COUNT" -eq "$TARGET_COUNT" ]; then
  echo "All $TARGET_COUNT IELTS episodes for mode=$MODE are already live on $APP_URL (no overwrites performed)."
  list_uploads report "$MODE"
  exit 0
fi

USER_PY_BIN="$(python3 -c 'import site; print(site.USER_BASE + "/bin")' 2>/dev/null || true)"
export PATH="$PATH:$HOME/.local/bin:$HOME/.cargo/bin:/opt/homebrew/bin:/usr/local/bin${USER_PY_BIN:+:$USER_PY_BIN}"

mkdir -p "$OUT_ROOT"

echo "=== 1. Checking nlm CLI & Google NotebookLM Auth ==="
if ! command -v nlm >/dev/null 2>&1; then
  echo "nlm not found! Installing notebooklm-mcp-cli..."
  if command -v uv >/dev/null 2>&1; then
    uv tool install notebooklm-mcp-cli
  elif command -v pipx >/dev/null 2>&1; then
    pipx install notebooklm-mcp-cli
  else
    python3 -m pip install --user --break-system-packages notebooklm-mcp-cli 2>/dev/null \
      || python3 -m pip install --user notebooklm-mcp-cli
  fi
  hash -r 2>/dev/null || true
fi

if ! command -v nlm >/dev/null 2>&1; then
  echo "Could not find 'nlm' on PATH. Install via: uv tool install notebooklm-mcp-cli" >&2
  exit 1
fi

if ! nlm login --check >/dev/null 2>&1; then
  echo "Opening Chrome to sign into Google NotebookLM..."
  nlm login
fi

NB_ID_FILE="$OUT_ROOT/.notebook_id"
if [ -n "$CLI_NB_ID" ]; then
  NB_ID="$CLI_NB_ID"
elif [ -s "$NB_ID_FILE" ]; then
  NB_ID="$(tr -d ' \t\r\n' < "$NB_ID_FILE")"
  echo "Reusing saved IELTS Notebook ID: $NB_ID"
else
  echo "=== 2. Creating '$NOTEBOOK_TITLE' Notebook ==="
  NB_JSON="$(nlm notebook create "$NOTEBOOK_TITLE" --json)"
  NB_ID="$(python3 -c 'import json, re, sys
try:
    d = json.load(sys.stdin)
    for obj in (d, d.get("notebook") or {}):
        nid = obj.get("id") or obj.get("notebook_id")
        if isinstance(nid, str) and re.fullmatch(r"[A-Za-z0-9_-]+", nid):
            print(nid)
            sys.exit(0)
except (AttributeError, ValueError):
    pass
sys.exit("Could not parse Notebook ID from nlm notebook create output.")' <<< "$NB_JSON")"
  printf '%s\n' "$NB_ID" > "$NB_ID_FILE"
  echo "Created Notebook ID: $NB_ID"
fi

OUT_DIR="$OUT_ROOT/$NB_ID"
mkdir -p "$OUT_DIR"
SOURCES_FILE="$OUT_DIR/.sources.json"
REVIEW_MANIFEST="$OUT_DIR/review-manifest.json"
if [ ! -s "$REVIEW_MANIFEST" ]; then
  printf '{"schemaVersion":1,"notebookId":"%s","tracks":{}}\n' "$NB_ID" > "$REVIEW_MANIFEST"
fi

get_local_review_file() {
  local key="$1"
  python3 - "$REVIEW_MANIFEST" "$key" << 'PY'
import json, os, sys
manifest_path, key = sys.argv[1], sys.argv[2]
try:
    data = json.load(open(manifest_path, encoding="utf-8"))
    rec = (data.get("tracks") or {}).get(key)
    fp = rec.get("filePath") if isinstance(rec, dict) else ""
    if fp and os.path.isfile(fp) and os.path.getsize(fp) > 0:
        print(fp)
except Exception:
    pass
PY
}

record_local_review_track() {
  local key="$1" lang="$2" art_id="$3" file_path="$4" sha="$5" dur_sec="$6" size_bytes="$7"
  python3 - "$REVIEW_MANIFEST" "$NB_ID" "$key" "$lang" "$art_id" "$file_path" "$sha" "$dur_sec" "$size_bytes" << 'PY'
import json, sys, time
manifest_path, nb_id, key, lang, art_id, file_path, sha, dur_sec, size_bytes = sys.argv[1:10]
try:
    data = json.load(open(manifest_path, encoding="utf-8"))
except Exception:
    data = {"schemaVersion": 1, "notebookId": nb_id, "tracks": {}}
data.setdefault("tracks", {})[key] = {
    "lessonId": key,
    "lang": lang,
    "artifactId": art_id,
    "filePath": file_path,
    "sha256": sha,
    "durationSec": int(dur_sec or 0),
    "sizeBytes": int(size_bytes or 0),
    "savedAt": int(time.time()),
}
tmp = manifest_path + ".tmp"
with open(tmp, "w", encoding="utf-8") as f:
    json.dump(data, f, indent=2)
import os
os.replace(tmp, manifest_path)
PY
}

echo "=== 3. Syncing 11 IELTS Source Guides into Notebook $NB_ID ==="
nlm source list "$NB_ID" --json > "$SOURCES_FILE"

find_source_id() {
  local lesson_id="$1"
  local prefix="$2"
  local filename="$3"
  python3 -c 'import json, sys
lid, prefix, fname, fpath = sys.argv[1].lower(), sys.argv[2].lower(), sys.argv[3].lower(), sys.argv[4]
try:
    with open(fpath, "r", encoding="utf-8") as f:
        raw = json.load(f)
    items = raw if isinstance(raw, list) else raw.get("sources", [])
    for s in items:
        title = str(s.get("title") or "").lower()
        sid = str(s.get("id") or s.get("source_id") or "")
        if sid and (title == fname or lid in title or title.startswith(prefix)):
            print(sid)
            sys.exit(0)
except Exception:
    pass' "$lesson_id" "$prefix" "$filename" "$SOURCES_FILE"
}

ADDED_SOURCES=0
while IFS='|' read -r prefix lesson_id filename _title; do
  sid="$(find_source_id "$lesson_id" "$prefix" "$filename")"
  if [ -n "$sid" ]; then
    continue
  fi
  src_path="$SOURCES_DIR/$filename"
  if [ ! -s "$src_path" ]; then
    echo "Missing local source guide: $src_path" >&2
    exit 1
  fi
  echo "  -> Uploading source $filename ..."
  nlm source add "$NB_ID" --file "$src_path" --title "$filename" --wait --json >/dev/null 2>&1 \
    || nlm source add "$NB_ID" --file "$src_path" --title "$filename" --wait >/dev/null
  ADDED_SOURCES=1
done <<< "$EPISODES"

if [ "$ADDED_SOURCES" -eq 1 ]; then
  nlm source list "$NB_ID" --json > "$SOURCES_FILE"
fi

is_rate_limited() {
  grep -Eqi 'rate[ _-]?limit|code[": =]+8([^0-9]|$)|resource[_ ]exhausted|(^|http|status|code)[": =]*429([^0-9]|$)|too many requests|quota (exceeded|exhausted)' <<< "$1"
}

# Only trust the ID returned by this create request.
create_audio() {
  local lang="$1" sid="$2" focus="$3" response rc retry=0 wait_sec="$RATE_LIMIT_WAIT_SECONDS"
  while true; do
    rc=0
    response="$(nlm audio create "$NB_ID" --format deep_dive --length long --language "$lang" \
      --source-ids "$sid" --focus "$focus" --confirm --json 2>&1)" || rc=$?
    if ! is_rate_limited "$response"; then
      break
    fi
    if [ "$retry" -ge "$RATE_LIMIT_MAX_RETRIES" ]; then
      echo "NotebookLM rate limit persists. Stopping all new requests. Resume after quota resets." >&2
      RATE_LIMIT_BLOCKED=1
      return 1
    fi
    retry=$((retry + 1))
    if [ "$wait_sec" -gt "$RATE_LIMIT_MAX_WAIT_SECONDS" ]; then
      wait_sec="$RATE_LIMIT_MAX_WAIT_SECONDS"
    fi
    echo "NotebookLM rate limit. Retrying this episode in ${wait_sec}s ($retry/$RATE_LIMIT_MAX_RETRIES)."
    sleep "$wait_sec" || return 1
    wait_sec=$((wait_sec * 2))
  done

  if [ "$rc" -ne 0 ]; then
    echo "NotebookLM creation failed: ${response:0:300}" >&2
    return 1
  fi

  # Sets caller's local art_id without subshell so RATE_LIMIT_BLOCKED propagates cleanly.
  art_id="$(python3 -c 'import json, re, sys
try:
    data = json.load(sys.stdin)
    if data.get("error") or data.get("status") in ("error", "failed"):
        sys.exit("NotebookLM creation failed: " + str(data.get("error"))[:300])
    for obj in (data, data.get("artifact") or {}):
        aid = obj.get("artifact_id") or obj.get("id")
        if isinstance(aid, str) and re.fullmatch(r"[A-Za-z0-9_-]+", aid):
            print(aid)
            sys.exit(0)
except (AttributeError, ValueError):
    pass
sys.exit("No confirmed artifact ID. Check NotebookLM Studio before retrying.")' <<< "$response")" || return 1
}

get_artifact_status() {
  local target_id="$1"
  nlm studio status "$NB_ID" --json | python3 -c 'import json, sys
tid = sys.argv[1]
try:
    raw = json.loads(sys.stdin.read() or "[]")
    items = raw if isinstance(raw, list) else raw.get("artifacts", [])
    for a in items:
        aid = a.get("id") or a.get("artifact_id") or ""
        if aid == tid:
            print(str(a.get("status", "")).lower())
            sys.exit(0)
except (ValueError, AttributeError, TypeError):
    sys.exit("Could not read the NotebookLM studio status.")' "$target_id"
}

file_sha256() {
  python3 - "$1" << 'PY'
import hashlib, sys
h = hashlib.sha256()
with open(sys.argv[1], "rb") as f:
    for chunk in iter(lambda: f.read(65536), b""):
        h.update(chunk)
print(h.hexdigest())
PY
}

SEEN_HASHES_FILE="$OUT_DIR/.uploaded_hashes.txt"
touch "$SEEN_HASHES_FILE"

get_audio_duration_sec() {
  local fpath="$1"
  if command -v afinfo >/dev/null 2>&1; then
    afinfo "$fpath" 2>/dev/null | awk '/estimated duration:/ { printf "%.0f\n", $3; exit }'
  elif command -v ffprobe >/dev/null 2>&1; then
    ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "$fpath" 2>/dev/null | awk '{ printf "%.0f\n", $1; exit }'
  else
    echo "0"
  fi
}

upload_episode() {
  local upload_key="$1"
  local file_path="$2"

  # Strict namespace guard: never write outside ielts-* keys
  case "$upload_key" in
    ielts-*) ;;
    *)
      echo "BLOCKED: Refusing to upload non-IELTS key '$upload_key'." >&2
      return 1 ;;
  esac

  # No-overwrite guard: double-check existing remote keys
  if grep -Fxq "$upload_key" <<< "$EXISTING_KEYS"; then
    echo "  [SKIP] Remote key $upload_key already exists — refusing to overwrite."
    return 0
  fi

  local size_bytes
  size_bytes="$(wc -c < "$file_path" | tr -d ' ')"

  # Cloudflare KV limit is 25 MiB (API allows up to 23 MB). Re-encode cleanly if > 22.5 MB.
  if [ "$size_bytes" -gt 23500000 ]; then
    local compressed="${file_path%.m4a}-compact.m4a"
    if command -v ffmpeg >/dev/null 2>&1; then
      echo "  -> File is $((size_bytes / 1048576)) MB (>22.5 MB). Compressing cleanly to 64k AAC via ffmpeg..."
      ffmpeg -y -i "$file_path" -c:a aac -b:a 64k "$compressed" >/dev/null 2>&1 || return 1
      file_path="$compressed"
    elif command -v afconvert >/dev/null 2>&1; then
      echo "  -> File is $((size_bytes / 1048576)) MB (>22.5 MB). Compressing cleanly to 64k AAC via macOS afconvert..."
      afconvert -f m4af -d aac -b 64000 "$file_path" "$compressed" >/dev/null 2>&1 || return 1
      file_path="$compressed"
    else
      echo "  !! Warning: $file_path is $((size_bytes / 1048576)) MB (>23 MB limit) and neither ffmpeg nor afconvert is available." >&2
      return 1
    fi
  fi

  echo "  -> Uploading $upload_key to $APP_URL"
  curl -fsS --max-time 300 -H "User-Agent: Mozilla/5.0" \
    -F "lessonId=$upload_key" -F "file=@$file_path" \
    "$APP_URL/api/lesson-audio?lessonId=$upload_key" |
    python3 -c 'import json, sys
try:
    result = json.load(sys.stdin)
    if result.get("ok") is True and result.get("lessonId") == sys.argv[1]:
        sys.exit(0)
except (ValueError, AttributeError):
    pass
sys.exit("Upload was not confirmed for " + sys.argv[1])' "$upload_key"
}

build_focus_prompt() {
  local lang="$1" try_num="$2" topic_title="$3"
  if [ "$lang" = "th" ]; then
    if [ "$try_num" -eq 1 ]; then
      printf "สร้างพอดแคสต์ภาษาไทยแบบเจาะลึก 2 พิธีกร ความยาว 18 ถึง 25 นาที (ต้องยาวเกิน 15 นาทีอย่างแน่นอน) สำหรับผู้เรียนไทยที่เตรียมสอบ IELTS 2026 เป้าหมาย Band 7.5-8.5+ โดยโฟกัสเฉพาะหัวข้อ '%s' เท่านั้น ยึดข้อมูลทางการในเอกสาร (รวมถึงตัวเลือก IELTS on computer (Writing on Paper) ของ IDP ไทยตั้งแต่ 6 ต.ค. 2026 และย้ำว่าเกณฑ์แปลงคะแนนดิบเป็น Band เป็นค่าเฉลี่ยโดยประมาณที่อาจต่างกันเล็กน้อยตามชุดข้อสอบ) เล่าอย่างเป็นธรรมชาติ สนุก ชัดเจน ไม่เร่งรีบ ครอบคลุมครบ 6 ช่วง: (1) ภาพรวมและกรอบวิธีคิดระดับ Band 8+ พร้อมอัปเดตรูปแบบสอบปี 2026; (2) เจาะลึกหลักเกณฑ์การให้คะแนนและโครงสร้างทีละขั้น; (3) เปรียบเทียบตัวอย่าง Band 6.0 กับ Band 8.5 แบบลงรายละเอียดทุกประโยคและคำศัพท์สำคัญ; (4) เจาะกับดักและจุดอ่อนเฉพาะของคนไทย (Thai L1 pitfalls) พร้อมวิธีแก้ที่ใช้ได้จริงทันที; (5) ช่วงฝึกคิดตามแบบ Interactive Audio Drill ตั้งโจทย์ เว้นจังหวะสั้น ๆ แล้วเฉลยเหตุผลชัด ๆ; (6) เช็กลิสต์วันสอบและแผนฝึก 7-14 วัน ห้ามสรุปสั้นหรือข้ามตัวอย่างในเอกสารเด็ดขาด" "$topic_title"
    else
      printf "ตอนก่อนหน้าสั้นเกินไป กรุณาสร้างพอดแคสต์ภาษาไทย 2 พิธีกรที่ยาวและละเอียดกว่าเดิมมาก ความยาว 20 ถึง 28 นาที โฟกัสเฉพาะ '%s' อธิบายช้า ๆ ชัด ๆ ไล่ครบทุกกฎ ทุกตัวอย่างเปรียบเทียบ Band 6 กับ Band 8.5 ทุกจุดอ่อนของคนไทย ทุกโจทย์ Interactive Drill และกลยุทธ์บริหารเวลาในห้องสอบแบบไม่ข้ามรายละเอียดแม้แต่ข้อเดียว" "$topic_title"
    fi
  else
    if [ "$try_num" -eq 1 ]; then
      printf "Create an exhaustive, unhurried 18-to-25 minute (strictly OVER 15 minutes) native English IELTS 2026 Band 8.0+ masterclass podcast exclusively on '%s'. Stay strictly accurate to the source material (including IDP Thailand's IELTS on computer Writing on Paper option from 6 Oct 2026, and clearly noting that raw-to-band conversions are approximate averages that vary slightly across test versions while Academic and General Training Reading differ). Take your time and unpack EVERY section in depth across 6 chapters: (1) Big-picture Band 8+ mental model and 2026 delivery options; (2) Official scoring criteria, rubrics, and step-by-step mechanics; (3) Detailed Band 6.0 vs. Band 8.5 worked makeovers comparing exact wording, collocations, and structure; (4) High-frequency Thai-speaker L1 pitfalls and precise permanent fixes; (5) Interactive audio drills where you pose a realistic prompt, pause briefly, and unpack the Band 8+ solution; (6) Exam-day pacing checklist and actionable daily practice routine. Do NOT rush or summarize briefly—cover every example and nuance thoroughly." "$topic_title"
    else
      printf "Previous episode was too short. Create a MUCH LONGER, deeply detailed 20-to-28 minute native English IELTS 2026 Band 8.0+ seminar strictly on '%s'. Walk slowly through EVERY single rule, rubric distinction, Band 6 vs Band 8.5 worked example, Thai-speaker L1 error fix, interactive audio drill, and exam-day trap in the source material with lively two-host dialogue and concrete spoken examples." "$topic_title"
    fi
  fi
}

generate_and_sync_episode() {
  local lang="$1" prefix="$2" lesson_id="$3" filename="$4" topic_title="$5"
  local upload_key="$lesson_id"
  if [ "$lang" = "en" ]; then
    upload_key="${lesson_id}-en"
  fi
  local checkpoint="$OUT_DIR/$upload_key.pending"
  local sid try_num focus_prompt art_id attempt st out_file h_new dur_sec size_bytes cached_local

  echo "[$prefix][$lang] $topic_title -> $upload_key"
  if grep -Fxq "$upload_key" <<< "$EXISTING_KEYS"; then
    echo "  [SKIP] Already live on $APP_URL (never overwritten)."
    return 0
  fi

  # Check local review manifest first so checkpoints are always preserved and reused!
  cached_local="$(get_local_review_file "$upload_key")"
  if [ -n "$cached_local" ]; then
    if [ "$DELIVERY_MODE" = "local" ]; then
      echo "  [SKIP] Already downloaded for local review: $cached_local"
      return 0
    fi
    echo "  -> Reusing locally reviewed audio: $cached_local"
    upload_episode "$upload_key" "$cached_local" || return 1
    h_new="$(file_sha256 "$cached_local")" || return 1
    if ! grep -Fxq "$h_new" "$SEEN_HASHES_FILE"; then
      echo "$h_new" >> "$SEEN_HASHES_FILE" || return 1
    fi
    echo "  -> Upload confirmed for $upload_key"
    return 0
  fi

  sid="$(find_source_id "$lesson_id" "$prefix" "$filename")"
  if [ -z "$sid" ]; then
    echo "Missing NotebookLM source for $upload_key ($filename). Check notebook $NB_ID." >&2
    return 1
  fi

  try_num=1
  if [ -s "$checkpoint" ]; then
    read -r try_num art_id < "$checkpoint" || return 1
    [[ "$try_num" =~ ^[12]$ && "$art_id" =~ ^[a-zA-Z0-9_-]+$ ]] || return 1
    echo "  -> Resuming $art_id (attempt $try_num)"
  else
    art_id=""
  fi

  while true; do
    if [ -z "$art_id" ]; then
      focus_prompt="$(build_focus_prompt "$lang" "$try_num" "$topic_title")"
      create_audio "$lang" "$sid" "$focus_prompt" || return 1
      printf '%s %s\n' "$try_num" "$art_id" > "$checkpoint" || return 1
    fi

    echo "  -> Waiting for NotebookLM artifact $art_id"
    for ((attempt=1; attempt<=48; attempt++)); do
      st="$(get_artifact_status "$art_id")" || return 1
      case "$st" in
        completed|ready) break ;;
        failed|error)
          echo "NotebookLM generation failed for $upload_key." >&2
          rm -f "$checkpoint"
          return 1 ;;
      esac
      sleep 15 || return 1
    done
    if [ "$attempt" -gt 48 ]; then
      echo "Still pending. Run again to resume $art_id." >&2
      return 1
    fi

    out_file="$OUT_DIR/$upload_key-$art_id.m4a"
    if [ ! -s "$out_file" ]; then
      local partial="$out_file.$$.part.m4a"
      nlm download audio "$NB_ID" --id "$art_id" --output "$partial" --no-progress || return 1
      mv "$partial" "$out_file" || return 1
    fi
    [ -s "$out_file" ] || return 1

    h_new="$(file_sha256 "$out_file")" || return 1
    if grep -Fxq "$h_new" "$SEEN_HASHES_FILE"; then
      echo "Duplicate audio detected for $upload_key. Check status with --status." >&2
      return 1
    fi

    dur_sec="$(get_audio_duration_sec "$out_file")" || dur_sec=0
    if [ "${dur_sec:-0}" -gt 0 ] && [ "$dur_sec" -lt 900 ] && [ "$try_num" -eq 1 ]; then
      echo "  -> Audio is ${dur_sec}s (<15 min). Requesting a deeper 20+ min cut once."
      try_num=2
      art_id=""
      rm -f "$checkpoint" || return 1
      continue
    fi

    size_bytes="$(wc -c < "$out_file" | tr -d ' ')"

    if [ "$DELIVERY_MODE" = "local" ]; then
      record_local_review_track "$upload_key" "$lang" "$art_id" "$out_file" "$h_new" "$dur_sec" "$size_bytes" || return 1
      rm -f "$checkpoint" || return 1
      echo "  -> Saved locally for review (no remote upload): $out_file"
      return 0
    fi

    upload_episode "$upload_key" "$out_file" || return 1
    record_local_review_track "$upload_key" "$lang" "$art_id" "$out_file" "$h_new" "$dur_sec" "$size_bytes" || return 1
    echo "$h_new" >> "$SEEN_HASHES_FILE" || return 1
    rm -f "$checkpoint" || return 1
    echo "  -> Upload confirmed for $upload_key"
    return 0
  done
}

echo "=== 4. Running IELTS Episodes (mode=$MODE, delivery=$DELIVERY_MODE, overview_only=$OVERVIEW_ONLY) ==="
result=0
while IFS='|' read -r prefix lesson_id filename title; do
  if [ "$OVERVIEW_ONLY" -eq 1 ] && [ "$prefix" != "00-" ]; then
    continue
  fi
  if [ "$MODE" = "both" ] || [ "$MODE" = "th" ]; then
    if ! generate_and_sync_episode "th" "$prefix" "$lesson_id" "$filename" "$title" </dev/null; then
      result=1
      if [ "$RATE_LIMIT_BLOCKED" -eq 1 ]; then
        result=75
        break
      fi
      echo "Could not sync $lesson_id (th)." >&2
    fi
  fi
  if [ "$MODE" = "both" ] || [ "$MODE" = "en" ]; then
    if ! generate_and_sync_episode "en" "$prefix" "$lesson_id" "$filename" "$title" </dev/null; then
      result=1
      if [ "$RATE_LIMIT_BLOCKED" -eq 1 ]; then
        result=75
        break
      fi
      echo "Could not sync ${lesson_id}-en (en)." >&2
    fi
  fi
done <<< "$EPISODES"

if [ "$DELIVERY_MODE" = "local" ]; then
  echo "=== Local review summary (zero production writes) ==="
  report_local_review
else
  echo "=== Checking remote IELTS episodes on $APP_URL ==="
  list_uploads report "$MODE"
fi
exit "$result"
