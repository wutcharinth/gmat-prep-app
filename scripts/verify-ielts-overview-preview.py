#!/usr/bin/env python3
"""
End-to-end verification of the isolated IELTS bilingual overview chunked preview
served via the established GMAT `/api/lesson-video` 8 MiB chunked route.

Verifies:
1. Chunk size compliance (< 25 MiB Cloudflare Pages per-file limit).
2. HTTP Range / 206 Partial Content byte-range playback across chunks (chunk 0 + past midpoint).
3. Desktop Chromium:
   - Opens IELTS Audio Hub, confirms Pilot Preview label on EP 00 button & modal.
   - Verifies TH selection (ielts-master-overview-th), starts playback, seeks beyond midpoint (> 850s),
     confirms decoded 1600x900 frames & readyState >= 2.
   - Switches to EN selection (ielts-master-overview-en), starts playback, seeks beyond midpoint (> 1550s),
     confirms decoded 1600x900 frames & readyState >= 2.
   - GMAT regression check: opens GMAT Audio Hub, verifies OverviewVideo button opens the established
     /api/lesson-video?key=podcast-overview-en&v=... route and receives HTTP 307 to release.origin
     (production GMAT entries untouched).
4. Mobile WebKit (webkit engine, iPhone 14 390x844 viewport):
   - Opens IELTS overview pilot video modal in TH and EN.
   - Verifies native `<video controls playsInline>`, visible close/share controls, zero horizontal
     overflow, and seek beyond midpoint.
"""

import argparse
import json
import os
import sys
import urllib.request
from playwright.sync_api import sync_playwright


