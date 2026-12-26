'use client';

import { ReactNode, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import SearchIcon from '@mui/icons-material/Search';
import {
  SearchDocument,
  highlightPattern,
  searchDocuments,
  searchTerms,
} from '../models/search';

/**
 * Search box for the blog page. Shows `children` (the full list of entries)
 * until something is typed, so the list stays in the prerendered HTML. The
 * index holds the text of every post, so it is only fetched on first use.
 */
export function BlogSearch({ children }: { children: ReactNode }) {
  const [query, setQuery] = useState('');
  const [documents, setDocuments] = useState<SearchDocument[] | null>(null);
  const [failed, setFailed] = useState(false);
  const loading = useRef(false);

  async function loadIndex() {
    if (documents || loading.current) {
      return;
    }
    loading.current = true;
    setFailed(false);
    try {
      const response = await fetch('/blog/search-index.json');
      if (!response.ok) {
        throw new Error(`Search index returned ${response.status}`);
      }
      setDocuments(await response.json());
    } catch {
      setFailed(true);
    } finally {
      loading.current = false;
    }
  }

  // The last search written to the URL, to tell our own changes from others.
  const urlQuery = useRef('');
  const urlTimer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(urlTimer.current), []);

  function updateUrl(value: string) {
    window.clearTimeout(urlTimer.current);
    const newQuery = value.trim();
    if (newQuery === urlQuery.current) {
      return;
    }
    urlQuery.current = newQuery;
    const url = new URL(window.location.href);
    if (newQuery) {
      url.searchParams.set('q', newQuery);
    } else {
      url.searchParams.delete('q');
    }
    window.history.replaceState(null, '', url);
  }

  function handleChange(value: string) {
    setQuery(value);
    loadIndex();
    // Delayed because Safari limits how often the URL can be replaced.
    window.clearTimeout(urlTimer.current);
    urlTimer.current = window.setTimeout(() => updateUrl(value), 300);
  }

  // Follow the URL: ?q= links, Back and Forward, and the header's Blog link.
  function handleUrlQuery(newQuery: string) {
    if (newQuery === urlQuery.current) {
      return;
    }
    window.clearTimeout(urlTimer.current);
    urlQuery.current = newQuery;
    setQuery(newQuery);
    if (newQuery) {
      loadIndex();
    }
  }

  const terms = useMemo(() => searchTerms(query), [query]);
  const results = useMemo(
    () => (documents ? searchDocuments(documents, terms) : []),
    [documents, terms]
  );
  const searching = terms.length > 0;

  let status = '';
  if (searching) {
    if (documents) {
      status =
        results.length === 0
          ? `No posts match "${query.trim()}".`
          : `${results.length} ${results.length === 1 ? 'post' : 'posts'} found`;
    } else {
      status = failed
        ? 'Search could not be loaded. Keep typing to try again.'
        : 'Searching…';
    }
  }

  return (
    <>
      <Suspense>
        <UrlQueryListener onChange={handleUrlQuery} />
      </Suspense>
      <div role="search" className="no-print relative">
        <SearchIcon className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
        <input
          type="search"
          aria-label="Search blog posts"
          placeholder="Search posts"
          autoComplete="off"
          value={query}
          onFocus={loadIndex}
          // Finish the URL update before a click elsewhere starts a navigation.
          onBlur={() => updateUrl(query)}
          onChange={(event) => handleChange(event.target.value)}
          className="w-full rounded-lg border border-border-strong bg-background py-2 pl-11 pr-3 text-base text-foreground placeholder:text-muted"
        />
      </div>
      <p role="status" className={searching ? 'mt-4 text-sm text-muted' : ''}>
        {status}
      </p>
      {searching ? (
        <ul>
          {results.map(({ document, snippet }) => (
            <li key={document.path} className="pt-4">
              <Link
                href={`/blog${document.path}`}
                className="group text-lg font-medium break-words">
                <span className="text-primary underline-offset-4 group-hover:underline">
                  <Highlight text={document.title} terms={terms} />
                </span>
              </Link>
              <p className="mt-1 text-sm text-muted break-words">
                <Highlight text={snippet} terms={terms} />
              </p>
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-4">{children}</div>
      )}
    </>
  );
}

/**
 * Reports the URL's ?q= value. Kept apart from BlogSearch, inside <Suspense>,
 * because useSearchParams would drop the list of entries from the HTML.
 */
function UrlQueryListener({ onChange }: { onChange: (query: string) => void }) {
  const query = (useSearchParams().get('q') ?? '').trim();
  useEffect(() => {
    onChange(query);
    // Only the URL changing matters, not a new onChange function.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);
  return null;
}

function Highlight({ text, terms }: { text: string; terms: string[] }) {
  // Splitting on a pattern with one capture group puts matches at odd indexes.
  return text.split(highlightPattern(terms)).map((part, index) =>
    index % 2 === 1 ? (
      <mark key={index} className="rounded-sm bg-primary-soft text-foreground">
        {part}
      </mark>
    ) : (
      part
    )
  );
}
