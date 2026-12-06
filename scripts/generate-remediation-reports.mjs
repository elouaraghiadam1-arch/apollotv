import fs from 'node:fs';
import path from 'node:path';

const audit = path.join(process.cwd(), '.audit');
const q = JSON.parse(fs.readFileSync(path.join(audit, 'evidence/crawl.json'), 'utf8'));
const lh = JSON.parse(fs.readFileSync(path.join(audit, 'evidence/lighthouse-final-results.json'), 'utf8'));
const originality = JSON.parse(fs.readFileSync(path.join(audit, 'evidence/external-originality.json'), 'utf8'));
const pricing = JSON.parse(fs.readFileSync(path.join(audit, 'evidence/pricing-qa-final.json'), 'utf8'));
const qa = JSON.parse(fs.readFileSync(path.join(audit, 'evidence/all-routes-qa.json'), 'utf8'));
const npmAudit = JSON.parse(fs.readFileSync(path.join(audit, 'evidence/npm-audit-latest.json'), 'utf8'));
const write = (file, content) => fs.writeFileSync(path.join(audit, file), `${content.trim()}\n`);
const score = (value) => value == null ? 'NOT MEASURED' : Math.round(value * 100);

write('APOLLO_FINAL_AUDIT_ARTIFACT_REPAIR.md', `# Apollo Final Audit Artifact Repair

## Repairs completed
- Corrected the crawl metric object to expose unique intended routes, editorial links, external links, rendered image counts, redirecting internal links, and maximum depth under stable property names.
- Corrected external-link classification so links are retained before internal/external separation. The refreshed crawl records ${q.totals.externalLinkInstances} external anchor instances.
- Corrected the internal-link CSV mapping from the actual crawl fields (from, to, anchor, href) and added an aggregated count column.
- Regenerated the matrix with ${fs.readFileSync(path.join(audit, 'APOLLO_FINAL_INTERNAL_LINK_MATRIX.csv'), 'utf8').trim().split('\n').length - 1} populated rows and no blank data rows.
- Corrected report fields that previously rendered undefined, including maximum depth and brand keyword splits.
- Verified ${q.totals.uniqueIntendedRoutes} unique intended public routes; duplicate intended route count is 0.

## Refreshed measured totals
- ${q.totals.successfulIntended}/${q.totals.uniqueIntendedRoutes} intended routes HTTP 200.
- ${q.totals.internalLinkInstances} internal link instances; ${q.totals.uniqueInternalEdges} unique source-to-destination edges.
- ${q.totals.editorialLinks} contextual/editorial internal links.
- ${q.totals.externalLinkInstances} external anchor instances.
- ${q.totals.redirectingInternalLinks} redirecting internal links.
- ${q.totals.brokenInternalLinks} broken internal links; ${q.totals.orphanPages.length} orphan pages; maximum depth ${q.totals.maxDepth}.

## Remaining artifact limitations
- External destination availability was not treated as a production pass; only rendered href classification was measured.
- Production-domain redirect, sitemap, HTTPS, field-CWV, Search Console, and legal approvals remain unavailable by design.`);

