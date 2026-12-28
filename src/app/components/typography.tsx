type HeadingTag = 'h1' | 'h2' | 'h3';

interface HeadingProps extends React.HTMLAttributes<HTMLHeadingElement> {
  /** Heading level. The look stays the same. */
  as?: HeadingTag;
}

/** The title of a page or of an entry. */
export function PageTitle({ as: Tag = 'h1', className, ...props }: HeadingProps) {
  return (
    <Tag
      {...props}
      className={`text-3xl sm:text-4xl font-bold tracking-tight text-foreground ${className ?? ''}`}
    />
  );
}

/** The title of a section within a page. */
export function SectionTitle({
  as: Tag = 'h2',
  className,
  ...props
}: HeadingProps) {
  return (
    <Tag
      {...props}
      className={`text-2xl font-semibold tracking-tight text-foreground ${className ?? ''}`}
    />
  );
}

interface EyebrowProps extends React.HTMLAttributes<HTMLElement> {
  as?: 'div' | 'span' | 'p';
  /** `sm` is for tight spots such as the sticky bar. */
  size?: 'sm' | 'md';
  tone?: 'muted' | 'primary';
}

/** Small uppercase label above or beside content, e.g. "Continue Reading". */
export function Eyebrow({
  as: Tag = 'div',
  size = 'md',
  tone = 'muted',
  className,
  ...props
}: EyebrowProps) {
  return (
    <Tag
      {...props}
      className={`font-medium uppercase tracking-wide ${
        size === 'sm' ? 'text-[0.6875rem] leading-tight' : 'text-xs'
      } ${tone === 'primary' ? 'text-primary' : 'text-muted'} ${className ?? ''}`}
    />
  );
}
