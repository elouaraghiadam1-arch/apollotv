# Apollo US Legal Implementation Report

## Measured Results

| Route | New title | Description length | H1 | H2 | H3 | Words | Internal links | Structured data |
|---|---|---:|---:|---:|---:|---:|---:|---|
| `/terms` | Terms and Conditions \| Apollo IPTV | 128 | 1 | 9 | 4 shared | 698 | 11 | WebPage, BreadcrumbList |
| `/privacy-policy` | Privacy Policy \| Apollo IPTV | 150 | 1 | 10 | 4 shared | 814 | 11 | WebPage, BreadcrumbList |
| `/refund-policy` | Refund Policy \| Apollo IPTV | 134 | 1 | 10 | 4 shared | 694 | 11 | WebPage, BreadcrumbList |

The descriptions are unique, American English, and route-specific. The visible pages are explicitly marked owner-review drafts where business or legal approval is missing.

## Content Changes

- Replaced inherited reference-site legal copy with three independently written drafts.
- Terms now separates service description, plan/pricing facts, device allowances, acceptable-use and rights questions, account/security boundaries, cancellations, refunds, and owner decisions.
- Privacy now reflects the actual repository data-flow audit, separates website behavior from WhatsApp processing, and identifies hosting/log/vendor unknowns.
- Refund now avoids inventing eligibility, deadlines, fees, processor behavior, automatic refunds, or non-refundable rules and lists the owner decisions required.
- Added accessible “On this page” anchors and cross-links between legal pages, subscription, contact, FAQ, and relevant service pages.
- Added route-specific WebPage and BreadcrumbList JSON-LD without invented organization identifiers or absolute production URLs.

## Homepage Inventory

The previous contextual homepage brand inventory was 32. The final measured inventory is 33 because Terms adds one natural exact anchor:

```html
<a href="/">Apollo IPTV</a>
```

Privacy and Refund do not add forced homepage brand links. Header, footer, navigation, logo, and non-editorial home links are excluded.

## Preservation

- `lib/pricing.ts`, approved USD totals, WhatsApp configuration, subscription flows, homepage, Subscription, Devices, How It Works, FAQ, About, Contact, and all ten US articles were preserved.
- Temporary noindex/nofollow and robots restrictions remain active.
