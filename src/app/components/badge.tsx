import Link from 'next/link';

const base =
  'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium select-none align-middle';

/** Small non-interactive label, e.g. "Series". */
export function Badge({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span className={`${base} bg-primary-soft text-primary ${className ?? ''}`}>
      {children}
    </span>
  );
}

/** A badge that is a link, e.g. a tag. Outlined until hovered. */
export function BadgeLink({
  className,
  ...props
}: React.ComponentProps<typeof Link>) {
  return (
    <Link
      {...props}
      className={`not-prose ${base} border border-border text-muted no-underline transition-colors duration-150 ease-out hover:border-primary hover:bg-primary-soft hover:text-primary ${className ?? ''}`}
    />
  );
}
