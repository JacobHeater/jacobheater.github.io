import fs from 'fs';
import path from 'path';
import { blogEntryErd } from '../../models/blog-map';
import { markdownToPdfNodes } from '../../models/markdown-to-pdf-nodes';

// Written to plain JSON files at build time, so it works on GitHub Pages.
// The PDF export fetches these on demand instead of every page carrying a
// second copy of its text.
export const dynamic = 'force-static';
export const dynamicParams = false;

interface PdfDataRouteProps {
  params: Promise<{ entry: string[] }>;
}

// The last segment carries ".json" so that an entry and its children can sit
// side by side in the export: apologetics.json next to apologetics/.
export function generateStaticParams() {
  return blogEntryErd.getAllEntries().map((entry) => ({
    entry: `${entry.path}.json`.split('/').slice(1),
  }));
}

export async function GET(_request: Request, { params }: PdfDataRouteProps) {
  const entry = (await params).entry;
  const entryPath = `/${entry.join('/')}`.replace(/\.json$/, '');
  const blogEntry = blogEntryErd.getEntryByPath(entryPath);

  if (!blogEntry) {
    return new Response('Not found', { status: 404 });
  }

  const filePath = path.join(
    process.cwd(),
    'src',
    blogEntry.contentPath.replace('/blog/content/', '/blog/')
  );
  return Response.json(markdownToPdfNodes(fs.readFileSync(filePath, 'utf-8')));
}
