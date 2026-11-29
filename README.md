# Tolvix — Free Online Tools.

## Current traffic and discovery audit — 13 November 2026

- Current user-reported traffic baseline: approximately 50–60 daily views. This is not independently verified in GA4 during this audit.
- Sitemap source audit: 145 URLs total, including 100 tool pages and 39 guide pages; no duplicate URLs found.
- `robots.txt` allows crawling and references the canonical sitemap.
- Homepage source links to the full tool directory and the Physics category; its displayed inventory is 100 tools.
- Found that `llms.txt` omitted the 20 Physics calculator URLs and two recently added study guides. Updated it to include those pages so the machine-readable discovery file matches the current site inventory.
- This is a discovery-file completeness fix, not a guaranteed Google ranking or traffic fix. `llms.txt` is not a substitute for Google Search Console, a sitemap, crawlable internal links, or useful pages.
- No Search Console performance export or GA4 acquisition report was available during this audit, so the causes of the current traffic level cannot yet be attributed to impressions, rankings, click-through rate, or traffic sources.
- SEO change policy: avoid repeatedly editing titles, descriptions, canonical URLs, and page copy without query/page performance evidence. Prioritize technical defects and measured opportunities; compare performance over consistent date ranges.


Tolvix is a free online tools website built to make everyday text, calculation, developer and productivity tasks simple and accessible.

- **Live website:** https://tolvix.in/
- **GitHub repository:** https://github.com/thanos252007-arch/Tolvix
- **Hosting:** Cloudflare Workers
- **Budget approach:** ₹0 / free-tier services
- **Primary goal:** Build useful tools, grow genuine organic traffic, and prepare the site for responsible monetization.

> **Project log last updated:** 14 November 2026 (website integrity audit; no SEO metadata or canonical changes)
> This README is the project’s central progress log. Update it whenever a project change is made: code, tools, SEO, content, deployment, analytics, or monetization preparation.

---

## 1. Project journey

### Initial idea and setup

- Started with the idea of building a free online tools website that could eventually earn through advertising and other legitimate income streams.
- The earlier working project/brand name was **ToolNest**; the chosen brand was later changed to **Tolvix**.
- The project was developed as a lightweight static website using HTML, CSS and JavaScript.
- The site was connected to a GitHub repository and deployed using Cloudflare Workers.
- The project has been developed with a ₹0-budget approach, using a free subdomain rather than purchasing a domain.

### Website and tools

- Built a dark purple/blue visual design for the tools website.
- Added tool discovery through categories, navigation and search.
- The original core site contained 24 tools; Image to Base64 and 18 additional tools were subsequently added, bringing the homepage inventory to 43 tool cards.
- Tool categories include text utilities, calculators, developer utilities and productivity tools.
- The homepage links to the available tools.

### Analytics and search visibility

- Connected Google Analytics. **Existing Measurement ID must be preserved:** `G-WH86KPZW58`.
- Verified the Tolvix URL-prefix property in Google Search Console.
- Submitted the sitemap successfully.
- The sitemap was reported to contain 27 URLs.
- Updated `robots.txt` and `sitemap.xml` to use the Tolvix Cloudflare Workers hostname.
- Search Console URL indexing requests were submitted for the sitemap URLs. Sitemap acceptance does not mean every URL is indexed.
- Preserve the existing Google Search Console verification file: `google0f5ee12047ee1a4d.html`.
- The earlier ToolNest Search Console property should be retained; do not delete it.

---

## Premium visual refinement — 11 November 2026

- Refined the shared visual system to glossy obsidian black with champagne-blue accents and subtle champagne highlights.
- Updated homepage hero, search focus state, gradient primary actions, quick-link panel, category navigation, trust strip and tool cards with layered blue/champagne lighting.
- Improved tool-card icon badges, hover depth, borders and action contrast while preserving the uniform grid sizing and all 57 tool links.
- Applied matching champagne-blue accents to shared tool and guide surfaces, form focus states, input fields, result panels and content panels.
- Added a coordinated cool-blue and warm-champagne light theme so the existing theme toggle remains readable.
- Preserved page content, tool JavaScript, canonical URLs, GA4 Measurement ID, Search Console verification and sitemap.
- Final palette refinement: replaced the earlier gold-led accent with a balanced champagne-blue palette, added glossy layered highlights and matched the light theme. Source/CSS change only; verify the live Cloudflare deployment and inspect desktop/mobile rendering after deployment.

## 2. SEO work completed

### Phase 1 — Improve priority pages

The following five priority tool pages were selected for stronger, useful, search-focused content:

| Page | SEO/content work |
|---|---|
| [Word Counter](tools/word.html) | Improved page title and description, helpful introduction, explanation of results, how-to steps, example, FAQs and related links. |
| [JSON Formatter](tools/json.html) | Improved title and description, formatting/minifying/validation guidance, example, common errors, FAQs and related links. |
| [QR Code Generator](tools/qr.html) | Improved title, description, social metadata, structured data, instructions, use cases, FAQs and related links. The page discloses that QR input is sent to the third-party QR service at `api.qrserver.com`; users are warned not to enter confidential information. |
| [GST Calculator](tools/gst.html) | Added India-focused explanations, examples in rupees, formulas, FAQs, disclaimer and related links. |
| [EMI Calculator](tools/emi-calculator.html) | Added loan EMI guidance, how-to steps, example, formula, result explanations, FAQs and related links. |

The Word Counter, JSON Formatter, GST Calculator and EMI Calculator improvements were confirmed in the repository during the latest review. The QR page was also updated and committed.

### Phase 2 — SEO foundations

Work checked or completed:

- Added or reviewed descriptive page titles and meta descriptions on priority pages.
- Reviewed canonical URLs, Open Graph metadata and JSON-LD structured data for the Tolvix hostname.
- Added contextual internal links between related tools on the priority pages.
- Confirmed viewport metadata on the priority pages.
- Confirmed responsive CSS breakpoints in `assets/style.css` for narrower screens.
- Reviewed the homepage tool links and sitemap/robots configuration.

**Limitations:** A full Lighthouse/performance audit and complete device-by-device mobile test have not been confirmed. Do not interpret responsive CSS checks as a measured speed score.

### QR page commit

The QR Code Generator content/SEO update was committed to `main`:

- Commit: `bf2f150d05cb570fb1ecbff312a685b92d87405b`

---

## 3. Current AdSense readiness tracker

This is an internal preparation checklist, not a statement of Google's official minimum requirements.

| # | Requirement | Latest known condition | Status |
|---|---|---|---|
| 1 | Website live and accessible | User checked the live homepage and all four key information/legal pages and confirmed everything is working properly. | ✅ User-verified live pages |
| 2 | Useful original content | User confirmed the latest 10 expanded guides and 38 expanded tool pages work on the live site (5 November 2026). | ✅ User-verified live content |
| 3 | All tools working properly | User reports all 43 tools were tested on the live site and are working properly (5 November 2026). This is user-confirmed, not independently reproduced here. | ✅ User-confirmed 43/43 |
| 4 | About Us | User confirmed the revised About page is working on the live site (5 November 2026). | ✅ User-verified live |
| 5 | Contact Us | User confirmed the revised Contact page is working on the live site (5 November 2026). | ✅ User-verified live |
| 6 | Privacy Policy | User confirmed the revised Privacy Policy is working on the live site (5 November 2026); update again when AdSense and any consent platform are actually configured. | ✅ User-verified live; future ad update required |
| 7 | Terms of Use | Terms page checked on the live website by the user. | ✅ User-verified live |
| 8 | Navigation and internal links | Source spot-check of homepage, About, Contact, Privacy, Terms, one guide and two tool pages confirms all four legal/trust footer links, page titles and canonical tags. User reports the latest pages work live; exhaustive all-page crawl remains open. | 🟡 Template spot-check passed; full crawl pending |
| 9 | Mobile experience | User confirmed mobile/browser testing is working properly (5 November 2026); a dedicated keyboard-only and screen-reader audit remains. | 🟡 User-confirmed mobile checks; accessibility audit pending |
| 10 | Genuine traffic and analytics | A previous project check reported 10 Analytics users (5 India and 5 US). This is an earlier snapshot, not a live/current count and not necessarily organic traffic. | 🟡 Monitor |

### AdSense application plan

Target: **19 November 2026**, 14 days after the 5 November 2026 preparation challenge began, if the site is genuinely ready.

This is a project target, not a guaranteed deadline. Google does not publish a guaranteed minimum visitor count for AdSense approval. Traffic growth should continue alongside preparation; approval is decided by Google and is not guaranteed.

---

## 4. Phase 3 — Traffic growth (in progress)

Goal: work towards the first **1,000 genuine organic visitors**.

Planned work:

1. Publish genuinely useful, original articles that answer real search queries.
2. Add relevant internal links from articles to tools and between related tools.
3. Improve tool landing-page explanations, examples and FAQs where useful.
4. Share Tolvix in relevant communities without spam or fake traffic.
5. Track impressions, clicks and indexing in Google Search Console.
6. Track users and traffic sources in Google Analytics.
7. Focus on pages that earn real impressions and improve them based on evidence.

Milestones:

- [ ] First 100 genuine visitors
- [ ] First 500 genuine visitors
- [ ] First 1,000 genuine organic visitors
- [ ] Identify the five tools attracting the most organic traffic

---

## 5. Day 1 work log — 5 November 2026\n\nCompleted in GitHub on `main`:\n\n- Expanded the About page with the site's purpose, approach, improvement process and feedback route.\n- Clarified the Contact page and kept GitHub Issues as the published contact/support route. No email address was invented.\n- Reviewed and updated the Privacy Policy to describe local tool processing, the external QR provider, Analytics, hosting and the AI text utility accurately.\n- Created `terms.html` with terms covering acceptable use, tool accuracy, no professional advice, third-party services, availability, intellectual property and liability.\n- Added Terms of Use links to the homepage footer and the About, Contact, Privacy and Terms navigation/footer.\n- Added `/terms.html` to `sitemap.xml`.\n- Preserved Google Analytics Measurement ID `G-WH86KPZW58`.\n\n**Deployment update (user-confirmed, 5 November 2026):** the user confirmed that Cloudflare has deployed the latest GitHub changes. The deployment status is therefore marked as confirmed based on the user's dashboard check. The live homepage and individual pages still need a browser check from a normal network to verify that each route loads and displays correctly. A complete desktop/mobile and tool-functionality test is also still pending.\n\n## Day 2 work log — tool functionality smoke test and source audit

A code-level test was run against the current `assets/tools.js` from `main` using a simulated DOM. This exercises the shared tool dispatcher without claiming a real browser session.

**Completed checks:**
- Ran normal-input smoke tests for 22 shared tool handlers: Word Counter, Case Converter, Duplicate Remover, Extra Spaces, Find & Replace, Line Sorter, Text Reverser, Slug Generator, JSON Formatter, Discount Calculator, Percentage Calculator, Age Calculator, GST Calculator, BMI Calculator, URL Encoder, Base64 handler, CSV to JSON, JSON to CSV, EMI Calculator, Tip Calculator, Password Generator and Word Frequency.
- Confirmed expected sample outputs for most handlers, including word counts, text transformations, JSON formatting, GST, BMI, EMI, CSV conversion and word frequency.
- Reviewed the separate AI Detector & Humanizer inline script and its minimum-input, analyze, rewrite and clear handlers at source level.
- Reviewed the QR Generator input validation, image URL construction and download flow at source level.
- Confirmed that the shared tool pages load `/assets/tools.js` and use `data-run` handlers; AI Detector uses its own inline script.
- Identified that most standard tool pages do not provide a dedicated Reset/Clear button; AI Detector does.

**Important limitations and issues found:**
- This was a source/dispatcher smoke test, not a real browser automation run. The live Worker could not be fetched from the test environment, so actual deployed JavaScript console errors, browser rendering, QR third-party availability and QR image download were not independently verified.
- The browser-only Base64 and secure-password paths need a real-browser check because the isolated test runtime does not provide the same browser APIs.
- Input validation needs improvement: empty values can be treated as zero in some calculators (notably Discount and GST; also review Percentage and Tip). These should be fixed and retested before marking the full tool audit complete.
- QR generation depends on the external `api.qrserver.com` service. The request and download must be verified in a normal browser.
- AI Detector was source-reviewed, not functionally executed end-to-end.

**Day 2 update:** fixed input validation in Discount, Percentage, GST and Tip calculators. The updated shared script was fetched again from `main` and all four revised handlers were confirmed present. A deterministic JavaScript smoke test with a simulated DOM passed **17/17 cases**: valid calculations plus blank, negative, out-of-range, zero-denominator and fractional-person inputs. This verifies handler logic in an isolated runtime, not in a real browser. Attempts to open the four live Cloudflare tool URLs from the test environment were unsuccessful, so deployment and browser rendering remain unverified here. The user previously confirmed the site deployment; still perform a real-browser check of the four calculators.

### AI Detector & Humanizer review — 5 November 2026

Reviewed `tools/ai-detector.html` and its inline JavaScript on `main`.

- Confirmed the page enforces an 80-character minimum and 12,000-character maximum.
- Confirmed analysis checks sentence-length variation, vocabulary repetition and selected formulaic phrases; the displayed score is explicitly described as a heuristic style-signal score, **not** an AI probability or proof of authorship.
- Confirmed the clarity editor applies local phrase substitutions and whitespace cleanup; the page warns users to review edits for meaning.
- Confirmed results are inserted with `textContent`, and the page states that pasted text is processed locally rather than sent to an AI API. Google Analytics remains present for ordinary site usage measurement.
- Reviewed the Clear and Copy handlers. Clipboard copying depends on browser clipboard permissions/secure-context support.
- Found and fixed a text-integrity issue: the humanizer previously inserted a space after punctuation immediately followed by a letter, which could corrupt URLs and email addresses (for example, `example.com`). Removed that broad punctuation-spacing rule while retaining whitespace cleanup.
- Fix commit: `68b8d81964ab5489959c19119d70b7c2146448ca`.

**Testing status:** this is a source-level review and targeted code fix. The analysis/rewrite flows, clipboard behavior and URL preservation still require a real-browser test on the deployed Cloudflare page. The tool must not be marketed as a reliable AI detector or as a way to bypass AI detectors; its current heuristic score cannot establish authorship.

## Website navigation, performance and accessibility audit — 5 November 2026

A repository/source audit was performed against the current `main` branch. This is a static inspection of the HTML, CSS and JavaScript—not a live browser crawl.

### Navigation and internal links

- Checked the homepage's 24 tool-card destinations against the repository file tree: all 24 target HTML files exist.
- Checked the primary Home, About, Contact and Privacy navigation targets: corresponding files exist.
- Checked the internal related-tool links found on the expanded Word Counter, JSON Formatter, GST Calculator and EMI Calculator pages: their target tool files exist.
- **Issue found:** tool-page header/footer navigation is inconsistent with the legal-page navigation. Most tool pages omit a Terms of Use link in their header and footer, even though the homepage and legal pages link to Terms. This is a consistency gap, not a missing target page.
- **Issue found:** most of the 24 tool pages have no contextual related-tool links. Related links are currently concentrated on a small number of expanded pages.
- No missing homepage tool-card target or broken related-tool target was found in the files inspected. This does not prove every URL works on the deployed Worker.

### Performance and technical source checks

- Shared stylesheet: `assets/style.css` is approximately 4.8 KB.
- Shared tool logic: `assets/tools.js` is approximately 9.8 KB.
- Logo: `assets/tolvix-mark.svg` is approximately 1.2 KB.
- No large local raster-image library was found in the repository tree. The QR image is generated from the external QR service at runtime.
- Most standard tool pages load the shared `assets/tools.js`; AI Detector uses its own inline script.
- Google Analytics is loaded on the homepage and content/tool pages. It is an external script and may affect page loading; it is retained to preserve measurement ID `G-WH86KPZW58`.
- CSS includes responsive breakpoints at 800px and 560px, and visible keyboard focus styling for the homepage search input.
- The inspected source uses labels for form inputs on standard tools, and several pages use live status/result regions. A complete WCAG audit has not been performed.

### Not verified in this environment

- Live page load timings, Core Web Vitals or Lighthouse scores.
- Real browser console errors, network failures or missing deployed assets.
- Whether every navigation link works after Cloudflare deployment.
- Actual image transfer sizes after compression/response headers.
- Keyboard-only navigation and screen-reader behavior across all pages.
- Mobile rendering on physical devices.

These checks require a real browser session against the deployed Worker. Do not record them as passed based only on source inspection.

## Navigation fixes — 5 November 2026

Updated all 24 tool pages in `/tools/` on `main`.

- Added a consistent Terms of Use link to each tool page's header navigation and footer.
- Added contextual related-tool links to each tool page, using existing tool URLs.
- Kept existing tool functionality, page content, analytics ID and privacy links intact.
- Re-fetched a sample of updated pages (Age, AI Detector, Base64, BMI, Text Case Converter and CSV to JSON) and confirmed Terms links appear in both header and footer and each page includes its related-tools section.
- The edits are committed individually to `main`; Cloudflare deployment is not independently confirmed.

### Live browser / Lighthouse / mobile audit status

Attempted to open the deployed homepage and representative tool pages through the available web access, but the Cloudflare Worker returned an inaccessible/internal-error response to this environment. No browser automation, Lighthouse or PageSpeed tool is connected in this session. Therefore:

- Live HTTP status and every deployed internal link: **not verified**.
- Browser console and network errors: **not verified**.
- Lighthouse performance/accessibility/SEO scores and Core Web Vitals: **not measured**.
- Real mobile viewport/device behavior: **not tested**.

These are explicitly left open rather than marked as passed. After Cloudflare deploys the new commits, complete a browser-based crawl and Lighthouse run on desktop and mobile before treating this audit as finished.

## PageSpeed Insights results — 4 November 2026

The user shared Google PageSpeed Insights reports for the Tolvix homepage (`https://tolvix.thanos252007.workers.dev/`) captured on 4 November 2026 at 3:09:42 PM. These are Lighthouse lab results from the supplied screenshots.

| Metric | Mobile | Desktop |
|---|---:|---:|
| Performance | **97** | **100** |
| Accessibility | **100** | **100** |
| Best Practices | **100** | **100** |
| SEO | **100** | **100** |
| First Contentful Paint (FCP) | 0.8 s | 0.2 s |
| Largest Contentful Paint (LCP) | 0.8 s | 0.2 s |
| Total Blocking Time (TBT) | 90 ms | 20 ms |
| Cumulative Layout Shift (CLS) | 0 | 0 |
| Speed Index | 4.1 s | 0.3 s |

**Interpretation:**
- The supplied reports show excellent Lighthouse scores. Desktop scored 100 in all four categories; mobile scored 97 for Performance and 100 in the other three.
- The mobile Performance score is already strong. The Speed Index (4.1 s) is the most noticeable metric to investigate next; the report also flags render-blocking resources and reduced unused JavaScript (estimated savings shown by Lighthouse as approximately 150 ms and 74 KiB respectively in the mobile report).
- CLS is 0 in both reports, and lab LCP/FCP are very fast in these test runs.
- PageSpeed's “Discover what your real users are experiencing” section displays **No Data**. Therefore, these screenshots do **not** establish field Core Web Vitals or real-user experience. The timings above are Lighthouse lab measurements, not CrUX field data.
- The screenshots are for the homepage only. They do not certify every tool page, internal link, browser console, or device layout.

