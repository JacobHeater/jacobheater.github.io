import { FormattedDate } from '@/app/components/formatted-date';
import { MarkdownViewer } from '@/app/components/markdown/markdown-viewer';
import { BlogEntry } from '../models/blog-entry';
import { HtmlTitle } from '@/app/components/html-title';
import Link from 'next/link';
import { DividerBar } from '@/app/about/resume/components/divider-bar';
import { ChevronLeft } from '@mui/icons-material';

interface BlogRendererCommonProps {
  blog: BlogEntry;
  blogChildren?: BlogEntry[];
  className?: string;
  backArrow?: boolean;
  dividerBar?: boolean;
  seriesButton?: boolean;
  autoSetHtmlTitle?: boolean;
  content: string;
}

// Outlined button matching src/app/components/button.tsx: hovers to
// --secondary with white text. Text color is on the inner span (see blog-link).
const seriesButtonClass =
  'group items-center px-2 py-1 text-sm border border-[var(--primary)] font-medium rounded shadow-sm bg-transparent hover:bg-[var(--secondary)] transition-colors duration-200';
const seriesButtonTextClass =
  'text-[var(--foreground)] group-hover:text-white transition-colors duration-200';

/**
 * Renders a blog article (title, meta, description, markdown body) as a single
 * `.prose` article. UI chrome inside it is marked `not-prose`. Width is
 * controlled by the caller's column container, so prose's own max-width is
 * disabled here to avoid a double cap.
 */
export function BlogRendererCommon({
  blog,
  backArrow = true,
  blogChildren,
  className,
  dividerBar = false,
  seriesButton = false,
  autoSetHtmlTitle = true,
  content,
}: BlogRendererCommonProps) {
  const blogPath = blog.path.startsWith('/') ? blog.path.slice(1) : blog.path;
  const isSeries = blogChildren && blogChildren.length > 0;
  const seriesButtonVisible = seriesButton && isSeries;

  return (
    <>
      {autoSetHtmlTitle && <HtmlTitle title={`Blog | ${blog.title}`} />}
      <article className={`prose max-w-none break-words ${className ?? ''}`}>
        {dividerBar && (
          <div className="not-prose">
            <DividerBar
              barStyle={{
                margin: '0 0 3rem 0',
              }}
            />
          </div>
        )}
        {backArrow && (
          <div className="not-prose py-8 flex items-center">
            <Link href="/blog" className="group flex items-center gap-1">
              <ChevronLeft className="w-5 h-5" />
              <span className="group-hover:underline">Back</span>
            </Link>
          </div>
        )}
        <div className="not-prose text-4xl font-bold mb-4 flex flex-row items-center text-[var(--foreground)]">
          {blog.title}
          {isSeries && (
            <>
              <span className="ml-6 px-2 py-1 text-sm bg-[var(--primary)] text-[var(--background)] rounded cursor-default select-none">
                Series
              </span>
              {seriesButtonVisible && (
                <Link
                  prefetch={true}
                  href={`/blog/series/${blogPath}`}
                  className={`hidden md:inline-flex ml-4 ${seriesButtonClass}`}>
                  <span className={seriesButtonTextClass}>Read the Series</span>
                </Link>
              )}
            </>
          )}
        </div>
        {seriesButtonVisible && (
          <div className="not-prose block md:hidden w-full my-8">
            <Link
              prefetch={true}
              href={`/blog/series/${blogPath}`}
              className={`inline-flex ${seriesButtonClass}`}>
              <span className={seriesButtonTextClass}>Read the Series</span>
            </Link>
          </div>
        )}
        <div className="not-prose mb-4 flex flex-col gap-2 sm:flex-row sm:items-center">
          <div>
            <span className="font-bold">Published on:&nbsp;</span>
            <span className="text-[var(--accent)]">
              <FormattedDate
                year={blog.publicationDate.year}
                month={blog.publicationDate.month}
                day={blog.publicationDate.day}
              />
            </span>
          </div>
          {blog.lastUpdatedDate && (
            <div>
              <span className="font-bold">Updated on:&nbsp;</span>
              <span className="text-[var(--accent)]">
                <FormattedDate
                  year={blog.lastUpdatedDate.year}
                  month={blog.lastUpdatedDate.month}
                  day={blog.lastUpdatedDate.day}
                />
              </span>
            </div>
          )}
        </div>
        {blog.description && (
          <p className="not-prose mb-8 italic">{blog.description}</p>
        )}
        <div>
          <MarkdownViewer>{content}</MarkdownViewer>
        </div>
      </article>
    </>
  );
}
