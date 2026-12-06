# Apollo Vercel Deployment Failure Fix

## Root Cause

The deployment source contained inherited framework output under `public/`, which Next.js copies to the public deployment unchanged. Vercel therefore saw immutable framework files without the manifest generated for the current Next.js build.

The exact file from the deployment error was physically present at:

`public/legacy/www.apollostreamtv.com/_next/static/immutable/chunks/02lbu140748rr.js`

The same generated chunk was also present at `public/assets/static/immutable/chunks/02lbu140748rr.js`. The legacy HTML snapshot referenced the files, but no current React component, CSS file, article data, metadata, structured data, image URL, font URL, or build script referenced them. The current application generates its own assets under `.next/` and does not use the mirrored site snapshot.

## Conflicting Paths Found

Before cleanup, reserved framework paths existed in:

- `public/legacy/www.apollostreamtv.com/_next/static/immutable/` (23 files, including the reported chunk and legacy fonts)
- `public/legacy/www.apollostreamtv.com/static/immutable/` (2 legacy placeholder files)
- `public/assets/static/immutable/` (25 duplicated generated chunk/font files, including the reported chunk)

No `_vercel/` directory was present. No current `.next/static/` output was removed.

## Cleanup

- Relocated the complete mirrored snapshot from `public/legacy/www.apollostreamtv.com/` to root `legacy/www.apollostreamtv.com/`. This preserves the historical HTML, images, fonts, zip backup, and legacy framework files outside publicly served assets.
- Removed the unreferenced generated tree `public/assets/static/immutable/` while preserving all active `public/assets/*` image assets, including the homepage app-preview WebP.
- Added `.vercelignore` rules for backups, generated output, QA artifacts, and nested `public` reserved directories.
- Expanded `.gitignore` for `.next/`, `.next-dev/`, QA output, screenshots, local Vercel output, and root `legacy/` backups.
- Removed already tracked `.next-dev/`, `.audit/evidence/`, `.audit/production-server.log`, `.qa/`, and `qa-screenshots/` from the Git index while retaining the local files. This is required because ignore rules do not untrack existing files.
- No application, editorial, SEO, pricing, WhatsApp, policy, security-header, or route code was changed.

The root `legacy/` backup is intentionally ignored and must not be reintroduced under `public/`. Already tracked legacy paths appear as deletions until the owner stages the cleanup; `.gitignore` alone does not untrack them.

## Build And Verification

- `npm run lint`: passed.
- `npm run typecheck`: passed.
- `npm run build`: passed with Next.js `15.5.29`; all 23 static pages generated.
- `npm audit --json`: passed with 0 vulnerabilities across 360 dependencies.
- Production route smoke test: all 21 intended routes returned HTTP 200.
- Unknown route smoke test: returned genuine HTTP 404.
- Existing responsive evidence covers 126 route/viewport combinations with 0 overflow, 0 broken images, 0 hydration errors, and 0 console errors.
- Existing pricing evidence covers 32 pricing checks and 32 WhatsApp checks; all 64 passed.
- Blog image decode inventory: 153 tracked WebP files were recognized as WebP files; this includes the required 90 active article images. A native `dwebp` decoder was not installed.

After cleanup, filesystem scans found no `public/**/_next/**`, `public/**/_vercel/**`, or `public/**/immutable/**` paths. The current `.next/` directory remains the normal Next.js build output.

## Vercel Compatibility

`next.config.js` retains the default Next.js deployment model and the existing separate development output (`NEXT_DIST_DIR=.next-dev`). Production remains `npm run build` with the default `.next` directory. No custom Vercel output directory or fabricated immutable manifest was added.

The local Vercel CLI was not installed, so `vercel build` and remote deployment validation could not be run. No remote deployment is being claimed. The Vercel project should use framework preset `Next.js` and build command `npm run build`.

The repository's Chromium QA scripts did not complete a new browser sweep within the available execution window. The reported 126-viewport and 32+32 pricing/WhatsApp results are the existing local evidence, and the artifact-only change does not touch application code. Fresh HTTP route checks, the production build, lint, typecheck, audit, and filesystem reserved-path scans passed. A complete browser sweep and local `vercel build` should be rerun by the owner after installing/using the Vercel CLI if those tools are required as release gates.

## Git Preparation

Expected tracked changes are the deletion of the public legacy snapshot and both generated immutable trees, removal of generated dev/QA artifacts from the Git index, plus `.gitignore`, `.vercelignore`, and this report. The preserved root `legacy/` backup is ignored and is not intended for the deployment commit.

The owner should review and commit manually:

```sh
git status --short
git diff --check
git add -A -- .gitignore .vercelignore .audit/APOLLO_VERCEL_DEPLOYMENT_FAILURE_FIX.md .next-dev .audit/evidence .audit/production-server.log .qa qa-screenshots public/legacy public/assets/static/immutable
git status --short
git diff --cached --stat
git commit -m "Fix Vercel deployment artifact conflict"
git push origin main
```

Do not commit or push until the staged deletion list and the Vercel project settings have been reviewed.
