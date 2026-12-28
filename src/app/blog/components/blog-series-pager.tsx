import Link from 'next/link';
import ArrowBack from '@mui/icons-material/ArrowBack';
import ArrowForward from '@mui/icons-material/ArrowForward';
import { BlogEntry } from '../models/blog-entry';

interface BlogSeriesPagerProps {
  seriesTitle: string;
  /** Zero-based place of the current entry among `total` entries. */
  index: number;
  total: number;
  previous: BlogEntry | null;
  next: BlogEntry | null;
}

function PagerCard({
  entry,
  direction,
  wide,
}: {
  entry: BlogEntry;
  direction: 'previous' | 'next';
  wide: boolean;
}) {
  const isNext = direction === 'next';
  const Arrow = isNext ? ArrowForward : ArrowBack;
  return (
    <Link
      prefetch={true}
      href={`/blog${entry.path}`}
      className={`group flex min-w-0 items-center gap-3 rounded-xl border px-4 py-2.5 transition-colors duration-200 hover:border-primary ${
        isNext
          ? 'flex-row-reverse border-border-strong bg-linear-to-br from-primary-soft to-transparent text-right'
          : 'border-border hover:bg-surface'
      } ${wide ? 'col-span-2' : ''}`}>
      <span
        className={`inline-flex shrink-0 text-primary transition-transform duration-200 ${
          isNext ? 'group-hover:translate-x-1' : 'group-hover:-translate-x-1'
        }`}>
        <Arrow aria-hidden="true" sx={{ fontSize: 18 }} />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[0.6875rem] font-semibold uppercase leading-tight tracking-wide text-primary">
          {isNext ? 'Next' : 'Previous'}
        </span>
        <span className="block truncate text-sm font-semibold leading-snug text-foreground">
          {entry.title}
        </span>
      </span>
    </Link>
  );
}

/** Previous and next entries in a series, with where the reader is in it. */
export function BlogSeriesPager({
  seriesTitle,
  index,
  total,
  previous,
  next,
}: BlogSeriesPagerProps) {
  return (
    <nav
      aria-label="Continue reading"
      className="no-print mt-8">
      <div className="mb-3 flex items-baseline justify-between gap-4">
        <div className="text-xs font-medium uppercase tracking-wide text-muted">
          Continue Reading
        </div>
        <div className="text-xs font-medium text-muted tabular-nums">
          <span className="text-foreground">{seriesTitle}</span>
          {` · ${index + 1} of ${total}`}
        </div>
      </div>
      <div aria-hidden="true" className="mb-5 flex gap-1">
        {Array.from({ length: total }, (_, step) => (
          <span
            key={step}
            className={`h-1 flex-1 rounded-full ${
              step < index
                ? 'bg-primary/40'
                : step === index
                  ? 'bg-primary'
                  : 'bg-border'
            }`}
          />
        ))}
      </div>
      <div className="grid grid-cols-2 gap-3">
        {previous && (
          <PagerCard entry={previous} direction="previous" wide={!next} />
        )}
        {next && <PagerCard entry={next} direction="next" wide={!previous} />}
      </div>
    </nav>
  );
}
