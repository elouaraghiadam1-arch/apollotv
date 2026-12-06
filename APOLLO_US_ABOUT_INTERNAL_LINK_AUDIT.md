# Apollo US About Internal Link Audit

## Rendered Destinations

| Destination | Context |
|---|---|
| `/` | Exactly two contextual brand anchors: Apollo IPTV and Apollo TV |
| `/subscription` | Approved terms, device tiers, and USD totals |
| `/devices` | Conservative platform compatibility guidance |
| `/how-it-works` | Setup sequence |
| `/faq` | Common customer questions and policy boundaries |
| `/contact` | Verified support route |
| `/blog` | US streaming guide index |
| `/blog/iptv-usa-trends-2027` | American IPTV and connected-TV context |
| `/blog/how-to-set-up-iptv-firestick-usa` | Firestick setup checks |
| `/blog/how-to-fix-iptv-buffering` | Playback troubleshooting |
| `/blog/4k-iptv-streaming-usa` | 4K device and network requirements |

The rendered About page contains 15 unique internal destinations, including shared shell and contextual content links. All were checked with HTTP HEAD requests during responsive QA.

## Brand Inventory

Measured contextual homepage inventory after implementation: 30.

- 20 links from the ten US blog articles.
- 2 from Subscription.
- 2 from Devices.
- 2 from How It Works.
- 2 from FAQ.
- 2 new from About.

The two new About links are direct `/` anchors without `nofollow`, `sponsored`, or `ugc` attributes. Header, footer, logo, and navigation links are excluded.

## Route Boundaries

The linked article slugs are existing US article routes. Final QA checks all 21 intended public routes and confirms the seven removed UK article routes remain HTTP 404.
