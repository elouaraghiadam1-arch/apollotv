# Apollo Final Security Verification

## npm audit
| Severity | Count |
|---|---:|
| Informational | 0 |
| Low | 0 |
| Moderate | 0 |
| High | 0 |
| Critical | 0 |
| Total | 0 |

Fresh command: npm audit --json; dependency inventory: 360 total.

## Headers
- Before: No CSP, X-Content-Type-Options, Referrer-Policy, or Permissions-Policy observed on localhost.
- After: CSP, X-Content-Type-Options: nosniff, Referrer-Policy: strict-origin-when-cross-origin, and Permissions-Policy are present. HSTS is intentionally absent on localhost.
- CSP permits same-origin assets/scripts plus inline Next.js hydration/styles, blocks objects and framing, restricts forms to self/WhatsApp, and does not add unsafe external connections.

## Exposure checks
- .env* files: none found by project inventory.
- Source maps: none found by project inventory; probe returned HTTP 404.
- .audit/ and report probe: HTTP 404 from local production server.
- iframe usage: none reported by dedicated QA.
- Dangerous HTML injection: existing controlled legacy content uses dangerouslySetInnerHTML; no user-controlled input path was identified in the inspected code. A full SAST/secret scan is NOT MEASURED.
- Production TLS, HSTS, WAF, server logs, external security headers, and dependency runtime behavior are NOT MEASURED.
