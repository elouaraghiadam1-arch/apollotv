# Apollo Final Technical Remediation Report

## Implemented
1. Repaired crawl/report field mappings and populated the internal-link matrix.
2. Added local-safe CSP, X-Content-Type-Options, Referrer-Policy, and Permissions-Policy headers. HSTS remains deferred until HTTPS production configuration.
3. Added blog index CollectionPage/BreadcrumbList schema and unconditional article BlogPosting/BreadcrumbList/FAQPage schema emission while retaining configurable domain URLs.
4. Converted the homepage hero background to WebP and added a preload; measured homepage mobile Performance improved from 69 to 89, LCP from 4592ms to 2504ms, and TBT from 570ms to 359ms in sequential representative runs.

## Preserved
- Existing public URLs, design, editorial content, legal drafts, approved pricing, subscription selectors, updated WhatsApp number/message format, robots disallow, and noindex directives.

## Verification status
- Typecheck, lint, build, npm audit, 126-route QA, crawl, pricing, WhatsApp, blog, legal, schema, and security-header checks completed.
- Production-domain canonical/HTTPS/redirect/sitemap/Search Console/field-CWV/legal approval remain open.
