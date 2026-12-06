# Apollo Final Performance Regression QA

## Fresh Responsive Evidence

- Route/viewport matrix: **126/126**.
- Overflow: 0.
- Broken images: 0.
- Hydration errors: 0.
- Unexpected console errors: 0.
- Route-level code splitting remains present in the production build.

## Fresh Lighthouse Samples

Lighthouse 12.8.2, Chromium, simulated throttling, local production build. Two representative homepage samples were completed per mode; the prior all-route wrapper exceeded the environment timeout and is not treated as a complete all-route median.

| Mode | Performance samples | LCP | CLS | TBT | FCP | JS | CSS | Images |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| Mobile | 97, 94, 86 | 2,411-2,723 ms | 0.0133-0.0285 | 95-405 ms | 1,391-1,444 ms | 110,700 B | 14,363 B | 140,318 B |
| Desktop | 100, 100, 100 | 597-625 ms | 0.000396-0.002827 | 3-56 ms | 381-396 ms | 110,700 B | 14,363 B | 140,318 B |

The earlier wrapper failed before paint with `NO_FCP`; explicit headless Chromium flags produced six successful controlled samples. The new three-sample medians are Mobile Performance **94** (FCP 1,410 ms, LCP 2,486 ms, TBT 192 ms) and Desktop Performance **100** (FCP 392 ms, LCP 619 ms, TBT 14 ms). These are local lab observations, not field CWV evidence or proof that the small policy/message change caused any difference. No performance rewrite was made. See `APOLLO_FINAL_PERFORMANCE_REGRESSION_INVESTIGATION.md`.
