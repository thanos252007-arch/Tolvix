# Tolvix tool-page editorial review — 10 December 2026

## Scope and method

Reviewed the visible main content for all 100 HTML tool pages in `tools/`. The review considered the page's stated task, instructions, formula or workflow explanation, worked example, FAQs, assumptions, limitations, privacy claims and related links. Pages were compared within their tool category to identify generic copy that did not explain the specific tool.

This is an editorial source review, not a claim that every tool has been independently validated against every possible input or tested on every device. Functional behavior is covered separately by the Playwright suite.

## Summary

- **100/100 tool pages reviewed.**
- **11 chemistry pages** had already received substantive content improvements in earlier work; those improvements were checked again.
- **9 remaining thin chemistry pages** were expanded in this review with a distinct worked example and three task-specific FAQs each.
- **11 image/PDF pages** had a generic “choose a file / select options” instruction replaced with accurate task-specific steps.
- **80 other tool pages** already contained distinct, useful explanations, examples or limitations. They were left unchanged to avoid unnecessary copy rewrites.
- Thirteen tool/guide privacy disclosures were corrected to reflect that GA4 loads only after an explicit analytics opt-in.
- Eleven repeated conversion disclaimers were replaced with limitations specific to each image/PDF operation.

## Pages expanded during this review

| Page | Editorial action |
|---|---|
| `tools/chemistry/combined-gas-law.html` | Added a constant-temperature example, absolute-pressure guidance and phase-change limitations. |
| `tools/chemistry/concentration-converter.html` | Added molarity-to-g/L worked conversion and clarified mass-based ppm versus dilute aqueous mg/L. |
| `tools/chemistry/dilution.html` | Added a stock-solution preparation example and clarified final volume and solute conservation. |
| `tools/chemistry/electron-configuration.html` | Added chlorine's 17-electron configuration example and shell/subshell and ion limitations. |
| `tools/chemistry/empirical-formula.html` | Added a mass-to-mole-ratio example and guidance for near-whole-number ratios. |
| `tools/chemistry/ideal-gas.html` | Added a PV=nRT example with SI units and absolute-pressure / real-gas limitations. |
| `tools/chemistry/limiting-reactant.html` | Added a balanced-reaction example showing coefficient-adjusted mole comparison. |
| `tools/chemistry/molar-mass.html` | Added a Ca(OH)₂ atom-count example and hydrate notation explanation. |
| `tools/chemistry/molarity.html` | Added molarity examples from moles and mass, clarifying final solution volume. |

## Rechecked earlier chemistry improvements

These pages already had distinct explanations and examples from previous content-quality work; they were reviewed again and not rewritten in this pass:

- `tools/chemistry/density.html`
- `tools/chemistry/mole.html`
- `tools/chemistry/molecular-formula.html`
- `tools/chemistry/oxidation-number.html`
- `tools/chemistry/percent-composition.html`
- `tools/chemistry/percent-yield.html`
- `tools/chemistry/periodic-table.html`
- `tools/chemistry/ph.html`
- `tools/chemistry/poh.html`
- `tools/chemistry/stoichiometry.html`
- `tools/chemistry/theoretical-yield.html`

## Remaining 80 pages reviewed — no substantive rewrite recommended

The following pages already explain their own task and meaningful limitations or examples. They were left unchanged rather than padded with generic SEO text.

### General and student calculators (11)

- `tools/age.html` — calendar age, leap years and reference-date examples.
- `tools/bmi.html` — adult BMI formula, worked calculation and screening limitations.
- `tools/currency-converter.html` — reference-rate source, update caveats and fee/spread exclusions.
- `tools/discount.html` — discount arithmetic, price example and markup distinction.
- `tools/emi-calculator.html` — reducing-balance EMI, worked loan example and lender-rate caveats.
- `tools/gst.html` — inclusive/exclusive GST examples and tax-classification caveats.
- `tools/negative-marking-calculator.html` — exam penalty formula, fractional penalty and unattempted-question handling.
- `tools/percentage.html` — distinct percentage operations, base-value explanation and zero-base limitation.
- `tools/sgpa-calculator.html` — credit-weighted SGPA formula and university grading caveats.
- `tools/tip-calculator.html` — bill split example and pre-/post-tax tip choice.
- `tools/reading-time-calculator.html` — adjustable words-per-minute estimate and content complexity caveats.

