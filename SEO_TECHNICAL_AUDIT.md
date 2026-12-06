# SEO Technical Audit (UK IPTV)

**Project:** `~/Projects/apollostreamtvtaha`  
**Local crawl base:** `http://localhost:3000` (dev server)  
**Crawl date:** 2026-12-04  
**Scope:** All 115 mapped public routes (104 blog articles + 11 non-blog pages).  
**Method:** Programmatic fetch of every mapped route (HTTP status/headers/body), HTML parsing (title/meta/canonical/headings/links/images/schema), plus local file inspection for `public/`. Lighthouse lab run (mobile+desktop) on homepage.  
**Limitations:** This is a local-environment crawl (not live production). No Google Search Console/Bing data, no log files, no real-user field CWV, no backlink/crawl-budget data. “Rendered HTML accessibility to search engines” is assessed by fetching raw HTML (SSR/SSG output served by Next.js) — not a full JS-disabled Googlebot rendering test. No URLs/canonicals/content were changed.

## Executive result
- **Indexable public pages with HTTP 200:** 115/115
- **Non-200 among mapped public routes:** 0
- **Noindex pages:** 0
- **Missing/empty title:** 0
- **Missing/empty meta description:** 0
- **Canonical mismatch vs mapped route:** 0
- **H1 count != 1:** 1
- **Images missing alt:** 0
- **Sitemap (crawl-discoverable):** not found as XML (see below)
- **Robots.txt (crawl-discoverable):** not found as plain text (see below)

## 1) Crawl & indexability (all 115 URLs)

| Check | Result (measured) |
|---|---|
| HTTP status for mapped public routes | [(200, 115)] |
| Redirects observed in crawl | 0 (manual fetch with redirect=manual) |
| Content-Type (sampled/consistent) | HTML pages returned `text/html; charset=utf-8` on 200 responses |
| Meta robots noindex | 0 pages |
| X-Robots-Tag | Not measured (dev server headers not fully audited; no evidence of blocking in HTML) |
| Canonical present | 115/115 |
| Canonical matches expected URL | 115/115 |

### Affected URLs (indexability/technical anomalies)
- **H1 missing (1 page):** `/devices` — HTTP 200, title present, but 0 H1 detected (`H2` used for main heading). Severity: **High** (template/semantic SEO issue on a key commercial landing page).
- **Robots.txt served as HTML page (not plain text robots file):** `GET /robots.txt` returns **HTTP 200 HTML** (Next.js app page via catch-all), title "Apollo Group TV", canonical `https://www.apollostreamtv.com/robots.txt`, content contains normal site UI/no robots directives. There is **no `public/robots.txt` file**. Severity: **Critical** (search engines cannot read valid robots directives; also creates an indexable junk URL).
- **Sitemap.xml served as HTML page (not XML sitemap):** `GET /sitemap.xml` returns **HTTP 200 HTML** (catch-all page), not XML. There is **no `public/sitemap.xml`** and no Next.js sitemap route detected. Severity: **Critical** (no discoverable sitemap for 115 URLs).
- **Junk/extra URL routable:** `/project-transformed.zip` exists in `public/` and is HTTP 200 downloadable (7.8MB). Not in route map but publicly accessible if deployed. Severity: **Medium** (unwanted asset exposure/indexation risk). 
- **Junk asset URLs in public root:** `404`, `backblue.gif`, `fade.gif` present in `public/` (legacy crawl artefacts). Severity: **Low/Medium**.

## 2) Canonicals / duplicates / URL signals
- **Canonical domain configured (measured):** `https://www.apollostreamtv.com` (all 115 pages use this as canonical base). This must be confirmed as the intended production domain by the owner.
- **Canonical consistency:** 115/115 exact self-canonical match for mapped routes (including trailing-slashless form). No canonical mismatches.
- **Duplicate titles:** 0. **Duplicate meta descriptions:** 0.
- **Trailing slash:** Canonicals/routes are non-trailing-slash (except root). No redirect-chain test possible on local dev for slash variants.
- **Redirect chains / HTTP->HTTPS / www vs non-www:** **Not verifiable locally** (no production domain crawl performed). Recommend verifying on production.
- **Duplicate URL risk (technical):** catch-all route will render unknown slugs as pages (observed for `/robots.txt`, `/sitemap.xml`) returning 200 with site shell — this can create soft-404/duplicate thin pages. Severity: **High**.

## 3) On-page metadata & headings (sitewide)
- **Titles:** present on 115/115. Length range 31–63 chars. (Lengths measured; SERP truncation is pixel-based.)
- **Meta descriptions:** present on 115/115. Length range 98–160 chars.
- **H1:** 114/115 pages have exactly 1 H1. Exception: `/devices` (0 H1).
- **H2/H3:** present on content pages (see per-page/blog CSV). Some legacy blog pages have only H2/H3 from template components.
- **HTML lang:** `en-GB` on 115/115.
- **Open Graph:** `og:title`, `og:description`, `og:url`, `og:site_name`, `og:locale=en_GB`, `og:image` present on crawled pages (template-driven). `twitter:card` not detected. Severity: **Low**.
- **Structured data:** WebSite JSON-LD present on 115/115 (`@type=WebSite`, `inLanguage=en-GB`). No Article/FAQ/Breadcrumb/Organization schema detected. Severity: **Medium** (missed rich-result eligibility; also FAQ content exists on FAQ page).

## 4) Images / media
- **Image alt attributes:** no missing/empty `alt` detected on 115/115 pages (0 pages with missing alt). (Measured on rendered HTML.)
- **Image payload (public/):** logo 32KB webp, icon pngs 5–10KB, OG image 50KB, hero/app images ~0.7–2.8MB PNGs in `public/assets/` (largest: `apollostreamtv.png` 2.8MB, `apollostreamtv12a2.png` 2.2MB, several 0.8–1.5MB). Severity: **Medium** (performance/LCP risk, especially mobile).
- **iframes:** none detected on sampled/QA'd key pages.

## 5) Security / headers / misc (limited local evidence)
- HTTPS/HTTP headers/HSTS/CSP: **not measurable on localhost dev server**. Verify on production.
- Mixed content: not observed in local crawl.
- `npm audit`: 0 vulnerabilities (reported/measured previously in this session).

## 6) Status-code inventory (all mapped public routes)
All 115 mapped public routes returned **HTTP 200** in local crawl. Full per-URL inventory is included in `SEO_FULL_AUDIT.md`.

## Priority technical fixes (evidence-based)
1. **Critical:** Implement real `/robots.txt` (plain text) and `/sitemap.xml` (valid XML, all indexable canonicals only).
2. **Critical/High:** Prevent catch-all from returning 200 HTML for unknown/non-page paths (return proper 404) to avoid soft-404/index bloat.
3. **High:** Fix `/devices` missing H1 (single clear H1 aligned to Firestick/Smart TV UK intent).
4. **Medium:** Remove/exclude `project-transformed.zip` and legacy artefacts from public deploy; block from indexing if intentionally kept.
5. **Medium:** Add appropriate structured data (Organization/WebSite search/FAQPage/BreadcrumbList/Article where factual).
6. **Medium:** Optimise large PNG hero/app images (responsive/compressed/modern format) for LCP.
7. **Low:** Add `twitter:card` metadata if social sharing matters.
