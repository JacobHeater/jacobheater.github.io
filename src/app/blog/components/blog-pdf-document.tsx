import {
  Document,
  Image,
  Link,
  Page,
  StyleSheet,
  Text,
  View,
} from '@react-pdf/renderer';
import React from 'react';
import { SITE_AUTHOR, SITE_URL } from '@/app/site';
import { BlogPdfEntry, PdfNode } from '../models/blog-pdf';

export interface BlogPdfSection {
  entry: BlogPdfEntry;
  nodes: PdfNode[];
}

interface BlogPdfDocumentProps {
  /** One entry, or a series with its parent entry first. */
  sections: BlogPdfSection[];
  series: boolean;
  /** Origin that serves the blog images, e.g. window.location.origin. */
  origin: string;
}

// A PDF cannot read the site's CSS variables. These mirror the light theme.
const colors = {
  foreground: '#18181b',
  muted: '#5c5c66',
  border: '#d4d4d8',
  surface: '#f4f4f5',
  link: '#0b6bcb',
};

/** A4 is 841.89pt tall. This puts the footer about 30pt above the edge. */
const FOOTER_TOP = 800;

const styles = StyleSheet.create({
  page: {
    paddingTop: 54,
    paddingBottom: 64,
    paddingHorizontal: 56,
    fontFamily: 'Helvetica',
    fontSize: 10.5,
    lineHeight: 1.55,
    color: colors.foreground,
    backgroundColor: '#ffffff',
  },
  kicker: {
    fontSize: 8,
    fontFamily: 'Helvetica-Bold',
    color: colors.muted,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 6,
  },
  title: {
    fontSize: 22,
    fontFamily: 'Helvetica-Bold',
    lineHeight: 1.25,
    marginBottom: 6,
  },
  meta: {
    fontSize: 8.5,
    color: colors.muted,
    marginBottom: 2,
  },
  metaLink: {
    color: colors.muted,
    textDecoration: 'none',
  },
  description: {
    fontSize: 11.5,
    color: colors.muted,
    marginTop: 8,
  },
  headerRule: {
    borderBottomWidth: 0.75,
    borderBottomColor: colors.border,
    marginTop: 12,
    marginBottom: 14,
  },
  paragraph: {
    marginBottom: 8,
  },
  heading2: {
    fontSize: 15,
    lineHeight: 1.3,
    marginTop: 12,
    marginBottom: 6,
  },
  heading3: {
    fontSize: 12.5,
    lineHeight: 1.3,
    marginTop: 10,
    marginBottom: 5,
  },
  heading4: {
    fontSize: 11,
    lineHeight: 1.3,
    marginTop: 8,
    marginBottom: 4,
  },
  list: {
    marginBottom: 8,
  },
  listItem: {
    flexDirection: 'row',
  },
  listMarker: {
    width: 18,
    color: colors.muted,
  },
  listContent: {
    flex: 1,
  },
  listText: {
    marginBottom: 3,
  },
  blockquote: {
    borderLeftWidth: 2,
    borderLeftColor: colors.link,
    paddingLeft: 10,
    marginLeft: 8,
    marginBottom: 8,
  },
  quoteText: {
    fontFamily: 'Helvetica-Oblique',
    marginBottom: 4,
  },
  rule: {
    borderBottomWidth: 0.75,
    borderBottomColor: colors.border,
    marginVertical: 12,
  },
  pre: {
    fontFamily: 'Courier',
    fontSize: 9,
    backgroundColor: colors.surface,
    padding: 8,
    marginBottom: 8,
  },
  image: {
    width: '100%',
    maxHeight: 360,
    objectFit: 'contain',
    marginVertical: 8,
  },
  table: {
    borderTopWidth: 0.5,
    borderLeftWidth: 0.5,
    borderColor: colors.border,
    marginBottom: 10,
  },
  tableRow: {
    flexDirection: 'row',
  },
  tableCell: {
    flex: 1,
    padding: 5,
    borderRightWidth: 0.5,
    borderBottomWidth: 0.5,
    borderColor: colors.border,
  },
  tableHeaderCell: {
    backgroundColor: colors.surface,
  },
  cellText: {
    fontSize: 8.5,
    lineHeight: 1.4,
  },
  link: {
    color: colors.link,
    textDecoration: 'none',
  },
  term: {
    textDecoration: 'underline',
    textDecorationStyle: 'dotted',
  },
  strike: {
    textDecoration: 'line-through',
  },
  definitions: {
    marginTop: 14,
    paddingTop: 10,
    borderTopWidth: 0.75,
    borderTopColor: colors.border,
  },
  definitionsHeading: {
    fontSize: 8,
    fontFamily: 'Helvetica-Bold',
    color: colors.muted,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 5,
  },
  definition: {
    fontSize: 9,
    lineHeight: 1.45,
    marginBottom: 3,
  },
  definitionTerm: {
    fontFamily: 'Helvetica-Bold',
  },
  footerTitle: {
    position: 'absolute',
    left: 56,
    right: 140,
    top: FOOTER_TOP,
    fontSize: 8,
    color: colors.muted,
  },
  // The page number is filled in per page, and react-pdf measures it on a
  // page with no height. Anchored with `bottom` it then lands in the wrong
  // place, or fails with "unsupported number", so it is anchored from the top.
  footerPage: {
    position: 'absolute',
    right: 56,
    top: FOOTER_TOP,
    width: 80,
    fontSize: 8,
    color: colors.muted,
    textAlign: 'right',
  },
});

