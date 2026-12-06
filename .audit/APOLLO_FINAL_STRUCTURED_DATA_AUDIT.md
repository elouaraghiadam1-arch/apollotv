# Apollo Final Structured Data Audit

## Observed
- Homepage: Organization, WebSite, WebPage, and FAQPage.
- About: AboutPage, BreadcrumbList, Organization.
- Contact: ContactPage, BreadcrumbList, Organization, FAQPage.
- Subscription: WebPage, BreadcrumbList, Product with 16 generated offers from the pricing table, FAQPage.
- Devices, How It Works, and FAQ expose WebPage/BreadcrumbList plus FAQPage where applicable.
- Legal pages expose WebPage/BreadcrumbList.
- Blog index now exposes CollectionPage/BreadcrumbList.
- All ten articles now expose BlogPosting/BreadcrumbList/FAQPage, with visible article title, dates, image, author label, and FAQ content.

## Remaining validation
- Local JSON-LD parsed successfully in the crawl. Google Rich Results eligibility and absolute URL validation require the final production domain.
- Relative local URLs are intentional while NEXT_PUBLIC_SITE_URL is empty; no production domain was invented.

## Evidence limits
- The site is currently intentionally non-indexable: rendered robots is noindex,nofollow and public/robots.txt disallows crawling.
- The production domain, canonical host, redirects, XML sitemap, Search Console, rankings, search volume, CPC, PAA, related searches, and field Core Web Vitals were not available.
- Lighthouse lab data is available for the local production build; it is not real-user field data.
- Legal pages contain owner-review notices and must not be treated as approved policy text.
