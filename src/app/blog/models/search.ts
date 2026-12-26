/** One searchable blog entry, as served by /blog/search-index.json. */
export interface SearchDocument {
  path: string;
  title: string;
  description: string;
  tags: string[];
  /** The post as plain text, without Markdown or HTML. */
  body: string;
}

export interface SearchResult {
  document: SearchDocument;
  /** Text around the first match in the post, or the description. */
  snippet: string;
}

const SNIPPET_BEFORE = 60;
const SNIPPET_LENGTH = 200;

/** Curly quotes become straight so "God's" matches however it was typed. */
export function straightenQuotes(text: string) {
  return text.replace(/[‘’]/g, "'").replace(/[“”]/g, '"');
}

/** Splits a query into words, dropping punctuation around each one. */
export function searchTerms(query: string): string[] {
  const words = straightenQuotes(query)
    .split(/\s+/)
    .map((word) => word.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, ''))
    .filter(Boolean);
  return Array.from(new Set(words));
}

function escapeRegExp(text: string) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** Matches at the start of a word, so "art" finds "artist" but not "heart". */
function wordStart(pattern: string, flags = 'iu') {
  return new RegExp(`(?<![\\p{L}\\p{N}])(${pattern})`, flags);
}

/** Matches any of the terms. Longest first, so the fullest match wins. */
export function highlightPattern(terms: string[]) {
  const longestFirst = [...terms].sort((a, b) => b.length - a.length);
  return wordStart(longestFirst.map(escapeRegExp).join('|'), 'giu');
}

function makeSnippet(body: string, matchIndex: number) {
  let start = Math.max(0, matchIndex - SNIPPET_BEFORE);
  if (start > 0) {
    // Begin on a whole word.
    start = Math.min(body.indexOf(' ', start) + 1 || matchIndex, matchIndex);
  }
  let end = Math.min(body.length, start + SNIPPET_LENGTH);
  if (end < body.length) {
    const lastSpace = body.lastIndexOf(' ', end);
    end = lastSpace > matchIndex ? lastSpace : end;
  }
  return `${start > 0 ? '…' : ''}${body.slice(start, end)}${end < body.length ? '…' : ''}`;
}

/**
 * Finds the entries that contain every term, best match first. Titles count
 * most, then tags and descriptions, then the text of the post.
 */
export function searchDocuments(
  documents: SearchDocument[],
  terms: string[]
): SearchResult[] {
  if (terms.length === 0) {
    return [];
  }
  const patterns = terms.map((term) => wordStart(escapeRegExp(term)));
  const phrase = wordStart(terms.map(escapeRegExp).join('[^\\p{L}\\p{N}]+'));

  return documents
    .flatMap((document) => {
      const { title, description, tags, body } = document;
      let score = 0;
      for (const pattern of patterns) {
        const termScore =
          (pattern.test(title) ? 10 : 0) +
          (tags.some((tag) => pattern.test(tag)) ? 4 : 0) +
          (pattern.test(description) ? 3 : 0) +
          (pattern.test(body) ? 1 : 0);
        if (termScore === 0) {
          return [];
        }
        score += termScore;
      }
      if (terms.length > 1) {
        score += (phrase.test(title) ? 20 : 0) + (phrase.test(body) ? 8 : 0);
      }

      const matchIndexes = [phrase, ...patterns].map((p) => body.search(p));
      const matchIndex = matchIndexes.find((index) => index >= 0);
      const snippet =
        matchIndex === undefined ? description : makeSnippet(body, matchIndex);
      return [{ document, snippet, score }];
    })
    .sort((a, b) => b.score - a.score);
}