type PdfStyle = (typeof styles)[keyof typeof styles];
type PdfElement = Extract<PdfNode, { type: 'element' }>;

interface InlineState {
  bold: boolean;
  italic: boolean;
  mono: boolean;
}

const PLAIN: InlineState = { bold: false, italic: false, mono: false };

/** Elements that start their own block instead of flowing inside a line. */
const BLOCK_TAGS = new Set([
  'p',
  'div',
  'h1',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
  'ul',
  'ol',
  'blockquote',
  'table',
  'hr',
  'pre',
  'img',
]);

// The built-in PDF fonts have no synthetic bold or italic, so each
// combination is its own font.
function fontFamily({ bold, italic, mono }: InlineState) {
  const base = mono ? 'Courier' : 'Helvetica';
  if (bold && italic) return `${base}-BoldOblique`;
  if (bold) return `${base}-Bold`;
  if (italic) return `${base}-Oblique`;
  return base;
}

function formatDate(date: BlogPdfEntry['publicationDate']) {
  const pad = (value: number) => String(value).padStart(2, '0');
  return `${pad(date.month)}/${pad(date.day)}/${date.year}`;
}

function textOf(nodes: PdfNode[]): string {
  return nodes
    .map((node) => (node.type === 'text' ? node.value : textOf(node.children)))
    .join('');
}

function findElements(nodes: PdfNode[], tag: string): PdfElement[] {
  return nodes.flatMap((node) => {
    if (node.type !== 'element') return [];
    return node.tag === tag ? [node] : findElements(node.children, tag);
  });
}

/** Tooltip terms in the text. A PDF has no hover, so they are listed at the end. */
function collectDefinitions(nodes: PdfNode[]) {
  const seen = new Set<string>();
  const definitions: { term: string; definition: string }[] = [];
  for (const abbr of findElements(nodes, 'abbr')) {
    const term = textOf(abbr.children).trim();
    const definition = abbr.title?.trim();
    if (!term || !definition) continue;
    const key = `${term.toLowerCase()}|${definition.toLowerCase()}`;
    if (seen.has(key)) continue;
    seen.add(key);
    definitions.push({ term, definition });
  }
  return definitions;
}

