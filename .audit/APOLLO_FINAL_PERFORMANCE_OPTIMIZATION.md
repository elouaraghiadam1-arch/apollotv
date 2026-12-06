# Apollo Final Performance Optimization

## Before and after
| Scope | Performance | LCP | TBT | CLS |
|---|---:|---:|---:|---:|
| Homepage mobile before | 69 median | 4,592 ms median | 570 ms median | 0.0133 |
| Homepage mobile after | 89 median | 2504 ms median | 359 ms median | 0.0133 |
| Homepage desktop before | 99 median | 928 ms median | 63 ms median | 0.0004 |
| Homepage desktop after | 100 median | 632 ms median | 29 ms median | 0.0004 |

## Implemented optimization
- Converted the 1200x800 homepage hero background from PNG (412,751 bytes) to WebP (105,946 bytes), preserving dimensions and visual role.
- Added a homepage-only WebP preload so the CSS background LCP resource is discoverable earlier.
- Added a small CSS override without redesigning layout or removing content.

## Measured bottlenecks
- Before optimization, the homepage hero background was the LCP element and the 412 KB PNG was the largest asset.
- Mobile main-thread work and style/layout remained material after optimization; homepage mobile TBT improved but remains above the 200 ms target.
- No third-party request, field-CWV, or production CDN bottleneck was measured.

## Targets
The mobile homepage after result is close to but does not meet all requested targets: Performance 89 (<90), LCP 2504 ms (>2500), TBT 359 ms (>200). No artificial content hiding or Lighthouse manipulation was used.
