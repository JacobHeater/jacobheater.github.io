import { FormattedDate } from '@/app/components/formatted-date';
import { MarkdownViewer } from '@/app/components/markdown/markdown-viewer';
import { BlogEntry } from '../models/blog-entry';
import { DividerBar } from '@/app/components/divider-bar';
import { ChevronLeft } from '@mui/icons-material';
import { Badge } from '@/app/components/badge';
import { ButtonLink } from '@/app/components/button';
import { PageTitle } from '@/app/components/typography';

interface BlogRendererCommonProps {
  /** Anchor for the article, used by the sticky bar on series pages. */
  id?: string;
  blog: BlogEntry;
  blogChildren?: BlogEntry[];
  className?: string;
  backArrow?: boolean;
  dividerBar?: boolean;
  seriesButton?: boolean;
  /** Heading level for the entry title. Use 2 when several entries share a page. */
  headingLevel?: 1 | 2;
  /** Controls shown beside the dates, e.g. the PDF export button. */
  actions?: React.ReactNode;
  content: string;
}

/**
 * Renders a blog article (title, meta, description, markdown body) as a single
 * `.prose` article. UI chrome inside it is marked `not-prose`. Width is
 * set by <main> in layout-client.tsx, so prose's own max-width is disabled here.
 */
export function BlogRendererCommon({
  id,
  blog,
  backArrow = true,
  blogChildren,
  className,
  dividerBar = false,
  seriesButton = false,
  headingLevel = 1,
  actions,
  content,
}: BlogRendererCommonProps) {
  const blogPath = blog.path.startsWith('/') ? blog.path.slice(1) : blog.path;
  const isSeries = blogChildren && blogChildren.length > 0;
  const seriesButtonVisible = seriesButton && isSeries;
  const TitleHeading = headingLevel === 1 ? 'h1' : 'h2';

  return (
    <>
      <article
        id={id}
        className={`prose max-w-none break-words scroll-mt-32 ${className ?? ''}`}>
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
            <ButtonLink
              href="/blog"
              variant="quiet"
              className="-ml-1.5 !gap-0.5 pl-1 pr-2">
              <ChevronLeft fontSize="small" aria-hidden="true" />
              Back
            </ButtonLink>
          </div>
        )}
        <div className="not-prose mb-4 flex flex-row items-center">
          <PageTitle as={TitleHeading}>{blog.title}</PageTitle>
          {isSeries && (
            <>
              <Badge className="ml-4 shrink-0">Series</Badge>
              {seriesButtonVisible && (
                <ButtonLink
                  prefetch={true}
                  href={`/blog/series/${blogPath}`}
                  className="!hidden md:!inline-flex ml-3">
                  Read the Series
                </ButtonLink>
              )}
            </>
          )}
        </div>
        {seriesButtonVisible && (
          <div className="not-prose block md:hidden w-full my-8">
            <ButtonLink
              prefetch={true}
              href={`/blog/series/${blogPath}`}>
              Read the Series
            </ButtonLink>
          </div>
        )}
        <div className="not-prose mb-6 flex flex-col gap-1 text-sm text-muted tabular-nums sm:flex-row sm:items-center sm:gap-4">
          <div>
            <span>Published&nbsp;</span>
            <span className="text-foreground">
              <FormattedDate
                year={blog.publicationDate.year}
                month={blog.publicationDate.month}
                day={blog.publicationDate.day}
              />
            </span>
          </div>
          {blog.lastUpdatedDate && (
            <div>
              <span>Updated&nbsp;</span>
              <span className="text-foreground">
                <FormattedDate
                  year={blog.lastUpdatedDate.year}
                  month={blog.lastUpdatedDate.month}
                  day={blog.lastUpdatedDate.day}
                />
              </span>
            </div>
          )}
          {actions && <div className="mt-2 sm:mt-0 sm:ml-auto">{actions}</div>}
        </div>
        {blog.description && (
          <p className="not-prose mb-8 text-lg leading-relaxed text-muted">
            {blog.description}
          </p>
        )}
        <div>
          <MarkdownViewer>{content}</MarkdownViewer>
        </div>
      </article>
    </>
  );
}