/** Drops the whitespace at either end of a line of inline nodes. */
function trimRun(run: PdfNode[]): PdfNode[] {
  const trimmed = [...run];
  const blank = (node?: PdfNode) => node?.type === 'text' && !node.value.trim();
  while (blank(trimmed[0])) trimmed.shift();
  while (blank(trimmed[trimmed.length - 1])) trimmed.pop();
  const first = trimmed[0];
  if (first?.type === 'text') {
    trimmed[0] = { type: 'text', value: first.value.trimStart() };
  }
  const last = trimmed[trimmed.length - 1];
  if (last?.type === 'text') {
    trimmed[trimmed.length - 1] = { type: 'text', value: last.value.trimEnd() };
  }
  return trimmed;
}

class BlogPdfRenderer {
  constructor(private readonly origin: string) {}

  /**
   * Renders mixed content: runs of inline nodes become one <Text> each, and
   * block elements between them render on their own.
   */
  flow(
    nodes: PdfNode[],
    textStyle: PdfStyle,
    state: InlineState
  ): React.ReactNode[] {
    const output: React.ReactNode[] = [];
    let run: PdfNode[] = [];
    const flush = () => {
      const trimmed = trimRun(run);
      run = [];
      if (trimmed.length === 0) return;
      output.push(
        <Text
          key={output.length}
          style={[textStyle, { fontFamily: fontFamily(state) }]}>
          {trimmed.map((node, index) => this.inline(node, state, index))}
        </Text>
      );
    };
    for (const node of nodes) {
      if (node.type === 'element' && BLOCK_TAGS.has(node.tag)) {
        flush();
        output.push(this.block(node, textStyle, state, output.length));
      } else {
        run.push(node);
      }
    }
    flush();
    return output;
  }

  private inline(
    node: PdfNode,
    state: InlineState,
    key: number
  ): React.ReactNode {
    if (node.type === 'text') {
      return node.value;
    }
    const children = (next: InlineState = state) =>
      node.children.map((child, index) => this.inline(child, next, index));
    const styled = (next: InlineState) => (
      <Text key={key} style={{ fontFamily: fontFamily(next) }}>
        {children(next)}
      </Text>
    );

    switch (node.tag) {
      case 'strong':
      case 'b':
        return styled({ ...state, bold: true });
      case 'em':
      case 'i':
        return styled({ ...state, italic: true });
      case 'code':
        return styled({ ...state, mono: true });
      case 'del':
      case 's':
        return (
          <Text key={key} style={styles.strike}>
            {children()}
          </Text>
        );
      case 'abbr':
        return (
          <Text key={key} style={styles.term}>
            {children()}
          </Text>
        );
      case 'a':
        return node.href ? (
          <Link
            key={key}
            src={new URL(node.href, SITE_URL).href}
            style={styles.link}>
            {children()}
          </Link>
        ) : (
          <Text key={key}>{children()}</Text>
        );
      default:
        return <Text key={key}>{children()}</Text>;
    }
  }

