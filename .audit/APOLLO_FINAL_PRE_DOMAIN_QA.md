# Apollo Final Pre-Domain QA

## Passed locally

- 21 intended routes returned successfully; 0 broken internal links, 0 orphan pages, and maximum depth 2.
- 126 route/viewport combinations passed with 0 overflow, 0 broken images, 0 H1 failures, and 0 console/hydration errors.
- Pricing checks: 32/32. WhatsApp route checks: 32/32.
- `lint`, `typecheck`, `build`, and `npm audit` passed; dependency audit reports zero vulnerabilities.
- Local CSP, `X-Content-Type-Options`, `Referrer-Policy`, and `Permissions-Policy` headers are present.

## Deliberately pending

- Keep `noindex,nofollow` and `public/robots.txt` disallow active.
- Final domain, HTTPS/HSTS, absolute canonical/OG/schema URLs, redirects, sitemap, Search Console, production headers, CDN/cache, field CWV/INP, and Rich Results remain unverified.
- Legal/business owner approval remains required for identity, jurisdiction, billing/refunds, rights, support identity, brand authorization, and publication/indexability.

## Launch gate

Do not remove indexing restrictions or claim production readiness until domain/hosting and owner/legal gates are complete, then rerun the full crawl, Lighthouse, security, structured-data, and route QA suite against the final origin.
