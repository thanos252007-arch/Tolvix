# Tolvix 39-guide content audit — 2026-11-29

## Scope
Reviewed the main/article text, headings, examples, FAQs, workflow instructions and related-tool references of all 39 HTML guides on branch adsense/quality-readiness-2026-11-29. Word counts are approximate extracted article counts. This is a content review, not a plagiarism scan, legal review, live production check or search-performance analysis. No guide page content was changed.

## Executive result
39/39 guides inspected. Overall quality is mixed; the guide library should not yet be described as consistently high-value.

Strengths: multiple guides contain practical worked examples, formulas, decision criteria, troubleshooting and safety/privacy caveats. The strongest include JSON formatting, PDF merge, CSV-to-JSON, QR codes, image compression/resizing, GST, EMI, percentages, negative marking, SGPA and essay word-count guidance.

Main weaknesses:
- 12 guides visibly reuse a generic checklist (read instructions, keep a copy, use the tool, check output) rather than giving subject-specific instructions.
- 8 guides are under 300 words and need substantive expansion, not padding.
- Some guides do not fully document exact tool controls, supported inputs, edge cases or limits. Verify every tool-specific statement against the actual implementation.
- A heading or FAQ count does not itself make a page useful; FAQs should answer specific user problems.

## Guide-by-guide findings

| # | Guide | Approx. words | Assessment and required improvement |
|---:|---|---:|---|
| 1 | add-page-numbers-to-pdf | 656 | Good. Add a worked example for skipping a cover or continuing numbering; verify placement controls. |
| 2 | add-text-to-pdf | 486 | Good. Clearly distinguishes overlays from editing/OCR; document actual page and placement controls. |
| 3 | add-watermark-to-pdf | 440 | Good. Strong non-security warning; state opacity, rotation and page-range capabilities only if supported. |
| 4 | binary-decimal-hex-explained | 389 | Needs work. Replace generic checklist; add hex-to-binary example and signed/fixed-width distinction. |
| 5 | calculate-discounts-and-markups | 285 | High priority. Add reverse-discount formula, sequential discount example and markup-vs-margin worked example. |
| 6 | calculate-gst-india | 564 | Good with specialist caveat. Add dated authoritative GST references; keep rates explicitly illustrative. |
| 7 | calculate-loan-emi-india | 586 | Good. Add reproducible calculation table and explain fees, changing rates and lender schedule differences. |
| 8 | calculate-percentages | 548 | Good. Add compact formula summary and clarify zero-baseline limitations. |
| 9 | compress-images-online | 774 | Good. Verify output formats and quality settings match the live tool. |
| 10 | convert-csv-to-json | 793 | Good. Add examples for quoted commas, escaped quotes, blank cells and duplicate headers. |
| 11 | convert-images-to-pdf | 476 | Good. State exact supported formats, page-size behavior, ordering and limits. |
| 12 | convert-json-to-csv | 608 | Good. Specify accepted JSON shapes and actual handling of nested/missing keys. |
| 13 | convert-pdf-to-images | 484 | Good. Add exact resolution, page limits and memory caveats from implementation. |
| 14 | convert-png-to-jpg | 428 | Needs work. Replace generic checklist; add transparent-background example and quality/file-size trade-off. |
| 15 | create-and-test-qr-codes | 705 | Good. Add measurable scan test checklist: contrast, quiet zone, print size and multiple devices. |
| 16 | create-strong-passwords | 378 | Needs work. Explain length, password-manager workflow and generator privacy accurately; avoid unsupported randomness claims. |
| 17 | crop-vs-resize-images | 270 | High priority. Add worked aspect-ratio example and practical crop-vs-resize decisions. |
| 18 | edit-pdf-metadata | 271 | High priority. Add field examples and distinguish metadata from visible text, comments, attachments and redaction. |
| 19 | estimate-reading-time-for-articles | 474 | Good. Add formula/rounding examples and treatment of code, headings and images. |
| 20 | find-and-replace-text | 273 | High priority. Add case/whole-word examples, regex-vs-literal distinction and match-count validation. |
| 21 | format-json-online | 1,047 | Strong. Good examples and syntax/schema distinction; verify privacy and tool claims. |
| 22 | free-online-developer-tools-workflow | 632 | Good. Add one complete input-to-validated-output workflow and reduce overlap with standalone guides. |
| 23 | html-meta-tags-guide | 477 | Good. Add complete HTML head example and validation checklist; do not imply rankings are guaranteed. |
| 24 | image-to-base64-data-url | 285 | High priority. Add data-URL anatomy, size expansion, MIME example and why Base64 is not encryption. |
| 25 | javascript-regex-testing-guide | 449 | Good. Add positive/negative test cases and escaping pitfalls. |
| 26 | jpg-vs-png-vs-webp | 570 | Good. Add a decision matrix and relevant compatibility/animation/metadata trade-offs. |
| 27 | markdown-table-howto | 445 | Good. Add complete rendered example and renderer/mobile limitations. |
| 28 | merge-pdf-files-online | 769 | Strong. Verify repeated file selection and ordering instructions against current UI. |
| 29 | minify-css-safely | 388 | Needs work. Replace generic checklist; add realistic example and visual regression/source-map checks. |
| 30 | minify-html-safely | 269 | High priority. Add whitespace-sensitive examples (pre, textarea, inline content) and validation steps. |
| 31 | minify-javascript-safely | 263 | High priority. Add before/after example, parser/minifier distinction and regression tests. |
| 32 | negative-marking-calculation | 667 | Strong. Add a fractional penalty example; keep unanswered/negative-total rules exam-specific. |
| 33 | remove-duplicate-lines | 277 | High priority. Add exact-vs-case-insensitive examples, whitespace rules and preserve-first-order example. |
| 34 | resize-images-for-web | 627 | Good. Add srcset/device-pixel-ratio guidance and CSS-vs-pixel-size distinction. |
| 35 | robots-txt-setup-guide | 474 | Good, needs technical verification. Add multiple user-agent example and test against official crawler documentation. |
| 36 | sgpa-calculation-sppu | 704 | Strong with specialist caveat. Add dated official SPPU references and full credits/grade-points calculation table. |
| 37 | split-pdf-pages-online | 619 | Good. Add page-range examples and verify output naming/limits against tool. |
| 38 | utm-campaign-tracking-guide | 490 | Good. Add complete tagged URL and GA4 attribution caveats. |
| 39 | word-count-for-essays | 570 | Good. Add a worked revision showing how to add evidence instead of filler. |

