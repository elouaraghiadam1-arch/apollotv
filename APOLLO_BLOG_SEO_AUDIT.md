# APOLLO Blog SEO Audit

## Technical status

- All 10 article routes return HTTP 200 locally.
- Every article has exactly one H1, 14 H2 elements, one H3, eight FAQ entries, and a functional TOC.
- Canonicals are article-relative paths such as `/blog/iptv-uk-trends-2027`.
- Article robots metadata is `noindex,nofollow` by design until a production domain is approved.
- `public/robots.txt` disallows crawling during the temporary local phase.
- The homepage and non-blog route shell were preserved; blog content does not replace those layouts.
- Legacy blog URLs were tested against `SEO_BLOG_AUDIT.csv`: all 104 returned 404.
- Fresh Chromium QA covered all 10 articles at 320px, 390px, 768px, 1024px and 1440px: 50/50 passed.

## Content status

- All articles exceed 3,000 rendered words.
- Each article has an answer-first opening, practical sections, FAQs, source links, and related internal links.
- Each article has 9 local image assets with descriptive alt text and captions.
- Article titles, descriptions, primary keywords, secondary keywords, dates, categories, and authors are defined in `lib/blog-posts.tsx`.
- Authoritative source counts per article are 7, 6, 7, 7, 5, 5, 5, 5, 7 and 5, respectively, in article order.
- Fresh rendered originality audit found zero exact duplicate paragraphs and zero near-duplicate paragraph pairs.

## Source verification

- Verified accessible by automated/browser checks: Freeview, Freely, Premier League pages, Sky Group, Amazon Fire TV, TiviMate, Google TV, Samsung Support, LG Support, Apple TV, BBC iPlayer, Channel 4, Channel 5 and TNT Sports.
- Verified with automated access restrictions: Ofcom returned HTTP 403 in both command-line and Chromium navigation; the official page is reachable but protected by an access challenge.
- Verified with automated access restrictions: ITV returned no document response within the browser verification window and reset the command-line HTTP/2 request; no replacement was made because the official ITV URL remains the authoritative target.
- Broken or outdated source URLs: none identified.
- Unverified: ITV content availability could not be independently inspected because of the automated access restriction.

## Risks and release conditions

- Do not remove `noindex,nofollow` or change `robots.txt` until the production hostname and launch approval are known.
- Source pages are time-sensitive. Fixture, rights, product, and feature statements should be reviewed before publication.
- Ofcom and ITV were not uniformly accessible to the command-line checker; the reports therefore record source URLs and access dates rather than claiming universal HTTP success.
