from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    errors = []
    for name, engine in (("chromium", p.chromium), ("firefox", p.firefox), ("webkit", p.webkit)):
        browser = engine.launch(headless=True)
        for width, height in ((390, 844), (1440, 1000)):
            page = browser.new_page(viewport={"width": width, "height": height}, reduced_motion="reduce")
            page.on("pageerror", lambda error, n=name, w=width: errors.append(f"{n}:{w}:pageerror:{error}"))
            page.goto("http://127.0.0.1:3000/?theme=carbon", wait_until="networkidle")
            if page.evaluate("document.documentElement.scrollWidth > document.documentElement.clientWidth"):
                errors.append(f"{name}:{width}:horizontal-overflow")
            assert page.locator("#formats").is_visible()
            assert page.locator(".formats-mobile").get_by_text("In-page Push", exact=True).is_visible()
            assert page.locator("html").get_attribute("data-theme") == "carbon"
            page.close()
        browser.close()

if errors:
    raise SystemExit("\n".join(errors))
print("PASS Chromium, Firefox, and WebKit at mobile and desktop widths with reduced motion")
