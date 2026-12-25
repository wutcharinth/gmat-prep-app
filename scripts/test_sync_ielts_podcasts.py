"""Offline regression tests for the IELTS Thai + English NotebookLM sync script. Run with python3."""

import json
import os
from pathlib import Path
import shutil
import subprocess
import tempfile
import unittest


class IeltsPodcastSyncTest(unittest.TestCase):
    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.root = Path(folder.name)
        repo_root = Path(__file__).resolve().parents[1]

        scripts_dir = self.root / "scripts"
        scripts_dir.mkdir()
        self.script = scripts_dir / "sync-ielts-notebooklm.sh"
        shutil.copyfile(Path(__file__).with_name(self.script.name), self.script)

        # Mirror all 11 IELTS source files into the temp workspace
        src_dir = self.root / "ielts-notebooklm-sources"
        src_dir.mkdir()
        real_sources = sorted((repo_root / "ielts-notebooklm-sources").glob("[0-9][0-9]-*.md"))
        self.assertEqual(len(real_sources), 11, "Expected 11 IELTS source files (00 through 10)")
        self.source_names = []
        for f in real_sources:
            (src_dir / f.name).write_text("# test\n", encoding="utf8")
            self.source_names.append(f.name)

        # Default live listing: all 10 lessons (TH + EN) live, only EP 00 overview (TH + EN) missing
        self.items = []
        for name in self.source_names:
            if name.startswith("00-"):
                continue
            lid = name[3:-3]
            self.items.append({"lessonId": lid, "sizeBytes": 2097152})
            self.items.append({"lessonId": lid + "-en", "sizeBytes": 1572864})
        self.assertEqual(len(self.items), 20)
        # Ensure GMAT keys do not interfere
        self.items.append({"lessonId": "master-overview", "sizeBytes": 5000000})

        self.mock("curl", """
url="${!#}"
case "$url" in
  *list=1) echo "$LISTING" ;;
  *lessonId=ielts-master-overview)
    echo "$url" >> upload_posts
    echo "$UPLOAD_TH" ;;
  *lessonId=ielts-master-overview-en)
    echo "$url" >> upload_posts
    echo "$UPLOAD_EN" ;;
  *) exit 1 ;;
esac
""")
        self.mock("nlm", """
echo "$*" >> calls
case "$1" in
  login) exit 0 ;;
  notebook)
    if [ "$2" = "create" ]; then
      echo '{"id":"ielts-nb-12345"}'
    else
      exit 1
    fi
    ;;
  source)
    if [ "$2" = "list" ]; then
      if [ -f added_sources.txt ]; then
        python3 -c 'import json, sys
items = [{"id": f"src-{i}", "title": line.strip()} for i, line in enumerate(open("added_sources.txt")) if line.strip()]
print(json.dumps(items))'
      else
        echo "${INITIAL_SOURCES:-[]}"
      fi
    elif [ "$2" = "add" ]; then
      title=""
      while [ $# -gt 0 ]; do
        if [ "$1" = "--title" ]; then title="$2"; shift 2; continue; fi
        shift
      done
      echo "$title" >> added_sources.txt
      echo '{"id":"src-added"}'
    else
      exit 1
    fi
    ;;
  audio)
    if [ "$LIMIT" = yes ]; then
      echo '{"status":"error","error":"Rate limited — API error (code 8)"}' >&2
      exit 1
    fi
    lang=""
    while [ $# -gt 0 ]; do
      if [ "$1" = "--language" ]; then lang="$2"; shift 2; continue; fi
      shift
    done
    count_file="gen_count_${lang}.txt"
    n=0
    [ -f "$count_file" ] && n=$(cat "$count_file")
    n=$((n + 1))
    echo "$n" > "$count_file"
    echo "{\\"artifact_id\\":\\"art-${lang}-${n}\\"}"
    ;;
  studio)
    echo '[{"id":"art-th-1","status":"completed"},{"id":"art-th-2","status":"completed"},{"id":"art-en-1","status":"completed"},{"id":"art-en-2","status":"completed"}]'
    ;;
  download)
    id=""
    out=""
    while [ $# -gt 0 ]; do
      if [ "$1" = "--id" ]; then id="$2"; shift 2; continue; fi
      if [ "$1" = "--output" ]; then out="$2"; shift 2; continue; fi
      shift
    done
    echo "unique audio payload for $id" > "$out"
    ;;
  *) exit 1 ;;
esac
""")
        self.mock("afinfo", """
if [ "${SHORT_FIRST:-no}" = yes ] && [[ "$1" == *art-en-1.m4a ]]; then
  echo "estimated duration: 480"
else
  echo "estimated duration: 1260"
fi
""")
        self.mock("sleep", 'echo "$1" >> waits')

    def mock(self, name, body):
        path = self.root / name
        path.write_text("#!/usr/bin/env bash\nset -eu\n" + body, encoding="utf8")
        path.chmod(0o700)

    def sync(self, *args, **options):
        env = dict(
            os.environ,
            PATH=str(self.root) + os.pathsep + os.environ["PATH"],
            ELOFOCUS_APP_URL="https://staging.example.invalid",
            LISTING=json.dumps({"items": self.items}),
            UPLOAD_TH='{"ok":true,"lessonId":"ielts-master-overview"}',
            UPLOAD_EN='{"ok":true,"lessonId":"ielts-master-overview-en"}',
            LIMIT="no",
            NLM_RATE_LIMIT_WAIT_SECONDS="900",
            NLM_RATE_LIMIT_MAX_WAIT_SECONDS="3600",
            NLM_RATE_LIMIT_MAX_RETRIES="4",
        )
        env.update(options)
        return subprocess.run(
            ["bash", str(self.script), *args],
            cwd=self.root,
            env=env,
            capture_output=True,
            text=True,
            timeout=15,
        )

    def test_read_only_status_report(self):
        result = self.sync("--status")
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertIn("IELTS Thai overview: missing", result.stdout)
        self.assertIn("IELTS Thai lessons live: 10/10", result.stdout)
        self.assertIn("IELTS English overview: missing", result.stdout)
        self.assertIn("IELTS English lessons live: 10/10", result.stdout)
        self.assertIn("ielts-listening-mechanics: 2.0 MB", result.stdout)
        self.assertIn("ielts-listening-mechanics-en: 1.5 MB", result.stdout)
        self.assertFalse((self.root / "calls").exists())
        self.assertFalse((self.root / "upload_posts").exists())

    def test_default_mode_is_local_review_only_with_zero_remote_posts(self):
        result = self.sync("both")
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertIn("delivery=local", result.stdout)
        self.assertIn("Saved locally for review (no remote upload)", result.stdout)
        self.assertFalse((self.root / "upload_posts").exists(), "Local review mode must never POST audio remotely")

        manifest_path = self.root / "ielts-notebooklm-audio-out" / "ielts-nb-12345" / "review-manifest.json"
        self.assertTrue(manifest_path.is_file())
        manifest = json.loads(manifest_path.read_text(encoding="utf8"))
        self.assertIn("ielts-master-overview", manifest["tracks"])
        self.assertIn("ielts-master-overview-en", manifest["tracks"])

        # Re-running local-only preserves checkpoints and skips already downloaded tracks without regenerating
        second = self.sync("both")
        self.assertEqual(second.returncode, 0, second.stderr)
        self.assertIn("Already downloaded for local review", second.stdout)
        self.assertEqual((self.root / "calls").read_text().count("audio create"), 2)

    def test_upload_approved_blocks_production_and_preview_hosts_without_explicit_approval_env(self):
        for blocked_url in (
            "https://elofocus.com",
            "https://ELOFOCUS.COM:443",
            "https://gmat-prep-app-6af.pages.dev",
            "https://abc123.gmat-prep-app-6af.pages.dev",
        ):
            result = self.sync("--upload-approved", "both", ELOFOCUS_APP_URL=blocked_url)
            self.assertEqual(result.returncode, 2, f"Expected block for {blocked_url}")
            self.assertIn("BLOCKED: Refusing to upload review audio to production", result.stderr)
        self.assertFalse((self.root / "calls").exists())
        self.assertFalse((self.root / "upload_posts").exists())

    def test_upload_approved_reuses_locally_reviewed_audio_and_never_overwrites_existing(self):
        local_run = self.sync("both")
        self.assertEqual(local_run.returncode, 0, local_run.stderr)
        self.assertFalse((self.root / "upload_posts").exists())

        upload_run = self.sync("--upload-approved", "both")
        self.assertEqual(upload_run.returncode, 0, upload_run.stderr)
        self.assertIn("Reusing locally reviewed audio", upload_run.stdout)
        self.assertIn("Upload confirmed for ielts-master-overview", upload_run.stdout)
        self.assertIn("Upload confirmed for ielts-master-overview-en", upload_run.stdout)
        posts = (self.root / "upload_posts").read_text().splitlines()
        self.assertEqual(len(posts), 2, "Only missing EP 00 TH + EN should upload; existing 20 live lessons untouched")
        # Must NOT have regenerated audio a second time
        self.assertEqual((self.root / "calls").read_text().count("audio create"), 2)

    def test_bad_listing_aborts_before_nlm_in_upload_mode(self):
        result = self.sync("--upload-approved", "both", LISTING='{"error":"offline"}')
        self.assertNotEqual(result.returncode, 0)
        self.assertFalse((self.root / "calls").exists())

    def test_short_episode_triggers_single_longer_retry(self):
        result = self.sync("en", SHORT_FIRST="yes")
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertIn("(<15 min). Requesting a deeper 20+ min cut once.", result.stdout)
        self.assertIn("Saved locally for review (no remote upload)", result.stdout)
        calls = (self.root / "calls").read_text()
        self.assertEqual(calls.count("audio create"), 2)
        self.assertNotIn("--language th", calls)

    def test_exhausted_quota_stops_batch_with_exit_75(self):
        result = self.sync("both", LIMIT="yes", LISTING='{"items":[]}')
        self.assertEqual(result.returncode, 75, result.stderr)
        self.assertNotIn("[01-]", result.stdout)
        self.assertEqual((self.root / "waits").read_text().split(), ["900", "1800", "3600", "3600"])
        self.assertEqual((self.root / "calls").read_text().count("audio create"), 5)

    def test_resume_after_failed_upload_reuses_notebook_and_artifact(self):
        first = self.sync("--upload-approved", "th", UPLOAD_TH='{"ok":false}')
        self.assertNotEqual(first.returncode, 0)
        self.assertNotIn("Upload confirmed", first.stdout)

        second = self.sync("--upload-approved", "th")
        self.assertEqual(second.returncode, 0, second.stderr)
        self.assertIn("Reusing saved IELTS Notebook ID: ielts-nb-12345", second.stdout)
        self.assertIn("Upload confirmed for ielts-master-overview", second.stdout)
        calls = (self.root / "calls").read_text()
        self.assertEqual(calls.count("notebook create"), 1)
        self.assertEqual(calls.count("audio create"), 1)
        self.assertEqual(calls.count("download audio"), 1)

    def test_overview_only_then_full_queue_reuses_overview_without_duplicates(self):
        first = self.sync("--overview-only", "both", LISTING='{"items":[]}')
        self.assertEqual(first.returncode, 0, first.stderr)
        self.assertIn("ielts-master-overview", first.stdout)
        self.assertNotIn("[01-]", first.stdout)
        self.assertEqual((self.root / "calls").read_text().count("audio create"), 2)
        self.assertFalse((self.root / "upload_posts").exists())


if __name__ == "__main__":
    unittest.main()
