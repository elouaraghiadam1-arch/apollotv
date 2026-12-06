# Apollo Final Remaining Launch Blockers

## P0
- Owner/legal approval of identity, jurisdiction, actual payment methods, tax, data retention, hosting/third-party processing, detailed consumer refund rights, brand authorization, and content-rights position. The owner-approved manual renewal, no automatic billing, case-by-case refund review, WhatsApp-only payment-arrangement workflow, and 24/7 WhatsApp availability are implemented; legal review remains required.
- Final production domain and hosting configuration: HTTPS, canonical host, redirects, sitemap, Search Console, analytics, monitoring, and security-header/TLS verification.
- Keep noindex/nofollow and robots disallow until those gates are approved; removal is not implemented.

## P1
- Validate absolute canonical/OG/schema URLs and Rich Results on the final domain.
- Re-run Lighthouse, redirect, broken-link, security-header, and crawl tests against the final origin.
- Review the 35 actual contextual homepage brand anchors against the historical expected 33 / 27 Apollo IPTV / 6 Apollo TV baseline.
- Review repeated sports quick-answer template and event freshness.

## P2
- Continue asset housekeeping and performance refinement after production waterfalls/CWV.
- Schedule source review for seasonal/event articles.

## Not blockers / completed locally
- No measured broken internal links, orphan pages, broken images, responsive overflow, hydration errors, or pricing/WhatsApp failures.
- Fresh npm audit reports zero vulnerabilities.

Legal pages remain owner-review drafts; no legal or commercial launch readiness is claimed.
