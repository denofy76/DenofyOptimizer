"""Regression checks for the static site. External downloads are never followed."""

import argparse
import os
import re
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from urllib.parse import urlparse

from playwright.sync_api import sync_playwright

SITE = Path(__file__).resolve().parents[1]
PAGES = ("index", "downloads", "software", "testing", "docs", "extensions", "about")
SIZES = [
    (320, 568),
    (375, 667),
    (390, 844),
    (430, 932),
    (768, 1024),
    (1024, 768),
    (1440, 900),
    (1920, 1080),
    (2560, 1440),
]
PREFIX = "/DenofyOptimizer/"


class Handler(SimpleHTTPRequestHandler):
    def do_GET(self):
        if not self.path.startswith(PREFIX):
            self.send_error(404)
            return
        self.path = "/" + self.path[len(PREFIX) :]
        super().do_GET()

    def log_message(self, *args):
        pass


# Check the actual boxes, including content hidden by an overflow container.
LAYOUT = """() => {
  const issues = [];
  if (document.documentElement.scrollWidth > innerWidth) issues.push("horizontal scroll");
  const rect = e => e.getBoundingClientRect();
  const header = [...document.querySelectorAll(".brand, .nav a, .header-actions")]
    .filter(e=>e.offsetWidth).map(rect);
  if(header.some((r,i)=>r.right>innerWidth || (i && r.left<header[i-1].right-1)))
    issues.push("header");
  for(const node of document.querySelectorAll("h1,h2,.card,.panel-top,.concept-main,.concept-stat,.social,.btn,.footer-inner")){
    if(node.scrollWidth>node.clientWidth+2) issues.push(node.className || node.tagName);
  }
  const cards = [...document.querySelectorAll(".extensions-grid .card")];
  if(cards.length) {
    const cols = cards.filter(el=>Math.abs(el.offsetTop-cards[0].offsetTop)<2).length;
    if(cols!==(innerWidth>=1200 ? 3 : innerWidth>560 ? 2 : 1)) issues.push("extension columns");
  }
  return issues;
}"""


def matrix(page, base, shots):
    failures = []
    for name in PAGES:
        page.goto(base + name + ".html")
        assert page.locator("h1").count() == 1
        canonical = (
            "https://denofy76.github.io" + PREFIX + ("" if name == "index" else name + ".html")
        )
        assert page.locator("[rel=canonical]").get_attribute("href") == canonical
        assert page.locator('[property="og:url"]').get_attribute("content") == canonical
        assert page.locator(".nav [aria-current]").get_attribute("href") == name + ".html"
        assert page.locator(".nav a").evaluate_all("aa=>aa.map(a=>a.getAttribute('href'))") == [
            f + ".html" for f in PAGES
        ]
        for href, rel, target in page.locator("a").evaluate_all(
            "aa=>aa.map(a=>[a.href,a.rel,a.target])"
        ):
            if href.startswith(base):
                url = urlparse(href)
                assert (SITE / url.path[len(PREFIX) :]).is_file(), href
                if url.fragment:
                    assert page.locator("#" + url.fragment).count() == 1
            else:
                assert href.startswith("https://") and target == "_blank" and "noopener" in rel, (
                    href
                )
        for width, height in SIZES:
            page.set_viewport_size({"width": width, "height": height})
            for lang in ("en", "uk", "ru"):
                page.locator(f"[data-lang={lang}]").evaluate("el=>el.click()")
                issues = page.evaluate(LAYOUT)
                if issues:
                    failures.append((name, width, lang, issues))
                assert page.evaluate("document.documentElement.lang") == lang
                assert (
                    page.title()
                    == page.locator(".nav [aria-current]").text_content() + " | DenofyOptimizer"
                )
                if lang == "en":
                    text = page.evaluate("""() => document.body.textContent +
                      [...document.querySelectorAll('[aria-label]:not([data-lang]), [alt], [aria-valuetext]')]
                      .map(e=>[e.ariaLabel,e.alt,e.getAttribute('aria-valuetext')].join(' ')).join(' ')""")
                    assert not re.search("[А-Яа-яЁёЇїЄєІі]", text), (name, text)
            if shots and width in (320, 390, 768, 1440, 2560):
                page.evaluate(
                    "Promise.all(Array.from(document.querySelectorAll('img[src]'),i=>i.decode()))"
                )
                page.screenshot(path=shots / f"{name}-{width}.png", full_page=True)
        print(name, "×", len(SIZES), "× 3", flush=True)
    assert not failures, failures


