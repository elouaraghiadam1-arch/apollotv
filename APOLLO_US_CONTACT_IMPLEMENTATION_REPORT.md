# Apollo US Contact Implementation Report

## Before And After

| Metric | Before | After |
|---|---:|---:|
| SEO title | Contact Apollo Group TV Support \| Subscription & Setup Help | Apollo IPTV Contact & Apollo TV Support \| USA |
| Meta description | 128 characters | 141 characters |
| Visible H1 | 1 | 1 |
| H2 count | 2 | 8 |
| H3 count | 0 | 16 |
| Editorial words | 134 | 893 |
| `Apollo IPTV` occurrences | 0 | 4 |
| `Apollo TV` occurrences | 0 | 4 |
| Internal links | 2 main-content links | 16 unique rendered destinations |
| FAQ questions | 0 | 6 |
| Homepage brand links | 0 contextual | 2 new contextual links |
| Total contextual homepage inventory | 30 before | 32 after |
| Exact duplicate paragraphs | 0 identified | 0 identified |
| Near-duplicate paragraphs | 0 identified | 0 identified |
| UK-specific references | 0 | 0 |
| Structured data | No useful contact graph | ContactPage, BreadcrumbList, Organization, ContactPoint, FAQPage |

## Contact Functionality

- Uses the centralized owner-approved WhatsApp route `https://wa.me/212753936672`.
- Added accessible direct actions: Contact Support on WhatsApp, Ask About Subscription Plans, Request Device Setup Assistance, and Open WhatsApp Support.
- No WhatsApp message was sent during testing.
- Removed the inherited email/form expectation because no verified project email or backend contact form exists.
- FAQ content is server-rendered, uses accessible buttons with `aria-expanded`, and is included in matching FAQPage JSON-LD.
- No response-time, hours, US phone, address, refund, activation, or availability guarantee was invented.

## Homepage Link Evidence

The two new contextual anchors render as:

```html
<p>Apollo Group TV is the service presented on this website. <a href="/">Apollo IPTV</a> and Apollo TV are names customers may use when looking for that service.</p>
<p>For broader service context, return to <a href="/">Apollo TV</a>. The support route is intended for this website’s service context only and is not presented as the official contact center of another Apollo company, manufacturer, broadcaster, or streaming platform.</p>
```

The full-site contextual homepage brand inventory is 32: 20 blog links, 2 Subscription links, 2 Devices links, 2 How It Works links, 2 FAQ links, 2 About links, and 2 Contact links. Header, footer, logo, and other non-editorial home links are excluded.

## Preservation

- `lib/pricing.ts`, all approved USD totals, the WhatsApp number, subscription flow, homepage, Subscription, Devices, How It Works, FAQ, About, and ten US blog articles were not modified.
- Temporary `noindex,nofollow` and robots restrictions remain active.
