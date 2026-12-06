# Apollo US How It Works Implementation Report

## Scope

The active `/how-it-works` route was replaced with original US setup content. Homepage, approved USD pricing, subscription page, Devices page, WhatsApp flow, and ten blog articles were preserved.

## Before And After

| Measure | Before | After |
|---|---:|---:|
| Title | Legacy setup title | `How Apollo IPTV & Apollo TV Work | USA Setup Guide` |
| Meta description | Generic four-step description | US setup and compatibility description |
| Visible H1 | Apollo Group TV works... | `How Apollo IPTV and Apollo TV Work` |
| H2 count | 5 | 6 including shared CTA |
| H3 count | 12 | 20 |
| Rendered words | 545 | 1,112 |
| `Apollo IPTV` occurrences | 0 | 8 |
| `Apollo TV` occurrences | 0 | 4 |
| Internal links | 25 | 42 |
| New contextual homepage brand links | 0 | 2 |
| FAQ questions | 4 | 8 |
| Images | 2 shared logos | 2 shared logos |
| JSON-LD blocks | 0 | 1 graph |
| UK references | 0 | 0 |

## Content And UX Changes

- Preserved the four-card setup visual presentation and added a practical seven-check customer journey.
- Explained IPTV at a useful commercial level without claiming channel inventories, sports rights, activation times, payment methods, or universal app availability.
- Added accurate distinctions between plan selection, device confirmation, supported application routes, activation guidance, playback settings, and troubleshooting.
- Added eight original setup FAQs with answers present in rendered HTML and preserved accordion behavior.
- Added relevant links to subscription, devices, FAQ, contact, blog, and six existing US evergreen articles.
- Added exactly two new contextual homepage links using Apollo IPTV and Apollo TV.

## Metadata And Structured Data

- US Open Graph locale and geo metadata are emitted for the route.
- JSON-LD contains WebPage, BreadcrumbList, and FAQPage nodes matching visible content.
- Absolute URLs remain conditional on `NEXT_PUBLIC_SITE_URL`.
- No business address, rating, review, official affiliation, activation guarantee, or production domain was invented.
