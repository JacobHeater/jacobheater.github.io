type CardPadding = 'sm' | 'md';

const paddings: Record<CardPadding, string> = {
  sm: 'px-4 py-3',
  md: 'p-5',
};

interface CardStyleProps {
  padding?: CardPadding;
  /** For a card that is itself a link: adds the hover state. */
  interactive?: boolean;
  className?: string;
}

/** Class string for a bordered box, for when the card is a link or a row. */
export function cardClasses({
  padding = 'md',
  interactive = false,
  className,
}: CardStyleProps = {}) {
  return `rounded-xl border border-border ${paddings[padding]} ${
    interactive
      ? 'no-underline transition-colors duration-150 ease-out hover:border-primary hover:bg-surface'
      : ''
  } ${className ?? ''}`;
}

/** Bordered box that groups related content. */
export function Card({
  as: Tag = 'div',
  padding,
  interactive,
  className,
  ...props
}: CardStyleProps &
  React.HTMLAttributes<HTMLElement> & { as?: 'div' | 'section' }) {
  return (
    <Tag
      {...props}
      className={cardClasses({ padding, interactive, className })}
    />
  );
}
