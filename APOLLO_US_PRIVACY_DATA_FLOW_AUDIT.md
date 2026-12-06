# Apollo US Privacy Data-Flow Audit

## Repository Findings

| Data mechanism | Verified in active project? | Finding |
|---|---|---|
| Contact form | No | Contact is direct WhatsApp links; no active form submission code exists. |
| Payment integration | No | Pricing builds WhatsApp message URLs; no payment SDK or checkout endpoint was found. |
| WhatsApp links | Yes | `https://wa.me/212753936672`; subscription links include selected term, device count, and USD price in the message query. |
| Cookies | No explicit code | No `document.cookie` or cookie-setting code found. Browser/hosting/third-party behavior remains unknown. |
| localStorage/sessionStorage | No | No calls found in application code. |
| Analytics/ad pixels | No | No analytics, Google Tag Manager, advertising pixel, or tracking SDK found in active React code. |
| Embedded third-party content | No | No active iframe or embedded support/payment widget found. |
| External services | Yes | WhatsApp is linked as an independent service; hosting/runtime and browser network processing remain outside the repository. |
| Local images/fonts | Yes | Local assets and locally referenced fonts are used; no external image embed was added. |
| Server logs | Unknown | Hosting provider, IP/user-agent logs, access, location, and retention are not exposed by this repository. |
| Data retention | Unknown | No database, support archive, deletion workflow, or retention configuration is present. |

## Verified Flow

1. A visitor loads the Next.js page and the browser requests page, stylesheet, JavaScript, and local assets.
2. A visitor may click a WhatsApp link. The browser leaves the site for WhatsApp; the site code does not receive the conversation.
3. Subscription buttons encode the selected plan term, device count, and approved USD total in the WhatsApp URL text before the visitor chooses whether to send it.
4. Any message, account, device, payment, or support information sent to WhatsApp is processed by WhatsApp and its providers under their independent terms and privacy practices.

## Unknowns Requiring Owner Confirmation

- Hosting/CDN provider and server-log categories, storage locations, access, retention, and deletion.
- WhatsApp business account ownership, administrators, exports, backups, retention, and international transfers.
- Any payment processor or manual payment process outside this repository.
- Support records, account databases, identity verification, fraud prevention, and breach response.
- Whether the business sells/shares personal information or uses future analytics/advertising tools.
- Applicable state privacy thresholds and designated request methods.
- Children’s audience, age policy, data-subject request handling, and cross-border processing.

The Privacy Policy draft discloses these unknowns instead of claiming no data collection, fixed retention, absolute security, certification, or universal rights coverage.
