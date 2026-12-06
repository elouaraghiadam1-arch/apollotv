# Apollo US Homepage Final QA

## Rendered Content

- Homepage route: HTTP 200.
- Exactly one visible H1.
- H2 count: 8.
- H3 count: 24, including existing pricing/feature/process/footer headings.
- Rendered word count: 1,067.
- `Apollo IPTV`: 11 occurrences.
- `Apollo TV`: 9 occurrences.
- UK copy: 0 occurrences in the refreshed homepage render.
- FAQ questions: 9 visible accordion items.
- JSON-LD: one homepage graph containing Organization, WebSite, WebPage, and FAQPage.

## Browser Matrix

Fresh Chromium screenshots and layout metrics were captured at:

- 320px
- 390px
- 768px
- 1024px
- 1440px
- 1920px

Results:

- No horizontal overflow at any viewport.
- No broken images after full-page capture.
- No failed requests, hydration errors, or unexpected console errors observed.
- Mobile menu opens and exposes navigation.
- Device selector changes the selected plan tier and price context.
- FAQ accordion toggles correctly.
- WhatsApp subscription links remain present and functional.
- Existing visual section order, hero treatment, pricing cards, device selector, app preview, FAQ, footer, colors, typography, and responsive behavior were preserved.

## Route And Link Checks

- Homepage contextual and navigation links tested: all returned HTTP 200.
- Ten US blog routes remain available.
- Seven previously removed UK blog routes remain HTTP 404.
- Existing 20 blog-to-homepage Apollo IPTV links remain covered by the prior verified blog audit; blog source files were not modified.
- Fresh blog regression QA passed for all ten articles across five viewports: 50/50 rows returned HTTP 200 with one H1, valid images, and no captured console, hydration, request, or overflow errors.
- Fresh blog originality regression remained at 277 paragraphs, 0 exact duplicate texts, and 0 near-duplicate pairs.

## Performance

Production build lab sample on local Chromium after the changes:

- First paint: 312 ms.
- First contentful paint: 312 ms.
- Cumulative layout shift sample: 0.
- 18 resource entries; approximately 647 KB transferred and 927 KB decoded in this local sample.
- Lighthouse was not installed in the workspace, so no Lighthouse score or simulated LCP/TBT value is claimed.
- These are laboratory measurements, not field Core Web Vitals or real-user INP data.
- The lazy app-preview image returned HTTP 200 and decoded successfully when explicitly promoted to eager loading in Chromium; lazy loading is intentional because it is below the hero.

## Commands

- `npm run lint` — passed.
- `npm run typecheck` — passed.
- `npm run build` — passed.
- `npm audit` — passed with 0 vulnerabilities.

## Limitations And Follow-Up

- The production domain is not purchased; canonical, social-image, and schema absolute URLs remain configurable through `NEXT_PUBLIC_SITE_URL`.
- `noindex,nofollow` and the existing robots restriction remain active.
- Current displayed plan totals remain GBP. Approved US pricing is required before changing currency or subscription copy.
- Search-volume, CPC, ranking, Google Trends, autocomplete, and PAA metrics were not available reliably; none were fabricated.
- Public-web originality checking is limited by search access and cannot establish universal originality. The revised homepage has no identified substantive duplicate paragraphs against the legacy homepage, accessible reference material, or the ten approved blog articles.
