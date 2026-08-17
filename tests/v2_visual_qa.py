from pathlib import Path
from playwright.sync_api import sync_playwright

OUT = Path("/tmp/twinbid-v2")
OUT.mkdir(exist_ok=True)

sizes = [(320, 780), (375, 812), (390, 844), (430, 932), (768, 1024), (1024, 768), (1280, 800), (1440, 1000), (1728, 1117), (1920, 1080)]

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    errors = []
    for width, height in sizes:
        page = browser.new_page(viewport={"width": width, "height": height}, device_scale_factor=1)
        page.on("console", lambda msg: errors.append(f"console:{msg.type}:{msg.text}") if msg.type == "error" else None)
        page.on("pageerror", lambda error: errors.append(f"pageerror:{error}"))
        page.goto("http://127.0.0.1:3000", wait_until="networkidle")
        page.wait_for_timeout(1600)
        overflow = page.evaluate("document.documentElement.scrollWidth > document.documentElement.clientWidth")
        if overflow:
            errors.append(f"horizontal-overflow:{width}x{height}")
        page.screenshot(path=OUT / f"hero-{width}.png")
        if width in (390, 1440):
            for selector, name in [("#workflow", "workflow"), ("#product", "product"), ("#capabilities", "capabilities"), (".offer-section", "offer")]:
                page.locator(selector).scroll_into_view_if_needed()
                page.wait_for_timeout(900)
                page.screenshot(path=OUT / f"{name}-{width}.png")
        page.close()
    browser.close()

if errors:
    raise SystemExit("\n".join(errors))
print(f"PASS {len(sizes)} viewports; screenshots: {OUT}")
