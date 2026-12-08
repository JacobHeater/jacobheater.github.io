import Link from 'next/link';
import { BlogEntry } from '../models/blog-entry';

/**
 * Width shared by the article column and the sections around it (tags,
 * series, prev/next) so everything on a blog page lines up.
 */
export const BLOG_COLUMN_CLASS = 'mx-auto w-full max-w-[70ch]';

// Note: colors/underline live on an inner <span> because the unlayered global
// `a { color; text-decoration }` rules in globals.css beat Tailwind utilities
// applied directly to an <a>.

export function BlogLink({
  blog,
  className,
}: {
  blog: BlogEntry;
  className?: string;
}) {
  return (
    <Link href={`/blog${blog.path}`} className={`group ${className ?? ''}`}>
      <span className="text-[var(--accent)] group-hover:underline">
        {blog.title}
      </span>
    </Link>
  );
}

/** A tag rendered as a site-palette pill linking to the tag search page. */
export function BlogTagLink({ tag }: { tag: string }) {
  return (
    <Link
      href={`/blog/tag/${tag}`}
      className="not-prose inline-block rounded-full px-3 py-0.5 text-sm bg-[var(--primary)] hover:bg-[var(--secondary)] transition-colors duration-200">
      <span className="text-[var(--background)]">{tag}</span>
    </Link>
  );
}