**Status:** PageSpeed/Lighthouse homepage audit is measured from user-supplied screenshots. On 4 November 2026, the user confirmed that live functionality testing, mobile/browser testing and performance review/improvements are all working properly. This is recorded as user-confirmed, not independently reproduced in this environment. No risky performance changes were made because the existing scores are already strong. A separate automated live internal-link crawl and field Core Web Vitals data remain unverified. Re-run PageSpeed after any material performance changes and collect field data as real-user traffic becomes available.

---

## Day 3 work log — content audit, guides and search visibility — 4 November 2026

### Repository content audit

Audited the repository tree and inspected all 24 tool-page HTML files for explanatory content, instructions, examples and FAQs.

- Repository contains **24 tool pages**, plus homepage, About, Contact, Privacy, Terms and a 404 page.
- Before today's additions, there were **0 standalone editorial guides** in a guides/articles directory.
- Five tool pages have more developed educational copy: Word Counter, JSON Formatter, QR Code Generator, GST Calculator and EMI Calculator. They contain roughly 447–523 visible words each, with how-to guidance, examples and FAQs.
- The remaining 19 tool pages are comparatively brief (the sampled pages generally contain about 110–158 visible words) and mostly have a short “How to use” section and related links, but no dedicated FAQ/example section.
- Improvement opportunity: expand those 19 pages selectively with unique use cases, worked examples, limitations/privacy details and relevant FAQs. Do not add filler or duplicate copy merely to increase word count.

### Two original guides published

Created and committed:
1. `guides/format-json-online.html` — beginner guide to formatting, minifying and validating JSON, with before/after examples, common syntax errors, FAQs and links to JSON/CSV tools.
2. `guides/calculate-gst-india.html` — India-focused GST arithmetic guide with inclusive/exclusive formulas, worked rupee examples, CGST/SGST/IGST context, FAQs, appropriate tax-advice caveats and links to Tolvix calculators.

Both pages include unique titles/descriptions, canonical URLs, Open Graph metadata, Article structured data, responsive shared stylesheet, existing Google Analytics ID and internal navigation. Both were added to the homepage guide section and sitemap.

Commits:
- JSON guide: `b64db22c8a5fa719d20fbe6a97cdf2ae95a9a924`
- GST guide: `667a7b9dca5dd3153ba43b5e59a1e972a71e5dfa`
- Sitemap and homepage guide links were updated after the article commits.

### Google Search Console and Analytics access status

- Repository review confirms the sitemap contains the existing site URLs; the two new guide URLs have now been added.
- A public search query for the Tolvix hostname did not return results in the search engine used for this check. This is **not** a definitive indexing test; search operators can omit pages.
- Google Search Console's private indexing, impressions, clicks and performance reports could not be read from the available connected tools in this session.
- Google Analytics property reports, current users, page views, top pages and acquisition sources could not be read from the available connected tools in this session.
- Therefore no current traffic baseline or top-performing-page ranking is claimed. Do not invent traffic numbers. The next reliable step is to connect an authorized Search Console/Analytics reporting integration or inspect the account reports directly.

### Day 3 status

- [x] Audit repository page inventory and content depth across all 24 tool pages.
- [x] Identify five expanded educational tool pages and 19 comparatively brief pages.
- [x] Publish two original SEO-oriented guides.
- [x] Add guide links to homepage.
- [x] Add both guide URLs to sitemap.
- [ ] Confirm Cloudflare deployment of the new guide commits.
- [ ] Verify both guide URLs in a real browser after deployment.
- [ ] Inspect Search Console indexing, impressions and clicks.
- [ ] Inspect Analytics traffic, top pages, acquisition sources and establish a measured baseline.


### Additional tool added — 4 November 2026

- Added `tools/image-to-base64.html`, a browser-based Image to Base64 converter.
- Supports image files up to 5 MB, generates a Base64 data URL, and provides copy and text-download actions.
- Uses the browser FileReader API; selected image contents are not uploaded to a Tolvix or third-party conversion endpoint. Google Analytics remains active for site measurement.
- Includes input validation, accessible status feedback, usage instructions, privacy/size-limit notes, FAQs, related-tool links, canonical metadata and WebApplication structured data.
- Added the tool to the homepage (now 25 tools) and to `sitemap.xml`.
- GitHub page commit: `bd1e1661b14ec202ead6f6c89d1545b3f78c79fb`.
- Live Cloudflare deployment and real-browser behavior still need confirmation; source changes alone do not prove deployment.


### 18 additional tools added — 4 November 2026

Added 18 new tool pages and one shared browser-processing script:

- **Image tools (6):** Image Compressor, Universal Image Converter, Image Cropper, Image Resizer, JPG to PNG, PNG to JPG.
- **PDF tools (8):** Merge PDF, Split PDF, PDF to Image, Image to PDF, PDF Watermark, PDF Page Numbering, PDF Metadata Editor, Add Text to PDF.
- **Developer / number tools (4):** HTML Minifier, CSS Minifier, JavaScript Minifier, Binary / Decimal / Hex Converter.
- Shared implementation: `assets/advanced-tools.js`; PDF operations use pdf-lib from jsDelivr and PDF rendering uses PDF.js from cdnjs. Final shared-processing hardening commit: `d302ba264af1d65a5feded0b5e417d613deaf894`.
- Added all 18 cards to the homepage and all 18 URLs to `sitemap.xml`; homepage tool count is now 43.
- Image processing is local in the browser. PDF document processing is local after the PDF libraries load. Large images are limited to 25 MB in the shared image workflow.
- CSS and HTML minifiers use conservative whitespace reduction; HTML raw-text blocks (script, style, pre and textarea) are preserved. JavaScript minification uses Terser in the browser. Review all minified output before production use.
- **Validation status:** GitHub source files were committed. Full real-browser functional testing, PDF edge-case testing, CDN availability checks and Cloudflare live deployment confirmation remain pending. Additional source safeguards were added on 4 November: PDF.js worker URL is explicitly configured; PDF inputs are capped at 50 MB and PDF-to-image at 100 pages; image outputs are capped at 25 megapixels and JPEG conversions use a white background unless a PNG-to-JPG background is selected. HTML minification now preserves script/style/pre/textarea contents. Do not treat these as fully browser-verified until tested on the live site.

## 6. Next actions

- [x] Confirm latest GitHub changes deployed on Cloudflare Workers (user confirmed on 5 November 2026).
- [x] Review and expand About, Contact and Privacy Policy; user confirmed the revised live pages work on 5 November.
- [x] Create Terms of Use page and add links in homepage/footer/navigation; user confirmed the pages work live.
- [x] Complete the latest content audit: 10 standalone guides reviewed and expanded; 38 of 43 tool pages received task-specific educational content on 5 November. The earlier 24-page audit remains as historical context.
- [x] Add calculator validation for empty/invalid values (Discount, GST, Percentage and Tip); source re-fetched and changes confirmed.
- [x] User confirmed live calculator functionality is working properly (4 November 2026); not independently reproduced in this environment.
- [x] User confirmed live functionality testing of the tools is working properly (4 November 2026); retain the code-level test record above as separate evidence.
- [x] User confirmed live tool functionality is working properly, including the website's tools (4 November 2026); QR third-party request/download not independently inspected here.
- [x] User confirmed live functionality testing is working properly (4 November 2026); AI Detector browser behavior not independently inspected here.
- [x] User confirmed mobile/browser testing is working properly (4 November 2026); not independently reproduced on a physical device here.
- [x] Add consistent Terms of Use navigation/footer links to all 24 tool pages.
- [x] Add relevant contextual related-tool links to all 24 tool pages.
- [ ] Run an automated live crawl of every internal link after deployment (user reports the site is working; automated exhaustive crawl remains unverified).
- [ ] Review Google Analytics traffic sources and current user counts (account report access not available in this session).
- [ ] Review Google Search Console indexing, impressions and clicks (account report access not available in this session).
- [x] Run PageSpeed Insights for the homepage on mobile and desktop; record Lighthouse lab scores and timings above.\n- [ ] Re-run PageSpeed on representative tool pages and inspect field Core Web Vitals when real-user data becomes available.\n- [x] User confirms mobile/browser checks are working properly (4 November 2026); detailed console/network log was not independently captured in this environment.\n- [ ] Complete a dedicated keyboard-only and screen-reader accessibility audit (not explicitly confirmed yet).\n- [x] User confirmed the latest expanded guides, tool-page content and About/Contact/Privacy pages work live (5 November 2026).
- [x] User confirmed all 43 tools, including image and PDF tools, work on the live site (5 November 2026); detailed edge-case and console/network logs were not independently captured.\n- [ ] Complete the final AdSense readiness review before applying.

---

## 7. Important project details to preserve

- Keep the brand name **Tolvix** consistently across the site.
- Keep the current Cloudflare Workers hostname unless a deliberate migration is planned.
- Preserve Google Analytics ID `G-WH86KPZW58`.
- Preserve Search Console verification file `google0f5ee12047ee1a4d.html`.
- Preserve working tool functionality when improving design or SEO.
- Keep the project within the ₹0 budget wherever practical.
- Do not remove the older ToolNest Search Console property.
- Do not use fake traffic, spam backlinks, copied articles or misleading claims.
- Do not claim a page is indexed, deployed, tested or AdSense-approved without checking.


## Day 1 content quality review — 5 November 2026

Completed on GitHub `main`:

- Reviewed all 10 standalone SEO guides. Added topic-specific explanations, worked comparisons, practical checklists, troubleshooting advice and limitations. The updated guide pages now contain approximately 399–870 visible words each, depending on topic; this is a content-depth check, not a search-ranking guarantee.
- Expanded 38 of the 43 tool pages with original, task-specific guidance. Topics include formulas and interpretation for calculators; safe handling and review steps for text and developer utilities; format and quality decisions for image tools; and page-order, metadata, watermark, annotation and verification guidance for PDF tools. Five already-developed pages (Word Counter, JSON Formatter, GST Calculator, QR Code Generator and Image to Base64) were retained without adding filler.
- Rewrote the About page to explain the tool categories, design/review approach, editorial scope and corrections route.
- Rewrote the Contact page to explain how to report bugs, what information to include, that GitHub Issues are public, and not to post confidential information. No fake email address was added.
- Expanded the Privacy Policy to describe hosting request data, Google Analytics, the QR Code Generator's external API, browser processing libraries and how future advertising cookies/partners may work. The advertising wording is conditional because AdSense is not yet enabled. When ads are actually activated, update this policy to match the exact ad products, consent controls and regional requirements in use.
- Preserved tool markup, JavaScript handlers, routes, canonical URLs, analytics ID and sitemap paths; these were content-only edits.

### Source validation and limits

- Re-fetched the edited guide, information and tool files from `main` and checked that the added sections and headings are present.
- Sampled visible word counts after edits. Most expanded short tool pages now have roughly 210–330 visible words; the longer core tools remain more detailed. Word count alone does not establish content quality or AdSense eligibility.
- No tool logic or upload behavior was changed in this pass.
- **Pending:** Cloudflare deployment and live browser review of the updated content, privacy wording and page layout. The user's earlier confirmation that all 43 tools work remains a user-confirmed functionality test; this content pass has not been independently tested in a live browser.


## Day 2 AdSense policy and traffic-safety review — 5 November 2026

Reviewed current Google AdSense policy guidance and spot-checked the live-site source templates:

- Checked the homepage, About, Contact, Privacy, Terms, one SEO guide, Word Counter and Image Compressor page. All eight source files contain a footer with About, Contact, Privacy and Terms links, a page title and a canonical link. This is a representative template spot-check, not an exhaustive crawl of every URL.
- The user confirmed the latest legal/trust pages and all 43 tools are working on the live site. Record this as user-confirmed, not as an independent browser test.
- No AdSense ad code or ad placements have been added. Do not add ads until the account is approved and placement can be designed safely.
- Placement guardrails for launch: ads must be clearly distinguishable from Tolvix tool controls, menus, upload/download buttons and results; never place ads where a tap could be mistaken for a tool action; do not use arrows or copy that encourages ad clicks; keep publisher content greater than advertising/promotional material; avoid disruptive pop-ups, forced redirects or automatic downloads.
- Traffic guardrails: never click Tolvix's own ads, ask friends to click, buy paid-to-click traffic, use bots, click exchanges or incentivised visits. Monitor unusual traffic/click patterns in AdSense after approval and follow Google's invalid-traffic guidance.
- Consent readiness: the earlier GA4 country snapshot included Sweden. Before serving personalized ads to visitors in the EEA, UK or Switzerland, choose and correctly configure a Google-certified CMP integrated with the IAB TCF. Google also requires legally valid consent for cookies/local storage where applicable and for ad-personalisation data use. Do not install an unnecessary banner now; configure and test the CMP before ads are served to those regions.
- The Privacy Policy currently says AdSense is not enabled. When an AdSense account and consent setup are actually configured, update the policy to name the real services, cookies/data uses, vendor information and user choices.

Official guidance reviewed: Google AdSense Program policies, invalid-traffic guidance, Google publisher CMP requirements for EEA/UK/Switzerland, and Google's site-readiness/UX guidance. See the official policy links in the project notes before launch.

### Next action

Use Google Search Console Performance (Search results, last 28 days) and Indexing → Pages to establish the genuine organic-search baseline and identify any indexing problems. This requires the user's Search Console report/screenshots; no private Search Console account data was available through the connected tools during this review.

## 8. README maintenance rule

**Update this README after every meaningful Tolvix change.**

For each update:
1. Add the change under the relevant phase or project-history section.
2. Update the AdSense checklist if a requirement changes status.
3. Update the next-actions list when tasks are completed or new tasks appear.
4. Record important deployment or Git commit details when verified.
5. Include the date of the update.
6. Keep previous milestones as history rather than silently deleting them.

---

*This document records the project information and progress confirmed in the project conversation up to 5 November 2026. Items explicitly marked “verify” or “not verified” must be checked before being treated as complete.*


### New image/PDF error fixes — 4 November 2026

The user reported two reproducible problem categories in the new tools: image tools displayed **“Invalid image”**, and PDF tools displayed a **library error**.

- Updated the shared image loader to return a more useful decoding error, revoke temporary object URLs on both success and failure, and verify that the browser decoded non-zero image dimensions.
- Image tools and Image to PDF now accept common image MIME types or known image file extensions (PNG, JPG/JPEG, WebP, GIF, BMP and SVG). Unsupported formats such as HEIC/HEIF receive a clear browser-compatibility message rather than the generic “Invalid image” message.
- Added automatic PDF library fallback: if pdf-lib is unavailable from jsDelivr, the script tries the same pinned version from unpkg. PDF.js page rendering similarly has a fallback CDN and matching worker URL.
- PDF tools now check/load the required library before processing; metadata loading also goes through the shared loader.
- Shared JavaScript was re-fetched from `main` after the change and passed a JavaScript syntax parse check.
- Fix commit: `9f9e17eb3ea71c0fb40ae283b34274fab4187d33`.

**Important testing status:** this is a source-level resilience fix. It does not prove either CDN is reachable on the user's device or that the new tools work end-to-end in the live browser. After Cloudflare deploys the commit, retest one standard JPG/PNG image and one small PDF. If the PDF library still fails, inspect the browser console/network request for both CDN hosts; if an image still fails, test a standard JPG or PNG rather than HEIC/HEIF.


### JPG decoding follow-up — 4 November 2026

The user confirmed the failing upload is a JPG, so the earlier possibility of an unsupported HEIC/HEIF file did not explain this case.

- Updated the shared image loader to retry decoding through a FileReader data URL if the browser fails to decode the object URL.
- Added a more actionable error message asking the user to re-save the JPG as a fresh JPG/PNG if both decode paths fail.
- Shared JavaScript syntax check passed after the change.
- Commit: `4537c5c46d43d0bd550a495a9637beb84183c779`.

**Status:** source-level fallback added; live browser result still pending. If a standard JPG continues to fail, capture its file extension, file size and browser console error to determine whether the file itself or the browser environment is responsible.


## Unslop-inspired UI redesign — 4 November 2026

