# Apollo US FAQ Final QA

## Rendered Page

- Route: `/faq`, HTTP 200.
- Exactly one visible H1.
- Six FAQ categories and exactly 30 unique questions.
- 30 corresponding answer paragraphs are present in server-rendered HTML.
- Rendered words: 666.
- `Apollo IPTV`: 11 occurrences; `Apollo TV`: 8 occurrences.
- Exactly two new contextual homepage brand links.
- UK and GBP references: 0.
- JSON-LD graph contains WebPage, BreadcrumbList, and FAQPage.
- FAQPage contains the same 30 question and answer strings as the visible FAQ data.

## Browser And Responsive Checks

- Six viewport widths tested: 320, 390, 768, 1024, 1440, and 1920px.
- One visible H1 at every viewport.
- Six categories and 30 questions at every viewport.
- Keyboard focus reached an FAQ button; activation changed `aria-expanded` to `true` and revealed the answer.
- No horizontal overflow.
- No broken internal requests or unexpected route failures.
- Fresh screenshots are stored under `qa-screenshots/faq/`.
- Image endpoint checks returned HTTP 200 for all rendered images at all six widths.
- The prior FAQ screenshot was not a local image baseline, so no pixel-perfect before/after diff is claimed.

## Regression

- All 21 intended public content routes return HTTP 200.
- All seven removed UK article routes remain HTTP 404.
- Ten US blog articles remain unchanged.
- Blog regression remains 50/50 across five article viewports.
- Blog originality remains 0 exact duplicate texts and 0 near-duplicate pairs.
- Homepage brand-link inventory is 28, including the two FAQ links.
- Approved USD pricing and WhatsApp configuration remain intact.

## Commands

- `npm run lint` — passed after FAQ implementation.
- `npm run typecheck` — passed after FAQ implementation.
- `npm run build` — passed; 23 static pages generated successfully.
- `npm audit` — passed with 0 vulnerabilities.

## Limitations

- The production domain is not purchased; canonical and social URLs remain conditional on `NEXT_PUBLIC_SITE_URL`.
- Temporary `noindex,nofollow` and robots restrictions remain active.
- Native app support and activation delivery details remain unverified and are not promised.
- Search-volume, CPC, ranking, Google Trends, autocomplete, PAA, and related-search metrics were unavailable or unstable; none were fabricated.
