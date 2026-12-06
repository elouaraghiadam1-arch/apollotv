# Apollo Final Technical SEO Audit

Generated 2026-12-05T22:20:37.119Z from http://127.0.0.1:3000. Intended routes: 21; HTTP 200: 21; broken internal links: 0; max click depth: 2; internal edges: 356; internal link instances: 985.

## Passes
- All 21 intended routes returned HTTP 200 in the local production build.
- 0 broken internal links, 0 orphan intended pages, and maximum click depth 2.
- Every intended page has a title, description, canonical, language, and one H1 in the crawl evidence.
- Removed UK routes and random nonexistent URLs were tested as negative controls.

## Findings
- Keep the temporary noindex/disallow state until domain, legal, identity, and launch approvals are complete.
- Validate canonical absolute URLs, HTTPS, host redirects, sitemap delivery, and 404 behavior at the real production domain.
- Blog index now exposes CollectionPage/BreadcrumbList and all ten articles expose BlogPosting/BreadcrumbList/FAQPage in local crawl output; final-domain validation remains pending.

## Evidence limits
- The site is currently intentionally non-indexable: rendered robots is noindex,nofollow and public/robots.txt disallows crawling.
- The production domain, canonical host, redirects, XML sitemap, Search Console, rankings, search volume, CPC, PAA, related searches, and field Core Web Vitals were not available.
- Lighthouse lab data is available for the local production build; it is not real-user field data.
- Legal pages contain owner-review notices and must not be treated as approved policy text.