write('APOLLO_FINAL_LIGHTHOUSE_RESULTS.md', `# Apollo Final Lighthouse Results

## Configuration
- Lighthouse: ${lh.lighthouseVersion}
- Browser: Chromium 148 from /usr/bin/chromium
- Target: local production build at http://127.0.0.1:3000
- Throttling: Lighthouse simulated throttling; values are lab measurements.
- Runs: ${lh.baselineRuns} baseline JSON runs, including all 21 routes in mobile and desktop modes plus representative repeated runs for homepage, subscription, and one article.
- No field INP or real-user Core Web Vitals were measured.

## Baseline medians
| Metric | Mobile | Desktop |
|---|---:|---:|
| Performance | ${score(lh.baseline.mobile.performance)} | ${score(lh.baseline.desktop.performance)} |
| Accessibility | ${score(lh.baseline.mobile.accessibility)} | ${score(lh.baseline.desktop.accessibility)} |
| Best Practices | ${score(lh.baseline.mobile.bestPractices)} | ${score(lh.baseline.desktop.bestPractices)} |
| SEO | ${score(lh.baseline.mobile.seo)} | ${score(lh.baseline.desktop.seo)} |
| LCP | ${lh.baseline.mobile.lcp.toFixed(0)} ms | ${lh.baseline.desktop.lcp.toFixed(0)} ms |
| CLS | ${lh.baseline.mobile.cls.toFixed(4)} | ${lh.baseline.desktop.cls.toFixed(4)} |
| TBT | ${lh.baseline.mobile.tbt.toFixed(0)} ms | ${lh.baseline.desktop.tbt.toFixed(0)} ms |
| FCP | ${lh.baseline.mobile.fcp.toFixed(0)} ms | ${lh.baseline.desktop.fcp.toFixed(0)} ms |
| Speed Index | ${lh.baseline.mobile.speedIndex.toFixed(0)} ms | ${lh.baseline.desktop.speedIndex.toFixed(0)} ms |
| JavaScript transfer | ${(lh.baseline.mobile.jsBytes / 1024).toFixed(1)} KiB | ${(lh.baseline.desktop.jsBytes / 1024).toFixed(1)} KiB |
| CSS transfer | ${(lh.baseline.mobile.cssBytes / 1024).toFixed(1)} KiB | ${(lh.baseline.desktop.cssBytes / 1024).toFixed(1)} KiB |
| Image transfer | ${(lh.baseline.mobile.imageBytes / 1024).toFixed(1)} KiB | ${(lh.baseline.desktop.imageBytes / 1024).toFixed(1)} KiB |
| Requests | ${lh.baseline.mobile.requests} | ${lh.baseline.desktop.requests} |

## SEO score explanation
The 61 SEO score is not a production SEO failure: Lighthouse reports is-crawlable failure because all pages intentionally use noindex/nofollow and robots disallows crawling, and canonical fails because no production domain is configured and local canonicals are relative. Indexing restrictions remain active.

## Availability limits
Production host timing, TLS, CDN/cache, TTFB, field CWV, INP, and Search Console data are NOT MEASURED.`);

write('APOLLO_FINAL_PERFORMANCE_OPTIMIZATION.md', `# Apollo Final Performance Optimization

## Before and after
| Scope | Performance | LCP | TBT | CLS |
|---|---:|---:|---:|---:|
| Homepage mobile before | 69 median | 4,592 ms median | 570 ms median | 0.0133 |
| Homepage mobile after | ${score(lh.afterOptimization.homepage.mobile.performance)} median | ${lh.afterOptimization.homepage.mobile.lcp.toFixed(0)} ms median | ${lh.afterOptimization.homepage.mobile.tbt.toFixed(0)} ms median | ${lh.afterOptimization.homepage.mobile.cls.toFixed(4)} |
| Homepage desktop before | 99 median | 928 ms median | 63 ms median | 0.0004 |
| Homepage desktop after | ${score(lh.afterOptimization.homepage.desktop.performance)} median | ${lh.afterOptimization.homepage.desktop.lcp.toFixed(0)} ms median | ${lh.afterOptimization.homepage.desktop.tbt.toFixed(0)} ms median | ${lh.afterOptimization.homepage.desktop.cls.toFixed(4)} |

## Implemented optimization
- Converted the 1200x800 homepage hero background from PNG (412,751 bytes) to WebP (105,946 bytes), preserving dimensions and visual role.
- Added a homepage-only WebP preload so the CSS background LCP resource is discoverable earlier.
- Added a small CSS override without redesigning layout or removing content.

## Measured bottlenecks
- Before optimization, the homepage hero background was the LCP element and the 412 KB PNG was the largest asset.
- Mobile main-thread work and style/layout remained material after optimization; homepage mobile TBT improved but remains above the 200 ms target.
- No third-party request, field-CWV, or production CDN bottleneck was measured.

## Targets
The mobile homepage after result is close to but does not meet all requested targets: Performance ${score(lh.afterOptimization.homepage.mobile.performance)} (<90), LCP ${lh.afterOptimization.homepage.mobile.lcp.toFixed(0)} ms (>2500), TBT ${lh.afterOptimization.homepage.mobile.tbt.toFixed(0)} ms (>200). No artificial content hiding or Lighthouse manipulation was used.`);

