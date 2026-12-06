# Mortexa

A lightweight, responsive US mortgage calculator built with plain HTML, CSS and JavaScript.

## Features
- Principal and interest estimate for fixed-rate loans
- Down payment in dollars or percentage
- 10, 15, 20 and 30-year loan terms
- Property tax, homeowners insurance, PMI and HOA inputs
- Monthly cost breakdown and yearly amortization schedule
- Print-friendly estimate (browser print dialog can save as PDF)
- Responsive layout, metadata, canonical URL and basic structured data
- No backend, account, API key or paid dependency

## Local preview
Open `index.html` directly in a browser, or run a local static server from this directory.

## Cloudflare Pages
This folder is isolated inside the Tolvix repository. To deploy Mortexa as a separate Cloudflare Pages project from the same Git repository, create a new Pages project, select this repository and set the **Root directory (advanced)** to `mortexa`. Use no build command and set the output directory to `.`.

Connect a Mortexa domain only after purchasing/controlling it and verifying DNS. The canonical URL in the HTML currently assumes `https://mortexa.com/`; update it if the final domain differs.

## Important calculation notes
The calculator assumes a fixed interest rate and equal monthly payments. Property taxes and homeowners insurance are entered as annual estimates and divided by 12. PMI and HOA are entered monthly. It does not estimate closing costs, utilities, maintenance, escrow changes, adjustable-rate changes or lender-specific fees. The displayed total of payments covers principal and interest over the loan term; monthly housing add-ons are shown separately.

## Disclaimer
Mortexa is an educational calculator, not a lender, mortgage broker, financial adviser or source of loan approval. Estimates are not offers or guarantees. Users should verify rates, taxes, insurance, fees and loan terms with qualified providers.

## Current repository location
`/mortexa` in `thanos252007-arch/Tolvix`.
