# SEO Full Audit (UK IPTV)

**Project:** `~/Projects/apollostreamtvtaha`  
**Crawl date:** 2026-12-04  
**Crawl method:** Local dev server `http://localhost:3000` — HTTP fetch + HTML parse for every mapped public route.  
**Scope:** 115 public URLs (104 blog articles, 11 non-blog pages).  
**Business context (verified):** UK IPTV/entertainment streaming, en-GB, GBP (£), WhatsApp CTA. No pharmacy/health context observed.

## Measured totals
| Metric | Value |
|---|---:|
| Public routes audited | 115 |
| Blog articles audited | 104 |
| Non-blog pages audited | 11 |
| HTTP 200 | 115 |
| Non-200 | 0 |
| Noindex | 0 |
| Missing titles | 0 |
| Missing meta descriptions | 0 |
| Duplicate titles | 0 |
| Duplicate meta descriptions | 0 |
| Canonical mismatches | 0 |
| Pages with H1 != 1 | 1 |
| Pages with missing image alt | 0 |
| Total internal link instances (HTML `<a>` to internal paths) | 4159 |
| Total external link instances | 2 |
| Orphan pages (no internal inlink from crawled pages) | 0 |
| Pages at click depth 0 | 1 |
| Pages at click depth 1 | 12 |
| Pages at click depth 2 | 102 |
| Pages at depth >=3 / unreachable | 0 / 0 |

## Critical / High findings
1. **Critical — `/robots.txt` is not a robots file.** Returns 200 HTML app page (not `text/plain` robots directives). No `public/robots.txt` exists. Also routable/indexable as a junk page.
2. **Critical — `/sitemap.xml` is not a sitemap.** Returns 200 HTML app page (not XML). No sitemap file/route exists.
3. **High — catch-all returns 200 for unknown slugs** (soft-404 risk / thin duplicates). Confirmed by robots/sitemap behavior.
4. **High — `/devices` missing H1.** Key UK commercial landing page has 0 H1 and 5 H2s.
5. **Medium — `public/project-transformed.zip` (7.8MB) publicly accessible.** Not an intended SEO landing page.
6. **Medium — Structured data limited to WebSite only.** No FAQ/Article/Breadcrumb/Organization schema.
7. **Medium — Large hero/app PNG payloads** in `public/assets/` (up to ~2.8MB).

