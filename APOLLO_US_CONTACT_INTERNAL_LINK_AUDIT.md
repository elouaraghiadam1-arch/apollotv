# Apollo US Contact Internal Link Audit

## Rendered Destinations

| Destination | Context |
|---|---|
| `/` | Exactly two new contextual brand anchors: Apollo IPTV and Apollo TV |
| `/subscription` | Approved plan terms, prices, and device tiers |
| `/devices` | Compatibility and platform checks |
| `/how-it-works` | Setup and activation overview |
| `/faq` | Common support and policy questions |
| `/about` | Service context and limitations |
| `/blog` | US streaming guides |
| `/blog/how-to-set-up-iptv-firestick-usa` | Firestick installation |
| `/blog/best-iptv-players-firestick` | Player selection |
| `/blog/how-to-fix-iptv-buffering` | Buffering and freezing |
| `/blog/tivimate-vs-iptv-smarters-pro` | Player comparison |
| `/blog/iptv-smart-tv-usa` | Smart TV, Roku, and Apple TV compatibility |
| `/blog/4k-iptv-streaming-usa` | Higher-resolution playback |

The rendered Contact page contains 16 unique internal destinations, including shared shell and contextual content links. All were checked with HTTP HEAD requests during responsive QA.

## Homepage Brand Inventory

Measured contextual homepage inventory after implementation: 32.

- 20 links from ten US blog articles.
- 2 from Subscription.
- 2 from Devices.
- 2 from How It Works.
- 2 from FAQ.
- 2 from About.
- 2 new from Contact.

The new Contact anchors are direct `/` links without `nofollow`, `sponsored`, or `ugc` attributes. Navigation, footer, logo, and other non-editorial home links are excluded.

## Route Verification

The six linked US article slugs resolve to existing public routes. Final QA also checks all 21 intended public routes and confirms seven removed UK article routes remain HTTP 404.
