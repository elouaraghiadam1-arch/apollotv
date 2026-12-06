# Apollo Final Lighthouse Results

## Configuration
- Lighthouse: 12.8.2
- Browser: Chromium 148 from /usr/bin/chromium
- Target: local production build at http://127.0.0.1:3000
- Throttling: Lighthouse simulated throttling; values are lab measurements.
- Runs: 54 baseline JSON runs, including all 21 routes in mobile and desktop modes plus representative repeated runs for homepage, subscription, and one article.
- No field INP or real-user Core Web Vitals were measured.

## Baseline medians
| Metric | Mobile | Desktop |
|---|---:|---:|
| Performance | 84 | 100 |
| Accessibility | 97 | 97 |
| Best Practices | 100 | 100 |
| SEO | 61 | 61 |
| LCP | 2532 ms | 634 ms |
| CLS | 0.0168 | 0.0008 |
| TBT | 469 ms | 38 ms |
| FCP | 1403 ms | 387 ms |
| Speed Index | 1404 ms | 488 ms |
| JavaScript transfer | 121.8 KiB | 121.8 KiB |
| CSS transfer | 14.0 KiB | 14.0 KiB |
| Image transfer | 54.9 KiB | 54.9 KiB |
| Requests | 21 | 27 |

## SEO score explanation
The 61 SEO score is not a production SEO failure: Lighthouse reports is-crawlable failure because all pages intentionally use noindex/nofollow and robots disallows crawling, and canonical fails because no production domain is configured and local canonicals are relative. Indexing restrictions remain active.

## Availability limits
Production host timing, TLS, CDN/cache, TTFB, field CWV, INP, and Search Console data are NOT MEASURED.
