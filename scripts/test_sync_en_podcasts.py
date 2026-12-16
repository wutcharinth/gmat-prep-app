"""Offline regression tests for the standalone English sync. Run with python3."""

import json
import os
from pathlib import Path
import shutil
import subprocess
import tempfile
import unittest


class PodcastSyncTest(unittest.TestCase):
    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        self.root = Path(folder.name)
        self.script = self.root / "sync-notebooklm-en-podcasts.sh"
        shutil.copyfile(Path(__file__).with_name(self.script.name), self.script)
        lessons = sorted(Path(__file__).resolve().parents[1].glob("notebooklm-sources/[0-9][0-9]-*.md"))
        self.items = [{"lessonId": f.stem[3:] + "-en", "sizeBytes": 1048576}
                      for f in lessons if not f.name.startswith("00-")]
        self.assertEqual(len(self.items), 10)
        self.items.append({"lessonId": "master-overview"})
        self.mock("curl", """
case "${!#}" in
  *list=1) echo "$LISTING" ;;
  *lessonId=master-overview-en) echo "$UPLOAD" ;;
  *) exit 1 ;;
esac
""")
        self.mock("nlm", """
echo "$1 $2" >> calls
case "$1" in
  login) exit 0 ;;
  source) echo '[{"id":"guide","title":"00-gmat-focus-705-master-guide.md"}]' ;;
  audio)
    if [ "$LIMIT" = yes ]; then
      echo '{"status":"error","error":"Rate limited — API error (code 8)"}' >&2
      exit 1
    fi
    echo '{"artifact_id":"test-429a-audio"}' ;;
  studio) echo '[{"id":"test-429a-audio","status":"completed"}]' ;;
  download)
    while [ "$1" != --output ]; do shift; done
    echo "test audio" > "$2" ;;
  *) exit 1 ;;
esac
""")
        self.mock("afinfo", 'echo "estimated duration: 1250"')
        self.mock("sleep", 'echo "$1" >> waits')

    def mock(self, name, body):
        path = self.root / name
        path.write_text("#!/usr/bin/env bash\nset -eu\n" + body, encoding="utf8")
        path.chmod(0o700)

    def sync(self, *args, **options):
        env = dict(os.environ, PATH=str(self.root) + os.pathsep + os.environ["PATH"],
                   GMAT_APP_URL="https://example.invalid", LISTING=json.dumps({"items": self.items}),
                   UPLOAD='{"ok":true,"lessonId":"master-overview-en"}', LIMIT="no",
                   NLM_RATE_LIMIT_WAIT_SECONDS="900", NLM_RATE_LIMIT_MAX_WAIT_SECONDS="3600",
                   NLM_RATE_LIMIT_MAX_RETRIES="4")
        env.update(options)
        return subprocess.run(["bash", self.script, *args], cwd=self.root, env=env,
                              capture_output=True, text=True, timeout=10)

    def test_read_only_report(self):
        result = self.sync("--status")
        self.assertEqual(result.returncode, 0, result.stderr)
        self.assertIn("English overview: missing", result.stdout)
        self.assertIn("English lessons live: 10/10", result.stdout)
        self.assertIn("qr-number-properties-en: 1.0 MB", result.stdout)
        self.assertFalse((self.root / "calls").exists())

    def test_bad_listing(self):
        result = self.sync(LISTING='{"error":"offline"}')
        self.assertNotEqual(result.returncode, 0)
        self.assertFalse((self.root / "calls").exists())

    def test_exhausted_quota_stops_batch(self):
        result = self.sync(LIMIT="yes", LISTING='{"items":[]}')
        self.assertEqual(result.returncode, 75, result.stderr)
        self.assertNotIn("[01-]", result.stdout)
        self.assertEqual((self.root / "waits").read_text().split(), ["900", "1800", "3600", "3600"])
        self.assertEqual((self.root / "calls").read_text().count("audio create"), 5)
        self.assertIn("English lessons live: 0/10", result.stdout)

    def test_resume_after_failed_upload(self):
        first = self.sync(UPLOAD='{"ok":false}')
        self.assertNotEqual(first.returncode, 0)
        self.assertNotIn("Upload confirmed", first.stdout)
        second = self.sync()
        self.assertEqual(second.returncode, 0, second.stderr)
        self.assertIn("Upload confirmed for master-overview-en", second.stdout)
        calls = (self.root / "calls").read_text()
        self.assertEqual(calls.count("audio create"), 1)
        self.assertEqual(calls.count("download audio"), 1)


if __name__ == "__main__":
    unittest.main()
