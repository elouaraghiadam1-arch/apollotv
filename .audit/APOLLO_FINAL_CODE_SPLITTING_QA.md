# Apollo Final Code Splitting QA

## Verification

- `npm run lint`: passed.
- `npm run typecheck`: passed.
- `npm run build`: passed; 23 static pages generated.
- `npm audit --json`: 0 info, low, moderate, high, or critical vulnerabilities across 360 dependencies.
- Intended routes: 21/21 HTTP 200.
- Unknown route: genuine HTTP 404.
- Responsive browser matrix: 126/126 route-viewport combinations.
- Overflow: 0.
- Broken images: 0.
- H1 failures: 0.
- Console/hydration failures: 0.
- Pricing checks: 32/32.
- WhatsApp checks: 32/32; no message was sent.
- FAQ QA: 30/30 answers, all six viewports, interaction passed.
- How-it-works QA: 8/8 answers, all six viewports, interaction passed.
- Legal QA: terms, privacy, and refund pages across six viewports; 0 broken TOC anchors, 0 overflow, 0 broken images.
- Blog QA: all ten articles across six viewports; 90 article images decoded, 0 broken images, 0 hydration/console/request errors, TOC anchors passed.
- Security headers: CSP, X-Content-Type-Options, Referrer-Policy, and Permissions-Policy remained present.
- Server-rendered homepage: title, one H1, FAQ answer text, internal links, and JSON-LD present.

## Decision

Retained. The experiment achieved an 18.6% homepage JavaScript resource reduction and 22.3% parsed-JavaScript reduction without functional, visual-structure, SSR, SEO, security, pricing, or route regressions. It did not meet the TBT target of 200 ms or establish a Lighthouse score improvement.

## Remaining limits

Measurements are local lab data. Field CWV/INP, production CDN/TTFB/compression, final-domain headers, and Search Console remain unavailable. LCP and TBT are noisy across local simulated runs; the after result should be treated as neutral for those metrics, not as a guaranteed improvement.
