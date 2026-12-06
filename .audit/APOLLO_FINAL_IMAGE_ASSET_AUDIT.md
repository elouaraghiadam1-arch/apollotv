# Apollo Final Image and Asset Audit

- Public image inventory after optimization: 231 files: 161 WebP, 42 PNG, 26 JPG, and 2 GIF.
- 153 files are under the blog image directory; current rendered article coverage is 90 unique article images (10 articles x 9 images).
- Rendered QA found no broken images in the dedicated page checks; article images decoded at 1200x630 overview and 1200x800 detail dimensions.
- The homepage hero PNG was converted to a 1200x800 WebP, reducing the asset from 412,751 to 105,946 bytes; visual role and dimensions were preserved.
- Review unused/legacy assets before launch to reduce maintenance and accidental stale-image exposure.

## Evidence limits
- The site is currently intentionally non-indexable: rendered robots is noindex,nofollow and public/robots.txt disallows crawling.
- The production domain, canonical host, redirects, XML sitemap, Search Console, rankings, search volume, CPC, PAA, related searches, and field Core Web Vitals were not available.
- Lighthouse lab data is available for the local production build; it is not real-user field data.
- Legal pages contain owner-review notices and must not be treated as approved policy text.
