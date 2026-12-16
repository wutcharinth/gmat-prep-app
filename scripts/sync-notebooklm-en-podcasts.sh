#!/usr/bin/env bash
set -euo pipefail

# Bash 3.2+ (including macOS). Run from the repo or as a standalone download.
#   bash sync-notebooklm-en-podcasts.sh --status   # Read the app listing only
#   bash sync-notebooklm-en-podcasts.sh [notebook-id]
# Set NLM_RATE_LIMIT_MAX_RETRIES=0 to stop on the first quota response.
trap 'echo "Sync interrupted. Run again to resume." >&2; exit 130' INT

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
if [ ! -f "$REPO_ROOT/scripts/upload-notebooklm-audio.sh" ]; then
  REPO_ROOT="$PWD"
fi
OUT_DIR="$REPO_ROOT/notebooklm-audio-out-en"
APP_URL="${GMAT_APP_URL:-https://gmat-prep-app-6af.pages.dev}"
NB_ID="${1:-79e43b68-b4c8-46d5-b4e7-628332b9eca9}"

RATE_LIMIT_WAIT_SECONDS="${NLM_RATE_LIMIT_WAIT_SECONDS:-900}"
RATE_LIMIT_MAX_RETRIES="${NLM_RATE_LIMIT_MAX_RETRIES:-4}"
RATE_LIMIT_MAX_WAIT_SECONDS="${NLM_RATE_LIMIT_MAX_WAIT_SECONDS:-3600}"
RATE_LIMIT_BLOCKED=0

EPISODES='00-|master-overview|GMAT Focus 705+ Master Overview: all three sections, scoring, pacing, adaptive testing, review and study plan
01-|qr-number-properties|Number Properties, Divisibility & Remainders
02-|qr-ratios-percents|Ratios, Percentages & Weighted Averages
03-|qr-rates-work|Rates, Work & Relative Speed
04-|qr-algebra-inequalities|Algebra, Inequalities & Absolute Value
05-|qr-combinatorics-prob|Combinatorics, Probability & Overlapping Sets
06-|vr-cr-core|CR Core: Argument Structure & Assumptions
07-|vr-cr-weaken-strengthen|CR Advanced: Weaken, Strengthen, Evaluate & Boldface
08-|vr-rc-mechanics|Reading Comprehension: Structure, Inference & Speed
09-|di-data-sufficiency|Data Sufficiency: AD/BCE Method & Trap Immunity
10-|di-msr-ta-gi-tpa|MSR, Table Analysis, Graphics & Two-Part Analysis'

# A failed list request must never be interpreted as an empty account.
list_uploads() {
  curl -fsS --max-time 30 -H "User-Agent: Mozilla/5.0" "$APP_URL/api/lesson-audio?list=1" |
    python3 -c 'import json, sys
try:
    items = json.load(sys.stdin)["items"]
    if not isinstance(items, list):
        raise ValueError()
    live = {item["lessonId"]: item for item in items}
except (KeyError, TypeError, ValueError):
    sys.exit("Could not read the app audio listing. Check GMAT_APP_URL and network access.")
expected = [row.split("|")[1] + "-en" for row in sys.argv[1].splitlines()]
if sys.argv[2] == "keys":
    for key in expected:
        if key in live:
            print(key)
else:
    print("English overview:", "live" if expected[0] in live else "missing")
    print("English lessons live: {}/{}".format(sum(k in live for k in expected[1:]), len(expected)-1))
    for key in expected:
        if key in live:
            mb = (live[key].get("sizeBytes") or 0) / 1048576
            print("  - {}: {:.1f} MB".format(key, mb))' "$EPISODES" "$1"
}

echo "English podcast sync • EP 00 + 10 lessons • $APP_URL"
if [ "$NB_ID" = "--status" ]; then
  list_uploads report
  exit 0
