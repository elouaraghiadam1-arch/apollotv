# Apollo US Subscription Implementation Report

## Scope

The active homepage and `/subscription` pricing components were synchronized. The ten published US blog articles and their 20 homepage brand links were not modified. No other commercial page content was rewritten, no production domain was configured, and indexing remains disabled.

## Before And After

| Measure | Before | After |
|---|---:|---:|
| Title | UK/GBP title | `Apollo IPTV Subscription & Apollo TV Plans | USA` |
| Meta description | UK/GBP description | `Compare Apollo IPTV subscription plans and Apollo TV pricing in USD for 1 to 4 devices and 1, 3, 6, or 12-month terms.` |
| H1 | UK IPTV Subscription Plans | `Apollo IPTV Subscription Plans – Apollo TV USA` |
| H2 count | 2 | 8 |
| H3 count | 8 | 20 |
| Rendered words | 402 | 1,187 |
| `Apollo IPTV` occurrences | 0 | 5 |
| `Apollo TV` occurrences | 1 | 7 |
| Internal links | 24 | 46 |
| Contextual homepage brand links | 0 | 2 |
| FAQ questions | 0 | 8 |
| JSON-LD blocks | 0 | 1 graph |
| UK occurrences | 8 | 0 |
| GBP/£ occurrences | 20 | 0 |
| USD/$ occurrences | 0 | 18 |

## Pricing Architecture

- Added `lib/pricing.ts` as the single source of truth.
- The homepage and subscription page both consume `pricingByDevice`, `subscriptionTerms`, `deviceOptions`, `priceFor`, and `whatsappPlanUrl`.
- All 16 owner-approved totals are represented exactly; no exchange rates, discounts, or inferred prices remain in active React pricing.
- Every card uses correct pluralization and the 6 Months card retains the Most Popular badge.
- WhatsApp messages use the centralized owner-approved number and include duration, device tier, USD symbol, exact total, and payment/activation instruction wording.
- `siteConfig.currency` is now `USD`.

## Content And Linking

- Added concise original commercial guidance for term choice, total vs monthly-equivalent comparison, device tiers, compatibility, activation, support, and service limitations.
- Added exactly two contextual homepage links, one `Apollo IPTV` and one `Apollo TV`, both direct `/` links without nofollow attributes.
- Added contextual links to `/devices`, `/how-it-works`, `/faq`, `/contact`, `/blog`, and six relevant evergreen US articles.
- Preserved the existing visual pricing cards, device selector, CTA, color system, layout, and responsive behavior.

## Structured Data

- Subscription page graph contains WebPage, BreadcrumbList, Product, 16 Offer nodes, and FAQPage.
- Every Offer uses `priceCurrency: "USD"` and one approved price.
- No ratings, reviews, availability, expiration dates, addresses, licenses, social profiles, or absolute production URLs were invented.
