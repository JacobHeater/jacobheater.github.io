'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import ChevronLeft from '@mui/icons-material/ChevronLeft';
import ChevronRight from '@mui/icons-material/ChevronRight';

export interface StickyNavLink {
  /** A route, or `#id` for an entry further down the same page. */
  href: string;
  title: string;
}

export interface StickyNavSection {
  /** `id` of the element that starts this entry on the page. */
  id: string;
  title: string;
  context?: string;
}

interface BlogStickyNavProps {
  title: string;
  /** Small line above the title, e.g. the series and position in it. */
  context?: string;
  previous?: StickyNavLink | null;
  next?: StickyNavLink | null;
  /**
   * Entries on a page that holds several. The bar then follows the one being
   * read, and previous and next jump between them.
   */
  sections?: StickyNavSection[];
}

const BAR_HEIGHT = 48;
const iconButtonClass =
  'inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-muted hover:bg-surface hover:text-foreground transition-colors duration-150';

function StepLink({
  link,
  direction,
}: {
  link?: StickyNavLink | null;
  direction: 'Previous' | 'Next';
}) {
  const Icon = direction === 'Previous' ? ChevronLeft : ChevronRight;
  if (!link) {
    // Keeps the other arrow in the same place at either end of a series.
    return (
      <span aria-hidden="true" className={`${iconButtonClass} opacity-30`}>
        <Icon fontSize="small" />
      </span>
    );
  }
  const label = `${direction}: ${link.title}`;
  const icon = <Icon fontSize="small" aria-hidden="true" />;
  return link.href.startsWith('#') ? (
    <a
      href={link.href}
      aria-label={label}
      title={label}
      className={iconButtonClass}>
      {icon}
    </a>
  ) : (
    <Link
      href={link.href}
      aria-label={label}
      title={label}
      className={iconButtonClass}>
      {icon}
    </Link>
  );
}

/**
 * Slim bar under the site header that takes over once the entry title has
 * scrolled away: the way back, which entry this is, and previous and next.
 */
export function BlogStickyNav({
  title,
  context,
  previous,
  next,
  sections,
}: BlogStickyNavProps) {
  const [visible, setVisible] = useState(false);
  const [top, setTop] = useState(72);
  const [current, setCurrent] = useState(0);
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const header = document.querySelector('header');
    const heading = document.querySelector('main h1');
    let frame = 0;

    const update = () => {
      frame = 0;
      const headerBottom = header?.getBoundingClientRect().bottom ?? 72;
      setTop(headerBottom);
      setVisible(
        heading
          ? heading.getBoundingClientRect().bottom < headerBottom
          : window.scrollY > 200
      );

      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current) {
        const progress =
          scrollable > 0 ? Math.min(1, window.scrollY / scrollable) : 0;
        // Set directly: a state update here would re-render on every frame.
        progressRef.current.style.transform = `scaleX(${progress})`;
      }

      if (sections?.length) {
        const line = headerBottom + BAR_HEIGHT + 24;
        let reading = 0;
        sections.forEach((section, index) => {
          const element = document.getElementById(section.id);
          if (element && element.getBoundingClientRect().top <= line) {
            reading = index;
          }
        });
        setCurrent(reading);
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [sections]);

  const section = sections?.[current];
  const sectionLink = (index: number): StickyNavLink | null => {
    const target = sections?.[index];
    return target ? { href: `#${target.id}`, title: target.title } : null;
  };
  const shownTitle = section?.title ?? title;
  const shownContext = section ? section.context : context;
  const shownPrevious = sections ? sectionLink(current - 1) : previous;
  const shownNext = sections ? sectionLink(current + 1) : next;

  return (
    <div
      inert={!visible}
      style={{ top }}
      className={`mui-fixed no-print fixed left-0 right-0 z-[9] border-b border-border bg-background/90 backdrop-blur-md transition-[translate,opacity] duration-200 ease-out ${
        visible
          ? 'translate-y-0 opacity-100'
          : 'pointer-events-none -translate-y-full opacity-0'
      }`}>
      <nav
        aria-label="Reading position"
        style={{ height: BAR_HEIGHT }}
        className="mx-auto flex w-[90vw] max-w-3xl items-center gap-2">
        <Link
          href="/blog"
          aria-label="Back to the blog"
          className="-ml-1.5 inline-flex h-8 shrink-0 items-center gap-0.5 rounded-lg pl-1 pr-2 text-sm font-medium text-muted hover:bg-surface hover:text-foreground transition-colors duration-150">
          <ChevronLeft fontSize="small" aria-hidden="true" />
          <span className="hidden sm:inline">Blog</span>
        </Link>
        <div className="min-w-0 flex-1 border-l border-border pl-3">
          {shownContext && (
            <div className="truncate text-[0.6875rem] font-medium uppercase leading-tight tracking-wide text-muted">
              {shownContext}
            </div>
          )}
          <div className="truncate text-sm font-semibold leading-tight text-foreground">
            {shownTitle}
          </div>
        </div>
        {(shownPrevious || shownNext) && (
          <div className="flex shrink-0 items-center">
            <StepLink link={shownPrevious} direction="Previous" />
            <StepLink link={shownNext} direction="Next" />
          </div>
        )}
      </nav>
      <div
        ref={progressRef}
        aria-hidden="true"
        style={{ transform: 'scaleX(0)' }}
        className="absolute -bottom-px left-0 h-0.5 w-full origin-left bg-primary"
      />
    </div>
  );
}
