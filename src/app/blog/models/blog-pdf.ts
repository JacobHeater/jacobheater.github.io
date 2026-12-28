import { BlogEntry } from './blog-entry';

/**
 * A blog post's markdown, parsed at build time into a small tree the PDF
 * export can walk in the browser without shipping a markdown parser.
 */
export type PdfNode =
  | { type: 'text'; value: string }
  | {
      type: 'element';
      tag: string;
      href?: string;
      src?: string;
      title?: string;
      children: PdfNode[];
    };

/** The parts of a blog entry the PDF export needs. */
export type BlogPdfEntry = Pick<
  BlogEntry,
  'title' | 'path' | 'description' | 'publicationDate' | 'lastUpdatedDate'
>;

export function toBlogPdfEntry(entry: BlogEntry): BlogPdfEntry {
  return {
    title: entry.title,
    path: entry.path,
    description: entry.description,
    publicationDate: entry.publicationDate,
    lastUpdatedDate: entry.lastUpdatedDate,
  };
}

/** URL of the parsed content for an entry. See `pdf-data/[...entry]/route.ts`. */
export function blogPdfDataUrl(entry: Pick<BlogEntry, 'path'>) {
  return `/blog/pdf-data${entry.path}.json`;
}
