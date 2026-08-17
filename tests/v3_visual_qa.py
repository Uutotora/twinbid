from pathlib import Path
from playwright.sync_api import sync_playwright

OUT = Path("/tmp/twinbid-v3")
OUT.mkdir(parents=True, exist_ok=True)
SIZES = [(320, 780), (375, 812), (390, 844), (430, 932), (768, 1024), (1024, 768), (1280, 800), (1440, 1000), (1728, 1117), (1920, 1080)]

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    errors = []
    for width, height in SIZES:
        page = browser.new_page(viewport={"width": width, "height": height}, device_scale_factor=1)
        page.on("console", lambda msg, w=width: errors.append(f"console:{w}:{msg.type}:{msg.text}") if msg.type == "error" else None)
        page.on("pageerror", lambda error, w=width: errors.append(f"pageerror:{w}:{error}"))
        page.goto("http://127.0.0.1:3000/?theme=light", wait_until="networkidle")
        page.wait_for_timeout(1700)
        if page.evaluate("document.documentElement.scrollWidth > document.documentElement.clientWidth"):
            errors.append(f"horizontal-overflow:{width}x{height}")
        page.screenshot(path=OUT / f"hero-{width}.png")

        if width in (390, 1440):
            for selector, name in [("#workflow", "workflow"), ("#product", "product"), ("#formats", "formats"), ("#capabilities", "capabilities"), (".offer-section", "offer")]:
                page.locator(selector).scroll_into_view_if_needed()
                page.wait_for_timeout(1100)
                page.screenshot(path=OUT / f"{name}-{width}.png")

        page.close()

    for theme in ("carbon", "signal"):
        for width, height in ((390, 844), (1440, 1000)):
            page = browser.new_page(viewport={"width": width, "height": height})
            page.goto(f"http://127.0.0.1:3000/?theme={theme}", wait_until="networkidle")
            page.wait_for_timeout(1700)
            assert page.locator("html").get_attribute("data-theme") == theme
            page.screenshot(path=OUT / f"hero-{theme}-{width}.png")
            page.close()
    browser.close()

if errors:
    raise SystemExit("\n".join(errors))
print(f"PASS {len(SIZES)} viewports and theme variants; screenshots: {OUT}")