The shared Tolvix interface was redesigned using the audit and design principles from [unslop by Damir Sokolovsky](https://github.com/heydamir/unslop), licensed under CC BY 4.0. Attribution is retained here and in the shared stylesheet.

### Direction
- **Product:** Free browser-based tools for everyday text, image, PDF, calculation and developer tasks.
- **Character:** Precise, practical, calm.
- **World:** A digital workbench — quiet ink, paper-like surfaces and clear tool labels.
- **Moments:** A functional quick-access panel linking to four real Tolvix tools; the tool directory remains the main catalogue.
- **Signature:** A small cobalt index marker used to orient users through tool categories.

### Changes committed
- Replaced the purple/blue gradient and glow-heavy global styling with a light ink-and-paper neutral system and one cobalt accent.
- Reworked the homepage hero into an asymmetric layout with clear actions, tool search and real quick links to Word Counter, Image Compressor, Merge PDF and JSON Formatter.
- Simplified navigation and added direct anchors to the tool directory and guides.
- Updated shared styling for all tool pages and guides: typography, spacing, surfaces, inputs, buttons, results, focus states, responsive layouts and reduced-motion preferences.
- Flattened the existing Tolvix mark to one solid brand color while preserving its shape.
- Kept all existing tool cards, page content, analytics, metadata, URLs and core functionality unchanged.

### Source verification
- Confirmed homepage still lists all 43 tools.
- Confirmed all four quick links point to existing tool routes.
- Confirmed search input and Tools/Guides anchors remain present.
- Confirmed the shared stylesheet uses the new neutral palette, has responsive breakpoints and visible keyboard focus styles, and no longer uses hue gradients or radial color washes.
- Confirmed the logo SVG no longer contains gradient definitions.

**Status:** GitHub source updates are committed. Live Cloudflare rendering, real-device visual checks and a fresh PageSpeed run are still pending; no live-browser test is claimed here.

### Attribution
UI audit and design guidance adapted from [unslop](https://github.com/heydamir/unslop) by Damir Sokolovsky, licensed under [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/).


### Glossy black theme — 4 November 2026

- Updated the shared site palette to a deep black/charcoal background with white primary text and readable grey secondary text.
- Added subtle neutral surface sheen and restrained inset highlights to panels/cards, plus dark inputs and raised surfaces.
- Retained the cobalt-blue accent for links, focus indicators and primary actions.
- Preserved responsive breakpoints, reduced-motion support, tool markup and existing functionality.
- Source commit: `155dbf817d8c3f9cd6b09c7b07c02970e8e8e955`.
- Source checks: dark color scheme, black backgrounds, white primary text, dark cards/inputs, blue accent, responsive and focus styles present.
- **Live deployment and browser appearance still need confirmation after Cloudflare deploys.**


## Homepage visual enhancement — 4 November 2026

- Refined the Tolvix homepage into a more polished dark SaaS-style directory while retaining the glossy black background, white text and cobalt-blue accent.
- Added a compact highlights strip for the 43-tool catalogue, ₹0 access, no-account use and browser-based processing wording (with a qualification that processing varies by tool).
- Added category jump links for Text, Calculators, Developer, Images, PDF and Code/Numbers.
- Improved directory search guidance and added an accessible no-results message when a search has no matches.
- Added restrained hover lift, border highlights, subtle surface sheen, improved preview rows and responsive spacing. Reduced-motion preferences remain respected.
- Preserved all existing tool routes/cards, guides, Analytics ID, Search Console verification, SEO metadata and existing search behavior.
- Source changes committed to `main`; live Cloudflare deployment, real-browser checks and fresh PageSpeed scores remain to be confirmed after deployment.

- Wording check: the homepage highlight says “Local processing on supported tools” rather than implying every tool is fully local; the QR generator and CDN-loaded libraries retain their specific privacy disclosures.


## Ten SEO guides and tool audit — 4 November 2026

Eight new practical guides were added, bringing the editorial library to 10: image compression, image resizing, JPG vs PNG vs WebP, PDF merging, PDF splitting, PDF-to-image conversion, image-to-PDF conversion and PDF page numbering. The original JSON formatting and GST guides remain. All ten guides are linked from the homepage and listed in sitemap.xml.

### Source audit
- 43 tool HTML pages found in the repository.
- All 43 homepage tool links resolve to files present in the repository.
- All 43 tool URLs appear in sitemap.xml.
- All 10 guide pages appear in both the homepage guide section and sitemap.xml.
- Both shared JavaScript files (assets/tools.js and assets/advanced-tools.js) passed JavaScript syntax compilation.
- Shared CSS was extended to align tool panels, file pickers, disabled states, code blocks, related links and mobile panel spacing with the glossy black/white/blue theme.

### Remaining verification
This is a source-level audit, not a complete live-browser test. Real interactions, file uploads/downloads, PDF/CDN loading, console/network errors, mobile behavior and Cloudflare deployment after these commits still need live verification. Re-test the previously reported JPG decode and PDF library loading issues before marking them fixed. Search Console indexing and GA4 metrics still require the user's Google dashboards.


### Premium interface refinement — 5 November 2026

- Added a restrained ambient blue highlight over the glossy black background while preserving white primary text, readable grey secondary text and the cobalt accent.
- Refined the sticky translucent header, brand mark, navigation underline, hero hierarchy, search focus treatment, quick-link panel, category chips and tool-card depth.
- Improved keyboard focus visibility and input focus feedback; kept reduced-motion preferences respected.
- Refined responsive spacing and card layouts for smaller screens.
- No tool HTML, tool JavaScript, routes, analytics, Search Console verification, sitemap or SEO content was changed in this visual-only pass.
- CSS commit: `91af2631f99eb480847672b19926973471259dad`.

**Status:** GitHub source update is committed. Wait for Cloudflare deployment, then inspect the homepage and a few tool pages on desktop and mobile. This is not yet a live-browser visual verification.


### Signature visual detail pass — 5 November 2026

- Added a very subtle editorial grid texture behind the dark interface and a restrained cobalt hairline beneath the header.
- Refined hero typography with a soft blue-white text treatment, stronger hierarchy and responsive sizing.
- Polished quick-link arrow controls, card focus states, section heading accent and small interaction transitions.
- Kept the visual language restrained: no heavy neon glow, no added imagery, no new dependencies and no changes to tool logic or page content.
- Respects reduced-motion preferences and retains mobile breakpoints.
- CSS commit: `89b697264a7563f415d741b78ebf85c9d1853b82`.

**Status:** Source committed. Verify the Cloudflare deployment and inspect the homepage on mobile and desktop before considering this pass complete.


### Ultra-premium tool card redesign — 5 November 2026

- Refined all homepage tool cards with a consistent icon tile, stronger title hierarchy, more readable descriptions and clearer “Open tool” actions.
- Added subtle layered charcoal surfaces, a restrained cobalt top highlight, soft geometric detail and a more deliberate hover/focus treatment.
- Added category-aware typographic symbols for text, calculators, images, PDFs, QR and developer utilities without introducing icon fonts, external assets or JavaScript.
- Improved card spacing and mobile sizing; keyboard focus and reduced-motion preferences remain supported.
- Preserved all 43 tool links, tool behavior, homepage search, SEO content, analytics and existing branding.
- CSS commit: `39e45ba5fd9d80e46e6b797ebe716a8409363f74`.

**Status:** GitHub source update committed. This is a CSS-only source change; wait for Cloudflare deployment and inspect the homepage at desktop and mobile widths before treating the live appearance as verified.


### Product-grade tool workspace refinement — 5 November 2026

- Extended the premium visual system from the homepage directory into shared tool pages.
- Refined tool-page headings and category labels, with a restrained separator and clearer type hierarchy.
- Improved shared tool panels, input/select/textarea states, file-picker buttons, action controls and result surfaces.
- Styled related-tool links as compact navigational chips to make the next useful action easier to find.
- Added mobile-specific control spacing and preserved keyboard focus and reduced-motion behavior.
- No tool HTML, processing JavaScript, routes, analytics, SEO metadata or file-processing behavior was changed.
- CSS commit: `2ea11001b48aefa9b5c2fdf1745f75108887f8b1`.

**Status:** Source change committed to `main`. It requires Cloudflare deployment and visual checks across representative text, calculator, image and PDF tool pages; live appearance and tool behavior are not claimed as independently tested.


### Homepage tool categories reorganized — 5 November 2026

- Reorganized all 43 homepage tool cards into six clearer categories: Text Tools (10), Calculators (7), Developer & Data Tools (9), Image Tools (7), PDF Tools (8), and Everyday & Security Tools (2).
- Moved QR Code Generator and Password Generator into Everyday & Security; moved Word Frequency Counter and AI Detector & Humanizer into Text; grouped EMI and Tip calculators with the other calculators; moved Image to Base64 into Image Tools.
- Updated the category jump navigation and category descriptions to match the new structure.
- Preserved all 43 tool routes, card content, homepage search behavior, analytics, SEO metadata and sitemap.
- Source validation confirmed exactly 43 cards, all 43 unique routes assigned once, and all assigned routes already represented by existing homepage cards.
- Homepage commit: `b07e353608f38ba6df9661d1590465be126acddf`.
- Live Cloudflare deployment and visual/mobile checks still require confirmation after deployment.


### User-confirmed live tool testing — 5 November 2026

- The user reports that all Tolvix tools are working properly on the live website after the recent tool-page and homepage category updates.
- Record this as user-confirmed live functionality testing; it was not independently reproduced in this environment.
- The homepage currently contains 43 tool cards arranged into six categories. The source audit confirmed all 43 routes are present and assigned once.
- Next quality step: continue monitoring user feedback and fix any newly reported edge cases; then focus on Search Console indexing/search performance and GA4 traffic measurement.

## Brand update — 5 November 2026

- Replaced the previous Tolvix symbol in `assets/tolvix-mark.svg` with the new black-and-white circular bird mark supplied and approved by the project owner.
- Kept the existing asset path, so the homepage header continues to load the updated logo without changing navigation, layout, analytics, SEO metadata, or tool functionality.
- The logo is a lightweight SVG vector asset and scales cleanly across screen sizes.


## SEO expansion — 6 November 2026

- Audited and refreshed unique search-focused HTML titles, meta descriptions and Open Graph title/description text across all 43 tool pages.
- Added contextual related-guide links to all 43 tool pages while preserving their existing canonical URLs, tool interfaces, processing scripts, Google Analytics Measurement ID `G-WH86KPZW58`, and existing verification assets.
- Retained the original 10 SEO guides and created 20 additional topic-specific guides, bringing the guide library to 30 pages.
- Added the 20 new guide URLs to `sitemap.xml` and linked all 30 guides from the homepage in topic groups.
- New guide topics cover essay word counts, CSS/HTML/JavaScript minification, CSV/JSON conversion, discounts, duplicate lines, loan EMI, image cropping/resizing and PNG/JPG conversion, Base64 image data URLs, number bases, password practices, PDF text/metadata/watermarks, percentages, QR testing and find-and-replace workflows.
- The new guides include unique titles and descriptions, canonical URLs, Article structured data, GA4 tracking, practical workflows, limitations and related-tool links.
- Source-level checks are required before deployment; this change does not guarantee indexing, rankings or traffic. Search Console should be used to monitor discovery and indexing after the updated site is deployed.


### SEO source QA — 6 November 2026

- Verified the repository contains exactly 43 tool HTML pages and 30 guide HTML pages.
- Checked all 43 tool pages for a descriptive title, meta description, original canonical URL, preserved GA4 Measurement ID and a related-guide section.
- Checked contextual guide links across all 43 tool pages against the 30-page guide inventory; no missing guide targets were found.
- Checked all 20 newly created guides for title, meta description, canonical URL, GA4 tracking, Article structured data and FAQ content.
- Verified the homepage lists 30 guides and the XML sitemap contains 78 unique URLs (43 tools, 30 guides, homepage and existing trust pages).
- These are repository/source checks only. Live Cloudflare deployment, browser rendering, tool operation and Search Console indexing still need post-deployment confirmation.


### Tool card and directory quality pass — 6 November 2026

- Refined the homepage tool directory for faster scanning: clearer category headings, more consistent card spacing and stronger title/description hierarchy.
- Upgraded the 43 tool cards with more legible icon tiles, calmer layered surfaces, a consistent full-width Open tool action and a clearer hover/focus state.
- Improved mobile card density and touch-target sizing while preserving the existing one-column narrow-phone layout, keyboard focus and reduced-motion support.
- CSS-only change: no tool routes, HTML, processing logic, analytics, metadata, sitemap or guide content was changed.
- Source update committed to main; Cloudflare deployment and live desktop/mobile visual checks remain to be confirmed.




### Homepage quality and accessibility pass — 7 November 2026

- Added a keyboard-accessible “Skip to content” link on the homepage and named the primary navigation landmark.
- Made the site header sticky so visitors can reach the main navigation while browsing long tool and guide directories; adjusted anchor scroll offsets to account for the header.
- Added a concise homepage FAQ covering pricing, account requirements, browser processing and mobile compatibility. Privacy wording distinguishes browser-local processing from features that may rely on third-party services or libraries.
- Styled the FAQ with native, keyboard-operable disclosure elements and consistent dark-theme focus and spacing.
- Preserved all 43 tool cards, 30 guide links, tool routes, tool-processing scripts, GA4 Measurement ID, Search Console verification, canonical URLs and sitemap.
- Source commits: homepage `b0b818703401732a8f42d441794898fdcfd547ee`; shared CSS `0ea01b887d466ade834632377a2dd76187c3ea79`.
- **Verification status:** GitHub source updates are committed. Cloudflare deployment, live desktop/mobile rendering, keyboard testing and a fresh PageSpeed run are not independently confirmed. The FAQ uses native HTML `details/summary` controls; test open/close behavior on mobile after deployment.


### Product quality upgrade — 7 November 2026

- Improved homepage tool discovery with synonym-aware search, keyboard Enter/Arrow Down navigation to the first result, and clearer no-result guidance.
- Added device-local favorites and recently opened tools to the homepage. Visitors can save favorites and clear their recent-tool history; no account or server-side profile is created.
- Added a persistent light/dark appearance toggle on the homepage, with the existing dark theme remaining the default.
- Added a reusable Reset control to standard tools powered by `assets/tools.js`; it restores form defaults, clears file inputs, resets the result area and hides generated QR output where applicable.
- Added homepage GA4 events for tool opens and standard-tool reset actions, preserving Measurement ID `G-WH86KPZW58`.
- Refined responsive styling and light-theme surfaces while retaining the Tolvix black/white/cobalt visual identity and reduced-motion support.
- Existing 43 tool routes, 30 guides, canonical URLs, verification file and sitemap were preserved.
- **Scope and verification:** source edits only. The homepage workspace controls are currently homepage features; the generic Reset control applies to pages using `assets/tools.js`, not every advanced file-processing tool. Drag-and-drop, progress indicators, new tools, complete breadcrumb/schema rollout, privacy review of every page, and live performance/AdSense checks remain separate work. No Cloudflare deployment or live-browser testing is claimed.


### Quality expansion — November 2026

- Added eight tools: Markdown Editor, Word-to-PDF print workflow, PDF Page Extractor, Image Color Picker, Text Diff Checker, URL Encoder/Decoder, Password Strength Checker and CSV Viewer.
- Shared enhancements for standard and advanced tools include drag-and-drop file selection, keyboard-accessible upload zones, reset controls, processing feedback, and copy/download actions for text output.
- Tool pages receive generated breadcrumb navigation and WebApplication/BreadcrumbList structured data from the shared tool scripts. Existing canonical URLs and analytics configuration are retained.
- Homepage and sitemap expanded to 51 tools. No framework or build dependency added.
- Accessibility and performance changes are source-level improvements, not a certified WCAG audit or Lighthouse benchmark. Live deployment, browser-based file fixture testing, real-device testing, and AdSense approval readiness remain unverified.

- Final source-level QA after the feature additions: 51 homepage tool cards; 86 unique sitemap URLs; all eight new tool URLs present; JavaScript syntax checks passed for the shared standard, advanced and new-tool scripts. This does not replace live browser, file-fixture, accessibility-tool or Lighthouse testing.


## Security review and hardening — 7 November 2026

### Architecture review

- Reviewed `worker.js`: the Worker only forwards requests to Cloudflare Static Assets. No application API, database, authentication system, server-side file upload endpoint, or application secret was found in this Worker.
- Reviewed the shared tool scripts and representative password, QR, Markdown and PDF pages. The reviewed file-processing tools primarily process user-selected files in the browser. This reduces server-side exposure but does not make a browser or website immune to malicious files, browser extensions, compromised dependencies or client-side attacks.
- Password generation uses the browser Web Crypto API (`crypto.getRandomValues`) in the shared tool logic.
- The QR Code Generator sends the entered text/URL to the third-party `api.qrserver.com` service. Users must not submit passwords, private documents or confidential data there.
- PDF processing loads third-party libraries from CDN providers. A compromised or unavailable third-party script could affect the page that loads it.

### Response-header hardening

Updated the root `_headers` file with:
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY` and CSP `frame-ancestors 'none'` / `frame-src 'none'`
- `X-Permitted-Cross-Domain-Policies: none`
- `Referrer-Policy: strict-origin-when-cross-origin`
- A restrictive `Permissions-Policy` for camera, microphone, geolocation and payment APIs
- One-year HSTS on the current HTTPS hostname
- Additional CSP restrictions for base URLs, objects, forms, manifests, frames, fonts, media and workers
- `blob:` in image/media/worker sources where browser-local file previews and PDF processing may need it

### Remaining security work and limitations

- The current CSP still includes `'unsafe-inline'` in `script-src` for compatibility with inline analytics initialization and page scripts. This weakens protection against some injected-script/XSS scenarios. A follow-up should move inline executable JavaScript into reviewed external files or use per-response nonces/hashes, then remove `'unsafe-inline'` from `script-src` without breaking structured data or tool behavior.
- The website has not undergone a professional penetration test, full dependency/Supply-chain audit, complete XSS review of all 51 tool pages, or automated dynamic security scan.
- No claim is made that hackers cannot attack the site or that the current configuration is fully secure.
- This is a GitHub source update. Cloudflare deployment and live response headers have not been independently verified. After deployment, inspect the homepage and a tool page with browser developer tools or a trusted HTTP header checker and confirm the new headers are present and tools still work.


## 2026-11-07 — Mobile and site-wide usability pass

- Added global overflow safeguards and narrow-screen layout rules.
- Added an accessible collapsible mobile navigation and favicon wiring on the homepage and shared tool pages.
- Refreshed the 404 page header to use the current Tolvix mark and primary navigation label.
- Existing 2026 copyright and descriptive metadata were retained where already present. Contact page intentionally does not invent a phone number or public email address.
- Source-level changes only; confirm Cloudflare deployment and test the live site on mobile before treating these changes as verified.


## Student calculator expansion — 7 November 2026

- Added an SGPA Calculator supporting up to eight subjects, user-selected 10-point or 4-point scales, and credit-weighted grade point calculation. Users enter the grade points and credits supplied by their own institution; no universal marks-to-grade conversion is assumed.
- Added a Negative Marking Calculator with configurable total questions, correct/incorrect answers, marks per correct answer and penalty per incorrect answer. It reports net score, unattempted questions and attempted-answer accuracy.
- Added both calculator pages to the homepage directory and XML sitemap, bringing the tool catalogue from 51 to 53.
- Preserved the existing GA4 Measurement ID, Search Console verification, shared design system and existing tool routes. Source changes only; deploy through Cloudflare and test both calculators on desktop and mobile before treating them as live-verified.

### Calculator SEO and internal linking — 7 November 2026

- Refined unique page titles, meta descriptions, Open Graph titles/descriptions and WebApplication descriptions across all nine calculator pages: Age, BMI, Discount, EMI, GST, Percentage, Tip, SGPA and Negative Marking.
- Added contextual cross-links between related calculators, including student-focused links between SGPA and Negative Marking.
- Preserved canonical URLs, analytics, calculator logic and existing page content.
- Source updates committed to `main`; Cloudflare deployment and live search-result appearance still need confirmation. Metadata changes do not guarantee ranking or indexing.


## AI writing-pattern tool update — 7 November 2026

Updated `tools/ai-detector.html` to separate the writing-pattern review from the rule-based clarity editor. The analysis now reports observable features (sentence-length consistency, repeated content words, repeated sentence openings, selected formal transitions and selected filler phrases) with an explanation and limitation for each finding. Removed the aggregate heuristic score and any human/AI classification. The clarity editor lists the conservative phrase/spacing edits it applies and clearly says when it leaves the text unchanged. The page states that it does not use a machine-learning model, does not estimate AI authorship probability and cannot prove who wrote a passage. All analysis and editing remain browser-local. Existing GA4 Measurement ID and canonical URL are preserved.

**Testing status:** source updated in GitHub `main`. A deployed browser test of both workflows, copy behavior and mobile layout is still required; do not treat this commit alone as confirmation of Cloudflare deployment or live functionality.


## Site cleanup and theme consistency — 7 November 2026

- Removed the AI Detector page and its homepage card because the heuristic-based checker did not meet the product's expectations. It is no longer part of the Tolvix tool catalogue; the user plans to build it as a separate website.
- Removed the duplicate legacy URL Encoder card and page. Kept the single URL Encoder / Decoder tool at `/tools/url-encoder-decoder.html`.
- Removed both retired URLs from `sitemap.xml`. The current homepage catalogue contains 51 tools; the sitemap contains 86 URLs.
- Completed light-theme styling for tool inputs, textareas, selects, file controls, result panels, code blocks, preview cards, personal-tool controls and other previously dark-only surfaces.
- Added saved-theme restoration and a consistent Light/Dark toggle to shared tool pages. The homepage retains its existing toggle and shared localStorage preference.
- Preserved GA4 and Search Console verification assets and all remaining tool routes.

**Verification status:** GitHub source updates were committed and re-fetched for source checks. Cloudflare deployment and live browser verification are still pending; after deployment, test the homepage and several different tool pages in both themes, including file upload and output panels.

- Follow-up light-mode fix: explicitly switch the homepage's long-form content and 30-guide cards from their dark gradient surface to white, including headings, body text, links and borders.


## SEO and tool expansion — 13 November 2026

- Added six browser-local utilities to the catalogue: UTM Link Builder, Reading Time Calculator, Meta Tag Generator, JavaScript Regex Tester, Markdown Table Generator and robots.txt Generator.
- Added six original practical guides covering campaign tracking, reading-time estimates, HTML metadata, JavaScript regular expressions, Markdown tables and robots.txt setup. Each guide links to its matching tool.
- Updated the homepage directory, category navigation, search keywords, tool count (51 → 57) and guide count (30 → 36).
- Added all 12 new canonical URLs to `sitemap.xml`; existing sitemap entries were retained.
- Preserved the existing GA4 Measurement ID, Search Console verification file, hostname, brand assets and existing routes.

**Source verification:** all six new tool pages and six guide pages were created on `main`. Homepage cards and guide links were added and the sitemap was updated. These are source changes; verify Cloudflare deployment, open every new tool in a browser, test each control, and submit the updated sitemap in Search Console. New URLs are not guaranteed to be indexed or rank immediately.

- Follow-up source validation: checked inline JavaScript syntax for all six new tools. Corrected URL validation in the Meta Tag Generator after the syntax check caught an escaped-regex error; the corrected script now parses successfully. This is syntax validation only, not a full interactive browser test.

## Site quality and content audit — 9 November 2026

- Reviewed the homepage directory, About page, Contact page, Privacy Policy, responsive stylesheet, six recently added tools and their six matching SEO guides.
- Found and fixed a broken internal-link pattern in all six newer guides: the “Try the related free tool” section had assigned explanatory heading text as the link destination. Each guide now links to its correct matching tool, and the explanatory note is displayed as readable page content.
- Added a matching guide link and a distinct practical tip to each of the six newer tool pages: UTM Link Builder, Reading Time Calculator, Meta Tag Generator, Regex Tester, Markdown Table Generator and robots.txt Generator.
- Updated About page copy to reflect the seven current homepage categories.
- Reviewed Contact page: it accurately directs visitors to public GitHub Issues, warns users not to post confidential information, and does not invent an email address or response-time promise.
- Refreshed the Privacy Policy: removed the disclosure for the retired AI Detector, clarified browser-local handling for the six newer utilities, and removed a duplicated third-party-services section while retaining the QR service and CDN disclosures.
- Corrected the Image Compressor page's unrelated PDF-library privacy note and replaced generic placeholder instructions on the Image Compressor and PDF Merge pages with task-specific steps.
- Source verification after the edits: homepage contains 57 tool cards and 36 guide links; sitemap contains 98 unique URLs; all six new guide-to-tool links and all six corresponding tool-to-guide links resolve to the intended repository paths.
- Responsive CSS includes desktop/tablet/mobile breakpoints and reduced-motion rules. This is a source review, not a live visual test on physical devices.
- **Deployment and testing status:** changes are committed to GitHub `main`. Cloudflare deployment, live page status, interactive button behavior, and actual mobile/desktop rendering still need browser verification. Do not treat source checks as proof that the live site has updated.

- Follow-up editorial pass: added original worked examples to all six recently added SEO guides, covering newsletter UTM tagging, reading-time arithmetic, page-specific metadata, a JavaScript regex pattern, Markdown table alignment/escaping, and a cautious robots.txt example. The examples include practical QA checks and limitations rather than generic filler.


## Organic search content update — 9 November 2026

- Published a practical developer workflow guide covering JSON formatting, URL component encoding, Base64, JavaScript regex testing and CSV conversion.
- Added worked examples, positive/negative regex cases, links to matching tools and related guides, privacy cautions and a result-check checklist.
- Linked the guide from the homepage Developer guide group and added its canonical URL to the XML sitemap.
- Updated the homepage guide count from 36 to 37. Existing GA4 tracking ID, Search Console verification, canonical host and tool routes are preserved.
- **Verification scope:** GitHub source changes only. Submit the updated sitemap in Search Console and inspect the deployed guide before treating it as live. Search engines may take days or longer to crawl and rank a new page; this change cannot guarantee visits by tomorrow.


- Follow-up metadata consistency check: corrected the homepage meta description, Open Graph description and WebSite structured-data description from 36 to 37 guides so the search/social snippets match the current homepage guide count.


## Custom domain migration — 9 November 2026

- Connected `tolvix.in` and `www.tolvix.in` to the existing production Cloudflare Worker; the user confirmed both domains load successfully.
- Set the homepage canonical URL, Open Graph URL and WebSite JSON-LD URL to `https://tolvix.in/`.
- Updated every sitemap location and the `robots.txt` Sitemap directive to use `https://tolvix.in`.
- Preserved the existing Google Analytics Measurement ID (`G-WH86KPZW58`) and Google Search Console verification meta tag/file.
- The `workers.dev` endpoint remains enabled for now; disable it only after verifying all custom-domain routes and deployment behavior.
- Completed a source audit of all tool and guide HTML pages in the repository. Legacy `workers.dev` canonical and related metadata references were replaced with `https://tolvix.in`; the audit found no remaining legacy hostname references in those pages. Existing page paths, tool functionality, analytics and verification assets were preserved.
- **Verification scope:** Source updates are committed to `main`; the user confirmed the Cloudflare deployment is active and the new sitemap was accepted by Search Console with 99 URLs. GitHub source checks confirm the homepage, key tool pages, guides, About, Contact, Privacy and Terms use the new host. The user also confirmed representative live pages load. The `workers.dev` endpoint remains enabled until final live canonical and redirect checks are complete.


### Canonical host and WWW redirect verification — 9 November 2026

- Configured a Cloudflare Single Redirect named **WWW to Non-WWW Redirect** using the `https://www.tolvix.in/*` wildcard source and `https://tolvix.in/${1}` destination.
- Set the redirect to **301 Permanent Redirect** and enabled **Preserve query string**.
- The user tested both `https://www.tolvix.in/` and `https://www.tolvix.in/tools/word.html` and confirmed that each redirects successfully to the matching `https://tolvix.in` URL.
- The apex domain `https://tolvix.in` remains the preferred canonical hostname. The `workers.dev` endpoint remains enabled until any separate decision to disable it.
- **Verification scope:** the user confirmed these two live redirect tests. Other routes and query-string preservation have not been exhaustively tested. Google Search Console may take time to process the canonical and redirect signals.


## 9 November 2026 — domain migration and quality follow-up

- Confirmed the custom domain `https://tolvix.in` and the `www.tolvix.in` to apex 301 redirect using user-run browser checks.
- Migrated canonical URLs and site metadata to `https://tolvix.in`; source audit found no remaining old `workers.dev` host references in tool or guide HTML pages.
- Updated `robots.txt` and the 99-entry `sitemap.xml` to the custom domain. Google Search Console reported sitemap submission as **Success** with 99 discovered URLs.
- User confirmed the homepage and JSON Formatter are indexed and that Google's selected canonical matches the custom-domain URL for both pages. The new property's aggregate Page indexing report is still processing.
- Homepage directory links to all 57 tools and 37 guides; this source-level check confirms the directory inventory is represented in internal navigation. This is not a guarantee that every URL is indexed.
- Reviewed homepage, Word Counter, JSON Formatter and the JSON formatting guide for page titles, descriptions, canonical tags, useful explanatory content, FAQs and contextual links. Corrected the JSON Formatter's related-tool link from the obsolete `/tools/url-encoder.html` path to the current `/tools/url-encoder-decoder.html` route.
- Responsive styles and mobile viewport metadata are present in the source. Full cross-device browser testing, exhaustive link crawling across every page, and real-user tool interaction testing remain manual verification tasks; do not mark these complete solely from source inspection.
- Analytics Measurement ID `G-WH86KPZW58` and Search Console verification file were preserved.

- Cross-category source review: GST Calculator links to its India-focused guide and related calculators; Image Compressor links to compression/format guides and Image Resizer; UTM Link Builder links to its campaign guide and relevant developer tools; PDF Merge links to PDF-specific utilities. Removed an irrelevant Image-to-Base64 recommendation from the PDF Merge page and added PDF-to-Image instead. Expanded the PDF merge guide with contextual links to PDF Split, PDF-to-Image and page numbering.


## Organic search and technical SEO pass — 10 November 2026

- Reviewed the current homepage title, meta description, canonical URL, Open Graph metadata, WebSite structured data, category navigation, tool directory, guide directory, FAQ section, and footer navigation.
- Confirmed the homepage communicates 57 free tools and 37 practical guides, with visible category navigation for text, calculators, developer/data, image, PDF, everyday/security, and SEO/writing tools.
- Improved the homepage H1 and opening description so the main visible heading explicitly covers online tools for text, calculations, images, PDFs and code; added concrete calculator use cases (percentages, GST and loan EMIs) to clarify search intent.
- Rechecked the repository's robots.txt and sitemap source: robots.txt allows crawling and points to the custom-domain sitemap; the sitemap uses the canonical `https://tolvix.in` host. The Search Console submission was previously confirmed as Success with 99 discovered URLs.
- Rechecked representative Word Counter, JSON Formatter, QR Code Generator, GST Calculator, PDF Merge, JSON guide and PDF Merge guide metadata. Their sampled title, description and canonical tags use the custom domain and page-specific wording.
- Preserved the GA4 Measurement ID, Search Console verification assets, existing tool routes and user-facing functionality.
- **Verification boundary:** this is a source-level review and edit. A full 94-page crawl, live browser interaction test, Google indexing refresh, and physical mobile-device test have not been completed in this pass. Search rankings and next-day traffic are not guaranteed.

## SEO, internal-link and UX audit — 10 November 2026

- Rechecked the repository structure: 57 tool pages and 37 guide pages (94 pages total).
- Confirmed the sitemap contains 99 unique URLs and the homepage links to all 57 tool pages and all 37 guides.
- Reviewed page titles, meta descriptions, canonical tags and primary H1 headings across the 94 tool and guide pages. The pages reviewed had a page-specific title and description, one primary H1, and canonical URLs on the `https://tolvix.in/` domain after the fixes below.
- Fixed stale URL Encoder links in the QR Code, Base64, Image to Base64, Number Base Converter, Password Generator and Slug tool pages to point to `/tools/url-encoder-decoder.html`.
- Fixed the Slug Converter canonical URL, which still pointed to the old `workers.dev` host.
- Removed the stale AI Detector recommendation from the Word Frequency page and linked to the Text Diff Checker instead.
- Added the Tolvix brand to four text-tool page titles (Reverse Text, Sort Lines, Remove Extra Spaces and Word Frequency).
- Expanded the Add Text to PDF, PDF Watermark and PDF Split guides with task-specific examples, practical steps, limitations, privacy checks and related PDF tool links.
- Confirmed responsive CSS breakpoints are present at 900px, 680px and 440px, plus reduced-motion support.
- No sitemap URL additions were needed; existing 99-URL sitemap remains consistent with the current page set.


- Follow-up verification: the Slug Converter's Open Graph URL and WebApplication structured-data URL also contained the legacy Worker hostname. Both were corrected to `https://tolvix.in/tools/slug.html` after the initial audit pass.

### Audit limitations / next checks

- This was a source-level repository audit. It did not execute every tool in a real browser or perform a full live-site crawl across all links.
- A real-device visual test, keyboard-only test, screen-reader check, and full automated accessibility scan remain to be completed.
- Google Search Console query/page performance data is not accessible through the repository. Search-query prioritisation should use the actual Search Console Performance export rather than assumed keyword volumes.
- Google must recrawl and reprocess updated URLs; code changes do not immediately change rankings or guarantee traffic.

## 10 November 2026 — guide quality and audit follow-up

- Expanded four previously thin guides with topic-specific worked examples, practical validation steps, common mistakes, and security or deployment checks: binary/decimal/hex conversion, percentage calculations, CSS minification, and password practices.
- Source review of a 20-guide sample found several pages around 276–307 visible words and a generic checklist that did not match the guide topic. The four guides above now replace that generic checklist with relevant instructions. Other sampled short guides remain candidates for the next content pass.
- A source-level spot check confirmed each edited guide retains its page title, description, canonical URL, H1 and related tool link.
- Live HTTP crawling and interactive browser testing could not be completed in this environment: external DNS/network access to tolvix.in was unavailable. No claim is made that live status codes, JavaScript interactions, or every tool workflow have been tested.
- Google Search Console Performance data is not connected to the available tools in this session, so no new impressions/clicks comparison is claimed. Use the tolvix.in property and a consistent date range for the next comparison.


## Priority tool SEO and content pass — 10 November 2026

- Updated the page title, meta description and matching Open Graph title/description for the ten priority tools: Word Counter, QR Code Generator, GST Calculator, EMI Calculator, SGPA Calculator, PDF Merge, Image Compressor, Percentage Calculator, Negative Marking Calculator and JSON Formatter.
- Added task-specific content and examples rather than generic filler: assignment word-count guidance; QR print/scanning checks; GST-inclusive/exclusive worked example and rate caveat; loan comparison guidance; credit-weighted SGPA example and SPPU-specific limitation; PDF submission checklist; image-format and compression FAQs; percentage worked examples; negative-marking worked example and FAQs; and JSON/API validation guidance.
- Expanded SGPA page title, description and H1 to include SPPU search intent while clarifying that users must enter institution-issued grade points and credits; the tool is not an official university result service and does not convert marks into grades.
- Preserved existing tool controls, JavaScript, canonical URLs, GA4 Measurement ID, Search Console verification, and current sitemap routes. No new URLs were introduced, so sitemap changes were not required.
- Source-level follow-up checked all ten edited pages for title, description, canonical, H1 and internal tool/guide link destinations. This does not replace live browser interaction testing or confirm Cloudflare deployment.
- Search rankings and the first-week target of 600 rolling 28-day views are goals, not guaranteed outcomes. Google must recrawl and reassess updated pages; measure impact using the same GA4 28-day page-view metric and Search Console date range.


- Final snippet refinement: all ten priority page titles now target the specific tool intent with concise branded wording; meta descriptions were brought into a concise 136–155 character range and matching Open Graph descriptions were updated. Added a dedicated FAQ section to the Percentage Calculator. Rechecked the ten page canonicals, H1s, GA4 ID and internal tool/guide link destinations after the edits; no missing internal destinations were found in this ten-page sample.

- Structured-data follow-up: added valid WebApplication JSON-LD to the PDF Merge and Image Compressor pages, which previously had no JSON-LD block. Parsed the structured-data blocks on all ten priority pages successfully; PDF Merge and Image Compressor now each have a WebApplication block. This is source validation, not Google's rich-result or live deployment validation.


## Supporting guide improvement pass — 10 November 2026

Updated six guides to support the priority tools and answer practical search questions with specific, useful instructions:

| Guide | Improvements |
|---|---|
| [GST calculation in India](guides/calculate-gst-india.html) | Clear add-GST and inclusive-price formulas, worked rupee examples, CGST/SGST/IGST explanation, rate caveats, common mistakes and calculator links. |
| [Loan EMI in India](guides/calculate-loan-emi-india.html) | Reducing-balance EMI formula, monthly-rate conversion, worked ₹5 lakh example, tenure/interest trade-off, flat versus reducing balance, fees and lender-schedule checks. |
| [Create and test QR codes](guides/create-and-test-qr-codes.html) | Step-by-step generation, payload privacy, quiet zone/contrast/size, print testing, static versus dynamic QR codes and troubleshooting. |
| [Compress images online](guides/compress-images-online.html) | Lossy/lossless explanation, JPG/PNG/WebP selection, resize-versus-compress distinction, quality checks, practical workflows and links to resizer/cropper tools. |
| [Essay word count](guides/word-count-for-essays.html) | Assignment-specific counting rules, draft-check workflow, meaningful ways to expand or trim, count differences between tools and FAQs. |
| [Calculate percentages](guides/calculate-percentages.html) | Formulas for part/rate/change, worked discount and percentage-point examples, common mistakes and links to related calculators. |

- Replaced generic, unrelated checklist copy in the EMI, QR and essay guides with topic-specific guidance.
- Updated page titles, meta descriptions, Open Graph descriptions and Article structured-data review dates/headlines/descriptions.
- Added contextual links to each matching tool and other genuinely related Tolvix resources. Existing tool pages already link back to their matching guide.
- Source audit: all six canonical URLs remain on https://tolvix.in; all six retain GA4 Measurement ID G-WH86KPZW58; Article JSON-LD parses successfully; every internal tool/guide link checked in these six pages resolves to a file in the repository.
- No new pages were created, so the sitemap URL list did not need changes. This is a source-level audit; it does not verify live Cloudflare deployment, browser behaviour or Google indexing.

Search performance is not guaranteed by content edits. Track the impact with the same 28-day GA4 page-view metric and Google Search Console clicks/impressions after Google recrawls the pages.


## Homepage usability and accessibility pass — 10 November 2026

Updated the homepage structure and stylesheet to address the 20-item usability audit while preserving existing tool behaviour and URLs.

- Standardized recent/favourite shortcuts with the compact visual language used by the hero quick links, including accessible tool names and category context.
- Converted the 37-guide directory into nine responsive topic cards with clearer spacing and hierarchy; placed Writing beside SEO, Marketing & Writing.
- Positioned category navigation after recent/favourite sections and immediately above the tool directory; added an IntersectionObserver active-section state using `aria-current="location"`.
- Moved homepage search above the hero CTA buttons without changing its ID or search logic.
- Made all 57 tool titles direct links to their existing destinations while retaining the Open tool links and favourite controls.
- Improved homepage spacing, hero heading line-height, kicker readability, button arrow consistency, guide density, Clear history hierarchy, theme-toggle hierarchy and task-preview emphasis.
- Preserved canonical URL, GA4 Measurement ID `G-WH86KPZW58`, Search Console verification, all 57 tool destinations and all 37 guide destinations.
- Source checks passed for 57 tool cards/title links, matching title/button destinations, 37 guide links, nine guide groups, absence of nested anchors, search placement and retention of canonical/analytics/verification.
- This is a repository source update. Live Cloudflare deployment and browser interaction on desktop/mobile still require post-deploy verification; no claim is made that the external usability audit has been independently re-run.


## Homepage usability follow-up — 10 November 2026

- Reduced the tool directory's vertical footprint with tighter card spacing and a staggered CSS multi-column layout on desktop/tablet. All 57 tools remain in the DOM and retain their existing links; mobile remains a single-column list.
- Replaced the category IntersectionObserver entry-race with a scroll-position-based active-category calculation, so the highlighted pill tracks the section at the reading position and remains synchronized after clicks/resizes.
- Increased category-heading hierarchy, removed the forced uppercase treatment from the hero kicker, strengthened search-field contrast, and aligned hero actions to the search field width.
- Distinguished the secondary guide action from the primary Browse action; changed each Open tool link to a compact, high-contrast control with the arrow grouped beside its label.
- Rebalanced card padding and guide category headings; returned the SEO/Marketing/Writing guide group to the normal card grid and split its links into two columns on wide screens.
- Consolidated homepage radius usage around four shared radius tokens.
- Preserved all 57 tool cards, 37 guide links, canonical URL, GA4 Measurement ID and Search Console verification.
- Source-level change only. The multi-column visual layout, active category behavior, responsive appearance and keyboard/screen-reader experience still require post-deployment browser testing. No claim is made that the live page has been independently re-audited.


## Tool-card alignment correction — 10 November 2026

- Replaced the staggered CSS multi-column tool directory with a conventional responsive CSS Grid: three columns on desktop, two on tablet and one on mobile.
- Set equal grid row sizing and consistent card minimum height, padding, heading space and description line clamping so cards in each row align evenly.
- Kept card actions anchored at the bottom and preserved all tool content, links, search behavior and keyboard/DOM order.
- Source-level CSS update; verify the deployed layout at desktop, tablet and mobile widths after Cloudflare deployment.


## SEO source audit and internal-link corrections — 11 November 2026

Reviewed the current sitemap inventory and page source for the 57 tool pages and 37 guide pages (94 content URLs). The review checked page titles, meta descriptions, canonical host/path, H1 count, GA4 Measurement ID presence, Article/WebApplication structured-data presence where used, page content length and selected tool/guide cross-links.

### Findings

- The 94 content URLs are represented in the sitemap inventory; the sitemap currently also includes the site's main informational/legal pages.
- Sampled and reviewed tool/guide page source showed descriptive page titles and meta descriptions, self-referencing `https://tolvix.in/` canonicals, one H1 per reviewed page and preservation of GA4 Measurement ID `G-WH86KPZW58`.
- Structured data is present on many tool and guide pages but not every page. Structured data is not required on every page; do not add markup unless it accurately describes visible page content.
- Found irrelevant Image to Base64 cross-links in three PDF tool pages. Replaced them with contextually relevant PDF/image tool links.
- Added related PDF tool navigation to the PDF-to-image and image-to-PDF guides, making the tool/guide cluster easier to navigate.
- Confirmed the two new related-guide sections point to existing tool URLs in the sitemap.

### GitHub commits

- `tools/pdf-split.html` — `ccf759ac0f17a515979b15bb03fe03884a5f4ad0`
- `tools/pdf-to-image.html` — `e6a922475b95f8e65cde19502df69489ad380a98`
- `tools/image-to-pdf.html` — `276c8c38d3e5b2880808424a8d0495696537e526`
- `guides/convert-pdf-to-images.html` — `409d55c7d092dace2d1d1665507ad1a0a0418ad1`
- `guides/convert-images-to-pdf.html` — `4e9c0d6af0c7cb8c0401bf69e2a95ef8205dfde3`

### Audit limitations and next checks

This was a repository/source review, not a complete rendered-browser crawl. Live HTTP status, redirects, Core Web Vitals, mobile rendering, keyboard/screen-reader behavior, every internal destination response and Google indexing status were not independently verified. Google Search Console query/page performance data is needed to prioritize future content edits by actual impressions, clicks and CTR. No ranking or traffic increase is guaranteed by these changes.


## Tool content and 94-page internal-link improvement — 11 November 2026

### Weaker tool pages expanded

Added practical examples and tool-specific FAQs to six pages that had relatively short supporting content:

- **Age Calculator:** calendar-based worked example, leap-year/month-length explanation, reference-date guidance and age-calculation FAQs.
- **BMI Calculator:** worked 70 kg / 175 cm example, unit-conversion reminder, formula and adult-use/limitations FAQs.
- **CSS Minifier:** readable CSS before/after example, cascade and regression-testing guidance, unused-CSS and license-comment FAQs.
- **HTML Minifier:** HTML before/after example, whitespace-sensitive markup cautions, testing workflow and SEO/minification FAQs.
- **Image Cropper:** pixel-coordinate crop example, safe crop-boundary checks, crop-versus-resize and privacy FAQs.
- **Image Resizer:** proportional 1200 × 800 to 600 × 400 example, aspect-ratio guidance, upscaling and compression FAQs.

Removed generic FAQ copy that incorrectly referred to PDF conversion limitations on CSS/HTML/image pages. Replaced irrelevant Image-to-Base64 recommendations with related minifier or image tools. Updated privacy/processing explanations to match the actual browser-side workflows.

### Contextual internal links across all 94 content pages

Added or refreshed a dedicated **Explore related tools and guides** section across all 57 tool pages and all 37 guide pages. Links are grouped by task so visitors can move between the tool, its supporting how-to guide and adjacent utilities:

- Text and writing tools connect to word counting, reading time, text cleanup, find/replace and Markdown resources.
- Calculators connect to relevant calculation tools and guides for GST, percentages, discounts and loan EMI.
- Image tools connect to image conversion, compression, cropping, resizing and format guides.
- PDF tools connect to merge, split, page extraction, image conversion, watermark, metadata and page-numbering workflows.
- Developer tools connect JSON/CSV, number conversion, minifiers, URL/UTM, regex, metadata and robots.txt resources.
- QR and password tools connect to their dedicated guides and complementary utilities.

The homepage directory continues to link to all 57 tools and all 37 guides. No new pages or URLs were created, so the sitemap did not need to change. Existing canonical URLs, GA4 Measurement ID `G-WH86KPZW58`, Search Console verification assets, tool controls and processing scripts were preserved.

### Representative GitHub commits

- Age Calculator content: `9621a66` (followed by related-link refinement).
- BMI Calculator content: `2238bd0` (followed by related-link refinement).
- CSS Minifier content: `2a49975` and privacy/FAQ correction `1e7f808`.
- HTML Minifier content: `d76bb32` and privacy/FAQ correction `b5f04fa`.
- Image Cropper content: `810d4a3` and privacy/FAQ correction `cc9f5b5`.
- Image Resizer content: `f7ab331` and privacy/FAQ correction `60de24a`.
- All 37 guide pages and all 57 tool pages received contextual-link updates in individual commits on `main`; the latest tool-page link commits include `82d83b1` (Markdown Table Generator) and `6b8aa4d` (Word to PDF), while the latest guide-page link commits include `f05013f` (Robots.txt setup) and `8335815` (Developer tools workflow).

### Verification boundary

This work was committed to GitHub `main`. The link destinations were selected from the current sitemap inventory, but a fresh automated crawl of every rendered page and live HTTP destination has not been run. Cloudflare deployment, mobile rendering, keyboard/screen-reader behaviour, and Search Console recrawl/indexing still require independent verification. Content and internal links do not guarantee rankings or next-day traffic.


## Live broken-link and page-health audit — 11 November 2026

A repeatable live audit was added and executed successfully from GitHub Actions:

- Workflow: `.github/workflows/live-link-audit.yml`
- Audit script: `scripts/live-link-audit.py`
- Run: `42972868497` — conclusion: **success**
- Sitemap fetched and parsed: **99 URLs**
- Tool pages checked: **57**
- Guide pages checked: **37**
- Internal link/resource references checked: **2,136**
- Unique internal destinations fetched: **104**
- Result: **0 broken internal links, 0 failed sitemap pages, and 0 failed internal destinations**.

The audit checks live HTTP responses for sitemap pages and same-site links/resources, validates canonical tags on tool and guide pages, checks same-page fragments, and confirms the `www` host resolves to the apex domain. It is configured to run on pushes to `main` and can also be started manually from GitHub Actions.

A separate source-level pass across the 94 HTML files also found no missing repository destinations, all pages had one H1 and a Tolvix canonical URL, and the GA4 measurement ID remained present.

**Scope note:** This is an automated live HTTP and internal-link check, not a full interactive browser QA session. External third-party links, tool calculations/file-processing behaviour, visual layout, keyboard/screen-reader use, and Core Web Vitals are not covered by this link audit.


## AI-readable site discovery file — 11 November 2026

Added a root-level `llms.txt` file at https://tolvix.in/llms.txt and committed it to the GitHub `main` branch.

The file gives AI assistants and other automated readers a concise, curated overview of Tolvix, links to the homepage and key policy/contact pages, groups the current tool and guide URLs by topic, and provides conservative guidance to consult each individual page for its actual features, supported formats, privacy notes and limitations.

The file was built from the current repository sitemap inventory. It does not replace `robots.txt`, the XML sitemap, canonical tags, or Search Console. Its presence is a discovery aid, not a guarantee that any AI system will crawl, cite, or recommend Tolvix.



## Visual polish pass — 11 November 2026

- Added a restrained ambient glow and stronger type hierarchy to the homepage hero, with improved search-field sizing and clearer CTA interaction states.
- Refined the glass-like header, quick-link panel, trust strip, tool cards and guide cards with consistent rounded geometry, subtle depth and restrained hover movement.
- Improved mobile hero sizing, two-column CTA layout, compact trust-strip grid and small-screen spacing while retaining the equal-height tool-card grid.
- Added smooth anchor navigation with reduced-motion support and focus-friendly states; no tool logic, page URLs, SEO metadata, analytics or Search Console verification was changed.
- CSS-only source update; confirm the Cloudflare deployment and review on an actual phone and desktop before treating visual QA as complete.


## Premium light-theme refinement — 11 November 2026

- Refined light mode into a porcelain-white and soft-slate palette with restrained premium blue and warm-champagne highlights.
- Improved contrast and surface depth across the header, hero, search field, CTAs, quick links, trust strip, category navigation, tool cards, guide cards, tool panels, form controls and result areas.
- Added cleaner borders, softer shadows, subtle gradients and consistent focus states while keeping the dark theme unchanged.
- Preserved theme-toggle behavior, tool functionality, responsive grid sizing, page metadata, canonical URLs, GA4 and Search Console verification.
- CSS-only update; verify the live Cloudflare deployment and inspect both homepage and tool pages in light mode on desktop and mobile.


## Light mode art-direction update — 11 November 2026

- Reworked the light theme beyond simple white cards into a distinctive pearl-and-sapphire visual direction with warm champagne highlights, layered ambient lighting and translucent surfaces.
- Gave the homepage hero a framed editorial surface, more expressive gradient headline, elevated search and CTA treatments, and a more dimensional quick-tool panel.
- Added richer card borders, fine accent rails, deeper but soft shadows, polished icon badges, improved hover states and matching guide/tool-page panels.
- Tuned mobile spacing and reduced-motion behavior. The dark theme and all site functionality, SEO metadata, analytics and verification settings remain unchanged.
- CSS-only change; verify after Cloudflare deployment on desktop and mobile, including a representative tool page.


## Blue-and-white light mode refresh — 11 November 2026

- Refined light mode around a clear blue-and-white palette: crisp white surfaces, pale blue ambient backgrounds, sapphire-blue accents and deep navy text.
- Removed the previous champagne/beige colour influence from the light theme across the hero, search, buttons, navigation, tool and guide cards, tool panels, form controls and result areas.
- Kept the dark theme unchanged. This is a CSS-only visual update; tool logic, page content, canonical URLs, GA4 and Search Console verification are untouched.
- Source update committed to `assets/style.css`; visual appearance should be confirmed after the Cloudflare deployment with a hard refresh on desktop and mobile.


## Ultra-premium blue-and-white light mode polish — 11 November 2026

- Added a final visual refinement layer to light mode: cleaner white surfaces, restrained ice-blue ambient lighting, deep sapphire accents and navy typography.
- Refined header glass treatment, hero hierarchy, search depth, primary CTA, trust strip, tool/guide card elevation and shared tool-page panels and form controls.
- Hover effects are more restrained and consistent; mobile and reduced-motion overrides are included.
- Dark mode and all application behavior remain unchanged. CSS-only update; analytics, canonical URLs, Search Console verification and sitemap are untouched.
- Source change committed to `assets/style.css`. Confirm the final rendered result after Cloudflare deployment on desktop and mobile.


## Shared light/dark theme persistence fix — 11 November 2026

- Fixed theme preference consistency when navigating from the homepage to individual tools, guides and supporting pages.
- Added `assets/theme.js`, loaded synchronously before the shared stylesheet so the saved `tolvix-theme` preference is applied before page styles render, avoiding a dark-theme flash or incorrect default on destination pages.
- The shared script also provides a theme toggle on pages that did not previously have one, while detecting and reusing the existing homepage/tool-page toggle to avoid duplicates.
- Added the early script reference to the homepage, all 57 tool pages, all 37 guide pages, the About, Contact, Privacy and Terms pages, and the 404 page.
- Dark/light preference is stored under the same `tolvix-theme` localStorage key across the site. Analytics, tool logic, canonical URLs, sitemap and Search Console verification are unchanged.
- Source-level spot checks confirmed the shared script loads before the stylesheet on the homepage, a tool page and a guide page. Verify the live behavior after Cloudflare deployment by selecting Light mode on the homepage and opening a tool, then repeat in Dark mode.

## Structured-data currency correction — 11 November 2026

- Reviewed structured-data offer metadata on key free tool pages and found three pages declaring a zero-price offer in USD despite Tolvix being presented for its Indian audience.
- Corrected the `priceCurrency` value to `INR` on `tools/json.html`, `tools/image-compressor.html` and `tools/pdf-merge.html`.
- Kept the offer price at zero and preserved each page's tool behavior, visible content, canonical URL, GA4 tag and other structured-data fields.
- This is a structured-data consistency fix, not a ranking guarantee. Validate the live pages after Cloudflare deploy and inspect any reported structured-data warnings in Search Console.


## Focused SEO cleanup — 11 November 2026

- Corrected the zero-price WebApplication offer currency from USD to INR on the Word Counter and QR Code Generator pages, keeping the offer price at zero and preserving their canonical URLs, visible functionality and GA4 measurement tag.
- Replaced an unrelated document-conversion FAQ and Image-to-Base64 recommendation on the Image Compressor page with image-specific guidance about destination file-size/format limits, resizing before compression, keeping originals and checking exported image quality.
- Kept the existing image-processing privacy explanation and linked the relevant Privacy Policy and Terms pages.
- These are targeted metadata/content-relevance fixes based on the current page source. They do not guarantee next-day rankings or traffic; monitor Search Console clicks/impressions and GA4 organic sessions after recrawling.


## Search-intent and homepage discovery update — 11 November 2026

- Refined title tags, meta descriptions and matching Open Graph title/description values for eight high-potential tool pages: Word Counter, QR Code Generator, Image Compressor, GST Calculator, EMI Calculator, Percentage Calculator, Merge PDF and JSON Formatter.
- Updated homepage title/description and hero copy to reflect the actual main task groups available on Tolvix.
- Added a six-link “Popular free online tools” section near the top of the homepage for Word Counter, QR Code Generator, Image Compressor, Merge PDF, GST Calculator and Percentage Calculator.
- Added QR Code Generator to the homepage hero quick links while retaining the existing Word Counter, Image Compressor, Merge PDF and JSON Formatter links.
- Styled the featured links for desktop and mobile layouts, with coordinated dark/light theme colours, visible keyboard focus and reduced-motion support.
- Source verification: all eight tool pages plus homepage retain one H1, their Tolvix canonical URL and GA4 Measurement ID G-WH86KPZW58. The homepage's six featured destinations are existing tool URLs; no new URLs were created, so the sitemap did not need changes.
- These changes improve query relevance and internal discovery; they do not guarantee rankings, impressions, clicks or a specific traffic total. Monitor Search Console and GA4 after the updated pages are crawled.


## Full tool-page SEO review — 11 November 2026

- Reviewed all 57 tool pages for search-focused title tags, meta descriptions, one-H1 structure, canonical URLs and the GA4 Measurement ID.
- Re-checked all 57 pages after updates: every page has a title, meta description, a Tolvix tool canonical URL, exactly one H1 and GA4 ID G-WH86KPZW58. No duplicate titles were found within each of the three audit batches.
- Reworked search titles/descriptions and tool-specific FAQs on nine pages where generic or inaccurate copy weakened relevance: Markdown Editor, Text Diff Checker, URL Encoder/Decoder, CSV Viewer, Image Color Picker, Text to PDF, PDF Page Extractor, Password Strength Checker and Number Base Converter.
- Removed an inaccurate PDF Page Extractor/CDN statement from unrelated tool FAQs; clarified the PDF Page Extractor's actual PDF.js CDN dependency; replaced generic document-conversion FAQs on the number-base converter with binary/decimal/hex explanations.
- Added practical, task-specific answers about Markdown compatibility, comparing text revisions, URL component encoding, CSV quoting, pixel colour sampling, print-to-PDF layout, extracting page ranges, password-strength limitations and number-base conversion.
- The other 48 tool pages were reviewed and retained where their existing search intent, metadata and page content were already specific and accurate. No mass keyword stuffing or duplicate boilerplate was added.
- No URLs changed, so sitemap entries and canonical paths remain unchanged. Changes are intended to improve relevance and usefulness; search rankings and next-day traffic are not guaranteed.


## Internal-link relevance cleanup — 12 November 2026

Reviewed the internal tool and guide links across all 57 tool pages, with attention to the most visited tool clusters and related-tool modules. Replaced unrelated or generic cross-links with contextual paths:

- Fixed leftover Image-to-Base64 footer links on JavaScript Minifier and four PDF tools, replacing them with relevant developer/PDF destinations.
- Replaced generic JSON Formatter / Word Counter / URL Encoder recommendations on Reading Time, Regex Tester, Robots.txt Generator and UTM Link Builder with links that match each page's task.
- Corrected the Word Frequency page's inaccurate “AI writing pattern checker” label to “Text Compare Tool”; the destination is a text-diff utility, not an AI detector.
- Preserved existing canonical URLs, analytics, page content and tool behavior; no new URLs were created and the sitemap did not need changes.

The six homepage “Popular free online tools” links already point to the key high-potential tools (Word Counter, QR Code Generator, Image Compressor, Merge PDF, GST Calculator and Percentage Calculator). This pass strengthened the contextual links around supporting pages rather than adding repetitive sitewide keyword links. Source-level edits only; the live deployment and visual navigation should still be checked after Cloudflare publishes the commits.


## Structured data coverage pass — 12 November 2026

- Added Schema.org `WebApplication` JSON-LD to tool pages that were missing application structured data, including the image conversion/cropping/resizing tools, JPG/PNG converters, PDF split/conversion/editing tools, Markdown editor, minifiers, URL encoder/decoder, CSV viewer, PDF page extractor, password strength checker and number-base converter.
- Structured data uses each page's existing canonical URL, visible H1, and existing meta description; the free offer is represented with INR currency for consistency with Tolvix's India-focused project context.
- Existing tool functionality, page URLs, canonicals, analytics measurement ID and sitemap entries were preserved. Structured data helps search engines interpret pages but does not guarantee rich results, rankings or a specific traffic increase.


## Search Console indexing review — 12 November 2026

Reviewed the four example URLs reported as “Crawled – currently not indexed”: Find & Replace, CSV Viewer, SGPA Calculator and the Privacy Policy. Source inspection confirmed each page has an explicit `index,follow` directive, a self-referencing `https://tolvix.in/` canonical URL, a page title and description; the URLs are present in the sitemap. This source review did not independently establish Google's indexing decision or live rendered content.

### Content and accuracy updates

- **Find & Replace:** replaced generic instructions with an exact workflow, before/after examples, and clear explanation of the actual case-sensitive substring matching behavior. Documented that all matches are replaced, empty replacement text deletes matches, and whole-word/regex/case-insensitive modes are not available. Added task-specific FAQs.
- **CSV Viewer:** added a sample dataset, quoting and escaped-quote examples, a step-by-step preview workflow, actual 2 MB / 5,000-row / 100-column limits, and clearer viewer-versus-spreadsheet limitations. Clarified that CSV parsing happens in the browser and the tool does not upload the CSV to a Tolvix processing server.
- **SGPA Calculator:** expanded the worked example to four subjects with different credits, a transparent weighted-points calculation, 12 total credits and a result of 8.42. Reinforced that example grade points are illustrative and students must use their institution's official grade points and credit values.
- **Privacy Policy:** reviewed the existing statements without adding keyword-focused filler. Updated the review date, clarified the saved theme preference in browser local storage, and corrected an overly broad library/CDN description to the confirmed pdf-lib/jsDelivr dependency. Kept the existing analytics, QR third-party service, hosting, future advertising and contact disclosures.

No page URLs, canonical tags, analytics IDs, tool controls or sitemap entries were changed. These edits improve clarity and accuracy but cannot guarantee indexing or rankings. After deployment, inspect the live pages and use Search Console URL Inspection to request recrawling of the three materially updated tool pages; the Privacy Policy can be recrawled after its accuracy update if needed.


## UI refinement — 12 November 2026

- Added a cohesive Midnight Sapphire visual refinement layer across the homepage and shared tool-page components.
- Refined navigation and theme toggle styling, hero typography, search field, primary actions, popular-tool links, category navigation, uniform tool cards, tool panels, form controls, results and footer details.
- Kept dark mode premium black/blue and light mode clean blue/white, with separate readable contrast and matching component treatments.
- Preserved the existing HTML content, URLs, canonical tags, SEO metadata, sitemap, GA4 measurement ID, Search Console verification, theme persistence script and tool JavaScript behavior.
- Added responsive spacing and component sizing for mobile layouts and respected reduced-motion preferences.
- Source-level change only; check the live homepage and representative tool pages in both themes after Cloudflare deployment. No claim of visual browser QA is made.


## Aurora Glass UI polish — 12 November 2026

- Added a further CSS-only visual refinement layer across the homepage, tool pages and guide directory.
- Introduced a subtle grid atmosphere, glass navigation, refined hero lighting and typography, richer preview panel, more dimensional popular-tool links, category navigation, and tool cards.
- Refined tool-page headings, panels, form controls, result areas, related-tool links, guide cards and footer details.
- Added matching light-mode surfaces and contrast overrides, responsive adjustments and reduced-motion handling.
- No HTML, JavaScript, tool calculations, analytics, canonical URLs, metadata, sitemap or Search Console verification changes.
- Source-level commit only; verify the live site in both themes and at mobile/desktop widths after Cloudflare deployment.

## Repository security review and ignore rules — 12 November 2026

### Completed

- Added a root `.gitignore` to keep local environment files, Cloudflare development variables, private key/certificate files, local credentials, dependency/build folders, Python caches, logs, backups, editor metadata and test artifacts out of future commits.
- Kept `.env.example` and `.dev.vars.example` eligible for commit so safe placeholder templates can be shared when needed.
- Reviewed the Cloudflare Worker entry point and `wrangler.jsonc`: the Worker forwards requests to the Static Assets binding; no application database, authentication service, server-side file upload endpoint or hard-coded Cloudflare API token was seen in those inspected files.
- Reviewed shared tool scripts, representative PDF/image/CSV/password/minifier pages, the homepage, QR generator, theme script, privacy page, link-audit workflow and Python audit script.
- Reviewed high-risk code patterns in the inspected JavaScript. The identified `innerHTML` uses build static interface templates/progress indicators; user-provided text and generated results in the reviewed handlers are written through form values or `textContent`, rather than interpolated into those HTML templates.
- Ran repository-scoped searches for common credential markers including GitHub tokens, AWS access-key prefixes, Google API-key prefix, Cloudflare token variable names, database URL variables, client secrets and access tokens. No matches were returned by those searches.

### Security observations and remaining hardening

- The QR Code Generator sends the entered text/URL to the third-party QR service `api.qrserver.com`. This is disclosed on the tool page and in the Privacy Policy. Users should not submit confidential data.
- PDF and JavaScript minifier features load version-pinned libraries from third-party CDNs (including jsDelivr, cdnjs and unpkg). The inspected script tags do not use Subresource Integrity (SRI); a compromised CDN or upstream package could therefore affect visitors. Consider adding verified SRI hashes or self-hosting reviewed library builds.
- Browser-side file processing avoids uploading selected files to a Tolvix processing endpoint in the reviewed flows, but it does not remove risks from malicious files, browser vulnerabilities, browser extensions or compromised third-party libraries.
- The repository's source-level searches are useful checks, not proof that no secret exists. The full Git history, all branches/tags, every HTML page and all deployed Cloudflare account settings were not exhaustively scanned in this pass. No claim of a complete penetration test or independent live security test is made.
- A `.gitignore` only prevents matching untracked files from being added; it does not remove files already tracked or erase secrets from Git history. If a credential is ever found in any commit, revoke/rotate it first, then clean the history if appropriate.
- The live GitHub Security tab still needs an owner-side check for Secret Scanning alerts, Dependabot alerts and available push-protection settings. GitHub's detection covers supported patterns and is not a guarantee that every secret will be detected.

### Before inviting outside contributors

1. Review the repository's **Security** tab and resolve any open secret-scanning alerts.
2. Confirm two-factor authentication is enabled on the GitHub account.
3. Keep Cloudflare API tokens, GitHub personal access tokens and account credentials out of repository files, issues and screenshots.
4. Review unfamiliar pull requests before merging; never run untrusted workflow changes or scripts with secrets available.
5. Revoke and replace any credential that may have been exposed, even if the file is later deleted.

This is a source/configuration review of the files and searches described above, not a guarantee that the entire repository or deployment is vulnerability-free.


### Full Git-history secret scan — 12 November 2026

- Added `.github/workflows/historical-secret-scan.yml`, using Gitleaks pinned to commit `ff98106e4c7b2bc287b24eaf42907196329070c7`.
- The workflow checks out full Git history and scans all reachable commits with `gitleaks detect --log-opts="--all"`, in addition to the action's normal push-diff scan.
- First full-history run: **success** — 1,035 commits scanned, approximately 4.51 MB examined, **no leaks detected**.
- Workflow run: https://github.com/thanos252007-arch/Tolvix/actions/runs/43218445382
- The workflow runs on pushes to `main`, can be started manually, and is scheduled weekly.
- Scope note: this result covers Git history reachable from the repository's fetched refs at scan time and Gitleaks' built-in detection rules. It does not prove that every possible credential format is absent, inspect external accounts/Cloudflare settings, or replace GitHub Secret Scanning. If a real credential is ever found, revoke/rotate it immediately; deleting it from a later commit is not enough.


## QR Code Generator SEO focus — 12 November 2026

The current SEO focus is the Tolvix QR Code Generator at [tools/qr.html](tools/qr.html), targeting relevant searches such as “free QR code generator online” and “QR code generator without signup”. This work improves the page for users; it does not guarantee a first-place search ranking.

- Reworked the page title and meta/social descriptions around the actual free online QR creation task and no-signup use case.
- Expanded the page with clear creation steps, practical examples, static-versus-dynamic QR behaviour, scan/print guidance, service limitations and task-specific FAQs.
- Kept the privacy disclosure explicit: QR input is sent to the external image service `api.qrserver.com`; users must not submit confidential information.
- Strengthened contextual links to the QR guide, UTM Link Builder and URL Encoder & Decoder.
- Promoted the QR tool to the first quick link and first item in the homepage popular-tools section.
- Added a featured QR tool entry to `llms.txt`; the existing canonical URL and sitemap entry remain unchanged.
- Preserved the QR generator's existing JavaScript behaviour, GA4 Measurement ID, canonical URL and structured application data.

**Off-site work still required:** genuine editorial mentions and relevant backlinks must be earned through useful partnerships, resource-page outreach and community participation. No backlinks, directory submissions, guest posts or external outreach are claimed as completed by this repository update. Search engines choose rankings independently; monitor impressions and queries in Search Console and assess changes over several weeks rather than expecting an immediate position change.


## Homepage SEO and content expansion — 12 November 2026

- Updated the homepage title to target **Free Online Tools Without Signup** while retaining a concise description of the site's PDF, image, text, calculator and developer utilities.
- Updated the meta description, Open Graph title/description and WebSite structured-data description consistently. Preserved the homepage canonical URL, Google Search Console verification tag and GA4 Measurement ID `G-WH86KPZW58`.
- Replaced the short introductory paragraph with original, task-focused homepage content explaining the site's purpose, supported tool categories, how to use a tool, intended audiences, privacy distinctions and where to find help.
- Added contextual links from the homepage overview to representative tools and practical guides across text, PDF, image, calculator, developer/data and productivity categories.
- Kept privacy wording accurate: many tools process locally, but processing varies by tool; the QR Code Generator sends entered text or URLs to its disclosed third-party QR service. The homepage does not claim that every tool is fully local or that every upload stays on-device.
- Competitor review (12 November 2026) observed common patterns on currently surfaced tool directories: prominent category navigation, quick-start links, clear no-signup positioning, process explanations, privacy notes, FAQs and guide links. Tolvix's update adopts useful patterns without copying competitor text or making unsupported claims about user counts, limits or privacy.
- No changes were made to individual tool functionality, tool inventory, guide inventory, sitemap, robots.txt, analytics implementation or canonical URL.
- Source validation checked the newly added internal link targets against the existing sitemap; verify the live Cloudflare deployment and review the homepage visually on desktop and mobile after deployment.

**SEO limitation:** These changes improve page clarity, topical coverage and internal discovery; they do not guarantee first position for a competitive query such as “Free Online Tools.” Track Search Console impressions, clicks, queries and page performance over time.

- Follow-up presentation pass: added responsive, theme-aware styling for the new homepage category guide cards in `assets/style.css`; two columns on wider screens and one column on narrow screens.
- Post-change source verification: homepage title/description/canonical, single H1, GA4 ID, Search Console verification tag, 57 tool cards, 37 guide links, new category styling and internal route references checked. All linked tool/guide destinations are present in the existing sitemap. This is source-level verification, not a live visual/browser or Lighthouse test.

## Advanced Word Counter upgrade — 12 November 2026

- Rebuilt `tools/word.html` as a live writing-analysis workspace while preserving its canonical URL, GA4 integration, shared theme system, WebApplication structured data and related internal links.
- Added live word, character, no-whitespace character, sentence, paragraph, line, unique-word, average word/sentence length, longest-word, estimated-page, reading-time and speaking-time statistics.
- Added configurable counting conventions for hyphenated terms, contractions and number-only tokens.
- Added minimum/target/maximum word goals with progress feedback; adjustable reading and speaking speeds; approximate English Flesch Reading Ease with an explicit heuristic limitation.
- Added case-insensitive keyword/phrase frequency and density, a top-10 frequent-words table, two-version word-count comparison, local TXT import (2 MB maximum), copy actions, TXT report and CSV export.
- Text analysis, comparisons, TXT reading and exports run in the browser. The TXT input is not sent to a Tolvix text-processing endpoint. Normal website analytics and hosting disclosures remain applicable.
- Added responsive styling that follows the existing Tolvix dark/light theme.
- Validation checklist: empty input, Unicode/emoji, punctuation, hyphenation, contractions, numeric tokens, multi-line paragraphs, goal boundaries, invalid speeds, keyword phrases, TXT size rejection, copy fallback, TXT/CSV export, comparison, reset, mobile layout and both themes.
- Page count is an estimate at 500 words per page; reading/speaking times depend on the selected words-per-minute settings. Sentence detection is punctuation-based and not a full linguistic parser.

**SEO note:** This upgrade adds task utility and descriptive content but does not guarantee rankings or a particular Search Console position. Verify Cloudflare deployment and test the live tool before requesting indexing.


## Word Counter search-visibility improvements — 12 November 2026

- Strengthened the Word Counter page with a clear explanation of its counting conventions, practical examples for hyphenated terms, contractions and number-only tokens, and use cases for students, writers, SEO teams and professionals.
- Added relevant FAQs for character counting and mobile use while preserving the existing live counter, advanced analysis features, page title, canonical URL, analytics and WebApplication structured data.
- Increased contextual discovery from the homepage: the Word Counter is now the first quick-link tool, the first item in the popular-tools links, and is linked directly from the Text Tools category introduction.
- Refined the essay word-count guide's anchor text to describe the destination more clearly.
- Preserved the homepage's broad “free online tools” positioning to avoid making the homepage compete with the dedicated Word Counter page for the same primary query.
- Source-level changes only. Google ranking is not guaranteed; request recrawling in Search Console after confirming the Cloudflare deployment, then monitor impressions, clicks and average position for queries such as “word counter”, “word counter online” and “free word counter”.

## Word Counter simplification — 12 November 2026

- Simplified the Word Counter into a focused live-counting tool with a single text box and six results: words, characters, characters without spaces, sentences, paragraphs and estimated reading time.
- Kept only two straightforward actions: copy the word count and clear the text.
- Removed the goal tracker, keyword-density and frequent-word analysis, readability score, adjustable speeds, counting-option controls, text comparison, TXT upload and report exports from the user interface and script.
- Replaced the previous advanced analysis script with a small live counter. The tool still updates as the user types and retains the existing canonical URL, GA4 integration, shared theme, structured data and relevant SEO content.
- Updated the page copy and FAQs to match the simpler feature set; removed claims about features no longer offered.
- Source changes committed. Validate the deployed page on desktop/mobile and test copy/clear actions after Cloudflare publishes the changes.

## Word Counter search-intent refinement — 12 November 2026

- Kept the simplified six-result interface unchanged.
- Added a short, accurate explanation of browser-based word segmentation, punctuation, contractions, hyphenated terms and why counts may differ between word counters.
- Included a small example with a verifiable six-word result and clarified character totals with and without whitespace.
- Retained the existing title, description, canonical URL, analytics, structured data and related internal links. No extra controls or analysis features were added.
- This is a focused content clarification, not a ranking guarantee. Review Search Console query/page performance after Google recrawls the URL.


## Physics calculators — 12 November 2026

- Added 20 standalone physics calculator pages under `/tools/physics/`, with a shared calculation engine, responsive form UI, visible equations, and explicit assumptions/limitations.
- Topics: projectile motion, constant-acceleration kinematics, free fall, 2D vectors, inclined planes with kinetic friction, circular motion, Newton's second law, work/energy/power, perfectly inelastic momentum collision, spring SHM, simple pendulum, waves, approaching-source Doppler effect, Ohm's law, resistor networks, thin lens/mirror, Snell's law, uncertainty propagation, significant figures, and common unit conversion.
- Added homepage Physics directory and sitemap entries; preserved existing tool URLs, canonicals, GA4 ID and Search Console verification.
- Added a Node test script with 20 known-answer benchmarks and seven validation/boundary checks: `node scripts/test-physics-tools.cjs`.
- Model limitations are displayed on each calculator. GitHub Actions run https://github.com/thanos252007-arch/Tolvix/actions/runs/43275149550 completed successfully: the Node test script passed 20 known-answer benchmarks plus invalid-input and valid-boundary checks. The separate live-link audit also passed on the same source generation: https://github.com/thanos252007-arch/Tolvix/actions/runs/43275127491. Live browser interaction, responsive visual review and hands-on mobile testing remain outstanding.
- Formula references: OpenStax University Physics / College Physics: https://openstax.org/books/university-physics-volume-1/pages/preface and https://openstax.org/books/physics/pages/5-key-equations.

### Physics calculator directory cards
- The homepage Physics section displays all 20 calculators as individual responsive tool cards, matching the site's standard tool-card layout.
- Each card includes a linked calculator title, a concise task description, and an Open calculator action.
- The cards are included in the existing searchable tool directory through their `data-search` terms.
- Updated homepage commit: `a376557794bc8cc9e93ce3bafff8c04ec64b302e`.

### Physics section placement correction — 12 November 2026

- Moved the Physics calculators category to appear immediately after **SEO, Writing & Productivity Tools** in the homepage tool directory.
- Preserved all 20 individual calculator cards, links, descriptions, search keywords, styling and standalone calculator pages.
- The homepage overview, guides and FAQ remain after the tool directory. No calculator functionality, metadata, canonical URLs, analytics or sitemap entries were changed.
- Source order verified: SEO tools → Physics tools → homepage overview → guides. This is source-level verification; confirm the live Cloudflare deployment after publishing.

### Physics card arrow cleanup — 12 November 2026

- Removed the manually embedded northeast-arrow icon from each of the 20 Physics card action labels.
- Kept the shared card-button CSS arrow, so each Physics card now displays a single consistent arrow like the rest of the tool directory.
- Verified all 20 Physics action labels contain only “Open calculator” in the HTML; the shared CSS supplies the one arrow. No tool links or calculator behaviour changed.

## Homepage visual refinement and directory consistency — 13 November 2026

- Refined the homepage tool directory with more consistent card spacing, typography, contrast, border treatment, hover/focus feedback and responsive layouts in dark and light themes.
- Kept the existing tool-card DOM order and all category boundaries intact. The desktop directory remains three columns, tablet two columns and narrow mobile one column; Physics remains immediately after SEO, Writing & Productivity Tools.
- Reserved space in card headings for the favorite control, improved card action sizing, and retained the shared single-arrow button treatment.
- Corrected homepage tool-count copy from 57/57+ to 77/77+ to match the 77 tool cards currently listed.
- No tool URLs, calculator code, search behaviour, analytics, canonical metadata or sitemap entries were changed. Source-level checks were run; live visual verification across browsers and devices remains necessary after deployment.

## Premium site-wide experience pass — 13 November 2026

- Added a shared premium visual layer for the homepage, standard tool pages and Physics calculators: deeper obsidian/blue surfaces, improved typography, spacing, controls, result panels, focus states and restrained motion.
- Refined the homepage hero, search field, quick links, trust strip, category navigation and tool cards. Desktop uses three columns, tablet two and mobile one; featured links and saved-tool lists adapt to smaller screens.
- Preserved the existing homepage category DOM order and all tool-card links. Physics remains immediately after SEO & Writing; no card nodes were moved or regenerated.
- Removed a duplicate homepage theme-toggle initializer. The shared `assets/theme.js` remains the single source of theme-toggle creation and preference persistence.
- Preserved the tool search, favourites/recent-tools logic, analytics ID, canonical metadata, tool URLs, sitemap and calculator logic. This is a source-level design update; browser/device visual QA and live deployment confirmation remain outstanding.


## Physics calculator SEO content update (13 November 2026)

Expanded all 20 Physics calculator pages with calculator-specific explanatory content below the working calculator: topic introductions, equations and variable definitions, worked numerical examples, model assumptions/limitations, related physics links, and FAQs. Existing calculator forms, scripts, input identifiers, formulas, canonical URLs, analytics tags, and structured-data blocks were left intact. These are educational explanations of the calculator models, not independent scientific certification. Source-level checks should be followed by browser testing of all calculator inputs and outputs.


## Tool-page SEO audit (13 November 2026)

Audited all 77 tool HTML pages (57 non-Physics tools and 20 Physics calculators). All 57 non-Physics pages checked have a unique page title, meta description, canonical URL, Open Graph title and one H1. Improved the short Word Counter and Text-to-PDF meta descriptions and kept their Open Graph descriptions aligned. The 20 Physics pages now include individual topic explanations, equations, worked examples, model limitations, related links and three FAQs each. This is a source-level HTML audit; browser-based functionality, visual rendering and Search Console indexing still require separate checks.


## PDF Merge usability upgrade — 13 November 2026

- Reworked the PDF Merge workspace with a clear file list, file-size and page-count details, and simple move-up/move-down controls to set merge order.
- Added individual file removal, a custom output filename, and clearer progress/success/error status messages.
- Kept processing in the browser with the existing pinned `pdf-lib` library and retained the existing 50 MB per-file limit.
- Preserved the PDF Merge page URL, canonical metadata, analytics, structured data and existing educational content.
- Source-level implementation only. Verify actual merging, reordered page sequence, malformed/large PDFs, mobile layout and CDN fallback in a real browser after deployment.


### PDF Merge drag-and-drop ordering — 13 November 2026

- Replaced the move-up and move-down arrow buttons with a visible drag handle on each selected PDF.
- Users can drag a file to change the merge sequence; pointer-based dragging is also supported for touch input, while native drag-and-drop supports desktop browsers.
- Individual Remove, Clear and Reset actions remain available. File selection, page-count reading, output naming and merge processing are unchanged.
- Source-level implementation only; verify drag behaviour on desktop and touch devices after Cloudflare deployment.


### PDF Merge reset-button removal — 13 November 2026

- Suppressed the shared advanced-tool Reset button on the PDF Merge page only. Other advanced tools continue to receive their Reset button.
- Kept PDF Merge's Clear action and individual file removal available; drag-and-drop ordering and merge behaviour are unchanged.


## Search-question guide improvement — 13 November 2026

- Rebuilt six existing guides around specific reader questions: GST calculation, loan EMI, percentage calculations, JPG compression, PDF merging and JSON-to-CSV conversion.
- Added two new guides: SPPU SGPA calculation and exam negative-marking calculation. Each has a canonical URL, unique title and description, Article structured data, worked examples, FAQs and a direct link to its matching calculator.
- Added both new guides to the homepage Calculators guide directory and `sitemap.xml`; the guide directory count is now 39 (previously 37).
- The SPPU guide explains the credit-weighted SGPA formula and directs students to the rules for their own programme and pattern instead of assuming one universal grade table. It links to the official SPPU Examination Section.
- Updated the PDF Merge guide to match the current interface: add files in multiple selections, drag to reorder, remove individual files, set an output name and respect the 50 MB per-file limit. It does not describe the removed Reset button.
- Preserved the existing URLs for all six updated guides and retained tool URLs and analytics configuration.
- Source-level checks only; browser rendering, live Cloudflare deployment and Search Console indexing remain to be checked. These changes do not guarantee rankings or traffic.


## Search Console query-led CSV-to-JSON guide update — 13 November 2026

- Evidence supplied from the last-28-days Search Console report: the queries “how to convert csv to json” and “connect csv to json” each recorded one impression; the CSV-to-JSON guide appeared with three page impressions overall.
- Audit finding: the existing guide was approximately 322 words and lacked a concrete CSV input-to-JSON output example. The matching converter already existed at `/tools/csv-to-json.html`.
- Expanded only `guides/convert-csv-to-json.html` with a worked example, explicit conversion steps, CSV formatting checks, output validation guidance and task-specific FAQs. Added contextual links to the converter, JSON Formatter and CSV Viewer.
- Kept the guide URL, canonical URL, and existing converter implementation unchanged. Updated the guide's description, Open Graph description and Article `dateModified` to reflect the expanded content.
- Objective: make the existing guide a more complete answer for CSV-to-JSON informational searches and help readers reach the working converter. This is a relevance and usefulness improvement, not a ranking guarantee.
- Verification: source-level structure and links checked after editing; browser rendering, live Cloudflare deployment and future Search Console performance have not yet been verified.


## Website integrity audit — 14 November 2026

- Rechecked the current `main` branch source for the homepage, sitemap, robots.txt, PDF Splitter, PDF Page Extractor, shared tool scripts, and policy/contact pages.
- Confirmed the sitemap contains 121 URL entries and includes the PDF Page Extractor; `robots.txt` allows crawling and points to the sitemap.
- Confirmed the homepage source retains the GA4 measurement ID `G-WH86KPZW58`, the Search Console verification meta tag, the canonical homepage URL, and the expected category order with Physics immediately after SEO & Writing.
- Confirmed the PDF Page Extractor is implemented in `assets/new-tools.js`; it validates page selections and has a 50 MB input limit. It is a distinct URL but overlaps with PDF Splitter's page-extraction capability. Do not delete or redirect either URL without reviewing Search Console and traffic evidence; consider clarifying the user-facing difference in a future, measured content update.
- The README's prior project-log date was stale; updated it to this audit date. No website page, SEO title, description, canonical, URL, sitemap entry, analytics tag, or tool code was changed in this audit.
- Source inspection is not a substitute for live browser testing. Cloudflare deployment status, mobile rendering, and end-to-end file processing still require live verification.


## Global / US search-intent content update — 15 November 2026

- Expanded five existing guides with practical, globally relevant workflows aligned with common searches: merging PDFs, compressing JPG/images, extracting selected PDF pages, formatting JSON for API debugging, and converting PNG to JPG.
- Added task-specific examples and checks for application document packets, upload requirements, PDF page-number verification, API syntax versus schema validation, and transparent-image background handling.
- Strengthened contextual links from guides to matching Tolvix tools, including the dedicated PDF Page Extractor.
- Reused existing guide URLs; no duplicate guide pages, URL changes, canonical changes, sitemap edits, homepage restructuring, or analytics changes were made.
- This is content alignment, not proof of US search demand or a guarantee of US rankings. Review Search Console's Country and Queries reports over time to measure impressions and clicks from the United States.
- Source files updated: `guides/merge-pdf-files-online.html`, `guides/compress-images-online.html`, `guides/split-pdf-pages-online.html`, `guides/format-json-online.html`, `guides/convert-png-to-jpg.html`.
- Verify the live pages after Cloudflare deployment before requesting indexing.


## US keyword coverage inventory — 15 November 2026

- Audited the repository tree and confirmed 77 individual tool HTML pages across PDF, image, text, SEO, developer, calculator, QR, and Physics categories.
- Added `seo/us-keyword-map.csv` with one primary US-oriented search phrase and related phrase variants for every one of the 77 tools, plus target-market notes.
- Kept India-specific tools such as GST and SGPA marked India-first rather than forcing irrelevant US targeting. General-purpose tools and Physics utilities are mapped for US/global discovery.
- Keyword volume and competition fields are deliberately marked as not yet verified in Google Keyword Planner. Do not treat suggested phrases as measured search volumes. Official US figures must be collected with United States location, English language, Google Search network, and a consistent 12-month period.
- No tool page titles, descriptions, URLs, canonicals, sitemap entries, homepage layout, analytics tags, or tool code were changed in this inventory step.
- Next SEO work: validate keyword demand in batches, compare the map with Google Search Console queries/country data, then improve pages based on actual gaps rather than bulk rewriting.


## US keyword and Search Console opportunity audit — 15 November 2026

- Added `seo/us-keyword-opportunity-audit-2026-11-15.md` with directional US demand signals, the partial Search Console query sample previously supplied, category-level keyword gaps, and a controlled page-improvement workflow.
- Confirmed that the current available Search Console query sample is incomplete: it lacks full page/query/country/position metrics. No false page-to-query matches were made.
- Third-party US keyword reports surfaced some useful PDF and QR demand figures, but these are not a complete, verified 77-keyword Keyword Planner export. Numeric volume status remains unverified for the full inventory.
- No live tool-page content or metadata was changed in this audit. URLs, canonicals, analytics, sitemap, robots.txt, homepage layout and tool functionality remain untouched.
- Next required evidence: export the 77-keyword Google Ads Keyword Planner data and Search Console query/page/country performance data. Only then proceed with small, evidence-backed page batches (up to five pages).

## Official organic-growth strategy — SEO + AEO + GEO (15 November 2026)

Tolvix's official organic-growth strategy is **SEO as the foundation, with AEO and GEO as content-quality and discoverability lenses**. The goal is to make every tool genuinely useful to people and easy for search/answer systems to understand—not to chase AI-specific hacks.

- Completed a read-only source audit of all **77 tool pages** for AEO/GEO readiness. No live website files or deployments were changed during the audit.
- Audit report: `seo/aeo-geo-readiness-audit-2026-11-15.md`.
- Audit findings: all 77 pages have a title, meta description, one H1, and a matching canonical in source; 74 pages have JSON-LD, while 3 do not. Content depth, examples, FAQs, and internal-link depth vary.
- Priority order: (1) validate/add appropriate schema on the 3 pages missing JSON-LD, (2) improve the 20 Physics calculators with clearer variables, units, assumptions, worked examples and relevant links, (3) add useful examples/answers to 12 older utility pages that lack FAQ signals, then (4) keep the remaining 42 pages stable unless Search Console or functional evidence justifies an edit.
- Improvements will be delivered in controlled batches of **no more than five pages**, with a written change list, tool regression checks, canonical/analytics/sitemap checks, and deployment verification between batches.
- Preserve all existing URLs, canonicals, sitemap entries, robots rules, GA4 ID, Search Console verification, and homepage category order. No bulk metadata rewrites or mass schema/FAQ insertion.
- AEO content standard: direct answer, precise tool-specific steps, real input/output examples, accurate limitations and privacy details, and concise answers to genuine user questions.
- GEO content standard: distinctive tested examples, formulas/assumptions, supported formats and limits, transparent data handling, accurate sources for factual claims, and useful links between related tools and guides.
- Do not invent statistics, testing claims, expertise, citations, ratings, reviews or performance promises. No AI citation or ranking is guaranteed.
- Do not create AI-only files, artificial text chunking, or FAQ/schema markup solely as ranking hacks. Structured data must match visible page content.

The audit is repository-source inspection, not a live browser/mobile/Lighthouse test or proof of Google indexing. Confirm Cloudflare deployment and page behavior before publishing any later batch.

### AEO/GEO controlled improvement — Batch 1 (15 November 2026)

Completed source-only improvements to three pages identified in the 77-page audit:

- `tools/text-diff-checker.html`: tool-specific steps, an example, the 200,000-character limit, and the line-based comparison limitation.
- `tools/image-color-picker.html`: exact pixel-sampling steps, supported formats/limits, and colour-profile caveat.
- `tools/word-to-pdf.html`: plain-text workflow, browser print steps, 100,000-character limit, and explicit DOCX limitation.
- Added valid, page-specific `WebApplication` JSON-LD to these three pages. No Offer/price data was invented.
- Verified in repository source: one H1 per page, existing titles/descriptions, unchanged self-canonicals, valid JSON-LD, retained GA4 Measurement ID, and no remaining generic how-to instruction on these pages.
- Tool JavaScript, URLs, sitemap, robots.txt, homepage, analytics configuration and category order were not changed.

**Deployment status:** source commits are on `main`; Cloudflare live deployment and real browser/mobile tool tests remain pending. Do not start Batch 2 until this batch is confirmed live and the three tools pass functional checks.

### AEO/GEO implementation batches 2–3 (15 November 2026)

- Completed source edits across all **20 Physics calculator pages**: replaced repeated generic/occasionally self-referential related-calculator links with three relevant companion links per page plus the Physics directory. Existing formulas, worked examples, assumptions, tool UI, URLs and canonicals were not changed.
- Completed source edits across all **12 older utility pages**: replaced generic “enter information / choose options” steps with instructions matching each tool's visible controls and task.
- Combined with Batch 1, **35 pages received source improvements**; the remaining 42 pages were deliberately left stable because the audit found no clear reason for broad rewrites.
- Re-fetched all 35 edited files from GitHub and checked H1 count, canonical URLs and GA4 ID. Confirmed valid JSON-LD on the three Batch 1 pages, specific steps on the 15 instruction-updated pages, and relevant related-link blocks/no self-links on all 20 Physics pages.
- No JavaScript/tool logic, page URLs, canonical tags, title/meta tags, sitemap, robots.txt, homepage, analytics configuration or category order were changed.
- The live site could not be verified with the available page checker during this run. Confirm Cloudflare's deployment of the latest `main` commit and manually test representative tools on desktop/mobile before making further SEO changes. These source commits must not be described as a verified live deployment.
- Full audit and page-by-page scope: `seo/aeo-geo-readiness-audit-2026-11-15.md`.


## Search Console 404 review — 16 November 2026

- Reviewed the two reported URLs against the current repository and sitemap.
- `/tools/url-encoder.html` is a legacy path. The current tool page is `/tools/url-encoder-decoder.html`, which is already listed in the sitemap. Added a permanent HTTP 301 redirect in `worker.js` from the old path to the current canonical path; query strings are preserved.
- `/tools/ai-detector.html` does not exist in the current repository and is not listed in the sitemap. No equivalent AI-detector page was found to redirect to. It should remain a genuine 404 if the tool was intentionally retired; do not redirect it to an unrelated page just to clear Search Console.
- Source commit for the redirect: `01de83b1f423dc66c41a9636a63871c7bcf72ce1`.
- **Deployment/live verification pending:** this GitHub commit must reach the Cloudflare Worker before the 301 takes effect. Then test the old URL for a 301 to the canonical URL and confirm the canonical page returns 200. The retired AI-detector URL should return 404. Search Console may take time to refresh after Google recrawls.


## Homepage SEO audit fixes — 16 November 2026

A targeted source-level update was made to the homepage after reviewing a third-party SiteAutopilot report. The report's 76/100 score is a vendor-specific diagnostic, not a Google score, and a 100/100 result is not guaranteed.

- Shortened the homepage title from 74 characters to 53: `77+ Free Online Tools for PDF, Images & Text | Tolvix`.
- Added a static `rel="icon"` reference to the existing root `/favicon.svg` (the homepage previously injected the favicon with JavaScript only).
- Added Open Graph image metadata using the existing Tolvix brand mark; social-platform preview rendering still needs external validation.
- Expanded the homepage JSON-LD graph with accurate `Organization` data, linking the existing WebSite entity to the publisher. No physical address, phone number, email, reviews or ratings were invented.
- Added `FAQPage` structured data matching the four questions and answers already visible on the homepage; visible FAQ copy was not changed.
- Preserved the homepage canonical URL, existing Google Analytics measurement ID, Search Console verification, robots directives, sitemap, tool URLs, guide URLs and existing page content.

**Source validation:** the updated homepage was re-fetched from GitHub; title length, static favicon link, Open Graph image tag, parseable JSON-LD, Organization and FAQPage entities, visible FAQ section, canonical URL and GA4 ID were checked. This is not a live Cloudflare deployment check, a Google Rich Results eligibility guarantee, or a full browser/performance/accessibility audit. Do not chase a third-party 100/100 score by adding irrelevant schema or changing content solely to satisfy its proprietary rubric.


## Social preview logo correction — 18 November 2026

The homepage Open Graph and Twitter image references now point to the high-resolution official Tolvix mark at `/assets/tolvix-mark.svg?v=2` rather than the 64×64 favicon. The image metadata identifies the 1028×1028 SVG mark and uses a versioned URL to help social crawlers fetch the updated artwork instead of a previously cached thumbnail. Twitter card metadata now requests a large image preview. The actual preview still depends on Cloudflare deployment and each platform refreshing its cache; the live social preview has not yet been verified.


## Homepage PDF discovery links — 18 November 2026

Added contextual links in the homepage PDF category introduction to four existing, sitemap-listed guides: merge PDF files, split PDF pages, convert PDF to images, and add page numbers to a PDF. This improves the path between the tool directory and relevant instructional content without changing tool URLs, guide URLs, canonicals, sitemap entries, analytics, or the homepage category order. Source edit committed to `main`; Cloudflare deployment and live rendering remain unverified. This is a discovery/usability improvement, not a promise of immediate ranking or traffic gains.


## Focused SEO update — 18 November 2026

Added FAQPage JSON-LD to four existing high-impression pages: PDF Split, Add Page Numbers to a PDF, GST calculation guide, and Robots.txt Generator. Each structured-data question and answer matches Q&A content already visible on that page; no new FAQ claims or unsupported facts were introduced. The homepage already contains Organization and FAQPage JSON-LD, so no duplicate homepage schema was added. The homepage title is already within the commonly used 70-character audit threshold; no title, URL, canonical, sitemap, analytics, tool logic, or page copy was changed in this update. Source checks confirmed valid JSON-LD, existing self-canonicals and GA4 measurement ID on all four edited pages. FAQ rich-result display and ranking gains are not guaranteed; Google limits FAQ rich results in many site categories. Source changes are committed to `main`; live Cloudflare deployment still needs confirmation.

SEO freeze begins after this release: no further SEO/content/schema changes for 7 days (through 25 November 2026), unless a critical technical defect is found.


## Homepage visual refinement — 18 November 2026

- Added a dedicated homepage-only stylesheet at `assets/home-polish.css` to refine the Midnight Sapphire / Aurora Glass visual direction.
- Improved the hero hierarchy, blue-lit background, search field, primary actions, quick-tool preview, trust strip, popular-tool tiles, category navigation, tool cards, guide cards and FAQ panel.
- Added responsive layouts for tablet and mobile, plus matching light-theme surfaces and reduced-motion handling.
- Kept tool-page styling isolated from the new homepage stylesheet; no tool JavaScript or tool-page files were changed.
- Preserved homepage text, tool links, guide links, category order, title/description, canonical URL, structured data, GA4 Measurement ID and sitemap source.
- Source commits: `97c57e8f548a8e4dd800ce4eef37aa18b6d3496a` (stylesheet), `a37bf88540be592d07b7223566ffa15d08918160` (homepage stylesheet link).
- This is a source-level visual update. Cloudflare deployment and real desktop/mobile visual testing still need confirmation; do not mark the live site as verified until checked after deployment.


### Ultra-premium homepage finishing pass — 18 November 2026

- Added a restrained orbital halo behind the hero, refined hero spacing and typography, polished the quick-tool preview, and introduced subtle surface depth and interaction details.
- Improved focus-visible states and reduced-motion behavior; the animated sheen is disabled for reduced-motion preferences and on small screens.
- Kept the update in the homepage-only stylesheet. No tool functionality, page content, URLs, canonicals, analytics, sitemap, or category order changed.
- Commit: `17bb3f470e3e67c094550eddbffe3bbcdb089928`.
- Source update only; verify Cloudflare deployment and inspect the live desktop/mobile layout before considering it complete.


### Signature homepage polish — 18 November 2026

- Added a final restrained interaction layer to the homepage: refined hero/search focus treatment, subtle perspective on the quick-tool preview, delicate card-edge highlights, and more tactile category navigation.
- Kept the treatment responsive and disabled perspective effects where reduced motion or small screens call for a calmer experience.
- CSS-only homepage update. No page copy, URLs, canonicals, structured data, analytics, sitemap, category order, or tool behavior changed.
- Commit: 93ade3c6fedb3cb93f593eeadee1460d9f3df3a7.
- Source update only; Cloudflare deployment and live desktop/mobile rendering still require verification.


### Atelier visual direction — 18 November 2026

- Added a more deliberate premium editorial treatment to the homepage: stronger typography and whitespace, restrained monochrome surfaces, crisp navigation, refined tool cards and a calmer high-contrast CTA system.
- Kept the established black/white identity with a cool blue accent; retained responsive layouts and light-theme overrides.
- Homepage stylesheet only. No page copy, SEO metadata, URLs, canonicals, structured data, analytics, sitemap, category order or tool behavior changed.
- Commit: 2eb81f76ed0ca63c1b225feccd75c72040fab720.
- Source-level change only. Cloudflare deployment and visual verification on desktop/mobile are still outstanding.


## Chemistry tools expansion — 18 November 2026

- Added a dedicated Chemistry category with 20 tool pages under `/tools/chemistry/`, using shared client-side calculation logic and responsive styling.
- Tools: Periodic Table Explorer, Molar Mass, Mole, Molarity, Dilution, pH, pOH, Density, Ideal Gas Law, Combined Gas Law, Stoichiometry, Limiting Reactant, Theoretical Yield, Percent Yield, Percent Composition, Empirical Formula, Molecular Formula, Concentration Converter, Oxidation Number Helper and Electron Configuration.
- Preserved existing tool paths, canonical URLs, GA4 measurement ID, Search Console verification and the Physics category position. Chemistry is inserted immediately before Physics.
- Added all 20 canonical chemistry tool URLs to the sitemap.
- The calculators disclose their assumptions. Formula parsing supports element symbols, nested parentheses/square brackets and hydrate separators. Electron configuration is explicitly limited to neutral atoms Z=1–54; pH/pOH use ideal dilute-solution approximations; ppm conversion uses the dilute aqueous mg/L approximation.
- This feature is on a review branch and is not deployed. Do not describe these educational calculators as laboratory-grade or independently validated.

### Chemistry QA follow-up — 18 November 2026

- Added Node.js regression tests for the production formula parser, including H2O, Ca(OH)2, CuSO4·5H2O, Al2(SO4)3, K4[Fe(CN)6], C6H12O6, nested groups, hydrates and invalid formula rejection.
- Static source checks confirm all 20 pages have matching tool IDs, one H1, their canonical URL, the existing GA4 measurement ID and the shared calculator script.
- Hardened formula validation against empty groups, oversized hydrate multipliers and repeated element entries; corrected the molecular-formula mass input label and reset behavior for unknown-variable calculators.
- Added a GitHub Actions workflow to run the formula-parser regression tests on pushes to this feature branch and pull requests targeting main.
- GitHub Actions regression suite passed: 36 Node.js tests covering six reference molar masses, nested/hydrate formula parsing, invalid formulas, all 19 calculator known-answer scenarios, select defaults and rendering all 118 periodic-table elements. JavaScript syntax check passed.
- Still required before merge: the GitHub Actions run must pass, and every calculator needs interactive browser testing (including mobile layout, reset behavior, invalid inputs and known-answer calculations). No browser-level test has been claimed yet.
- The feature remains on `feature/20-chemistry-tools`; no merge to `main` and no Cloudflare production deployment have been performed.


## 100-tool milestone — 18 November 2026

- Added three new tools, taking the homepage directory from 97 to **100 tools**: AI Background Remover, Currency Converter and Text to Speech.
- Added the three tool cards to the existing Image, Everyday & Security, and Text categories; added all three canonical tool URLs to `sitemap.xml`.
- AI Background Remover uses Transformers.js with the Apache-2.0 ORMBG ONNX model. Model/runtime downloads happen in the browser; the selected image is processed on-device. The first model download is large. Review model/runtime notices before redistribution.
- Currency Converter retrieves a public USD-based reference rate table from open.er-api.com. Rates are informational, not guaranteed transaction quotes; provider availability and update timing can vary.
- Text to Speech retains browser-native playback and adds a local AI MP3 generator using Kokoro-82M and lamejs, with American and British English female/male voices. The generated audio is encoded as an actual MP3 in the browser; text is not sent to a Tolvix TTS server. First use downloads an approximately 90 MB model. Browser-level verification is required.
- Preserved existing tool URLs, canonical URLs, GA4 Measurement ID `G-WH86KPZW58`, existing categories, and the Physics category position. Homepage SEO title/description metadata were left unchanged during the current SEO freeze.
- QA status: source-level link/count/sitemap checks are included in this change. Real-browser tests are still required for AI model loading and segmentation, live currency API/CORS, and device-specific speech voices. Do not mark these three tools as fully browser-tested until those checks pass.


## Background remover compatibility fix — 19 November 2026

- Replaced the incompatible Orangebot ORMBG export, whose ONNX graph triggered the browser runtime's unsupported `ceil_mode` MaxPool error, with the browser-compatible `d30social/ormbg-ortweb` export.
- Switched to the documented Transformers.js `image-segmentation` pipeline and now composites the returned grayscale foreground matte as the alpha channel of the original image before exporting PNG. This corrects the previous assumption that the model returned an RGBA cutout.
- Uses the WASM CPU backend with fp32 for compatibility on browsers where WebGPU is unavailable. The model download is approximately 168 MB; first use can be slow and memory-intensive. Subsequent visits may use the browser cache.
- Updated visible model attribution to the Apache-2.0 browser-compatible export and disclosed the larger first-download size.
- Preserved the tool URL, canonical URL, title, description, structured data, analytics ID, sitemap and all unrelated pages. No SEO metadata was changed.
- **Verification status:** source code updated on branch `fix/background-remover-ormbg-web-compat`. This is not yet merged or deployed, and real-browser inference/export testing is still required. Do not call the tool fixed until the live page successfully removes a background and downloads a transparent PNG.


## Background remover input compatibility follow-up — 19 November 2026

- Fixed a browser runtime error caused by passing an `ImageBitmap` object directly to the Transformers.js v3 image-segmentation pipeline. The documented input types include `RawImage`, Blob, URL/string and canvas, not ImageBitmap.
- The selected image is now drawn to a temporary canvas and converted with `RawImage.fromCanvas()` before inference. This is a targeted input-adapter correction; it does not change the model, SEO metadata, canonical URL, analytics, sitemap or other tools.
- **Verification status:** source patch prepared on branch `fix/background-remover-rawimage-input`; JavaScript syntax and actual browser inference/export still need validation. Do not describe the live tool as fixed until a real PNG output is produced.


### Background remover RawImage scope correction — 19 November 2026

- Fixed a JavaScript scope error in the prior input-adapter patch: `RawImage` had been declared inside `getSegmenter()` but referenced by the separate button-click handler, causing `RawImage is not defined` at runtime.
- The imported class is now assigned to a module-level `RawImageClass` variable and used by the click handler to create the model input with `RawImageClass.fromCanvas(inputCanvas)`.
- This corrects the undefined-variable error only. Actual model download, inference, transparent PNG output and live Cloudflare deployment remain unverified until tested in a browser.


## Currency converter connectivity fix — 19 November 2026

- Diagnosed the live converter's `Failed to fetch` symptom against the production source: its request targets `https://open.er-api.com/v6/latest/USD`, but the site's global Content-Security-Policy `connect-src` allowlist did not include `https://open.er-api.com`. Browsers block the request, and JavaScript reports a generic fetch failure.
- Added only the exchange-rate API origin to `connect-src` in `_headers`. The converter's API URL, conversion logic, page URL, canonical URL, SEO metadata, sitemap and GA4 Measurement ID remain unchanged.
- The endpoint is a public USD-based reference-rate feed and provides browser CORS access; it updates periodically rather than being a real-time trading feed. Attribution remains required by the provider.
- Verification still required after deployment: open the live converter in a normal browser, confirm the rate timestamp appears, convert USD to INR, and check the browser console/network panel. This repository change alone does not prove Cloudflare has deployed it or that a user's network can reach the provider.


## Text to Speech MP3 generator — 19 November 2026

- Added a separate Generate MP3 section while retaining browser-native Speak/Pause/Resume/Stop controls.
- Added 12 AI English voice choices: American and British accents, female and male character voices.
- Uses Kokoro-82M through browser-based `kokoro-js` (q8/WASM), then encodes PCM audio into a real MP3 with lamejs.
- Synthesis runs locally after model download; text is not sent to a Tolvix TTS server. First model download is approximately 90 MB and may be cached by the browser.
- Preserved tool URL, canonical URL, SEO title/description, GA4 Measurement ID, sitemap and original device voice selector.
- QA is pending real-browser checks for CDN loading, model inference, voice playback, MP3 file decoding and desktop/mobile behavior.


## Text to Speech controls update — 19 November 2026

- MP3 generation no longer starts a file download automatically. It creates the audio, displays an in-page preview, and reveals a separate **Download MP3** button for an explicit user action.
- Added Slow (0.7×), Normal (1.0×) and Fast (1.5×) speaking-speed presets. Presets update the shared speed control used by browser playback and AI MP3 generation; the slider remains available for fine adjustment.
- Existing tool URL, metadata, analytics and voice choices remain unchanged.


## AI Voice Generator simplification — 20 November 2026

- Replaced the previous combined Text to Speech page with a focused **AI Voice Generator** experience. The browser/operating-system Text-to-Speech converter and its Speak/Pause/Resume/Stop controls have been removed.
- Kept the browser-based Kokoro AI voice engine and the available American/British English female and male voices.
- Added three AI speaking-speed presets: Slow (0.7×), Normal (1.0×) and Fast (1.5×).
- The user now generates the audio first, previews it in the audio player, and clicks a separate **Download MP3** button to save it. Generation does not auto-download.
- Preserved the existing page path and canonical URL (`/tools/text-to-speech.html`) and GA4 Measurement ID (`G-WH86KPZW58`). Updated the page title, description and structured-data name to describe the AI Voice Generator accurately.
- Fixed the page script as part of the simplification. The source is committed on a feature branch; real-browser generation, preview and download QA is still required after deployment. Do not mark the feature as live-tested until that check is completed.


## AI tool loading experience — 20 November 2026

- Added matching premium, animated loading panels to the AI Voice Generator and AI Background Remover so users receive clear visual feedback during long-running browser AI tasks.
- The panels use a rotating orbit, animated audio/equalizer bars and an indeterminate progress sweep, with stage-specific messages for model setup, generation/inference and MP3/PNG preparation. No fake percentage progress is shown.
- Loading indicators appear only while work is in progress and are hidden on success, error or clear. Status messages remain available to assistive technology, and animations respect `prefers-reduced-motion`.
- Preserved both tool URLs, canonical URLs, SEO metadata, structured data, GA4 Measurement ID, existing model/runtime choices and tool workflows. No sitemap or homepage changes.
- Source changes are on branch `polish-ai-tool-loading-states`; real-browser testing and Cloudflare deployment verification are still required. Do not claim the live experience is verified until both tools are tested in a browser.


## Photo-themed background remover loading animation — 20 November 2026

- Replaced the generic spinner/equalizer artwork on the Background Remover only with a photo-frame illustration: a miniature landscape and subject silhouette, animated scanning beam, transparency-style checkerboard frame and subtle sparkle.
- Kept the existing stage-specific loading messages, indeterminate progress indicator, reduced-motion support, accessibility status text and success/error behavior.
- The AI Voice Generator loading animation is unchanged. Preserved the Background Remover URL, canonical, SEO metadata, structured data, GA4 ID and image-processing workflow.
- Source update is isolated to `tools/background-remover.html` plus this README entry. Real-browser visual QA and Cloudflare deployment verification remain pending.


## Homepage accuracy correction — 20 November 2026

- Standardized the homepage title, meta description, Open Graph title/description and visible directory references on the verified count of **100 tool cards**.
- Corrected the introductory guide reference to **39 guides**, matching the 39 unique guide URLs listed in the homepage guide directory.
- Reworded the hero preview privacy note so it does not imply that every tool processes data locally. It now explains that many tools run in the browser, while some use disclosed third-party services, and directs visitors to each tool's privacy details.
- Kept the existing privacy section's explicit disclosure that the QR Code Generator sends entered text or URLs to its third-party QR service.
- Preserved all tool and guide URLs, canonical URL, structured data, GA4 Measurement ID, sitemap, directory contents and tool behavior. No tool page or SEO URL was changed.
- Source verification: counted 100 homepage tool cards and 39 unique guide links after the edit; confirmed the inconsistent 77+ and 37 references are gone. Live Cloudflare deployment and browser rendering still require verification.


## Full-site audit follow-up — 20 November 2026

- Repository inventory: 180 tracked files, including 147 HTML documents, 100 tool pages and 39 guides.
- Sitemap inventory: 145 URLs, including all 100 tool pages and all 39 guide pages; no tool or guide HTML files were omitted from the sitemap.
- Found and corrected a CI audit defect: `scripts/live-link-audit.py` still hard-coded the old totals (57 tools, 37 guides, 94 combined), so the audit failed after the site expanded. The check now validates non-empty sitemap sections and compares homepage-linked paths against sitemap paths instead of fixed counts.
- Post-merge live verification passed: 145 sitemap URLs (100 tool pages and 39 guides), all 139 tool/guide pages returned HTTP 200, and 3,053 internal link/resource references across 157 unique destinations passed. The www host also resolved to the canonical apex domain. The historical secret scan and chemistry regression workflow also passed.


## Automated browser QA — 20 November 2026

- Added `scripts/playwright-tool-smoke.cjs`, `scripts/playwright-tool-functional.cjs` and the `Tolvix functional browser smoke tests` GitHub Actions workflow.
- The runner discovers every `/tools/` URL directly from the live sitemap, then checks each discovered page in Chromium, Firefox and WebKit at desktop width; Chromium also checks a 390px mobile viewport.
- Checks include HTTP response, page title, visible H1/body content, horizontal overflow, uncaught JavaScript exceptions, and a record of visible form controls, file inputs and download links.
- Detailed per-page results are uploaded as a GitHub Actions artifact, including browser console errors.
- Added real interaction tests for representative text tools and calculators, all 20 physics calculators and all 19 chemistry calculators. The suite includes invalid JSON/calculator inputs, invalid chemistry formulas, zero-current rejection, malformed image/PDF inputs, oversized background-removal file rejection, AI voice speed/empty-input controls, valid image/PDF fixtures and non-empty image/PDF downloads. It also exercises HTML/CSS/JS minifiers, number-base conversion and URL encoding.
- **Important scope:** the semantic suite covers the named test cases and categories; it does not yet prove every possible input, maximum-size file, all file formats, or the AI model's full generation path. Large-file limits and AI voice/background-removal model workflows still need dedicated realistic tests. The report must be reviewed for each failure; a page opening successfully is not proof of a correct result.


### Browser QA finding and fix — 20 November 2026

- The first complete 100-tool browser run reached all 100 sitemap entries and completed 400 page checks (100 per desktop browser plus 100 Chromium mobile checks).
- It found a real uncaught JavaScript error on the 18 advanced image/PDF/minifier/converter pages: the shared quality layer referenced the private `id` variable from another IIFE. The fix uses the current app's `data-tool` identifier instead, preserving tool behavior and page URLs.
- **Final result:** the corrected source passed the full browser suite before merge: 400 visits across 100 tool pages (Chromium, Firefox, WebKit desktop and Chromium mobile), with zero smoke-test failures. The complete semantic suite passed **84/84 tests**, including all 20 physics calculators, all 19 chemistry calculators, invalid-input cases and the configured image/PDF processing fixtures and downloads.

- Browser QA now serves the proposed repository version locally for pull-request tests, so code fixes are tested before merge instead of accidentally testing only the old production deployment. After merge or manual dispatch, the workflow also runs the page-level browser suite against `https://tolvix.in` to verify the deployed site.
- Future QA runs trigger when any file under `tools/**` or `assets/**` changes, as well as when the QA scripts or workflow change.


## Final browser QA and merge — 20 November 2026

- Pull request [#19](https://github.com/thanos252007-arch/Tolvix/pull/19) was squash-merged to `main` (merge commit: `2c013e1205c7bb6616e5fb1e4174a590d426f667`).
- The pre-merge source verification completed successfully: **400/400 browser page visits**, covering all 100 sitemap tool pages in Chromium, Firefox and WebKit desktop plus Chromium mobile; **0 smoke-test failures**.
- The functional browser suite completed successfully: **84 passed, 0 failed**. Coverage included representative text tools/calculators, all 20 physics calculators, all 19 chemistry calculators, invalid-input handling, URL/base conversion, minifiers, image/PDF fixtures and download checks, malformed file rejection, AI voice control validation and oversized background-remover upload rejection.
- The shared advanced-tool JavaScript exception was fixed in `assets/advanced-tools.js`; the final pre-merge browser suite detected no uncaught page errors in the tested matrix.
- Scope limitation: this is a strong automated regression suite, not exhaustive proof of every possible input, maximum supported file size, every file format, every mobile device/browser, or full AI model inference. Those remain candidates for dedicated testing.
- Post-merge GitHub Actions workflows were triggered for production browser verification, live link audit and historical secret scan. Their live/deployment results must be read from their run summaries; a successful pre-merge source test alone does not establish Cloudflare deployment completion.


## Security and reliability hardening — 25 November 2026

- Added browser-stability limits to the PDF Merge tool: a maximum of 20 selected PDFs, 100 MB combined input, and 500 total pages. Existing per-file PDF size validation remains in place.
- Marked the custom 404 page as `noindex,follow` in its HTML metadata and added an `X-Robots-Tag: noindex` response header rule so missing URLs are less likely to appear in search results.
- Existing security headers, Cloudflare static-asset hosting, and automated browser tests were reviewed and retained; no database or paid monitoring service was added because Tolvix currently has no account/database backend and those services require separate setup.
- Validation status: the Playwright functional browser workflow was triggered by the PDF Merge change and was still running when this note was written. Check the GitHub Actions run before treating the change as fully browser-tested or the latest Cloudflare deployment as verified.


## AI Voice Generator voice catalogue expansion — 27 November 2026

- Expanded the American English voice selector from 8 to all 20 preset voices available in the current Kokoro-82M model: 11 female and 9 male.
- Added Alloy, Aoede, Jessica, Kore, Nova and River to the American female group; added Echo, Eric, Liam, Onyx, Puck and Santa to the American male group.
- Retained the existing British English voice choices, browser-local synthesis, q8/WASM model, MP3 encoding, 5,000-character input cap and speed presets.
- This is 20 American voices, not 50. The current model's published catalogue does not provide 50 American presets; reaching 50+ would require evaluating and integrating another compatible voice model or service.
- Source update committed directly to `main`. Real-browser QA is still required to confirm each newly added voice generates and plays correctly on supported devices.


## AdSense quality improvement batch — 29 November 2026

- Prepared a separate, non-production quality batch covering tool-specific FAQs on 20 Physics calculators, 12 previously identified thin utility pages and 10 Chemistry calculators.
- The batch preserves existing page URLs, titles, canonicals, calculations, analytics and homepage layout.
- Scope, changed pages, uncompleted checks and release gates are documented in [the AdSense quality improvement report](seo/adsense-quality-improvement-batch-2026-11-29.md).
- This work is not deployed and does not represent AdSense approval. The 39-guide review, current-branch browser/mobile tests and AdSense CSP validation remain release gates.


## Guide-content remediation — 29 November 2026

- Rewrote the 12 previously identified repetitive guide pages with subject-specific workflows, worked examples, edge cases, FAQs and accurate limitations.
- Expanded all 8 of the previously under-300-word guides; their updated main-article word counts are approximately 466–597 words.
- Verified instructions against the current tool HTML and JavaScript for number-base conversion, discount calculation, PNG-to-JPG conversion, password generation, image cropping/resizing, PDF metadata editing, literal text replacement, image-to-Base64 conversion, CSS/HTML/JavaScript minification and duplicate-line removal.
- Corrected related tool-page instructions where they contradicted implementation (including exact duplicate-line matching, coordinate-based crop output, number-base inputs, PNG-to-JPG limits, and minifier implementation details).
- Updated guide Article dateModified metadata and visible review dates to 29 November 2026. Existing guide URLs, titles, descriptions and canonical URLs were retained.
- Work is on the non-production branch adsense/quality-readiness-2026-11-29; no production deployment or merge was performed. The updated branch still requires a fresh Playwright run and manual review before merge.
