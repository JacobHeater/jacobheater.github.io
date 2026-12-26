import fs from 'fs';
import path from 'path';
import { blogFlatMap } from '../models/blog-map';
import { SearchDocument, straightenQuotes } from '../models/search';

// Written to a plain JSON file at build time, so it works on GitHub Pages.
export const dynamic = 'force-static';

function markdownToText(markdown: string) {
  return markdown
    .replace(/<\/?(?:table|thead|tbody|tr|td|th|br|p|div|li)\b[^>]*>/gi, ' ')
    .replace(/<[^>]+>/g, '')
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/^\s*(?:#{1,6}|[-*+]|\d+\.)\s+/gm, '')
    .replace(/^\s*(?:>\s?)+/gm, '')
    .replace(/^[-|:\s]+$/gm, ' ')
    .replace(/[*_`|\\]/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function GET() {
  const documents: SearchDocument[] = blogFlatMap.map((entry) => {
    const filePath = path.join(
      process.cwd(),
      'src',
      entry.contentPath.replace('/blog/content/', '/blog/')
    );
    return {
      path: entry.path,
      title: straightenQuotes(entry.title),
      description: straightenQuotes(entry.description ?? ''),
      tags: entry.tags,
      body: straightenQuotes(
        markdownToText(fs.readFileSync(filePath, 'utf-8'))
      ),
    };
  });
  return Response.json(documents);
}
