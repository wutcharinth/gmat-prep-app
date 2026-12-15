#!/usr/bin/env bash
set -euo pipefail

# Turnkey Google NotebookLM Full Studio Generator & Auto-Uploader (macOS Bash 3.2+ & Linux compatible)
# Reuses your existing GMAT Focus 705+ NotebookLM notebook (all 11 sources already uploaded!)
# Generates & auto-uploads DISTINCT pack artifacts directly into https://gmat-prep-app-6af.pages.dev:
#   - Video Overviews (.mp4)
#   - Interactive Flashcards (.json)
#   - Interactive Quizzes (.json)
#   - High-Res Bento/Professional Infographics (.png)
#   - Interactive Mind Map (.json)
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

# 1. Try JSON payload from create command first
try:
    d = json.loads(create_out)
    if isinstance(d, dict):
        for k in ("artifact_id", "id", "note_id"):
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

# 2. Try UUID regex in stdout of create command (excluding notebook/source UUIDs via before_set)
uuids = re.findall(r"[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}", create_out, re.I)
for u in uuids:
    if u in after_list and u not in before_set:
        print(u)
        sys.exit(0)

# 3. Diff nlm studio status before vs after
diff = [x for x in after_list if x not in before_set]
if diff:
    print(diff[0])
    sys.exit(0)

# 4. Last fallback: first UUID from create output if present
if uuids:
    print(uuids[-1])
PY
}

get_artifact_status() {
  local target_id="$1"
  nlm studio status "$NB_ID" --json 2>/dev/null | python3 - "$target_id" << 'PY'
import json, sys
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
    pass
print("")
PY
}

file_sha256() {
  local fpath="$1"
  python3 - "$fpath" << 'PY'
import hashlib, sys
h = hashlib.sha256()
with open(sys.argv[1], "rb") as f:
    for chunk in iter(lambda: f.read(65536), b""):
        h.update(chunk)
print(h.hexdigest())
PY
}

wait_download_upload() {
  local atype="$1"   # video | quiz | flashcards | infographic | mindmap
  local dl_cmd="$2"  # video | quiz | flashcards | infographic | mind-map
  local key="$3"
  local title="$4"
  local art_id="$5"
  local ext="$6"
  local out_file="$OUT_DIR/${atype}-${key}-${LANG_CODE}.${ext}"
  local master_file="$OUT_DIR/${atype}-master-overview-${LANG_CODE}.${ext}"

  if [ -z "$art_id" ]; then
    echo "  !! ERROR: Could not detect new artifact_id for $atype:$key — skipping to prevent downloading duplicate master-overview!"
    return 1
  fi

  echo "  -> Waiting for NotebookLM $atype ($key, artifact_id=$art_id)..."
  for attempt in $(seq 1 45); do
    local st
    st="$(get_artifact_status "$art_id")"
    if [ "$st" = "failed" ] || [ "$st" = "error" ]; then
      echo "  !! NotebookLM reported status=$st for $atype:$key ($art_id)"
      return 1
    fi

    # Only attempt download once completed (or if status is empty/unknown on mind-map)
    if [ "$st" = "completed" ] || [ "$st" = "ready" ] || [ "$dl_cmd" = "mind-map" ]; then
      rm -f "$out_file"
      local dl_ok=0
      if [ "$dl_cmd" = "quiz" ] || [ "$dl_cmd" = "flashcards" ]; then
        nlm download "$dl_cmd" "$NB_ID" --id "$art_id" --format json --output "$out_file" >/dev/null 2>&1 && dl_ok=1
      elif [ "$dl_cmd" = "mind-map" ]; then
        nlm download mind-map "$NB_ID" --id "$art_id" --output "$out_file" >/dev/null 2>&1 && dl_ok=1
      else
        nlm download "$dl_cmd" "$NB_ID" --id "$art_id" --output "$out_file" --no-progress >/dev/null 2>&1 && dl_ok=1
      fi

      if [ "$dl_ok" -eq 1 ] && [ -s "$out_file" ]; then
        # Safety check: verify non-master pack is NOT byte-identical to master-overview
        if [ "$key" != "master-overview" ] && [ -s "$master_file" ]; then
          local h_new h_master
          h_new="$(file_sha256 "$out_file")"
          h_master="$(file_sha256 "$master_file")"
          if [ "$h_new" = "$h_master" ]; then
            echo "  !! Duplicate file detected for $atype:$key (same SHA256 as master-overview) — skipping upload!"
            return 1
          fi
        fi
        echo "  -> Downloaded $(du -h "$out_file" | cut -f1): $out_file"
        GMAT_APP_URL="$APP_URL" python3 "$REPO_ROOT/scripts/upload-studio-media.py" "$atype" "$key" "$title" "$out_file"
        return 0
      fi
    fi

    if [ $((attempt % 4)) -eq 0 ]; then
      echo "     still generating $atype:$key (status=${st:-pending}, check $attempt/45)..."
    fi
    sleep 15
  done
  echo "  !! Timed out waiting for $atype:$key ($art_id) — check 'nlm studio status $NB_ID'"
  return 1
}

