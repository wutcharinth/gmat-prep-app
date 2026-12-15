#!/usr/bin/env bash
set -euo pipefail

# Turnkey Google NotebookLM Full Studio Generator & Auto-Uploader (macOS Bash 3.2+ & Linux compatible)
# Reuses your existing GMAT Focus 705+ NotebookLM notebook (all 11 sources already uploaded!)
# Generates & auto-uploads directly into https://gmat-prep-app-6af.pages.dev:
#   - Video Overviews (.mp4)
#   - Interactive Flashcards (.json)
#   - Interactive Quizzes (.json)
#   - High-Res Bento/Professional Infographics (.png)
#   - Interactive Mind Maps (.json)
#
# Usage:
#   ./scripts/sync-notebooklm-studio.sh th                                      # Uses your existing notebook automatically
#   ./scripts/sync-notebooklm-studio.sh th 79e43b68-b4c8-46d5-b4e7-628332b9eca9 # Explicit notebook ID

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
OUT_DIR="$REPO_ROOT/notebooklm-studio-out"
APP_URL="${GMAT_APP_URL:-https://gmat-prep-app-6af.pages.dev}"
LANG_CODE="${1:-th}"
NB_ID="${2:-79e43b68-b4c8-46d5-b4e7-628332b9eca9}"

USER_PY_BIN="$(python3 -c 'import site; print(site.USER_BASE + "/bin")' 2>/dev/null || true)"
export PATH="$HOME/.local/bin:$HOME/.cargo/bin:/opt/homebrew/bin:/usr/local/bin:${USER_PY_BIN:+$USER_PY_BIN:}$PATH"

mkdir -p "$OUT_DIR"

echo "=== 1. Checking nlm CLI & Google NotebookLM Auth ==="
if ! command -v nlm >/dev/null 2>&1; then
  echo "nlm not found! Install via: uv tool install notebooklm-mcp-cli"
  exit 1
fi
if ! nlm login --check >/dev/null 2>&1; then
  echo "Opening Chrome to sign into Google NotebookLM..."
  nlm login
fi

echo "Using Notebook ID: $NB_ID"
echo "Target App:        $APP_URL"

# Fetch existing synced studio keys so re-running safely skips completed items
EXISTING_KEYS="$(curl -sS -H "User-Agent: Mozilla/5.0" "$APP_URL/api/studio-media?list=1" | python3 -c 'import json,sys
try:
    d = json.load(sys.stdin)
    for x in d.get("items", []):
        print(str(x.get("type", "")) + ":" + str(x.get("key", "")))
except Exception:
    pass')"

already_synced() {
  local needle="$1"
  printf '%s\n' "$EXISTING_KEYS" | grep -qx "$needle"
}

# Fetch source IDs grouped by Quant (01-05), Verbal (06-08), DI (09-10)
echo ""
echo "=== 2. Mapping Sources Inside Notebook $NB_ID ==="
SOURCES_JSON="$(nlm source list "$NB_ID" --json 2>/dev/null || echo '[]')"
QUANT_SIDS="$(python3 -c 'import json,sys
try:
    raw = json.loads(sys.stdin.read() or "[]")
    items = raw if isinstance(raw, list) else raw.get("sources", [])
    print(",".join(str(x.get("id", "")) for x in items if any(p in str(x.get("title", "")).lower() for p in ("01-", "02-", "03-", "04-", "05-", "qr-"))))
except Exception:
    print("")' <<< "$SOURCES_JSON")"
VERBAL_SIDS="$(python3 -c 'import json,sys
try:
    raw = json.loads(sys.stdin.read() or "[]")
    items = raw if isinstance(raw, list) else raw.get("sources", [])
    print(",".join(str(x.get("id", "")) for x in items if any(p in str(x.get("title", "")).lower() for p in ("06-", "07-", "08-", "vr-"))))
except Exception:
    print("")' <<< "$SOURCES_JSON")"
DI_SIDS="$(python3 -c 'import json,sys
try:
    raw = json.loads(sys.stdin.read() or "[]")
    items = raw if isinstance(raw, list) else raw.get("sources", [])
    print(",".join(str(x.get("id", "")) for x in items if any(p in str(x.get("title", "")).lower() for p in ("09-", "10-", "di-"))))
except Exception:
    print("")' <<< "$SOURCES_JSON")"

echo "  Quant sources:  ${QUANT_SIDS:-all}"
echo "  Verbal sources: ${VERBAL_SIDS:-all}"
echo "  DI sources:     ${DI_SIDS:-all}"

parse_art_id() {
  python3 -c 'import json,sys
raw=sys.stdin.read()
try:
    d=json.loads(raw)
    print(d.get("id") or d.get("artifact_id") or d.get("note_id") or "")
except Exception:
    print("")'
}

