# Apollo Final Domain Launch Checklist

- [ ] Confirm final canonical domain and HTTPS certificate.
- [ ] Confirm HTTP to HTTPS and host variant redirects.
- [ ] Confirm sitemap.xml and robots.txt behavior.
- [ ] Confirm noindex/nofollow is removed only at approved launch time.
- [ ] Validate canonical URLs and absolute Open Graph URLs.
- [ ] Verify all 21 intended routes and approved 404/redirect behavior.
- [ ] Submit sitemap in Search Console and verify ownership.
- [ ] Configure analytics, consent, error monitoring, and uptime checks.
- [ ] Run production Lighthouse, CWV, security headers, and broken-link crawl.
- [ ] Confirm WhatsApp number, pricing, legal pages, support identity, and content-rights disclosures.
- [ ] Keep the .audit directory private and out of the public artifact unless explicitly approved.

## Evidence limits
- The site is currently intentionally non-indexable: rendered robots is noindex,nofollow and public/robots.txt disallows crawling.
- The production domain, canonical host, redirects, XML sitemap, Search Console, rankings, search volume, CPC, PAA, related searches, and field Core Web Vitals were not available.
- Lighthouse lab data is available for the local production build; it is not real-user field data.
- Legal pages contain owner-review notices and must not be treated as approved policy text.