def navigation(page, base):
    page.set_viewport_size({"width": 375, "height": 667})
    page.goto(base + "index.html")
    page.keyboard.press("Tab")
    assert page.locator(".skip").evaluate("e=>e===document.activeElement")
    page.keyboard.press("Enter")
    page.wait_for_url("**index.html#main")
    page.locator("[data-lang=uk]").tap()
    page.reload()
    assert page.locator("html").get_attribute("lang") == "uk"
    toggle = page.locator(".menu-toggle")
    toggle.press("Enter")
    assert page.locator(".nav a").first.evaluate("e=>e===document.activeElement")
    page.keyboard.press("Escape")
    assert toggle.get_attribute("aria-expanded") == "false"
    toggle.tap()
    page.mouse.click(15, 520)
    assert not page.locator(".nav").is_visible()
    toggle.tap()
    page.set_viewport_size({"width": 1440, "height": 900})
    page.wait_for_function("document.querySelector('.menu-toggle').ariaExpanded==='false'")
    for name in PAGES[1:] + ("index",):
        page.locator(f'.nav a[href="{name}.html"]').click()
        page.wait_for_url(base + name + ".html")
        assert page.locator("html").get_attribute("lang") == "uk"
    page.set_viewport_size({"width": 390, "height": 844})
    toggle.tap()
    page.locator('.nav a[href="docs.html"]').tap()
    page.wait_for_url(base + "docs.html")
    for item in page.locator("details").all():
        item.locator("summary").press("Enter")
        assert item.locator("p").is_visible()
        item.locator("summary").press("Space")
        assert not item.locator("p").is_visible()
    page.locator(".footer-links [href='#main']").click()
    page.wait_for_url("**docs.html#main")
    page.locator(".brand img").click()
    page.wait_for_url(base + "index.html")
    for name in ("downloads", "software"):
        page.locator(f'.hero-actions a[href="{name}.html"]').click()
        page.wait_for_url(base + name + ".html")
        page.go_back()
    print("Navigation, storage, FAQ OK", flush=True)


def comparison(page, base):
    page.goto(base + "testing.html")
    page.locator("[data-lang=en]").tap()
    assert not page.evaluate(
        r"""performance.getEntriesByType('resource').some(e=>/\/(before|after)\.png$/.test(e.name))"""
    )
    slider = page.locator("input[type=range]")
    slider.tap(position={"x": 90, "y": 60})
    assert 20 <= int(slider.input_value()) <= 30
    for key, value in (("Home", 0), ("ArrowRight", 1), ("End", 100), ("ArrowLeft", 99)):
        slider.press(key)
        assert (
            slider.get_attribute("aria-valuetext")
            == f"Before optimization {value}%, After optimization {100 - value}%"
        )
        assert (
            page.locator(".compare-slider").evaluate(
                "e=>e.style.getPropertyValue('--compare-position')"
            )
            == f"{value}%"
        )
    page.locator("[data-lang=uk]").tap()
    assert "Після" in slider.get_attribute("aria-valuetext")
    for i, size in enumerate([[4260, 2676], [4476, 2644]]):
        link = page.locator("[data-viewer-alt]").nth(i)
        link.press("Enter")
        page.locator(".viewer-zoom:enabled").click()
        assert page.locator(".viewer-scroll").evaluate("e=>[e.scrollWidth,e.scrollHeight]") == size
        assert page.locator(".image-viewer-image").get_attribute("alt") == link.get_attribute(
            "data-viewer-alt"
        )
        page.locator(".viewer-zoom").click()
        if i:
            page.locator(".image-viewer-close").click()
        else:
            page.keyboard.press("Escape")
        page.locator(".image-viewer").wait_for(state="hidden")
        assert link.evaluate("e=>e===document.activeElement")
    print("Comparison and original images OK", flush=True)


