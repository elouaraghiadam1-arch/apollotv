# Apollo US Legal Final QA

## Responsive Matrix

- Routes tested: `/terms`, `/privacy-policy`, `/refund-policy`.
- Viewports tested per route: 320, 390, 768, 1024, 1440, and 1920px.
- Total required combinations: 18; completed: 18.
- Exactly one visible H1 on every route and viewport.
- Functional table-of-contents anchors: all targets resolved.
- Zero horizontal overflow.
- Zero broken image endpoints.
- Zero broken internal requests.
- Zero console errors or runtime exceptions.
- Footer links to `/privacy-policy`, `/terms`, and `/refund-policy` resolve correctly.
- Fresh legal screenshots are stored under `qa-screenshots/legal/`; existing reference terms screenshots remain under `qa-screenshots/reference/templates/`.

## Route And Regression Checks

- All three legal routes return HTTP 200.
- All 21 intended public routes remain HTTP 200.
- Removed UK article routes remain HTTP 404.
- Ten US blog articles remain unchanged; prior blog QA and originality results remain clean.
- Contextual homepage brand inventory is 33: previous 32 plus one natural Terms anchor.
- Approved USD pricing and all subscription WhatsApp messages remain unchanged.
- Existing WhatsApp number remains `447460645940`.

## Commands

- `npm run lint` — passed.
- `npm run typecheck` — passed.
- `npm run build` — passed; 23 static pages generated successfully.
- `npm audit` — passed with 0 vulnerabilities.

## Remaining Legal/Business Issues

- All items in `APOLLO_US_LEGAL_OWNER_APPROVAL_REQUIRED.md` remain unresolved until owner and professional legal review.
- The pages are not legal advice and do not establish compliance.
- Production domain is not purchased; absolute URLs remain conditional on `NEXT_PUBLIC_SITE_URL`.
- Temporary noindex/nofollow and robots restrictions remain active.
