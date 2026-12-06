# Apollo Final Unused Asset Inventory

## Inventory

- `public/` contains 231 image files: 161 WebP, 42 PNG, 26 JPG, and 2 GIF, totaling approximately 16.3 MB.
- Blog image generation uses the pattern `/images/blog/${slug}-${overview|detail-N}.webp`; simple literal-string scanning therefore falsely labels most generated article images as unused.
- A conservative literal scan found 225 apparent unreferenced files, approximately 15.5 MB. This is a review queue, not a deletion list.
- Rendered crawl evidence covers 90 unique article images across 10 articles and reports zero broken images.
- The former homepage hero PNG was intentionally replaced by `public/assets/apollostreamtv12a2.webp`; the WebP is referenced by preload/CSS and must remain.

## Safe action

Do not delete the apparent unused files until generated blog paths, legacy HTML references, favicon conventions, and alternate image fallbacks are resolved. Candidate cleanup should be grouped by duplicate hash and verified against rendered route QA after each removal.