def game(page, base):
    # Place the first food one step ahead and control only the game interval.
    page.add_init_script("""(() => {
      Math.random=()=>207.5/397;
      const interval=window.setInterval, clear=window.clearInterval;
      window.timers=new Map();
      let id=-1;
      window.setInterval=(callback,delay,...args)=>{
        if(delay!==130)return interval(callback,delay,...args);
        timers.set(--id,callback);
        return id;
      };
      window.clearInterval=key=>{if(!timers.delete(key))clear(key)};
      window.advance=()=>timers.forEach(f=>f());
    })()""")
    page.goto(base + "index.html")
    page.locator("[data-lang=en]").tap()
    page.locator(".brand img").click(click_count=5)
    dialog = page.locator(".snake-dialog")
    dialog.wait_for(state="visible")
    assert dialog.locator("h2").inner_text() == "Snake"
    for w, h in [(320, 568), (568, 320), (375, 620), (844, 390), (390, 844)]:
        page.set_viewport_size({"width": w, "height": h})
        assert dialog.evaluate(
            "e=>e.scrollHeight<=e.clientHeight+1 && e.scrollWidth<=e.clientWidth+1"
        ), (w, h)
    page.keyboard.press("Space")
    assert page.evaluate("timers.size") == 1
    page.evaluate("advance()")
    assert page.locator(".snake-score").inner_text() == "1"
    assert page.evaluate("localStorage.getItem('denofy-snake-record')") == "1"
    page.keyboard.press("Space")
    assert page.evaluate("timers.size") == 0
    page.locator("[data-pause]").tap()
    page.keyboard.press("w")
    page.keyboard.press("ArrowLeft")
    page.evaluate("advance();advance()")
    assert (
        page.locator("canvas").evaluate("e=>e.getContext('2d').getImageData(190,190,1,1).data[0]")
        == 154
    )
    page.locator('[data-direction="down"]').tap()
    page.evaluate("advance()")
    assert (
        page.locator("canvas").evaluate("e=>e.getContext('2d').getImageData(190,210,1,1).data[0]")
        == 154
    )
    page.evaluate("for(let i=0;i<22;i++)advance()")
    assert page.evaluate("timers.size") == 0
    assert page.locator(".snake-overlay-title").inner_text() == "Game over"
    page.locator(".snake-start").tap()
    assert page.locator(".snake-score").inner_text() == "0"
    assert page.evaluate("timers.size") == 1
    page.keyboard.press("Escape")
    page.wait_for_function("timers.size===0")
    page.reload()
    for lang, name in (("uk", "Змійка"), ("ru", "Змейка"), ("en", "Snake")):
        page.locator(f"[data-lang={lang}]").click()
        page.locator(".brand").press("Shift+Enter")
        assert dialog.locator("h2").inner_text() == name
        assert page.locator(".snake-best").inner_text() == "1"
        page.locator(".snake-start").click()
        assert page.evaluate("timers.size") == 1
        page.locator(".snake-close").click()
        page.wait_for_function("timers.size===0")
    print("Game, controls, pause, restart, record, timers OK", flush=True)


def run(pw, engine, base, args):
    options = {}
    if engine == "chromium" and os.getenv("CHROMIUM_EXECUTABLE"):
        options["executable_path"] = os.environ["CHROMIUM_EXECUTABLE"]
    browser = getattr(pw, engine).launch(**options)
    print(engine, browser.version, flush=True)
    page = browser.new_page(reduced_motion="reduce", has_touch=True, accept_downloads=False)
    page.set_default_timeout(12000)
    errors = []
    page.add_init_script("""
        addEventListener("pagereveal", event => {
          if (event.viewTransition && matchMedia("(prefers-reduced-motion: reduce)").matches)
            console.error("Page transition started with reduced motion enabled");
        });
    """)
    page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("response", lambda r: errors.append((r.status, r.url)) if r.status >= 400 else None)
    if args.scope != "interactions":
        shots = args.shots / engine if args.shots else None
        matrix(page, base, shots)
    if args.scope != "layout":
        navigation(page, base)
        comparison(page, base)
        game(page, base)
    browser.close()
    assert not errors, errors
    print(engine, "PASS", flush=True)


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument(
        "--browser", nargs="+", choices=["chromium", "firefox", "webkit"], default=["chromium"]
    )
    parser.add_argument("--scope", choices=["layout", "interactions", "all"], default="all")
    parser.add_argument("--shots", type=Path)
    args = parser.parse_args()
    with ThreadingHTTPServer(("127.0.0.1", 0), partial(Handler, directory=SITE)) as server:
        Thread(target=server.serve_forever, daemon=True).start()
        with sync_playwright() as pw:
            for engine in args.browser:
                run(pw, engine, f"http://127.0.0.1:{server.server_port}{PREFIX}", args)
        server.shutdown()
