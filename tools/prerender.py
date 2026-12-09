"""Bake the script-generated sections into index.html so search engines and no-JS visitors get real HTML.

Run from the project root after changing the content arrays in script.js:
    pip install playwright && playwright install chromium
    python tools/prerender.py

It serves the folder locally, lets script.js render, copies the markup of each container into
index.html between <!--pre:ID--> markers, and leaves everything else alone. script.js replaces the
same markup again when the page loads, so nothing changes visually.
"""
import http.server, os, re, socketserver, threading
from pathlib import Path
from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
IDS = ["track", "svc", "pane", "stack", "steps", "kit", "log", "qa", "axis"]

class Quiet(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **k): super().__init__(*a, directory=str(ROOT), **k)
    def log_message(self, *a): pass

srv = socketserver.TCPServer(("127.0.0.1", 0), Quiet)
threading.Thread(target=srv.serve_forever, daemon=True).start()
port = srv.server_address[1]

with sync_playwright() as p:
    b = p.chromium.launch()
    q = b.new_page(viewport={"width": 1366, "height": 768}, reduced_motion="reduce")
    q.goto(f"http://127.0.0.1:{port}/index.html")
    q.wait_for_timeout(1500)
    got = {i: q.evaluate("id => document.getElementById(id).innerHTML", i) for i in IDS}
    b.close()
srv.shutdown()

html = (ROOT / "index.html").read_text(encoding="utf-8")
for i, inner in got.items():
    inner = re.sub(r'\s(?:style="[^"]*--pt:[^"]*")', "", inner)
    pat = re.compile(rf'(<(?P<tag>\w+)[^>]*\bid="{i}"[^>]*>)(?:<!--pre:{i}-->.*?<!--/pre:{i}-->)?(?=.*?</(?P=tag)>)', re.S)
    m = pat.search(html)
    if not m:
        raise SystemExit(f"container #{i} not found in index.html")
    # replace everything from the opening tag to the matching close we know: markers if present, else the empty element
    start = m.end(1)
    mk = re.compile(rf'<!--pre:{i}-->.*?<!--/pre:{i}-->', re.S)
    mm = mk.match(html, start)
    end = mm.end() if mm else start
    html = html[:start] + f"<!--pre:{i}-->{inner}<!--/pre:{i}-->" + html[end:]
(ROOT / "index.html").write_text(html, encoding="utf-8")
print("prerendered:", ", ".join(IDS))
