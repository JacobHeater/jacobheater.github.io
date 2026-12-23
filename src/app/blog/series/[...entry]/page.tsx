import { Metadata } from 'next';
import { BlogSeriesRenderer } from '../../components/blog-series-renderer';
import { blogEntryErd } from '../../models/blog-map';
import fs from 'fs';
import path from 'path';

interface BlogSeriesPageProps {
  params: Promise<{ entry: string[] }>;
}

// Only entries that have children are series; the rest have no series page.
export function generateStaticParams() {
  return blogEntryErd
    .getAllEntries()
    .filter((entry) => (blogEntryErd.getChildren(entry)?.length ?? 0) > 0)
    .map((entry) => ({
      entry: entry.path.split('/').slice(1),
    }));
}

/**
 * A series page repeats the full text of every entry in the series, so it is
 * kept out of search results. The entries themselves are what should rank.
 */
export async function generateMetadata({
  params,
}: BlogSeriesPageProps): Promise<Metadata> {
  const entry = (await params).entry;
  const blogEntry = blogEntryErd.getEntryByPath(`/${entry.join('/')}`);

  return {
    title: blogEntry
      ? `${blogEntry.title} Series - Jacob Heater`
      : 'Series Not Found - Jacob Heater',
    description: blogEntry?.description,
    robots: { index: false, follow: true },
  };
}

export default async function BlogSeriesPage({ params }: BlogSeriesPageProps) {
  const entry = (await params).entry;
  const entryPath = `/${entry.join('/')}`;
  const blogEntry = blogEntryErd.getEntryByPath(entryPath);

  if (!blogEntry) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-2xl">Blog entry not found</div>
      </div>
    );
  }

  const children = blogEntryErd.getAllDescendants(blogEntry);

  if (children.length === 0) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-2xl">No series found for this blog entry</div>
      </div>
    );
  }

  const allEntries = [blogEntry, ...children];
  const contents: Record<string, string> = {};
  for (const entry of allEntries) {
    const filePath = path.join(
      process.cwd(),
      'src',
      entry.contentPath.replace('/blog/content/', '/blog/')
    );
    const rawContent = fs.readFileSync(filePath, 'utf-8');
    contents[entry.contentPath] = rawContent;
  }

  return (
    <BlogSeriesRenderer
      blog={blogEntry}
      blogChildren={children}
      contents={contents}
    />
  );
}
