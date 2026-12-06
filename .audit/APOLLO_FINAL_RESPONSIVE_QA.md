# Apollo Final Responsive QA

- Fresh all-route QA covered 126 combinations: 21 intended routes x 6 viewports (320, 390, 768, 1024, 1440, and 1920px).
- The all-route matrix reported 0 horizontal-overflow cases, 0 broken images, and 0 H1-count failures.
- About, Devices, How It Works, FAQ, Contact, Legal, and pricing checks also passed their interaction assertions.
- Local pages use en-US; reference pages use en, so language metadata differs intentionally.
- The comparison harness logged expected lazy-load request aborts; no response errors or broken images were reported for rendered local article checks.

## Evidence limits
- The site is currently intentionally non-indexable: rendered robots is noindex,nofollow and public/robots.txt disallows crawling.
- The production domain, canonical host, redirects, XML sitemap, Search Console, rankings, search volume, CPC, PAA, related searches, and field Core Web Vitals were not available.
- Lighthouse lab data is available for the local production build; it is not real-user field data.
- Legal pages contain owner-review notices and must not be treated as approved policy text.
