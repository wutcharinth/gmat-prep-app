import json
import os
from pathlib import Path
from playwright.sync_api import sync_playwright, expect

# Run against a built app or Vite server with Python Playwright installed.
# Set CHROMIUM_EXECUTABLE only if using a non-default Chromium executable.
base = os.environ.get("ELOFOCUS_URL", "http://127.0.0.1:4177")
data = {}
for file in ["courseExpansionQuant.json", "courseExpansionVerbalDI.json"]:
    data.update(json.loads((Path("src/data") / file).read_text()))
assert len(data) == 10, len(data)
counts = {kind: sum(len(unit["en"][kind]) for unit in data.values()) for kind in ("skills", "worked", "practice")}
for slug, unit in data.items():
    for kind in counts:
        assert len(unit["en"][kind]) == len(unit["th"][kind]), (slug, kind)
    for lang in ("en", "th"):
        assert len(unit[lang]["skills"]) >= 3
        assert len(unit[lang]["worked"]) >= 1
        assert len(unit[lang]["practice"]) >= 3
        for item in unit[lang]["worked"] + unit[lang]["practice"]:
            assert item["prompt"].strip() and item["answer"].strip() and len(item["steps"]) >= 2, (slug, item)
            if "data" in item:
                assert all(len(row) == len(item["data"]["headers"]) for row in item["data"]["rows"])
order = ["qr-number-properties", "qr-ratios-percents", "qr-rates-work", "qr-algebra-inequalities", "qr-combinatorics-prob", "vr-cr-core", "vr-cr-weaken-strengthen", "vr-rc-mechanics", "di-data-sufficiency", "di-msr-ta-gi-tpa"]
with sync_playwright() as driver:
    for mobile, lang in [(False, "en"), (True, "th")]:
        browser = driver.chromium.launch(executable_path=os.environ.get("CHROMIUM_EXECUTABLE"), args=["--no-sandbox","--disable-dev-shm-usage","--single-process"])
        context = browser.new_context(viewport={"width": 390 if mobile else 1360, "height": 844 if mobile else 900})
        context.add_init_script("localStorage.setItem('gmat_focus_705_state_v1', " + json.dumps(json.dumps({"languageMode": "TH_ASSIST" if lang == "th" else "EN_HINT", "hasCompletedOnboarding": True})) + ")")
        page = context.new_page()
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.goto(base + "/?lesson=qr-ratios-percents", wait_until="domcontentloaded")
        expect(page.locator(".lesson-paper h1")).to_be_visible()
        for position, slug in enumerate(order):
            unit = data[slug][lang]
            page.locator(".library-trigger").click()
            expect(page.locator(".library-list button")).to_have_count(10)
            page.locator(".library-list button").nth(position).click()
            for step, kind in [(0,"skills"), (3,"worked"), (4,"practice")]:
                page.locator(".reader-steps button").nth(step).click()
                panel = page.locator(".course-expansion")
                expect(panel).to_be_visible()
                if kind == "skills":
                    expect(panel.locator(".course-skills li")).to_have_count(len(unit[kind]))
                    expect(panel.locator(".course-skills li").first).to_have_text(unit[kind][0])
                    panel.locator(".course-sources summary").click()
                    assert panel.locator(".course-sources a").count() >= 2
                else:
                    expect(panel.locator(".course-exercises details")).to_have_count(len(unit[kind]))
                    details = panel.locator(".course-exercises details").first
                    if kind == "practice":
                        details.locator("summary").click()
                    expect(details.locator(".course-exercise-prompt")).to_have_text(unit[kind][0]["prompt"])
                    assert details.locator(".course-exercise-answer").count() == 0
                    if kind == "practice":
                        details.locator(".course-exercise .text-link").click()
                        expect(details.locator(".course-exercise-meta").last).to_have_text(unit[kind][0]["hint"])
                        assert details.locator(".course-exercise-answer").count() == 0
                    for _ in unit[kind][0]["steps"]:
                        details.locator(".course-exercise .btn").click()
                    assert unit[kind][0]["answer"] in details.locator(".course-exercise-answer").inner_text()
                    details.locator(".course-exercise .btn").click()
                    assert details.locator(".course-exercise-answer").count() == 0
                assert page.evaluate("document.documentElement.scrollWidth <= innerWidth+1"), (slug, lang, kind)
        page.locator(".reader-audio .btn").last.click()
        expect(page.get_by_role("heading", name="พอดแคสต์" if lang == "th" else "Podcasts", exact=True).first).to_be_visible()
        assert not errors, errors
        context.close()
        browser.close()
print("Verified 10 lessons each in desktop English and mobile Thai; worked and practice reveals, source links, podcast navigation, no page errors. Counts per language:", counts)
