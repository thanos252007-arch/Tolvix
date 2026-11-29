#!/usr/bin/env python3
"""Static content, canonical, and internal-navigation audit for Tolvix."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, unquote
import re, sys

ROOT = Path(__file__).resolve().parents[1]
BASE = "https://tolvix.in"
failures, warnings = [], []

class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids, self.links = set(), []
        self.title_parts, self.h1_parts, self.article_parts = [], [], []
        self.in_title = self.in_h1 = False
        self.article_depth = 0
        self.canonical = None
        self.ad_scripts = []
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if a.get("id"): self.ids.add(a["id"])
        if tag == "a" and a.get("name"): self.ids.add(a["name"])
        if tag in ("a", "link") and a.get("href"): self.links.append(a["href"])
        if tag == "link" and "canonical" in a.get("rel", "").lower().split():
            self.canonical = a.get("href")
        if tag == "title": self.in_title = True
        if tag == "h1": self.in_h1 = True
        if tag == "article": self.article_depth += 1
        if tag == "script":
            src = a.get("src", "")
            if re.search(r"adsbygoogle|pagead2\.googlesyndication|googleads\.g\.doubleclick|googlesyndication\.com/pagead", src, re.I):
                self.ad_scripts.append(src)
    def handle_endtag(self, tag):
        if tag == "title": self.in_title = False
        if tag == "h1": self.in_h1 = False
        if tag == "article" and self.article_depth: self.article_depth -= 1
    def handle_data(self, data):
        if self.in_title: self.title_parts.append(data)
        if self.in_h1: self.h1_parts.append(data)
        if self.article_depth: self.article_parts.append(data)

def fail(msg): failures.append(msg)
def words(text): return re.findall(r"[\w'-]+", text, re.UNICODE)

def parse(path):
    p = Page()
    p.feed(path.read_text(encoding="utf-8", errors="replace"))
    return p

def main():
    guides = sorted((ROOT / "guides").glob("*.html"))
    if len(guides) != 39: fail(f"expected 39 guides, found {len(guides)}")
    pages = {}
    for f in ROOT.rglob("*.html"):
        if ".git" not in f.parts:
            try: pages[f.relative_to(ROOT).as_posix()] = parse(f)
            except Exception as e: fail(f"HTML parse failed for {f}: {e}")
    guide_stats = []
    for f in guides:
        rel = f.relative_to(ROOT).as_posix()
        p = pages.get(rel) or parse(f)
        count = len(words(" ".join(p.article_parts)))
        expected = BASE + "/" + rel
        if not "".join(p.title_parts).strip(): fail(f"{rel}: missing title")
        if len("".join(p.h1_parts).strip()) == 0: fail(f"{rel}: missing H1")
        if not p.canonical: fail(f"{rel}: missing canonical")
        elif p.canonical.rstrip("/") != expected.rstrip("/"): fail(f"{rel}: canonical mismatch ({p.canonical})")
        if count < 300: fail(f"{rel}: article text is only {count} words (minimum 300)")
        guide_stats.append((rel, count))
    home = pages.get("index.html")
    if not home: fail("index.html missing or unreadable")
    else:
        home_guide_paths = {urlsplit(h).path.lstrip("/") for h in home.links
                            if urlsplit(h).path.startswith("/guides/")}
        expected_paths = {f.relative_to(ROOT).as_posix() for f in guides}
        missing = sorted(expected_paths - home_guide_paths)
        if missing: fail(f"homepage guide directory omits {len(missing)} guide(s): {', '.join(missing)}")
    # Validate local links and same-page/cross-page fragments from homepage and all guides.
    checked = 0
    for source in [ROOT / "index.html", *guides]:
        p = pages.get(source.relative_to(ROOT).as_posix())
        if not p: continue
        for raw in p.links:
            if not raw or raw.startswith(("mailto:", "tel:", "javascript:", "data:")): continue
            u = urlsplit(raw)
            if u.scheme or u.netloc: continue
            target_path = unquote(u.path)
            if not target_path: target_rel = source.relative_to(ROOT).as_posix()
            elif target_path.startswith("/"): target_rel = target_path.lstrip("/")
            else: target_rel = (source.parent / target_path).as_posix()
            target = ROOT / target_rel
            if target.is_dir(): target = target / "index.html"; target_rel += "/index.html"
            checked += 1
            if not target.exists():
                fail(f"broken local link: {source.relative_to(ROOT)} -> {raw}")
                continue
            if u.fragment and target.suffix.lower() == ".html":
                tp = pages.get(target.relative_to(ROOT).as_posix())
                if tp is None:
                    try: tp = parse(target)
                    except Exception: tp = None
                if tp and unquote(u.fragment) not in tp.ids:
                    fail(f"broken fragment: {source.relative_to(ROOT)} -> {raw}")
    privacy_path = ROOT / "privacy.html"
    privacy = privacy_path.read_text(encoding="utf-8", errors="replace") if privacy_path.exists() else ""
    required = [
        "Google Analytics is active", "does not display a site-wide cookie banner",
        "Google AdSense and other display-advertising tags are not currently enabled",
        "Consent for visitors in the EEA, UK and Switzerland",
        "Google-certified CMP", "QR Code Generator",
    ]
    for phrase in required:
        if phrase.lower() not in privacy.lower(): fail(f"privacy policy missing disclosure: {phrase}")
    all_html = "\n".join(f.read_text(encoding="utf-8", errors="replace") for f in ROOT.rglob("*.html"))
    ad_loader = bool(re.search(r"adsbygoogle\.js|pagead2\.googlesyndication\.com|googleads\.g\.doubleclick\.net|googlesyndication\.com/pagead", all_html, re.I))
    ads_txt = (ROOT / "ads.txt").read_text(encoding="utf-8", errors="replace").strip() if (ROOT / "ads.txt").exists() else ""
    if not re.search(r"^google\.com,\s*pub-\d+,\s*DIRECT,\s*[0-9a-f]{16}$", ads_txt, re.I|re.M):
        fail("ads.txt is missing a valid Google publisher record")
    headers = (ROOT / "_headers").read_text(encoding="utf-8", errors="replace") if (ROOT / "_headers").exists() else ""
    if ad_loader and not re.search(r"googlesyndication|doubleclick|googleadservices", headers, re.I):
        fail("ad loader exists but CSP does not allow required Google ad hosts")
    if not ad_loader:
        warnings.append("No AdSense ad-serving loader found; ads are not active. Keep that state until a tested CMP and CSP update are ready.")
    print(f"Guide inventory: {len(guides)} pages; article text range: {min((n for _,n in guide_stats), default=0)}–{max((n for _,n in guide_stats), default=0)} words.")
    print(f"Homepage directory coverage: {len(guides)-len(missing) if home else 0}/{len(guides)} guides.")
    print(f"Local links/fragments checked: {checked}.")
    print(f"AdSense loader detected: {ad_loader}; ads.txt publisher record: {'present' if ads_txt else 'missing'}.")
    for w in warnings: print("WARNING:", w)
    if failures:
        print(f"\nAUDIT FAILED ({len(failures)}):")
        for item in failures: print("-", item)
        return 1
    print("\nPASS: guide structure, canonical URLs, homepage guide coverage, local links/fragments and policy disclosures passed static checks.")
    return 0

if __name__ == "__main__": sys.exit(main())