### Text and writing tools (12)

- `tools/case.html` — casing modes, title-case conventions and acronym review.
- `tools/duplicates.html` — whole-line matching, case sensitivity and keep-first behavior.
- `tools/markdown-editor.html` — preview capabilities, supported Markdown subset and local processing.
- `tools/markdown-table-generator.html` — delimiter behavior, escaped pipes and renderer compatibility.
- `tools/replace.html` — exact case-sensitive replacement, examples and whole-word/regex limitations.
- `tools/reverse.html` — character versus word-order reversal and Unicode grapheme caveat.
- `tools/slug.html` — readable URL slug conventions and availability/redirect limitations.
- `tools/sort.html` — line ordering, text-versus-numeric sorting and duplicate handling.
- `tools/spaces.html` — whitespace cleanup and risks to indentation / structured text.
- `tools/text-diff-checker.html` — line-position comparison and moved-line limitations.
- `tools/word-frequency.html` — tokenization, stop-word interpretation and comparison caveats.
- `tools/word.html` — word/character metrics, Unicode segmentation and reading-time behavior.

### Developer and SEO utilities (14)

- `tools/base64.html` — encoding versus encryption and Unicode decoding caveats.
- `tools/css-minifier.html` — scanner limitations, CSS edge cases and visual regression warning.
- `tools/csv-to-json.html` — header mapping, quoted CSV fields and row-shape caveats.
- `tools/csv-viewer.html` — quoted-field parsing, escaped quotes and local preview.
- `tools/html-minifier.html` — preserved elements, whitespace risks and validation guidance.
- `tools/js-minifier.html` — Terser behavior, source-map workflow and no-secrets warning.
- `tools/json-to-csv.html` — array-of-objects mapping, nested data and loss of JSON types.
- `tools/json.html` — valid JSON formatting, syntax errors and data-preservation explanation.
- `tools/meta-tag-generator.html` — distinct metadata, canonical URL requirements and ranking caveat.
- `tools/number-base-converter.html` — binary/decimal/hex examples and integer-only scope.
- `tools/regex-tester.html` — JavaScript RegExp engine, flags and cross-language differences.
- `tools/robots-txt-generator.html` — crawler directives, indexing distinction and no-security warning.
- `tools/url-encoder-decoder.html` — component encoding versus full-URL encoding.
- `tools/utm-link-builder.html` — campaign parameter roles, naming consistency and internal-link warning.

### Security tools (2)

- `tools/password-generator.html` — randomness, uniqueness, password-manager and device-safety guidance.
- `tools/password-strength-checker.html` — heuristic limitations, no breach-database guarantee and local processing.

### Image tools (10)

- `tools/background-remover.html` — local AI inference, large first model download and segmentation limitations.
- `tools/image-color-picker.html` — pixel sampling, browser color interpretation and file limits.
- `tools/image-compressor.html` — quality/file-size trade-offs and format choices.
- `tools/image-converter.html` — PNG/JPEG/WebP format differences and transparency behavior.
- `tools/image-cropper.html` — pixel-coordinate cropping and non-redaction warning.
- `tools/image-resizer.html` — aspect ratio, dimensions and enlargement limitations.
- `tools/image-to-base64.html` — data URL use, payload growth and file limits.
- `tools/image-to-pdf.html` — multi-image ordering, page review and no-OCR limitation.
- `tools/jpg-to-png.html` — no restoration of JPEG detail and PNG use cases.
- `tools/png-to-jpg.html` — transparent-pixel background handling and lossy-format trade-offs.

### PDF and document tools (9)

