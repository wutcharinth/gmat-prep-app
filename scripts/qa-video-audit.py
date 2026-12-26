#!/usr/bin/env python3
"""
Fast, bounded media/sync/visual audit pack generator for independent Gauntlet QA.
Produces:
- Exact ffprobe stream metrics + MP4 SHA-256 + byte size
- Bit-identical AAC MD5 comparison against original NotebookLM source audio
- Full storyboard offset/monotonic/conclusion/spoiler structural scan
- Progress-bar pixel continuity across chunk seams (if duration > 900s)
- Compact JPEG contact sheets (2 sheets x 6 frames = 12 sampled frames across start/mid/end + high-stakes reveals)
  so independent reviewers never stall loading large raw PNGs.
"""

import argparse
import hashlib
import json
import math
import os
import subprocess
import sys
from PIL import Image, ImageDraw


def sha256_file(path: str) -> str:
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for chunk in iter(lambda: f.read(1024 * 1024), b""):
            h.update(chunk)
    return h.hexdigest()


def audio_stream_md5(path: str, limit_sec: float | None = None) -> str:
    cmd = ["ffmpeg", "-hide_banner", "-loglevel", "error", "-i", path]
    if limit_sec is not None and limit_sec > 1.0:
        cmd.extend(["-t", f"{limit_sec:.3f}"])
    cmd.extend(["-vn", "-c:a", "copy", "-f", "md5", "-"])
    out = subprocess.check_output(cmd, text=True).strip()
    return out.split("=")[-1].strip()


def ffprobe_json(path: str) -> dict:
    out = subprocess.check_output(
        ["ffprobe", "-v", "error", "-show_format", "-show_streams", "-of", "json", path],
        text=True,
    )
    return json.loads(out)


def extract_frame(mp4: str, t_sec: float, out_png: str) -> None:
    subprocess.check_call(
        [
            "ffmpeg",
            "-hide_banner",
            "-loglevel",
            "error",
            "-ss",
            f"{t_sec:.3f}",
            "-i",
            mp4,
            "-frames:v",
            "1",
            "-y",
            out_png,
        ]
    )


def measure_bar_x(png_path: str) -> int:
    im = Image.open(png_path).convert("RGB")
    px = im.load()
    # EloFocus progress bar: y=864, x in [72..1527], filled color ~ 0x9c4b36 (156,75,54)
    right = 72
    for x in range(72, 1528):
        r, g, b = px[x, 864]
        if abs(r - 156) + abs(g - 75) + abs(b - 54) < 60:
            right = x
    return right


