#!/usr/bin/env bash
set -euo pipefail

# Turnkey Google NotebookLM Long-Form (10+ min) Podcast Generator & Auto-Uploader for GMAT Focus 705+ Prep App
# Compatible with macOS default Bash 3.2+ and Linux Bash 4/5+.
#
# Usage:
#   ./scripts/setup-notebooklm.sh th          # Generate 10+ min Thai NotebookLM Audio Overviews + upload to app
#   ./scripts/setup-notebooklm.sh en          # Generate 10+ min English NotebookLM Audio Overviews + upload to app
#   ./scripts/setup-notebooklm.sh th master   # Only generate & upload EP 00 Master Overview (10+ min)

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
SOURCES_DIR="$REPO_ROOT/notebooklm-sources"
OUT_DIR="$REPO_ROOT/notebooklm-audio-out"
SOURCE_MAP="$OUT_DIR/.source_ids.tsv"
APP_URL="${GMAT_APP_URL:-https://gmat-prep-app-6af.pages.dev}"
LANG_CODE="${1:-th}"
MODE="${2:-all}" # "all" (EP 00 + all 10 lessons) or "master" (EP 00 only)

# Ensure common macOS / Linux tool bin paths are on PATH
USER_PY_BIN="$(python3 -c 'import site; print(site.USER_BASE + "/bin")' 2>/dev/null || true)"
export PATH="$HOME/.local/bin:$HOME/.cargo/bin:/opt/homebrew/bin:/usr/local/bin:${USER_PY_BIN:+$USER_PY_BIN:}$PATH"

mkdir -p "$OUT_DIR"
: > "$SOURCE_MAP"

echo "=== 1. Checking notebooklm-mcp-cli (nlm) ==="
if ! command -v nlm >/dev/null 2>&1; then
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
  echo "Could not find 'nlm' on PATH after install. Try installing uv first: curl -LsSf https://astral.sh/uv/install.sh | sh"
  exit 1
fi
echo "nlm found: $(command -v nlm)"

echo ""
echo "=== 2. Checking Google NotebookLM Authentication ==="
if ! nlm login --check >/dev/null 2>&1; then
  echo "Opening Chrome to sign into your Google account for NotebookLM..."
  nlm login
fi

echo ""
echo "=== 3. Creating 'GMAT Focus 705+ Long-Form Podcasts ($LANG_CODE)' Notebook ==="
NB_JSON=$(nlm notebook create "GMAT Focus 705+ Long-Form Podcasts ($LANG_CODE)" --json)
NB_ID=$(python3 -c 'import json,sys; d=json.load(sys.stdin); print(d.get("id") or d.get("notebook_id") or d.get("notebook",{}).get("id",""))' <<< "$NB_JSON")

if [ -z "$NB_ID" ]; then
  echo "Could not parse notebook ID. Raw response: $NB_JSON"
  exit 1
fi
echo "Created Notebook ID: $NB_ID"

