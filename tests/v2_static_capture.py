from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True)
    for width, height in [(390, 844), (1440, 1000)]:
        page = browser.new_page(viewport={"width": width, "height": height})
        page.emulate_media(reduced_motion="reduce")
        page.goto("http://127.0.0.1:3000", wait_until="networkidle")
        page.screenshot(path=f"/tmp/twinbid-v2/full-{width}.png", full_page=True)
        print(width, page.evaluate("({w:document.documentElement.scrollWidth,c:document.documentElement.clientWidth,h:document.documentElement.scrollHeight})"))
        page.close()
    browser.close()