def make_sheet(frame_items: list, out_jpg: str) -> int:
    tw, th = 640, 360
    cols = 3
    rows = max(1, math.ceil(len(frame_items) / cols))
    canvas = Image.new("RGB", (tw * cols, th * rows), (30, 24, 20))
    draw = ImageDraw.Draw(canvas)
    for idx, (label, png_path) in enumerate(frame_items):
        im = Image.open(png_path).convert("RGB").resize((tw, th), Image.Resampling.LANCZOS)
        x = (idx % cols) * tw
        y = (idx // cols) * th
        canvas.paste(im, (x, y))
        draw.rectangle([x + 6, y + 6, x + 310, y + 30], fill=(20, 16, 14))
        draw.text((x + 12, y + 11), label[:46], fill=(255, 224, 180))
    canvas.save(out_jpg, "JPEG", quality=84, optimize=True)
    return os.path.getsize(out_jpg)


def audit_storyboard(sb: dict) -> dict:
    slides = sb.get("slides", [])
    issues = []
    for idx, s in enumerate(slides):
        dur = s["endSec"] - s["startSec"]
        if dur <= 0:
            issues.append(f"{s['id']}: non-positive dur {dur}")
        for key in ("revealOffsetsSec", "itemOffsetsSec", "lineOffsetsSec", "tileOffsetsSec", "stepOffsetsSec"):
            arr = s.get(key)
            if isinstance(arr, list):
                for j, v in enumerate(arr):
                    if v is None or not isinstance(v, (int, float)) or math.isnan(v) or v < 0 or v > dur:
                        issues.append(f"{s['id']}.{key}[{j}] invalid: {v}")
                    if j > 0 and isinstance(arr[j - 1], (int, float)) and isinstance(v, (int, float)) and v < arr[j - 1]:
                        issues.append(f"{s['id']}.{key} non-monotonic: {arr}")
        if s.get("kind") == "worked_example":
            h = s.get("highlightOffsetSec")
            steps = s.get("stepOffsetsSec") or []
            if steps and h is not None and h > steps[0] + 0.01:
                issues.append(f"{s['id']}: highlightOffsetSec {h} > stepOffsetsSec[0] {steps[0]}")
        prereqs = []
        for key in ("revealOffsetsSec", "itemOffsetsSec", "lineOffsetsSec", "tileOffsetsSec", "stepOffsetsSec"):
            if isinstance(s.get(key), list):
                prereqs.extend([v for v in s[key] if isinstance(v, (int, float))])
        max_pre = max(prereqs) if prereqs else 0.0
        for ckey in ("resultOffsetSec", "calloutOffsetSec", "takeawayOffsetSec", "answerOffsetSec"):
            cv = s.get(ckey)
            if cv is not None:
                if not isinstance(cv, (int, float)) or math.isnan(cv) or cv < 0 or cv > dur:
                    issues.append(f"{s['id']}.{ckey} invalid: {cv}")
                elif cv < max_pre - 0.01:
                    issues.append(f"{s['id']}.{ckey} ({cv}) < max prereq ({max_pre})")
    durs = [s["endSec"] - s["startSec"] for s in slides]
    return {
        "slideCount": len(slides),
        "avgDurationSec": round(sum(durs) / max(1, len(durs)), 2),
        "minDurationSec": round(min(durs), 2) if durs else 0,
        "maxDurationSec": round(max(durs), 2) if durs else 0,
        "structuralIssues": issues,
    }


def main() -> int:
    ap = argparse.ArgumentParser(description="Bounded QA audit pack generator for rendered IELTS MP4")
    ap.add_argument("--mp4", required=True)
    ap.add_argument("--audio", required=True)
    ap.add_argument("--storyboard", required=True)
    ap.add_argument("--out-dir", required=True)
    args = ap.parse_args()

    os.makedirs(args.out_dir, exist_ok=True)
    with open(args.storyboard, encoding="utf-8") as f:
        sb = json.load(f)

    probe = ffprobe_json(args.mp4)
    vstream = next((s for s in probe["streams"] if s["codec_type"] == "video"), {})
    astream = next((s for s in probe["streams"] if s["codec_type"] == "audio"), {})
    dur = float(probe["format"]["duration"])

    md5_limit = None  # Include the final AAC packet.
    mp4_md5 = audio_stream_md5(args.mp4, md5_limit)
    src_md5 = audio_stream_md5(args.audio, md5_limit)

    # Sample 12 evenly distributed + conclusion-bearing slides across the full video
    slides = sb["slides"]
    pick_indices = sorted(set(
        [0, 1, max(0, len(slides) - 1)]
        + [int(round(i * (len(slides) - 1) / 11)) for i in range(12)]
    ))[:12]

    frame_items = []
    for idx in pick_indices:
        s = slides[idx]
        t = min(dur - 0.5, s["startSec"] + (s["endSec"] - s["startSec"]) * 0.82)
        png = os.path.join(args.out_dir, f"sample_{idx:03d}_{int(round(t))}s.png")
        extract_frame(args.mp4, t, png)
        frame_items.append((f"S{idx+1:02d} {t:.0f}s {s['kind']} {s['id'][:20]}", png))

    sheet1 = os.path.join(args.out_dir, "sheet_overview_1.jpg")
    sheet2 = os.path.join(args.out_dir, "sheet_overview_2.jpg")
    s1_bytes = make_sheet(frame_items[:6], sheet1)
    s2_bytes = make_sheet(frame_items[6:12], sheet2) if len(frame_items) > 6 else 0

    # Check chunk seams every ~400s if duration > 900s
    seam_checks = []
    if dur > 900:
        t = 400.0
        while t < dur - 5.0:
            p_before = os.path.join(args.out_dir, f"_seam_{int(t)}_pre.png")
            p_after = os.path.join(args.out_dir, f"_seam_{int(t)}_post.png")
            extract_frame(args.mp4, t - 0.15, p_before)
            extract_frame(args.mp4, t + 0.15, p_after)
            xb = measure_bar_x(p_before)
            xa = measure_bar_x(p_after)
            seam_checks.append({"tSec": t, "xBefore": xb, "xAfter": xa, "dx": xa - xb})
            os.remove(p_before)
            os.remove(p_after)
            t += 400.0

    report = {
        "mp4Path": os.path.abspath(args.mp4),
        "bytes": os.path.getsize(args.mp4),
        "mib": round(os.path.getsize(args.mp4) / (1024 * 1024), 2),
        "sha256": sha256_file(args.mp4),
        "durationSec": round(dur, 3),
        "video": {
            "codec": vstream.get("codec_name"),
            "width": vstream.get("width"),
            "height": vstream.get("height"),
            "pix_fmt": vstream.get("pix_fmt"),
            "r_frame_rate": vstream.get("r_frame_rate"),
            "avg_frame_rate": vstream.get("avg_frame_rate"),
        },
        "audio": {
            "codec": astream.get("codec_name"),
            "sample_rate": astream.get("sample_rate"),
            "channels": astream.get("channels"),
            "mp4AacMd5": mp4_md5,
            "sourceAacMd5": src_md5,
            "bitIdentical": mp4_md5 == src_md5,
        },
        "storyboardAudit": audit_storyboard(sb),
        "seamChecks": seam_checks,
        "contactSheets": [
            {"path": sheet1, "bytes": s1_bytes},
            *([{"path": sheet2, "bytes": s2_bytes}] if s2_bytes else []),
        ],
    }

    report_path = os.path.join(args.out_dir, "audit_summary.json")
    with open(report_path, "w", encoding="utf-8") as f:
        json.dump(report, f, indent=2, ensure_ascii=False)
    print(json.dumps(report, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
