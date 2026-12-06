# Apollo Final Audit Artifact Repair

## Repairs completed
- Corrected the crawl metric object to expose unique intended routes, editorial links, external links, rendered image counts, redirecting internal links, and maximum depth under stable property names.
- Corrected external-link classification so links are retained before internal/external separation. The refreshed crawl records 117 external anchor instances.
- Corrected the internal-link CSV mapping from the actual crawl fields (from, to, anchor, href) and added an aggregated count column.
- Regenerated the matrix with 819 populated rows and no blank data rows.
- Corrected report fields that previously rendered undefined, including maximum depth and brand keyword splits.
- Verified 21 unique intended public routes; duplicate intended route count is 0.

## Refreshed measured totals
- 21/21 intended routes HTTP 200.
- 985 internal link instances; 356 unique source-to-destination edges.
- 502 contextual/editorial internal links.
- 117 external anchor instances.
- 0 redirecting internal links.
- 0 broken internal links; 0 orphan pages; maximum depth 2.

## Remaining artifact limitations
- External destination availability was not treated as a production pass; only rendered href classification was measured.
- Production-domain redirect, sitemap, HTTPS, field-CWV, Search Console, and legal approvals remain unavailable by design.
