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
            page.goto("https://www.nathinteriors.store/", wait_until="domcontentloaded", timeout=25000)
            time.sleep(5)

            # Wait up to 45s until the preloader text is completely gone
            for i in range(90):
                still_loading = page.evaluate("""() => {
                    const txt = document.body.innerText || '';
                    return txt.includes('Loading the 3D walkthrough') || txt.includes('From bare brick to a finished front');
                }""")
                if not still_loading:
                    print(f"Preloader completely gone after {5 + i * 0.5:.1f}s")
                    break
                time.sleep(0.5)

            time.sleep(4)
            shot1 = cdp.send("Page.captureScreenshot", {"format": "jpeg", "quality": 90})
            with open("public/assets/works/nath-interiors-1.jpg", "wb") as f:
                f.write(base64.b64decode(shot1["data"]))
            print("Saved public/assets/works/nath-interiors-1.jpg (3D House Hero)")
        except Exception as e:
            print("Nath Interiors error:", e)
        finally:
            page.close()

        browser.close()

if __name__ == "__main__":
    capture()
