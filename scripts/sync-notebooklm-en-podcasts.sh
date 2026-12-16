#!/usr/bin/env bash
set -euo pipefail

# Turnkey Google NotebookLM English (EN) Podcast Generator & Auto-Uploader for All 10 Lessons
# Compatible with macOS default Bash 3.2+ and Linux Bash 4/5+.
#
# - Reuses your existing NotebookLM notebook (all 11 GMAT Focus sources already uploaded!)
# - Generates 10+ min native English 2-host Deep Dive Audio Overviews for all 10 lessons
# - Uploads strictly to "<lessonId>-en" so your existing 11 Thai podcasts are 100% untouched!
# - Safe to re-run/resume: automatically skips any "-en" episode already live in Cloudflare KV
# - Strict pre/post artifact ID diffing + completion polling + SHA-256 deduplication
#
# Usage:
#   ./scripts/sync-notebooklm-en-podcasts.sh                                       # Uses your existing notebook
#   ./scripts/sync-notebooklm-en-podcasts.sh 79e43b68-b4c8-46d5-b4e7-628332b9eca9  # Explicit notebook ID

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
OUT_DIR="$REPO_ROOT/notebooklm-audio-out-en"
APP_URL="${GMAT_APP_URL:-https://gmat-prep-app-6af.pages.dev}"
NB_ID="${1:-79e43b68-b4c8-46d5-b4e7-628332b9eca9}"

USER_PY_BIN="$(python3 -c 'import site; print(site.USER_BASE + "/bin")' 2>/dev/null || true)"
export PATH="$HOME/.local/bin:$HOME/.cargo/bin:/opt/homebrew/bin:/usr/local/bin:${USER_PY_BIN:+$USER_PY_BIN:}$PATH"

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
echo "Target App:  $APP_URL"

# Fetch already uploaded keys so re-running safely skips completed English episodes
EXISTING_KEYS="$(curl -sS -H "User-Agent: Mozilla/5.0" "$APP_URL/api/lesson-audio?list=1" | python3 -c 'import json,sys
try:
    d = json.load(sys.stdin)
    for x in d.get("items", []):
        lid = str(x.get("lessonId", ""))
        if lid:
            print(lid)
except Exception:
    pass')"

already_uploaded() {
  local needle="$1"
  printf '%s\n' "$EXISTING_KEYS" | grep -qx "$needle"
}

echo ""
echo "=== 2. Mapping All 10 Lesson Sources Inside Notebook $NB_ID ==="
SOURCES_FILE="$OUT_DIR/.sources.json"
nlm source list "$NB_ID" --json 2>/dev/null > "$SOURCES_FILE" || echo '[]' > "$SOURCES_FILE"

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

list_studio_ids() {
  nlm studio status "$NB_ID" --json 2>/dev/null | python3 -c 'import json,sys
try:
    raw = json.loads(sys.stdin.read() or "[]")
    items = raw if isinstance(raw, list) else raw.get("artifacts", [])
    for a in items:
        aid = a.get("id") or a.get("artifact_id") or ""
        if aid:
            print(str(aid))
except Exception:
    pass'
}

extract_new_art_id() {
  local create_out="$1"
  local before_ids="$2"
  local after_ids="$3"
  python3 - "$create_out" "$before_ids" "$after_ids" << 'PY'
import json, re, sys
create_out, before_raw, after_raw = sys.argv[1], sys.argv[2], sys.argv[3]
before_set = set(x.strip() for x in before_raw.splitlines() if x.strip())
after_list = [x.strip() for x in after_raw.splitlines() if x.strip()]

try:
    d = json.loads(create_out)
    if isinstance(d, dict):
        for k in ("artifact_id", "id"):
            val = d.get(k)
            if isinstance(val, str) and len(val) > 8 and val not in before_set:
                print(val)
                sys.exit(0)
        nested = d.get("artifact")
        if isinstance(nested, dict):
            for k in ("artifact_id", "id"):
                val = nested.get(k)
                if isinstance(val, str) and len(val) > 8 and val not in before_set:
                    print(val)
                    sys.exit(0)
except Exception:
    pass

uuids = re.findall(r"[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}", create_out, re.I)
for u in uuids:
    if u in after_list and u not in before_set:
        print(u)
        sys.exit(0)

diff = [x for x in after_list if x not in before_set]
if diff:
    print(diff[0])
    sys.exit(0)

if uuids:
    print(uuids[-1])
PY
}

