# Apollo US Final QA

Fresh evidence generated 2026-12-05:

- `npm run lint`: passed with one existing unused-disable warning removed from the final source.
- `npm run typecheck`: passed.
- `npm run build`: passed; exactly 10 US blog paths generated.
- `npm audit --audit-level=high`: passed; 0 vulnerabilities.
- Chromium QA: 50 rows, 10 articles x 320, 390, 768, 1024, and 1440 pixels.
- Word range: 3,293-4,122 per rendered article; total 36,719.
- Structure: articles have 1 H1, 13-15 H2s, 8-10 H3s, 8 FAQs, 9 images, 10 non-home internal links, and 2 exact homepage brand links. Section counts vary by subject rather than being forced globally.
- Browser results: 0 broken images, 0 failed requests, 0 HTTP response errors, 0 console errors, 0 hydration errors, 0 horizontal overflow cases.
- Active routes: all ten returned HTTP 200.
- Removed legacy routes: seven tested UK routes returned genuine HTTP 404.
- TOC anchors: passed in all 50 rows.
- Image hashes: 90 files, 90 unique SHA-256 hashes; all supporting images were below 80 KB.
- Contact sheets: `.qa/contact-sheets/`, 10 sheets generated for visual inspection.
- Originality audit: 277 substantive paragraphs, 0 exact duplicates, 0 near-duplicate pairs after excluding the UI quick-answer paragraph. A separate internal pattern audit found no repeated FAQ answers; the earlier boilerplate paragraph pattern was corrected before this run.

External search originality and Google Trends index/volume checks remain limited by source accessibility. Bing result pages were sampled for all ten intent queries; results were often noisy or unrelated for generic IPTV terms, so no volume or competitiveness claim is made. No Google ranking claim is made.
