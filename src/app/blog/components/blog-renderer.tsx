import { RenderTree } from './blog-tree-renderer';
import { BlogEntry } from '../models/blog-entry';
import { blogEntryErd } from '../models/blog-map';
import { DividerBar } from '@/app/components/divider-bar';
import { BlogLink, BlogTagLink } from './blog-link';
import { BlogRendererCommon } from './blog-renderer-common';
import { BlogPdfExport } from './blog-pdf-export';
import { toBlogPdfEntry } from '../models/blog-pdf';
import { BlogSeriesPager } from './blog-series-pager';
import { BlogStickyNav } from './blog-sticky-nav';
import { SectionTitle } from '@/app/components/typography';

interface BlogRendererProps {
  blog: BlogEntry;
  content: string;
}

export function BlogRenderer({ blog, content }: BlogRendererProps) {
  const blogChildren = blogEntryErd.getChildren(blog);
  const blogParent = blogEntryErd.getParent(blog);

  // compute previous/next within a series (if this entry has a parent)
  const siblings = blogParent ? blogEntryErd.getChildren(blogParent) || [] : [];
  const index = siblings.findIndex((e) => e.path === blog.path);
  const previous = index > 0 ? siblings[index - 1] : null;
  const next =
    index >= 0 && index < siblings.length - 1 ? siblings[index + 1] : null;
  const pdfEntries = [toBlogPdfEntry(blog)];

  return (
    <div>
      <BlogStickyNav
        title={blog.title}
        context={
          blogParent && index >= 0
            ? `${blogParent.title} · ${index + 1} of ${siblings.length}`
            : undefined
        }
        previous={
          previous && { href: `/blog${previous.path}`, title: previous.title }
        }
        next={next && { href: `/blog${next.path}`, title: next.title }}
      />
      <BlogRendererCommon
        blog={blog}
        blogChildren={blogChildren || []}
        seriesButton={true}
        actions={<BlogPdfExport entries={pdfEntries} />}
        content={content}
      />
      <div className="my-10 flex items-center">
        <div className="text-sm font-medium text-muted">Tags</div>
        <div className="pl-3 flex flex-wrap gap-2">
          {blog.tags.map((tag, index) => (
            <BlogTagLink key={index} tag={tag} />
          ))}
        </div>
      </div>
      <BlogPdfExport entries={pdfEntries} variant="section" />
      {blogChildren && (
        <div>
          <DividerBar
            barStyle={{
              marginTop: '3rem',
            }}
          />
          <div className="mt-4">
            <SectionTitle className="mb-4 mt-10">
              Entries In This Series
            </SectionTitle>
            {blogChildren.map((child) => (
              <RenderTree key={child.id} entry={child} />
            ))}
          </div>
        </div>
      )}
      {blogParent && (
        <div>
          <DividerBar
            barStyle={{
              marginTop: '3rem',
            }}
          />
          <div className="mt-4">
            <p className="text-xl mt-10">
              This entry is part of the{' '}
              <BlogLink className="font-bold" blog={blogParent} /> series.
            </p>
          </div>
        </div>
      )}
      {blogParent && (previous || next) && (
        <BlogSeriesPager
          seriesTitle={blogParent.title}
          index={index}
          total={siblings.length}
          previous={previous}
          next={next}
        />
      )}
    </div>
  );
}
