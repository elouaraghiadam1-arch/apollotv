# Apollo Final Performance Regression Investigation

## Scope

Controlled homepage Lighthouse samples were run against the local production server at `http://127.0.0.1:3000/` using Lighthouse 12.8.2, Chromium, simulated throttling, and three sequential samples per mode.

## Results

| Mode | Performance median | FCP median | LCP median | TBT median | CLS median | Script transfer | Requests |
|---|---:|---:|---:|---:|---:|---:|---:|
| Mobile | 94 | 1,410 ms | 2,486 ms | 192 ms | 0.0133 | 110,698 B | 10 |
| Desktop | 100 | 392 ms | 619 ms | 14 ms | 0.0004 | 110,698 B | 10 |

The desktop FCP median is **392 ms**; the table's mobile/desktop FCP values are therefore 1,410 ms and 392 ms respectively. The mobile samples were 97, 94, and 86. The desktop samples were 100, 100, and 100.

## Interpretation

- The mobile result is variable but materially better than the earlier 84-89 local samples.
- Desktop remains stable at 100.
- The homepage JavaScript transfer remains approximately 110.7 KB and route-level chunks remain present.
- A Chrome DevTools trace recorded no task at or above five seconds; the largest recorded layout task was approximately 92 ms.
- The previous `lighthouse-home-after.mjs` wrapper failed before paint with `NO_FCP`; explicit headless Chromium flags made the direct and repeated runs succeed. This is an environment/tooling failure, not evidence of a site rendering failure.
- No performance code correction is justified by this evidence. Field CWV, INP, production-host timing, and the historical test-environment equivalence remain unavailable.

## Evidence

- `.audit/evidence/lighthouse/home-mobile-after-seq-1.json`
- `.audit/evidence/lighthouse/home-mobile-after-seq-2.json`
- `.audit/evidence/lighthouse/home-mobile-after-seq-3.json`
- `.audit/evidence/lighthouse/home-desktop-after-seq-1.json`
- `.audit/evidence/lighthouse/home-desktop-after-seq-2.json`
- `.audit/evidence/lighthouse/home-desktop-after-seq-3.json`
- `.audit/evidence/home-mobile-trace-current.json`
