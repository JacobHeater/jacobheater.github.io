import { BlogEntry } from '../models/blog-entry';
import { BlogRendererCommon } from './blog-renderer-common';
import { blogEntryErd } from '../models/blog-map';
import { DividerBar } from '@/app/components/divider-bar';
import { BlogTagLink } from './blog-link';
import { BlogPdfExport } from './blog-pdf-export';
import { toBlogPdfEntry } from '../models/blog-pdf';
import { BlogStickyNav } from './blog-sticky-nav';
import { Eyebrow, PageTitle } from '@/app/components/typography';

/** `id` of an entry's article on the series page, for the sticky bar. */
function sectionId(entry: BlogEntry) {
  return `entry${entry.path.replace(/\//g, '-')}`;
}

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
  const pdfEntries = [blog, ...blogChildren].map(toBlogPdfEntry);
  const sections = [blog, ...blogChildren].map((entry, index) => ({
    id: sectionId(entry),
    title: entry.title,
    context:
      index === 0
        ? `${blog.title} series`
        : `${blog.title} series · ${index} of ${blogChildren.length}`,
  }));

  return (
    <div>
      <BlogStickyNav title={blog.title} sections={sections} />
      <PageTitle className="my-10 text-center">
        You are reading the{' '}
        <span className="text-accent">{blog.title}</span>
        {'  series'}
      </PageTitle>
      <div className="-mt-4 mb-10 flex justify-center">
        <BlogPdfExport entries={pdfEntries} series />
      </div>
      <BlogRendererCommon
        id={sectionId(blog)}
        blog={blog}
        blogChildren={blogChildren}
        headingLevel={2}
        content={contents[blog.contentPath]}
      />
      {blogChildren.map((child, index) => (
        <div key={index}>
          <BlogRendererCommon
            className="mt-10"
            dividerBar={true}
            backArrow={false}
            id={sectionId(child)}
            blog={child}
            headingLevel={2}
            content={contents[child.contentPath]}
          />
          <Eyebrow as="p" className="mt-10 text-center">
            End of entry {index + 1} of {blogChildren.length}
          </Eyebrow>
        </div>
      ))}
      <div className="mt-20">
        <DividerBar />
        <div className="flex flex-row items-center mt-10">
          <div className="text-sm font-medium text-muted flex-shrink-0">
            Series tags
          </div>
          <div className="pl-3 flex flex-wrap gap-2">
            {tags.map((tag, index) => (
              <BlogTagLink key={index} tag={tag} />
            ))}
          </div>
        </div>
        <BlogPdfExport
          entries={pdfEntries}
          series
          variant="section"
          className="mt-10"
        />
      </div>
    </div>
  );
}