fi
if [[ ! "$NB_ID" =~ ^[a-zA-Z0-9_-]+$ || "$NB_ID" == -* || $# -gt 1 ]]; then
  echo "Usage: $0 [--status | notebook-id]" >&2
  exit 2
fi
for value in "$RATE_LIMIT_WAIT_SECONDS" "$RATE_LIMIT_MAX_RETRIES" "$RATE_LIMIT_MAX_WAIT_SECONDS"; do
  if [[ ! "$value" =~ ^(0|[1-9][0-9]{0,7})$ ]]; then
    echo "Retry counts and delays must be non-negative integers." >&2
    exit 2
  fi
done
EXISTING_KEYS="$(list_uploads keys)"
if [ "$(grep -c . <<< "$EXISTING_KEYS" || true)" -eq "$(wc -l <<< "$EPISODES")" ]; then
  list_uploads report
  exit 0
fi

USER_PY_BIN="$(python3 -c 'import site; print(site.USER_BASE + "/bin")' 2>/dev/null || true)"
export PATH="$PATH:$HOME/.local/bin:$HOME/.cargo/bin:/opt/homebrew/bin:/usr/local/bin${USER_PY_BIN:+:$USER_PY_BIN}"

OUT_DIR="$OUT_DIR/$NB_ID"
mkdir -p "$OUT_DIR"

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
  echo "Could not find 'nlm' on PATH. Install via: uv tool install notebooklm-mcp-cli"
  exit 1
fi

if ! nlm login --check >/dev/null 2>&1; then
  echo "Opening Chrome to sign into Google NotebookLM..."
  nlm login
fi

echo "Notebook ID: $NB_ID"

echo "=== 2. Mapping sources ==="
SOURCES_FILE="$OUT_DIR/.sources.json"
nlm source list "$NB_ID" --json > "$SOURCES_FILE"

find_source_id() {
  local lesson_id="$1"
  local prefix="$2"
  python3 -c 'import json, sys
lid, prefix, fpath = sys.argv[1].lower(), sys.argv[2].lower(), sys.argv[3]
try:
    with open(fpath, "r", encoding="utf-8") as f:
        raw = json.load(f)
    items = raw if isinstance(raw, list) else raw.get("sources", [])
    for s in items:
        title = str(s.get("title") or "").lower()
        sid = str(s.get("id") or s.get("source_id") or "")
        if sid and (lid in title or title.startswith(prefix)):
            print(sid)
            sys.exit(0)
except Exception:
    pass' "$lesson_id" "$prefix" "$SOURCES_FILE"
}

is_rate_limited() {
  grep -Eqi 'rate[ _-]?limit|code[": =]+8([^0-9]|$)|resource[_ ]exhausted|(^|http|status|code)[": =]*429([^0-9]|$)|too many requests|quota (exceeded|exhausted)' <<< "$1"
}

# Only trust the ID returned by this create request. Another user may have
# created an unrelated Studio artifact during a long quota wait.
create_audio() {
  local sid="$1" focus="$2" response rc retry=0 wait_sec="$RATE_LIMIT_WAIT_SECONDS"
  while true; do
    rc=0
    response="$(nlm audio create "$NB_ID" --format deep_dive --length long --language en \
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
  # Set the caller's local art_id. Avoid a subshell around create_audio so
  # RATE_LIMIT_BLOCKED propagates to the batch loop.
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

upload_en_episode() {
  local upload_key="$1"
  local file_path="$2"
  local size_bytes
  size_bytes="$(wc -c < "$file_path" | tr -d ' ')"

  # Cloudflare KV limit is 25 MiB (our API allows up to 23 MB). Re-encode cleanly if ever > 22.5 MB.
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
      echo "  !! Warning: $file_path is $((size_bytes / 1048576)) MB (>23 MB limit) and neither ffmpeg nor afconvert is available."
      return 1
    fi
  fi

  echo "  -> Uploading $upload_key"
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

generate_and_upload_lesson() {
  local prefix="$1" lesson_id="$2" topic_title="$3"
  local upload_key="${lesson_id}-en"
  local out_file
  local checkpoint="$OUT_DIR/$upload_key.pending"
  local sid try_num focus_prompt art_id attempt st h_new dur_sec
  echo "[$prefix] $topic_title -> $upload_key"
  if grep -Fxq "$upload_key" <<< "$EXISTING_KEYS"; then
    echo "  [SKIP] Already live."
    return 0
  fi
  sid="$(find_source_id "$lesson_id" "$prefix")"
  if [ -z "$sid" ]; then
    echo "Missing NotebookLM source for $upload_key. Check the notebook source list." >&2
    return 1
  fi

  try_num=1
  if [ -s "$checkpoint" ]; then
    read -r try_num art_id < "$checkpoint" || return 1
    [[ "$try_num" =~ ^[12]$ && "$art_id" =~ ^[a-zA-Z0-9_-]+$ ]] || return 1
    echo "  -> Resuming $art_id"
  else
    art_id=""
  fi

  while true; do
    if [ -z "$art_id" ]; then
      if [ "$try_num" -eq 1 ]; then
        focus_prompt="Create an exhaustive, unhurried 18-to-25 minute (strictly OVER 15 minutes) native English GMAT Focus Edition (675-705+ target) masterclass podcast exclusively on '${topic_title}'. Take your time and unpack EVERY section in depth across 6 chapters: (1) Big-picture intuition and visual mental models; (2) Every golden rule and formula derived slowly from first principles; (3) Step-by-step walkthroughs of EVERY worked example in the source, comparing the slow textbook method vs. the 30-second 705+ shortcut; (4) Interactive audio mental drills where you pose a question, pause briefly, and unpack the answer; (5) Every high-level 655-705+ trap and distractor pattern; (6) Exam-day pacing checklist and final synthesis. Do NOT rush or summarize briefly—cover every example and nuance thoroughly."
      else
        focus_prompt="Previous episode was too short. Create a MUCH LONGER, deeply detailed 20-to-28 minute native English GMAT Focus 705+ seminar strictly on '${topic_title}'. Walk slowly through EVERY single rule, derivation, worked example, alternative shortcut, counterexample, edge case, and classic trap in the source material with lively back-and-forth debate and concrete numerical walkthroughs."
      fi
      create_audio "$sid" "$focus_prompt" || return 1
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
      echo "Duplicate audio for $upload_key. Check the app with --status." >&2
      return 1
    fi
    dur_sec="$(get_audio_duration_sec "$out_file")" || dur_sec=0
    if [ "${dur_sec:-0}" -gt 0 ] && [ "$dur_sec" -lt 900 ] && [ "$try_num" -eq 1 ]; then
      echo "  -> Shorter than 15 minutes. Requesting a longer version once."
      try_num=2
      art_id=""
      rm -f "$checkpoint" || return 1
      continue
    fi
    upload_en_episode "$upload_key" "$out_file" || return 1
    echo "$h_new" >> "$SEEN_HASHES_FILE" || return 1
    rm -f "$checkpoint" || return 1
    echo "  -> Upload confirmed for $upload_key"
    return 0
  done
}

echo "=== 3. Syncing English overview and lessons ==="
result=0
while IFS='|' read -r prefix lesson_id title; do
  if ! generate_and_upload_lesson "$prefix" "$lesson_id" "$title" </dev/null; then
    result=1
    if [ "$RATE_LIMIT_BLOCKED" -eq 1 ]; then
      result=75
      break
    fi
    echo "Could not sync $lesson_id-en." >&2
  fi
done <<< "$EPISODES"

echo "=== Checking live English episodes ==="
list_uploads report
exit "$result"
