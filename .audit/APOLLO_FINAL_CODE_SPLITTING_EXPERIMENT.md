# Apollo Final Code Splitting Experiment

## Change retained

The experiment is retained. `pages/[[...slug]].tsx` now uses SSR-preserving `next/dynamic` imports for route-specific page components. FAQ, pricing, and structured-data generation moved to the server-only `getStaticProps` path through `lib/route-schema.ts`. No `ssr: false` loading placeholders were used.

## Why it worked

Static FAQ/pricing imports made unrelated component modules reachable from the catch-all client bundle. After schema generation moved behind `getStaticProps`, Next.js emitted independent route chunks. The homepage receives its Home component chunk; unrelated Devices, FAQ, Contact, Legal, About, and How It Works chunks are not part of the homepage initial route payload.

## Bundle result

| Measurement | Before | After | Change |
|---|---:|---:|---:|
| Catch-all route chunk | 126,933 B | 17,437 B | -109,496 B / -86.3% |
| Catch-all displayed first-load JS | 117 kB | 95.6 kB | -21.4 kB / -18.3% |
| Homepage JavaScript resource bytes | 119,507 B | 97,275 B | -22,232 B / -18.6% |
| Homepage parsed JavaScript | 413,514 B | 321,485 B | -92,029 B / -22.3% |

After dynamic chunks include Home 14,842 B, Subscription 10,490 B plus shared Home, Devices 14,634 B, FAQ 15,390 B, Contact 12,930 B, About 13,211 B, How It Works 11,635 B, and Legal 18,129 B. These are loaded for their own SSR route, not the homepage.

## Lighthouse comparison

| Homepage mobile median | Before | After |
|---|---:|---:|
| Performance | 90 | 90 |
| LCP | 2,463 ms | 2,641 ms |
| TBT | 297 ms | 301 ms |
| FCP | 1,434 ms | 1,453 ms |
| CLS | 0.0133 | 0 |

Desktop Performance remained 100 in both medians. The bundle reduction is meaningful, but it did not reduce TBT or prove a Lighthouse score gain. LCP variation moved unfavorably in this sample and must not be presented as an improvement.

## SEO and behavior

Primary content remains server-rendered. Titles, one H1, editorial paragraphs, FAQ answers, internal links, JSON-LD, static generation, robots directives, and canonical tags were verified after the change. Pricing and WhatsApp behavior were not modified.
