import Link from 'next/link';
import { ExpandMore } from '@mui/icons-material';
import { FormattedDate } from '@/app/components/formatted-date';
import { blogEntryErd } from '@/app/blog/models/blog-map';
import { BlogEntry } from '@/app/blog/models/blog-entry';
import { Badge } from '@/app/components/badge';

/**
 * Renders a tree of blog entries. Entries with children are collapsible, using
 * native <details> so collapsed links stay in the prerendered HTML. The top
 * level starts open and deeper levels start collapsed. The open/close animation
 * is .collapsible in globals.css, which needs the single <div> around children.
 * @param entry The current blog entry.
 * @param level The current nesting level.
 * @returns A JSX element representing the tree.
 */
export function RenderTree({
  entry,
  level = 0,
}: {
  entry: BlogEntry;
  level?: number;
}) {
  const children = blogEntryErd.getChildren(entry);
  const indent = { paddingLeft: `${level * 2}rem` };

  if (!children || children.length === 0) {
    return (
      <div className="pt-2 flex items-center" style={indent}>
        <TreeRow entry={entry} />
      </div>
    );
  }

  return (
    <details open={level === 0} className="collapsible [&[open]>summary_svg]:rotate-180">
      <summary
        className="group/summary pt-2 flex items-center cursor-pointer [&::-webkit-details-marker]:hidden"
        style={indent}>
        <TreeRow entry={entry} isSeries />
      </summary>
      <div>
        {children.map((child) => (
          <RenderTree key={child.id} entry={child} level={level + 1} />
        ))}
      </div>
    </details>
  );
}

function TreeRow({
  entry,
  isSeries = false,
}: {
  entry: BlogEntry;
  isSeries?: boolean;
}) {
  return (
    <>
      <span className="flex-1 min-w-0 text-lg font-medium break-words">
        <Link href={`/blog${entry.path}`} className="group">
          <span className="text-primary underline-offset-4 group-hover:underline">
            {entry.title}
          </span>
        </Link>
        {isSeries && (
          <span className="ml-3 inline-flex items-center gap-1 align-middle">
            <Badge>Series</Badge>
            <ExpandMore className="text-muted group-hover/summary:text-foreground" />
          </span>
        )}
      </span>
      <span className="flex-shrink-0 ml-4 text-sm text-muted tabular-nums">
        <FormattedDate
          year={entry.publicationDate.year}
          month={entry.publicationDate.month}
          day={entry.publicationDate.day}
        />
      </span>
    </>
  );
}

export function RenderFlat({ entries }: { entries: BlogEntry[] }) {
  return (
    <div className="flex flex-col mt-4">
      {entries.map((entry) => (
        <div key={entry.id}>
          <div className="pt-2 flex items-center" /* no paddingLeft for flat */>
            <Link
              href={`/blog${entry.path}`}
              className="group flex items-center gap-2 flex-1 min-w-0">
              <span className="text-lg font-medium break-words md:flex-[0.7] flex-1 min-w-0 text-primary underline-offset-4 group-hover:underline">
                {entry.title}
              </span>
            </Link>
            <span className="flex-shrink-0 ml-4 text-sm text-muted tabular-nums">
              <FormattedDate
                year={entry.publicationDate.year}
                month={entry.publicationDate.month}
                day={entry.publicationDate.day}
              />
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
