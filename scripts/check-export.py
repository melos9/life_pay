"""Check internal navigation on the static pages visitors actually receive."""

import sys
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urljoin, urlsplit
from xml.etree import ElementTree


class Page(HTMLParser):
    def __init__(self, path):
        super().__init__()
        self.ids = set()
        self.links = []
        self.ad_units = 0
        self.feed(path.read_text(encoding="utf-8"))
        self.close()

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if attrs.get("id"):
            self.ids.add(attrs["id"])
        if tag == "a" and attrs.get("href"):
            self.links.append(attrs["href"])
        if tag == "ins" and "adsbygoogle" in attrs.get("class", "").split():
            self.ad_units += 1


out = Path("out")
locations = ElementTree.parse(out / "sitemap.xml").findall(".//{*}loc")
if not locations:
    sys.exit("Empty sitemap")
urls = [loc.text for loc in locations]
# The home URL may include a Pages project prefix.
root = min(urls, key=lambda u: len(urlsplit(u).path)).rstrip("/") + "/"
pages = {}
for url in urls:
    if not url.startswith(root):
        sys.exit(f"Unexpected sitemap URL outside {root}: {url}")
    route = url.removeprefix(root).rstrip("/")
    page = Page(out / (f"{route or 'index'}.html"))
    if page.ad_units > (1 if route.startswith("guide/") else 0):
        sys.exit(f"Unexpected ad placement: {url}")
    pages[urlsplit(url).path.rstrip("/")] = page

if any((out / f"{name}{suffix}").exists() for name in ("design-lab", "_design-lab") for suffix in ("", ".html")):
    sys.exit("Internal design prototype in public export")

for url in urls:
    for href in pages[urlsplit(url).path.rstrip("/")].links:
        target = urlsplit(urljoin(url, href))
        if target.netloc != urlsplit(root).netloc or target.scheme not in ("https", "http"):
            continue
        path = target.path.rstrip("/")
        if path not in pages:
            # Also allow direct links to public files, e.g. a downloadable worksheet.
            asset = urljoin(root, target.path)
            if not (asset.startswith(root) and (out / asset.removeprefix(root)).is_file()):
                sys.exit(f"Missing destination: {url} -> {href}")
        elif target.fragment and unquote(target.fragment) not in pages[path].ids:
            sys.exit(f"Missing anchor: {url} -> {href}")

print(f"Verified internal links, fragments and ad placement on {len(pages)} sitemap pages.")
