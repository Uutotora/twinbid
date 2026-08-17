from pathlib import Path
from playwright.sync_api import sync_playwright

OUT = Path("/tmp/twinbid-sections")
OUT.mkdir(parents=True, exist_ok=True)
SECTIONS = [".hero", "#platform", "#workflow", "#capabilities", ".creative-section", ".final-cta"]

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    for width, height in ((1440, 1000), (390, 844)):
        page = browser.new_page(viewport={"width": width, "height": height})
        page.goto("http://127.0.0.1:3000", wait_until="networkidle")
        for index, selector in enumerate(SECTIONS):
            section = page.locator(selector)
            section.scroll_into_view_if_needed()
            page.wait_for_timeout(250)
            page.screenshot(path=str(OUT / f"{width}-{index}.png"))
            opacity = section.locator("[data-reveal]").first.evaluate("el => Number.parseFloat(getComputedStyle(el).opacity)") if section.locator("[data-reveal]").count() else 1
            assert opacity >= 0.9, f"reveal incomplete at {width}px {selector}: {opacity}"
        page.close()
    browser.close()

print(f"Section QA passed; screenshots: {OUT}")
