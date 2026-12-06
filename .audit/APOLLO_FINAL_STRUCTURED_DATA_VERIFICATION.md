# Apollo Final Structured Data Verification

## Result

- Intended routes inspected: **21**.
- Invalid JSON-LD blocks: **0**.
- Duplicate SEO titles: **0**.
- Duplicate meta descriptions: **0**.
- H1 failures: **0**.
- FAQ schema is generated from the same FAQ data rendered by the route components.
- Subscription Product offers: **16**.
- Offer currencies: **USD only**.
- Offer values: `$23, $37, $47, $67, $39, $63, $80, $114, $78, $126, $160, $228, $117, $189, $240, $342`.
- ContactPoint: `+212753936672`, `https://wa.me/212753936672`, `en-US`, Monday-Sunday 00:00-23:59.
- Fake reviews/ratings: none found.

## Observed Types

`Organization`, `WebSite`, `WebPage`, `AboutPage`, `ContactPage`, `ContactPoint`, `CollectionPage`, `BlogPosting`, `BreadcrumbList`, `FAQPage`, `Product`, and `Offer` were present where appropriate. Legal routes use WebPage/BreadcrumbList and remain owner-review drafts.

## Pre-Launch Qualification

Canonical and schema URLs are relative because `NEXT_PUBLIC_SITE_URL` is intentionally unset. This is correct for the current pre-domain environment. Absolute canonical, Open Graph, and structured-data URL validation remains a post-domain task. No production domain was invented and indexing remains disabled.
