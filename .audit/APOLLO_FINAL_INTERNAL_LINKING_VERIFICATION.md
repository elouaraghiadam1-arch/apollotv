# Apollo Final Internal Linking Verification

Fresh crawl source: `.audit/evidence/crawl.json`, generated from the local production server after the policy/message changes.

| Metric | Current result |
|---|---:|
| Intended routes | 21 |
| Successful intended routes | 21/21 HTTP 200 |
| Internal link instances | 980 |
| Unique source-to-destination edges | 356 |
| Contextual/editorial internal links | 497 |
| Maximum click depth | 2 |
| Orphan pages | 0 |
| Broken internal links | 0 |
| Redirecting internal links | 0 |
| Exact duplicate paragraph groups | 19 broader/shared groups |
| Homepage contextual Apollo IPTV links | 29 |
| Homepage contextual Apollo TV links | 6 |
| Homepage contextual branded links | 35 |

## Link Graph Findings

- All intended routes are reachable from the homepage graph.
- Removed UK routes and random unknown routes returned genuine HTTP 404.
- No internal redirect chains or soft-404 destinations were found in the crawl.
- The 35 branded homepage anchors are contextual and visible; navigation, logos, and footer links were excluded.
- All ten articles retain exactly two contextual `Apollo IPTV` homepage links.
- The current article-level editorial link evidence is 10 links per article in the article QA output; the broader crawl’s editorial counts include additional page content/template links. No artificial links were added solely to reach a historical number.