get_artifact_status() {
  local target_id="$1"
  nlm studio status "$NB_ID" --json 2>/dev/null | python3 -c 'import json, sys
tid = sys.argv[1]
try:
    raw = json.loads(sys.stdin.read() or "[]")
    items = raw if isinstance(raw, list) else raw.get("artifacts", [])
    for a in items:
        aid = a.get("id") or a.get("artifact_id") or ""
        if aid == tid:
            print(str(a.get("status", "")).lower())
            sys.exit(0)
except Exception:
    pass' "$target_id"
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
      ffmpeg -y -i "$file_path" -c:a aac -b:a 64k "$compressed" >/dev/null 2>&1
      file_path="$compressed"
    elif command -v afconvert >/dev/null 2>&1; then
      echo "  -> File is $((size_bytes / 1048576)) MB (>22.5 MB). Compressing cleanly to 64k AAC via macOS afconvert..."
      afconvert -f m4af -d aac -b 64000 "$file_path" "$compressed" >/dev/null 2>&1
      file_path="$compressed"
    else
      echo "  !! Warning: $file_path is $((size_bytes / 1048576)) MB (>23 MB limit) and neither ffmpeg nor afconvert is available."
      return 1
    fi
  fi

  "$REPO_ROOT/scripts/upload-notebooklm-audio.sh" "$upload_key" "$file_path"
}

generate_and_upload_lesson() {
  local prefix="$1"
  local lesson_id="$2"
  local topic_title="$3"
  local upload_key="${lesson_id}-en"
  local out_file="$OUT_DIR/${lesson_id}-en-notebooklm.m4a"
  local min_duration_sec=900 # 15 minutes minimum

  echo ""
  echo "------------------------------------------------------------------"
  echo "Lesson [$prefix]: $topic_title  -->  key: $upload_key"
  echo "------------------------------------------------------------------"

  if already_uploaded "$upload_key"; then
    echo "  [SKIP] $upload_key is already live in Cloudflare KV!"
    return 0
  fi

  local sid
  sid="$(find_source_id "$lesson_id" "$prefix")"
  echo "  -> Source ID: ${sid:-ALL (fallback)}"

  for try_num in 1 2; do
    local focus_prompt
    if [ "$try_num" -eq 1 ]; then
      focus_prompt="Create an exhaustive, unhurried 18-to-25 minute (strictly OVER 15 minutes) native English GMAT Focus Edition (675-705+ target) masterclass podcast exclusively on '${topic_title}'. Take your time and unpack EVERY section in depth across 6 chapters: (1) Big-picture intuition and visual mental models; (2) Every golden rule and formula derived slowly from first principles; (3) Step-by-step walkthroughs of EVERY worked example in the source, comparing the slow textbook method vs. the 30-second 705+ shortcut; (4) Interactive audio mental drills where you pose a question, pause briefly, and unpack the answer; (5) Every high-level 655-705+ trap and distractor pattern; (6) Exam-day pacing checklist and final synthesis. Do NOT rush or summarize briefly—cover every example and nuance thoroughly."
    else
      focus_prompt="Previous episode was too short. Create a MUCH LONGER, deeply detailed 20-to-28 minute native English GMAT Focus 705+ seminar strictly on '${topic_title}'. Walk slowly through EVERY single rule, derivation, worked example, alternative shortcut, counterexample, edge case, and classic trap in the source material with lively back-and-forth debate and concrete numerical walkthroughs."
    fi

    local before_ids after_ids create_out art_id
    before_ids="$(list_studio_ids)"

    if [ -n "$sid" ]; then
      create_out="$(nlm audio create "$NB_ID" \
        --format deep_dive \
        --length long \
        --language en \
        --source-ids "$sid" \
        --focus "$focus_prompt" \
        --confirm \
        --json 2>&1 || true)"
    else
      create_out="$(nlm audio create "$NB_ID" \
        --format deep_dive \
        --length long \
        --language en \
        --focus "$focus_prompt" \
        --confirm \
        --json 2>&1 || true)"
    fi

    echo "  -> Create (try $try_num/2) response: $(printf '%s' "$create_out" | tr '\n' ' ' | cut -c1-160)"
    sleep 3
    after_ids="$(list_studio_ids)"
    art_id="$(extract_new_art_id "$create_out" "$before_ids" "$after_ids")"

    if [ -z "$art_id" ]; then
      echo "  !! ERROR: Could not detect new artifact_id for $upload_key (may have hit NotebookLM rate limit). Re-run later to resume."
      return 1
    fi

    echo "  -> Polling NotebookLM artifact $art_id (target 15-25+ mins, waiting up to ~12 mins)..."
    for attempt in $(seq 1 48); do
      local st
      st="$(get_artifact_status "$art_id")"
      if [ "$st" = "failed" ] || [ "$st" = "error" ]; then
        echo "  !! NotebookLM returned status=$st for $upload_key ($art_id)"
        break
      fi

      if [ "$st" = "completed" ] || [ "$st" = "ready" ]; then
        rm -f "$out_file"
        if nlm download audio "$NB_ID" --id "$art_id" --output "$out_file" --no-progress >/dev/null 2>&1 && [ -s "$out_file" ]; then
          local h_new dur_sec dur_min dur_rem
          h_new="$(file_sha256 "$out_file")"
          if grep -qx "$h_new" "$SEEN_HASHES_FILE"; then
            echo "  !! Duplicate audio SHA-256 detected for $upload_key — skipping to prevent corrupting another lesson!"
            return 1
          fi
          dur_sec="$(get_audio_duration_sec "$out_file")"
          dur_min=$((dur_sec / 60))
          dur_rem=$((dur_sec % 60))
          echo "  -> Downloaded $(du -h "$out_file" | cut -f1) (${dur_min}m ${dur_rem}s): $out_file"

          if [ "$dur_sec" -gt 0 ] && [ "$dur_sec" -lt "$min_duration_sec" ] && [ "$try_num" -eq 1 ]; then
            echo "  !! Episode is ${dur_min}m ${dur_rem}s (<15m minimum). Retrying once for a deeper 18-25+ min version..."
            break
          fi

          echo "$h_new" >> "$SEEN_HASHES_FILE"
          upload_en_episode "$upload_key" "$out_file"
          EXISTING_KEYS="${EXISTING_KEYS}"$'\n'"${upload_key}"
          return 0
        fi
      fi

      if [ $((attempt % 4)) -eq 0 ]; then
        echo "     still generating $upload_key (status=${st:-in_progress}, check $attempt/48)..."
      fi
      sleep 15
    done
  done

  echo "  !! Could not complete 15+ min episode for $upload_key. Check 'nlm studio status $NB_ID' or re-run script to resume."
  return 1
}

