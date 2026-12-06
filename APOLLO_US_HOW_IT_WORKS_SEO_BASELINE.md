# Apollo US How It Works SEO Baseline

## Capture

- URL: `http://localhost:3000/how-it-works`
- Captured before implementation on 2026-12-05.
- The route rendered cleaned legacy HTML inside the current shell.
- Temporary `noindex,nofollow`, relative canonical, US locale handling, and no production domain were preserved.

## Before

| Measure | Baseline |
|---|---:|
| Title | `Apollo Group TV Setup: How It Works in 4 Steps` |
| Description | `See how Apollo Group TV works: choose a plan, contact our team on WhatsApp, complete your subscription, then install the app and sign in.` |
| Visible H1 | `How Apollo Group TV works: from choosing a plan to your first stream` |
| H2 count | 5 |
| H3 count | 12 |
| Rendered words | 545 |
| `Apollo IPTV` occurrences | 0 |
| `Apollo TV` occurrences | 0 |
| `Apollo Group TV` occurrences | 14 |
| Internal links | 25 |
| Contextual homepage brand links | 0 |
| FAQ questions | 4 |
| Images | 2 shared logo images |
| JSON-LD blocks | 0 |
| UK references | 0 |

## Findings

- The legacy page had a useful four-card visual process but made unsupported assumptions about account delivery and app availability.
- Its instructions did not distinguish device compatibility, application availability, activation guidance, and troubleshooting boundaries.
- Legacy links used static `.html` paths instead of the current Next.js routes.
- The FAQ covered only four questions and did not address how to choose an app, verify compatibility, or contact setup support.
- No page-specific schema or Apollo IPTV/Apollo TV keyword targeting existed.
