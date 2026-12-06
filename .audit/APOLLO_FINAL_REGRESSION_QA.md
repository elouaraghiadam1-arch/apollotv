# Apollo Final Regression QA

## Fresh route matrix
- 126 combinations: 21 intended routes x 6 widths (320, 390, 768, 1024, 1440, 1920px).
- HTTP 200 intended routes: 21/21.
- Horizontal overflow: 0.
- Broken images: 0.
- H1 failures: 0.
- Console/hydration-error combinations: 0.
- Internal crawl broken links: 0; orphan pages: 0; redirecting internal links: 0.

## Functional checks
- Pricing: 32/32 checks passed.
- WhatsApp messages: 32/32 checks passed; no messages sent.
- Blog QA: 50 article viewport rows, 90 unique article images decoded, 8 FAQs per article, no console/response/image/overflow/hydration failures.
- Legal QA: six page/viewport checks per legal route; 0 overflow, 0 broken images, 0 TOC failures, 0 diagnostics.
- Mobile navigation, FAQ accordions, pricing selectors, WhatsApp hrefs, legal TOCs, and all ten articles remain functional.
- Removed UK routes and 30 random nonexistent routes returned HTTP 404 in the crawl.

## Required commands
- npm run lint: passed.
- npm run typecheck: passed.
- npm run build: passed; 23 generated static pages.
- npm audit: passed with 0 vulnerabilities across reported severities.
