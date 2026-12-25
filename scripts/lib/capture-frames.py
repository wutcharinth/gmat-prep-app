#!/usr/bin/env python3
"""
Deterministic parallel headless Chromium frame capture worker for EloFocus synchronized videos.

Reads a JSON job spec:
  { "url", "width", "height", "trackProps", "frames": [0, 1, ...], "outDir", "workers": 2, "resume": false }
Spawns up to `workers` parallel Chromium worker processes (splitting frames evenly),
skips already-captured non-empty PNGs when `resume` is true, waits for fonts + Remotion Player,
steps deterministically through each assigned frame index, and saves frame_XXXXXX.png.
"""

import json
import multiprocessing as mp
import os
import sys
import time
from playwright.sync_api import sync_playwright


def capture_shard(args):
    worker_id, url, width, height, payload_json, shard_frames, out_dir, resume = args
    page_errors = []
    console_errors = []
    t0 = time.time()
    captured = 0
    skipped = 0

    pending = []
    for frame_num in shard_frames:
        out_path = os.path.join(out_dir, f"frame_{frame_num:06d}.png")
        if resume and os.path.isfile(out_path) and os.path.getsize(out_path) > 1024:
            skipped += 1
        else:
            pending.append((frame_num, out_path))

    if not pending:
        return {"worker": worker_id, "captured": 0, "skipped": skipped, "errors": []}

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(
            viewport={"width": width, "height": height},
            device_scale_factor=1,
        )
        page = context.new_page()
        page.on("pageerror", lambda err: page_errors.append(str(err)))
        page.on(
            "console",
            lambda msg: console_errors.append(msg.text)
            if msg.type == "error"
            else None,
        )

        page.add_init_script(f"window.__ELOFOCUS_RENDER_TRACK__ = {payload_json};")
        page.goto(url, wait_until="load")
        page.wait_for_function("window.__ELOFOCUS_RENDER_READY__ === true", timeout=45000)

        total = len(pending)
        for idx, (frame_num, out_path) in enumerate(pending):
            page.evaluate("(f) => window.__ELOFOCUS_SEEK_FRAME__(f)", frame_num)
            tmp_path = f"{out_path}.tmp"
            page.screenshot(path=tmp_path, type="png")
            os.replace(tmp_path, out_path)
            captured += 1
            if (idx + 1) % 200 == 0 or idx + 1 == total:
                elapsed = time.time() - t0
                rate = (idx + 1) / max(elapsed, 0.01)
                print(
                    f"[CAPTURE w{worker_id}] {idx + 1}/{total} frames ({rate:.1f} f/s)",
                    flush=True,
                )

        browser.close()

    errors = []
    if page_errors:
        errors.append(f"w{worker_id} page_errors={page_errors}")
    if console_errors:
        errors.append(f"w{worker_id} console_errors={console_errors}")
    return {"worker": worker_id, "captured": captured, "skipped": skipped, "errors": errors}


def main() -> int:
    if len(sys.argv) < 2:
        print("Usage: capture-frames.py <job.json>", file=sys.stderr)
        return 2

    with open(sys.argv[1], "r", encoding="utf-8") as f:
        job = json.load(f)

    url = job["url"]
    width = int(job["width"])
    height = int(job["height"])
    track_props = job["trackProps"]
    frames = [int(x) for x in job["frames"]]
    out_dir = job["outDir"]
    workers = max(1, min(int(job.get("workers", 2)), len(frames) or 1, os.cpu_count() or 2))
    resume = bool(job.get("resume", False))
    os.makedirs(out_dir, exist_ok=True)

    payload_json = json.dumps(track_props, ensure_ascii=False)
    t0 = time.time()

    if workers == 1 or len(frames) < 40:
        results = [capture_shard((0, url, width, height, payload_json, frames, out_dir, resume))]
    else:
        shards = [frames[i::workers] for i in range(workers)]
        shard_args = [
            (w_id, url, width, height, payload_json, shard, out_dir, resume)
            for w_id, shard in enumerate(shards)
            if shard
        ]
        ctx = mp.get_context("spawn")
        with ctx.Pool(processes=len(shard_args)) as pool:
            results = pool.map(capture_shard, shard_args)

    all_errors = [e for r in results for e in r["errors"]]
    total_captured = sum(r["captured"] for r in results)
    total_skipped = sum(r["skipped"] for r in results)

    if all_errors:
        print(f"ERROR: Browser errors during capture: {all_errors}", file=sys.stderr)
        return 1

    elapsed = time.time() - t0
    rate = total_captured / max(elapsed, 0.01)
    print(
        f"[CAPTURE] Completed {total_captured} captured (+{total_skipped} resumed) frames across {workers} worker(s) "
        f"in {elapsed:.1f}s ({rate:.1f} f/s) -> {out_dir}",
        flush=True,
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
