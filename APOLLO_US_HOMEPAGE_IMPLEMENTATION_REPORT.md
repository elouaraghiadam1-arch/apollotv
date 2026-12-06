# Apollo US Homepage SEO Implementation Report

## Scope

Homepage-only changes were made. The ten approved US blog articles were not edited. No production domain was configured, no indexing was enabled, and no commercial prices or WhatsApp configuration were changed.

## Before And After

| Measure | Before | After |
|---|---:|---:|
| Title | UK/brand title | `Apollo IPTV & Apollo TV | IPTV Streaming USA` |
| Description | UK/GBP description | `Explore Apollo IPTV and Apollo TV streaming options in the USA. Discover plans, compatible devices, setup guides, and support.` |
| Visible H1 | UK IPTV H1 | `Apollo IPTV & Apollo TV Streaming in the USA` |
| H2 count | 8 | 8 |
| H3 count | 24 | 24 |
| Rendered editorial words | 942 | 1,067 |
| `Apollo IPTV` occurrences | 0 | 11 |
| `Apollo TV` occurrences | 0 | 9 |
| Internal links | 32 | 36 |
| Homepage contextual blog links | 0 | 6 |
| Images | 3 | 3 |
| JSON-LD blocks | 0 | 1 graph |
| UK copy occurrences | 14 | 0 |
| GBP/£ occurrences | 16 | 15 |

## Content And UX Changes

- Rewrote the hero, service definition, feature framing, app preview, device section, setup explanation, and FAQ answers in American English.
- Added accurate service limitations: compatibility depends on exact device/app support; playback depends on account, source, device, and connection; no universal speed guarantee is stated.
- Added nine visible FAQ questions covering identity, plans, devices, Firestick, internet conditions, device tiers, support, and troubleshooting.
- Added useful homepage links to subscription, devices, setup, FAQ, about, contact, blog, and six relevant evergreen guides.
- Added a lightweight guide-link row without introducing a large new section or changing the visual section order.
- Preserved plan durations, device tiers, GBP symbols, WhatsApp number, prefilled subscription flow, backgrounds, colors, typography, cards, animations, and responsive layout.

## Metadata And Structured Data

- Homepage title is 47 characters.
- Homepage description is 126 characters.
- Open Graph title/description now match the homepage; homepage locale is `en_US` and geo metadata is `US`.
- Homepage JSON-LD contains Organization, WebSite, WebPage, and visible-content FAQPage nodes.
- No absolute URL is emitted unless `NEXT_PUBLIC_SITE_URL` is supplied.
- Organization data contains no invented address, registration number, social profile, rating, review, license, or affiliation.

## Image Work

- The app preview now uses `/assets/apollo-movie-detail205d.webp`, 1672x941, approximately 160 KB, with descriptive alt text.
- Logo and decorative/background assets remain unchanged and use existing Next Image/CSS behavior.
- Alt text describes the actual image and does not stuff either target keyword.
