#!/usr/bin/env python3
"""Full static content, canonical, and internal-navigation audit for Tolvix."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, unquote
from collections import Counter
import json, re, sys
from collections import defaultdict

ROOT = Path(__file__).resolve().parents[1]
BASE = "https://tolvix.in"
failures, warnings = [], []

class Page(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids, self.links = set(), []
        self.title_parts, self.h1_parts, self.main_parts = [], [], []
        self.in_title = self.in_h1 = False
        self.main_depth = 0
        self.skip_depth = 0
        self.canonical = None
        self.h2_count = 0
    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if a.get("id"): self.ids.add(a["id"])
        if tag == "a" and a.get("name"): self.ids.add(a["name"])
        if tag in ("a", "link") and a.get("href"): self.links.append(a["href"])
        if tag == "link" and "canonical" in a.get("rel", "").lower().split():
            self.canonical = a.get("href")
        if tag == "title": self.in_title = True
        if tag == "h1": self.in_h1 = True
        if tag == "h2" and self.main_depth: self.h2_count += 1
        if tag == "main": self.main_depth += 1
        if tag in ("script", "style", "noscript"): self.skip_depth += 1
    def handle_endtag(self, tag):
        if tag == "title": self.in_title = False
        if tag == "h1": self.in_h1 = False
        if tag == "main" and self.main_depth: self.main_depth -= 1
        if tag in ("script", "style", "noscript") and self.skip_depth: self.skip_depth -= 1
    def handle_data(self, data):
        if self.in_title: self.title_parts.append(data)
        if self.in_h1: self.h1_parts.append(data)
        if self.main_depth and not self.skip_depth: self.main_parts.append(data)

def fail(msg): failures.append(msg)
def words(text): return re.findall(r"[\w'-]+", text, re.UNICODE)

def parse(path):
    p = Page()
    p.feed(path.read_text(encoding="utf-8", errors="replace"))
    return p

def local_target(source, raw):
    u = urlsplit(raw)
    target_path = unquote(u.path)
    if not target_path: target_rel = source.relative_to(ROOT).as_posix()
    elif target_path.startswith("/"): target_rel = target_path.lstrip("/")
    else: target_rel = (source.parent / target_path).as_posix()
    target = ROOT / target_rel
    if target.is_dir():
        target = target / "index.html"
    return u, target

def main():
    tools = sorted((ROOT / "tools").rglob("*.html"))
    guides = sorted((ROOT / "guides").glob("*.html"))
    if len(tools) != 100: fail(f"expected 100 tool pages, found {len(tools)}")
    if len(guides) != 39: fail(f"expected 39 guides, found {len(guides)}")

    pages = {}
    for f in ROOT.rglob("*.html"):
        if ".git" not in f.parts and "node_modules" not in f.parts:
            try: pages[f.relative_to(ROOT).as_posix()] = parse(f)
            except Exception as e: fail(f"HTML parse failed for {f}: {e}")

    stats, short_tools = [], []
    paragraph_pages = defaultdict(list)
    for group, files in (("tool", tools), ("guide", guides)):
        for f in files:
            rel = f.relative_to(ROOT).as_posix()
            p = pages.get(rel) or parse(f)
            source_html = f.read_text(encoding="utf-8", errors="replace")
            count = len(words(" ".join(p.main_parts)))
            if group == "tool":
                main_html = re.search(r"<main\b[^>]*>([\s\S]*?)</main>", source_html, re.I)
                if main_html:
                    for raw_para in re.findall(r"<p\b[^>]*>([\s\S]*?)</p>", main_html.group(1), re.I):
                        para = re.sub(r"<[^>]+>", " ", raw_para)
                        para = re.sub(r"&(?:nbsp|amp|quot);|&#39;", " ", para, flags=re.I)
                        para = re.sub(r"\s+", " ", para).strip().lower()
                        if len(words(para)) >= 14 and not any(x in para for x in (
                            "educational estimate only", "check units and assumptions",
                            "browse the complete", "all tools", "privacy policy",
                            "processed in your browser", "not sent to a tolvix",
                            "files are processed", "free to use without registration",
                            "this tool is free to use", "educational estimate only",
                            "check units and assumptions", "read the privacy policy"
                        )):
                            paragraph_pages[para].append(rel)
            expected = BASE + "/" + rel
            title = "".join(p.title_parts).strip()
            h1 = "".join(p.h1_parts).strip()
            if not title: fail(f"{rel}: missing title")
            if not h1: fail(f"{rel}: missing H1")
            if not p.canonical: fail(f"{rel}: missing canonical")
            elif p.canonical.rstrip("/") != expected.rstrip("/"): fail(f"{rel}: canonical mismatch ({p.canonical})")
            if group == "guide" and count < 300:
                fail(f"{rel}: main content is only {count} words; inspect for thin content")
            if group == "tool" and count < 220:
                short_tools.append((rel, count))
            stats.append({"type": group, "path": rel, "main_words": count, "h2_count": p.h2_count,
                          "title_present": bool(title), "h1_present": bool(h1), "canonical": p.canonical})

    home = pages.get("index.html")
    if not home: fail("index.html missing or unreadable")
    else:
        home_paths = {urlsplit(h).path.lstrip("/") for h in home.links}
        expected_tools = {f.relative_to(ROOT).as_posix() for f in tools}
        expected_guides = {f.relative_to(ROOT).as_posix() for f in guides}
        missing_tools = sorted(expected_tools - home_paths)
        missing_guides = sorted(expected_guides - home_paths)
        if missing_tools: fail(f"homepage directory omits {len(missing_tools)} tool(s): {', '.join(missing_tools[:15])}")
        if missing_guides: fail(f"homepage directory omits {len(missing_guides)} guide(s): {', '.join(missing_guides[:15])}")

    checked = 0
    sources = [ROOT / "index.html", *tools, *guides]
    for source in sources:
        p = pages.get(source.relative_to(ROOT).as_posix())
        if not p: continue
        for raw in p.links:
            if not raw or raw.startswith(("mailto:", "tel:", "javascript:", "data:")): continue
            u, target = local_target(source, raw)
            if u.scheme or u.netloc: continue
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
        "Google Analytics 4 (measurement ID G-WH86KPZW58)",
        "not loaded unless a visitor selects", "not a certified advertising CMP",
        "Google AdSense and other display-advertising tags are not currently enabled",
        "Consent for visitors in the EEA, UK and Switzerland", "Google-certified CMP", "QR Code Generator",
    ]
    for phrase in required:
        if phrase.lower() not in privacy.lower(): fail(f"privacy policy missing disclosure: {phrase}")

    all_html = "\n".join(f.read_text(encoding="utf-8", errors="replace") for f in ROOT.rglob("*.html") if "node_modules" not in f.parts and ".git" not in f.parts)
    all_html_lower = all_html.lower()
    for outdated in ("page loads standard analytics", "loads its normal analytics script", "loads its normal analytics"):
        if outdated in all_html_lower:
            fail("Outdated analytics disclosure remains in HTML: " + outdated)
    ad_loader = bool(re.search(r"adsbygoogle\.js|pagead2\.googlesyndication\.com|googleads\.g\.doubleclick\.net|googlesyndication\.com/pagead", all_html, re.I))
    ads_txt = (ROOT / "ads.txt").read_text(encoding="utf-8", errors="replace").strip() if (ROOT / "ads.txt").exists() else ""
    if not re.search(r"^google\.com,\s*pub-\d+,\s*DIRECT,\s*[0-9a-f]{16}$", ads_txt, re.I|re.M):
        fail("ads.txt is missing a valid Google publisher record")
    headers = (ROOT / "_headers").read_text(encoding="utf-8", errors="replace") if (ROOT / "_headers").exists() else ""
    if ad_loader and not re.search(r"googlesyndication|doubleclick|googleadservices", headers, re.I):
        fail("ad loader exists but CSP does not allow required Google ad hosts")
    if not ad_loader: warnings.append("No AdSense ad-serving loader found; ads are not active. Keep that state until CMP/CSP are ready.")

    worker = (ROOT / "worker.js").read_text(encoding="utf-8", errors="replace") if (ROOT / "worker.js").exists() else ""
    consent = (ROOT / "assets/consent.js").read_text(encoding="utf-8", errors="replace") if (ROOT / "assets/consent.js").exists() else ""
    if "googletagmanager.com/gtag/js" not in worker or "consent.js" not in worker:
        fail("Worker does not remove the static GA loader and inject the consent controller")
    for marker in ("tolvix-analytics-consent-v1", "Allow analytics", "Reject analytics", "Privacy settings", "G-WH86KPZW58"):
        if marker not in consent: fail(f"analytics consent controller missing: {marker}")
    repeated = [{"paragraph": para, "pages": sorted(set(paths)), "page_count": len(set(paths))}
                for para, paths in paragraph_pages.items() if len(set(paths)) >= 3]
    repeated.sort(key=lambda item: (-item["page_count"], item["paragraph"]))
    warnings.extend([f"Repeated tool-page paragraph appears on {item['page_count']} pages: {item['paragraph'][:180]}"
                     for item in repeated[:30]])
    report = ROOT / "playwright-report"
    report.mkdir(exist_ok=True)
    (report / "content-quality-results.json").write_text(json.dumps({
        "tools": len(tools), "guides": len(guides), "pages": stats,
        "tool_pages_under_220_main_words_for_editorial_review": short_tools,
        "repeated_tool_page_paragraphs": repeated,
        "local_links_and_fragments_checked": checked, "failures": failures, "warnings": warnings,
    }, indent=2), encoding="utf-8")

    guide_counts = [x["main_words"] for x in stats if x["type"] == "guide"]
    tool_counts = [x["main_words"] for x in stats if x["type"] == "tool"]
    print(f"Inventory: {len(tools)} tools + {len(guides)} guides = {len(stats)} pages.")
    print(f"Guide main-content range: {min(guide_counts, default=0)}–{max(guide_counts, default=0)} words.")
    print(f"Tool main-content range: {min(tool_counts, default=0)}–{max(tool_counts, default=0)} words.")
    print(f"Tool pages below 220 main-content words (manual editorial review): {len(short_tools)}.")
    for path, count in short_tools: print(f"REVIEW: {path} — {count} main-content words")
    print(f"Repeated non-boilerplate paragraphs across 3+ tool pages: {len(repeated)}.")
    for item in repeated[:20]:
        print(f"REPEATED ({item['page_count']} pages): {item['paragraph'][:160]}")
    print(f"Homepage directory coverage: {len(tools)-len(missing_tools) if home else 0}/{len(tools)} tools; {len(guides)-len(missing_guides) if home else 0}/{len(guides)} guides.")
    print(f"Local links/fragments checked across homepage, tools and guides: {checked}.")
    print(f"AdSense loader detected: {ad_loader}; ads.txt publisher record: {'present' if ads_txt else 'missing'}.")
    for w in warnings: print("WARNING:", w)
    if failures:
        print(f"\nAUDIT FAILED ({len(failures)}):")
        for item in failures: print("-", item)
        return 1
    print("\nPASS: structural checks passed; use the short-page and repeated-paragraph reports for editorial review before resubmission.")
    return 0

if __name__ == "__main__": sys.exit(main())
