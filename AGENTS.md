# AGENTS.md

Personal site of Jacob Heater ([jacobheater.com](https://jacobheater.com)): resume, blog and home page. Next.js 15 App Router, React 19, TypeScript, Tailwind CSS v4 and MUI.

**Every push to `main` deploys to production, and this repository is public.** Treat everything committed here as published, including agent instructions.

## Commands

Use pnpm, never npm or yarn.

| Command        | Use                                                                                                                                   |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `pnpm install` | Install dependencies                                                                                                                  |
| `pnpm dev`     | Dev server on localhost:3000. It hot reloads; reuse a running one instead of restarting it                                            |
| `pnpm check`   | Lint and typecheck, takes seconds. Run after every code change                                                                        |
| `pnpm build`   | Full build. Run for changes to routes, metadata, blog entries, config or dependencies. Stop the dev server first: they share `.next/` |

There is no test suite. Check visual changes in the browser, in both themes.

## Layout

| Path                                         | Contents                                    |
| -------------------------------------------- | ------------------------------------------- |
| `src/app/page.tsx`                           | Home page                                   |
| `src/app/about/resume/`                      | Resume page, PDF exports and data           |
| `src/app/blog/`                              | Blog routes, renderers and entry metadata   |
| `src/blog/**/content.md`                     | Blog post text                              |
| `src/app/components/`                        | Shared components                           |
| `src/app/globals.css`                        | Tailwind theme and light/dark CSS variables |
| `src/app/site.ts`, `sitemap.ts`, `robots.ts` | Site URL and SEO                            |

## Rules

- **Static export.** GitHub Pages serves the site. CI adds `output: 'export'` to `next.config.mjs`, so a local build does not catch violations. Keep the config as `.mjs`: the Pages action ignores a `.ts` one. No API routes, server actions, middleware, or request-time `cookies()`/`headers()`. Dynamic routes need `generateStaticParams`.
- **Keep content prerendered.** `useSearchParams` belongs in a small client component inside `<Suspense>`, as in `export-pdf-controls.tsx`. Otherwise the page text drops out of the HTML.
- **Colors** come from the CSS variables in `globals.css`. Do not hard-code them; both themes must work.
- **Design system.** Build UI from the shared components in `src/app/components/`: `Button`, `ButtonLink` and `IconButton` (one look and one size; `quiet` is only for navigation chrome and a dialog's Cancel), `TextLink`, `Badge` and `BadgeLink`, `Card`, and `PageTitle`, `SectionTitle` and `Eyebrow`. Do not restyle a button, link, heading or label by hand. If something is missing, add it there. The list and conventions are at the top of `globals.css`.
- **Imports** from outside the current feature use `@/` (maps to `src/`).
- **Formatting:** match the surrounding file. Much of the repo predates Prettier, so do not run `pnpm format` across it or reformat lines you are not changing.
- **Dependencies:** ask before adding one. Never edit `pnpm-lock.yaml` by hand.

## Resume

`src/app/about/resume/data/resume/resume.ts` is the source of truth. It feeds the web page and both PDF exports.

- Never invent or inflate a fact, metric, date, title or skill. If something is missing, ask Jacob.
- Some clients are described without being named. Do not name them, in the resume or in commits and PRs.
- The headline title is deliberate. Do not flag or change it.
- `new Date(2026, 4)` is **May**: months are zero-based.
- The summary exists twice: `professionalSummary` (page and standard PDF) and `professionalSummaryBullets` (beautified PDF). Change both.
- Not all data is shown. `condensed: true` hides a role's bullets. The beautified PDF prints only the first four bullets per role, so put the strongest first. Contract and freelance labels show on the page, and in PDFs unless the export toggle is off. Per-role `technicalSkills` are never rendered.
- When the title, years of experience, employers or headline skills change, also update the copies in `src/app/about/resume/layout.tsx`, `src/app/page.tsx`, `src/app/layout.tsx`, `public/manifest.json` and the PDF keywords in `resume-pdf-document.tsx`.

## Blog

A post needs three things: `content.md`, a `BlogEntry` object, and a place in `blog-map.ts`. Blog dates use normal months (12 is December). The `new-post` skill has the steps.

The writing is Jacob's own voice: blunt, plain and conversational. Fix errors, but do not polish the style or add flourishes. Never change the wording of a quotation or Scripture verse without checking the cited translation.

## Privacy

- `NEXT_PUBLIC_*` values are compiled into public JavaScript. Never put a secret in one.
- Do not read, print or commit `.env*` files. The phone number lives there and must not appear in the repo.
- Keep job descriptions and application notes in `.local/`, which is gitignored.

## Workflow

1. **Explore.** Read the code involved. For a broad search, use a read-only subagent.
2. **Implement** in the main session, on a branch. Do not split one small change across agents.
3. **Verify** with `pnpm check`, plus a build or browser check where the table above calls for it.
4. **Review** the diff with a fresh subagent, given the task but not your own conclusions:

   | Change                    | Reviewer          |
   | ------------------------- | ----------------- |
   | Code, config, CI          | `code-reviewer`   |
   | Resume data or its copies | `resume-reviewer` |
   | Blog text or metadata     | `blog-editor`     |

   Run them in parallel when a diff spans several. Skip review for trivial edits such as a typo.

5. **Resolve.** Check each finding against the code before acting on it. Fix the real ones and say which you rejected and why.

Reviewers are read-only; the main session makes all edits. Commit, push or open a PR only when asked. Commit subjects are short, imperative and capitalized, like "Fix dependency vulnerabilities in katex".

After a PR merges, delete its branch without asking. GitHub deletes the remote one; locally, switch to `main`, pull, run `git fetch --prune`, then `git branch -D <branch>`. Squash merges make `-d` refuse, so first confirm the branch tip matches the merged PR's head commit (`gh pr view <number> --json state,headRefOid`). If it does not match, keep the branch and ask.

Review criteria are in [REVIEW.md](REVIEW.md).
