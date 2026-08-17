from pathlib import Path
from playwright.sync_api import sync_playwright

OUT = Path("/tmp/twinbid-v4")
OUT.mkdir(parents=True, exist_ok=True)

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    for width, height in ((390, 844), (1440, 1000)):
        page = browser.new_page(viewport={"width": width, "height": height})
        page.goto("http://127.0.0.1:3000/?theme=carbon", wait_until="networkidle")
        page.wait_for_timeout(1200)
        assert page.locator(".theme-swatch").count() == 2
        before = page.locator(".bidstream-track").evaluate("el => getComputedStyle(el).transform")
        page.wait_for_timeout(700)
        after = page.locator(".bidstream-track").evaluate("el => getComputedStyle(el).transform")
        assert before != after, f"bidstream is not moving at {width}px"
        page.screenshot(path=OUT / f"hero-carbon-{width}.png")

        page.locator(".signal-machine").scroll_into_view_if_needed()
        page.wait_for_timeout(900)
        page.screenshot(path=OUT / f"workflow-{width}.png")
        for selector in (".signal-block-core", ".signal-block-result"):
            panel = page.locator(selector)
            label = panel.locator("strong")
            panel_box, label_box = panel.bounding_box(), label.bounding_box()
            assert panel_box and label_box
            assert label_box["x"] >= panel_box["x"] - 1
            assert label_box["x"] + label_box["width"] <= panel_box["x"] + panel_box["width"] + 1

        page.locator("#formats").scroll_into_view_if_needed()
        page.wait_for_timeout(900)
        page.screenshot(path=OUT / f"formats-{width}.png")

        card = page.locator(".formats-mobile .format-mobile-card").first.locator(".front-window") if width < 1000 else page.locator(".formats-desktop .format-scene").first.locator(".front-window")
        text = card.locator("strong")
        card_box, text_box = card.bounding_box(), text.bounding_box()
        assert card_box and text_box
        assert text_box["x"] >= card_box["x"] - 1
        assert text_box["x"] + text_box["width"] <= card_box["x"] + card_box["width"] + 1
        page.close()

    page = browser.new_page(viewport={"width": 390, "height": 844})
    page.goto("http://127.0.0.1:3000/?theme=signal", wait_until="networkidle")
    assert page.locator("html").get_attribute("data-theme") == "light"
    page.close()
    browser.close()

print(f"PASS identity QA; screenshots: {OUT}")