- `tools/pdf-add-text.html` — page-relative text placement and overlay-versus-redaction distinction.
- `tools/pdf-merge.html` — document ordering, mixed page sizes and signature/feature caveats.
- `tools/pdf-metadata.html` — standard fields versus XMP, attachments and hidden content.
- `tools/pdf-page-extractor.html` — page-range workflow, library dependency and document-feature caveats.
- `tools/pdf-page-number.html` — visible numbering conventions and page-label distinction.
- `tools/pdf-split.html` — viewer page positions, page ranges and non-redaction warning.
- `tools/pdf-to-image.html` — PNG/JPG use, render resolution and flattened output.
- `tools/pdf-watermark.html` — readable watermark placement and no-copy-protection caveat.
- `tools/word-to-pdf.html` — browser print workflow and plain-text-only limitations.

### Other tools (2)

- `tools/qr.html` — third-party QR image service disclosure, static-code behavior and privacy warning.
- `tools/text-to-speech.html` — local Kokoro model, initial download size, voice options and device requirements.

### Physics calculators (20)

Each physics page contains its own governing equation, variable definitions, worked numerical example, model assumptions and tool-specific FAQs. The pages were reviewed for distinct subject coverage and limitations; no generic copy expansion was needed.

- `tools/physics/circular-motion.html`
- `tools/physics/doppler.html`
- `tools/physics/free-fall.html`
- `tools/physics/inclined-plane.html`
- `tools/physics/kinematics.html`
- `tools/physics/lens-mirror.html`
- `tools/physics/momentum-collision.html`
- `tools/physics/newtons-second-law.html`
- `tools/physics/ohms-law.html`
- `tools/physics/pendulum.html`
- `tools/physics/projectile-motion.html`
- `tools/physics/resistors.html`
- `tools/physics/significant-figures.html`
- `tools/physics/snells-law.html`
- `tools/physics/spring-shm.html`
- `tools/physics/uncertainty.html`
- `tools/physics/unit-converter.html`
- `tools/physics/vector.html`
- `tools/physics/wave.html`
- `tools/physics/work-energy-power.html`

## Repetitive instructions replaced

These image/PDF pages previously used the same generic instruction to choose a file, select options and download a result. The lead-in was replaced with task-specific steps:

- `tools/image-converter.html`
- `tools/image-cropper.html`
- `tools/image-resizer.html`
- `tools/image-to-pdf.html`
- `tools/jpg-to-png.html`
- `tools/pdf-add-text.html`
- `tools/pdf-metadata.html`
- `tools/pdf-page-number.html`
- `tools/pdf-split.html`
- `tools/pdf-to-image.html`
- `tools/pdf-watermark.html`

## Privacy wording corrected

The following text now explains that the Google Analytics tag loads only after a visitor selects “Allow analytics”; rejecting analytics keeps it from loading:

- `tools/image-to-base64.html`
- `tools/image-to-pdf.html`
- `tools/jpg-to-png.html`
- `tools/number-base-converter.html`
- `tools/pdf-add-text.html`
- `tools/pdf-merge.html`
- `tools/pdf-metadata.html`
- `tools/pdf-page-number.html`
- `tools/pdf-split.html`
- `tools/pdf-to-image.html`
- `tools/pdf-watermark.html`
- `guides/create-strong-passwords.html`
- `guides/edit-pdf-metadata.html`

## Additional repetitive caveats removed

The following pages previously shared a generic conversion disclaimer. Each now states the limitation that matters to its specific output:

- `tools/image-converter.html`
- `tools/image-to-pdf.html`
- `tools/jpg-to-png.html`
- `tools/pdf-add-text.html`
- `tools/pdf-merge.html`
- `tools/pdf-metadata.html`
- `tools/pdf-page-number.html`
- `tools/pdf-split.html`
- `tools/pdf-to-image.html`
- `tools/pdf-watermark.html`
- `tools/png-to-jpg.html`

## Editorial conclusion

The 100 tool pages now have a recorded editorial review. The nine short chemistry pages received substantive additions, and repeated generic image/PDF instructions were made task-specific. Shared privacy and legal notices remain consistent across relevant pages by design; they are not treated as unique editorial content. The other 80 pages already had enough distinct tool-specific explanatory content to justify leaving their copy unchanged. This is not a promise of AdSense approval and does not replace functional testing, accessibility checks or a live-site review.
