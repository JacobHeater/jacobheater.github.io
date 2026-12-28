import { BadgeLink } from '@/app/components/badge';
import { TextLink } from '@/app/components/text-link';
import { BlogEntry } from '../models/blog-entry';

export function BlogLink({
  blog,
  className,
}: {
  blog: BlogEntry;
  className?: string;
}) {
  return (
    <TextLink href={`/blog${blog.path}`} className={className}>
      {blog.title}
    </TextLink>
  );
}

/** A tag, linking to the tag search page. */
export function BlogTagLink({ tag }: { tag: string }) {
  return <BadgeLink href={`/blog/tag/${tag}`}>{tag}</BadgeLink>;
}
