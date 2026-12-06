# Apollo Final Performance Audit

## Available evidence
- Lighthouse 12.8.2 ran against the local production build on Chromium 148 with simulated throttling: 54 runs, including all 21 routes in mobile and desktop modes plus representative repeats.
- Baseline mobile median: Performance 84, Accessibility 97, Best Practices 100, SEO 61, LCP 2532ms, CLS 0.0168, TBT 469ms, FCP 1403ms, Speed Index 1404ms.
- Baseline desktop median: Performance 100, Accessibility 97, Best Practices 100, SEO 61, LCP 634ms, CLS 0.0008, TBT 38ms, FCP 387ms, Speed Index 488ms.
- Homepage after safe WebP/preload optimization: mobile median Performance 89, LCP 2504ms, TBT 359ms; desktop Performance 100, LCP 632ms, TBT 29ms.
- Next build output remains 95.6 kB shared JS, 107–117 kB route first-load range, and 13.5 kB shared CSS.

## Not available
- No production origin was available for TTFB, CDN/cache, compression, browser waterfall validation, or field CWV/INP.

## Actions before launch
- Run Lighthouse/WebPageTest against the real HTTPS domain.
- Capture mobile and desktop CWV after CDN/cache configuration.
- Confirm image priority, lazy loading, Brotli/Gzip, immutable asset caching, and font loading in production.

## Evidence limits
- The site is currently intentionally non-indexable: rendered robots is noindex,nofollow and public/robots.txt disallows crawling.
- The production domain, canonical host, redirects, XML sitemap, Search Console, rankings, search volume, CPC, PAA, related searches, and field Core Web Vitals were not available.
- Lighthouse lab data is available for the local production build; it is not real-user field data.
- Legal pages contain owner-review notices and must not be treated as approved policy text.
