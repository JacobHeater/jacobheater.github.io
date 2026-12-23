---
name: check
description: Verify the current changes in this repo - lint, typecheck, and a build or browser check when the change needs one. Use before committing, before a PR, or when asked whether the site still works.
---

# Check

1. Run `git status --short` to see what changed.
2. Run `pnpm check`. If errors come only from `.next/types` after a route was renamed or deleted, those files are stale: rebuild and run it again.
3. If routes, metadata, blog entries, config or dependencies changed, run `pnpm build`. If a dev server is running, ask before stopping it: both write to `.next/`. If the build cannot run, say so.
4. After a build, confirm that changed text is really prerendered by searching the page's HTML in `.next/server/app/`, for example `about/resume.html`.
5. For changes a visitor can see, look at the page in a browser if you have one: light and dark, wide and narrow. For the resume, export both PDFs as well.
6. Check for static-export violations, which a local build does not catch: `'use server'`, `route.ts` without `dynamic = 'force-static'`, `middleware.ts`, `cookies()`, `headers()`, `revalidate`, and dynamic routes without `generateStaticParams`.

Report each check as passed, failed or not run. Quote the errors. Never describe a check you skipped as passing.
