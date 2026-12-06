# Apollo US Contact Final QA

## Rendered Page

- Route: `/contact`, HTTP 200.
- Exactly one visible H1.
- H2 count: 8; H3 count: 16.
- Rendered words: 893.
- `Apollo IPTV`: 4 occurrences; `Apollo TV`: 4 occurrences.
- Exactly six unique support questions and six server-rendered answers.
- Exactly two new contextual homepage brand links.
- UK and GBP references: 0.
- Structured-data graph contains ContactPage, BreadcrumbList, Organization, ContactPoint, and FAQPage.
- FAQPage contains the same six questions and answers as the visible FAQ records.

## WhatsApp Verification

- All five rendered WhatsApp contact actions use `https://wa.me/447460645940`.
- No message was sent during testing.
- Buttons have descriptive accessible labels and open the existing external route in a new tab with `rel="noreferrer"`.
- No unverified email, US phone, office address, social account, support hours, response-time promise, or fake form was added.

## Browser And Responsive Checks

- Six viewport widths tested: 320, 390, 768, 1024, 1440, and 1920px.
- One visible H1 at every viewport.
- Mobile navigation opens and reports `aria-expanded="true"`.
- FAQ button receives keyboard focus; activation changes `aria-expanded` to `true` and reveals the answer.
- Zero horizontal overflow.
- Zero broken image endpoints; the page uses no editorial images and the shared local logo loads successfully.
- Zero broken internal requests.
- Zero console errors or runtime exceptions observed.
- Fresh screenshots are stored under `qa-screenshots/contact/`.
- The inherited page did not have a local screenshot set, so no pixel-perfect baseline diff is claimed.

## Regression

- All 21 intended public content routes return HTTP 200.
- All seven removed UK article routes remain HTTP 404.
- All ten US blog articles remain unchanged; blog QA remains clean.
- Blog originality remains 0 exact duplicate texts and 0 near-duplicate pairs.
- Homepage contextual brand inventory is 32, preserving the prior 30 and adding two Contact links.
- Approved USD pricing and existing subscription WhatsApp messages remain intact.

## Commands

- `npm run lint` — passed after Contact implementation.
- `npm run typecheck` — passed after Contact implementation.
- `npm run build` — passed; 23 static pages generated successfully.
- `npm audit` — passed with 0 vulnerabilities.

## Limitations And Remaining Issues

- The production domain is not purchased; absolute canonical and social URLs remain conditional on `NEXT_PUBLIC_SITE_URL`.
- Temporary `noindex,nofollow` and robots restrictions remain active.
- The project verifies the WhatsApp route but not support hours, response times, staff, address, US phone service, email, or business registration.
- Search-volume, CPC, ranking, Google Trends, autocomplete, PAA, and related-search data was unavailable or unstable; none was fabricated.
- Platform compatibility, activation delivery, renewals, billing outcomes, and content authorization remain subject to current provider confirmation and applicable policies.
