# Apollo Final Pre-Launch Master QA

## Completed Local Checks

- Intended routes: 21/21 HTTP 200.
- Removed UK routes: 7/7 HTTP 404.
- Random unknown routes: 30/30 HTTP 404.
- Responsive checks: 126/126.
- Pricing checks: 32/32.
- WhatsApp selected-plan checks: 32/32.
- Rendered WhatsApp actions: 39/39 correct intent and approved number.
- Blog images: 90/90 decoded.
- Broken internal links/images/overflow: 0.
- H1 failures: 0.
- Structured-data JSON errors: 0.
- Duplicate title/description pairs: 0.
- Exact/near duplicate article paragraphs: 0/0.
- `npm run lint`: passed.
- `npm run typecheck`: passed.
- `npm run build`: passed.
- `npm audit --json`: 0 vulnerabilities: 0 info, 0 low, 0 moderate, 0 high, 0 critical.
- Security headers: CSP, frame protection, X-Content-Type-Options, Referrer-Policy, and Permissions-Policy present locally.

## Local Technical Readiness

**Ready for local technical handoff**, subject to the documented Lighthouse lab variability and the article/editorial freshness items. The local production site is running at `http://localhost:3000/`.

## Production Launch Readiness

**Not ready for production launch.** The production domain is not purchased/configured, HTTPS/TLS/HSTS and canonical host redirects are unverified, XML sitemap/Search Console are not configured, final-domain Rich Results are unverified, field CWV/INP is unavailable, legal pages are not professionally approved, and owner decisions remain pending for legal identity, jurisdiction, payment methods, tax, retention, brand authorization, content rights, and launch/indexing authorization.

## Post-Domain Checklist

1. Set `NEXT_PUBLIC_SITE_URL` to the owner-approved HTTPS origin.
2. Validate absolute canonicals, Open Graph URLs, and JSON-LD URLs.
3. Configure HTTPS, HSTS, canonical host redirect, CDN/cache, and security headers.
4. Generate and validate XML sitemap and robots behavior.
5. Keep noindex/robots disallow until owner launch approval, then remove intentionally.
6. Verify Search Console, Rich Results, production crawl, redirects, broken links, headers, and field CWV.
7. Complete professional legal review and confirm all pending business decisions.