echo ""
echo "=== 3. Generating & Uploading English NotebookLM Deep-Dive Podcasts (All 10 Lessons) ==="
echo "Existing Thai episodes remain 100% untouched."

generate_and_upload_lesson "01-" "qr-number-properties"    "Number Properties, Divisibility & Remainders" || true
generate_and_upload_lesson "02-" "qr-ratios-percents"      "Ratios, Percentages & Weighted Averages" || true
generate_and_upload_lesson "03-" "qr-rates-work"           "Rates, Work & Relative Speed" || true
generate_and_upload_lesson "04-" "qr-algebra-inequalities" "Algebra, Inequalities & Absolute Value" || true
generate_and_upload_lesson "05-" "qr-combinatorics-prob"   "Combinatorics, Probability & Overlapping Sets" || true
generate_and_upload_lesson "06-" "vr-cr-core"              "CR Core: Argument Structure & Assumptions" || true
generate_and_upload_lesson "07-" "vr-cr-weaken-strengthen" "CR Advanced: Weaken, Strengthen, Evaluate & Boldface" || true
generate_and_upload_lesson "08-" "vr-rc-mechanics"         "Reading Comprehension: Structure, Inference & Speed" || true
generate_and_upload_lesson "09-" "di-data-sufficiency"     "Data Sufficiency: AD/BCE Method & Trap Immunity" || true
generate_and_upload_lesson "10-" "di-msr-ta-gi-tpa"        "MSR, Table Analysis, Graphics & Two-Part Analysis" || true

echo ""
echo "=== Done! Checking Live English Episodes in Cloudflare KV ==="
curl -sS -H "User-Agent: Mozilla/5.0" "$APP_URL/api/lesson-audio?list=1" | python3 -c 'import json,sys
d = json.load(sys.stdin)
en = [x for x in d.get("items", []) if str(x.get("lessonId", "")).endswith("-en")]
print(f"English NotebookLM podcasts live: {len(en)}/10")
for x in sorted(en, key=lambda i: i.get("lessonId", "")):
    mb = (x.get("sizeBytes") or 0) / 1048576
    print(f"  - {x.get(\"lessonId\")}: {mb:.1f} MB")
'
echo ""
echo "Open $APP_URL -> Learn -> Podcasts -> switch to English (EN) to listen!"
