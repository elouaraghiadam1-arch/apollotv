# APOLLO Blog Internal Link Audit

## Article-level result

- 10/10 articles rendered with 12 contextual editorial internal links.
- Each article rendered exactly 2 homepage links anchored `Apollo IPTV`.
- All 120 contextual editorial links resolve to local routes in the fresh article evidence.
- No article is intentionally orphaned: every article is linked from the blog index and from related article sections.
- No legacy article links remain in the preserved non-blog HTML shell.

## Link policy

- Homepage links are limited to the approved branded anchor requirement.
- Related links are contextual and distributed across device, setup, troubleshooting, player, football, and UK TV comparison topics.
- Links to `/devices`, `/how-it-works`, `/subscription`, `/faq`, and `/contact` remain part of the existing site information architecture.

## Route retirement

- 104 legacy URLs listed in `SEO_BLOG_AUDIT.csv` returned HTTP 404.
- New article URLs returned HTTP 200 locally.
- Fresh public-route check: 21/21 intended public routes returned HTTP 200.
- No redirect map was added because the requested retirement behavior is 404, not compatibility routing.
