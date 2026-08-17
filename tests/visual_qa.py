from pathlib import Path
from playwright.sync_api import sync_playwright

BASE_URL = "http://127.0.0.1:3000"
VIEWPORTS = [320, 340, 360, 375, 390, 412, 430, 480, 600, 768, 820, 1024, 1280, 1440, 1728, 1920]
ARTIFACTS = Path("/tmp/twinbid-qa")
ARTIFACTS.mkdir(parents=True, exist_ok=True)

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    page = browser.new_page(viewport={"width": 1440, "height": 1000}, device_scale_factor=1)
    console_errors = []
    page.on("console", lambda message: console_errors.append(message.text) if message.type == "error" else None)

    for width in VIEWPORTS:
        height = 844 if width < 768 else 900
        page.set_viewport_size({"width": width, "height": height})
        page.goto(BASE_URL, wait_until="networkidle")
        page.locator("h1").wait_for(state="visible")
        overflow = page.evaluate("document.documentElement.scrollWidth - document.documentElement.clientWidth")
        assert overflow <= 1, f"horizontal overflow at {width}px: {overflow}px"
        assert page.locator("main").count() == 1
        assert page.locator("h1").count() == 1
        assert page.locator("a[href='https://twinbid.io/']").count() >= 3
        if width in (320, 390, 768, 1440, 1920):
            scroll_height = page.evaluate("document.documentElement.scrollHeight")
            for y in range(0, scroll_height, max(300, height // 2)):
                page.evaluate("y => window.scrollTo(0, y)", y)
                page.wait_for_timeout(12)
            page.evaluate("window.scrollTo(0, 0)")
            page.screenshot(path=str(ARTIFACTS / f"home-{width}.png"), full_page=True)

    page.set_viewport_size({"width": 390, "height": 844})
    page.goto(BASE_URL, wait_until="networkidle")
    page.locator(".mobile-nav summary").click()
    assert page.locator(".mobile-nav-panel").is_visible()
    page.screenshot(path=str(ARTIFACTS / "mobile-menu-390.png"))

    page.goto(BASE_URL, wait_until="networkidle")
    page.keyboard.press("Tab")
    assert "Skip to content" in page.locator(":focus").inner_text()

    reduced = browser.new_page(viewport={"width": 390, "height": 844}, reduced_motion="reduce")
    reduced.goto(BASE_URL, wait_until="networkidle")
    duration = reduced.locator(".network-ring.ring-one").evaluate("el => getComputedStyle(el, '::after').animationDuration")
    assert duration in ("0s", "0.00001s", "1e-05s"), f"reduced motion not applied: {duration}"
    reduced.close()

    assert not console_errors, f"console errors: {console_errors}"
    browser.close()

print(f"QA passed across {len(VIEWPORTS)} widths; screenshots: {ARTIFACTS}")