## P0 remediation: generic checklist pages
The following 12 pages contain a visibly generic checklist pattern that should be replaced with topic-specific workflows, examples, failure cases and output checks:
- binary-decimal-hex-explained
- calculate-discounts-and-markups
- convert-png-to-jpg
- create-strong-passwords
- crop-vs-resize-images
- edit-pdf-metadata
- find-and-replace-text
- image-to-base64-data-url
- minify-css-safely
- minify-html-safely
- minify-javascript-safely
- remove-duplicate-lines

## P0 remediation: shortest pages
Eight guides are under 300 words: calculate-discounts-and-markups (285), crop-vs-resize-images (270), edit-pdf-metadata (271), find-and-replace-text (273), image-to-base64-data-url (285), minify-html-safely (269), minify-javascript-safely (263), remove-duplicate-lines (277). Expand only with useful subject-specific detail; do not target an arbitrary word count.

## P1 accuracy and evidence
- Verify every tool workflow against current HTML/JavaScript controls and behavior before publishing.
- Add authoritative maintained references for specialist claims: SPPU rules, GST, robots.txt, browser/format compatibility and security recommendations.
- Add effective dates or programme/pattern context where rules can change.
- Avoid unsupported guarantees such as secure, private, official, best or guaranteed ranking outcomes.
- Clearly separate what Tolvix does from what users must verify with an institution, lender, tax authority or recipient.

## Recommendation
Do not yet call the 39-guide library fully AdSense-ready. Keep existing URLs and titles stable. Fix the 12 boilerplate pages first, prioritizing the 8 under-300-word guides. Then run a factual/tool-behavior verification pass and complete mobile/navigation checks. This audit does not predict or guarantee AdSense approval.