run_create_and_track() {
  local atype="$1"
  local dl_cmd="$2"
  local key="$3"
  local title="$4"
  local ext="$5"
  shift 5

  local before_ids after_ids create_out art_id
  before_ids="$(list_studio_ids)"
  create_out="$("$@" 2>&1 || true)"
  echo "     create output: $(printf '%s' "$create_out" | tr '\n' ' ' | cut -c1-160)"
  sleep 3
  after_ids="$(list_studio_ids)"
  art_id="$(extract_new_art_id "$create_out" "$before_ids" "$after_ids")"
  wait_download_upload "$atype" "$dl_cmd" "$key" "$title" "$art_id" "$ext" || true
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

  # 1. Flashcards
  if already_synced "flashcards:$pack_key"; then
    echo "  [SKIP] flashcards:$pack_key already synced"
  else
    echo "-> Creating Flashcards ($pack_key)..."
    if [ -n "$sids" ]; then
      run_create_and_track "flashcards" "flashcards" "$pack_key" "$pack_title Flashcards" "json" \
        nlm flashcards create "$NB_ID" --difficulty hard --source-ids "$sids" --focus "สร้างแฟลชการ์ดระดับ 705+ สรุปสูตร ทางลัด และกับดักสำคัญเฉพาะหัวข้อ $focus_desc" --confirm
    else
      run_create_and_track "flashcards" "flashcards" "$pack_key" "$pack_title Flashcards" "json" \
        nlm flashcards create "$NB_ID" --difficulty hard --focus "สร้างแฟลชการ์ดระดับ 705+ สรุปสูตร ทางลัด และกับดักสำคัญของ $focus_desc" --confirm
    fi
  fi

  # 2. Interactive Quiz
  if already_synced "quiz:$pack_key"; then
    echo "  [SKIP] quiz:$pack_key already synced"
  else
    echo "-> Creating Interactive Quiz ($pack_key)..."
    if [ -n "$sids" ]; then
      run_create_and_track "quiz" "quiz" "$pack_key" "$pack_title Quiz" "json" \
        nlm quiz create "$NB_ID" --count 12 --difficulty 4 --source-ids "$sids" --focus "สร้างแบบทดสอบ GMAT ระดับ 675-705+ เฉพาะพาร์ต $focus_desc พร้อมคำอธิบายละเอียดทุกข้อ" --confirm
    else
      run_create_and_track "quiz" "quiz" "$pack_key" "$pack_title Quiz" "json" \
        nlm quiz create "$NB_ID" --count 15 --difficulty 4 --focus "สร้างแบบทดสอบ GMAT ระดับ 675-705+ ครอบคลุมทุกพาร์ตพร้อมคำอธิบายละเอียดในหัวข้อ $focus_desc" --confirm
    fi
  fi

  # 3. Mind Map (Master pack)
  if [ "$include_mindmap" = "yes" ]; then
    if already_synced "mindmap:$pack_key"; then
      echo "  [SKIP] mindmap:$pack_key already synced"
    else
      echo "-> Creating Mind Map ($pack_key)..."
      run_create_and_track "mindmap" "mind-map" "$pack_key" "GMAT Focus 705+ Master Mind Map" "json" \
        nlm mindmap create "$NB_ID" --title "GMAT Focus 705+ Master Mind Map" --confirm
    fi
  fi

  # 4. Infographic (PNG)
  if already_synced "infographic:$pack_key"; then
    echo "  [SKIP] infographic:$pack_key already synced"
  else
    echo "-> Creating Infographic PNG ($pack_key, style=$info_style)..."
    if [ -n "$sids" ]; then
      run_create_and_track "infographic" "infographic" "$pack_key" "$pack_title Infographic" "png" \
        nlm infographic create "$NB_ID" --orientation landscape --detail detailed --style "$info_style" --language "$LANG_CODE" --source-ids "$sids" --focus "สรุปภาพรวม สูตรลัด 705+ และกับดักสำคัญเฉพาะ $focus_desc แบบอ่านเข้าใจทันที" --confirm
    else
      run_create_and_track "infographic" "infographic" "$pack_key" "$pack_title Infographic" "png" \
        nlm infographic create "$NB_ID" --orientation landscape --detail detailed --style "$info_style" --language "$LANG_CODE" --focus "สรุปภาพรวม GMAT Focus 2026 ครบทั้ง 3 พาร์ต ระบบคะแนน 205-805 เป้า 675-705+ และทางลัดสำคัญ" --confirm
    fi
  fi

  # 5. Video Overview (MP4 Explainer Whiteboard)
  if already_synced "video:$pack_key"; then
    echo "  [SKIP] video:$pack_key already synced"
  else
    echo "-> Creating Video Overview MP4 ($pack_key)..."
    if [ -n "$sids" ]; then
      run_create_and_track "video" "video" "$pack_key" "$pack_title Video Overview" "mp4" \
        nlm video create "$NB_ID" --format explainer --style whiteboard --language "$LANG_CODE" --source-ids "$sids" --focus "อธิบายภาพรวม เทคนิคคิดไวระดับ 705+ และกับดักเฉพาะพาร์ต $focus_desc แบบเห็นภาพชัด" --confirm
    else
      run_create_and_track "video" "video" "$pack_key" "$pack_title Video Overview" "mp4" \
        nlm video create "$NB_ID" --format explainer --style whiteboard --language "$LANG_CODE" --focus "อธิบายภาพรวมข้อสอบ GMAT Focus Edition 2026 ครบทั้ง 3 พาร์ต ระบบคะแนน 675-705+ กลไก CAT และกลยุทธ์เก็บคะแนนแบบเห็นภาพชัด" --confirm
    fi
  fi
}

# Run all 4 comprehensive NotebookLM Studio packs in logical study order!
run_pack "master-overview" "GMAT Focus 705+ Master Pack" "" "bento_grid" "ภาพรวมข้อสอบ GMAT Focus Edition 2026 ครบทั้ง 3 พาร์ตและแผน 675-705+" "yes"
run_pack "quant-pack" "Quantitative Reasoning Pack" "$QUANT_SIDS" "instructional" "Quantitative Reasoning ทั้ง 5 บท (Number Properties, Ratios, Rates, Algebra, Combinatorics)" "no"
run_pack "verbal-pack" "Verbal Reasoning Pack" "$VERBAL_SIDS" "editorial" "Verbal Reasoning (Critical Reasoning, Negation/Variance Test, Boldface, Reading Comprehension)" "no"
run_pack "di-pack" "Data Insights Pack" "$DI_SIDS" "professional" "Data Insights (Data Sufficiency AD/BCE, FROZEN, MSR, Table Analysis, Graphics, Two-Part)" "no"

echo ""
echo "ALL DONE! Open $APP_URL -> Learn -> สตูดิโอ NotebookLM (or $APP_URL/?studio=video)"
