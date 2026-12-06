# Apollo US FAQ SEO Baseline

Measured before the FAQ-specific implementation from the legacy `/faq` HTML and the existing rendered audit record.

| Metric | Baseline |
|---|---:|
| SEO title | `Apollo Group TV FAQ: Login, Devices, Billing & Setup Answers` |
| Title length | 60 characters |
| Meta description | `Answers to common questions about Apollo Group TV: login and app help, supported devices, plans and billing, setup, and troubleshooting.` |
| Meta description length | 136 characters |
| Visible H1 | 1 |
| H2 count | 0 |
| H3 count | 11 shared footer headings |
| Editorial words | 622 |
| `Apollo IPTV` occurrences | 0 |
| `Apollo TV` occurrences | 0 in visible FAQ editorial content |
| FAQ questions | 20 |
| FAQ answers | 20 |
| Internal links | 26 total-page links in the legacy audit |
| Structured data | None |
| UK-specific references | 0 |
| Exact duplicate paragraphs | 0 identified internally |
| Near-duplicate paragraphs | 0 identified internally |

## Content Risks

- The legacy page described a “single app” and account preferences carrying across supported devices without verifying a universal application route.
- It stated that account details and setup instructions were sent by email, although the current verified purchase flow is the existing WhatsApp path and no fixed delivery method is promised.
- It claimed “no automatic long-term contract,” which is not an approved business policy statement.
- It described device tiers as simultaneous connections without a verified simultaneous-use policy.
- It promised that support aims to respond to every inquiry promptly, which is an unsupported service-level claim.
- It gave generic troubleshooting but did not distinguish player software from an IPTV service, explain content authorization, or separate verified device categories from unverified native support.

## Baseline Interaction

The legacy content used native `<details>` elements, so keyboard and browser disclosure behavior existed. It did not provide FAQPage, WebPage, or BreadcrumbList structured data. The legacy screenshot baseline is represented by the existing rendered audit; the new page has a fresh six-viewport screenshot set under `qa-screenshots/faq/`.