## Per-page inventory (all 115 public URLs)
| Route | Status | Indexable (meta robots) | Canonical | Title (len) | Meta desc len | H1 | H2 | H3 | Words(main) | Images | Missing alt | Internal links | External links | Inlinks (unique pages) | Outlinks (unique pages) | Depth |
|---|---:|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| / | 200 | indexable | OK | IPTV UK \| Apollo Group TV Streaming Subscription (48) | 141 | 1 | 8 | 24 | 849 | 3 | 0 | 32 | 0 | 115 | 13 | 0 |
| /about | 200 | indexable | OK | About Apollo Group TV \| Our Streaming Platform (46) | 158 | 1 | 4 | 11 | 352 | 2 | 0 | 30 | 0 | 115 | 11 | 1 |
| /blog | 200 | indexable | OK | Apollo Group TV Blog: Streaming Guides & Setup Tips (51) | 149 | 1 | 104 | 4 | 3674 | 2 | 0 | 230 | 0 | 115 | 115 | 1 |
| /blog/2-4ghz-vs-5ghz-wifi-for-streaming | 200 | indexable | OK | 2.4GHz vs 5GHz Wi-Fi for Streaming \| Apollo Group TV (52) | 108 | 1 | 7 | 4 | 252 | 2 | 0 | 34 | 0 | 6 | 16 | 2 |
| /blog/accessibility-remote-features-for-streaming-devices | 200 | indexable | OK | Accessibility Remote Features for Streaming \| Apollo Group TV (61) | 114 | 1 | 6 | 4 | 222 | 2 | 0 | 35 | 0 | 4 | 17 | 2 |
| /blog/age-appropriate-profiles-vs-parental-controls | 200 | indexable | OK | Profiles vs Parental Controls Explained \| Apollo Group TV (57) | 129 | 1 | 6 | 4 | 239 | 2 | 0 | 35 | 0 | 4 | 17 | 2 |
| /blog/android-tv-box-buying-guide | 200 | indexable | OK | Android TV Box Buying Guide \| Apollo Group TV (45) | 101 | 1 | 6 | 4 | 270 | 2 | 0 | 36 | 0 | 5 | 17 | 2 |
| /blog/android-tv-tips-for-smoother-streaming | 200 | indexable | OK | Android TV Tips for Smoother Streaming \| Apollo Group TV (56) | 141 | 1 | 7 | 4 | 274 | 2 | 0 | 36 | 0 | 4 | 17 | 2 |
| /blog/annual-vs-monthly-streaming-plans-compared | 200 | indexable | OK | Annual vs Monthly Streaming Plans Compared \| Apollo Group TV (60) | 143 | 1 | 7 | 5 | 286 | 2 | 0 | 34 | 0 | 6 | 16 | 2 |
| /blog/antenna-vs-streaming-for-local-channels | 200 | indexable | OK | Antenna vs Streaming for Local Channels \| Apollo Group TV (57) | 117 | 1 | 6 | 4 | 237 | 2 | 0 | 34 | 0 | 3 | 16 | 2 |
| /blog/apollo-group-tv-login-help | 200 | indexable | OK | Apollo Group TV Login Help & Sign-In Problems (45) | 157 | 1 | 8 | 10 | 547 | 2 | 0 | 43 | 0 | 25 | 20 | 2 |
| /blog/apollo-group-tv-not-working-fixes | 200 | indexable | OK | Apollo Group TV Not Working? Common Fixes (41) | 160 | 1 | 1 | 7 | 326 | 2 | 0 | 26 | 0 | 15 | 11 | 2 |
| /blog/apollo-group-tv-on-firestick | 200 | indexable | OK | Apollo Group TV Firestick Setup Guide (37) | 152 | 1 | 8 | 9 | 477 | 2 | 0 | 43 | 0 | 9 | 22 | 1 |
| /blog/apollo-group-tv-on-iphone-and-ipad | 200 | indexable | OK | Apollo Group TV App for iPhone, iPad & Android (46) | 149 | 1 | 9 | 5 | 389 | 2 | 0 | 42 | 0 | 14 | 22 | 2 |
| /blog/apollo-group-tv-smart-tv-setup | 200 | indexable | OK | Apollo Group TV Smart TV Setup & Troubleshooting (48) | 153 | 1 | 9 | 5 | 416 | 2 | 0 | 43 | 0 | 28 | 23 | 2 |
| /blog/apollo-stream-tv | 200 | indexable | OK | Apollo Group TV: Plans & Getting Started (40) | 129 | 1 | 8 | 5 | 335 | 2 | 0 | 36 | 0 | 4 | 15 | 2 |
| /blog/apollo-stream-tv-plans-explained | 200 | indexable | OK | Apollo Group TV Plans Explained (31) | 113 | 1 | 1 | 11 | 398 | 2 | 0 | 25 | 0 | 7 | 11 | 2 |
| /blog/apollo-stream-tv-pricing | 200 | indexable | OK | Apollo Group TV Pricing Breakdown (33) | 136 | 1 | 8 | 5 | 384 | 2 | 0 | 35 | 0 | 11 | 16 | 2 |
| /blog/apollo-stream-tv-review | 200 | indexable | OK | Apollo Group TV Review: What to Know First (42) | 138 | 1 | 9 | 5 | 424 | 2 | 0 | 37 | 0 | 4 | 17 | 2 |
| /blog/apollo-television | 200 | indexable | OK | Apollo Television: Beginner's Guide \| Apollo Group TV (53) | 144 | 1 | 7 | 4 | 307 | 2 | 0 | 37 | 0 | 3 | 18 | 2 |
| /blog/apollo-tv | 200 | indexable | OK | Apollo TV Explained: Platform Overview \| Apollo Group TV (56) | 127 | 1 | 7 | 4 | 329 | 2 | 0 | 40 | 0 | 3 | 17 | 2 |
| /blog/apple-tv-streaming-tips | 200 | indexable | OK | Apple TV Streaming Tips (tvOS) \| Apollo Group TV (48) | 113 | 1 | 7 | 4 | 306 | 2 | 0 | 36 | 0 | 4 | 17 | 2 |
| /blog/audio-description-for-streaming-explained | 200 | indexable | OK | What Is Audio Description? Streaming Guide \| Apollo Group TV (60) | 143 | 1 | 6 | 4 | 243 | 2 | 0 | 35 | 0 | 5 | 17 | 2 |
| /blog/bandwidth-throttling-and-streaming-explained | 200 | indexable | OK | Bandwidth Throttling and Streaming Explained \| Apollo Group TV (62) | 115 | 1 | 6 | 4 | 259 | 2 | 0 | 33 | 0 | 4 | 16 | 2 |
| /blog/best-internet-speed-for-streaming-tv | 200 | indexable | OK | Internet Speed Needed for Streaming TV \| Apollo Group TV (56) | 114 | 1 | 7 | 5 | 403 | 2 | 0 | 37 | 0 | 10 | 18 | 2 |
| /blog/black-screen-streaming-app-fix | 200 | indexable | OK | Streaming App Black Screen Fix \| Apollo Group TV (48) | 147 | 1 | 6 | 4 | 257 | 2 | 0 | 35 | 0 | 4 | 16 | 2 |
| /blog/closed-captions-and-subtitles-setup-guide | 200 | indexable | OK | How to Turn On Captions in a Streaming App \| Apollo Group TV (60) | 104 | 1 | 6 | 4 | 269 | 2 | 0 | 35 | 0 | 5 | 16 | 2 |
| /blog/cord-cutting-guide-for-beginners | 200 | indexable | OK | Cord-Cutting Guide for Beginners \| Apollo Group TV (50) | 100 | 1 | 7 | 4 | 317 | 2 | 0 | 39 | 0 | 6 | 17 | 2 |
| /blog/creating-user-profiles-for-a-shared-streaming-account | 200 | indexable | OK | Profiles on a Shared Streaming Account \| Apollo Group TV (56) | 144 | 1 | 6 | 4 | 261 | 2 | 0 | 36 | 0 | 6 | 15 | 2 |
| /blog/does-a-vpn-affect-streaming-quality | 200 | indexable | OK | Does a VPN Affect Streaming Quality? \| Apollo Group TV (54) | 103 | 1 | 6 | 4 | 266 | 2 | 0 | 34 | 0 | 5 | 17 | 2 |
| /blog/dolby-vision-vs-hdr10-explained | 200 | indexable | OK | Dolby Vision vs HDR10 for Streaming \| Apollo Group TV (53) | 108 | 1 | 6 | 4 | 254 | 2 | 0 | 35 | 0 | 4 | 16 | 2 |
| /blog/fire-tv-remote-tips-and-shortcuts | 200 | indexable | OK | Fire TV Remote Tips and Shortcuts \| Apollo Group TV (51) | 147 | 1 | 7 | 4 | 287 | 2 | 0 | 35 | 0 | 5 | 17 | 2 |
| /blog/fire-tv-stick-vs-fire-tv-cube | 200 | indexable | OK | Fire TV Stick vs Fire TV Cube Compared \| Apollo Group TV (56) | 139 | 1 | 6 | 4 | 274 | 2 | 0 | 36 | 0 | 5 | 17 | 2 |
| /blog/fire-tv-vs-android-tv-streaming | 200 | indexable | OK | Fire TV vs Android TV Streaming \| Apollo Group TV (49) | 116 | 1 | 7 | 5 | 303 | 2 | 0 | 34 | 2 | 9 | 15 | 2 |
| /blog/fixing-a-frozen-streaming-app | 200 | indexable | OK | How to Fix a Frozen Streaming App \| Apollo Group TV (51) | 143 | 1 | 6 | 4 | 259 | 2 | 0 | 35 | 0 | 4 | 18 | 2 |
| /blog/fixing-audio-sync-issues-when-streaming | 200 | indexable | OK | Fix Audio Out of Sync While Streaming \| Apollo Group TV (55) | 136 | 1 | 6 | 4 | 250 | 2 | 0 | 34 | 0 | 5 | 17 | 2 |
| /blog/fixing-pixelated-or-blurry-streaming-video | 200 | indexable | OK | Fix Pixelated or Blurry Streaming Video \| Apollo Group TV (57) | 140 | 1 | 6 | 4 | 267 | 2 | 0 | 36 | 0 | 4 | 19 | 2 |
| /blog/hdmi-arc-vs-optical-audio-for-streaming | 200 | indexable | OK | HDMI ARC vs Optical Audio for Streaming \| Apollo Group TV (57) | 116 | 1 | 6 | 4 | 256 | 2 | 0 | 34 | 0 | 4 | 16 | 2 |
| /blog/hdmi-cable-guide-for-streaming-devices | 200 | indexable | OK | HDMI Cable Guide for Streaming Devices \| Apollo Group TV (56) | 106 | 1 | 6 | 4 | 271 | 2 | 0 | 34 | 0 | 9 | 16 | 2 |
| /blog/high-contrast-and-screen-reader-tv-settings | 200 | indexable | OK | High-Contrast Mode and Screen Readers \| Apollo Group TV (55) | 109 | 1 | 6 | 4 | 245 | 2 | 0 | 35 | 0 | 5 | 16 | 2 |
| /blog/how-many-devices-can-your-router-handle-while-streaming | 200 | indexable | OK | Router Limits: How Many Devices Can Stream? \| Apollo Group TV (61) | 138 | 1 | 6 | 4 | 264 | 2 | 0 | 35 | 0 | 4 | 18 | 2 |
| /blog/how-much-data-does-streaming-use | 200 | indexable | OK | How Much Data Does Streaming Use? \| Apollo Group TV (51) | 111 | 1 | 6 | 4 | 274 | 2 | 0 | 35 | 0 | 6 | 17 | 2 |
| /blog/how-often-should-you-replace-a-streaming-stick | 200 | indexable | OK | How Often to Replace a Streaming Stick \| Apollo Group TV (56) | 124 | 1 | 6 | 4 | 237 | 2 | 0 | 34 | 0 | 4 | 16 | 2 |
| /blog/how-online-streaming-actually-works | 200 | indexable | OK | How Online Streaming Works \| Watch TV Online \| Apollo Group TV (62) | 148 | 1 | 5 | 4 | 249 | 2 | 0 | 36 | 0 | 4 | 16 | 2 |
| /blog/how-streaming-apps-handle-video-quality | 200 | indexable | OK | How Adaptive Streaming Video Quality Works \| Apollo Group TV (60) | 117 | 1 | 6 | 4 | 272 | 2 | 0 | 35 | 0 | 5 | 17 | 2 |
| /blog/how-streaming-technology-replaced-the-cable-box | 200 | indexable | OK | How Streaming Replaced the Cable Box \| Apollo Group TV (54) | 112 | 1 | 6 | 4 | 280 | 2 | 0 | 35 | 0 | 4 | 16 | 2 |
| /blog/how-to-budget-for-multiple-streaming-subscriptions | 200 | indexable | OK | Budget for Multiple Streaming Subscriptions \| Apollo Group TV (61) | 102 | 1 | 7 | 4 | 277 | 2 | 0 | 34 | 0 | 5 | 15 | 2 |
| /blog/how-to-choose-a-streaming-device-for-a-first-time-cord-cutter | 200 | indexable | OK | Best Streaming Device for Beginners \| Apollo Group TV (53) | 140 | 1 | 7 | 4 | 289 | 2 | 0 | 35 | 0 | 5 | 17 | 2 |
| /blog/how-to-choose-between-a-smart-tv-and-a-streaming-box | 200 | indexable | OK | Smart TV vs Streaming Box: How to Choose \| Apollo Group TV (58) | 145 | 1 | 6 | 4 | 257 | 2 | 0 | 35 | 0 | 6 | 15 | 2 |
| /blog/how-to-clear-cache-on-a-streaming-app | 200 | indexable | OK | How to Clear Cache on a Streaming App \| Apollo Group TV (55) | 101 | 1 | 6 | 4 | 251 | 2 | 0 | 34 | 0 | 7 | 17 | 2 |
| /blog/how-to-connect-a-streaming-device-to-a-soundbar | 200 | indexable | OK | Connect a Streaming Device to a Soundbar \| Apollo Group TV (58) | 153 | 1 | 6 | 4 | 266 | 2 | 0 | 34 | 0 | 8 | 16 | 2 |
| /blog/how-to-connect-a-streaming-stick-to-your-tv | 200 | indexable | OK | How to Connect a Streaming Stick to Your TV \| Apollo Group TV (61) | 150 | 1 | 6 | 4 | 276 | 2 | 0 | 36 | 0 | 6 | 16 | 2 |
| /blog/how-to-control-a-streaming-device-with-your-phone | 200 | indexable | OK | Control a Streaming Device from Your Phone \| Apollo Group TV (60) | 136 | 1 | 6 | 4 | 263 | 2 | 0 | 34 | 0 | 7 | 16 | 2 |
| /blog/how-to-downsize-your-streaming-setup | 200 | indexable | OK | How to Simplify Your Streaming Setup \| Apollo Group TV (54) | 144 | 1 | 7 | 4 | 272 | 2 | 0 | 35 | 0 | 4 | 18 | 2 |
| /blog/how-to-fix-buffering-while-streaming | 200 | indexable | OK | How to Fix Buffering While Streaming \| Apollo Group TV (54) | 150 | 1 | 8 | 5 | 308 | 2 | 0 | 36 | 0 | 12 | 18 | 2 |
| /blog/how-to-mirror-your-phone-to-a-tv | 200 | indexable | OK | How to Mirror Your Phone to a TV \| Apollo Group TV (50) | 148 | 1 | 6 | 4 | 298 | 2 | 0 | 35 | 0 | 5 | 16 | 2 |
| /blog/how-to-organize-apps-on-a-streaming-home-screen | 200 | indexable | OK | Organize Apps on a Streaming Home Screen \| Apollo Group TV (58) | 146 | 1 | 6 | 4 | 254 | 2 | 0 | 34 | 0 | 8 | 16 | 2 |
| /blog/how-to-reduce-wifi-interference-for-streaming | 200 | indexable | OK | Reduce Wi-Fi Interference for Streaming \| Apollo Group TV (57) | 100 | 1 | 6 | 4 | 238 | 2 | 0 | 34 | 0 | 5 | 17 | 2 |
| /blog/how-to-reset-a-streaming-app-thats-not-working | 200 | indexable | OK | How to Reset a Streaming App \| Apollo Group TV (46) | 112 | 1 | 6 | 4 | 246 | 2 | 0 | 34 | 0 | 9 | 15 | 2 |
| /blog/how-to-save-mobile-data-while-streaming | 200 | indexable | OK | How to Save Mobile Data While Streaming \| Apollo Group TV (57) | 111 | 1 | 7 | 4 | 292 | 2 | 0 | 35 | 0 | 7 | 17 | 2 |
| /blog/how-to-secure-your-streaming-account-password | 200 | indexable | OK | How to Secure Your Streaming Account Password \| Apollo Group TV (63) | 100 | 1 | 6 | 4 | 236 | 2 | 0 | 34 | 0 | 8 | 15 | 2 |
| /blog/how-to-set-up-streaming-on-a-new-tv | 200 | indexable | OK | How to Set Up Streaming on a New TV \| Apollo Group TV (53) | 110 | 1 | 6 | 4 | 253 | 2 | 0 | 35 | 0 | 5 | 16 | 2 |
| /blog/how-to-spot-a-fake-streaming-app | 200 | indexable | OK | How to Spot a Fake Streaming App \| Apollo Group TV (50) | 159 | 1 | 6 | 4 | 240 | 2 | 0 | 34 | 0 | 4 | 16 | 2 |
| /blog/how-to-test-your-internet-speed-before-streaming | 200 | indexable | OK | How to Test Internet Speed for Streaming \| Apollo Group TV (58) | 138 | 1 | 6 | 4 | 267 | 2 | 0 | 35 | 0 | 11 | 17 | 2 |
| /blog/how-to-update-your-smart-tv-software | 200 | indexable | OK | How to Update Your Smart TV Software \| Apollo Group TV (54) | 107 | 1 | 6 | 4 | 239 | 2 | 0 | 34 | 0 | 11 | 16 | 2 |
| /blog/how-tv-guides-evolved-from-print-to-on-screen-menus | 200 | indexable | OK | History of the TV Guide: Print to On-Screen \| Apollo Group TV (61) | 148 | 1 | 6 | 4 | 268 | 2 | 0 | 35 | 0 | 4 | 15 | 2 |
| /blog/keeping-your-smart-tv-software-secure | 200 | indexable | OK | Smart TV Security: Software Update Habits \| Apollo Group TV (59) | 133 | 1 | 6 | 4 | 241 | 2 | 0 | 34 | 0 | 4 | 16 | 2 |
| /blog/lg-smart-tv-webos-streaming-guide | 200 | indexable | OK | LG Smart TV webOS Streaming Guide \| Apollo Group TV (51) | 108 | 1 | 6 | 4 | 262 | 2 | 0 | 34 | 0 | 5 | 16 | 2 |
| /blog/live-tv-streaming-compared-to-cable | 200 | indexable | OK | Live TV Streaming vs Traditional Cable \| Apollo Group TV (56) | 111 | 1 | 6 | 4 | 233 | 2 | 0 | 36 | 0 | 3 | 16 | 2 |
| /blog/matching-a-plan-to-your-household | 200 | indexable | OK | Choose a Streaming Plan for Your Household \| Apollo Group TV (60) | 106 | 1 | 6 | 4 | 251 | 2 | 0 | 35 | 0 | 13 | 16 | 2 |
| /blog/mesh-wifi-systems-for-whole-home-streaming | 200 | indexable | OK | Mesh Wi-Fi for Streaming: Do You Need One? \| Apollo Group TV (60) | 141 | 1 | 6 | 4 | 280 | 2 | 0 | 34 | 0 | 8 | 15 | 2 |
| /blog/multi-room-streaming-setup-guide | 200 | indexable | OK | Multi-Room Streaming Setup Guide \| Apollo Group TV (50) | 141 | 1 | 7 | 4 | 282 | 2 | 0 | 38 | 0 | 4 | 19 | 2 |
| /blog/no-sound-on-streaming-app-fixes | 200 | indexable | OK | No Sound on Streaming App: What to Check \| Apollo Group TV (58) | 149 | 1 | 6 | 4 | 245 | 2 | 0 | 34 | 0 | 4 | 16 | 2 |
| /blog/older-tv-streaming-device-compatibility-guide | 200 | indexable | OK | How to Add Streaming to an Older TV \| Apollo Group TV (53) | 138 | 1 | 6 | 4 | 260 | 2 | 0 | 36 | 0 | 5 | 17 | 2 |
| /blog/parental-controls-for-family-streaming | 200 | indexable | OK | Parental Controls for Family Streaming \| Apollo Group TV (56) | 155 | 1 | 6 | 4 | 264 | 2 | 0 | 37 | 0 | 5 | 17 | 2 |
| /blog/powerline-adapters-for-streaming | 200 | indexable | OK | Powerline Adapters for Streaming Explained \| Apollo Group TV (60) | 122 | 1 | 6 | 4 | 248 | 2 | 0 | 34 | 0 | 4 | 17 | 2 |
| /blog/real-cost-savings-of-cutting-cable | 200 | indexable | OK | Real Cost Savings of Cutting Cable \| Apollo Group TV (52) | 110 | 1 | 6 | 4 | 267 | 2 | 0 | 34 | 0 | 4 | 17 | 2 |
| /blog/refresh-rate-and-streaming-picture-quality | 200 | indexable | OK | Does Refresh Rate Matter for Streaming? \| Apollo Group TV (57) | 104 | 1 | 6 | 4 | 266 | 2 | 0 | 33 | 0 | 4 | 15 | 2 |
| /blog/replacing-a-lost-streaming-device-remote | 200 | indexable | OK | Lost Streaming Device Remote: What to Do \| Apollo Group TV (58) | 146 | 1 | 6 | 4 | 240 | 2 | 0 | 35 | 0 | 5 | 17 | 2 |
| /blog/router-placement-tips-for-better-streaming | 200 | indexable | OK | Router Placement Tips for Streaming \| Apollo Group TV (53) | 103 | 1 | 6 | 4 | 261 | 2 | 0 | 34 | 0 | 9 | 17 | 2 |
| /blog/samsung-smart-tv-streaming-tips | 200 | indexable | OK | Samsung Smart TV Streaming Tips \| Apollo Group TV (49) | 147 | 1 | 7 | 4 | 262 | 2 | 0 | 35 | 0 | 5 | 16 | 2 |
| /blog/setting-up-streaming-for-elderly-family-members | 200 | indexable | OK | Simple Streaming Setup for Elderly Relatives \| Apollo Group TV (62) | 145 | 1 | 7 | 4 | 288 | 2 | 0 | 38 | 0 | 4 | 18 | 2 |
| /blog/signs-its-time-to-upgrade-your-streaming-device | 200 | indexable | OK | Signs to Upgrade Your Streaming Device \| Apollo Group TV (56) | 146 | 1 | 6 | 4 | 248 | 2 | 0 | 35 | 0 | 12 | 16 | 2 |
| /blog/smart-tv-app-setup-walkthrough | 200 | indexable | OK | Smart TV Streaming Setup Walkthrough \| Apollo Group TV (54) | 148 | 1 | 6 | 4 | 250 | 2 | 0 | 36 | 0 | 15 | 16 | 1 |
| /blog/smart-tv-remote-not-working-fixes | 200 | indexable | OK | Smart TV Remote Not Working: Quick Fixes \| Apollo Group TV (58) | 144 | 1 | 6 | 4 | 237 | 2 | 0 | 33 | 0 | 8 | 16 | 2 |
| /blog/streaming-app-crashes-common-fixes | 200 | indexable | OK | Streaming App Keeps Crashing: Common Fixes \| Apollo Group TV (60) | 138 | 1 | 6 | 4 | 252 | 2 | 0 | 36 | 0 | 6 | 17 | 2 |
| /blog/streaming-app-wont-open-fixes | 200 | indexable | OK | Streaming App Won't Open: Fixes to Try \| Apollo Group TV (56) | 147 | 1 | 6 | 4 | 257 | 2 | 0 | 35 | 0 | 5 | 17 | 2 |
| /blog/streaming-device-overheating-issues | 200 | indexable | OK | Streaming Device Overheating: Signs and Fixes \| Apollo Group TV (63) | 143 | 1 | 6 | 4 | 242 | 2 | 0 | 33 | 0 | 4 | 16 | 2 |
| /blog/streaming-device-storage-explained | 200 | indexable | OK | Streaming Device Storage Explained \| Apollo Group TV (52) | 105 | 1 | 6 | 4 | 284 | 2 | 0 | 35 | 0 | 5 | 17 | 2 |
| /blog/streaming-device-wont-connect-to-wifi | 200 | indexable | OK | Streaming Device Won't Connect to Wi-Fi \| Apollo Group TV (57) | 147 | 1 | 7 | 5 | 310 | 2 | 0 | 35 | 0 | 5 | 17 | 2 |
| /blog/streaming-on-public-wifi-safely | 200 | indexable | OK | Is Streaming on Public Wi-Fi Safe? \| Apollo Group TV (52) | 100 | 1 | 6 | 4 | 274 | 2 | 0 | 35 | 0 | 6 | 17 | 2 |
| /blog/streaming-subscription-checklist | 200 | indexable | OK | Streaming Subscription Checklist \| Apollo Group TV (50) | 132 | 1 | 7 | 4 | 291 | 2 | 0 | 36 | 0 | 7 | 15 | 2 |
| /blog/tablet-vs-phone-for-streaming-on-the-go | 200 | indexable | OK | Tablet vs Phone for Streaming \| Apollo Group TV (47) | 102 | 1 | 7 | 4 | 262 | 2 | 0 | 35 | 0 | 6 | 17 | 2 |
| /blog/traveling-with-your-streaming-account | 200 | indexable | OK | Streaming While Traveling: A Practical Guide \| Apollo Group TV (62) | 107 | 1 | 6 | 4 | 300 | 2 | 0 | 38 | 0 | 7 | 17 | 2 |
| /blog/tv-picture-settings-that-improve-streaming-quality | 200 | indexable | OK | TV Picture Settings for Better Streaming \| Apollo Group TV (58) | 112 | 1 | 6 | 4 | 250 | 2 | 0 | 35 | 0 | 5 | 17 | 2 |
| /blog/two-factor-authentication-for-streaming-accounts | 200 | indexable | OK | 2FA for Streaming Accounts: Why It Matters \| Apollo Group TV (60) | 107 | 1 | 7 | 4 | 255 | 2 | 0 | 35 | 0 | 4 | 16 | 2 |
| /blog/understanding-4k-and-hdr-streaming-requirements | 200 | indexable | OK | 4K and HDR Streaming Requirements Explained \| Apollo Group TV (61) | 107 | 1 | 6 | 4 | 304 | 2 | 0 | 36 | 0 | 11 | 17 | 2 |
| /blog/universal-remote-setup-for-streaming-devices | 200 | indexable | OK | Universal Remote Setup for Streaming Devices \| Apollo Group TV (62) | 107 | 1 | 6 | 4 | 258 | 2 | 0 | 34 | 0 | 8 | 15 | 2 |
| /blog/voice-search-setup-for-streaming-devices | 200 | indexable | OK | Voice Search Setup on a Streaming Device \| Apollo Group TV (58) | 101 | 1 | 6 | 4 | 236 | 2 | 0 | 34 | 0 | 6 | 16 | 2 |
| /blog/what-is-a-smart-tv-and-how-does-it-work | 200 | indexable | OK | What Is a Smart TV? How Smart TVs Work \| Apollo Group TV (56) | 109 | 1 | 6 | 4 | 286 | 2 | 0 | 36 | 0 | 5 | 17 | 2 |
| /blog/what-is-an-electronic-program-guide | 200 | indexable | OK | What Is an Electronic Program Guide (EPG)? \| Apollo Group TV (60) | 119 | 1 | 6 | 4 | 269 | 2 | 0 | 36 | 0 | 4 | 15 | 2 |
| /blog/what-is-apollo-group-tv | 200 | indexable | OK | What Is Apollo Group TV? Platform Overview (42) | 133 | 1 | 1 | 7 | 382 | 2 | 0 | 25 | 0 | 15 | 11 | 2 |
| /blog/what-is-upscaling-on-a-smart-tv | 200 | indexable | OK | What Is TV Upscaling? Streaming Explained \| Apollo Group TV (59) | 124 | 1 | 6 | 4 | 279 | 2 | 0 | 35 | 0 | 4 | 17 | 2 |
| /blog/what-permissions-streaming-apps-request-and-why | 200 | indexable | OK | Streaming App Permissions Explained \| Apollo Group TV (53) | 103 | 1 | 6 | 4 | 238 | 2 | 0 | 33 | 0 | 4 | 15 | 2 |
| /blog/what-to-do-before-you-cancel-a-streaming-subscription | 200 | indexable | OK | Before You Cancel a Streaming Subscription \| Apollo Group TV (60) | 111 | 1 | 7 | 4 | 282 | 2 | 0 | 38 | 0 | 4 | 16 | 2 |
| /blog/why-4k-content-sometimes-looks-like-hd | 200 | indexable | OK | Why 4K Streaming Looks Like HD: Common Causes \| Apollo Group TV (63) | 117 | 1 | 6 | 4 | 255 | 2 | 0 | 35 | 0 | 5 | 18 | 2 |
| /blog/wifi-vs-ethernet-for-streaming | 200 | indexable | OK | Wi-Fi vs Ethernet for Streaming \| Apollo Group TV (49) | 102 | 1 | 7 | 4 | 280 | 2 | 0 | 34 | 0 | 10 | 16 | 2 |
| /contact | 200 | indexable | OK | Contact Apollo Group TV Support \| Subscription & Setup Help (59) | 128 | 1 | 3 | 4 | 163 | 2 | 0 | 25 | 0 | 115 | 11 | 1 |
| /devices | 200 | indexable | OK | IPTV for Firestick & Smart TV UK \| Apollo Group TV (50) | 128 | 0 | 5 | 4 | 262 | 2 | 0 | 33 | 0 | 115 | 11 | 1 |
| /faq | 200 | indexable | OK | Apollo Group TV FAQ: Login, Devices, Billing & Setup Answers (60) | 136 | 1 | 1 | 4 | 622 | 2 | 0 | 26 | 0 | 115 | 11 | 1 |
| /how-it-works | 200 | indexable | OK | Apollo Group TV Setup: How It Works in 4 Steps (46) | 137 | 1 | 5 | 12 | 453 | 2 | 0 | 30 | 0 | 115 | 11 | 1 |
| /privacy-policy | 200 | indexable | OK | Privacy Policy \| Apollo Group TV (32) | 114 | 1 | 11 | 4 | 353 | 2 | 0 | 26 | 0 | 115 | 11 | 1 |
| /refund-policy | 200 | indexable | OK | Refund Policy \| Apollo Group TV (31) | 120 | 1 | 8 | 4 | 211 | 2 | 0 | 27 | 0 | 115 | 11 | 1 |
| /subscription | 200 | indexable | OK | IPTV Subscription UK: GBP Plans \| Apollo Group TV (49) | 106 | 1 | 2 | 8 | 300 | 2 | 0 | 24 | 0 | 115 | 11 | 1 |
| /terms | 200 | indexable | OK | Terms & Conditions \| Apollo Group TV (36) | 98 | 1 | 13 | 4 | 393 | 2 | 0 | 26 | 0 | 115 | 11 | 1 |

## Notes
- Word counts are extracted from rendered main/page text (HTML stripped) and are approximate editorial-content indicators, not Google-indexed word counts.
- "External links" count includes `wa.me` WhatsApp links as external.
- Depth is calculated from internal `<a href>` graph within crawled mapped pages (depth 0 = homepage).
