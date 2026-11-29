# AdSense Quality Improvement Batch — 29 November 2026

## Status and scope

This is a staged content-quality batch prepared on `adsense/quality-readiness-2026-11-29` from the then-current `main` commit. It is not deployed and does not claim AdSense approval. The production branch, URLs, canonicals, sitemap, robots.txt, analytics configuration and homepage layout have not been changed.

## Changes made on this branch

### 1. Physics calculators — 20 pages

Updated the existing FAQ content on all 20 Physics calculator pages with questions tied to the specific model, interpretation, sign convention, assumptions, units or limitations. The pre-existing formula, worked-example, assumptions and calculator UI sections were retained.

Pages: circular-motion, doppler, free-fall, inclined-plane, kinematics, lens-mirror, momentum-collision, newtons-second-law, ohms-law, pendulum, projectile-motion, resistors, significant-figures, snells-law, spring-shm, uncertainty, unit-converter, vector, wave and work-energy-power.

### 2. Previously identified thin utility pages — 12 pages

Added concise task-specific FAQ explanations covering behavior, edge cases, input interpretation or safety. These are intended to help users complete the task, not to meet a word-count target.

Pages: case, duplicates, discount, spaces, sort, reverse, base64, csv-to-json, json-to-csv, tip-calculator, password-generator and word-frequency.

### 3. Chemistry FAQs — 10 pages

Replaced a generic, irrelevant chemistry FAQ answer with a question specific to each calculator's actual subject. Topics include fixed gas amount, ppm approximations, mass versus weight, final solution volume, electron-configuration exceptions, empirical formula mole ratios, kelvin, balanced equations, formula parentheses and molarity volume.

Pages: combined-gas-law, concentration-converter, density, dilution, electron-configuration, empirical-formula, ideal-gas, limiting-reactant, molar-mass and molarity.

## Total content edits

42 existing tool pages: 20 Physics + 12 utility + 10 Chemistry.

No titles, meta descriptions, H1s, URLs, canonical tags, JSON-LD, analytics IDs, navigation, tool calculations or file-processing logic were intentionally changed.

## Work still required before AdSense resubmission

The following parts of the requested full audit are **not yet complete** and must not be treated as passed:

1. **39 guides:** no full page-by-page originality, factual accuracy, helpfulness, source-quality and intent review has been completed in this batch.
2. **Navigation and mobile:** no fresh full browser/device test of all pages has been performed in this batch. Existing historical smoke-test results do not validate these new edits.
3. **Tool behavior:** the previous 84 functional tests / 400 page visits are historical. Re-run the current workflow against this branch and review failures before merge.
4. **Privacy and advertising disclosures:** source inspection found the current Privacy Policy already states that display advertising is not active, describes future ad technologies and identifies EEA/UK/Switzerland CMP work as a pre-activation requirement. Recheck the text against the actual deployment and any future AdSense/CMP setup before ads are enabled.
5. **AdSense loader and CSP:** the existing AdSense installation PR #20 is separate and remains unmerged. The current `main` branch's inspected `_headers` CSP does not include the AdSense hosts. Do not merge the older PR without rebasing/validating it against current `main`, checking actual browser CSP violations and confirming the correct Google ad-serving domains.
6. **Live site and AdSense status:** verify production after any approved merge, inspect AdSense diagnostics and wait for Google's review. A valid `ads.txt` record or installed loader does not mean the site is approved.

## Release gate

Keep this branch separate. Run the current functional, link, secret and deployment-preview checks. Manually inspect the resulting pages, then review the 39 guides and remaining policy/technical checks. Merge only after the checks pass and the change set has been reviewed. Do not resubmit to AdSense until the genuine quality and operational issues are addressed.
