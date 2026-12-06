# Apollo US Devices Final QA

## Rendered Page

- Route: `/devices`, HTTP 200.
- Exactly one visible H1.
- H2 count: 7 plus the shared final CTA H2.
- H3 count: 12 plus shared footer headings.
- Rendered words: 1,401.
- Eight device FAQ questions and answers are present in the rendered HTML.
- Exactly two contextual homepage brand links are present.
- Device comparison table: 11 rows.
- Device-specific images: none; shared logo images load locally, while manufacturer logos are deliberately not used.
- UK and GBP references: 0.

## Browser And Responsive Checks

- Six target widths are covered by the device QA: 320, 390, 768, 1024, 1440, and 1920px.
- Mobile navigation opens.
- FAQ accordion toggles.
- Compatibility table remains readable through horizontal scrolling on narrow screens.
- No horizontal overflow outside the intended table wrapper.
- No broken images, hydration errors, unexpected console errors, or failed internal requests observed in the final browser pass.
- Fresh screenshots are stored with the QA artifacts for comparison; the pre-edit baseline was captured as rendered HTML and metrics, not as a local screenshot set, so no pixel-perfect baseline diff is claimed.

## Regression

- All 21 intended public content routes return HTTP 200.
- All seven removed UK article routes remain HTTP 404.
- Ten US blog articles remain unchanged.
- Blog regression remains 50/50 across five article viewports.
- Blog originality remains 277 paragraphs, 0 exact duplicate texts, and 0 near-duplicate pairs.
- Existing 20 blog-to-homepage Apollo IPTV links remain intact.
- Homepage and subscription page retain their completed SEO and approved pricing implementations.

## Commands

- `npm run lint` — passed.
- `npm run typecheck` — passed.
- `npm run build` — passed; 23 static pages generated successfully.
- `npm audit` — passed with 0 vulnerabilities.

## Limitations

- The production domain is not purchased; absolute canonical and social URLs remain configurable through `NEXT_PUBLIC_SITE_URL`.
- Temporary noindex/nofollow and robots restrictions remain active.
- Native Apollo application support for Roku, Samsung, LG, Apple TV, Windows, macOS, and NVIDIA Shield is not verified and is explicitly not claimed.
- Search-volume, CPC, ranking, Google Trends, autocomplete, and related-search metrics were unavailable or unstable; none were fabricated.
