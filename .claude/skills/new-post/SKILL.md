---
name: new-post
description: Add a blog post to the site - content file, metadata entry, series registration and images. Use when Jacob wants to publish, scaffold or add a post, or hands over a draft.
argument-hint: '[title or path to draft]'
---

# New post

Request: $ARGUMENTS

Jacob writes the posts. Use the draft as given. If there is no draft, set up the files with a placeholder; do not write the post unless asked.

1. **Place it.** Find the parent series in `src/app/blog/models/blog-map.ts`. Ask if it is not clear. The slug is kebab-case from the title, and it is permanent once published.
2. **Content.** Save the text to `src/blog/<series>/<slug>/content.md`. Leave out an H1: the page renders the title.
3. **Images.** Put them in `public/blog/<series>/<slug>/`, and reference them as `/blog/<series>/<slug>/name.png` with alt text.
4. **Entry.** Add a `BlogEntry` next to its siblings in `src/app/blog/models/entries/` and copy their shape:
   - `path`: `/<series>/<slug>`
   - `contentPath`: `/blog/content/<series>/<slug>/content.md`. The extra `content/` is expected; the page maps it to `src/blog/`.
   - `publicationDate`: today unless told otherwise. Months are normal here, so 12 is December.
   - `description` and `seoTitle`: short and plain, like the siblings. Good: "A Christian perspective on choosing suffering over comfort." Offer options if unsure.
   - `tags`: reuse existing tags where they fit.
5. **Register.** Import the entry in `blog-map.ts` and add it to the parent's children in reading order. Without this the post does not exist. The sitemap picks it up from there.
6. **Review** with the `blog-editor` agent. Fix clear typos, and show Jacob anything that changes wording.
7. **Verify** with the `check` skill, including the build.

When editing a published post in substance, set `lastUpdatedDate`. Do not change `publicationDate` or `path`.
