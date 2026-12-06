# Apollo Final Route Bundle Baseline

## Architecture

- The application uses the Next.js Pages Router, not the App Router.
- `pages/[[...slug]].tsx` handles 10 commercial/legal routes and statically imported every page component plus FAQ/pricing data for server JSON-LD.
- `pages/blog/index.tsx` and `pages/blog/[slug].tsx` are separate Pages Router entries with separate chunks.
- `_app.tsx` contains only global CSS imports and the page component wrapper.

## Fresh pre-change baseline

Measured against the local production build with Lighthouse 12.8.2, Chromium 148, simulated mobile/desktop throttling, three repeats per route/mode for `/`, `/subscription`, `/devices`, `/faq`, `/blog`, one article, and `/terms`.

| Route | Mobile JS bytes | Mobile parsed JS | Performance | LCP | TBT | Desktop Performance |
|---|---:|---:|---:|---:|---:|---:|
| `/` | 119,507 B / 116.7 KiB | 413,514 B | 90 | 2,463 ms | 297 ms | 100 |
| `/subscription` | 119,507 B / 116.7 KiB | 413,514 B | 89 | 2,594 ms | 357 ms | 100 |
| `/devices` | 119,507 B / 116.7 KiB | 413,514 B | 88 | 2,630 ms | 349 ms | 100 |
| `/faq` | 119,507 B / 116.7 KiB | 413,514 B | 88 | 2,594 ms | 362 ms | 100 |
| `/blog` | 100,309 B / 98.0 KiB | 339,190 B | 88 | 2,951 ms | 309 ms | 100 |
| representative article | 107,979 B / 105.4 KiB | 345,678 B | 88 | 2,565 ms | 359 ms | 100 |
| `/terms` | 119,507 B / 116.7 KiB | 413,514 B | 82 | 2,620 ms | 502 ms | 100 |

The catch-all route build entry was 126,933 bytes and its displayed first-load bundle was 117 kB. The baseline evidence is in `.audit/evidence/route-bundle-baseline.json`.

These JavaScript bytes are Lighthouse `total-byte-weight` JavaScript resource bytes, not field transfer data. Parsed size is Lighthouse script-treemap resource bytes.
