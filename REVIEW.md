# Code review guidelines

Report problems that would affect a visitor, a recruiter, a search engine or the deploy. An empty review is a good result.

## Severity

- **Important:** should not merge. Broken build or export, broken page, private data exposed, false resume content, lost SEO or prerendering, accessibility barrier.
- **Nit:** worth fixing, does not block. At most five; mention the count of any others.

## Always check

- **Static export:** nothing needs a server at request time, and new dynamic routes have `generateStaticParams`. A passing local build does not prove this.
- **Prerendering:** page text is still in the generated HTML, not moved behind client-only rendering.
- **Privacy:** no phone number, secret, unnamed client's name or job application material in the diff. Nothing sensitive in a `NEXT_PUBLIC_*` variable.
- **Resume:** facts are supported, zero-based months are right, and every copy of a changed fact agrees across the page, both PDFs and the metadata.
- **Blog:** the entry is registered in `blog-map.ts`, `path` and `contentPath` match real files, and published URLs have not changed.
- **SEO:** title, description, canonical URL, structured data and sitemap still agree.
- **UI:** works in light and dark themes, on a narrow screen, by keyboard and in print.
- **Dependencies:** each new one is justified, and the lockfile matches `package.json`.

## Do not report

- Formatting, or anything ESLint and TypeScript already catch.
- Missing tests: there is no test suite.
- Problems that were there before the change, unless the change makes them worse.
- The author's style, opinions or theology in blog posts.
- Speculation. Name the input or state that causes the failure, or leave it out.

## Format

For each finding give the severity, `file:line`, what goes wrong and when, and the smallest fix. Most severe first.
