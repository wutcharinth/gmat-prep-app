#!/usr/bin/env bash
set -euo pipefail

# Turnkey NotebookLM (Gemini Notebook) CLI + MCP Setup for GMAT Focus 705+ Prep App
# Uses jacob-bd/gemini-notebook-mcp-cli (installs both `nlm` CLI and `notebooklm-mcp` MCP server)

REPO_ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
SOURCES_DIR="$REPO_ROOT/notebooklm-sources"
LANG_CODE="${1:-th}" # Default Thai ("th"); pass "en" for English Audio Overview

echo "=== 1. Installing notebooklm-mcp-cli (nlm CLI + notebooklm-mcp MCP Server) ==="
if ! command -v nlm >/dev/null 2>&1; then
  if command -v uv >/dev/null 2>&1; then
    uv tool install notebooklm-mcp-cli
  elif command -v pipx >/dev/null 2>&1; then
    pipx install notebooklm-mcp-cli
  else
    python3 -m pip install --user notebooklm-mcp-cli
  fi
else
  echo "nlm is already installed: $(command -v nlm)"
fi

echo ""
echo "=== 2. Registering notebooklm-mcp with Antigravity (optional) ==="
nlm setup add antigravity || true

echo ""
echo "=== 3. Checking NotebookLM Authentication ==="
if ! nlm login --check >/dev/null 2>&1; then
  echo "Opening Chrome to sign into your Google account for NotebookLM..."
  nlm login
fi

echo ""
echo "=== 4. Creating 'GMAT Focus 705+ Master Prep' Notebook ==="
NB_JSON=$(nlm notebook create "GMAT Focus 705+ Master Prep" --json)
NB_ID=$(python3 -c 'import json,sys; d=json.load(sys.stdin); print(d.get("id") or d.get("notebook_id") or d.get("notebook",{}).get("id",""))' <<< "$NB_JSON")

if [ -z "$NB_ID" ]; then
  echo "Could not parse notebook ID automatically. Raw response:"
  echo "$NB_JSON"
  exit 1
fi
echo "Created Notebook ID: $NB_ID"

echo ""
echo "=== 5. Uploading all 10 GMAT Focus 705+ Lesson Sources ==="
for f in "$SOURCES_DIR"/[0-9][0-9]-*.md; do
  base="$(basename "$f")"
  if [[ "$base" == 00-* ]]; then
    continue
  fi
  echo "  -> Adding $base ..."
  nlm source add "$NB_ID" --file "$f" --title "$base" --wait
done

echo ""
echo "=== 6. Generating NotebookLM 2-Host Audio Overview ($LANG_CODE) ==="
nlm audio create "$NB_ID" \
  --format deep_dive \
  --length default \
  --language "$LANG_CODE" \
  --focus "Focus on 705+ visual intuition, fast shortcuts vs formal methods, and high-frequency GMAT traps for Thai test-takers" \
  --confirm

echo ""
echo "All done! Check generation progress anytime with:"
echo "  nlm studio status $NB_ID"
echo "  nlm audio create $NB_ID --format debate --language en --confirm"
echo "Or open directly in your browser: https://notebook.google/notebook/$NB_ID"
