# Apollo Vercel Deployment Package Verification

## Clean Package

The isolated package at `/tmp/opencode/apollo-clean` was created from the corrected working tree, excluding Git metadata, dependencies, `.next/`, `.next-dev/`, `.vercel/`, `.audit/`, `.qa/`, screenshots, logs, and the external legacy backup. It contains the application source, `public/` active assets, package lockfile, deployment guard, and configuration.

Filesystem scans found zero occurrences in the clean source of:

- `02lbu140748rr.js`
- `_next/static/immutable`
- `_vercel/immutable`
- `static/immutable`
- `public/legacy`
- `public/assets/static/immutable`
- `www.apollostreamtv.com`

The clean Next.js build generated normal `.next/` output only. No `.vercel/output/` exists because Vercel CLI authentication prevented `vercel build --prod --yes` from running.

The exact offending file was present in Git commit `123dc91` but absent from the corrected `HEAD` commit `b6938a0`; it is also absent from the current filesystem. Therefore it cannot enter a fresh deployment from this corrected source unless an old uploaded snapshot is explicitly reused.

## Effective Exclusions

`.vercelignore` excludes:

- `node_modules/`
- `.next/`, `.next-dev/`, and `.vercel/`
- `.audit/`, `.qa/`, and `qa-screenshots/`
- `legacy/` and `public/legacy/`
- nested `public/**/_next/`, `public/**/_vercel/`, and `public/**/static/immutable/`
- `.env*`

`.gitignore` excludes the same local/generated classes and the historical backup. The legacy backup is no longer inside the project root, and current `HEAD` contains no forbidden legacy path. No build or asset-copy script recreates the removed public snapshot.

## File Changes

Modified:

- `package.json`

Added:

- `scripts/check-deployment-assets.mjs`
- `.audit/APOLLO_VERCEL_FINAL_ROOT_CAUSE_FIX.md`
- `.audit/APOLLO_VERCEL_DEPLOYMENT_PACKAGE_VERIFICATION.md`

Relocated outside the project root:

- Complete former `public/legacy/www.apollostreamtv.com/` snapshot to `/home/mangusta/Projects/apollo-legacy-backup/`

Removed from publicly deployable source in the previous cleanup:

- `public/legacy/www.apollostreamtv.com/_next/static/immutable/`
- `public/legacy/www.apollostreamtv.com/static/immutable/`
- `public/assets/static/immutable/`

## Fresh Deployment Procedure

The failed deployment must not be redeployed. After authenticating and linking the existing project, run from the corrected project root:

```sh
npx --yes vercel@68.6.0 login
npx --yes vercel@68.6.0 link --project apollostreamtvtaha
npx --yes vercel@68.6.0 pull --yes --environment production
npx --yes vercel@68.6.0 build --prod --yes
```

Inspect the resulting `.vercel/output/` before deployment:

```sh
find .vercel/output -type f | while read -r file; do
  case "$file" in
    *legacy*|*_next/static/immutable/*|*_vercel/immutable/*|*02lbu140748rr.js) printf '%s\n' "$file";;
  esac
done
test -f .vercel/output/config.json
```

Only after the output is clean should the owner create a fresh deployment:

```sh
npx --yes vercel@68.6.0 deploy --prebuilt --prod
```

These commands do not force-push, create a project, or redeploy the old snapshot. The corrected Git commit must also be pushed separately if GitHub integration is intended; the current remote has no discoverable branch.

## Unresolved Limitation

Actual project ID, team/account, configured root directory, build command, output directory, and `.vercel/output/config.json` could not be verified because Vercel authentication expired and no local project link exists. The exact required step is an owner-approved `vercel login`; no token was requested or displayed.