echo ""
echo "=== 4. Uploading GMAT Focus 2026 Master Guide + All 10 Lesson Sources ==="
upload_source() {
  local key="$1"
  local file="$2"
  echo "  -> Adding $(basename "$file") ..."
  local res
  res=$(nlm source add "$NB_ID" --file "$file" --title "$(basename "$file")" --wait --json 2>/dev/null || nlm source add "$NB_ID" --file "$file" --title "$(basename "$file")" --wait)
  local sid
  sid=$(python3 -c 'import json,sys
raw=sys.stdin.read()
try:
    d=json.loads(raw)
    print(d.get("id") or d.get("source_id") or d.get("source",{}).get("id",""))
except Exception:
    print("")' <<< "$res")
  printf '%s\t%s\n' "$key" "$sid" >> "$SOURCE_MAP"
}

get_source_id() {
  local key="$1"
  awk -F '\t' -v k="$key" '$1 == k { print $2; exit }' "$SOURCE_MAP"
}

upload_source "master-overview" "$SOURCES_DIR/00-gmat-focus-705-master-guide.md"
for f in "$SOURCES_DIR"/[0-9][0-9]-*.md; do
  base="$(basename "$f")"
  [[ "$base" == 00-* ]] && continue
  lesson_id="${base#[0-9][0-9]-}"
  lesson_id="${lesson_id%.md}"
  upload_source "$lesson_id" "$f"
done

wait_and_push_audio() {
  local lesson_id="$1"
  local art_id="$2"
  local upload_key="$lesson_id"
  if [ "$LANG_CODE" = "en" ]; then
    upload_key="${lesson_id}-en"
  fi
  local out_file="$OUT_DIR/${lesson_id}-${LANG_CODE}-notebooklm.m4a"

  echo "  -> Waiting for NotebookLM long-form audio ($upload_key, artifact $art_id)..."
  for _ in $(seq 1 40); do
    if nlm download audio "$NB_ID" --id "$art_id" --output "$out_file" --no-progress >/dev/null 2>&1 && [ -s "$out_file" ]; then
      echo "  -> Downloaded $(du -h "$out_file" | cut -f1): $out_file"
      echo "  -> Uploading directly into GMAT Prep App ($APP_URL) as $upload_key..."
      "$REPO_ROOT/scripts/upload-notebooklm-audio.sh" "$upload_key" "$out_file"
      return 0
    fi
    sleep 15
  done
  echo "  !! Timed out waiting for $upload_key — check 'nlm studio status $NB_ID' and upload manually with ./scripts/upload-notebooklm-audio.sh $upload_key <file.m4a>"
  return 1
}

echo ""
echo "=== 5. Generating 10+ Minute NotebookLM Deep Dive: EP 00 Master Overview ($LANG_CODE) ==="
MASTER_FOCUS="Create an in-depth 10+ minute GMAT Focus Edition 2026 complete overview podcast covering the 3 sections (QR 21, VR 23, DI 20), 205-805 scoring and 675-705+ targets, CAT adaptive mechanics and 3-question Review & Edit, Data Insights calculator rules, top traps, and the 8-12 week mastery roadmap."
MASTER_RES=$(nlm audio create "$NB_ID" \
  --format deep_dive \
  --length long \
  --language "$LANG_CODE" \
  --focus "$MASTER_FOCUS" \
  --confirm \
  --json)
MASTER_ART_ID=$(python3 -c 'import json,sys; d=json.load(sys.stdin); print(d.get("id") or d.get("artifact_id") or "")' <<< "$MASTER_RES")
if [ -n "$MASTER_ART_ID" ]; then
  wait_and_push_audio "master-overview" "$MASTER_ART_ID" || true
else
  echo "Check status manually: nlm studio status $NB_ID"
fi

if [ "$MODE" = "all" ]; then
  echo ""
  echo "=== 6. Generating 5–10+ Minute NotebookLM Deep Dives for All 10 Lessons ($LANG_CODE) ==="
  for f in "$SOURCES_DIR"/[0-9][0-9]-*.md; do
    base="$(basename "$f")"
    [[ "$base" == 00-* ]] && continue
    lesson_id="${base#[0-9][0-9]-}"
    lesson_id="${lesson_id%.md}"
    sid="$(get_source_id "$lesson_id")"
    echo ""
    echo "-> Creating NotebookLM Long Audio for lesson: $lesson_id (source: ${sid:-all})"
    if [ -n "$sid" ]; then
      L_RES=$(nlm audio create "$NB_ID" \
        --format deep_dive \
        --length long \
        --language "$LANG_CODE" \
        --source-ids "$sid" \
        --focus "Deliver a thorough 6-12 minute GMAT 705+ deep-dive explaining the intuitive visual logic, step-by-step worked examples, fastest 705+ shortcuts, and classic traps to avoid." \
        --confirm \
        --json)
    else
      L_RES=$(nlm audio create "$NB_ID" \
        --format deep_dive \
        --length long \
        --language "$LANG_CODE" \
        --focus "Focus exclusively on lesson $lesson_id: deliver a thorough 6-12 minute GMAT 705+ deep-dive with worked examples, shortcuts, and traps." \
        --confirm \
        --json)
    fi
    L_ART_ID=$(python3 -c 'import json,sys; d=json.load(sys.stdin); print(d.get("id") or d.get("artifact_id") or "")' <<< "$L_RES")
    if [ -n "$L_ART_ID" ]; then
      wait_and_push_audio "$lesson_id" "$L_ART_ID" || true
    fi
  done
fi

echo ""
echo "All done! Open $APP_URL -> Learn -> Audio Hub to listen on mobile & desktop."
echo "Notebook URL: https://notebooklm.google.com/notebook/$NB_ID"