wait_download_upload() {
  local atype="$1"   # video | quiz | flashcards | infographic | mindmap
  local dl_cmd="$2"  # video | quiz | flashcards | infographic | mind-map
  local key="$3"
  local title="$4"
  local art_id="$5"
  local ext="$6"
  local out_file="$OUT_DIR/${atype}-${key}-${LANG_CODE}.${ext}"

  echo "  -> Waiting for NotebookLM $atype ($key, id=${art_id:-latest})..."
  for _ in $(seq 1 40); do
    local dl_ok=0
    if [ "$dl_cmd" = "quiz" ] || [ "$dl_cmd" = "flashcards" ]; then
      if [ -n "$art_id" ]; then
        nlm download "$dl_cmd" "$NB_ID" --id "$art_id" --format json --output "$out_file" >/dev/null 2>&1 && dl_ok=1
      else
        nlm download "$dl_cmd" "$NB_ID" --format json --output "$out_file" >/dev/null 2>&1 && dl_ok=1
      fi
    elif [ "$dl_cmd" = "mind-map" ]; then
      if [ -n "$art_id" ]; then
        nlm download mind-map "$NB_ID" --id "$art_id" --output "$out_file" >/dev/null 2>&1 && dl_ok=1
      else
        nlm download mind-map "$NB_ID" --output "$out_file" >/dev/null 2>&1 && dl_ok=1
      fi
    else
      if [ -n "$art_id" ]; then
        nlm download "$dl_cmd" "$NB_ID" --id "$art_id" --output "$out_file" --no-progress >/dev/null 2>&1 && dl_ok=1
      else
        nlm download "$dl_cmd" "$NB_ID" --output "$out_file" --no-progress >/dev/null 2>&1 && dl_ok=1
      fi
    fi

    if [ "$dl_ok" -eq 1 ] && [ -s "$out_file" ]; then
      echo "  -> Downloaded $(du -h "$out_file" | cut -f1): $out_file"
      GMAT_APP_URL="$APP_URL" python3 "$REPO_ROOT/scripts/upload-studio-media.py" "$atype" "$key" "$title" "$out_file"
      return 0
    fi
    sleep 15
  done
  echo "  !! Timed out waiting for $atype:$key — check 'nlm studio status $NB_ID'"
  return 1
}