  private block(
    node: PdfElement,
    textStyle: PdfStyle,
    state: InlineState,
    key: number
  ): React.ReactNode {
    switch (node.tag) {
      case 'h1':
      case 'h2':
      case 'h3':
      case 'h4':
      case 'h5':
      case 'h6': {
        const style =
          node.tag === 'h1' || node.tag === 'h2'
            ? styles.heading2
            : node.tag === 'h3'
              ? styles.heading3
              : styles.heading4;
        const bold = { ...state, bold: true };
        return (
          // Keep a heading on the same page as the text under it.
          <Text
            key={key}
            minPresenceAhead={48}
            style={[style, { fontFamily: fontFamily(bold) }]}>
            {trimRun(node.children).map((child, index) =>
              this.inline(child, bold, index)
            )}
          </Text>
        );
      }
      case 'ul':
      case 'ol': {
        const items = node.children.filter(
          (child): child is PdfElement =>
            child.type === 'element' && child.tag === 'li'
        );
        return (
          <View key={key} style={styles.list}>
            {items.map((item, index) => (
              <View key={index} style={styles.listItem}>
                <Text style={styles.listMarker}>
                  {node.tag === 'ol' ? `${index + 1}.` : '•'}
                </Text>
                <View style={styles.listContent}>
                  {this.flow(item.children, styles.listText, state)}
                </View>
              </View>
            ))}
          </View>
        );
      }
      case 'blockquote':
        return (
          <View key={key} style={styles.blockquote}>
            {this.flow(node.children, styles.quoteText, {
              ...state,
              italic: true,
            })}
          </View>
        );
      case 'table': {
        const rows = findElements(node.children, 'tr');
        return (
          <View key={key} style={styles.table}>
            {rows.map((row, rowIndex) => (
              <View key={rowIndex} style={styles.tableRow} wrap={false}>
                {row.children.map((cell, cellIndex) => {
                  if (cell.type !== 'element') return null;
                  const header = cell.tag === 'th';
                  return (
                    <View
                      key={cellIndex}
                      style={
                        header
                          ? [styles.tableCell, styles.tableHeaderCell]
                          : styles.tableCell
                      }>
                      {this.flow(cell.children, styles.cellText, {
                        ...state,
                        bold: header || state.bold,
                      })}
                    </View>
                  );
                })}
              </View>
            ))}
          </View>
        );
      }
      case 'hr':
        return <View key={key} style={styles.rule} />;
      case 'pre':
        return (
          <Text key={key} style={styles.pre}>
            {textOf(node.children).replace(/\n$/, '')}
          </Text>
        );
      case 'img':
        return node.src ? (
          // eslint-disable-next-line jsx-a11y/alt-text -- a PDF image, not an <img>
          <Image
            key={key}
            src={new URL(node.src, this.origin).href}
            style={styles.image}
          />
        ) : null;
      default:
        // p, div
        return (
          <React.Fragment key={key}>
            {this.flow(node.children, textStyle, state)}
          </React.Fragment>
        );
    }
  }
}

export default function BlogPdfDocument({
  sections,
  series,
  origin,
}: BlogPdfDocumentProps) {
  const renderer = new BlogPdfRenderer(origin);
  const lead = sections[0].entry;
  const documentTitle = series ? `${lead.title} Series` : lead.title;

  return (
    <Document title={documentTitle} author={SITE_AUTHOR} subject={lead.description}>
      <Page size="A4" style={styles.page}>
        {sections.map(({ entry, nodes }, index) => {
          const definitions = collectDefinitions(nodes);
          const url = `${SITE_URL}/blog${entry.path}`;
          const kicker = !series
            ? null
            : index === 0
              ? 'Series'
              : `${lead.title} · Entry ${index} of ${sections.length - 1}`;

          return (
            <View key={entry.path} break={index > 0}>
              {kicker && <Text style={styles.kicker}>{kicker}</Text>}
              <Text style={styles.title}>{entry.title}</Text>
              <Text style={styles.meta}>
                {`By ${SITE_AUTHOR} · Published ${formatDate(entry.publicationDate)}`}
                {entry.lastUpdatedDate &&
                  ` · Updated ${formatDate(entry.lastUpdatedDate)}`}
              </Text>
              <Text style={styles.meta}>
                <Link src={url} style={styles.metaLink}>
                  {url.replace('https://', '')}
                </Link>
              </Text>
              {entry.description && (
                <Text style={styles.description}>{entry.description}</Text>
              )}
              <View style={styles.headerRule} />
              {renderer.flow(nodes, styles.paragraph, PLAIN)}
              {definitions.length > 0 && (
                <View style={styles.definitions}>
                  <Text style={styles.definitionsHeading} minPresenceAhead={30}>
                    Definitions
                  </Text>
                  {definitions.map(({ term, definition }, defIndex) => (
                    <Text key={defIndex} style={styles.definition}>
                      <Text style={styles.definitionTerm}>{term}: </Text>
                      {definition}
                    </Text>
                  ))}
                </View>
              )}
            </View>
          );
        })}
        <Text style={styles.footerTitle} fixed>
          {documentTitle}
        </Text>
        <Text
          style={styles.footerPage}
          render={({ pageNumber, totalPages }) =>
            `${pageNumber} / ${totalPages}`
          }
          fixed
        />
      </Page>
    </Document>
  );
}
