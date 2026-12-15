#!/usr/bin/env python3
"""
Chunked uploader for NotebookLM Studio artifacts (MP4 Video Overviews, PNG Infographics, Quiz JSON, Flashcards JSON, Mind Map JSON).
Uses only Python 3 standard library — works out-of-the-box on macOS & Linux.
"""
import json
import math
import os
import subprocess
import sys
import urllib.parse
import urllib.request

APP_URL = os.environ.get("GMAT_APP_URL", "https://gmat-prep-app-6af.pages.dev")
CHUNK_SIZE = 8 * 1024 * 1024  # 8 MB chunks (well under Cloudflare KV 25 MiB limit)


def post_bytes(url: str, data: bytes, content_type: str, timeout: int = 180) -> dict:
    try:
        req = urllib.request.Request(
            url,
            data=data,
            headers={"Content-Type": content_type, "User-Agent": "Mozilla/5.0"},
            method="POST"
        )
        raw = urllib.request.urlopen(req, timeout=timeout).read().decode("utf-8", errors="replace")
        return json.loads(raw)
    except Exception:
        # Fallback to system curl (handles macOS Keychain TLS certs reliably + retries)
        proc = subprocess.run(
            [
                "curl", "-fsS", "--retry", "3", "--retry-delay", "2",
                "--max-time", str(timeout),
                "-X", "POST",
                "-H", "Content-Type: " + content_type,
                "-H", "User-Agent: Mozilla/5.0",
                "--data-binary", "@-",
                url
            ],
            input=data,
            stdout=subprocess.PIPE,
            stderr=subprocess.PIPE,
            check=True
        )
        return json.loads(proc.stdout.decode("utf-8", errors="replace"))


def upload_file(artifact_type: str, key: str, title: str, file_path: str):
    if not os.path.isfile(file_path):
        raise FileNotFoundError("File not found: " + file_path)
    size = os.path.getsize(file_path)
    filename = os.path.basename(file_path)

    ext = filename.lower()
    if ext.endswith(".mp4"):
        ct = "video/mp4"
    elif ext.endswith(".png"):
        ct = "image/png"
    elif ext.endswith(".jpg") or ext.endswith(".jpeg"):
        ct = "image/jpeg"
    elif ext.endswith(".pdf"):
        ct = "application/pdf"
    else:
        ct = "application/json"

    q_base = {
        "type": artifact_type,
        "key": key,
        "title": title,
        "filename": filename
    }

    if size <= 15 * 1024 * 1024:
        with open(file_path, "rb") as f:
            data = f.read()
        qs = urllib.parse.urlencode(q_base)
        res = post_bytes(APP_URL + "/api/studio-media?" + qs, data, ct, timeout=120)
        print("  -> Uploaded %s:%s (%.1f MB) ok=%s" % (artifact_type, key, size / 1048576.0, res.get("ok")), flush=True)
        return

    total_chunks = math.ceil(size / CHUNK_SIZE)
    print("  -> Chunked upload %s:%s (%.1f MB in %d chunks)..." % (artifact_type, key, size / 1048576.0, total_chunks), flush=True)
    with open(file_path, "rb") as f:
        for idx in range(total_chunks):
            chunk = f.read(CHUNK_SIZE)
            q = dict(q_base)
            q.update({
                "chunkIndex": str(idx),
                "totalChunks": str(total_chunks),
                "totalSize": str(size),
                "chunkSize": str(CHUNK_SIZE)
            })
            qs = urllib.parse.urlencode(q)
            res = post_bytes(APP_URL + "/api/studio-media?" + qs, chunk, ct, timeout=180)
            print("     chunk %d/%d ok=%s finalized=%s" % (idx + 1, total_chunks, res.get("ok"), res.get("finalized")), flush=True)


if __name__ == "__main__":
    if len(sys.argv) < 5:
        print("Usage: upload-studio-media.py <video|quiz|flashcards|infographic|mindmap> <key> <title> <file_path>")
        sys.exit(1)
    upload_file(sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4])