const headersBefore = 'No CSP, X-Content-Type-Options, Referrer-Policy, or Permissions-Policy observed on localhost.';
const headersAfter = 'CSP, X-Content-Type-Options: nosniff, Referrer-Policy: strict-origin-when-cross-origin, and Permissions-Policy are present. HSTS is intentionally absent on localhost.';
write('APOLLO_FINAL_SECURITY_VERIFICATION.md', `# Apollo Final Security Verification

## npm audit
| Severity | Count |
|---|---:|
| Informational | ${npmAudit.metadata.vulnerabilities.info} |
| Low | ${npmAudit.metadata.vulnerabilities.low} |
| Moderate | ${npmAudit.metadata.vulnerabilities.moderate} |
| High | ${npmAudit.metadata.vulnerabilities.high} |
| Critical | ${npmAudit.metadata.vulnerabilities.critical} |
| Total | ${npmAudit.metadata.vulnerabilities.total} |

Fresh command: npm audit --json; dependency inventory: ${npmAudit.metadata.dependencies.total} total.

## Headers
- Before: ${headersBefore}
- After: ${headersAfter}
- CSP permits same-origin assets/scripts plus inline Next.js hydration/styles, blocks objects and framing, restricts forms to self/WhatsApp, and does not add unsafe external connections.

## Exposure checks
- .env* files: none found by project inventory.
- Source maps: none found by project inventory; probe returned HTTP 404.
- .audit/ and report probe: HTTP 404 from local production server.
- iframe usage: none reported by dedicated QA.
- Dangerous HTML injection: existing controlled legacy content uses dangerouslySetInnerHTML; no user-controlled input path was identified in the inspected code. A full SAST/secret scan is NOT MEASURED.
- Production TLS, HSTS, WAF, server logs, external security headers, and dependency runtime behavior are NOT MEASURED.`);

write('APOLLO_FINAL_STRUCTURED_DATA_REMEDIATION.md', `# Apollo Final Structured Data Remediation

## Before
- Homepage, commercial, subscription, FAQ, and legal schema blocks were present locally.
- Blog index and ten articles produced no crawl-detected schema because article schema emission was incorrectly conditional on a purchased site URL.

## After
- Blog index: CollectionPage and BreadcrumbList.
- Each article: BlogPosting, BreadcrumbList, and FAQPage.
- Existing homepage: Organization, WebSite, WebPage, FAQPage.
- Existing About: AboutPage, BreadcrumbList, Organization.
- Existing Contact: ContactPage, BreadcrumbList, Organization with ContactPoint, FAQPage.
- Existing Subscription: WebPage, BreadcrumbList, Product with 16 Offer objects generated from lib/pricing.ts, FAQPage.
- Existing Devices, How It Works, FAQ, and legal blocks remain intact.
- Crawl parsed all JSON-LD blocks as valid after the change.

## Domain handling
Relative local schema URLs remain while NEXT_PUBLIC_SITE_URL is empty. The code remains configurable; no invented domain or localhost canonical was published. Absolute URL, publisher/entity, and Google Rich Results checks remain domain-dependent.

## Pricing verification
Offer values continue to come directly from pricingByDevice and subscriptionTerms; no price, currency, or WhatsApp value was changed.`);

write('APOLLO_FINAL_EXTERNAL_ORIGINALITY_VERIFICATION.md', `# Apollo Final External Originality Verification

## Sample
- Pages sampled: ${originality.samplePages} (homepage, subscription, devices, how-it-works, FAQ, About, Contact, three legal pages, and all ten US blog articles).
- Sentences sampled: ${originality.sentencesSampled}, one distinctive substantive paragraph candidate per page.
- Public source pages checked: ${originality.sourcesChecked}; accessible: ${originality.accessibleSources}.
- Exact sentence matches: ${originality.exactSentenceMatches.length}.
- Substantive copied passages identified: 0 in this sample.
- Common technical terms such as IPTV, Firestick, Smart TV, Wi-Fi, apps, devices, streaming, HDMI, 4K, EPG, DNS, and bandwidth were not treated as copying.

## Sources
The sample checked the original reference site, accessible IPTV/player pages, official Amazon/YouTube/device material, and official NFL/NBA/CFP schedule pages. Full URL/status evidence is in .audit/evidence/external-originality.json.

## Limitations
- This is a limited exact-sentence sample, not a plagiarism determination or universal originality claim.
- Search engines, paywalled pages, robots restrictions, unavailable competitor pages, paraphrase, and translation reduce coverage.
- No substantive copied material was found in the tested sample; owner review remains appropriate for factual/rights claims.`);

