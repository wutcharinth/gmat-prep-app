#!/usr/bin/env python3
"""
Deterministic headless Chromium frame capture worker for EloFocus synchronized videos.

Reads a JSON job spec:
  { "url", "width", "height", "trackProps", "frames": [0, 1, ...], "outDir" }
Injects window.__ELOFOCUS_RENDER_TRACK__ before page load, waits for fonts + Remotion Player,
steps deterministically through each requested frame index, and saves frame_XXXXXX.png.
"""

import json
import os
import sys
import time
from playwright.sync_api import sync_playwright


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
    os.makedirs(out_dir, exist_ok=True)

    page_errors = []
    console_errors = []
    t0 = time.time()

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

        payload_json = json.dumps(track_props, ensure_ascii=False)
        page.add_init_script(f"window.__ELOFOCUS_RENDER_TRACK__ = {payload_json};")
        page.goto(url, wait_until="load")
        page.wait_for_function("window.__ELOFOCUS_RENDER_READY__ === true", timeout=30000)

        total = len(frames)
        for idx, frame_num in enumerate(frames):
            out_path = os.path.join(out_dir, f"frame_{frame_num:06d}.png")
            page.evaluate("(f) => window.__ELOFOCUS_SEEK_FRAME__(f)", frame_num)
            page.screenshot(path=out_path, type="png")
            if (idx + 1) % 100 == 0 or idx + 1 == total:
                elapsed = time.time() - t0
                rate = (idx + 1) / max(elapsed, 0.01)
                print(
                    f"[CAPTURE] {idx + 1}/{total} unique frames ({rate:.1f} frames/s)",
                    flush=True,
                )

        browser.close()

    if page_errors or console_errors:
        print(
            f"ERROR: Browser errors during capture: page_errors={page_errors}, console_errors={console_errors}",
            file=sys.stderr,
        )
        return 1

    print(
        f"[CAPTURE] Completed {len(frames)} frames in {time.time() - t0:.1f}s -> {out_dir}",
        flush=True,
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
