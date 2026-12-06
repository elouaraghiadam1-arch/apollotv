# Apollo US Devices SEO Baseline

## Capture

- URL: `http://localhost:3000/devices`
- Captured before the Devices route implementation on 2026-12-05.
- The route rendered cleaned legacy HTML inside the current shell.
- Temporary `noindex,nofollow`, relative canonical, and no production domain were preserved.

## Before

| Measure | Baseline |
|---|---:|
| Title | `IPTV for Firestick & Smart TV UK | Apollo Group TV` |
| Description | UK subscription/device description |
| Visible H1 | 0 |
| H2 count | 5 |
| H3 count | 4 |
| Rendered words | 356 |
| `Apollo IPTV` occurrences | 0 |
| `Apollo TV` occurrences | 0 |
| `Apollo Group TV` occurrences | 10 |
| Internal links | 25 |
| Contextual homepage brand links | 0 |
| Device images | 0; only shared logo images rendered |
| JSON-LD blocks | 0 |
| FAQ questions | 0 |
| UK occurrences | 6 |
| GBP/£ occurrences | 0 |

## Findings

- The legacy page had no visible H1 and broad “designed to run” claims without separating native app support from external-device or third-party-player routes.
- It listed Smart TV, Android, iOS, Fire TV, and Android TV but did not identify operating systems, installation checks, model limitations, or unsupported/unknown platforms.
- Setup guide items were not clickable and did not connect the page to the current US blog inventory.
- No device-specific licensed images were present. The active page uses the approved visual system and shared logo only; manufacturer logos are not used or implied.
- The legacy metadata and content included UK language, which was removed from the active `/devices` route.
