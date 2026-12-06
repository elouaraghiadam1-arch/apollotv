# SEO Action Plan (UK IPTV)

**Date:** 2026-12-04  
**Based on:** local crawl of 115 public URLs, HTML audits, Lighthouse lab (homepage), and codebase inspection.  
**No changes were made to site content, design, pricing, URLs, canonicals, or WhatsApp config.**

## Priority legend
- **P0 (Critical):** blocks/indexation or causes major SEO malfunction.
- **P1 (High):** significant ranking/indexation/UX impact.
- **P2 (Medium):** meaningful improvement opportunity.
- **P3 (Low):** hygiene/optimisation.

## Prioritised actions

| Priority | Issue (evidence) | Affected URLs | Recommendation | Effort |
|---|---|---|---|---|
| P0 | `/robots.txt` returns 200 HTML page (not robots directives) | `/robots.txt` (+ crawl behaviour) | Create valid plain-text robots.txt (allow public pages, reference sitemap URL). Ensure catch-all does not serve it as HTML. | Low |
| P0 | `/sitemap.xml` returns 200 HTML page (not XML) | `/sitemap.xml` and all 115 indexable URLs | Generate valid XML sitemap containing only canonical indexable 200 URLs; submit in robots and Search Console (production). | Low/Med |
| P1 | Catch-all renders unknown paths as 200 HTML (soft-404 risk) | Any unknown slug incl. `/robots.txt`, `/sitemap.xml` behaviour | Return true 404 for unknown routes not in route map/static files; keep real 404 status/meta. | Med |
| P1 | `/devices` missing H1 | `/devices` | Add one clear H1 aligned to “IPTV for Firestick & Smart TV UK / Compatible devices” intent. Keep existing design. | Low |
| P1 | Blog originality/ownership unverified (legacy captured HTML in `public/`) | 104 blog URLs | Confirm content rights/licence/originality before relying on pages commercially. Replace or rewrite non-original/thin articles with original UK-specific content. | High |
| P2 | Thin/near-thin blog content (measured word counts) | 103 blog posts flagged (see CSV) | Expand with original, useful UK-specific guidance; consolidate where intent overlaps. | High |
| P2 | Keyword cannibalisation/overlap (heuristic) | Smart TV cluster (10 posts), Wi-Fi/router cluster (6+2), Android cluster (4), Firestick cluster (2), login (2) | Define one primary intent per URL; differentiate titles/H1s/intros; merge or canonicalise only with business approval (not done). | Med/High |
| P2 | Structured data limited to WebSite | All pages (template), especially `/faq`, blog posts | Add FAQPage on FAQ page (if content matches), Article/BlogPosting on articles (only with verified dates/author), Organization on site. Validate in Rich Results Test. | Med |
| P2 | Large image payloads | `/` and pages using hero/app PNGs (`public/assets/*.png`, up to ~2.8MB) | Compress/resize/serve modern formats and responsive sizes; keep visual parity. | Med |
| P2 | Public ZIP/legacy artefacts exposed | `/project-transformed.zip`, `/404`, `/backblue.gif`, `/fade.gif` in public | Remove from production deploy or block access; avoid indexation. | Low |
| P3 | No `twitter:card` / limited social metadata | All pages | Add twitter card/meta if needed. | Low |
| P3 | Homepage mobile lab TBT/JS cost (lab) | `/` | Reduce JS/hydration where safe; keep design/functionality. Validate on production field data. | Med |
| P3 | No author/published/updated editorial metadata visible | Blog posts | Add only where factual/verified (real author, real dates). Do not fabricate. | Low/Med |
| P3 | External references limited (mostly WhatsApp) | Blog/commercial pages | Where helpful, add authoritative UK-relevant external references (regulators/manufacturers) — editorial decision. | Low |

## Blog-specific actions (see `SEO_BLOG_AUDIT.csv`)
- **Preserve (but review):** pages with clear intent, decent structure, and no near-duplicate flag — still require originality/legal review.
- **Improve:** thin pages (<500 words, especially <300) with useful intent; add UK-specific detail, screenshots only if owned, clear steps, and internal links.
- **Consolidate/replace:** overlapping Smart TV/Wi-Fi topics where multiple pages target same intent; replace any non-original text with original content.
- **Do not delete URLs blindly:** if consolidation is chosen later, use proper redirects/canonicals with owner approval.

## Measurement next steps (production only)
- Verify real production domain and www/non-www/HTTP(S) behaviour.
- Submit sitemap in Google Search Console/Bing Webmaster Tools.
- Monitor Indexing, CWV (field), CTR, queries, and 404/soft-404 reports.
- Run Lighthouse on production mobile/desktop and CrUX/PageSpeed field data when available.

## Limitations / honesty
- No GSC/GA/log/crawl-budget data available.
- No search volume/difficulty/ranking data used or invented.
- Local dev crawl may differ from production (headers, caching, CDN, robots).
- Content originality cannot be proven by code audit alone; legacy captured HTML is a risk signal.
