import Link from 'next/link';
import { BlogEntry } from '../models/blog-entry';

/**
 * Width shared by the article column and the sections around it (tags,
 * series, prev/next) so everything on a blog page lines up.
 */
export const BLOG_COLUMN_CLASS = 'mx-auto w-full max-w-[70ch]';

// Note: colors/underline live on an inner <span> so they are not overridden by
// prose link styles when these render inside a .prose container.

export function BlogLink({
  blog,
  className,
}: {
  blog: BlogEntry;
  className?: string;
}) {
  return (
    <Link href={`/blog${blog.path}`} className={`group ${className ?? ''}`}>
      <span className="text-primary underline-offset-4 group-hover:underline">
        {blog.title}
      </span>
    </Link>
  );
}

/** A tag rendered as a quiet outlined pill linking to the tag search page. */
export function BlogTagLink({ tag }: { tag: string }) {
  return (
    <Link
      href={`/blog/tag/${tag}`}
      className="group not-prose inline-flex items-center rounded-full border border-border px-2.5 py-0.5 hover:border-border-strong hover:bg-surface transition-colors duration-150">
      <span className="text-xs font-medium text-muted group-hover:text-foreground transition-colors duration-150">
        {tag}
      </span>
    </Link>
  );
}
