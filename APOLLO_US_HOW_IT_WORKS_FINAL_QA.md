# Apollo US How It Works Final QA

## Rendered Page

- Route: `/how-it-works`, HTTP 200.
- Exactly one visible H1.
- H2 count: 6 including shared CTA.
- H3 count: 20 including shared footer headings.
- Rendered words: 1,112.
- Eight FAQ questions and answers are present in rendered HTML.
- Exactly two new contextual homepage brand links are present.
- UK and GBP references: 0.
- JSON-LD graph contains WebPage, BreadcrumbList, and FAQPage.

## Browser And Responsive Checks

- Six viewport widths tested: 320, 390, 768, 1024, 1440, and 1920px.
- Mobile navigation opens.
- FAQ accordion toggles.
- Step cards and related guide links remain usable at mobile and desktop widths.
- No horizontal overflow, broken internal requests, hydration errors, or unexpected console errors observed.
- Existing shared logo assets load locally with explicit dimensions and descriptive alt text.
- Current screenshots are stored with the QA artifacts. The pre-edit baseline was captured as rendered HTML and metrics, not as a local screenshot set, so no pixel-perfect baseline diff is claimed.

## Link And Site Regression

- All 21 intended public content routes return HTTP 200.
- All seven removed UK article routes remain HTTP 404.
- Expected contextual homepage brand total: 26, comprising 20 blog links, 2 subscription links, 2 Devices links, and 2 new How It Works links.
- Ten US blog articles remain unchanged.
- Blog regression remains 50/50 across five article viewports.
- Blog originality remains 277 paragraphs, 0 exact duplicate texts, and 0 near-duplicate pairs.
- Homepage, subscription, Devices, USD pricing, and WhatsApp configuration remain intact.

## Commands

- `npm run lint` — passed.
- `npm run typecheck` — passed.
- `npm run build` — passed; 23 static pages generated successfully.
- `npm audit` — passed with 0 vulnerabilities.

## Limitations

- The production domain is not purchased; absolute canonical and social URLs remain conditional on `NEXT_PUBLIC_SITE_URL`.
- Temporary noindex/nofollow and robots restrictions remain active.
- Platform-specific application availability and activation delivery details remain unverified and are explicitly not promised.
- Search-volume, CPC, ranking, Google Trends, autocomplete, and related-search metrics were unavailable or unstable; none were fabricated.
