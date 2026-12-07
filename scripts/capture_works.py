from playwright.sync_api import sync_playwright
import base64
import time

def capture():
    with sync_playwright() as p:
        browser = p.chromium.launch(
            channel="chrome",
            headless=True,
            args=["--enable-webgl", "--ignore-gpu-blocklist"],
        )
        context = browser.new_context(viewport={"width": 1440, "height": 900}, device_scale_factor=1)
        page = context.new_page()
        cdp = context.new_cdp_session(page)

        try:
            page.goto("https://www.kapstich.online/", wait_until="domcontentloaded", timeout=25000)
            time.sleep(5)
            print("KapStich title:", page.title(), "url:", page.url)

            shot1 = cdp.send("Page.captureScreenshot", {"format": "jpeg", "quality": 90})
            with open("public/assets/works/kapstich-1.jpg", "wb") as f:
                f.write(base64.b64decode(shot1["data"]))
            print("Saved public/assets/works/kapstich-1.jpg")

            target_y = page.evaluate("""() => {
                const sections = Array.from(document.querySelectorAll('section, main > div'));
                for (const s of sections) {
                    const top = Math.round(s.getBoundingClientRect().top + window.scrollY);
                    if (top > 400 && s.getBoundingClientRect().height > 200) return top;
                }
                return Math.round(window.innerHeight * 1.02);
            }""")
            print("Scrolling to section 2 y =", target_y)
            page.evaluate(f"window.scrollTo({{ top: {target_y}, behavior: 'instant' }})")
            time.sleep(2.5)

            shot2 = cdp.send("Page.captureScreenshot", {"format": "jpeg", "quality": 90})
            with open("public/assets/works/kapstich-2.jpg", "wb") as f:
                f.write(base64.b64decode(shot2["data"]))
            print("Saved public/assets/works/kapstich-2.jpg")
        except Exception as e:
            print("KapStich error:", e)
        finally:
            page.close()

        browser.close()

if __name__ == "__main__":
    capture()
