# Apollo US Subscription Final QA

## Rendered Subscription Page

- HTTP status: 200.
- Title: `Apollo IPTV Subscription & Apollo TV Plans | USA`.
- Exactly one visible H1.
- H2 count: 8.
- H3 count: 20.
- Rendered words: 1,187.
- Eight subscription FAQ questions and eight corresponding answers are present in the rendered HTML; the existing accordion interaction controls visibility.
- Two contextual homepage links are present with exact anchors and direct hrefs:

```html
<p>...visit <a href="/">Apollo IPTV</a> for the broader device and setup overview.</p>
<p>...Return to <a href="/">Apollo TV</a> when you want to review the homepage before choosing a plan.</p>
```

The surrounding paragraphs explain monthly-equivalent comparison, the approved USD total, the shared pricing table, and the reason to revisit the homepage. Header, footer, logo, and navigation links are excluded from the contextual count.

## Pricing And Browser QA

- 32/32 exact pricing combinations passed across homepage and subscription page.
- 32/32 WhatsApp URL checks passed without sending messages.
- Six viewports tested on both pages: 320, 390, 768, 1024, 1440, and 1920px.
- Device selector changed all four cards immediately.
- Mobile navigation opened.
- Subscription FAQ accordion toggled.
- Subscription CTA and WhatsApp links remained functional.
- All tested internal links returned HTTP 200.
- No broken images, hydration errors, unexpected console errors, or horizontal overflow were observed in the final browser run.
- Fresh screenshot sets are stored under `qa-screenshots/local/` for the homepage and `qa-screenshots/subscription/` for this page at all six widths. Visual inspection found the approved card, selector, typography, gradient, spacing, CTA, and responsive treatment preserved.

## Site Regression

- All 21 intended public content routes return HTTP 200.
- All seven removed UK article routes remain HTTP 404.
- Ten US blog articles remain unchanged and fresh regression QA remains 50/50 across five article viewports.
- Blog originality remains 277 paragraphs, 0 exact duplicate texts, and 0 near-duplicate pairs.
- Existing 20 blog-to-homepage `Apollo IPTV` links remain intact.
- Homepage remains US-focused with its existing title, H1, 1,067 rendered words, 11 Apollo IPTV occurrences, 9 Apollo TV occurrences, 36 links, 9 FAQs, and no GBP references.

## Build And Security

- `npm run lint` — passed.
- `npm run typecheck` — passed.
- `npm run build` — passed.
- `npm audit` — 0 vulnerabilities.
- Production lab performance sample is documented separately; Lighthouse is not installed, so no Lighthouse score or field Core Web Vitals claim is made.

## Restrictions And Unresolved Issues

- The production domain is not purchased. Canonical, social image, and schema absolute URLs remain configurable through `NEXT_PUBLIC_SITE_URL`.
- `noindex,nofollow` and the existing robots restriction remain active.
- The WhatsApp number is a UK number and was intentionally preserved per instruction.
- Legacy static `/subscription.html` and its copied legacy source now contain only a noindex redirect to `/subscription`, preventing obsolete pricing from being exposed outside the active Next.js route.
- The pre-edit baseline was captured as rendered HTML and metrics; a pre-edit local screenshot set was not available, so an exact pixel-by-pixel before/after diff is not claimed. The current screenshot sets provide the post-edit visual evidence.
- Search-volume, CPC, difficulty, ranking, Google Trends, autocomplete, and related-search metrics were unavailable or unstable; none were fabricated.
- Public-web originality checks are limited by search access and cannot establish universal originality. No unnecessary duplicated substantive subscription paragraphs were identified against the homepage, blogs, or inspected legacy content.
