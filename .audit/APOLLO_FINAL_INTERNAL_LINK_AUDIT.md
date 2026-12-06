# Apollo Final Internal Link Audit

Generated 2026-12-05T22:20:37.119Z from http://127.0.0.1:3000. Intended routes: 21; HTTP 200: 21; broken internal links: 0; max click depth: 2; internal edges: 356; internal link instances: 985.

## Results
- Homepage brand-anchor detector: 35 contextual brand links, split 29 Apollo IPTV and 6 Apollo TV.
- The expected historical baseline was 33 contextual links / 27 Apollo IPTV / 6 Apollo TV; the extra three Apollo IPTV links come from the shared legal CTA on all three legal pages.
- All intended pages are reachable and no orphan pages were found.
- Full edge evidence is in the matrix CSV.

## Action
Confirm whether legal-page CTA links should count toward the homepage-brand baseline; do not alter them automatically because they are useful contextual navigation.

## Evidence limits
- The site is currently intentionally non-indexable: rendered robots is noindex,nofollow and public/robots.txt disallows crawling.
- The production domain, canonical host, redirects, XML sitemap, Search Console, rankings, search volume, CPC, PAA, related searches, and field Core Web Vitals were not available.
- Lighthouse lab data is available for the local production build; it is not real-user field data.
- Legal pages contain owner-review notices and must not be treated as approved policy text.
