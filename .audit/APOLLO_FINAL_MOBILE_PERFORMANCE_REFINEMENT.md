# Apollo Final Mobile Performance Refinement

## Evidence

- Lighthouse local production median: mobile Performance 84, LCP 2532 ms, TBT 469 ms; homepage after hero WebP/preload: Performance 89, LCP 2504 ms, TBT 359 ms.
- Chromium 148 trace at 390x844 on `/` captured 1,307 events and 15 resources.
- Largest observed trace slices were Layout 121.8 ms, framework `FunctionCall` 50.9 ms, `main.js` evaluation 47.0 ms, and UpdateLayoutTree 43.4 ms. No individual captured task exceeded 500 ms.
- Homepage route chunk evaluation was 5.2 ms in the trace; framework startup/parsing is the larger measured JavaScript cost.
- Generated chunks include approximately 140 KB framework, 124 KB main, 124 KB catch-all route, and 20 KB shared route chunk before transfer compression.

## Decision

No rendering, interaction, content, or CSS behavior was intentionally changed. The route-level split was subsequently tested and retained; its measured result is documented in `APOLLO_FINAL_CODE_SPLITTING_EXPERIMENT.md`.

## Limits

These are local lab measurements, not field CWV or production-host evidence. The trace does not prove the source of all Lighthouse TBT because simulated throttling and trace scheduling differ. Production CDN, compression, TTFB, and INP remain unmeasured.