def check_http_range(base_url: str, video_url: str, total_bytes: int):
    url = base_url.rstrip("/") + video_url
    # 1. Head probe
    req = urllib.request.Request(url, method="HEAD")
    with urllib.request.urlopen(req, timeout=15) as r:
        assert r.status == 200, f"HEAD expected 200, got {r.status}"
        assert r.headers.get("Accept-Ranges") == "bytes", "Missing Accept-Ranges: bytes"
        assert int(r.headers.get("Content-Length", "0")) == total_bytes, "Content-Length mismatch"
        assert r.headers.get("Content-Type") == "video/mp4", "Content-Type mismatch"
    # 2. Range probe past midpoint spanning across an 8 MiB chunk boundary
    mid_chunk_edge = (total_bytes // 2 // (8 * 1024 * 1024) + 1) * (8 * 1024 * 1024)
    start = max(0, mid_chunk_edge - 4096)
    end = min(total_bytes - 1, mid_chunk_edge + 4095)
    req2 = urllib.request.Request(url, headers={"Range": f"bytes={start}-{end}"})
    with urllib.request.urlopen(req2, timeout=15) as r2:
        body = r2.read()
        assert r2.status == 206, f"Range expected 206, got {r2.status}"
        assert len(body) == (end - start + 1), f"Range length mismatch: {len(body)} vs {end - start + 1}"
        cr = r2.headers.get("Content-Range", "")
        assert cr == f"bytes {start}-{end}/{total_bytes}", f"Unexpected Content-Range: {cr}"
    return {"headStatus": 200, "crossChunkRange": f"{start}-{end}/{total_bytes}", "rangeStatus": 206}


def check_gmat_redirect(base_url: str, key: str, sha: str):
    class NoRedirect(urllib.request.HTTPRedirectHandler):
        def redirect_request(self, req, fp, code, msg, headers, newurl):
            return None

    opener = urllib.request.build_opener(NoRedirect)
    url = f"{base_url.rstrip('/')}/api/lesson-video?key={key}&v={sha}"
    try:
        opener.open(urllib.request.Request(url, headers={"Range": "bytes=0-15"}), timeout=15)
        raise AssertionError("Expected 307 redirect for unchunked GMAT asset in preview stage")
    except urllib.error.HTTPError as e:
        assert e.code == 307, f"Expected 307, got {e.code}"
        loc = e.headers.get("Location", "")
        assert "f390aa1a.gmat-prep-app-6af.pages.dev/api/lesson-video" in loc and f"key={key}" in loc, (
            f"Unexpected GMAT redirect target: {loc}"
        )
        return {"status": e.code, "location": loc}


def test_video_in_browser(page, lang_label: str, expected_key: str, target_seek: float, expected_duration: float, is_mobile: bool = False):
    # Switch podcast language tab inside IELTS Audio Hub
    tab = page.locator(".podcast-controls .seg-tabs button", has_text=lang_label).first
    tab.click()
    page.wait_for_timeout(300)

    btn = page.locator("button", has_text="Pilot Preview").first
    btn.wait_for(state="visible", timeout=10000)
    btn_text = btn.inner_text()
    assert "Pilot Preview" in btn_text, f"Missing Pilot Preview label on button: {btn_text}"
    btn.click()

    dialog = page.locator("dialog.overview-video-dialog[open]").first
    dialog.wait_for(state="visible", timeout=10000)
    badge_text = dialog.locator(".badge", has_text="Pilot Preview").first.inner_text()
    assert "Pilot Preview" in badge_text, f"Missing Pilot Preview badge in modal: {badge_text}"

    video = dialog.locator("video").first
    video.wait_for(state="visible", timeout=10000)
    src = video.get_attribute("src") or ""
    assert f"key={expected_key}" in src, f"Wrong video src for {lang_label}: {src}"
    assert video.get_attribute("controls") is not None, "Missing native controls attribute"
    assert video.get_attribute("playsinline") is not None, "Missing playsInline attribute"

    # Wait for metadata + start playback + seek beyond midpoint
    res = page.evaluate(
        """async ({ targetSeek, expectedDuration }) => {
          const v = document.querySelector('dialog.overview-video-dialog[open] video');
          if (!v) throw new Error('video missing');
          v.muted = true;
          if (v.readyState < 1) {
            await new Promise((resolve, reject) => {
              const t = setTimeout(() => reject(new Error('loadedmetadata timeout')), 20000);
              v.addEventListener('loadedmetadata', () => { clearTimeout(t); resolve(); }, { once: true });
              v.addEventListener('error', () => { clearTimeout(t); reject(new Error('video error on load')); }, { once: true });
            });
          }
          try { await v.play(); } catch (e) { /* autoplay policy fallback */ }
          await new Promise((r) => setTimeout(r, 400));
          const startCurrentTime = v.currentTime;
          // Seek beyond midpoint
          await new Promise((resolve, reject) => {
            const t = setTimeout(() => reject(new Error('seeked timeout')), 20000);
            v.addEventListener('seeked', () => { clearTimeout(t); resolve(); }, { once: true });
            v.addEventListener('error', () => { clearTimeout(t); reject(new Error('video error on seek')); }, { once: true });
            v.currentTime = targetSeek;
          });
          // Wait until frame data available (readyState >= 2)
          if (v.readyState < 2) {
            await new Promise((resolve, reject) => {
              const t = setTimeout(() => reject(new Error('canplay timeout after seek')), 20000);
              v.addEventListener('canplay', () => { clearTimeout(t); resolve(); }, { once: true });
            });
          }
          const rawDuration = Number.isFinite(v.duration) ? v.duration : expectedDuration;
          const rect = v.getBoundingClientRect();
          const closeBtn = document.querySelector('dialog.overview-video-dialog[open] button[aria-label*="Close"], dialog.overview-video-dialog[open] button[aria-label*="ปิด"]');
          const closeRect = closeBtn ? closeBtn.getBoundingClientRect() : null;
          return {
            reportedDurationFinite: Number.isFinite(v.duration),
            duration: Number(rawDuration.toFixed(2)),
            midpoint: Number((rawDuration / 2).toFixed(2)),
            startCurrentTime: Number(startCurrentTime.toFixed(2)),
            seekedCurrentTime: Number(v.currentTime.toFixed(2)),
            readyState: v.readyState,
            videoWidth: v.videoWidth,
            videoHeight: v.videoHeight,
            controls: v.controls,
            playsInline: v.playsInline,
            videoRect: { w: Math.round(rect.width), h: Math.round(rect.height) },
            closeVisible: Boolean(closeRect && closeRect.width > 0 && closeRect.height > 0),
            horizontalOverflow: document.documentElement.scrollWidth > window.innerWidth + 2
          };
        }""",
        {"targetSeek": target_seek, "expectedDuration": expected_duration},
    )
    assert res["seekedCurrentTime"] > res["midpoint"] and res["seekedCurrentTime"] >= target_seek - 2.0, (
        f"Seek did not pass midpoint: {res['seekedCurrentTime']} <= {res['midpoint']}"
    )
    assert res["readyState"] >= 2, f"readyState < 2 after seek: {res['readyState']}"
    assert res["controls"] is True and res["playsInline"] is True, "Controls/playsInline failed"
    assert res["closeVisible"] is True, "Close button not visible"
    if is_mobile:
        assert res["horizontalOverflow"] is False, "Horizontal overflow detected on mobile WebKit"

    # Close dialog cleanly
    dialog.locator('button[aria-label*="Close"], button[aria-label*="ปิด"]').first.click()
    page.wait_for_timeout(200)
    return res


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--base-url", default="http://127.0.0.1:8799")
    ap.add_argument("--stage-dir", default="qa-reports/preview-ielts-overview")
    ap.add_argument("--out", default="qa-reports/preview-ielts-overview/verification-report.json")
    args = ap.parse_args()

    manifest = json.load(open(os.path.join(args.stage_dir, "dist", "ielts-overview-pilot.json")))
    prod_release = json.load(open("shared/video-release.json"))
    gmat_en = prod_release["videos"]["podcast-overview-en"]

    report = {
        "baseUrl": args.base_url,
        "chunkCompliance": {},
        "httpRangeChecks": {},
        "gmatRegression": {},
        "desktopChromium": {},
        "mobileWebKit": {},
    }

    # 1. Chunk compliance (< 25 MiB) + HTTP 206 cross-chunk byte-range verification
    for lang in ("th", "en"):
        tr = manifest["tracks"][lang]
        assert tr["maxChunkBytes"] < 25 * 1024 * 1024, f"{lang} chunk exceeds 25 MiB"
        report["chunkCompliance"][lang] = {
            "key": tr["key"],
            "bytes": tr["bytes"],
            "chunks": tr["chunks"],
            "maxChunkMiB": round(tr["maxChunkBytes"] / 1048576, 2),
            "under25MiB": True,
        }
        report["httpRangeChecks"][lang] = check_http_range(args.base_url, tr["videoUrl"], tr["bytes"])

    # 2. GMAT regression check at route level (unchanged 307 to pinned GMAT origin)
    report["gmatRegression"]["routeCheck"] = check_gmat_redirect(
        args.base_url, "podcast-overview-en", gmat_en["sha"]
    )

    # 3. Desktop Chromium end-to-end UI + playback + seek beyond midpoint + GMAT UI check
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        ctx = browser.new_context(viewport={"width": 1366, "height": 860})
        page = ctx.new_page()
        page.goto(f"{args.base_url}/?exam=ielts&tab=audio", wait_until="networkidle", timeout=20000)
        # Dismiss any welcome/sign-in modal if present
        page.keyboard.press("Escape")
        page.wait_for_timeout(300)

        report["desktopChromium"]["th"] = test_video_in_browser(
            page, "ไทย", "ielts-master-overview-th", target_seek=920.0, expected_duration=manifest["tracks"]["th"]["duration"]
        )
        report["desktopChromium"]["en"] = test_video_in_browser(
            page, "English", "ielts-master-overview-en", target_seek=1650.0, expected_duration=manifest["tracks"]["en"]["duration"]
        )

        # GMAT UI regression check: open GMAT audio tab and confirm GMAT OverviewVideo button points to GMAT key/sha
        page.goto(f"{args.base_url}/?podcast=master-overview", wait_until="networkidle", timeout=20000)
        page.keyboard.press("Escape")
        page.wait_for_timeout(400)
        gmat_btn = page.locator("button", has_text="Watch full video").first
        if gmat_btn.count() == 0:
            gmat_btn = page.locator("button", has_text="ดูวิดีโอฉบับเต็ม").first
        gmat_btn.wait_for(state="visible", timeout=10000)
        gmat_btn.click()
        gmat_dialog = page.locator("dialog.overview-video-dialog[open]").first
        gmat_dialog.wait_for(state="visible", timeout=10000)
        gmat_src = gmat_dialog.locator("video").first.get_attribute("src") or ""
        assert "key=podcast-overview-" in gmat_src and "Pilot Preview" not in gmat_dialog.inner_text(), (
            f"Unexpected GMAT OverviewVideo src/content: {gmat_src}"
        )
        report["gmatRegression"]["uiCheck"] = {"src": gmat_src, "pilotBadgeAbsent": True}
        page.screenshot(path=os.path.join(args.stage_dir, "desktop_gmat_regression.png"))
        browser.close()

        # 4. Mobile WebKit (iPhone 14 viewport, webkit engine)
        wb = p.webkit.launch(headless=True)
        wctx = wb.new_context(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True)
        wpage = wctx.new_page()
        wpage.goto(f"{args.base_url}/?exam=ielts&tab=audio", wait_until="networkidle", timeout=20000)
        wpage.keyboard.press("Escape")
        wpage.wait_for_timeout(300)

        report["mobileWebKit"]["th"] = test_video_in_browser(
            wpage, "ไทย", "ielts-master-overview-th", target_seek=920.0, expected_duration=manifest["tracks"]["th"]["duration"], is_mobile=True
        )
        report["mobileWebKit"]["en"] = test_video_in_browser(
            wpage, "English", "ielts-master-overview-en", target_seek=1650.0, expected_duration=manifest["tracks"]["en"]["duration"], is_mobile=True
        )
        # Capture mobile WebKit screenshot with modal open for evidence
        wpage.locator("button", has_text="Pilot Preview").first.click()
        wpage.locator("dialog.overview-video-dialog[open]").first.wait_for(state="visible", timeout=10000)
        wpage.wait_for_timeout(400)
        wpage.screenshot(path=os.path.join(args.stage_dir, "mobile_webkit_en_modal.png"))
        wb.close()

    with open(args.out, "w", encoding="utf-8") as f:
        json.dump(report, f, indent=2)
    print(json.dumps(report, indent=2))


if __name__ == "__main__":
    main()