run_pack() {
  local pack_key="$1"
  local pack_title="$2"
  local sids="$3"
  local info_style="$4"
  local focus_desc="$5"
  local include_mindmap="$6"

  echo ""
  echo "============================================================"
  echo "PACK: $pack_title ($pack_key)"
  echo "============================================================"

  # 1. Flashcards (fast!)
  if already_synced "flashcards:$pack_key"; then
    echo "  [SKIP] flashcards:$pack_key already synced"
  else
    echo "-> Creating Flashcards ($pack_key)..."
    local fc_res
    if [ -n "$sids" ]; then
      fc_res="$(nlm flashcards create "$NB_ID" --difficulty hard --source-ids "$sids" --focus "สร้างแฟลชการ์ดภาษาไทยระดับ 705+ สรุปสูตร ทางลัด และกับดักสำคัญของ $focus_desc" --confirm --json || echo '{}')"
    else
      fc_res="$(nlm flashcards create "$NB_ID" --difficulty hard --focus "สร้างแฟลชการ์ดภาษาไทยระดับ 705+ สรุปสูตร ทางลัด และกับดักสำคัญของ $focus_desc" --confirm --json || echo '{}')"
    fi
    wait_download_upload "flashcards" "flashcards" "$pack_key" "$pack_title Flashcards" "$(printf '%s' "$fc_res" | parse_art_id)" "json" || true
  fi

  # 2. Interactive Quiz (fast!)
  if already_synced "quiz:$pack_key"; then
    echo "  [SKIP] quiz:$pack_key already synced"
  else
    echo "-> Creating Interactive Quiz ($pack_key)..."
    local q_res
    if [ -n "$sids" ]; then
      q_res="$(nlm quiz create "$NB_ID" --count 12 --difficulty 4 --source-ids "$sids" --focus "สร้างแบบทดสอบ GMAT ระดับ 675-705+ ภาษาไทยพร้อมคำอธิบายละเอียดและชี้จุดกับดักในหัวข้อ $focus_desc" --confirm --json || echo '{}')"
    else
      q_res="$(nlm quiz create "$NB_ID" --count 15 --difficulty 4 --focus "สร้างแบบทดสอบ GMAT ระดับ 675-705+ ภาษาไทยครอบคลุมทุกพาร์ตพร้อมคำอธิบายละเอียดในหัวข้อ $focus_desc" --confirm --json || echo '{}')"
    fi
    wait_download_upload "quiz" "quiz" "$pack_key" "$pack_title Quiz" "$(printf '%s' "$q_res" | parse_art_id)" "json" || true
  fi

  # 3. Mind Map (Master pack)
  if [ "$include_mindmap" = "yes" ]; then
    if already_synced "mindmap:$pack_key"; then
      echo "  [SKIP] mindmap:$pack_key already synced"
    else
      echo "-> Creating Mind Map ($pack_key)..."
      local mm_res
      mm_res="$(nlm mindmap create "$NB_ID" --title "GMAT Focus 705+ Master Mind Map" --confirm --json || echo '{}')"
      wait_download_upload "mindmap" "mind-map" "$pack_key" "GMAT Focus 705+ Master Mind Map" "$(printf '%s' "$mm_res" | parse_art_id)" "json" || true
    fi
  fi

  # 4. Infographic (PNG)
  if already_synced "infographic:$pack_key"; then
    echo "  [SKIP] infographic:$pack_key already synced"
  else
    echo "-> Creating Infographic PNG ($pack_key, style=$info_style)..."
    local ig_res
    if [ -n "$sids" ]; then
      ig_res="$(nlm infographic create "$NB_ID" --orientation landscape --detail detailed --style "$info_style" --language "$LANG_CODE" --source-ids "$sids" --focus "สรุปภาพรวม สูตรลัด 705+ และกับดักสำคัญของ $focus_desc แบบอ่านเข้าใจทันที" --confirm --json || echo '{}')"
    else
      ig_res="$(nlm infographic create "$NB_ID" --orientation landscape --detail detailed --style "$info_style" --language "$LANG_CODE" --focus "สรุปภาพรวม GMAT Focus 2026 ครบทั้ง 3 พาร์ต ระบบคะแนน 205-805 เป้า 675-705+ และทางลัดสำคัญ" --confirm --json || echo '{}')"
    fi
    wait_download_upload "infographic" "infographic" "$pack_key" "$pack_title Infographic" "$(printf '%s' "$ig_res" | parse_art_id)" "png" || true
  fi

  # 5. Video Overview (MP4 Explainer Whiteboard)
  if already_synced "video:$pack_key"; then
    echo "  [SKIP] video:$pack_key already synced"
  else
    echo "-> Creating Video Overview MP4 ($pack_key)..."
    local v_res
    if [ -n "$sids" ]; then
      v_res="$(nlm video create "$NB_ID" --format explainer --style whiteboard --language "$LANG_CODE" --source-ids "$sids" --focus "อธิบายภาพรวม เทคนิคคิดไวระดับ 705+ และกับดักที่คนไทยพลาดบ่อยใน $focus_desc แบบเข้าใจง่ายเห็นภาพชัด" --confirm --json || echo '{}')"
    else
      v_res="$(nlm video create "$NB_ID" --format explainer --style whiteboard --language "$LANG_CODE" --focus "อธิบายภาพรวมข้อสอบ GMAT Focus Edition 2026 ครบทั้ง 3 พาร์ต ระบบคะแนน 675-705+ กลไก CAT และกลยุทธ์เก็บคะแนนแบบเห็นภาพชัด" --confirm --json || echo '{}')"
    fi
    wait_download_upload "video" "video" "$pack_key" "$pack_title Video Overview" "$(printf '%s' "$v_res" | parse_art_id)" "mp4" || true
  fi
}

# Run all 4 comprehensive NotebookLM Studio packs (17 rich artifacts total!)
run_pack "master-overview" "GMAT Focus 705+ Master Pack" "" "bento_grid" "ภาพรวมข้อสอบ GMAT Focus Edition 2026 ครบทั้ง 3 พาร์ตและแผน 675-705+" "yes"
run_pack "quant-pack" "Quantitative Reasoning Pack" "$QUANT_SIDS" "instructional" "Quantitative Reasoning ทั้ง 5 บท (Number Properties, Ratios, Rates, Algebra, Combinatorics)" "no"
run_pack "verbal-pack" "Verbal Reasoning Pack" "$VERBAL_SIDS" "editorial" "Verbal Reasoning (Critical Reasoning, Negation/Variance Test, Boldface, Reading Comprehension)" "no"
run_pack "di-pack" "Data Insights Pack" "$DI_SIDS" "professional" "Data Insights (Data Sufficiency AD/BCE, FROZEN, MSR, Table Analysis, Graphics, Two-Part)" "no"

echo ""
echo "ALL DONE! Open $APP_URL -> Learn -> สตูดิโอ NotebookLM (or $APP_URL/?studio=video)"
