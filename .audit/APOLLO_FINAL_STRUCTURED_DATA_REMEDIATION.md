# Apollo Final Structured Data Remediation

## Before
- Homepage, commercial, subscription, FAQ, and legal schema blocks were present locally.
- Blog index and ten articles produced no crawl-detected schema because article schema emission was incorrectly conditional on a purchased site URL.

## After
- Blog index: CollectionPage and BreadcrumbList.
- Each article: BlogPosting, BreadcrumbList, and FAQPage.
- Existing homepage: Organization, WebSite, WebPage, FAQPage.
- Existing About: AboutPage, BreadcrumbList, Organization.
- Existing Contact: ContactPage, BreadcrumbList, Organization with ContactPoint, FAQPage.
- Existing Subscription: WebPage, BreadcrumbList, Product with 16 Offer objects generated from lib/pricing.ts, FAQPage.
- Existing Devices, How It Works, FAQ, and legal blocks remain intact.
- Crawl parsed all JSON-LD blocks as valid after the change.

## Domain handling
Relative local schema URLs remain while NEXT_PUBLIC_SITE_URL is empty. The code remains configurable; no invented domain or localhost canonical was published. Absolute URL, publisher/entity, and Google Rich Results checks remain domain-dependent.

## Pricing verification
Offer values continue to come directly from pricingByDevice and subscriptionTerms; no price, currency, or WhatsApp value was changed.
