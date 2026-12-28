import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkRehype from 'remark-rehype';
import rehypeRaw from 'rehype-raw';
import { PdfNode } from './blog-pdf';

/** The fields of a hast node that the conversion reads. */
interface HastLike {
  type: string;
  value?: string;
  tagName?: string;
  properties?: Record<string, unknown>;
  children?: HastLike[];
}

// Same parsing as MarkdownViewer, minus math: no post uses it, and the PDF
// has no way to typeset it.
const processor = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkRehype, { allowDangerousHtml: true })
  .use(rehypeRaw);

/** Elements that hold only other elements, so whitespace in them is noise. */
const STRUCTURAL = new Set([
  'root',
  'ul',
  'ol',
  'table',
  'thead',
  'tbody',
  'tfoot',
  'tr',
]);

function stringProp(node: HastLike, name: string) {
  const value = node.properties?.[name];
  return typeof value === 'string' && value ? value : undefined;
}

function convertChildren(
  parent: HastLike,
  parentTag: string,
  preformatted: boolean
): PdfNode[] {
  const result: PdfNode[] = [];
  for (const child of parent.children ?? []) {
    if (child.type === 'text') {
      // Like HTML, a line break in the source is just a space.
      const value = preformatted
        ? (child.value ?? '')
        : (child.value ?? '').replace(/\s+/g, ' ');
      if (!value || (STRUCTURAL.has(parentTag) && !value.trim())) {
        continue;
      }
      result.push({ type: 'text', value });
    } else if (child.type === 'element' && child.tagName) {
      const tag = child.tagName;
      if (tag === 'br') {
        result.push({ type: 'text', value: '\n' });
        continue;
      }
      result.push({
        type: 'element',
        tag,
        href: tag === 'a' ? stringProp(child, 'href') : undefined,
        src: tag === 'img' ? stringProp(child, 'src') : undefined,
        title: tag === 'abbr' ? stringProp(child, 'title') : undefined,
        children: convertChildren(child, tag, preformatted || tag === 'pre'),
      });
    }
  }
  return result;
}

export function markdownToPdfNodes(markdown: string): PdfNode[] {
  const tree: HastLike = processor.runSync(processor.parse(markdown));
  return convertChildren(tree, 'root', false);
}
