import { BlogEntry } from '../models/blog-entry';
import { BlogRendererCommon } from './blog-renderer-common';
import { blogEntryErd } from '../models/blog-map';
import { DividerBar } from '@/app/about/resume/components/divider-bar';
import { BLOG_COLUMN_CLASS, BlogTagLink } from './blog-link';

interface BlogRendererProps {
  blog: BlogEntry;
  blogChildren: BlogEntry[];
  contents: Record<string, string>;
}

export function BlogSeriesRenderer({
  blog,
  blogChildren,
  contents,
}: BlogRendererProps) {
  const tags = blogEntryErd.getDistinctTagsForSelfAndDescendants(blog);

  return (
    <div className={BLOG_COLUMN_CLASS}>
      <div className="text-3xl my-10 text-center font-bold">
        You are reading the{' '}
        <span className="text-[var(--accent)]">{blog.title}</span>
        {'  series'}
      </div>
      <BlogRendererCommon
        blog={blog}
        blogChildren={blogChildren}
        autoSetHtmlTitle={false}
        content={contents[blog.contentPath]}
      />
      {blogChildren.map((child, index) => (
        <div key={index}>
          <BlogRendererCommon
            className="mt-10"
            dividerBar={true}
            backArrow={false}
            blog={child}
            autoSetHtmlTitle={false}
            content={contents[child.contentPath]}
          />
          <p className="w-fit mx-auto mt-4 px-6 py-2 rounded text-center text-lg italic font-bold bg-[var(--accent)] text-[var(--background)]">
            End of Entry {index + 1} of {blogChildren.length}
          </p>
        </div>
      ))}
      <div className="mt-20">
        <DividerBar />
        <div className="flex flex-row items-center mt-10">
          <div className="font-bold flex-shrink-0">Series Tags:</div>
          <div className="pl-4 flex flex-wrap gap-2">
            {tags.map((tag, index) => (
              <BlogTagLink key={index} tag={tag} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
