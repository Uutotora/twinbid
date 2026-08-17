from pathlib import Path
from playwright.sync_api import sync_playwright

OUT = Path("/tmp/twinbid-v5")
OUT.mkdir(parents=True, exist_ok=True)


def inside(outer, inner, tolerance=2):
    return (
        inner["x"] >= outer["x"] - tolerance
        and inner["y"] >= outer["y"] - tolerance
        and inner["x"] + inner["width"] <= outer["x"] + outer["width"] + tolerance
        and inner["y"] + inner["height"] <= outer["y"] + outer["height"] + tolerance
    )


with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    for theme in ("light", "carbon"):
        for width, height in ((320, 700), (390, 844), (768, 960), (1024, 800), (1440, 1000), (1920, 1080)):
            page = browser.new_page(viewport={"width": width, "height": height})
            page.goto(f"http://127.0.0.1:3000/?theme={theme}", wait_until="networkidle")
            page.wait_for_timeout(900)

            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1"), f"horizontal overflow {theme} {width}"
            if width >= 1000:
                header_items = [page.locator(selector).bounding_box() for selector in (".site-header .brand", ".desktop-nav", ".theme-switcher", ".header-actions")]
                assert all(header_items)
                for left, right in zip(header_items, header_items[1:]):
                    assert left["x"] + left["width"] <= right["x"] + 1, f"header collision {theme} {width}"
            headline = page.locator(".hero-title").bounding_box()
            assert headline and headline["x"] >= 0 and headline["x"] + headline["width"] <= width + 1

            tape_box = page.locator(".bidstream").bounding_box()
            console_box = page.locator(".campaign-console").bounding_box()
            assert tape_box and console_box
            assert tape_box["y"] + tape_box["height"] <= console_box["y"] - 8, f"tape overlaps product UI {theme} {width}"

            items = page.locator(".bidstream-group").first.locator(".signal-pill")
            for index in range(items.count() - 1):
                left = items.nth(index).bounding_box()
                right = items.nth(index + 1).bounding_box()
                assert left and right
                gap = right["x"] - (left["x"] + left["width"])
                assert gap <= 1, f"visible tape gap {gap}px at {theme} {width}"

            page.screenshot(path=OUT / f"hero-{theme}-{width}.png")

            page.locator(".flow-story").scroll_into_view_if_needed()
            if width >= 1000:
                flow_top = page.locator(".flow-story").evaluate("el => el.offsetTop")
                page.evaluate("top => window.scrollTo(0, top + innerHeight * 1.7)", flow_top)
            page.wait_for_timeout(900)

            machine = page.locator(".signal-machine")
            assert machine.evaluate("el => getComputedStyle(el).borderTopWidth") == "0px"
            assert machine.evaluate("el => getComputedStyle(el).backgroundColor") == "rgba(0, 0, 0, 0)"
            for selector in (".signal-block-core", ".signal-block-result"):
                panel = page.locator(selector)
                panel_box = panel.bounding_box()
                label_box = panel.locator("strong").bounding_box()
                assert panel_box and label_box and inside(panel_box, label_box)
            page.screenshot(path=OUT / f"workflow-{theme}-{width}.png")
            page.close()
    browser.close()

print(f"PASS v5 identity QA; screenshots: {OUT}")