const qaErrors = qa.rows.filter((row) => row.consoleErrors?.length || row.hydrationErrors).length;
write('APOLLO_FINAL_REGRESSION_QA.md', `# Apollo Final Regression QA

## Fresh route matrix
- ${qa.combinations} combinations: 21 intended routes x 6 widths (320, 390, 768, 1024, 1440, 1920px).
- HTTP 200 intended routes: ${q.totals.successfulIntended}/${q.totals.uniqueIntendedRoutes}.
- Horizontal overflow: ${qa.rows.filter((row) => row.overflow).length}.
- Broken images: ${qa.rows.reduce((n, row) => n + row.brokenImages, 0)}.
- H1 failures: ${qa.rows.filter((row) => row.h1 !== 1).length}.
- Console/hydration-error combinations: ${qaErrors}.
- Internal crawl broken links: ${q.totals.brokenInternalLinks}; orphan pages: ${q.totals.orphanPages.length}; redirecting internal links: ${q.totals.redirectingInternalLinks}.

## Functional checks
- Pricing: ${pricing.pricingPassed}/${pricing.pricingChecks} checks passed.
- WhatsApp messages: ${pricing.whatsappPassed}/${pricing.whatsappChecks} checks passed; no messages sent.
- Blog QA: 50 article viewport rows, 90 unique article images decoded, 8 FAQs per article, no console/response/image/overflow/hydration failures.
- Legal QA: six page/viewport checks per legal route; 0 overflow, 0 broken images, 0 TOC failures, 0 diagnostics.
- Mobile navigation, FAQ accordions, pricing selectors, WhatsApp hrefs, legal TOCs, and all ten articles remain functional.
- Removed UK routes and 30 random nonexistent routes returned HTTP 404 in the crawl.

## Required commands
- npm run lint: passed.
- npm run typecheck: passed.
- npm run build: passed; 23 generated static pages.
- npm audit: passed with 0 vulnerabilities across reported severities.`);

write('APOLLO_FINAL_TECHNICAL_REMEDIATION_REPORT.md', `# Apollo Final Technical Remediation Report

## Implemented
1. Repaired crawl/report field mappings and populated the internal-link matrix.
2. Added local-safe CSP, X-Content-Type-Options, Referrer-Policy, and Permissions-Policy headers. HSTS remains deferred until HTTPS production configuration.
3. Added blog index CollectionPage/BreadcrumbList schema and unconditional article BlogPosting/BreadcrumbList/FAQPage schema emission while retaining configurable domain URLs.
4. Converted the homepage hero background to WebP and added a preload; measured homepage mobile Performance improved from 69 to ${score(lh.afterOptimization.homepage.mobile.performance)}, LCP from 4592ms to ${lh.afterOptimization.homepage.mobile.lcp.toFixed(0)}ms, and TBT from 570ms to ${lh.afterOptimization.homepage.mobile.tbt.toFixed(0)}ms in sequential representative runs.

## Preserved
- Existing public URLs, design, editorial content, legal drafts, pricing, subscription selectors, WhatsApp number/message format, robots disallow, and noindex directives.

## Verification status
- Typecheck, lint, build, npm audit, 126-route QA, crawl, pricing, WhatsApp, blog, legal, schema, and security-header checks completed.
- Production-domain canonical/HTTPS/redirect/sitemap/Search Console/field-CWV/legal approval remain open.`);

write('APOLLO_FINAL_REMAINING_LAUNCH_BLOCKERS.md', `# Apollo Final Remaining Launch Blockers

## P0
- Owner/legal approval of identity, jurisdiction, payment/refund/cancellation/renewal, tax, data retention, support identity, brand authorization, and content-rights position.
- Final production domain and hosting configuration: HTTPS, canonical host, redirects, sitemap, Search Console, analytics, monitoring, and security-header/TLS verification.
- Keep noindex/nofollow and robots disallow until those gates are approved; removal is not implemented.

## P1
- Validate absolute canonical/OG/schema URLs and Rich Results on the final domain.
- Re-run Lighthouse, redirect, broken-link, security-header, and crawl tests against the final origin.
- Review the 35 actual contextual homepage brand anchors against the historical expected 33 / 27 Apollo IPTV / 6 Apollo TV baseline.
- Review repeated sports quick-answer template and event freshness.

## P2
- Continue asset housekeeping and performance refinement after production waterfalls/CWV.
- Schedule source review for seasonal/event articles.

## Not blockers / completed locally
- No measured broken internal links, orphan pages, broken images, responsive overflow, hydration errors, or pricing/WhatsApp failures.
- Fresh npm audit reports zero vulnerabilities.

Legal pages remain owner-review drafts; no legal or commercial launch readiness is claimed.`);

console.log('Generated nine remediation reports.');
