#!/usr/bin/env bash
set -euo pipefail

# Push a NotebookLM downloaded audio file (.mp3 / .m4a / .wav / .mp4) straight into the live GMAT Prep App!
# Usage:
#   ./scripts/upload-notebooklm-audio.sh master-overview ./audio.mp3
#   ./scripts/upload-notebooklm-audio.sh qr-number-properties ./lesson1.mp3

APP_URL="${GMAT_APP_URL:-https://gmat-prep-app-6af.pages.dev}"
LESSON_ID="${1:-}"
AUDIO_FILE="${2:-}"

if [ -z "$LESSON_ID" ] || [ -z "$AUDIO_FILE" ] || [ ! -f "$AUDIO_FILE" ]; then
  echo "Usage: $0 <lesson_id|master-overview> <path/to/audio.mp3|wav|m4a|mp4>"
  echo ""
  echo "Valid lesson IDs:"
  echo "  master-overview (Master GMAT 705+ Podcast at top of Audio Hub)"
  echo "  qr-number-properties | qr-ratios-percents | qr-rates-work | qr-algebra-inequalities | qr-combinatorics-prob"
  echo "  vr-cr-core | vr-cr-weaken-strengthen | vr-rc-mechanics"
  echo "  di-data-sufficiency | di-msr-ta-gi-tpa"
  exit 1
fi

echo "Uploading $AUDIO_FILE to $APP_URL for lesson '$LESSON_ID'..."
curl -sS -X POST \
  -H "User-Agent: Mozilla/5.0" \
  -F "lessonId=$LESSON_ID" \
  -F "file=@$AUDIO_FILE" \
  "$APP_URL/api/lesson-audio?lessonId=$LESSON_ID"
echo ""
echo "Done! Open $APP_URL -> Learn -> Audio Hub to play on mobile & desktop."
