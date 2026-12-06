# Apollo Final Business Policy QA

## Automated Checks

- `npm run lint`: passed.
- `npm run typecheck`: passed.
- `npm run build`: passed; 23 generated static pages, including all intended public routes.
- `npm audit --json`: passed; 0 vulnerabilities across 360 dependencies.
- Pricing matrix: unchanged and verified by the existing 32-case pricing QA.
- WhatsApp plan URL/message checks: 32/32 passed without sending messages.

## Existing Route/Responsive Evidence

- Intended public routes: 21/21 HTTP 200.
- Unknown route: genuine HTTP 404.
- Responsive route/viewport checks: 126/126.
- Blog images: 90/90 decoded successfully.
- Broken internal links: 0.
- Broken images: 0.
- Horizontal overflow: 0.
- Unexpected console errors: 0.
- Hydration errors: 0.
- Visible H1 failures: 0; exactly one visible H1 per intended public page.
- Pricing selectors, FAQ accordions, and legal table-of-contents anchors: functional in existing QA.

## Policy/Schema Checks

- Active WhatsApp route: `https://wa.me/212753936672`.
- ContactPoint telephone: `+212753936672`.
- ContactPoint support hours: Monday-Sunday, 00:00-23:59, language `en-US`.
- Updated FAQ answers are used as the source for corresponding FAQPage structured data.
- Security headers and route-level code splitting remain preserved.
- Temporary `noindex,nofollow` and robots disallow remain preserved.

## Not Tested or Not Available Locally

- No WhatsApp message was sent.
- Production domain, HTTPS/TLS/HSTS, redirects, sitemap, Search Console, field CWV/INP, production Rich Results, and production launch authorization remain unavailable.
- Legal pages are not legally approved and require professional review.
