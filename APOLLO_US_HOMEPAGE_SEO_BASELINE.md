# Apollo US Homepage SEO Baseline

## Capture

- URL: `http://localhost:3000/`
- Captured before homepage edits from server-rendered HTML on 2026-12-05.
- The site was already temporarily restricted with `noindex,nofollow`, relative canonical URLs, and no configured production domain.

## Before

| Measure | Baseline |
|---|---:|
| Title | `IPTV UK | Apollo Group TV Streaming Subscription` |
| Description | 145 characters, UK/GBP-focused |
| Visible H1 | `Apollo Group TV — One UK IPTV Subscription, Every Screen` |
| H2 count | 8 |
| H3 count | 24 |
| Rendered editorial words | 942 |
| `Apollo IPTV` occurrences | 0 |
| `Apollo TV` occurrences | 0 |
| `Apollo Group TV` occurrences | 21 |
| Internal links | 32 |
| Images | 3 |
| JSON-LD blocks | 0 |
| UK occurrences | 14 |
| GBP/£ occurrences | 16 |
| HTML language | `en-GB` |
| Open Graph locale | `en_GB` |
| Geo metadata | `GB` |

## Findings

- The homepage’s rendered H1, hero, plan heading, feature heading, pricing context, and footer described a UK service.
- Pricing and WhatsApp flow were functional and were preserved. Prices remain GBP because approved US prices do not exist.
- The homepage had useful existing routes and a working device selector, but no homepage FAQ schema or WebPage/Organization graph.
- The app preview used a 560 KB PNG; a visually equivalent WebP derivative was created for the homepage.
- The legacy source is retained for non-homepage page generation. Homepage output is now controlled by the current React page rather than copied legacy main content.
