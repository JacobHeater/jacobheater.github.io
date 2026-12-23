import type { MetadataRoute } from 'next';
import { blogFlatMap } from './blog/models/blog-map';
import { BlogEntry } from './blog/models/blog-entry';
import { SITE_URL } from './site';

export const dynamic = 'force-static';

function entryLastModified(entry: BlogEntry): Date {
  const date = entry.lastUpdatedDate ?? entry.publicationDate;
  return new Date(Date.UTC(date.year, date.month - 1, date.day));
}

/**
 * Only pages worth indexing are listed. Series pages (/blog/series/*) repeat
 * the text of the entries, and tag pages are just link lists, so both are left
 * out.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const blogPages = blogFlatMap.map((entry) => ({
    url: `${SITE_URL}/blog${entry.path}`,
    lastModified: entryLastModified(entry),
  }));

  const latestBlogChange = new Date(
    Math.max(...blogPages.map((page) => page.lastModified.getTime()))
  );

  return [
    { url: SITE_URL },
    { url: `${SITE_URL}/about/resume` },
    { url: `${SITE_URL}/blog`, lastModified: latestBlogChange },
    ...blogPages,
  ];
}
