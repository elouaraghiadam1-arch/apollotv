# APOLLO Blog Final QA

## Automated checks

| Check | Result |
|---|---|
| TypeScript | PASS: `npm run typecheck` |
| ESLint | PASS: `npm run lint` |
| Production build | PASS: `npm run build` |
| Full dependency audit | PASS: `npm audit`, 0 vulnerabilities including dev dependencies |
| New article routes | PASS: 10/10 HTTP 200 |
| Legacy article routes | PASS: 104/104 HTTP 404 |
| Local image decode | PASS: 90/90 |
| Image hashes | PASS: 90 unique SHA-256 hashes |
| Responsive article evidence | PASS: fresh 50/50 article/viewport records across 320, 390, 768, 1024, and 1440px |
| Console and failed requests | PASS: 0 unexpected console errors and 0 failed/4xx resource requests |
| Horizontal overflow | PASS: 0/50 |
| Hydration errors | PASS: 0/50 |
| TOC anchors | PASS: all tested anchors resolved |
| TOC, headings, FAQs, links | PASS across all 10 articles |

## Per-article invariants

- 1 H1.
- 14 H2s.
- 1 H3.
- 8 FAQs.
- 9 images.
- 12 editorial links.
- 2 branded homepage links.
- At least 3,000 rendered words.
- Fresh minimum rendered word count: 3,145.
- Fresh total rendered editorial words: 31,936.
- Canonical path present.
- `noindex,nofollow` present.

## Evidence

- `.qa/article-qa.json`
- `.qa/image-decode.json`
- `.qa/blog-contact-sheet.webp`
- `public/images/blog/manifest.json`
- `SEO_BLOG_AUDIT.csv`
- `.qa/originality.json`

## Launch hold

The site is intentionally not launch-ready for indexing. A production domain and explicit SEO launch decision are still required before changing the temporary robots and metadata controls. Ofcom and ITV remain accessible official sources with automated verification restrictions, and ITV content inspection remains unverified.
